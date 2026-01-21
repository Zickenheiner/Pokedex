const routes = {
  home: '/',
  login: '/login',
  pokemons: '/pokemons',
  pokemonDetail: (name: string) => `/pokemons/${name}`,
  game: {
    base: '/game',
    cryGame: '/game/cry-game',
  },
};

export default routes;
