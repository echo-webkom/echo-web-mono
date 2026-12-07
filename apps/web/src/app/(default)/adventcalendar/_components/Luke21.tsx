import Kryssord, { type KryssordOrd } from "./Kryssord";

const ord: Array<KryssordOrd> = [
  { nummer: 1, retning: "loddrett", rad: 3, col: 0, svar: "KLE", hint: "Ta på seg klær" },
  {
    nummer: 3,
    retning: "loddrett",
    rad: 1,
    col: 1,
    svar: "GRAVE",
    hint: "___ fram bilden fra snøen",
  },
  {
    nummer: 5,
    retning: "loddrett",
    rad: 0,
    col: 2,
    svar: "GRANA",
    hint: "Pyntes med kuler og glitter",
  },
  { nummer: 7, retning: "loddrett", rad: 0, col: 3, svar: "RING", hint: "Slå på __" },
  { nummer: 9, retning: "loddrett", rad: 0, col: 4, svar: "OSS", hint: "Vi" },

  { nummer: 2, retning: "vannrett", rad: 0, col: 2, svar: "GRO", hint: "Vokse" },
  { nummer: 4, retning: "vannrett", rad: 1, col: 1, svar: "GRIS", hint: "Marsipan__" },
  {
    nummer: 6,
    retning: "vannrett",
    rad: 2,
    col: 0,
    svar: "KRANS",
    hint: "Den har fire lys i adventstiden",
  },
  { nummer: 8, retning: "vannrett", rad: 3, col: 0, svar: "LANG", hint: "Ventetid til julaften" },
  { nummer: 10, retning: "vannrett", rad: 4, col: 0, svar: "EVA", hint: "Adam og __" },
];

export default function Luke21() {
  return <Kryssord ord={ord} storageKey="julekalender-luke-21" tittel="JuleKryssord" />;
}
