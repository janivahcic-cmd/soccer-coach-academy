import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import PdfGumb from "../components/PdfGumb";
import { skriptaPdfPrenos } from "../components/pdf-prenos";
import { skriptaBallMastery } from "./skripta";
import { IME_STRANI } from "@/lib/sistem";
import { BM_SKLOPI, BM_STOPNJE, BM_VSE } from "@/lib/ball-mastery";

export const metadata: Metadata = {
  title: `Ball Mastery – animacije vseh vaj – ${IME_STRANI}`,
  description: "72 vaj · 8 sklopov · NK Ljubljana U-14/15 · animacije vseh vaj nadzora žoge",
};

const gumb = "rounded-lg border border-slate-600 px-2.5 py-1 text-xs hover:border-sky-400 aria-pressed:border-sky-400 aria-pressed:text-sky-300";

export default function BallMasteryPage() {
  const podatki = Object.fromEntries(BM_VSE.map((v) => [v.id, { id: v.id, naslov: v.naslov, opis: v.opis, poudarek: v.poudarek, gib: v.gib, stozci: v.stozci, vratca: v.vratca }]));
  return (
    <>
      <Navbar />
      <main id="bm-koren" data-vaje={JSON.stringify(podatki)} className="mx-auto max-w-6xl px-6 py-12">
        <header id="bm-vrh">
          <h1 className="text-3xl font-black tracking-tight">Ball Mastery – animacije vseh vaj</h1>
          <p className="mt-2 text-lg font-semibold text-sky-300">{BM_VSE.length} vaj · {BM_SKLOPI.length} sklopov · NK Ljubljana U-14/15 · Jani Vahčič</p>
          <p className="mt-1 text-sm text-slate-400">Jani Vahčič, UEFA A licenca · trener NK Ljubljana</p>
          <PdfGumb href="/pdf/ball-mastery.pdf" oznaka="PDF vseh 72 vaj" ime="ball-mastery-vse-vaje.pdf" id="pdf-ball-mastery" />
        </header>

        <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BM_STOPNJE.map((s) => (
            <div key={s.st} className="rounded-xl border border-slate-700 bg-slate-900/50 p-3">
              <p className="font-bold text-amber-300">{s.st} · {s.naslov}</p>
              <p className="mt-1 text-xs text-slate-300">{s.opis}</p>
            </div>
          ))}
        </section>

        <section id="bm-predvajalnik" className="mt-6 scroll-mt-16 rounded-2xl border border-emerald-700 bg-slate-900/60 p-4">
          <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-300">Predvajalnik – izberi vajo in fazo</h2>
          <div className="mt-3 grid gap-4 md:grid-cols-[1fr_1.4fr]">
            <div>
              <label className="block text-xs text-slate-400">Vaja
                <select id="bm-izbira" defaultValue="A1" className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-2 py-2 text-sm">
                  {BM_SKLOPI.map((s) => (
                    <optgroup key={s.crka} label={`${s.crka} · ${s.naslov}`}>
                      {s.vaje.map((v) => <option key={v.id} value={v.id}>{v.id} · {v.naslov}</option>)}
                    </optgroup>
                  ))}
                </select>
              </label>
              <h3 id="bm-p-naslov" className="mt-3 font-bold text-sky-300" />
              <p id="bm-p-opis" className="mt-1 text-sm text-slate-300" />
              <p className="mt-1 text-xs text-amber-200"><b>Poudarek:</b> <span id="bm-p-poudarek" /></p>
              <p className="mt-3 text-xs text-slate-400">Faza (klik predvaja samo to fazo v zanki):</p>
              <div id="bm-faze" className="mt-1 flex flex-wrap gap-1.5" />
            </div>
            <div>
              <svg id="bm-p-svg" className="block aspect-[4/3] w-full rounded-lg" role="img" aria-label="Animacija izbrane vaje" />
              <div className="mt-2 flex gap-2">
                <button type="button" id="bm-p-igraj" className="flex-1 rounded-lg bg-emerald-600 px-3 py-2 font-bold text-white hover:bg-emerald-500">▶ Predvajaj</button>
                <button type="button" id="bm-p-znova" className="rounded-lg border border-slate-600 px-3 py-2 hover:border-sky-400" aria-label="Znova od začetka">↺</button>
              </div>
              <p id="bm-p-vrstica" aria-live="polite" className="mt-2 min-h-[3.5rem] rounded-lg bg-emerald-950 px-3 py-2 text-sm text-emerald-50">Izberi vajo in fazo, nato pritisni Predvajaj.</p>
            </div>
          </div>
        </section>

        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/40 p-3 text-xs text-slate-300">
          <p><b>Branje animacije:</b> pogled od zgoraj, igralec na začetku gleda navzgor. <span className="text-sky-300">Modri</span> = igralec (svetla = leva, temna = desna noga), <span className="text-red-400">rdeči</span> = partner. Noga, ki se dotakne žoge, zasveti <span className="text-yellow-300">rumeno</span>; spodaj levo piše, s katerim delom stopala. Senca pod žogo = žoga v zraku.</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span>Hitrost:</span>
            <button type="button" className={gumb} data-bm-hitrost="0.5" aria-pressed="false">0,5×</button>
            <button type="button" className={gumb} data-bm-hitrost="1" aria-pressed="true">1×</button>
            <span className="ml-3">Vse animacije:</span>
            <button type="button" className={gumb} data-bm-vse="1">▶ predvajaj</button>
            <button type="button" className={gumb} data-bm-vse="0">❚❚ ustavi</button>
          </div>
        </div>

        <nav className="sticky top-0 z-10 mt-5 flex flex-wrap gap-2 bg-slate-950/90 py-2 backdrop-blur">
          {BM_SKLOPI.map((s) => (
            <a key={s.crka} href={`#bm-${s.crka}`} className="rounded-lg border border-slate-700 px-3 py-1 text-sm hover:border-sky-400">
              <b className="text-sky-300">{s.crka}</b> {s.naslov}
            </a>
          ))}
        </nav>

        {BM_SKLOPI.map((s) => (
          <section key={s.crka} id={`bm-${s.crka}`} className="mt-10 scroll-mt-16">
            <h2 className="text-2xl font-black"><span className="text-sky-300">{s.crka}</span> · {s.naslov}</h2>
            <div className="mt-2 grid gap-2 text-sm text-slate-300 md:grid-cols-3">
              <p><b className="text-slate-100">Cilj:</b> {s.cilj}</p>
              <p><b className="text-slate-100">Organizacija:</b> {s.organizacija}</p>
              <p><b className="text-slate-100">Doza:</b> {s.doza}</p>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.vaje.map((v) => (
                <article key={v.id} id={`bm-${v.id}`} data-bm={v.id} className="scroll-mt-16 rounded-2xl border border-slate-700 bg-slate-900/50 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold"><span className="text-sky-300">{v.id}</span> {v.naslov}</h3>
                    <div className="flex shrink-0 gap-1">
                      <button type="button" className={gumb} data-bm-odpri aria-label="Odpri v predvajalniku" title="Odpri v predvajalniku (po fazah)">⤢</button>
                      <button type="button" className={gumb} data-bm-igraj aria-label="Predvajaj animacijo">▶</button>
                      <button type="button" className={gumb} data-bm-znova aria-label="Znova od začetka">↺</button>
                    </div>
                  </div>
                  <svg className="mt-2 block aspect-[4/3] w-full rounded-lg" role="img" aria-label={`Animacija vaje ${v.id}: ${v.naslov}`} />
                  <p className="mt-2 text-sm text-slate-300">{v.opis}</p>
                  <p className="mt-1 text-xs text-amber-200"><b>Poudarek:</b> {v.poudarek}</p>
                </article>
              ))}
            </div>
          </section>
        ))}

        <p className="mt-10 text-xs text-slate-500">Varnost U-15: pri žongliranju z glavo največ 10 lahkih dotikov na igralca; ball mastery je del ogrevanja ali tehničnega bloka, ne zaključni napor.</p>
        <ZaganjalnikSkripte koda={skriptaBallMastery + skriptaPdfPrenos} />
      </main>
    </>
  );
}
