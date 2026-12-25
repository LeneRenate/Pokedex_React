import axios from "axios";

export default async function fetchEvolutionChain(chain) {
  let evolutions = [];
  const res = await axios.get(chain);
  const data = res.data.chain;
  // console.log("data: ", data);

  const baby = data.species.name;
  evolutions.push(baby);
  // console.log("baby name: ", baby);

  if (data.evolves_to.length === 0) {
    console.log("no evolutions");
  } else {
    const firstEvo = data.evolves_to[0];
    const firstEvoName = firstEvo.species.name;
    // console.log("firstEvo: ", firstEvo);
    // console.log("firstEvo name: ", firstEvo.species.name);

    evolutions.push(firstEvoName);

    if (firstEvo.evolves_to.length === 0) {
      console.log("only one evolution");
    } else {
      const secEvo = firstEvo.evolves_to[0];
      const secEvoName = secEvo.species.name;
      // console.log("secEvo: ", secEvo);
      // console.log("secEvo name: ", secEvo.species.name);

      evolutions.push(secEvoName);

      if (secEvo.evolves_to.length === 0) {
        console.log("only 2 evolutions");
      }
    }
  }
  console.log("evolutions: ", evolutions);
  return evolutions;
}

// fetchEvolutionChain("https://pokeapi.co/api/v2/evolution-chain/1/");
