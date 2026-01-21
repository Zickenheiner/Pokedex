import type { PokemonEntity } from '../../domain/entities/pokemon.entity';
import type { PokemonResponseDto } from '../dtos/pokemon.dto';

class PokemonMapper {
  toEntity(
    dto: PokemonResponseDto,
    languageFr: string,
    languageEn: string,
  ): PokemonEntity {
    return {
      name: {
        fr: languageFr,
        en: languageEn,
      },
      img: {
        base: dto.sprites.other['official-artwork'].front_default,
        shiny: dto.sprites.other['official-artwork'].front_shiny,
      },
      stats: {
        hp: dto.stats.find((stat) => stat.stat.name === 'hp')?.base_stat || 0,
        attack:
          dto.stats.find((stat) => stat.stat.name === 'attack')?.base_stat || 0,
        defense:
          dto.stats.find((stat) => stat.stat.name === 'defense')?.base_stat ||
          0,
        specialAttack:
          dto.stats.find((stat) => stat.stat.name === 'special-attack')
            ?.base_stat || 0,
        specialDefense:
          dto.stats.find((stat) => stat.stat.name === 'special-defense')
            ?.base_stat || 0,
        speed:
          dto.stats.find((stat) => stat.stat.name === 'speed')?.base_stat || 0,
      },
      cry: dto.cries.latest,
    };
  }
}

export default PokemonMapper;
