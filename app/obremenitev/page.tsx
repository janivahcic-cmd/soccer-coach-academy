import type { Metadata } from "next";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { skriptaShramba } from "../components/shramba";
import { IME_STRANI } from "@/lib/sistem";
import { EKIPE } from "@/lib/ekipe";
import {
  LESTVICA_RPE,
  NACRT_TEDNOV,
  OMEJITVE_MINUT,
  PRAG_PORASTA,
  RPE_TEKME,
  ZACETEK_PRIPRAV,
  navodilaObremenitve,
} from "@/lib/obremenitev";
import { skriptaObremenitve } from "./skripta";

export const metadata: Metadata = {
  title: `Prisotnost in obremenitev – ${IME_STRANI}`,
};

/** Začetni seznam igralcev (podatki/ekipe.json je v .gitignore – samo za zasebni artifakt). */
function zacetniSeznam(): string {
  const pot = join(process.cwd(), "podatki", "ekipe.json");
  return existsSync(pot) ? JSON.stringify(JSON.parse(readFileSync(pot, "utf8"))) : '{"verzija":"","igralci":[]}';
}

const polje = "mt-1 block rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100";
const gumb = "rounded-lg px-4 py-2 font-semibold";

export default function ObremenitevPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm text-slate-400">Merimo, ne ugibamo</p>
        <h1 className="mt-2 text-4xl font-bold">Prisotnost in obremenitev</h1>
        <p className="mt-2 text-lg text-slate-300">
          Po vsakem treningu prisotnost in napor (RPE). Tedenska obremenitev vsakega igralca se primerja z načrtom priprav –
          opozorila pokažejo, kje moramo ukrepati.
        </p>
        <p data-shramba-stanje="" className="mt-2 text-sm text-slate-400 print:hidden" />

        <div
          id="ob-orodje"
          data-zacetni={zacetniSeznam()}
          data-nastavitve={JSON.stringify({
            zacetek: ZACETEK_PRIPRAV,
            nacrt: NACRT_TEDNOV,
            omejitve: OMEJITVE_MINUT,
            rpeTekme: RPE_TEKME,
            prag: PRAG_PORASTA,
          })}
        >
          <section className="mt-8 rounded-xl border border-blue-800 bg-slate-900 p-5 print:hidden">
            <h2 className="text-2xl font-semibold">Trening</h2>
            <form id="ob-nov" className="mt-4 flex flex-wrap items-end gap-2">
              <label className="text-xs text-slate-400">Datum<input name="datum" type="date" className={polje} /></label>
              <label className="text-xs text-slate-400">
                Trajanje (min)
                <select name="trajanje" className={polje} defaultValue="90">
                  {[45, 60, 75, 90, 105, 120].map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs text-slate-400">
                Kdo trenira
                <select name="ekipa" className={polje}>
                  <option value="">vse ekipe skupaj</option>
                  {EKIPE.map((e) => (
                    <option key={e} value={e}>{e} ekipa</option>
                  ))}
                </select>
              </label>
              <button type="submit" className={`${gumb} bg-blue-600 text-white hover:bg-blue-500`}>➕ Nov trening</button>
            </form>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <select id="ob-izbira" aria-label="Izbrani trening" className="min-w-64 rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100" />
              <button type="button" id="ob-brisi" className="text-sm text-red-400 hover:underline">Izbriši trening</button>
            </div>
          </section>

          <p id="ob-prazno" className="mt-6 text-slate-400">Dodaj trening zgoraj.</p>

          <section id="ob-vnos" hidden className="mt-6">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-semibold" id="ob-naslov" />
              <button type="button" id="ob-vsi-rpe" className="text-sm text-blue-400 hover:underline print:hidden">
                Vsem prisotnim isti RPE …
              </button>
            </div>
            <p className="mt-1 text-sm text-slate-400">
              RPE vprašaj 30 min po treningu, vsakega igralca posebej (da se ne ozirajo drug na drugega).
            </p>
            <div id="ob-igralci" className="mt-3" />
          </section>

          <section className="mt-12">
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-2xl font-semibold">Tedenski pregled</h2>
              <select id="ob-teden" aria-label="Teden" className="rounded-lg border border-slate-600 bg-slate-950 px-2 py-1 text-sm text-slate-100" />
              <select id="ob-filter" aria-label="Ekipa" className="rounded-lg border border-slate-600 bg-slate-950 px-2 py-1 text-sm text-slate-100">
                <option value="">vse ekipe</option>
                {EKIPE.map((e) => (
                  <option key={e} value={e}>{e} ekipa</option>
                ))}
              </select>
            </div>
            <div id="ob-povzetek" className="mt-3" />
            <div id="ob-opozorila" className="mt-3" />
            <div id="ob-tabela" className="mt-4" />
          </section>
        </div>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-amber-700 bg-amber-950/30 p-5">
            <h2 className="text-lg font-semibold text-amber-300">Kako deluje</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
              {navodilaObremenitve.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm">
              <Link href="/priprave" className="text-blue-400 hover:underline">Načrt obremenitve po tednih →</Link>
            </p>
          </div>
          <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="text-lg font-semibold">Lestvica napora (CR-10)</h2>
            <p className="mt-1 text-sm text-slate-400">»Kako naporen je bil današnji trening?«</p>
            <ul className="mt-2 space-y-1 text-sm">
              {LESTVICA_RPE.map((l) => (
                <li key={l.rpe}>
                  <strong className="inline-block w-8">{l.rpe}</strong>
                  <span className="text-slate-300">{l.opis}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <ZaganjalnikSkripte koda={skriptaShramba + skriptaObremenitve} />
      </main>
    </>
  );
}
