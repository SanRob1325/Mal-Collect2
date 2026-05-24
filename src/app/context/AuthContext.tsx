import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'DEVELOPER' | 'STORE_OWNER' | 'CUSTOMER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  storeId?: string; // Only for STORE_OWNER
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load from local storage on mount (mock persistence)
  useEffect(() => {
    const saved = localStorage.getItem('malcollect_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  // Mock user database - in production this would be server-side
  const mockUsers: Record<string, { password: string; user: User }> = {
    'dev@malcollect.mw': {
      password: 'dev123',
      user: { id: 'dev-1', name: 'Dev Team', email: 'dev@malcollect.mw', role: 'DEVELOPER' }
    },
    'manager@chipiku.mw': {
      password: 'chipiku123',
      user: { id: 'owner-chipiku-clock-tower', name: 'Chipiku Manager', email: 'manager@chipiku.mw', role: 'STORE_OWNER', storeId: 'chipiku-clock-tower' }
    },
    'manager@shoprite.mw': {
      password: 'shoprite123',
      user: { id: 'owner-shoprite-chichiri', name: 'ShopRite Manager', email: 'manager@shoprite.mw', role: 'STORE_OWNER', storeId: 'shoprite-chichiri' }
    },
    'manager@sana.mw': {
      password: 'sana123',
      user: { id: 'owner-sana-ginery', name: 'SANA Manager', email: 'manager@sana.mw', role: 'STORE_OWNER', storeId: 'sana-ginery' }
    },
    'customer@gmail.com': {
      password: 'customer123',
      user: { id: 'cust-1', name: 'Chisomo Phiri', email: 'customer@gmail.com', role: 'CUSTOMER' }
    }
  };

  const login = (email: string, password: string): boolean => {
    const account = mockUsers[email.toLowerCase()];
    
    if (account && account.password === password) {
      setUser(account.user);
      localStorage.setItem('malcollect_user', JSON.stringify(account.user));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('malcollect_user');
    // Also clear cart data on logout for clean state
    localStorage.removeItem('malcollect_cart');
    localStorage.removeItem('malcollect_store');
    // Force a page reload to /login to ensure clean state
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}