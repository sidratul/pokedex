// src/services/pokemonService.ts

// Interfaces for Pokemon List API
export interface PokemonListParams {
  offset?: number;
  limit?: number;
}

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

// Interfaces for Pokemon Detail API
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

export interface PokemonDetailResponse {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  abilities: PokemonAbility[];
  forms: Array<{ name: string; url: string }>;
  game_indices: Array<{ game_index: number; version: { name: string; url: string } }>;
  held_items: Array<any>; // You might want to define a more specific interface for held_items
  location_area_encounters: string;
  moves: PokemonMove[];
  species: { name: string; url: string };
  sprites: {
    back_default: string | null;
    back_female: string | null;
    back_shiny: string | null;
    back_shiny_female: string | null;
    front_default: string | null;
    front_female: string | null;
    front_shiny: string | null;
    front_shiny_female: string | null;
    other?: {
      dream_world: {
        front_default: string | null;
        front_female: string | null;
      };
      "official-artwork": {
        front_default: string | null;
        front_shiny: string | null;
      };
    };
    versions?: any; // You might want to define a more specific interface for versions
  };
  stats: PokemonStat[];
  types: PokemonType[];
}

// Interfaces for Pokemon Generation API
export interface PokemonGenerationParams {
  idOrName: string | number;
}

export interface PokemonSpeciesInGeneration {
  name: string;
  url: string;
}

export interface PokemonGenerationResponse {
  id: number;
  name: string;
  main_region: {
    name: string;
    url: string;
  };
  pokemon_species: PokemonSpeciesInGeneration[];
  // Add other fields from the generation API response as needed
}

const BASE_URL = "https://pokeapi.co/api/v2";

export async function getPokemonList(params?: PokemonListParams): Promise<PokemonListResponse> {
  const url = new URL(`${BASE_URL}/pokemon`);
  if (params?.offset) {
    url.searchParams.append("offset", params.offset.toString());
  }
  if (params?.limit) {
    url.searchParams.append("limit", params.limit.toString());
  }

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Error fetching pokemon list: ${response.statusText}`);
  }
  return response.json();
}

export async function getPokemonDetail(params: PokemonDetailParams): Promise<PokemonDetailResponse> {
  const url = `${BASE_URL}/pokemon/${params.idOrName}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error fetching pokemon detail for ${params.idOrName}: ${response.statusText}`);
  }
  return response.json();
}

export async function getPokemonGeneration(params: PokemonGenerationParams): Promise<PokemonGenerationResponse> {
  const url = `${BASE_URL}/generation/${params.idOrName}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error fetching pokemon generation for ${params.idOrName}: ${response.statusText}`);
  }
  return response.json();
}