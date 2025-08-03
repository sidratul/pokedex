import React from 'react';
import { PokemonDetail } from './PokemonDetail';

export default async  function PokemonDetailPage({ params }: { params: { id: string } }) {
   const { id } = await params;

  return (
    <main>
      <PokemonDetail pokemonId={Number(id)} />
    </main>
  );
}
