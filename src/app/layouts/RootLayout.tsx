import { Outlet } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { Toaster } from 'sonner';
import { ErrorBoundary } from '../components/ErrorBoundary';

export function RootLayout() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CartProvider>
          <Outlet />
          <Toaster position="top-center" expand={true} richColors />
        </CartProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}