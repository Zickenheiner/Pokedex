import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import PublicRoute from './PublicRoute';
import PokemonPage from '@/features/pokemon/presentation/pages/PokemonPage';
import HomePage from '@/features/home/presentation/pages/HomePage';
import PokemonDetailPage from '@/features/pokemon/presentation/pages/PokemonDetailPage';
import routes from '@/core/constants/routes';
import LoginPage from '@/features/auth/presentation/pages/LoginPage';
import GamePage from '@/features/game/presentation/pages/GamePage';
import CryGamePage from '@/features/game/presentation/pages/CryGamePage';

export default function AppRouter() {
  const PublicRoutes = () => {
    return (
      <Route
        path={routes.home}
        element={<PublicRoute homeLocation={routes.home} />}
      >
        <Route path={routes.login} element={<LoginPage />} />
      </Route>
    );
  };

  const PrivateRoutes = () => {
    return (
      <Route
        path={routes.home}
        element={<PrivateRoute loginLocation={routes.login} />}
      >
        <Route index element={<HomePage />} />
        <Route path={routes.pokemons} element={<PokemonPage />} />
        <Route
          path={routes.pokemonDetail(':name')}
          element={<PokemonDetailPage />}
        />
        <Route path={routes.game.base} element={<GamePage />} />
        <Route path={routes.game.cryGame} element={<CryGamePage />} />
      </Route>
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route>
          {PublicRoutes()}
          {PrivateRoutes()}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
