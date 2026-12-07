import Kryssord, { type KryssordOrd } from "./Kryssord";

const ord: Array<KryssordOrd> = [
  {
    nummer: 1,
    retning: "vannrett",
    rad: 0,
    col: 0,
    svar: "KRYBBE",
    hint: "Den aller første sengen i julefortellingen",
  },
  {
    nummer: 4,
    retning: "vannrett",
    rad: 2,
    col: 0,
    svar: "MISTELTEIN",
    hint: "Står du under denne, kan du vente deg et kyss",
  },
  {
    nummer: 6,
    retning: "vannrett",
    rad: 5,
    col: 2,
    svar: "RISKREM",
    hint: "Gårsdagens grøt i festdrakt",
  },
  { nummer: 8, retning: "vannrett", rad: 7, col: 4, svar: "ADVENT", hint: "Latin for ankomst" },
  {
    nummer: 9,
    retning: "vannrett",
    rad: 10,
    col: 1,
    svar: "SMULTRING",
    hint: "Frityrkokt julekake med hull i midten",
  },
  {
    nummer: 1,
    retning: "loddrett",
    rad: 0,
    col: 0,
    svar: "KOMPILATOR",
    hint: "Oversetter det du skriver til noe maskinen forstår",
  },
  {
    nummer: 2,
    retning: "loddrett",
    rad: 0,
    col: 9,
    svar: "BINÆR",
    hint: "Tallsystem med bare to sifre",
  },
  {
    nummer: 3,
    retning: "loddrett",
    rad: 1,
    col: 7,
    svar: "BETLEHEM",
    hint: "Byen der det hele startet",
  },
  {
    nummer: 5,
    retning: "loddrett",
    rad: 2,
    col: 2,
    svar: "SVOR",
    hint: "Det sprø på toppen av ribba",
  },
  {
    nummer: 7,
    retning: "loddrett",
    rad: 5,
    col: 4,
    svar: "STABEL",
    hint: "Datastruktur der den siste inn er den første ut",
  },
];

export default function Luke12() {
  return <Kryssord ord={ord} storageKey="julekalender-luke-12" tittel="Julekryssord" />;
}
