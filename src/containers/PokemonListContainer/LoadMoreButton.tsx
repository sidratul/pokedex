import { getPokemonList } from '@/services/pokemon';
import React from 'react'

export const LoadMoreButton = () => {
  const { data, fetchMore } = getPokemonList({
    limit: 10,
    offset: 0,
  });
  
  if (!data) {
    return <></>
  }
  
  const pokemons = data.pokemon_v2_pokemon;

  const handleFetchMore = () => {
    fetchMore({
      variables: {
        offset: pokemons.length,
      },
      updateQuery: (previousResult, { fetchMoreResult }) => {
        if (!fetchMoreResult) return previousResult;
        
        return {
          ...previousResult,
          pokemon_v2_pokemon: [
            ...previousResult.pokemon_v2_pokemon,
            ...fetchMoreResult.pokemon_v2_pokemon,
          ],
        };
      },
    });
  };
  
  return (
    <div className="text-center mt-10">
      <button 
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full text-lg shadow-lg transition-colors duration-300"
        onClick={handleFetchMore}
      >
        Load More Pokémon
      </button>
    </div>
  )
}
