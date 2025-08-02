// src/app/pokemon-detail.tsx
import React from 'react';

interface PokemonDetailProps {
  pokemonId: number;
}

const dummyPokemonDetails = [
  {
    id: 1,
    name: 'Bulbasaur',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
    types: ['Grass', 'Poison'],
    height: 7,
    weight: 69,
    abilities: ['Overgrow', 'Chlorophyll (hidden)'],
    stats: [
      { name: 'HP', base_stat: 45 },
      { name: 'Attack', base_stat: 49 },
      { name: 'Defense', base_stat: 49 },
      { name: 'Special Attack', base_stat: 65 },
      { name: 'Special Defense', base_stat: 65 },
      { name: 'Speed', base_stat: 45 },
    ],
    description: 'A strange seed was planted on its back at birth. The plant sprouts and grows with this Pokémon.',
  },
  {
    id: 2,
    name: 'Ivysaur',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/2.png',
    types: ['Grass', 'Poison'],
    height: 10,
    weight: 130,
    abilities: ['Overgrow', 'Chlorophyll (hidden)'],
    stats: [
      { name: 'HP', base_stat: 60 },
      { name: 'Attack', base_stat: 62 },
      { name: 'Defense', base_stat: 63 },
      { name: 'Special Attack', base_stat: 80 },
      { name: 'Special Defense', base_stat: 80 },
      { name: 'Speed', base_stat: 60 },
    ],
    description: 'When the bulb on its back grows large, it appears to lose the ability to stand on its hind legs.',
  },
  {
    id: 3,
    name: 'Venusaur',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png',
    types: ['Grass', 'Poison'],
    height: 20,
    weight: 1000,
    abilities: ['Overgrow', 'Chlorophyll (hidden)'],
    stats: [
      { name: 'HP', base_stat: 80 },
      { name: 'Attack', base_stat: 82 },
      { name: 'Defense', base_stat: 83 },
      { name: 'Special Attack', base_stat: 100 },
      { name: 'Special Defense', base_stat: 100 },
      { name: 'Speed', base_stat: 80 },
    ],
    description: 'The plant blooms when it is absorbing solar energy. It stays on the move to seek sunlight.',
  },
  {
    id: 4,
    name: 'Charmander',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
    types: ['Fire'],
    height: 6,
    weight: 85,
    abilities: ['Blaze', 'Solar Power (hidden)'],
    stats: [
      { name: 'HP', base_stat: 39 },
      { name: 'Attack', base_stat: 52 },
      { name: 'Defense', base_stat: 43 },
      { name: 'Special Attack', base_stat: 60 },
      { name: 'Special Defense', base_stat: 50 },
      { name: 'Speed', base_stat: 65 },
    ],
    description: 'It has a preference for hot things. When it rains, steam is said to spout from the tip of its tail.',
  },
  {
    id: 5,
    name: 'Charmeleon',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/5.png',
    types: ['Fire'],
    height: 11,
    weight: 190,
    abilities: ['Blaze', 'Solar Power (hidden)'],
    stats: [
      { name: 'HP', base_stat: 58 },
      { name: 'Attack', base_stat: 64 },
      { name: 'Defense', base_stat: 58 },
      { name: 'Special Attack', base_stat: 80 },
      { name: 'Special Defense', base_stat: 65 },
      { name: 'Speed', base_stat: 80 },
    ],
    description: 'It has a barbaric nature. In battle, it whips its fiery tail around and slashes away with sharp claws.',
  },
  {
    id: 6,
    name: 'Charizard',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png',
    types: ['Fire', 'Flying'],
    height: 17,
    weight: 905,
    abilities: ['Blaze', 'Solar Power (hidden)'],
    stats: [
      { name: 'HP', base_stat: 78 },
      { name: 'Attack', base_stat: 84 },
      { name: 'Defense', base_stat: 78 },
      { name: 'Special Attack', base_stat: 109 },
      { name: 'Special Defense', base_stat: 85 },
      { name: 'Speed', base_stat: 100 },
    ],
    description: 'Charizard flies around the sky in search of powerful opponents. It breathes fire of such high temperature that it melts anything. However, it never turns its fiery breath on any opponent weaker than itself.',
  },
  {
    id: 7,
    name: 'Squirtle',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',
    types: ['Water'],
    height: 5,
    weight: 90,
    abilities: ['Torrent', 'Rain Dish (hidden)'],
    stats: [
      { name: 'HP', base_stat: 44 },
      { name: 'Attack', base_stat: 48 },
      { name: 'Defense', base_stat: 65 },
      { name: 'Special Attack', base_stat: 50 },
      { name: 'Special Defense', base_stat: 64 },
      { name: 'Speed', base_stat: 43 },
    ],
    description: 'When it retracts its long neck into its shell, it squirts out water with vigorous force.',
  },
  {
    id: 8,
    name: 'Wartortle',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/8.png',
    types: ['Water'],
    height: 10,
    weight: 225,
    abilities: ['Torrent', 'Rain Dish (hidden)'],
    stats: [
      { name: 'HP', base_stat: 59 },
      { name: 'Attack', base_stat: 63 },
      { name: 'Defense', base_stat: 80 },
      { name: 'Special Attack', base_stat: 65 },
      { name: 'Special Defense', base_stat: 80 },
      { name: 'Speed', base_stat: 58 },
    ],
    description: 'It is said to live 10,000 years. Its furry tail is popular as a symbol of longevity.',
  },
  {
    id: 9,
    name: 'Blastoise',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png',
    types: ['Water'],
    height: 16,
    weight: 855,
    abilities: ['Torrent', 'Rain Dish (hidden)'],
    stats: [
      { name: 'HP', base_stat: 79 },
      { name: 'Attack', base_stat: 83 },
      { name: 'Defense', base_stat: 100 },
      { name: 'Special Attack', base_stat: 85 },
      { name: 'Special Defense', base_stat: 105 },
      { name: 'Speed', base_stat: 78 },
    ],
    description: 'A brutal Pokémon with an armored body and powerful water cannons on its back.',
  },
];

