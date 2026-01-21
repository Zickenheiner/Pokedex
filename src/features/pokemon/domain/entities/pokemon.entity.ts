export interface PokemonEntity {
  name: {
    fr: string;
    en: string;
  };
  img: {
    base: string;
    shiny: string;
  };
  stats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
  cry: string;
}
