"use client";

import type { KeyboardEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

// Dataene vi skriver inn for hver luke som har kryssord
export interface KryssordOrd {
  nummer: number;
  retning: "vannrett" | "loddrett";
  rad: number; // startposisjon (0 = øverste rad)
  col: number; // startposisjon (0 = venstre kolonne)
  svar: string;
  hint: string;
}

// Det komponenten tar imot
interface KryssordProps {
  ord: Array<KryssordOrd>; // alle ordene
  storageKey: string;
  tittel?: string;
}

type Retning = "vannrett" | "loddrett";

// Én hvit rute i rutenettet. Komponenten regner det ut fra ord-lista
interface Rute {
  bokstav: string; // fasit for denne ruta
  nummer?: number; // lite tall i hjørnet hvis et ord starter her
  vannrett?: number; // indeks i `ord` for det vannrette ordet som går gjennom ruta
  loddrett?: number; // indeks i `ord` for det loddrette ordet som går gjennom ruta
}

// Gjør en posisjon om til en nøkkel for Map-en, f.eks. "3-5"
function nøkkel(rad: number, col: number) {
  return `${rad}-${col}`;
}

export default function Kryssord({ ord, storageKey, tittel = "Kryssord" }: KryssordProps) {
  // ---------- 1. Bygg rutenettet ut fra ordene ----------
  const { ruter, antallRader, antallKolonner } = useMemo(() => {
    const ruter = new Map<string, Rute>();
    let antallRader = 0;
    let antallKolonner = 0;

    ord.forEach((o, indeks) => {
      const bokstaver = [...o.svar.toUpperCase()];
      bokstaver.forEach((bokstav, i) => {
        const rad = o.rad + (o.retning === "loddrett" ? i : 0);
        const kolonne = o.col + (o.retning === "vannrett" ? i : 0);
        const k = nøkkel(rad, kolonne);

        const rute = ruter.get(k) ?? { bokstav };
        if (i === 0) rute.nummer = o.nummer;
        rute[o.retning] = indeks;
        ruter.set(k, rute);

        antallRader = Math.max(antallRader, rad + 1);
        antallKolonner = Math.max(antallKolonner, kolonne + 1);
      });
    });

    return { ruter, antallRader, antallKolonner };
  }, [ord]);

  // ---------- 2. Tilstand ----------
  const [svar, setSvar] = useState<Record<string, string>>({});
  const [aktiv, setAktiv] = useState<{ rad: number; kolonne: number } | null>(null);
  const [retning, setRetning] = useState<Retning>("vannrett");
  const [sjekket, setSjekket] = useState(false);
  const [lastet, setLastet] = useState(false);

  // Referanser til alle input-feltene, så vi kan flytte markøren
  const felter = useRef<Record<string, HTMLInputElement | null>>({});

  // ---------- 3. Lagring ----------
  useEffect(() => {
    const lagret = localStorage.getItem(storageKey);
    if (lagret) setSvar(JSON.parse(lagret));
    setLastet(true);
  }, [storageKey]);

  useEffect(() => {
    if (!lastet) return; // ikke overskriv lagret svar før det er lastet inn
    localStorage.setItem(storageKey, JSON.stringify(svar));
  }, [svar, lastet, storageKey]);

  // ---------- 4. Hjelpefunksjoner ----------
  const alleRiktige = [...ruter.entries()].every(([k, rute]) => svar[k] === rute.bokstav);

  // Hvilket ord står markøren i nå?
  const aktivtOrd =
    aktiv !== null ? ruter.get(nøkkel(aktiv.rad, aktiv.kolonne))?.[retning] : undefined;

  function fokuser(rad: number, kolonne: number) {
    felter.current[nøkkel(rad, kolonne)]?.focus();
  }

  // Finn neste (steg = 1) eller forrige (steg = -1) rute i retningen
  function naboRute(rad: number, kolonne: number, steg: number) {
    const nyRad = retning === "loddrett" ? rad + steg : rad;
    const nyKolonne = retning === "vannrett" ? kolonne + steg : kolonne;
    return ruter.has(nøkkel(nyRad, nyKolonne)) ? { rad: nyRad, kolonne: nyKolonne } : null;
  }

  // Kjøres når en rute får fokus (klikk, Tab eller automatisk hopp)
  function velgRute(rad: number, kolonne: number) {
    const rute = ruter.get(nøkkel(rad, kolonne));
    if (!rute) return;

    // Ruta har ikke noe ord i nåværende retning, så bytt
    if (rute[retning] === undefined) {
      setRetning(retning === "vannrett" ? "loddrett" : "vannrett");
    }
    setAktiv({ rad, kolonne });
  }

  // Klikk på en rute som allerede er valgt, bytter retning der to ord krysser
  function byttRetning(rad: number, kolonne: number) {
    const rute = ruter.get(nøkkel(rad, kolonne));
    if (rute?.vannrett !== undefined && rute.loddrett !== undefined) {
      setRetning(retning === "vannrett" ? "loddrett" : "vannrett");
    }
  }

  function skriv(rad: number, kolonne: number, verdi: string) {
    const bokstav = verdi.slice(-1).toUpperCase(); // siste tegn, så man kan skrive over
    if (bokstav !== "" && !/^[A-ZÆØÅ]$/.test(bokstav)) return;

    setSvar((forrige) => ({ ...forrige, [nøkkel(rad, kolonne)]: bokstav }));
    setSjekket(false);

    if (bokstav !== "") {
      const neste = naboRute(rad, kolonne, 1);
      if (neste) fokuser(neste.rad, neste.kolonne);
    }
  }

  function tastetrykk(e: KeyboardEvent<HTMLInputElement>, rad: number, kolonne: number) {
    const k = nøkkel(rad, kolonne);

    if (e.key === "Backspace" && !svar[k]) {
      // Tom rute: gå tilbake og slett forrige bokstav
      const forrige = naboRute(rad, kolonne, -1);
      if (forrige) {
        e.preventDefault();
        setSvar((s) => ({ ...s, [nøkkel(forrige.rad, forrige.kolonne)]: "" }));
        fokuser(forrige.rad, forrige.kolonne);
      }
      return;
    }

    const piler: Record<string, [number, number, Retning]> = {
      ArrowRight: [0, 1, "vannrett"],
      ArrowLeft: [0, -1, "vannrett"],
      ArrowDown: [1, 0, "loddrett"],
      ArrowUp: [-1, 0, "loddrett"],
    };
    const pil = piler[e.key];
    if (pil) {
      e.preventDefault();
      const [dr, dk, nyRetning] = pil;
      setRetning(nyRetning);
      if (ruter.has(nøkkel(rad + dr, kolonne + dk))) fokuser(rad + dr, kolonne + dk);
    }
  }

  function klikkHint(indeks: number) {
    const o = ord[indeks];
    if (!o) return;
    setRetning(o.retning);
    setAktiv({ rad: o.rad, kolonne: o.col });
    fokuser(o.rad, o.col);
  }

  function nullstill() {
    setSvar({});
    setSjekket(false);
  }

  // ---------- 5. Farge på hver rute ----------
  function ruteFarge(k: string, rute: Rute) {
    if (sjekket && svar[k]) {
      return svar[k] === rute.bokstav ? "bg-green-200" : "bg-red-200";
    }
    const erAktiv = aktiv !== null && nøkkel(aktiv.rad, aktiv.kolonne) === k;
    if (erAktiv) return "bg-[#e8b8b2]";
    if (aktivtOrd !== undefined && rute[retning] === aktivtOrd) return "bg-[#f6dedb]";
    return "bg-white";
  }

  // ---------- 6. Visning ----------
  const hintListe = (r: Retning) =>
    ord
      .map((o, indeks) => ({ ...o, indeks }))
      .filter((o) => o.retning === r)
      .sort((a, b) => a.nummer - b.nummer);

  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="text-xl font-bold text-[#a84d45]">{tittel}</h3>

      {/* Rutenettet */}
      <div
        className="grid w-full gap-0.5"
        style={{
          gridTemplateColumns: `repeat(${antallKolonner}, minmax(0, 1fr))`,
          maxWidth: `${antallKolonner * 2.5}rem`,
        }}
      >
        {Array.from({ length: antallRader * antallKolonner }, (_, i) => {
          const rad = Math.floor(i / antallKolonner);
          const kolonne = i % antallKolonner;
          const k = nøkkel(rad, kolonne);
          const rute = ruter.get(k);

          if (!rute) return <div key={k} className="aspect-square" />;

          return (
            <div key={k} className="relative aspect-square">
              {rute.nummer !== undefined && (
                <span className="pointer-events-none absolute top-0 left-0.5 text-[0.55rem] leading-none text-[#8e613c]">
                  {rute.nummer}
                </span>
              )}
              <input
                ref={(el) => {
                  felter.current[k] = el;
                }}
                value={svar[k] ?? ""}
                onChange={(e) => skriv(rad, kolonne, e.target.value)}
                onKeyDown={(e) => tastetrykk(e, rad, kolonne)}
                onFocus={() => velgRute(rad, kolonne)}
                onMouseDown={(e) => {
                  // Var ruta allerede valgt før klikket? Da bytter vi retning.
                  if (document.activeElement === e.currentTarget) byttRetning(rad, kolonne);
                }}
                autoComplete="off"
                autoCapitalize="characters"
                aria-label={`Rad ${rad + 1}, kolonne ${kolonne + 1}`}
                className={`h-full w-full rounded-sm border border-[#8e613c] text-center text-base font-bold text-[#8e613c] uppercase caret-transparent outline-none sm:text-lg ${ruteFarge(k, rute)}`}
              />
            </div>
          );
        })}
      </div>

      {alleRiktige ? (
        <p className="text-lg font-bold text-green-700">Fullført! Alt er riktig 🎉</p>
      ) : (
        <div className="flex gap-2">
          <button
            onClick={() => setSjekket(true)}
            className="rounded-lg bg-[#a84d45] px-4 py-2 font-bold text-white hover:brightness-90"
          >
            Sjekk svar
          </button>
          <button
            onClick={nullstill}
            className="rounded-lg border border-[#a84d45] px-4 py-2 font-bold text-[#a84d45] hover:bg-[#a84d45]/10"
          >
            Nullstill
          </button>
        </div>
      )}

      {/* Hintene */}
      <div className="grid w-full gap-4 text-left sm:grid-cols-2">
        {(["vannrett", "loddrett"] as const).map((r) => (
          <div key={r}>
            <h4 className="mb-1 font-bold capitalize">{r}</h4>
            <ul className="space-y-1 text-sm">
              {hintListe(r).map((o) => (
                <li key={o.indeks}>
                  <button
                    onClick={() => klikkHint(o.indeks)}
                    className={`text-left ${aktivtOrd === o.indeks ? "font-bold text-[#a84d45]" : ""}`}
                  >
                    <span className="font-semibold">{o.nummer}.</span> {o.hint}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
