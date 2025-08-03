export interface PokemonListParams {
  offset: number;
  limit: number;
}

export interface PokemonV2 {
  id: number
  name: string
  pokemon_v2_pokemonsprites: Pokemonsprite[]
  pokemon_v2_pokemontypes: Pokemontype[]
}

export interface Pokemonsprite {
  sprites: Sprites
}

export interface Sprites {
  other: Other
}

export interface Other {
  "official-artwork": OfficialArtwork
}
export interface OfficialArtwork {
  front_shiny: string
  front_default: string
}

export interface Pokemontype {
  pokemon_v2_type: TypeDetail
}

export interface TypeDetail {
  name: string
  id: number
}

export interface PokemonDetailParams {
  idOrName: string | number;
}

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface PokemonMove {
  move: {
    name: string;
    url: string;
  };
  version_group_details: Array<{
    level_learned_at: number;
    move_learn_method: {
      name: string;
      url: string;
    };
    version_group: {
      name: string;
      url: string;
    };
  }>;
}
