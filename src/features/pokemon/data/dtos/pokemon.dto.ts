export interface PokemonRequestDto {
  // Define the properties of the PokemonRequestDto here
}

export interface PokemonResponseDto {
  name: string;
  sprites: {
    other: {
      'official-artwork': {
        front_default: string;
        front_shiny: string;
      };
    };
  };
  stats: [
    {
      base_stat: number;
      stat: {
        name: string;
      };
    },
  ];
  cries: {
    latest: string;
  };
}

export interface PokemonsResponseDto {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
}

export interface PokemonSpeciesResponseDto {
  names: {
    language: {
      name: string;
    };
    name: string;
  }[];
}
