"use client";

import React from 'react';
import { DetailHeader } from './DetailHeader';
import { PokemonDetailContainerContext } from './PokemonDetailContainerContext';
import { MobileNavigation } from './MobileNavigation';
import { PokemonDetail } from './PokemonDetail';

interface PokemonDetailProps {
  pokemonId: number;
}

export const PokemonDetailContainer = ({ pokemonId }: PokemonDetailProps) => {
  return (
    <PokemonDetailContainerContext.Provider
      value={{
        pokemonId
      }}
    >
      <div className="min-h-screen bg-gray-100 py-8">
        <DetailHeader/>      

        <div className="container mx-auto px-0 sm:px-4">
          <MobileNavigation/>
          <PokemonDetail/>
          <MobileNavigation/>
        </div>
      </div>
    </PokemonDetailContainerContext.Provider>
  );
};