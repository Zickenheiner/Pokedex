import Loader from '@/core/components/Loader';
import Button from '@/core/components/ui/button';
import routes from '@/core/constants/routes';
import AuthLocalService from '@/features/auth/data/datasources/auth.local';
import { useGetMe } from '@/features/auth/domain/hooks/user.hook';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();
  const { data: user } = useGetMe();

  const logout = () => {
    const authLocal = new AuthLocalService();
    authLocal.removeAccessToken();
    navigate(routes.login);
  };

  if (!user) return <Loader />;

  return (
    <div className="flex flex-col items-center gap-4 p-8 pt-20">
      <h1>Bonjour {user.user.username}</h1>
      <p className="text-blue font-semibold text-lg">{user.message}</p>
      <Button onClick={logout} animation={true}>
        Se déconnecter
      </Button>
    </div>
  );
}
