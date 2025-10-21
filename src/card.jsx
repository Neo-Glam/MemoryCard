import { useEffect, useState } from "react";

async function fetchPokemonInfo(id) {
  const reponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const data = await reponse.json();
  return data;
}

export function Card() {
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    const id = Math.floor(Math.random() * (152 - 1) + 1);
    fetchPokemonInfo(id).then(setPokemon)
  },[]);

  if(!pokemon){
    return <p>Chargement...</p>
  }

  return(
    <>
    <div className="carte"><h2>{pokemon.species.name}</h2>
    <img src={pokemon.sprites.front_default} alt="" />
    </div>
    </>
  )
}
