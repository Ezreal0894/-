import { Navigate, Outlet } from 'react-router-dom';
import { useUserStore, UserRole } from '@/store/userStore';

interface ProtectedRouteProps {
  allowedRoles: UserRole[];
}

export const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const { user, isAuthenticated } = useUserStore();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    // Redirect to their appropriate dashboard if they try to access unauthorized routes
    if (user.role === 'swimmer') return <Navigate to="/swimmer/dashboard" replace />;
    if (user.role === 'staff') return <Navigate to="/staff/check-in" replace />;
    if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
