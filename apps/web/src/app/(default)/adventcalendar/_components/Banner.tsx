import type { ReactNode } from "react";

interface BannerProps {
  dato?: Date;
}

//ikkje skriv "husk å åpne dagens luke" på slutten, det er allerede med senere
const dagsmeldinger: Record<number, ReactNode> = {
  1: (
    <>
      Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!
      Premien er sponset av <strong>Sumo Vestre Torggate</strong>
      <br /> I morgen er premien sponset av Pro Paddle Paradis!
    </>
  ),
  2: (
    <>
      Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!
      Premien er sponset av <strong>Pro Paddle Pardis</strong>
      <br /> I morgen er premien sponset av Fangene på Fortet!
    </>
  ),
  3: (
    <>
      Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!
      Premien er sponset av <strong>Fangene på Fortet</strong>
      <br /> I morgen er premien sponset av Paint on Pots Bergen!
    </>
  ),
  4: (
    <>
      Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!
      Premien er sponset av <strong>Paint On Pots Bergen</strong>
      <br /> På mandag er premien sponset av Smykbar Bergen!
    </>
  ),
  5: "På mandag er premien sponset av Smykkbar Bergen!",
  6: "På mandag er premien sponset av Smykbar Bergen!",
  7: (
    <>
      Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!
      Premien er sponset av <strong>Smykbar Bergen</strong>
      <br /> I morgen er premien sponset av Splitt Lagunen Bowling!
    </>
  ),
  8: (
    <>
      Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!
      Premien er sponset av <strong>Splitt Lagunen Bergen</strong>
      <br /> I morgen er premien sponset av Hekkan Bergen!
    </>
  ),
  9: (
    <>
      Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!
      Premien er sponset av <strong>Hekkan Bergen</strong>
    </>
  ),
  10: "Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!",
  11: "Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!",
  12: "Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!",
  13: "Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!",
  14: "Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!",
  15: "Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!",
  16: "Velkommen!! Husk å møte opp til Hyggkom sin fysiske julekalender i programmerbar kl 1200 idag!",
};

function hentMelding(dato: Date): ReactNode {
  const måned = dato.getMonth();
  const dag = dato.getDate();

  if (måned < 11) return "OBS! Du er litt tidlig ute, kalenderen åpner 1.desember!";
  if (dag > 17)
    return "Hyggkom sin julekalender er ferdig for i år, men husk å åpne lukende under!";
  return (
    dagsmeldinger[dag] ?? (
      <>
        <br /> Husk å åpne dagens luke!
      </>
    )
  );
}

export function Banner({ dato = new Date() }: BannerProps) {
  return (
    <header className="bg-[#a84d45] p-4 text-center font-semibold text-white">
      {hentMelding(dato)}
    </header>
  );
}
