'use client'

import { PokemonListParams, PokemonV2 } from "./pokemon.types";
import { gql, useQuery as UseQuery } from "@apollo/client"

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

const POKEMON_DETAIL = gql`
  query getPokemonDetails($id: Int!) {
  pokemon_v2_pokemon_by_pk(id: $id) {
    id
    name
    height
    weight
    pokemon_v2_pokemonsprites {
      sprites
    }
    pokemon_v2_pokemontypes {
      pokemon_v2_type {
        id
        name
      }
    }
    pokemon_v2_pokemonabilities {
      pokemon_v2_ability {
        name
      }
    }
    pokemon_v2_pokemonstats {
      base_stat
      pokemon_v2_stat {
        name
      }
    }
  }
}
`;


export function getPokemonDetail(id: number) {
   return UseQuery<{pokemon_v2_pokemon_by_pk : PokemonV2}, {id: number}>(POKEMON_DETAIL, {
    variables: {
      id,
    }
   })
}