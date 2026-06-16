import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '../constants/appConstants.js';
import { useAuth } from '../hooks/useAuth.js';

function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate replace state={{ from: location }} to={ROUTES.LOGIN} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
