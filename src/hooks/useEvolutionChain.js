import { useEffect, useState } from "react";
import { fetchPokemon, fetchSpecies } from "../api/axiosPokeAPI";
import fetchEvolutionChain from "../api/getEvolution";

export default function useEvolutionChain(id) {
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [evolutions, setEvolutions] = useState([]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const [pokemonData, speciesData] = await Promise.all([
        fetchPokemon(id),
        fetchSpecies(id),
      ]);
      const evoData = await fetchEvolutionChain(
        speciesData.evolution_chain.url,
      );

      if (cancelled) return;
      setPokemon(pokemonData);
      setSpecies(speciesData);
      setEvolutions(evoData);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return { pokemon, species, evolutions };
}
