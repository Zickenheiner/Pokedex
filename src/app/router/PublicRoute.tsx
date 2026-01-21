import { useGetMe } from '@/features/auth/domain/hooks/user.hook';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

interface PublicRouteProps {
  homeLocation: string;
}

export default function PublicRoute({ homeLocation }: PublicRouteProps) {
  const location = useLocation();
  const { isSuccess } = useGetMe();

  return !isSuccess ? (
    <Outlet />
  ) : (
    <Navigate to={homeLocation} state={{ from: location }} replace />
  );
}
