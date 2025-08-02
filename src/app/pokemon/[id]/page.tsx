import PokemonDetail from '../../pokemon-detail';

export default async function PokemonDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params; // Await params before destructuring
  return (
    <main>
      <PokemonDetail pokemonId={parseInt(id)} />
    </main>
  );
}
