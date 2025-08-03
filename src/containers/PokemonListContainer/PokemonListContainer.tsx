'use client';

import React from 'react';
import { PokemonListHeader } from './PokemonListHeader';
import { PokemonList } from './PokemonList';
import { LoadMoreButton } from './LoadMoreButton';

export const PokemonListContainer = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <PokemonListHeader/>
      <div className="container mx-auto p-4 mt-4">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-8">Explore Pokémon</h2>
        <PokemonList/>
        <LoadMoreButton/>
      </div>
    </div>
  );
};
