import Navbar from '@/core/components/Navbar';
import { useGetMe } from '@/features/auth/domain/hooks/user.hook';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

interface PrivateRouteProps {
  loginLocation: string;
}

export default function PrivateRoute({ loginLocation }: PrivateRouteProps) {
  const location = useLocation();
  const { isSuccess } = useGetMe();

  return isSuccess ? (
    <>
      <Navbar />
      <Outlet />
    </>
  ) : (
    <Navigate to={loginLocation} state={{ from: location }} replace />
  );
}
