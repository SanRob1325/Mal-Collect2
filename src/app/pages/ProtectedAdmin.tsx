import { ProtectedRoute } from '../components/ProtectedRoute';
import { DeveloperDashboard } from './DeveloperDashboard';

export function ProtectedAdmin() {
  return (
    <ProtectedRoute allowedRoles={['DEVELOPER']}>
      <DeveloperDashboard />
    </ProtectedRoute>
  );
}
