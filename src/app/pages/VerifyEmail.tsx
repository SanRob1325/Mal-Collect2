import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, XCircle, Loader } from 'lucide-react';

export function VerifyEmail() {
  const { verifyEmail } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (!token) {
      setStatus('error');
      return;
    }

    // Simulate verification process
    setTimeout(() => {
      const success = verifyEmail(token);
      setStatus(success ? 'success' : 'error');
    }, 1500);
  }, [searchParams, verifyEmail]);

  const handleContinue = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <span className="text-5xl font-black tracking-tighter text-white">MAL-COLLECT</span>
        </div>

        <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-2xl text-center">
          {status === 'loading' && (
            <>
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Loader className="h-10 w-10 text-emerald-600 animate-spin" />
              </div>
              <h1 className="text-2xl font-bold text-neutral-900 mb-3">Verifying Your Email</h1>
              <p className="text-neutral-600">Please wait while we verify your account...</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-emerald-600" />
              </div>
              <h1 className="text-2xl font-bold text-neutral-900 mb-3">Email Verified!</h1>
              <p className="text-neutral-600 mb-6">
                Your account has been successfully verified. You can now sign in and start shopping.
              </p>
              
              <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-4 mb-6">
                <p className="text-sm text-emerald-800 font-medium">
                  Welcome to MAL-COLLECT! 🎉
                </p>
              </div>

              <button
                onClick={handleContinue}
                className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 active:scale-[0.98]"
              >
                Continue to Login
              </button>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <XCircle className="h-10 w-10 text-red-600" />
              </div>
              <h1 className="text-2xl font-bold text-neutral-900 mb-3">Verification Failed</h1>
              <p className="text-neutral-600 mb-6">
                This verification link is invalid or has expired. Please try signing up again.
              </p>

              <button
                onClick={handleContinue}
                className="w-full py-4 bg-neutral-600 text-white rounded-xl font-bold text-lg hover:bg-neutral-700 transition-all shadow-lg active:scale-[0.98]"
              >
                Back to Login
              </button>
            </>
          )}
        </div>

        <p className="text-center text-xs text-emerald-100 mt-6 font-medium">
          Secure verification powered by MAL-COLLECT
        </p>
      </div>
    </div>
  );
}
