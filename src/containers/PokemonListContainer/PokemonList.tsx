'use client';

import React from 'react';
import Link from 'next/link';
import { PokeTypeLabel } from '@/components/PokeTypeLabel';
import { getPokemonList } from '@/services/pokemon';

export const PokemonList = () => {
  const { data, error } = getPokemonList({
    limit: 10,
    offset: 0,
  });
  
  if (!data) {
    return <div>loading...</div>
  }
  
  const pokemons = data.pokemon_v2_pokemon;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {pokemons.map((pokemon) => (
        <Link href={`/${pokemon.id}`} key={pokemon.id}>
          <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer">
            <div className="relative h-40 bg-gray-50 flex items-center justify-center">
              <img
                src={pokemon.pokemon_v2_pokemonsprites[0].sprites.other['official-artwork'].front_default} 
                alt={pokemon.name} 
                className="w-32 h-32 object-contain" 
              />
              <span className="absolute top-2 right-3 text-gray-500 font-bold text-lg">#{String(pokemon.id).padStart(3, '0')}</span>
            </div>
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold capitalize text-gray-800 mb-2">{pokemon.name}</h3>
              <div className="flex justify-center space-x-2">
                {pokemon.pokemon_v2_pokemontypes.map((type) => (
                  <PokeTypeLabel 
                    key={type.pokemon_v2_type.name}
                    type={type.pokemon_v2_type.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
