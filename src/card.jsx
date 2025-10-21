import { useEffect, useState, useContext } from "react";
import { PokemonContext } from "./board";

async function fetchPokemonInfo(id) {
  const reponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const data = await reponse.json();
  return data;
}

export function Card() {
  const [pokemon, setPokemon] = useState(null);
  const [pokemonList,setPokemonList] = useContext(PokemonContext)

  useEffect(() => {
    const id = Math.floor(Math.random() * (152 - 1) + 1);
    fetchPokemonInfo(id).then(setPokemon)
  },[pokemonList]);

  if(!pokemon){
    return <p>Chargement...</p>
  }

  return(
    <>
    <div className="carte" onClick={()=>{setPokemonList([...pokemonList,pokemon.id])
    }}><h2>{pokemon.name}</h2>
    <img src={pokemon.sprites.front_default} alt="" />
    </div>
    </>
  )
}
