import TakticniDiagram from "./TakticniDiagram";
import { BANKA_VAJ } from "@/lib/banka-vaj";

export default function BankaVaj() {
  const skupine = [...new Set(BANKA_VAJ.map((v) => v.skupina))];
  return (
    <section id="banka-vaj" className="mt-12 scroll-mt-20">
      <h2 className="text-2xl font-bold">Banka vaj z opisom ({BANKA_VAJ.length})</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-300">Vaje za 28 + 3 v dveh skupinah po 14: rondi, gradnja, pritisk, prehodi, zaključek, male igre in 1v1. Vsaka ima diagram, ravni A/B/C in dneve v tednu – »Sestavi teden« jih vključuje v predloge.</p>
      <nav className="mt-3 flex flex-wrap gap-2 text-sm">{skupine.map((s) => <a key={s} href={`#bv-${BANKA_VAJ.find((v) => v.skupina === s)!.id.slice(3)}`} className="rounded-full border border-slate-600 px-3 py-1 hover:border-cyan-400">{s}</a>)}</nav>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {BANKA_VAJ.map((v, i) => (
          <article key={v.id} id={v.id} className="scroll-mt-24 rounded-xl border border-slate-700 bg-slate-950/60 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-base font-bold leading-snug">{i + 1}. {v.naslov}</h3>
              <span className="rounded-md border border-cyan-700 px-2 py-0.5 text-xs font-semibold text-cyan-200">{v.skupina} · {v.tedni} · {v.md.join(", ")}</span>
            </div>
            <p className="mt-1 text-sm text-slate-300">{v.namen}</p>
            <dl className="mt-2 grid gap-1 text-sm">
              <div><dt className="inline font-semibold text-slate-400">Prostor: </dt><dd className="inline">{v.prostor}</dd></div>
              <div><dt className="inline font-semibold text-slate-400">Igralci: </dt><dd className="inline">{v.igralci}</dd></div>
              <div><dt className="inline font-semibold text-slate-400">Odmerek: </dt><dd className="inline">{v.odmerek}</dd></div>
            </dl>
            <div className="mt-3"><TakticniDiagram d={v.diagram} id={v.id} /></div>
            <details className="mt-2">
              <summary className="cursor-pointer text-sm font-semibold text-cyan-300">Potek, klici, ravni A/B/C, PHV</summary>
              <ol className="mt-2 list-decimal space-y-0.5 pl-5 text-sm text-slate-200">{v.izvedba.map((x) => <li key={x}>{x}</li>)}</ol>
              <p className="mt-2 text-sm"><b className="text-slate-400">Klici:</b> {v.klici.join(" ")}</p>
              <p className="mt-1 text-sm"><b className="text-emerald-300">A</b> {v.ravni.A} · <b className="text-amber-300">B</b> {v.ravni.B} · <b className="text-rose-300">C</b> {v.ravni.C}</p>
              <p className="mt-1 text-sm text-amber-200">PHV: {v.phv}</p>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
