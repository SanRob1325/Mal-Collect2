import { ProtectedRoute } from '../components/ProtectedRoute';
import { StoreDashboard } from './StoreDashboard';

export function ProtectedDashboard() {
  return (
    <ProtectedRoute allowedRoles={['STORE_OWNER']}>
      <StoreDashboard />
    </ProtectedRoute>
  );
}
