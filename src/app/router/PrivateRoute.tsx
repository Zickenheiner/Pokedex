import Navbar from '@/core/components/Navbar';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

interface PrivateRouteProps {
  loginLocation: string;
}

export default function PrivateRoute({ loginLocation }: PrivateRouteProps) {
  const location = useLocation();

  return true ? (
    <>
      <Navbar />
      <Outlet />
    </>
  ) : (
    <Navigate to={loginLocation} state={{ from: location }} replace />
  );
}
