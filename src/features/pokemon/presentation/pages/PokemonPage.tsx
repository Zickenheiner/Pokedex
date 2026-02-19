import Loader from '@/core/components/Loader';
import {
  useGetNumberOfPokemons,
  useGetAllPokemons,
} from '../../domain/hooks/pokemon.hook';
import Pokemon from '../components/Pokemon';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from '@/core/components/ui/button';

export default function PokemonPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const limit = 40;
  const { data: pokemons } = useGetAllPokemons({
    limit,
    offset: (page - 1) * limit,
  });
  const { data: numberOfPokemons } = useGetNumberOfPokemons();

  const nextPage = () => {
    if (numberOfPokemons && (page + 1) * limit >= numberOfPokemons) return;
    setSearchParams({ page: (page + 1).toString() });
  };

  const previousPage = () => {
    if (page === 1) return;
    setSearchParams({ page: (page - 1).toString() });
  };

  useEffect(() => {
    setSearchParams({ page: page.toString() });
  }, [page, setSearchParams]);

  if (!pokemons || !numberOfPokemons) return <Loader />;

  return (
    <div className="flex flex-col p-8 gap-8 pt-20">
      <h1>Pokedex</h1>
      <div className="flex flex-wrap gap-4 justify-center">
        {pokemons.map((pokemon, index) => (
          <Pokemon key={index} pokemon={pokemon} />
        ))}
      </div>
      <div className="w-full flex items-center justify-center gap-4">
        <Button animation onClick={previousPage}>
          Précedent
        </Button>
        <div className="text-blue font-semibold">
          {page} / {Math.ceil(numberOfPokemons / limit)}
        </div>
        <Button animation onClick={nextPage}>
          Suivant
        </Button>
      </div>
    </div>
  );
}
