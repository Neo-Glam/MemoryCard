import { useState, createContext } from "react";
import { Card } from "./card";

// eslint-disable-next-line react-refresh/only-export-components
export const PokemonContext = createContext();

export function Board() {
  const [pokemonList, setPokemonList] = useState([]);
  const [counter,setCounter] = useState(0);
  const [score,setScore] = useState(0);

  return (
    
    <div className="plateau">
        <div className="score">
            <p>Score : {counter}</p>
            <p>HighScore : {score}</p>
        </div>
          <PokemonContext.Provider value={[pokemonList, setPokemonList,counter,setCounter,score,setScore]}>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            
          </PokemonContext.Provider>
    </div>
    
  );
}
