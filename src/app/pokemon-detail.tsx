// src/app/pokemon-detail.tsx
import React from 'react';
import Link from 'next/link';
import { dummyPokemonDetails } from '../data/pokemonData';

interface PokemonDetailProps {
  pokemonId: number;
}

const PokemonDetail = ({ pokemonId }: PokemonDetailProps) => {
  const pokemon = dummyPokemonDetails.find((p) => p.id === pokemonId);
  const currentIndex = dummyPokemonDetails.findIndex((p) => p.id === pokemonId);
  const previousPokemon = currentIndex > 0 ? dummyPokemonDetails[currentIndex - 1] : null;
  const nextPokemon = currentIndex < dummyPokemonDetails.length - 1 ? dummyPokemonDetails[currentIndex + 1] : null;

  if (!pokemon) {
    return (
      <div className="container mx-auto p-4 text-center text-red-500 text-2xl font-bold">
        Pokémon not found!
      </div>
    );
  }

  const formatStatName = (name: string) => {
    switch (name) {
      case 'HP': return 'HP';
      case 'Attack': return 'Attack';
      case 'Defense': return 'Defense';
      case 'Special Attack': return 'Sp. Atk';
      case 'Special Defense': return 'Sp. Def';
      case 'Speed': return 'Speed';
      default: return name;
    }
  };

  const getTypeColorClass = (type: string) => {
    switch (type.toLowerCase()) {
      case 'grass': return 'bg-green-500';
      case 'poison': return 'bg-purple-500';
      case 'fire': return 'bg-red-500';
      case 'water': return 'bg-blue-500';
      case 'flying': return 'bg-indigo-500';
      case 'bug': return 'bg-lime-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <header className="bg-red-600 text-white p-4 shadow-md mb-8">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-xl font-bold hover:underline">
            ← Back to Pokédex
          </Link>
          <h1 className="text-3xl font-bold">Pokédex</h1>
          <div></div> {/* Placeholder for right side if needed */}
        </div>
      </header>

      <div className="container mx-auto px-0 sm:px-4">
        {/* Mobile Navigation Buttons (Top) */}
        <div className="flex justify-between mb-4 md:hidden px-4">
          {previousPokemon ? (
            <Link href={`/pokemon/${previousPokemon.id}`} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Prev
            </Link>
          ) : (
            <div></div>
          )}
          {nextPokemon ? (
            <Link href={`/pokemon/${nextPokemon.id}`} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full flex items-center">
              Next
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : (
            <div></div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 lg:p-10 flex flex-col lg:flex-row items-center lg:items-start lg:space-x-10 relative">
          {/* Desktop Navigation Buttons (Sides) */}
          {previousPokemon && (
            <Link href={`/pokemon/${previousPokemon.id}`} className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-200 p-3 rounded-full shadow-md hover:bg-gray-300 transition-colors duration-200 hidden md:block">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
          )}
          {nextPokemon && (
            <Link href={`/pokemon/${nextPokemon.id}`} className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-200 p-3 rounded-full shadow-md hover:bg-gray-300 transition-colors duration-200 hidden md:block">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}

          {/* Pokemon Image Section */}
          <div className="flex-shrink-0 mb-6 lg:mb-0 bg-gray-50 rounded-lg p-4 flex items-center justify-center w-full lg:w-1/3 xl:w-1/4">
            <img
              src={pokemon.image}
              alt={pokemon.name}
              className="w-64 h-64 object-contain"
            />
          </div>

          {/* Pokemon Info Section */}
          <div className="flex-grow text-center lg:text-left">
            <h1 className="text-5xl font-bold capitalize text-gray-800 mb-2">
              {pokemon.name}
            </h1>
            <p className="text-2xl text-gray-600 mb-4">
              #{String(pokemon.id).padStart(3, '0')}
            </p>

            <div className="flex justify-center lg:justify-start space-x-3 mb-6">
              {pokemon.types.map((type) => (
                <span
                  key={type}
                  className={`px-4 py-1 rounded-full text-lg font-semibold text-white ${getTypeColorClass(type)}`}
                >
                  {type}
                </span>
              ))}
            </div>

            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              {pokemon.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">Profile</h2>
                <ul className="text-gray-700 text-lg space-y-2">
                  <li><span className="font-medium">Height:</span> {pokemon.height / 10} m</li>
                  <li><span className="font-medium">Weight:</span> {pokemon.weight / 10} kg</li>
                  <li><span className="font-medium">Abilities:</span> {pokemon.abilities.join(', ')}</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">Stats</h2>
                {pokemon.stats.map((stat) => (
                  <div key={stat.name} className="flex items-center mb-2">
                    <span className="w-28 font-medium text-lg text-gray-700">{formatStatName(stat.name)}:</span>
                    <div className="flex-grow bg-gray-200 rounded-full h-4">
                      <div
                        className="bg-blue-500 h-4 rounded-full"
                        style={{ width: `${(stat.base_stat / 255) * 100}%` }} // Max base stat is 255
                      ></div>
                    </div>
                    <span className="ml-3 text-lg font-semibold text-gray-800">{stat.base_stat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Buttons (Bottom) */}
        <div className="flex justify-between mt-6 md:hidden px-4">
          {previousPokemon ? (
            <Link href={`/pokemon/${previousPokemon.id}`} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Prev
            </Link>
          ) : (
            <div></div>
          )}
          {nextPokemon ? (
            <Link href={`/pokemon/${nextPokemon.id}`} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full flex items-center">
              Next
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : (
            <div></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PokemonDetail;
