
const BASE_URL = "https://pokeapi.co/api/v2";

export async function getPokemonList(params?: PokemonListParams): Promise<PokemonListResponse> {
  const url = new URL(`${BASE_URL}/pokemon`);
  if (params?.offset) {
    url.searchParams.append("offset", params.offset.toString());
  }
  if (params?.limit) {
    url.searchParams.append("limit", params.limit.toString());
  }

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Error fetching pokemon list: ${response.statusText}`);
  }
  return response.json();
}

export async function getPokemonDetail(params: PokemonDetailParams): Promise<PokemonDetailResponse> {
  const url = `${BASE_URL}/pokemon/${params.idOrName}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error fetching pokemon detail for ${params.idOrName}: ${response.statusText}`);
  }
  return response.json();
}

export async function getPokemonGeneration(params: PokemonGenerationParams): Promise<PokemonGenerationResponse> {
  const url = `${BASE_URL}/generation/${params.idOrName}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error fetching pokemon generation for ${params.idOrName}: ${response.statusText}`);
  }
  return response.json();
}