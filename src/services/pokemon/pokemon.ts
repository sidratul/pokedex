'use client'

import { PokemonDetailParams, PokemonListParams, PokemonListResponse, PokemonV2 } from "./pokemon.types";
import * as api from "../api";
import { PokemonDetailResponse } from "./pokemon-detail.types";
import { gql, useQuery as UseQuery } from "@apollo/client"

const BASE_URL = "https://pokeapi.co/api/v2";

const POKEMON_LIST = gql`
  query getPokemons($limit: Int!, $offset: Int!){
    pokemon_v2_pokemon(limit: $limit, offset: $offset) {
      id
      name
      pokemon_v2_pokemonsprites {
        sprites
      }
      pokemon_v2_pokemontypes {
        pokemon_v2_type {
          name
          id
        }
      }
    }
  }
`;



export function getPokemonList(params: PokemonListParams) {
   return UseQuery<{pokemon_v2_pokemon : PokemonV2[]}, PokemonListParams>(POKEMON_LIST, {
    variables: params
   })
}

export function getPokemonDetail(params?: PokemonDetailParams) {
  return api.getSwr<PokemonDetailResponse>(`${BASE_URL}/pokemon/${params?.idOrName}`);
}
