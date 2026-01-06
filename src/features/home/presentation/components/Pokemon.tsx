import type { PokemonEntity } from '../../domain/entities/pokemon.entity';

interface PokemonProps {
  pokemon: PokemonEntity;
}

export default function Pokemon({ pokemon }: PokemonProps) {
  return (
    <div className="w-50 h-50 bg-blue rounded-3xl group relative cursor-pointer shadow-lg/40">
      <img
        src={pokemon.img.base}
        alt={pokemon.name}
        className="group-hover:blur-xl transition duration-500"
      />
      <h2 className="absolute tracking-wider font-bangers top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-bold text-2xl opacity-0 group-hover:opacity-100 transition duration-500">
        {pokemon.name}
      </h2>
    </div>
  );
}
