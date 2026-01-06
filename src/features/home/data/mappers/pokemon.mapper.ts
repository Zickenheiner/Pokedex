import type { PokemonEntity } from '../../domain/entities/pokemon.entity';
import type { PokemonResponseDto } from '../dtos/pokemon.dto';

class PokemonMapper {
  toEntity(dto: PokemonResponseDto): PokemonEntity {
    return {
      name: dto.name,
      img: {
        base: dto.sprites.other['official-artwork'].front_default,
        shiny: dto.sprites.other['official-artwork'].front_shiny,
      },
    };
  }
}

export default PokemonMapper;
