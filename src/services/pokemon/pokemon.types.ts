export interface PokemonListParams {
  offset: number;
  limit: number;
}

export interface PokemonV2 {
  id: number
  name: string
  height: number
  weight: number
  pokemon_v2_pokemonsprites: Pokemonsprite[]
  pokemon_v2_pokemontypes: Pokemontype[]
  pokemon_v2_pokemonabilities: PokemonV2Pokemonability[]
  pokemon_v2_pokemonstats: PokemonV2Pokemonstat[]
}

export interface PokemonV2Pokemonability {
  pokemon_v2_ability: PokemonV2Ability
}

export interface PokemonV2Ability {
  name: string
}

export interface PokemonV2Pokemonstat {
  base_stat: number
  pokemon_v2_stat: PokemonV2Stat
}

export interface PokemonV2Stat {
  name: string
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
