import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchPokemon, fetchSpecies } from "../api/axiosPokeAPI";
import { getSprite } from "../utils/getSprite";
import capitalize from "../utils/capitalize";
import formatID from "../utils/formatID";
// import fetchEvolutionChain from "../api/getEvolution";

export default function PokemonDetailPage() {
  const params = useParams();
  const id = params.name;

  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState();

  useEffect(() => {
    Promise.all([
      fetchPokemon(id).then(setPokemon),
      fetchSpecies(id).then(setSpecies),
    ]);
  }, [id]);

  if (!pokemon || !species) return <p>Catching the pokemon...</p>;

  const idNo = formatID(id);
  const name = capitalize(pokemon.name);

  const sprite = getSprite(id);

  const typeArray = pokemon.types;
  const types = [];
  for (let i = 0; i < typeArray.length; i++) {
    types.push(typeArray[i].type.name);
  }

  const abilityArray = pokemon.abilities;
  const abilities = [];
  for (let i = 0; i < abilityArray.length; i++) {
    abilities.push(abilityArray[i].ability.name);
  }

  const weight = pokemon.weight / 10;
  const height = pokemon.height / 10;

  const generaEn = species.genera.find((g) => g.language.name === "en");
  const category = generaEn.genus.toLowerCase();

  const habitat = species.habitat?.name ?? "unknown";

  // Evolution - to be moved
  // const evoChain = species.evolution_chain.url;

  return (
    <section className={`h-svh flex flex-col p-8 bg-stone-200`}>
      <div className="flex flex-row space-x-40 items-center">
        {/* img + name + idnumber */}
        <article className={`flex flex-row items-start`}>
          <div>
            <img src={sprite} alt={name} />
          </div>

          <div className="pt-16">
            <p className={`text-4xl`}>{idNo}</p>
            <h1 className={`font-extrabold text-8xl underline`}>{name}</h1>
          </div>
        </article>

        {/* Primary info */}
        <article className={`flex flex-col text-lg leading-8`}>
          <h2 className="text-xl font-semibold">Primary Info</h2>
          <p>Type(s): {types.join(", ")}</p>
          <p>Category: {category}</p>
          <p>Height: {height.toFixed(1)} m</p>
          <p>Weight: {weight.toFixed(1)} kg</p>
          <p>Abilities: {abilities.join(", ")}</p>
          <p>Habitat: {habitat}</p>
        </article>
      </div>

      <div className="flex flex-row">
        {/* Attack + info */}
        <article></article>

        {/* Evolving */}
        {/* <h3>Evolution chain: {evoChain}</h3> */}
        <article></article>
      </div>
    </section>
  );
}
