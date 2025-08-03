"use client";

import React from 'react';
import { getPokemonDetail } from '@/services/pokemon';
import { PokeTypeLabel } from '@/components/PokeTypeLabel';
import { usePokemonDetailContainerContext } from './PokemonDetailContainerContext';
import { DetailNavigation } from './DetailNavigation';

export const PokemonDetail = () => {
  const { pokemonId  } = usePokemonDetailContainerContext();
  const { data, loading } = getPokemonDetail(pokemonId);

  const formatStatName = (name: string) => {
    switch (name) {
      case 'hp': return 'HP';
      case 'attack': return 'Attack';
      case 'defense': return 'Defense';
      case 'special-attack': return 'Sp. Atk';
      case 'special-defense': return 'Sp. Def';
      case 'speed': return 'Speed';
      default: return name;
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-4 text-center text-red-500 text-2xl font-bold">
        Loading
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mx-auto p-4 text-center text-red-500 text-2xl font-bold">
        Pokémon not found!
      </div>
    );
  }
    
  const pokemon = data?.pokemon_v2_pokemon_by_pk;
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 lg:p-10 flex flex-col lg:flex-row items-center lg:items-start lg:space-x-10 relative">
      <DetailNavigation/>

      {/* TODO: create as component */}
      <div className="flex-shrink-0 mb-6 lg:mb-0 bg-gray-50 rounded-lg p-4 flex items-center justify-center w-full lg:w-1/3 xl:w-1/4">
        <img
          src={pokemon.pokemon_v2_pokemonsprites[0].sprites.other['official-artwork'].front_default}
          alt={pokemon.name}
          className="w-64 h-64 object-contain"
        />
      </div>

      <div className="flex-grow text-center lg:text-left">
        <h1 className="text-5xl font-bold capitalize text-gray-800 mb-2">
          {pokemon.name}
        </h1>
        <p className="text-2xl text-gray-600 mb-4">
          #{String(pokemon.id).padStart(3, '0')}
        </p>

        <div className="flex justify-center lg:justify-start space-x-3 mb-6">
          {pokemon.pokemon_v2_pokemontypes.map((type) => (
            <PokeTypeLabel 
              key={type.pokemon_v2_type.name}
              type={type.pokemon_v2_type.name}
            />
          ))}
        </div>

        {/* <p className="text-gray-700 text-lg leading-relaxed mb-6">
          {pokemon.description}
        </p> */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
          {/* TODO: create as component */}

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">Profile</h2>
            <ul className="text-gray-700 text-lg space-y-2">
              <li><span className="font-medium">Height:</span> {pokemon.height / 10} m</li>
              <li><span className="font-medium">Weight:</span> {pokemon.weight / 10} kg</li>
              <li><span className="font-medium">Abilities:</span> {pokemon.pokemon_v2_pokemonabilities.map(a => a.pokemon_v2_ability.name).join(',')}</li>
            </ul>
          </div>


          {/* TODO: create as component */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">Stats</h2>
            {pokemon.pokemon_v2_pokemonstats.map((stat) => (
              <div key={stat.pokemon_v2_stat.name} className="flex items-center mb-2">
                <span className="w-28 font-medium text-lg text-gray-700">{formatStatName(stat.pokemon_v2_stat.name)}:</span>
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
  )
}
