import TakticniDiagram from "./TakticniDiagram";
import { KBZ_VAJE, BLOKI_KBZ, NACELO_VRSTNEGA_REDA, tedniOznaka } from "@/lib/kondicija-brez-zoge";

const BARVA: Record<string, string> = {
  hitrost: "border-sky-600 text-sky-200", moc: "border-amber-600 text-amber-200", rsa: "border-rose-600 text-rose-200",
  preventiva: "border-emerald-600 text-emerald-200", test: "border-violet-600 text-violet-200", zaznavanje: "border-cyan-600 text-cyan-200",
};

export default function KondicijaBrezZoge() {
  return (
    <section id="priprave-kondicija-brez-zoge" className="mt-10 scroll-mt-20 rounded-xl border border-slate-700 bg-slate-900/40 p-4 sm:p-5">
      <h2 className="text-2xl font-semibold">Kondicija brez žoge: hitrost, moč, preventiva</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-300">
        {KBZ_VAJE.length} vaj z odmerkom po tednih T1–T9, postavitvijo za 28 + 3 in prilagoditvijo za hitro rast. Orodje »Sestavi teden« jih samodejno doda na prave dneve.
      </p>
      <div className="mt-4 rounded-xl border border-cyan-800 bg-cyan-950/20 p-4">
        <h3 className="font-semibold text-cyan-200">Vrstni red in obnova – velja za vse vaje</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-200">{NACELO_VRSTNEGA_REDA.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {BLOKI_KBZ.map((b) => (
          <div key={b.b} className={`rounded-lg border px-3 py-2 text-sm ${BARVA[b.b]}`}><b>{b.naslov}</b><span className="block text-xs text-slate-300">{b.kdaj}</span></div>
        ))}
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {KBZ_VAJE.map((v) => (
          <article key={v.id} id={v.id} className="scroll-mt-24 rounded-xl border border-slate-700 bg-slate-950/60 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h4 className="text-base font-bold leading-snug">{v.st}. {v.naslov}</h4>
              <span className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${BARVA[v.blok]}`}>{v.kategorija} · {tedniOznaka(v.tedni)}</span>
            </div>
            <p className="mt-1 text-sm text-slate-300">{v.namen}</p>
            <dl className="mt-2 grid grid-cols-1 gap-1 text-sm">
              <div><dt className="inline font-semibold text-slate-400">Prostor: </dt><dd className="inline">{v.prostor}</dd></div>
              <div><dt className="inline font-semibold text-slate-400">Igralci: </dt><dd className="inline">{v.igralci}</dd></div>
              <div><dt className="inline font-semibold text-slate-400">Intenzivnost: </dt><dd className="inline">{v.intenzivnost}</dd></div>
              <div><dt className="inline font-semibold text-slate-400">Dnevi: </dt><dd className="inline">{v.md.join(", ")} · ≈ {v.minute} min</dd></div>
            </dl>
            <table className="mt-2 w-full text-left text-sm">
              <tbody>{v.odmerki.map(([t, o]) => <tr key={t} className="border-t border-slate-800"><th className="w-16 py-1 pr-2 align-top text-cyan-300">{t}</th><td className="py-1">{o}</td></tr>)}</tbody>
            </table>
            {v.nikoli && <p className="mt-2 rounded-md border border-red-800 bg-red-950/30 px-2 py-1 text-sm text-red-200">⛔ {v.nikoli}</p>}
            <div className="mt-3"><TakticniDiagram d={v.diagram} id={`kbz${v.st}`} /></div>
            <details className="mt-2">
              <summary className="cursor-pointer text-sm font-semibold text-cyan-300">Izvedba, klici, hitra rast (PHV)</summary>
              <ol className="mt-2 list-decimal space-y-0.5 pl-5 text-sm text-slate-200">{v.izvedba.map((x) => <li key={x}>{x}</li>)}</ol>
              <p className="mt-2 text-sm"><b className="text-slate-400">Klici:</b> {v.klici.join(" ")}</p>
              <ul className="mt-1 list-disc pl-5 text-sm text-amber-200">{v.phv.map((x) => <li key={x}>{x}</li>)}</ul>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
