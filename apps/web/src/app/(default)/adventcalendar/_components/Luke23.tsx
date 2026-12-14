import Julequiz from "./Julequiz";
import type { Sporsmaal } from "./Julequiz";

const quizSporsmaal: Array<Sporsmaal> = [
  {
    tekst: "Hvor mange ganger snubler hovmesteren over tigerteppet?",
    alternativer: ["5", "7", "9", "11"],
    riktig: 3,
  },
  {
    tekst: "Hvilke bursdag feirer Miss Sophie??",
    alternativer: ["80", "85", "90", "95"],
    riktig: 2,
  },
  {
    tekst: "Hva heter hovmesteren?",
    alternativer: ["James", "Toby", "Charles", "William"],
    riktig: 0,
  },
  {
    tekst: "Hvor mange gjester er det rundt bordet (som ikke er der)?",
    alternativer: ["2", "3", "4", "6"],
    riktig: 2,
  },
  {
    tekst: "Hva svarer Miss Sophie når James spør «Same procedure as last year?»",
    alternativer: [
      "Same procedure as every year, James!",
      "Not this year, James!",
      "Just a little bit, James!",
      "Happy New Year, James!",
    ],
    riktig: 0,
  },
];

export default function Luke23() {
  return (
    <div>
      <Julequiz sporsmaal={quizSporsmaal} storageKey="julekalender-luke23" />
    </div>
  );
}
