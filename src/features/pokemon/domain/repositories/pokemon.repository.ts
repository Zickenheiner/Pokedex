import type { QueryParam } from '@/core/types/queryParam.type';
import type { PokemonEntity } from '../entities/pokemon.entity';

export interface PokemonRepository {
  getAll(params: QueryParam): Promise<PokemonEntity[]>;
  getOne(name: string): Promise<PokemonEntity>;
  getNumberOfPokemons(): Promise<number>;
}
