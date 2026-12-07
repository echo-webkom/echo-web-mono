import Kryssord, { type KryssordOrd } from "./Kryssord";

const ord: Array<KryssordOrd> = [
  {
    nummer: 1,
    retning: "vannrett",
    rad: 0,
    col: 0,
    svar: "BUG",
    hint: "Feil i koden som må fikses før jul",
  },
  { nummer: 3, retning: "vannrett", rad: 1, col: 5, svar: "LISTE", hint: "Ønske___ til nissen" },
  {
    nummer: 5,
    retning: "vannrett",
    rad: 3,
    col: 1,
    svar: "REKURSJON",
    hint: "Når en funksjon kaller på seg selv",
  },
  { nummer: 8, retning: "vannrett", rad: 5, col: 0, svar: "REINSDYR", hint: "Trekker sleden" },
  { nummer: 10, retning: "vannrett", rad: 7, col: 2, svar: "SLØYFE", hint: "Pynt på en gave" },
  {
    nummer: 2,
    retning: "loddrett",
    rad: 0,
    col: 2,
    svar: "GAVE",
    hint: "Ligger under treet på julaften",
  },
  {
    nummer: 4,
    retning: "loddrett",
    rad: 1,
    col: 7,
    svar: "STJERNE",
    hint: "På toppen av juletreet",
  },
  { nummer: 6, retning: "loddrett", rad: 3, col: 9, svar: "NODE", hint: "Punkt i en graf" },
  {
    nummer: 7,
    retning: "loddrett",
    rad: 4,
    col: 0,
    svar: "TRE",
    hint: "Pyntes kanskje lille julaften (eller datastruktur med rot og blader)",
  },
  { nummer: 9, retning: "loddrett", rad: 5, col: 4, svar: "SNØ", hint: "Nedbør i minusgrader" },
];

export default function Luke07() {
  return <Kryssord ord={ord} storageKey="julekalender-luke-7" tittel="Julekryssord" />;
}
