import Link from "next/link";
import TakticniDiagram from "./TakticniDiagram";
import ZaganjalnikSkripte from "./ZaganjalnikSkripte";
import { skriptaKalkulator } from "./kalkulator-kondicije";
import { KOND_VAJE, KOND_TEDNI, KATEGORIJE_KOND, CONE_KALK } from "@/lib/kondicija-z-zogo";
import { treningi } from "@/lib/treningi";

const BARVA: Record<string, string> = { sky: "border-sky-600 text-sky-200", amber: "border-amber-600 text-amber-200", rose: "border-rose-600 text-rose-200", emerald: "border-emerald-600 text-emerald-200", slate: "border-slate-500 text-slate-200" };
const barvaKat = (k: string) => BARVA[KATEGORIJE_KOND.find((x) => x.k === k)?.barva ?? "slate"];

// Načrtovani sRPE tedna (RPE × minute iz treningov T2–T9).
function planTedna(t: string): number {
  return treningi.filter((x) => x.sklop === `Priprave · ${t}`).reduce((s, x) => s + Number((x.posebnosti ?? [])[0]?.match(/sRPE ≈ (\d+)/)?.[1] ?? 0), 0);
}

export default function KondicijaZZogo() {
  const poId = new Map(KOND_VAJE.map((v) => [v.id, v]));
  return (
    <>
      <section id="priprave-kondicija-zoga" className="mt-12 scroll-mt-20 rounded-xl border border-cyan-700 bg-slate-900/60 p-4 sm:p-5">
        <h2 className="text-2xl font-semibold">Kondicijska priprava z žogo – 15 vaj za T1–T9</h2>
        <p className="mt-1 max-w-3xl text-sm text-slate-300">
          Vsaka vaja ima merljivo delo in odmor, ciljno cono (% VIFT in utrip), RPE, prilagoditev za hitro rast (PHV) in diagram na 65 × 30 m za 28 + 3. Vaje so različice kondicijskih blokov v treningih – uporabiš jih kot zamenjavo ali dodatek; trening dneva ima že zapisan svoj blok.
        </p>
        <a href="/pdf/kondicija-z-zogo.pdf" target="_blank" rel="noreferrer" className="mt-3 inline-block rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-500">PDF za tisk – 15 vaj (8 strani) ↗</a>
        <ul className="mt-3 grid gap-2 text-xs sm:grid-cols-2 lg:grid-cols-5">
          {KATEGORIJE_KOND.map((k) => (
            <li key={k.k} className={`rounded-lg border bg-slate-950/50 px-3 py-2 ${BARVA[k.barva]}`}><b className="block text-sm">{k.k}</b><span className="text-slate-300">{k.opis}</span></li>
          ))}
        </ul>

        <h3 className="mt-6 text-lg font-bold">Tedenski načrt</h3>
        <div className="mt-2 grid gap-3 md:grid-cols-3">
          {KOND_TEDNI.map((w) => (
            <div key={w.t} className="rounded-lg border border-slate-700 bg-slate-950/60 p-3">
              <p className="text-sm font-bold">{w.t} <span className="font-normal text-slate-400">· {w.faza}</span></p>
              <ul className="mt-1 space-y-1 text-sm">
                {w.vaje.map((x) => {
                  const v = poId.get(x.id)!;
                  return (
                    <li key={x.id + x.kdaj}>
                      <a href={`#kond-${x.id}`} className="font-semibold text-cyan-300 hover:underline">{v.st}. {v.naslov}</a>
                      <span className="block text-xs text-slate-400">{x.kdaj}{x.trening && <> · <Link href={`/treningi/${x.trening}`} className="text-blue-300 hover:underline">trening dneva →</Link></>}</span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-2 text-xs text-amber-200/90">{w.opomba}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-6 text-lg font-bold">15 vaj</h3>
        <div className="mt-2 grid gap-4 lg:grid-cols-2">
          {KOND_VAJE.map((v) => (
            <article key={v.id} id={`kond-${v.id}`} className="scroll-mt-24 rounded-xl border border-slate-700 bg-slate-950/60 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h4 className="text-base font-bold leading-snug">{v.st}. {v.naslov}</h4>
                <span className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${barvaKat(v.kategorija)}`}>{v.kategorija} · {v.tedni}</span>
              </div>
              <p className="mt-1 text-sm text-slate-300">{v.namen}</p>
              <dl className="mt-2 grid grid-cols-1 gap-1 text-sm sm:grid-cols-2">
                <div><dt className="inline font-semibold text-slate-400">Odmerek: </dt><dd className="inline">{v.odmerek}</dd></div>
                <div><dt className="inline font-semibold text-slate-400">Cona: </dt><dd className="inline">{v.cona}</dd></div>
                <div><dt className="inline font-semibold text-slate-400">Prostor: </dt><dd className="inline">{v.prostor}</dd></div>
                <div><dt className="inline font-semibold text-slate-400">Igralci: </dt><dd className="inline">{v.igralci}</dd></div>
                <div><dt className="inline font-semibold text-slate-400">RPE: </dt><dd className="inline">{v.rpe}</dd></div>
                <div><dt className="inline font-semibold text-slate-400">PHV: </dt><dd className="inline">{v.phv}</dd></div>
              </dl>
              <div className="mt-3"><TakticniDiagram d={v.diagram} id={`kz${v.st}`} anim3d={v.koraki3d} /></div>
              <details className="mt-2">
                <summary className="cursor-pointer text-sm font-semibold text-cyan-300">Izvedba, napake, progresija</summary>
                <ol className="mt-2 list-decimal space-y-0.5 pl-5 text-sm text-slate-200">{v.izvedba.map((x) => <li key={x}>{x}</li>)}</ol>
                <ul className="mt-2 space-y-1 text-sm">
                  {v.napake.map((n) => <li key={n.napaka}><span className="text-rose-300">✗ {n.napaka}</span> <span className="text-emerald-300">→ {n.popravek}</span></li>)}
                </ul>
                <p className="mt-2 text-sm"><b className="text-slate-400">Težje:</b> {v.progresija} · <b className="text-slate-400">Lažje:</b> {v.regresija}</p>
              </details>
            </article>
          ))}
        </div>
      </section>

      <section id="priprave-kalkulator" className="mt-8 scroll-mt-20 rounded-xl border border-emerald-700 bg-emerald-950/15 p-4 sm:p-5">
        <h2 className="text-2xl font-semibold">Kalkulator: cone 30-15 IFT, sRPE in PHV</h2>
        <p className="mt-1 max-w-3xl text-sm text-slate-300">Vpiši rezultat testa (VIFT). Kalkulator izračuna razdalje za intervale 15/15 in cone utripa ter sešteje obremenitev tedna. Nič se ne shrani; vpisuj samo številke dresov, ne imen.</p>
        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          <div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <label className="block">VIFT (km/h)<input id="kk-vift" type="number" step="0.5" min="12" max="24" defaultValue="19" inputMode="decimal" className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-base" /></label>
              <label className="block">HRmax (neobvezno)<input id="kk-hrmax" type="number" min="170" max="225" placeholder="npr. 205" inputMode="numeric" className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-base" /></label>
              <label className="flex items-center gap-2"><input id="kk-zoga" type="checkbox" className="h-5 w-5" /> z žogo (−10 %)</label>
              <label className="flex items-center gap-2"><input id="kk-phv" type="checkbox" className="h-5 w-5" /> hitra rast (PHV)</label>
            </div>
            <div id="kk-tabela" className="mt-3 overflow-x-auto" />
            <p className="mt-2 text-xs text-slate-400">Cilji po fazah: {CONE_KALK.map((c) => `${c.faza} ${c.pct.join("/")} % · ${c.utrip}`).join(" · ")}.</p>
          </div>
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold">Razdalje za vso ekipo</h3>
              <label className="mt-1 block text-sm">Odstotek VIFT
                <select id="kk-pct" defaultValue="90" className="ml-2 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1">{[85, 90, 95, 100, 105].map((p) => <option key={p} value={p}>{p} %</option>)}</select>
              </label>
              <textarea id="kk-ekipa" rows={5} placeholder={"7 18,5\n10 19\n4 17,5"} className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 font-mono text-sm" />
              <div id="kk-ekipa-izhod" className="overflow-x-auto" />
            </div>
            <div>
              <h3 className="font-semibold">sRPE tedna (RPE × minute)</h3>
              <label className="mt-1 block text-sm">Teden
                <select id="kk-teden" defaultValue="0" className="ml-2 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1">
                  <option value="0">brez primerjave</option>
                  {["T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9"].map((t) => <option key={t} value={planTedna(t)}>{t} · načrt {planTedna(t)} AU</option>)}
                </select>
              </label>
              <div className="mt-2 space-y-1.5">
                {["Trening 1", "Trening 2", "Trening 3", "Trening 4", "Tekma"].map((n) => (
                  <div key={n} data-srpe="" className="flex items-center gap-2 text-sm">
                    <span className="w-20 shrink-0 text-slate-300">{n}</span>
                    <input data-rpe="" type="number" min="0" max="10" placeholder="RPE" inputMode="numeric" className="w-16 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1.5" />
                    <input data-min="" type="number" min="0" max="150" placeholder="min" inputMode="numeric" className="w-16 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1.5" />
                    <span data-au="" className="text-slate-400">—</span>
                  </div>
                ))}
              </div>
              <p id="kk-srpe-izhod" className="mt-2 text-sm font-semibold text-emerald-200" />
            </div>
          </div>
        </div>
        <ZaganjalnikSkripte koda={skriptaKalkulator} />
      </section>
    </>
  );
}
