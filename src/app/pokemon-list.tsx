import React from 'react';
import Link from 'next/link';

const dummyPokemonList = [
  { id: 1, name: 'Bulbasaur', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png', types: ['Grass', 'Poison'] },
  { id: 2, name: 'Ivysaur', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png', types: ['Grass', 'Poison'] },
  { id: 3, name: 'Venusaur', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png', types: ['Grass', 'Poison'] },
  { id: 4, name: 'Charmander', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png', types: ['Fire'] },
  { id: 5, name: 'Charmeleon', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/5.png', types: ['Fire'] },
  { id: 6, name: 'Charizard', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png', types: ['Fire', 'Flying'] },
  { id: 7, name: 'Squirtle', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png', types: ['Water'] },
  { id: 8, name: 'Wartortle', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/8.png', types: ['Water'] },
  { id: 9, name: 'Blastoise', image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/9.png', types: ['Water'] },
];

const PokemonList = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold text-center mb-8">Pokémon List</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {dummyPokemonList.map((pokemon) => (
          <Link href={`/pokemon/${pokemon.id}`} key={pokemon.id}>
            <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center cursor-pointer hover:shadow-lg transition-shadow duration-200">
              <img src={pokemon.image} alt={pokemon.name} className="w-32 h-32 object-contain mb-4" />
              <h2 className="text-xl font-semibold capitalize">{pokemon.name}</h2>
              <p className="text-gray-600">#{String(pokemon.id).padStart(3, '0')}</p>
              <div className="flex space-x-2 mt-2">
                {pokemon.types.map((type) => (
                  <span key={type} className={`px-3 py-1 rounded-full text-sm font-medium ${
                    type === 'Grass' ? 'bg-green-200 text-green-800' :
                    type === 'Poison' ? 'bg-purple-200 text-purple-800' :
                    type === 'Fire' ? 'bg-red-200 text-red-800' :
                    type === 'Water' ? 'bg-blue-200 text-blue-800' :
                    type === 'Flying' ? 'bg-indigo-200 text-indigo-800' :
                    'bg-gray-200 text-gray-800'
                  }`}>
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PokemonList;