import Link from "next/link";
import { obdobjaIzTednov } from "@/lib/obdobja";
import { ObdobjeZnacka } from "./ObdobjeOznaka";
import TakticniDiagram from "./TakticniDiagram";
import type { BankaVaja } from "@/lib/banka-vaj";

/** Zložena vrstica vaje: naslov in oznake v enem pogledu, podrobnosti s klikom. */
export default function VajaVrstica({ v, st, kje = [] }: { v: BankaVaja; st: number; kje?: { href: string; oznaka: string }[] }) {
  return (
    <details id={v.id} className="vp-vaja group scroll-mt-24 rounded-xl border border-slate-800 bg-slate-950/50 open:border-slate-600 open:bg-slate-900/60">
      <summary className="flex cursor-pointer list-none items-start gap-3 p-3 sm:items-center">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-slate-300 sm:mt-0">{st}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-snug text-slate-100">{v.naslov}</span>
          <span className="mt-1 flex flex-wrap gap-1.5 text-[11px] font-medium text-slate-400">
            {obdobjaIzTednov(v.tedni).map((o) => <ObdobjeZnacka key={o.kljuc} o={o} />)}
            <span className="rounded bg-slate-800 px-1.5 py-0.5">{v.tedni}</span>
            <span className="rounded bg-slate-800 px-1.5 py-0.5">{v.md.join(" · ")}</span>
            <span className="rounded bg-slate-800 px-1.5 py-0.5">≈ {v.minute} min</span>
            {kje.length > 0 && <span className="rounded bg-emerald-900/70 px-1.5 py-0.5 text-emerald-200">V programu: {kje.map((k) => k.oznaka).join(", ")}</span>}
          </span>
        </span>
        <span aria-hidden className="mt-1 text-slate-500 transition group-open:rotate-90 sm:mt-0">›</span>
      </summary>
      <div className="border-t border-slate-800 p-3 sm:p-4">
        <p className="text-sm text-slate-200">{v.namen}</p>
        <div className="mt-3 grid gap-4 md:grid-cols-[1fr_1.1fr]">
          <div className="space-y-3 text-sm">
            <dl className="grid gap-1.5 rounded-lg bg-slate-950/70 p-3">
              <div><dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Prostor</dt><dd>{v.prostor}</dd></div>
              <div><dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Igralci</dt><dd>{v.igralci}</dd></div>
              <div><dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Odmerek</dt><dd>{v.odmerek}</dd></div>
            </dl>
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Potek</h4>
              <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-slate-200">{v.izvedba.map((x) => <li key={x}>{x}</li>)}</ol>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Klici</h4>
              <p className="mt-1 text-cyan-200">{v.klici.join(" ")}</p>
            </div>
          </div>
          <div><TakticniDiagram d={v.diagram} id={v.id} /></div>
        </div>
        <table className="mt-3 w-full text-left text-sm">
          <tbody className="divide-y divide-slate-800">
            <tr><th className="w-10 py-1 font-bold text-emerald-300">A</th><td className="py-1">{v.ravni.A}</td></tr>
            <tr><th className="py-1 font-bold text-amber-300">B</th><td className="py-1">{v.ravni.B}</td></tr>
            <tr><th className="py-1 font-bold text-rose-300">C</th><td className="py-1">{v.ravni.C}</td></tr>
            <tr><th className="py-1 text-xs font-bold text-slate-400">PHV</th><td className="py-1 text-slate-300">{v.phv}</td></tr>
          </tbody>
        </table>
        {kje.length > 0 && <p className="mt-3 flex flex-wrap gap-2 text-sm">{kje.map((k) => <Link key={k.href} href={k.href} className="rounded-lg border border-emerald-700 px-3 py-1 font-semibold text-emerald-200 hover:bg-emerald-900/40">▶ Trening {k.oznaka}</Link>)}</p>}
      </div>
    </details>
  );
}
