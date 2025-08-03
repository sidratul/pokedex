'use client';

import React from 'react';
import Link from 'next/link';
import { dummyPokemonList } from '@/data/pokemonData';
import { PokeTypeLabel } from '@/components/PokeTypeLabel';
import { getPokemonList } from '@/services/pokemon';

export const PokemonList = () => {
  const { data, error } = getPokemonList({limit: 20, offset: 0});
  
  if (!data) {
    return <div>loading...</div>
  }

  const pokemonList = data.results;

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-red-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">Pokédex</h1>
          {/* Add search bar or other header elements here if needed */}
        </div>
      </header>

      <div className="container mx-auto p-4 mt-4">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-8">Explore Pokémon</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {dummyPokemonList.map((pokemon) => (
            <Link href={`/${pokemon.id}`} key={pokemon.id}>
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer">
                <div className="relative h-40 bg-gray-50 flex items-center justify-center">
                  <img
                    src={pokemon.image} 
                    alt={pokemon.name} 
                    className="w-32 h-32 object-contain" 
                  />
                  <span className="absolute top-2 right-3 text-gray-500 font-bold text-lg">#{String(pokemon.id).padStart(3, '0')}</span>
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-xl font-semibold capitalize text-gray-800 mb-2">{pokemon.name}</h3>
                  <div className="flex justify-center space-x-2">
                    {pokemon.types.map((type) => (
                      <PokeTypeLabel 
                        key={type}
                        type={type}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full text-lg shadow-lg transition-colors duration-300">
            Load More Pokémon
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page;
