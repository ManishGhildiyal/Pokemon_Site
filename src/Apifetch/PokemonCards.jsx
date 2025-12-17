import React from "react";

const PokemonCards = ({ pokemondata }) => {
  return (
    <div>
      <li>
        <img
          src={pokemondata.sprites.other.dream_world.front_default}
          alt={pokemondata.name}
        />
        <section>
          <h2>
            <span>{pokemondata.name}</span>
          </h2>
          <div>
            <p>
              <span>
                {pokemondata.types
                  .map((curType) => curType.type.name)
                  .join(", ")}
              </span>
            </p>
          </div>
          <p>
            <span>Height : {pokemondata.height}</span>
          </p>
          <p>
            <span>Weight : {pokemondata.weight}</span>
          </p>
          <p>
            <span>Experience : {pokemondata.base_experience}</span>
          </p>
          <p>
            <span>Speed : {pokemondata.stats[5].base_stat}</span>
          </p>
          <p>
            <span>Attack : {pokemondata.stats[1].base_stat}</span>
          </p>
          <p>
            <span>
              Abilities : {pokemondata.abilities
                .map((abilityinfo) => abilityinfo.ability.name)
                .slice(0, 1 )
                .join(", ")
                }
            </span>
          </p>
        </section>
      </li>
    </div>
  );
};

export default PokemonCards;
