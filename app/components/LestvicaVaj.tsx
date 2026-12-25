import VajaVrstica from "./VajaVrstica";
import { LESTVICA_VAJ, LESTVICA_KORAKI, RAZLAGA_KORAKI, SPREMENLJIVKE_IO } from "@/lib/lestvica-vaj";
import { kjeVProgramu } from "@/lib/vstavki-lestvica";
import { dmId } from "@/lib/revidirani-datumi";

export default function LestvicaVaj() {
  const skupine = [...new Set(LESTVICA_VAJ.map((v) => v.skupina))];
  const vProgramu = LESTVICA_VAJ.filter((v) => kjeVProgramu(v.id).length).length;
  let n = 0;
  return (
    <div id="lestvica-vaj" className="scroll-mt-20">
      <p className="max-w-3xl text-sm text-slate-300">{LESTVICA_VAJ.length} vaj od para brez nasprotnika do igre 10 : 10 – v napadu in obrambi. <b className="text-emerald-300">{vProgramu} jih je v treningih priprav</b> na točen datum (zelena oznaka).</p>
      <ol className="mt-4 flex flex-wrap gap-1.5 sm:grid sm:grid-cols-4 sm:gap-2 lg:grid-cols-8">
        {LESTVICA_KORAKI.map((k, i) => (
          <li key={k.korak} title={k.kaj} className="flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-950/60 px-2.5 py-1 sm:block sm:rounded-lg sm:p-2">
            <span className="text-[11px] font-bold text-cyan-400 sm:block">{i + 1}</span>
            <span className="text-xs font-semibold leading-tight text-slate-200 sm:block">{k.korak.replace(/^\d+\.\s*/, "")}</span>
          </li>
        ))}
      </ol>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer text-slate-400 hover:text-slate-200">Kaj pomeni vsak korak · razlaga nove igre · kaj spreminjamo</summary>
        <div className="mt-2 grid gap-4 rounded-lg border border-slate-800 p-3 md:grid-cols-3">
          <ul className="space-y-1 md:col-span-1">{LESTVICA_KORAKI.map((k) => <li key={k.korak}><b>{k.korak}</b> – {k.kaj}</li>)}</ul>
          <div><h4 className="font-semibold text-slate-200">Razlaga nove igre</h4><ol className="mt-1 list-decimal pl-5">{RAZLAGA_KORAKI.map((k) => <li key={k}>{k}</li>)}</ol></div>
          <div><h4 className="font-semibold text-slate-200">Kaj spreminjamo</h4><ul className="mt-1 list-disc pl-5">{SPREMENLJIVKE_IO.map((k) => <li key={k}>{k}</li>)}</ul></div>
        </div>
      </details>
      <div className="mt-5 space-y-6">
        {skupine.map((s) => (
          <section key={s}>
            <h3 className="mb-2 flex items-baseline justify-between border-b border-slate-800 pb-1 text-sm font-bold uppercase tracking-wide text-slate-300">{s}<span className="text-xs font-normal text-slate-500">{LESTVICA_VAJ.filter((v) => v.skupina === s).length}</span></h3>
            <div className="space-y-2">{LESTVICA_VAJ.filter((v) => v.skupina === s).map((v) => (
              <VajaVrstica key={v.id} v={v} st={++n} kje={kjeVProgramu(v.id).map((k) => ({ href: `/treningi/${k.id}#${k.id}-vaja-${k.st}`, oznaka: dmId(k.id) }))} />
            ))}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
