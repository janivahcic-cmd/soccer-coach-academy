import type { Metadata } from "next";
import Link from "next/link";
import { IME_STRANI } from "@/lib/sistem";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { skriptaSestaviTeden } from "../components/sestavi-teden-skripta";
import { vajeST, tedniPriprav, tedniPomladi, pripravljeni, blokiST, DNEVI_TESTOV, IMENA_POD } from "@/lib/sestavi-teden";

export const metadata: Metadata = { title: `Sestavi teden – ${IME_STRANI}` };

export default function SestaviTeden() {
  const vaje = vajeST();
  const pr = pripravljeni();
  const hrefi = vaje.map((v) => v.h);
  const povTr: Record<string, number> = {};
  for (const d of Object.keys(pr)) { povTr[d] = hrefi.length; hrefi.push(`/treningi/${d}`); }
  const povTest = hrefi.length; hrefi.push("/priprave#testiranje");
  const P = tedniPriprav(), PO = tedniPomladi();
  const kbz = blokiST((h) => { let i = hrefi.indexOf(h); if (i < 0) { i = hrefi.length; hrefi.push(h); } return i; });
  const podatki = {
    vaje: vaje.map((v, i) => ({ i, n: v.n, o: v.o, t: v.t, md: v.md, d: v.d, m: v.m, p: v.p })),
    priprave: P, pomlad: PO, pripravljeni: pr, povTr, povTest, kbz, testi: DNEVI_TESTOV, imena: IMENA_POD,
  };
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="text-sm uppercase tracking-widest text-blue-400">NK Ljubljana U-15 · urnik → mikrocikel → treningi</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Sestavi teden</h1>
        <p className="mt-2 max-w-3xl text-slate-300">
          Vnesi urnik tedna. Orodje iz datuma prepozna obdobje (priprave T1–T9, pomlad P1–P13), vsakemu dnevu določi MD-oznako in obremenitev ter
          sestavi trening iz naših vaj po cilju tedna. Vsako vajo lahko zamenjaš (↻), teden se shrani v tvojo zasebno shrambo.
        </p>

        <div id="sestavi-teden-orodje" className="mt-6">
          <section className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4 print:hidden">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <label htmlFor="st-zac" className="font-semibold">Teden od</label>
              <input id="st-zac" type="date" className="rounded-lg border border-slate-600 bg-slate-950 px-2 py-1" />
              <button id="st-prejsnji" type="button" className="rounded-lg border border-slate-600 px-2 py-1">←</button>
              <button id="st-ta" type="button" className="rounded-lg border border-slate-600 px-2 py-1">Ta teden</button>
              <button id="st-naslednji" type="button" className="rounded-lg border border-slate-600 px-2 py-1">→</button>
              <select id="st-skoci" defaultValue="" aria-label="Skoči na teden programa" className="w-full max-w-xs rounded-lg border border-slate-600 bg-slate-950 px-2 py-1">
                <option value="">Skoči na teden …</option>
                {P.map((t) => <option key={t.t} value={t.zac}>Priprave {t.t} · {t.naslov}</option>)}
                {PO.map((t) => <option key={t.t} value={t.zac}>Pomlad {t.t} · {t.naslov.slice(0, 50)}</option>)}
              </select>
            </div>
            <p className="mt-2 text-sm">Obdobje: <b id="st-obdobje" className="text-cyan-300">…</b></p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-slate-200">📋 Prilepi urnik kot besedilo</summary>
              <textarea id="st-prilepi" rows={3} placeholder="npr. 18. 1.: tor 16:50–18:00, sre 19:45–21:00, pet 18:00–19:00, sob tekma 13:00" className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-950 p-2 text-sm" />
              <button id="st-preberi" type="button" className="mt-1 rounded-lg bg-cyan-700 px-3 py-1.5 text-sm font-semibold">Preberi urnik</button>
              <p className="mt-1 text-xs text-slate-400">Prepozna dneve (pon … ned), ure (16:50–18:00), besede »tekma«, »prosto« in datum (prvi datum določi teden). Neomenjeni dnevi so prosti.</p>
            </details>
            <div id="st-dnevi" className="mt-3 space-y-2" />
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              <button id="st-nov" type="button" className="rounded-lg border border-slate-600 px-3 py-1.5">Ponastavi izbire vaj</button>
              <button id="st-kopiraj" type="button" className="rounded-lg border border-slate-600 px-3 py-1.5">Kopiraj teden</button>
              <button id="st-natisni" type="button" className="rounded-lg border border-slate-600 px-3 py-1.5">Natisni</button>
            </div>
            <p id="st-sporocilo" className="mt-2 text-sm text-emerald-300" aria-live="polite" />
            <p data-shramba-stanje="" className="mt-1 text-sm text-slate-400" />
          </section>

          <section id="st-izid" className="mt-5" aria-live="polite" />

          <details className="mt-6 rounded-2xl border border-slate-700 p-4 text-sm text-slate-300 print:hidden">
            <summary className="cursor-pointer font-semibold text-slate-100">Kako orodje izbira vaje</summary>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><b>MD-oznaka</b> se izračuna iz dneva tekme: MD-4 visoka (male igre, moč, dvoboji), MD-3 srednje visoka (veliki prostori), MD-2 srednja, MD-1 nizka (hitrost, standardne situacije), MD+1 regeneracija. Brez tekme: prvi trening visoka, drugi srednje visoka …</li>
              <li><b>Cilj tedna</b>: v pripravah glavni cilji T1–T9 (npr. T4 male igre in ponavljajoči šprinti), v pomladi tema P1–P13. Vsebine, ki v tem tednu niso primerne, so izločene.</li>
              <li><b>Kondicija brez žoge</b> (samo T1–T9): hitrost ali ponavljajoči šprinti takoj po ogrevanju (največ 2 × hitrost in 1 × šprinti na teden), moč na koncu (največ 2 × na teden, 72 h narazen), preventiva v ogrevanju vsak dan.</li>
              <li><b>Dnevi testov</b> (11. 1., 14. 1., 1. 3., 4. 3.) dobijo test po protokolu, dan pred testi RPE ≤ 5.</li>
              <li>Prednost imajo vaje, narejene za isti teden in isti MD; vaja se v tednu ne ponovi. Minute se prilagodijo terminu – serije skrajšaj po opombi »izvirno N min«.</li>
              <li>Če za dan že obstaja izdelan trening, ga orodje ponudi prvega. Predlog je izhodišče – trener odloči.</li>
            </ul>
            <p className="mt-2">Vse vaje: <Link href="/vaje-po-periodizaciji" className="text-blue-300 underline">Vaje po periodizaciji</Link> · <Link href="/priprave#svetovalec" className="text-blue-300 underline">Svetovalec priprav</Link></p>
          </details>
          <div hidden data-st-pov="">
            {hrefi.map((h, i) => <a key={i} href={h}>{i}</a>)}
          </div>
        </div>
        <ZaganjalnikSkripte koda={`window.__ST = ${JSON.stringify(podatki).replace(/</g, "\\u003c")};` + skriptaSestaviTeden} />
      </main>
    </>
  );
}
