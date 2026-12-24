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
  ZACETEK_PRIPRAV,
  navodilaObremenitve,
} from "@/lib/obremenitev";
import { skriptaObremenitve } from "./skripta";
import { skriptaSemafor } from "../components/semafor";
import { skriptaSemaforStran } from "./semafor-stran";
import Kalkulator, { skriptaKalkulator } from "./kalkulator";
import { TEKMA_UVOD, DIMENZIJE_TEKME, PET_PODATKOV, PO_TEKMI, OPOZORILO_TEKMA_TRENING, GOSTOTA_UVOD, GOSTOTA_MERILO, MINUTE_GOSTOTA, GOSTOTA_OPOMBE } from "@/lib/obremenitev-tekme";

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

          <section id="semafor" className="mt-12 scroll-mt-20 rounded-xl border border-red-900/70 bg-slate-900 p-5">
            <h2 className="text-2xl font-semibold">Semafor obremenitve U-15 (rast × RPE × minute)</h2>
            <p className="mt-1 text-sm text-slate-400">
              Združi prisotnost in RPE s treningov, minute in RPE s tekem ter meritve rasti. 🔴 faza hitre rasti z vsaj enim dejavnikom ali dva dejavnika hkrati ·
              🟡 en dejavnik · 🟢 brez opozorila. Dejavniki: 2 zaporedni aktivnosti z RPE ≥ 7, polna minutaža (≥ 65 min) pred MD+1, teden &gt; 1,5 × povprečja zadnjih 3 tednov.
              Hitra rast: ≥ 7 cm na leto (meritve vsaj 60 dni narazen) ali ročna oznaka. Višino vpiši enkrat na mesec, isti dan v tednu, brez čevljev.
            </p>
            <div id="ob-semafor" className="mt-3 text-sm text-slate-400">Nalagam …</div>
          </section>
        </div>

        <section id="obremenitev-tekme" className="mt-12 rounded-xl border border-violet-800 bg-slate-900 p-5">
          <h2 className="text-xl font-semibold text-violet-300">Obremenitev tekme – kaj tekma res stane</h2>
          <p className="mt-2 text-sm text-slate-300">{TEKMA_UVOD}</p>

          <h3 className="mt-5 font-semibold">6 plasti obremenitve (kontrolni seznam po tekmi)</h3>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {DIMENZIJE_TEKME.map((d) => (
              <div key={d.ime} className="rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm">
                <p className="font-semibold text-violet-200">☐ {d.ime}</p>
                <p className="mt-1 text-slate-300">{d.kaj}</p>
                <p className="mt-1 text-xs text-slate-400">Znak: {d.znak}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-5 font-semibold">Naš minimum: 5 podatkov</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400">
                <tr><th className="py-1 pr-3">Podatek</th><th className="py-1 pr-3">Kdaj</th><th className="py-1">Zakaj</th></tr>
              </thead>
              <tbody>
                {PET_PODATKOV.map((p) => (
                  <tr key={p.podatek} className="border-t border-slate-800">
                    <td className="py-1.5 pr-3 font-medium">{p.podatek}</td>
                    <td className="py-1.5 pr-3 text-slate-300">{p.kdaj}</td>
                    <td className="py-1.5 text-slate-300">{p.zakaj}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-5 font-semibold">Dnevi po tekmi</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {PO_TEKMI.map((p) => (
              <li key={p.dan + p.kdo}>
                <strong className="text-violet-200">{p.dan}</strong> · <span className="text-slate-400">{p.kdo}:</span>{" "}
                <span className="text-slate-300">{p.kaj}</span>
              </li>
            ))}
          </ul>

          <div id="minute-gostota" className="mt-5 rounded-lg border border-violet-800/70 bg-slate-950 p-4 text-sm">
            <h3 className="font-semibold text-violet-200">Minute × gostota – MD+1 po igralcu</h3>
            <p className="mt-1 text-slate-300">{GOSTOTA_UVOD}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {GOSTOTA_MERILO.map((g) => (
                <div key={g.gostota} className="rounded border border-slate-700 p-2"><p className="font-semibold text-violet-200">{g.gostota}</p><p className="text-slate-300">{g.kako}</p></div>
              ))}
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Minute</th><th className="py-1 pr-3">Gostota</th><th className="py-1">MD+1</th></tr></thead>
                <tbody>{MINUTE_GOSTOTA.map((r) => <tr key={r.minute + r.gostota} className="border-t border-slate-800 align-top"><td className="py-1.5 pr-3 font-medium">{r.minute}</td><td className="py-1.5 pr-3 text-slate-300">{r.gostota}</td><td className="py-1.5 text-slate-300">{r.md1}</td></tr>)}</tbody>
              </table>
            </div>
            <ul className="mt-2 list-disc space-y-0.5 pl-5 text-slate-400">{GOSTOTA_OPOMBE.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>

          <div className="mt-5 rounded-lg border border-red-800 bg-red-950/30 p-4 text-sm">
            <p className="font-semibold text-red-300">⚠️ Opozorilo tekma–trening (samodejno v pregledu zgoraj)</p>
            <p className="mt-1 text-slate-300">{OPOZORILO_TEKMA_TRENING.pravilo}</p>
            <p className="mt-1 text-slate-400">Pomen: {OPOZORILO_TEKMA_TRENING.pomen}</p>
            <ul className="mt-2 list-disc space-y-0.5 pl-5 text-slate-300">
              {OPOZORILO_TEKMA_TRENING.ukrepi.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
        </section>

        <Kalkulator />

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
        <ZaganjalnikSkripte koda={skriptaShramba + skriptaObremenitve + skriptaKalkulator + skriptaSemafor + skriptaSemaforStran} />
      </main>
    </>
  );
}
