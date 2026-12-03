"use client";

//dataene vi skriver inn for hver luke som har kryssord
export interface KryssordOrd {
  nummer: number; 
  retning: "vannrett" | "loddrett"; 
  rad: number; 
  col: number;
  svar: string;
  hint: string;
}

// brettet, brukes av komponenten
interface KryssordProps {
  ord: KryssordOrd[]; //alle ordene
  storageKey: string;
  tittel?: string;
}

//for hver av ordene, brukes av komponenten. fasit for hver av rutene. 
// komponenten regner det ut fra kryssord lista 
interface Rute {
  bokstav: string;
  nummer?: number;
  vannrett?: number;
  loddrett?: number;
}

//komponenten 
function Kryssord(){
  //utregning 
}

//fordi map 
function nøkkel(rad: number, col: number){
  return ("" + rad +" - " + col).toString() ;
}