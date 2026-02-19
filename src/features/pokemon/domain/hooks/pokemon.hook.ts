import { useQuery } from '@tanstack/react-query';
import PokemonRepositoryImpl from '../../data/repositories/pokemon.repository.impl';
import type { ApiError } from '@/core/errors/api.error';
import type { PokemonEntity } from '../entities/pokemon.entity';
import type { QueryParam } from '@/core/types/queryParam.type';

export const useGetAllPokemons = (params: QueryParam) => {
  const repository = new PokemonRepositoryImpl();

  return useQuery<PokemonEntity[], ApiError>({
    queryKey: ['pokemons', params],
    queryFn: () => repository.getAll(params),
    staleTime: 5 * 60 * 1000,
  });
};

export const useGetOnePokemon = (name: string) => {
  const repository = new PokemonRepositoryImpl();

  return useQuery<PokemonEntity, ApiError>({
    queryKey: ['pokemon', name],
    queryFn: () => repository.getOne(name),
    staleTime: 5 * 60 * 1000,
  });
};

export const useGetNumberOfPokemons = () => {
  const repository = new PokemonRepositoryImpl();

  return useQuery<number, ApiError>({
    queryKey: ['numberOfPokemons'],
    queryFn: () => repository.getNumberOfPokemons(),
    staleTime: 5 * 60 * 1000,
  });
};
