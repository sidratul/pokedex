import { PokemonDetailParams, PokemonListParams, PokemonListResponse } from "./pokemon.types";
import * as api from "../api";
import { PokemonDetailResponse } from "./pokemon-detail.types";

const BASE_URL = "https://pokeapi.co/api/v2";

export function getPokemonList(params?: PokemonListParams) {
  return api.getSwr<PokemonListResponse>(`${BASE_URL}/pokemon`, {
    data: params,
  });
}

export function getPokemonDetail(params?: PokemonDetailParams) {
  return api.getSwr<PokemonDetailResponse>(`${BASE_URL}/pokemon/${params?.idOrName}`);
}
