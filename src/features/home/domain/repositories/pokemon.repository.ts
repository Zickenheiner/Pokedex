import type { QueryParam } from '@/core/types/queryParam.type';
import type { PokemonEntity } from '../entities/pokemon.entity';

export interface PokemonRepository {
  getAll(params: QueryParam): Promise<PokemonEntity[]>;
  getNumberOfPokemons(): Promise<number>;
}
