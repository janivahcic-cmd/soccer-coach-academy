import type { ReactNode } from "react";
import type { RubrikaOgrevanja as R } from "@/lib/ogrevanje-rubrika";

const BARVA: Record<string, string> = { A: "bg-rose-600", B: "bg-blue-600", C: "bg-emerald-600" };

/** Zgornja rubrika »Ogrevanje«: zaporedje po datumu in periodizaciji, 4 deli s časi in vajami; spodaj izvedba (kartica uvodne vaje). */
export default function RubrikaOgrevanja({ o, id, children }: { o: R; id: string; children?: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 rounded-xl border border-orange-700/70 bg-orange-950/20 p-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold uppercase tracking-wide text-orange-300">🔥 Ogrevanje</span>
        <span className={`rounded px-1.5 py-0.5 text-xs font-bold text-white ${BARVA[o.zaporedje]}`}>{o.tip === "Test" ? "pred testom" : `zaporedje ${o.zaporedje}${o.skrajsano ? " (skrajšano)" : ""}`}</span>
        <span className="text-xs text-slate-300">{o.tip === "Test" ? "standardizirano" : `priprava: ${o.tip.toLowerCase()}`} · {o.minut} min</span>
      </div>
      <p className="mt-1 text-xs text-slate-400">{o.blok}</p>
      <ol className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {o.deli.map((d, i) => (
          <li key={i} className="rounded-lg border border-slate-800 bg-slate-950/60 p-2 text-xs">
            <p className="flex justify-between gap-2 font-semibold text-orange-200"><span>{i + 1}. {d.ime}</span><span className="tabular-nums text-slate-400">{d.min}</span></p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-300">{d.vaje.map((v) => <li key={v}>{v}</li>)}</ul>
          </li>
        ))}
      </ol>
      {o.opomba && <p className="mt-2 text-xs text-amber-200">ℹ️ {o.opomba}</p>}
      {children && <div className="mt-2">{children}</div>}
    </section>
  );
}
