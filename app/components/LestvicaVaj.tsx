import Link from "next/link";
import TakticniDiagram from "./TakticniDiagram";
import { LESTVICA_VAJ, LESTVICA_KORAKI, RAZLAGA_KORAKI, SPREMENLJIVKE_IO } from "@/lib/lestvica-vaj";
import { kjeVProgramu } from "@/lib/vstavki-lestvica";
import { dmId } from "@/lib/revidirani-datumi";

export default function LestvicaVaj() {
  const skupine = [...new Set(LESTVICA_VAJ.map((v) => v.skupina))];
  return (
    <section id="lestvica-vaj" className="mt-12 scroll-mt-20">
      <h2 className="text-2xl font-bold">Metodična lestvica: napad, obramba, igralne oblike ({LESTVICA_VAJ.length})</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-300">Od para brez nasprotnika do igre 10 : 10 – za posameznika, skupino in moštvo, v napadu in obrambi. Vaje z oznako »V programu« so vstavljene v treninge priprav na točen datum (zamenjale so vaje, ki se v programu ponovijo).</p>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-700 p-3 text-sm lg:col-span-2">
          <h3 className="font-semibold text-cyan-300">Lestvica – zaporedje sredstev</h3>
          <ol className="mt-1 space-y-0.5">{LESTVICA_KORAKI.map((k) => <li key={k.korak}><b>{k.korak}</b> – {k.kaj}</li>)}</ol>
        </div>
        <div className="rounded-xl border border-slate-700 p-3 text-sm">
          <h3 className="font-semibold text-cyan-300">Razlaga nove igre v 5 korakih</h3>
          <ol className="mt-1 list-decimal pl-5">{RAZLAGA_KORAKI.map((k) => <li key={k}>{k}</li>)}</ol>
          <h3 className="mt-2 font-semibold text-cyan-300">Kaj spreminjamo</h3>
          <ul className="mt-1 list-disc pl-5">{SPREMENLJIVKE_IO.map((k) => <li key={k}>{k}</li>)}</ul>
        </div>
      </div>
      <nav className="mt-3 flex flex-wrap gap-2 text-sm">{skupine.map((s) => <a key={s} href={`#${LESTVICA_VAJ.find((v) => v.skupina === s)!.id}`} className="rounded-full border border-slate-600 px-3 py-1 hover:border-cyan-400">{s}</a>)}</nav>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {LESTVICA_VAJ.map((v, i) => {
          const kje = kjeVProgramu(v.id);
          return (
            <article key={v.id} id={v.id} className="scroll-mt-24 rounded-xl border border-slate-700 bg-slate-950/60 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-base font-bold leading-snug">{i + 1}. {v.naslov}</h3>
                <span className="rounded-md border border-cyan-700 px-2 py-0.5 text-xs font-semibold text-cyan-200">{v.skupina} · {v.tedni} · {v.md.join(", ")}</span>
              </div>
              {kje.length > 0 && <p className="mt-1 text-sm font-semibold text-emerald-300">V programu: {kje.map((k, j) => <span key={k.id + k.st}>{j ? ", " : ""}<Link href={`/treningi/${k.id}#${k.id}-vaja-${k.st}`} className="underline">{dmId(k.id)} (vaja {k.st})</Link></span>)}</p>}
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
          );
        })}
      </div>
    </section>
  );
}
