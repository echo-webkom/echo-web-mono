
import type { ReactNode } from "react";

interface BannerProps {
  dato?: Date;
}

const KLOKKESLETT = "12:15";
const SISTE_DAG = 16;

// Dag i desember → sponsor. Endre navn her, så endres det overalt.
const sponsorer: Record<number, string> = {
  1: "Sumo Vestre Torggate",
  2: "Pro Padle Paradis",
  3: "Fangene på Fortet",
  4: "Paint on Pots Bergen",
  7: "Smykkbar Bergen",
  8: "Splitt Lagunen Bowling",
  9: "Hekkan Bergen",
};

const ukedager = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];

// Finner første dag etter `dag` som har sponsor
function nesteSponsordag(dag: number): number | undefined {
  return Object.keys(sponsorer)
    .map(Number)
    .sort((a, b) => a - b)
    .find((d) => d > dag);
}

// «I morgen» hvis det er neste dag, ellers «På mandag» osv.
function nårTekst(fra: Date, tilDag: number): string {
  if (tilDag === fra.getDate() + 1) return "I morgen";
  const tilDato = new Date(fra.getFullYear(), 11, tilDag);
  return "På " + ukedager[tilDato.getDay()];
}

function hentMelding(dato: Date): ReactNode {
  const dag = dato.getDate();
  const erDesember = dato.getMonth() === 11;
  const erHelg = dato.getDay() === 0 || dato.getDay() === 6;

  if (!erDesember) {
    return <>OBS! Du er litt tidlig ute, kalenderen åpner 1. desember!</>;
  }

  if (dag > SISTE_DAG) {
    return <>Hyggkom sin julekalender er ferdig for i år, men husk å åpne lukene under!</>;
  }

  const sponsor = sponsorer[dag];
  const nesteDag = nesteSponsordag(dag);

  const nesteTekst = nesteDag !== undefined && (
    <>
      <br />
      {nårTekst(dato, nesteDag)} er premien sponset av <strong>{sponsorer[nesteDag]}</strong>!
    </>
  );

  if (erHelg) {
    return (
      <>
        Velkommen!! Neste Hyggkom-kalender er på mandag kl {KLOKKESLETT} på lesesalen!
        {nesteTekst}
      </>
    );
  }

  return (
    <>
      {dag === SISTE_DAG ? "Siste dag med Hyggkoms julekalender!! " : "Velkommen!! "}
      Husk Hyggkom sin julekalender på lesesalen (programmerbar) kl {KLOKKESLETT} i dag!
      {sponsor && (
        <>
          {" "}Premien er sponset av <strong>{sponsor}</strong>!
        </>
      )}
      {nesteTekst}
    </>
  );
}

export function Banner({ dato = new Date() }: BannerProps) {
  return (
    <header className="bg-[#a84d45] p-4 font-semibold text-white">
      {hentMelding(dato)}
    </header>
  );
}