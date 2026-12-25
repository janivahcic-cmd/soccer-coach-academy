import VajaVrstica from "./VajaVrstica";
import { BANKA_VAJ } from "@/lib/banka-vaj";

export default function BankaVaj() {
  const skupine = [...new Set(BANKA_VAJ.map((v) => v.skupina))];
  let n = 0;
  return (
    <div id="banka-vaj" className="scroll-mt-20">
      <p className="max-w-3xl text-sm text-slate-300">{BANKA_VAJ.length} vaj za 28 + 3 v dveh skupinah po 14. Klikni vajo za skico, potek, klice in ravni A/B/C. »Sestavi teden« jih vključuje v predloge.</p>
      <div className="mt-5 space-y-6">
        {skupine.map((s) => (
          <section key={s}>
            <h3 className="mb-2 flex items-baseline justify-between border-b border-slate-800 pb-1 text-sm font-bold uppercase tracking-wide text-slate-300">{s}<span className="text-xs font-normal text-slate-500">{BANKA_VAJ.filter((v) => v.skupina === s).length}</span></h3>
            <div className="space-y-2">{BANKA_VAJ.filter((v) => v.skupina === s).map((v) => <VajaVrstica key={v.id} v={v} st={++n} />)}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
