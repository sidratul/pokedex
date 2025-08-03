import React from 'react'
import { usePokemonDetailContainerContext } from './PokemonDetailContainerContext'
import Link from 'next/link';

export const MobileNavigation = () => {
  const { pokemonId } = usePokemonDetailContainerContext();
  const previousPokemon = pokemonId -1;
  const nextPokemon = pokemonId +1;

  return (
    <div className="flex justify-between mb-4 md:hidden px-4">
      {previousPokemon > 0 && (
        <Link href={`/${previousPokemon}`} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Prev
        </Link>
      )}

      {nextPokemon && (
        <Link href={`/${nextPokemon}`} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full flex items-center">
          Next
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </div>

  )
}
