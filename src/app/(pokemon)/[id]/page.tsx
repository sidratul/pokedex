import React from 'react';
import { PokemonDetailContainer } from '@/containers/PokemonDetailContainer';

export default async  function PokemonDetailPage({ params }: { params: { id: string } }) {
   const { id } = await params;

  return (
    <main>
      <PokemonDetailContainer pokemonId={Number(id)} />
    </main>
  );
}
