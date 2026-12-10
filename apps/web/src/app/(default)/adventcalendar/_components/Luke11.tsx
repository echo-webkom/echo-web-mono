import Julequiz from "./Julequiz";
import type { Sporsmaal } from "./Julequiz";

const quizSporsmaal: Array<Sporsmaal> = [
  {
    tekst: "Hva er den nest mest avspilte julesangen?",

    alternativer: [
      "Julekveldsvise - Alf Prøysen",
      "Mistletoe - Justin Bieber",
      "All I Want for Christmas Is You - Mariah Carey",
      "Last Christmas - Wham!",
    ],
    riktig: 3,
  },
  {
    tekst: "Hvor mange reinsdyr har nissen?",
    alternativer: ["8", "9", "432", "7"],
    riktig: 1,
  },
  {
    tekst: "Hvilke to språk snakket skuespillerne i «Tre nøtter til Askepott» under innspillingen?",
    alternativer: [
      "slovakisk og russisk",
      "slovensk og tysk",
      "tysk og tsjekkisk",
      "tsjekkisk og slovakisk",
    ],
    riktig: 2,
  },
  {
    tekst: "Sann/Usann: Coca-Cola ga julenissen den røde drakten",
    alternativer: ["Sann", "Usann"],
    riktig: 1,
  },
  {
    tekst:
      "I hvilket europeisk land er det tradisjon at en heks flyr rundt på en kost og gir gaver og godteri til snille barn i jula?",
    alternativer: ["Italia", "Kazakhstan", "Polen", "Brazil"],
    riktig: 0,
  },
];

export default function Luke11() {
  return (
    <div>
      <Julequiz sporsmaal={quizSporsmaal} storageKey="julekalender-luke11" />
    </div>
  );
}
