import type { PokemonRepository } from '../../domain/repositories/pokemon.repository';
import type { PokemonEntity } from '../../domain/entities/pokemon.entity';
import PokemonApi from '../datasources/pokemon.api';
import PokemonMapper from '../mappers/pokemon.mapper';
import type { QueryParam } from '@/core/types/queryParam.type';

class PokemonRepositoryImpl implements PokemonRepository {
  constructor(
    private readonly pokemonApi: PokemonApi = new PokemonApi(),
    private readonly pokemonMapper: PokemonMapper = new PokemonMapper(),
  ) {}

  async getAll(params: QueryParam): Promise<PokemonEntity[]> {
    const response = await this.pokemonApi.getAll(params);
    const dtos = await Promise.all(
      response.results.map(async (dto) => {
        const pokemon = await this.pokemonApi.getOne(dto.name);
        const species = await this.pokemonApi.getSpecies(dto.name);
        const language = species.names.find(
          (name) => name.language.name === 'fr',
        );
        pokemon.name = language ? language.name : dto.name;
        return pokemon;
      }),
    );
    const entities = dtos.map((dto) => this.pokemonMapper.toEntity(dto));
    return entities;
  }

  async getNumberOfPokemons(): Promise<number> {
    const response = await this.pokemonApi.getAll({ limit: 1, offset: 0 });
    return response.count;
  }
}

export default PokemonRepositoryImpl;
