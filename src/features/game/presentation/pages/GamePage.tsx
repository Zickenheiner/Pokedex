import Button from '@/core/components/ui/Button';
import routes from '@/core/constants/routes';
import { useNavigate } from 'react-router-dom';

export default function GamePage() {
  const navigate = useNavigate();

  return (
    <div className="text-black p-8 pt-20 h-screen w-screen flex items-center justify-center">
      <Button onClick={() => navigate(routes.game.cryGame)}>Jeu du crie</Button>
    </div>
  );
}
