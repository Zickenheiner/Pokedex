import Loader from '@/core/components/Loader';
import {
  useGetNumberOfPokemons,
  useGetPokemons,
} from '../../domain/hooks/pokemon.hook';
import Pokemon from '../components/Pokemon';
import { useState } from 'react';
import Button from '@/core/components/ui/Button';

export default function PokemonPage() {
  const [page, setPage] = useState(0);
  const limit = 48;
  const { data: pokemons } = useGetPokemons({ limit, offset: page * limit });
  const { data: numberOfPokemons } = useGetNumberOfPokemons();

  const nextPage = () => {
    setPage((prev) => prev + 1);
  };

  const previousPage = () => {
    if (page === 0) return;
    setPage((prev) => prev - 1);
  };

  if (!pokemons || !numberOfPokemons) return <Loader />;

  return (
    <div className="flex flex-col p-8 gap-8">
      <div className="flex flex-wrap gap-4 justify-center">
        {pokemons.map((pokemon, index) => (
          <Pokemon key={index} pokemon={pokemon} />
        ))}
      </div>
      <div className="w-full flex items-center justify-center gap-4">
        <Button animation onClick={previousPage}>
          Précedent
        </Button>
        <div>
          {page + 1} / {Math.ceil(numberOfPokemons / limit)}
        </div>
        <Button animation onClick={nextPage}>
          Suivant
        </Button>
      </div>
    </div>
  );
}
