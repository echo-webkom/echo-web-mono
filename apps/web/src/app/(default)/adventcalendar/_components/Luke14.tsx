import Julequiz from "./Julequiz";
import type { Sporsmaal } from "./Julequiz";

const quizSporsmaal: Array<Sporsmaal> = [
  {
    tekst: "Hvem bestemte datoen vi feirer julen?",
    alternativer: [
      "Keiser Konstantin, år 325",
      "Biskop Liberius av Roma, år 354",
      "Paven Gregor, år 1582",
      "Kong Olav Tryggvason, år 995",
    ],
    riktig: 1,
  },
  {
    tekst: "Hva regnes som verdens største gave?",
    alternativer: [
      "Eiffeltårnet",
      "Big Ben",
      "Frihetsgudinnen (Statue of Liberty)",
      "Operahuset i Sydney",
    ],
    riktig: 2,
  },
  {
    tekst: "Hva heter koret som synger på NRK hver julaften?",
    alternativer: ["Sølvguttene", "Oslo Domkor", "Nidarosdomens guttekor", "Kringkastingskoret"],
    riktig: 0,
  },
  {
    tekst: "Hva feires den 13. desember?",
    alternativer: ["Sankt Nikolas-dagen", "Luciadagen", "Tomasmesse", "Vintersolverv"],
    riktig: 1,
  },
  {
    tekst: "Hvor mange reinsdyr dro opprinnelig sleden til julenissen?",
    alternativer: ["6", "8", "9", "12"],
    riktig: 1,
  },
];

export default function Luke14() {
  return (
    <div>
      <Julequiz sporsmaal={quizSporsmaal} storageKey="julekalender-luke14" />
    </div>
  );
}
