import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import PublicRoute from './PublicRoute';
import PokemonPage from '@/features/pokemon/presentation/pages/PokemonPage';
import HomePage from '@/features/home/presentation/pages/HomePage';

export default function AppRouter() {
  const PublicRoutes = () => {
    return (
      <Route path="/" element={<PublicRoute homeLocation="/" />}>
        <Route path="/login" element={<h1>Public Route</h1>} />
      </Route>
    );
  };

  const PrivateRoutes = () => {
    return (
      <Route path="/" element={<PrivateRoute loginLocation="/login" />}>
        <Route index element={<HomePage />} />
        <Route path="/pokemon" element={<PokemonPage />} />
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
