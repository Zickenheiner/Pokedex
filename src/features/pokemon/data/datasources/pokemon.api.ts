import { endpoints, methods, request } from '@/core/config/api';
import type {
  PokemonResponseDto,
  PokemonSpeciesResponseDto,
  PokemonsResponseDto,
} from '../dtos/pokemon.dto';
import type { QueryParam } from '@/core/types/queryParam.type';

class PokemonApi {
  constructor(private readonly pokemonBaseUrl: string = endpoints.pokemon) {}

  getAll(params: QueryParam): Promise<PokemonsResponseDto> {
    return request<PokemonsResponseDto>({
      url: this.pokemonBaseUrl,
      method: methods.GET,
      query: params,
      isPokemonApi: true,
    });
  }

  getOne(name: string): Promise<PokemonResponseDto> {
    return request<PokemonResponseDto>({
      url: `${this.pokemonBaseUrl}/${name}`,
      method: methods.GET,
      isPokemonApi: true,
    });
  }

  getSpecies(name: string): Promise<PokemonSpeciesResponseDto> {
    return request<PokemonSpeciesResponseDto>({
      url: `${this.pokemonBaseUrl}-species/${name}`,
      method: methods.GET,
      isPokemonApi: true,
    });
  }
}

export default PokemonApi;
