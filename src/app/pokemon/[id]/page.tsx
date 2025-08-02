import PokemonDetail from '../../pokemon-detail';

export default function PokemonDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  return (
    <main>
      <PokemonDetail pokemonId={parseInt(id)} />
    </main>
  );
}