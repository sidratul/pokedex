import React from 'react'
import { usePokemonDetailContainerContext } from './PokemonDetailContainerContext';
import Link from 'next/link';

export const DetailNavigation = () => {
  const { pokemonId } = usePokemonDetailContainerContext();
  const previousPokemon = pokemonId -1;
  const nextPokemon = pokemonId +1;

  return (
    <>
      {(previousPokemon > 0) && (
        <Link href={`/${previousPokemon}`} className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-200 p-3 rounded-full shadow-md hover:bg-gray-300 transition-colors duration-200 hidden md:block">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
      )}
      {nextPokemon && (
        <Link href={`/${nextPokemon}`} className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-200 p-3 rounded-full shadow-md hover:bg-gray-300 transition-colors duration-200 hidden md:block">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </>
  )
}
