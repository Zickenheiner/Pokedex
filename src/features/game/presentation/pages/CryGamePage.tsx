import Button from '@/core/components/ui/Button';
import { useGetAllPokemons } from '@/features/pokemon/domain/hooks/pokemon.hook';

export default function CryGamePage() {
  const { data: pokemons } = useGetAllPokemons({
    limit: 1000,
    offset: 0,
  });
  const randomCryPokemon = [
    Math.random() * 1000,
    Math.random() * 1000,
    Math.random() * 1000,
  ];

  console.log(randomCryPokemon);

  return (
    <div className="p-8 pt-20 flex flex-col gap-8 items-center">
      <div>
        <h1>Jeu du crie</h1>
        <p className="text-blue font-semibold">
          Essaye de reconnaitre a quel pokemon appartient ce cri
        </p>
      </div>
      <Button>Ecouter le crie</Button>
    </div>
  );
}
