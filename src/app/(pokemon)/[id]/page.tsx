import { PokemonDetail } from '@/containers/PokemonDetail';
import React from 'react';

export default async  function PokemonDetailPage({ params }: { params: { id: string } }) {
   const { id } = await params;

  return (
    <main>
      <PokemonDetail pokemonId={Number(id)} />
    </main>
  );
}
