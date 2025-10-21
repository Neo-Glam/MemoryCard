import { useState,createContext} from "react";
import { Card } from "./card";

// eslint-disable-next-line react-refresh/only-export-components
export const PokemonContext = createContext();

 export function Board(){
    const [pokemonList,setPokemonList] = useState([])

    return(
        <>
        <PokemonContext.Provider value={[pokemonList,setPokemonList]}>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
            <Card></Card>
        </PokemonContext.Provider>
        </>
    )
}