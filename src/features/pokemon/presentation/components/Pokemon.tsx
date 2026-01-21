import { useNavigate } from 'react-router-dom';
import type { PokemonEntity } from '../../domain/entities/pokemon.entity';
import routes from '@/core/constants/routes';

interface PokemonProps {
  pokemon: PokemonEntity;
}

export default function Pokemon({ pokemon }: PokemonProps) {
  const navigate = useNavigate();

  return (
    <div
      className="w-50 h-50 bg-blue rounded-3xl group relative cursor-pointer shadow-lg/40"
      onClick={() => navigate(routes.pokemonDetail(pokemon.name.en))}
    >
      <img
        src={pokemon.img.base}
        alt={pokemon.name.fr}
        className="group-hover:blur-xl transition duration-500"
      />
      <h2 className="absolute text-white bangers top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-bold text-2xl opacity-0 group-hover:opacity-100 transition duration-500">
        {pokemon.name.fr}
      </h2>
    </div>
  );
}
