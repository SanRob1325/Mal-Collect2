import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Login() {
  const { login, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  });

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'DEVELOPER') {
        navigate('/admin', { replace: true });
      } else if (user.role === 'STORE_OWNER') {
        navigate('/dashboard', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [isAuthenticated, user, navigate]);

  // Password validation helpers
  const passwordValidation = {
    hasUpperCase: /[A-Z]/.test(formData.password),
    hasNumber: /[0-9]/.test(formData.password),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password),
    hasMinLength: formData.password.length >= 8
  };

  const isPasswordValid = isSignUp ? (
    passwordValidation.hasUpperCase &&
    passwordValidation.hasNumber &&
    passwordValidation.hasSpecialChar &&
    passwordValidation.hasMinLength
  ) : true;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (isSignUp) {
      // Sign up validation
      if (!isPasswordValid) {
        setError('Password does not meet requirements');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      // In a real app, this would create a new account
      setError('Sign up feature coming soon. Please use existing accounts for demo.');
      return;
    }

    // Login
    setLoading(true);
    setTimeout(() => {
      const success = login(formData.email, formData.password);
      
      if (success) {
        // Navigation will happen after state updates
        setTimeout(() => {
          const currentUser = JSON.parse(localStorage.getItem('malcollect_user') || '{}');
          if (currentUser.role === 'DEVELOPER') navigate('/admin');
          else if (currentUser.role === 'STORE_OWNER') navigate('/dashboard');
          else navigate('/');
        }, 100);
      } else {
        setError('Invalid email or password');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <span className="text-5xl font-black tracking-tighter text-white">MAL-COLLECT</span>
          <p className="text-emerald-200 mt-3 font-medium text-sm">Your trusted Click & Collect partner</p>
        </div>

        <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-2xl">
          <div className="space-y-2 text-center mb-8">
            <h1 className="text-2xl font-bold text-neutral-900">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="text-sm text-neutral-500">
              {isSignUp ? 'Join MAL-COLLECT today' : 'Sign in to continue shopping'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && (
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-neutral-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-emerald-500 focus:outline-none transition-colors"
                  placeholder="Enter your full name"
                  required={isSignUp}
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-bold text-neutral-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-emerald-500 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-neutral-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-12 pr-12 py-3 rounded-xl border-2 border-neutral-200 focus:border-emerald-500 focus:outline-none transition-colors"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {isSignUp && (
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-bold text-neutral-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-emerald-500 focus:outline-none transition-colors"
                    placeholder="Confirm your password"
                    required={isSignUp}
                  />
                </div>
                
                {/* Password Requirements */}
                <div className="mt-3 bg-neutral-50 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-bold text-neutral-700 mb-2">Password must contain:</p>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      {passwordValidation.hasMinLength ? (
                        <CheckCircle className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-neutral-300" />
                      )}
                      <span className={`text-xs ${passwordValidation.hasMinLength ? 'text-emerald-600 font-bold' : 'text-neutral-500'}`}>
                        At least 8 characters
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {passwordValidation.hasUpperCase ? (
                        <CheckCircle className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-neutral-300" />
                      )}
                      <span className={`text-xs ${passwordValidation.hasUpperCase ? 'text-emerald-600 font-bold' : 'text-neutral-500'}`}>
                        One uppercase letter (A-Z)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {passwordValidation.hasNumber ? (
                        <CheckCircle className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-neutral-300" />
                      )}
                      <span className={`text-xs ${passwordValidation.hasNumber ? 'text-emerald-600 font-bold' : 'text-neutral-500'}`}>
                        One number (0-9)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {passwordValidation.hasSpecialChar ? (
                        <CheckCircle className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-neutral-300" />
                      )}
                      <span className={`text-xs ${passwordValidation.hasSpecialChar ? 'text-emerald-600 font-bold' : 'text-neutral-500'}`}>
                        One special character (!@#$%^&*)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
                <p className="text-sm font-bold text-red-600">{error}</p>
              </div>
            )}

            {!isSignUp && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center cursor-pointer">
                  <input type="checkbox" className="rounded border-neutral-300 text-emerald-600 focus:ring-emerald-500 mr-2" />
                  <span className="text-neutral-600 font-medium">Remember me</span>
                </label>
                <button type="button" className="text-emerald-600 font-bold hover:text-emerald-700">
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              {loading ? 'Please wait...' : (isSignUp ? 'Create Account' : 'Sign In')}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-neutral-600">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError('');
                  setFormData({ email: '', password: '', confirmPassword: '', name: '' });
                }}
                className="text-emerald-600 font-bold hover:text-emerald-700"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </div>

          {/* Demo Credentials - Remove in production */}
          <div className="mt-8 pt-6 border-t border-neutral-100">
            <p className="text-xs font-black text-neutral-400 uppercase tracking-widest text-center mb-3">Demo Accounts</p>
            <div className="space-y-2 text-xs text-neutral-500">
              <div className="bg-neutral-50 rounded-lg p-3">
                <p className="font-bold text-neutral-700 mb-1">Customer</p>
                <p className="font-mono">customer@gmail.com / customer123</p>
              </div>
              <div className="bg-neutral-50 rounded-lg p-3">
                <p className="font-bold text-neutral-700 mb-1">Store Manager</p>
                <p className="font-mono">manager@chipiku.mw / chipiku123</p>
              </div>
              <div className="bg-neutral-50 rounded-lg p-3">
                <p className="font-bold text-neutral-700 mb-1">Developer</p>
                <p className="font-mono">dev@malcollect.mw / dev123</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-emerald-100 mt-6 font-medium">
          Secure authentication powered by MAL-COLLECT
        </p>
      </div>
      
      {loading && (
        <div className="fixed inset-0 bg-neutral-900/50 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-6"></div>
          <p className="text-white font-black uppercase tracking-widest text-sm">Signing you in...</p>
        </div>
      )}
    </div>
  );
}