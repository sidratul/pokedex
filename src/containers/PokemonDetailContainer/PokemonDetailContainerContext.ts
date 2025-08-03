import { createContext, useContext } from "react";

export interface PokemonDetailContainerContextProps {
  pokemonId: number;
}

export const PokemonDetailContainerContext = createContext<PokemonDetailContainerContextProps>({} as PokemonDetailContainerContextProps);
export const usePokemonDetailContainerContext = () => useContext(PokemonDetailContainerContext);

