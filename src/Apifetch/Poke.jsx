import React from "react";
import { useState, useEffect } from "react";
import "./Poke.css";
import PokemonCards from "./PokemonCards";

const Poke = () => {
  const [pokemons, setPokemons] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");

  const Api = "https://pokeapi.co/api/v2/pokemon?limit=30";

  // const Pokemon = () => {
  //   fetch(Api)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setPokemons(data);
  //       setLoading(false);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //       setError(error)
  //       setLoading(false);
  //     });
  // };

  // using Await and Async

  const Pokemon = async () => {
    try {
      const res = await fetch(Api);
      const data = await res.json();

      const detailedPokemon = data.results.map(async (curPokemon) => {
        const res = await fetch(curPokemon.url);
        const data = await res.json();
        return data;
      });
      const detailedResonse = await Promise.all(detailedPokemon);
      console.log(detailedResonse);
      setPokemons(detailedResonse);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setError(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    Pokemon();
  }, []);

  // Search Functionality

  const SearchPokemon = pokemons.filter((curPokemon) => {
   return curPokemon.name.toLowerCase().includes(search.toLowerCase())
});

  if (loading)
    return (
      <div>
        <h1> Loading...</h1>
      </div>
    );

  if (error)
    return (
      <div>
        <h1>Error : {error.message}</h1>
      </div>
    );

  return (
    <div>
      <section>
        <header>
          <h1>Lets Catch The Pokemon</h1>
        </header>
        <div>
          <input
            type="text"
            placeholder="Search Your Pokemon"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <ul>
          {SearchPokemon.map((curPokemon) => {
            return (
              <PokemonCards key={curPokemon.id} pokemondata={curPokemon} />
            );
          })}
        </ul>
      </section>
    </div>
  );
};

export default Poke;
