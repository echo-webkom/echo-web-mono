const KALENDER_AAR = 2026;

// Sett til en dato for å teste, f.eks. new Date(2026, 11, 24) for 24. desember. 
// Testdato som bare brukes når appen kjører lokalt (next dev), så vi kan se alle luker.
const TEST_DATO: Date | null = new Date(2026, 11, 24); 


// Den publiserte siden (NODE_ENV === "production") ignorerer testdato og bruker ekte dato.
export function hentDato(): Date {
    if (process.env.NODE_ENV !== "production" && TEST_DATO) return TEST_DATO;
    return new Date();
}

export function kanApnes(dag: number, dato: Date): boolean {
  const aar = dato.getFullYear();
  if (aar > KALENDER_AAR) return true; // etter nyttår er alt åpent
  if (aar < KALENDER_AAR) return false;
  if (dato.getMonth() < 11) return false; // før desember (måneder teller fra 0)
  return dag <= dato.getDate();
}