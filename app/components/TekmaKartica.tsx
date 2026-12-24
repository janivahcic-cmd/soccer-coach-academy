import type { TekmaKoledar } from "@/lib/tekme";

/** Kartica tekme iz koledarja: rezultat (če je odigrana) in kratka analiza s priporočili. */
export default function TekmaKartica({ tekma, kratko = false }: { tekma: TekmaKoledar; kratko?: boolean }) {
  const a = tekma.analiza;
  return (
    <article className="flex h-full flex-col rounded-2xl border border-amber-500/60 bg-amber-950/25 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-slate-300">{tekma.dan}</span>
        <span className="rounded-md border border-amber-600 px-2 py-0.5 font-bold tracking-wider text-amber-300">
          {tekma.rezultat ? "ODIGRANO" : tekma.potrdi ? "TEKMA · POTRDI TERMIN" : `TEKMA · ${tekma.ura}`}
        </span>
      </div>
      <h3 className="mt-2 text-lg font-bold leading-snug">
        {tekma.domaci} {tekma.rezultat ? <span className="text-amber-300">{tekma.rezultat}</span> : "–"} {tekma.gostje}
      </h3>
      <p className="text-sm text-slate-400">{tekma.tekmovanje}</p>
      {a && (
        <div className="mt-3 space-y-1.5 text-sm text-slate-300">
          <p>
            <span className="font-bold text-amber-300">Goli: </span>
            {a.goli}
          </p>
          <p>
            <span className="font-bold text-green-300">Dobro: </span>
            {a.dobro}
          </p>
          <p>
            <span className="font-bold text-red-300">Popraviti: </span>
            {a.popraviti}
          </p>
          {!kratko && (
            <>
              <p className="pt-1 font-bold text-cyan-300">Priporočila</p>
              <ul className="list-disc space-y-1 pl-5 text-slate-300">
                {a.priporocila.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
      {!a && tekma.rezultat && <p className="mt-3 text-sm text-slate-400">Analiza še ni vnesena – pošlji, kako so padli goli, kaj je bilo dobro in kaj popraviti.</p>}
    </article>
  );
}
