interface EksernLenkeProps {
  url: string;
  tittel: string;
  tekst: string;
  knappetekst?: string;
}

export default function EksternLenke({
  url,
  tittel,
  tekst,
  knappetekst = "Åpne ->",
}: EksernLenkeProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-4 text-center">
      <h3 className="text-2xl font-bold text-[#a84d45]">{tittel}</h3>

      <p className="max-w-sm">{tekst}</p>

      <a
        href={url}
        target="_blank"
        rel="noopener norefferer"
        className="rounded-xl bg-[#a84d45] px-6 py-3 font-bold text-white transition hover:brightness-90"
      >
        {knappetekst}
      </a>
    </div>
  );
}