const PokemonDetail = ({ pokemonId }: PokemonDetailProps) => {
  const pokemon = dummyPokemonDetails.find((p) => p.id === pokemonId);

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
    switch (type) {
      case 'Grass': return 'bg-green-500';
      case 'Poison': return 'bg-purple-500';
      case 'Fire': return 'bg-red-500';
      case 'Water': return 'bg-blue-500';
      case 'Flying': return 'bg-indigo-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 lg:p-10 flex flex-col lg:flex-row items-center lg:items-start lg:space-x-8">
        <div className="flex-shrink-0 mb-6 lg:mb-0">
          <img
            src={pokemon.image}
            alt={pokemon.name}
            className="w-64 h-64 object-contain"
          />
        </div>

        <div className="flex-grow text-center lg:text-left">
          <h1 className="text-5xl font-bold capitalize mb-2">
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

          <p className="text-gray-700 text-lg mb-6">
            {pokemon.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h2 className="text-2xl font-semibold mb-3">Profile</h2>
              <ul className="text-gray-700 text-lg">
                <li><span className="font-medium">Height:</span> {pokemon.height / 10} m</li>
                <li><span className="font-medium">Weight:</span> {pokemon.weight / 10} kg</li>
                <li><span className="font-medium">Abilities:</span> {pokemon.abilities.join(', ')}</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-3">Stats</h2>
              {pokemon.stats.map((stat) => (
                <div key={stat.name} className="flex items-center mb-2">
                  <span className="w-28 font-medium text-lg">{formatStatName(stat.name)}:</span>
                  <div className="flex-grow bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-blue-500 h-4 rounded-full"
                      style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                    ></div>
                  </div>
                  <span className="ml-3 text-lg font-semibold">{stat.base_stat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetail;