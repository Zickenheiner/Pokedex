import Loader from '@/core/components/Loader';
import { useParams } from 'react-router-dom';
import { useGetOnePokemon } from '../../domain/hooks/pokemon.hook';
import { useState } from 'react';
import Button from '@/core/components/ui/button';
import Switch from '@/core/components/ui/switch';

function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-4">
      <div className="text-black font-semibold">{label}</div>
      <div className="w-64 rounded-full h-4 bg-blue/40">
        <div
          className="bg-blue h-4 rounded-full"
          style={{ width: `${(value * 100) / 255}%` }}
        ></div>
      </div>
    </div>
  );
}

export default function PokemonDetailPage() {
  const [isShiny, setIsShiny] = useState(false);
  const { name } = useParams<{ name: string }>();
  if (!name) return <Loader />;
  const { data: pokemon } = useGetOnePokemon(name);
  if (!pokemon) return <Loader />;

  return (
    <div className="p-8 pt-20 flex items-center justify-center gap-4">
      <div className="border-5 border-white/50 p-8 rounded-4xl flex flex-col md:flex-row">
        <img
          src={isShiny ? pokemon.img.shiny : pokemon.img.base}
          alt={pokemon.name.fr}
        />
        <div className="flex flex-col justify-center gap-4">
          <h2 className="text-blue">{pokemon.name.fr}</h2>
          <div className="flex flex-col gap-2">
            <StatBar label="HP" value={pokemon.stats.hp} />
            <StatBar label="Attack" value={pokemon.stats.attack} />
            <StatBar label="Defense" value={pokemon.stats.defense} />
            <StatBar label="Sp. Atk" value={pokemon.stats.specialAttack} />
            <StatBar label="Sp. Def" value={pokemon.stats.specialDefense} />
            <StatBar label="Speed" value={pokemon.stats.speed} />
          </div>
          <div className="flex items-center gap-2">
            <Switch isActive={isShiny} setIsActive={setIsShiny} />
            <p className="text-black font-semibold">Mode shiny </p>
          </div>
          <Button onClick={() => new Audio(pokemon.cry).play()}>Crie</Button>
        </div>
      </div>
    </div>
  );
}
