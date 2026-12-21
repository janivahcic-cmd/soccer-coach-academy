import Link from "next/link";
import TakticniDiagram from "./TakticniDiagram";
import { DELI_TRENINGA, type Vaja } from "@/lib/treningi";
import { principiPoKodi } from "@/lib/game-model";

export function Seznam({ naslov, items }: { naslov: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">{naslov}</h4>
      <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-200">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default function VajaKartica({ v, predpona = "d", animacija = true }: { v: Vaja; predpona?: string; animacija?: boolean }) {
  // Izvedba, ki že vsebuje ves potek (pomlad), nadomesti ločena razdelka »Potek« in »Začetni položaji«.
  const zdruzeno = !!v.izvedba?.length && v.potek.every((p) => v.izvedba!.includes(p));
  return (
    <section className="mt-10 break-inside-avoid rounded-2xl border border-slate-700 bg-slate-950/60 p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-2xl font-bold">
          <span className="mr-2 text-blue-400">{v.st}.</span>
          {v.naslov}
        </h3>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-sm">
          {v.del && <span className="mr-2 text-blue-300">{DELI_TRENINGA[v.del]}</span>}
          {v.zacetek}–{v.konec}
        </span>
      </div>
      <p className="mt-3 text-slate-200">
        <strong>Cilj:</strong> {v.cilj}
      </p>
      {v.kognitivniCilj && (
        <p className="mt-1 text-slate-200">
          <strong>Kognitivni / individualni cilj:</strong> {v.kognitivniCilj}
        </p>
      )}

      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <p className="text-sm"><strong>Prostor:</strong> {v.prostor}</p>
          <p className="text-sm"><strong>Organizacija:</strong> {v.igralci}</p>
          {v.izvedba && v.izvedba.length > 0 ? (
            <div className="rounded-lg border border-blue-800 bg-blue-950/20 px-3 py-2">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-blue-300">Kako izvajamo – korak za korakom</h4>
              <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-slate-100">
                {v.izvedba.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ol>
            </div>
          ) : (
            <Seznam naslov="Potek" items={v.potek} />
          )}
          <Seznam naslov="Pravila" items={v.pravila} />
          <Seznam naslov="Poudarki trenerja" items={v.poudarki} />
          {v.napake && v.napake.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Napake → popravek</h4>
              <ul className="mt-1 space-y-1 text-sm text-slate-200">
                {v.napake.map((n) => (
                  <li key={n.napaka}>
                    <span className="text-red-300">✗ {n.napaka}</span> → {n.popravek}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {v.merila && v.merila.length > 0 && (
            <div className="rounded-lg border border-green-800 bg-green-950/20 px-3 py-2">
              <Seznam naslov="Merila uspešnosti" items={v.merila} />
            </div>
          )}
        </div>
        {v.diagram && <TakticniDiagram d={v.diagram} id={`${predpona}${v.st}`} animacija={animacija} />}
      </div>

      <details className="vec mt-4 rounded-lg border border-slate-800 bg-slate-900/40 px-4 py-2">
        <summary className="cursor-pointer text-sm font-semibold text-slate-300">Več o vaji: oprema, potek, različice, principi, povezava s tekmo</summary>
        <div className="mt-3 space-y-4">
          <p className="text-sm"><strong>Oprema:</strong> {v.oprema.join(", ")}</p>
          {v.intervali && <p className="text-sm"><strong>Intervali in odmori:</strong> {v.intervali}</p>}
          {v.zacetniPolozaji && <p className="text-sm"><strong>Začetni položaji:</strong> {v.zacetniPolozaji}</p>}
          {v.vloge && <p className="text-sm"><strong>Vloge igralcev:</strong> {v.vloge}</p>}
          {v.rotacije && <p className="text-sm"><strong>Rotacije in menjave vlog:</strong> {v.rotacije}</p>}
          {v.izvedba && v.izvedba.length > 0 && !zdruzeno && <Seznam naslov="Potek (kratko)" items={v.potek} />}
          <div className="grid gap-4 md:grid-cols-2">
            <Seznam naslov="Zahtevnejša različica" items={v.progresija} />
            <Seznam naslov="Lažja različica" items={v.regresija} />
          </div>
          {v.abc && (
            <div className="grid gap-3 md:grid-cols-3">
              {(["A", "B", "C"] as const).map((k) => (
                <div key={k} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm">
                  <span className="mr-2 rounded bg-blue-600 px-1.5 py-0.5 text-xs font-bold">{k}</span>
                  {v.abc![k]}
                </div>
              ))}
            </div>
          )}
          {v.principi.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Taktični principi</h4>
              <div className="mt-1 flex flex-wrap gap-2">
                {v.principi.map((k) => (
                  <Link key={k} href={`/game-model#${k}`} className="rounded-full border border-blue-700 px-2 py-0.5 text-xs text-blue-300 hover:bg-blue-900">
                    {k} – {principiPoKodi[k]?.naslov}
                  </Link>
                ))}
              </div>
            </div>
          )}
          <p className="text-sm"><strong>Povezava s tekmo:</strong> {v.povezavaSTekmo}</p>
        </div>
      </details>
    </section>
  );
}
