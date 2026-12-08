import type { Metadata } from "next";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import { BARVE_SKUPIN, EKIPE, IME_V_LIGI, POLOZAJI, navodilaEkipe } from "@/lib/ekipe";
import { skriptaShramba } from "../components/shramba";
import { skriptaEkip } from "./skripta";

export const metadata: Metadata = {
  title: `Ekipe A, B, C – ${IME_STRANI}`,
};

/**
 * Začetni seznam igralcev iz podatki/ekipe.json (datoteka je v .gitignore – imena
 * mladoletnih igralcev ne gredo v javni repozitorij, samo v zasebni artifakt).
 */
function zacetniSeznam(): string {
  const pot = join(process.cwd(), "podatki", "ekipe.json");
  return existsSync(pot) ? JSON.stringify(JSON.parse(readFileSync(pot, "utf8"))) : '{"verzija":"","igralci":[]}';
}

const polje = "rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100";
const gumb = "rounded-lg px-4 py-2 font-semibold";

export default function EkipePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm text-slate-400">Organizacija treningov in analiza tekem</p>
        <h1 className="mt-2 text-4xl font-bold">Ekipe A, B, C</h1>
        <p data-shramba-stanje="" className="mt-2 text-sm text-slate-400 print:hidden" />

        <div
          id="ek-orodje"
          data-polozaji={JSON.stringify(POLOZAJI)}
          data-barve={JSON.stringify(BARVE_SKUPIN)}
          data-liga={JSON.stringify(IME_V_LIGI)}
          data-zacetni={zacetniSeznam()}
        >
          <section className="mt-6 rounded-xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="text-xl font-semibold">Dodaj igralce</h2>
            <form id="ek-dodaj" className="mt-3 flex flex-wrap gap-2">
              <input name="ime" placeholder="Ime Priimek" className={`${polje} min-w-48 flex-1`} autoComplete="off" />
              <select name="pol" className={polje} aria-label="Položaj" defaultValue="8">
                {POLOZAJI.map((p) => (
                  <option key={p.koda} value={p.koda}>{p.koda} – {p.naziv}</option>
                ))}
              </select>
              <select name="ekipa" className={polje} aria-label="Ekipa">
                {EKIPE.map((e) => (
                  <option key={e} value={e}>{e} ekipa</option>
                ))}
              </select>
              <button type="submit" className={`${gumb} bg-blue-600 text-white hover:bg-blue-500`}>Dodaj</button>
            </form>
            <details className="mt-4">
              <summary className="cursor-pointer text-sm text-blue-300">Prilepi cel seznam naenkrat</summary>
              <p className="mt-2 text-xs text-slate-400">
                Ena vrstica na igralca: <code>Ime Priimek; položaj</code>. Naslov <code>A ekipa</code> / <code>B ekipa</code> /{" "}
                <code>C ekipa</code> določi ekipo za vrstice pod njim. Pozicije: GK, DB, LB, CB, 6, 8, 10, DK, LK, 9 (ali številke 1–11).
              </p>
              <textarea
                id="ek-prilepi"
                rows={8}
                className={`${polje} mt-2 w-full font-mono text-sm`}
                placeholder={"A ekipa\nJan Novak; GK\nMiha Kos; CB\nB ekipa\nLuka Zupan; 8"}
              />
              <button type="button" id="ek-uvozi" className={`${gumb} mt-2 bg-slate-700 hover:bg-slate-600`}>Uvozi seznam</button>
            </details>
          </section>

          <p id="ek-prazno" hidden className="mt-6 rounded-xl border border-amber-600 bg-amber-950/30 p-4 text-amber-100">
            Seznam igralcev je prazen. Javna različica imen ne vsebuje (mladoletni igralci) – naloži svojo datoteko s seznamom:{" "}
            <a href="#kopija" className="font-semibold text-amber-300 underline">Varnostna kopija → 📂 Naloži datoteko</a>. Po nalaganju je seznam v tvoji
            zasebni shrambi, enak na vseh napravah.
          </p>

          <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["A", "Ekipa A", "Modri – zimska liga"],
              ["B", "Ekipa B", "Beli – zimska liga"],
              ["C", "Ekipa C", "Beli – zimska liga"],
              ["GK", "Vratarji", "trener vratarjev"],
            ].map(([k, n, o]) => (
              <div key={k} className="ploscica rounded-2xl border border-slate-700 bg-slate-900 p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">{n}</p>
                <p className="mt-2 text-4xl font-extrabold tracking-tight" data-ek-stevec={k}>–</p>
                <p className="mt-1 text-xs text-slate-400"><span data-ek-prisotni={k}>–</span> prisotnih · {o}</p>
              </div>
            ))}
          </section>

          <section className="mt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-semibold">Seznam in prisotnost</h2>
              <span id="ek-povzetek" className="text-sm text-slate-400" />
            </div>
            <div className="mt-2 flex flex-wrap gap-4">
              <button type="button" id="ek-vsi-prisotni" className="text-sm text-blue-400 hover:underline">
                Vsi odsotni → prisotni (nov trening)
              </button>
              <button type="button" id="ek-predloga" className="text-sm text-slate-400 hover:underline">
                Ponastavi na začetni seznam
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Klikni na ime in ga prepiši (shrani se, ko klikneš drugam), nato izberi položaj in ekipo – igralec se premakne v
              svojo ekipo.
            </p>
            <div id="ek-seznam" className="mt-3 grid gap-4 lg:grid-cols-3" />
          </section>

          <Link
            href="/tekme"
            className="mt-10 block rounded-xl border border-blue-800 bg-slate-900 p-5 hover:border-blue-500 print:hidden"
          >
            <span className="text-sm uppercase tracking-wide text-blue-300">Ocene na tekmi</span>
            <span className="mt-1 block text-lg font-semibold">
              Tekme: pozicija, minute, ocena in kazalniki prioritet v enem vnosu →
            </span>
          </Link>
          <Link
            href="/obremenitev"
            className="mt-4 block rounded-xl border border-blue-800 bg-slate-900 p-5 hover:border-blue-500 print:hidden"
          >
            <span className="text-sm uppercase tracking-wide text-blue-300">Po vsakem treningu</span>
            <span className="mt-1 block text-lg font-semibold">Prisotnost in obremenitev (RPE): tedenski pregled in opozorila →</span>
          </Link>

          <section className="mt-10 rounded-xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="text-2xl font-semibold">Delitev v skupine za trening</h2>
            <div className="mt-3 flex flex-wrap items-end gap-3">
              <label className="text-xs text-slate-400">
                Število skupin
                <select id="ek-st-skupin" className={`${polje} mt-1 block`}>
                  {[2, 3, 4].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs text-slate-400">
                Način
                <select id="ek-nacin" className={`${polje} mt-1 block`}>
                  <option value="mesano">mešano – uravnoteženo po položajih</option>
                  <option value="ekipe">po ekipah A, B, C</option>
                </select>
              </label>
              <button type="button" id="ek-razdeli" className={`${gumb} bg-blue-600 text-white hover:bg-blue-500`}>🎲 Razdeli</button>
              <button type="button" id="ek-kopiraj" className={`${gumb} bg-slate-700 hover:bg-slate-600`}>📋 Kopiraj</button>
            </div>
            <textarea id="ek-izpis" hidden readOnly rows={5} className={`${polje} mt-3 w-full font-mono text-sm`} />
            <div id="ek-skupine" className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" />
            <p className="mt-3 text-xs text-slate-500">Vsak klik na »Razdeli« premeša igralce znotraj položaja – ob nepravični delitvi klikni znova.</p>
          </section>

          <section id="kopija" className="mt-10 rounded-xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="text-xl font-semibold">Varnostna kopija</h2>
            <p className="mt-1 text-sm text-slate-400">Vse v enem: ekipe, tekme, obremenitev, moji treningi in razvojni zapisi. Kopija vsebuje imena – hrani jo zasebno.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" id="ek-izvozi" className={`${gumb} bg-slate-700 hover:bg-slate-600`}>💾 Izvozi</button>
              <button type="button" id="ek-obnovi" className={`${gumb} border border-slate-600 hover:bg-slate-800`}>Obnovi (prilepi)</button>
              <label className={`${gumb} cursor-pointer bg-blue-600 text-white hover:bg-blue-500`}>
                📂 Naloži datoteko
                <input id="ek-datoteka" type="file" accept=".json,application/json" className="sr-only" />
              </label>
              <span id="ek-sporocilo" className="self-center text-sm text-green-300" />
            </div>
            <textarea id="ek-kopija" hidden rows={4} className={`${polje} mt-3 w-full font-mono text-xs`} />
          </section>
        </div>

        <section className="mt-10 rounded-xl border border-amber-700 bg-amber-950/30 p-5">
          <h2 className="text-lg font-semibold text-amber-300">Kako deluje</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {navodilaEkipe.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </section>
        <ZaganjalnikSkripte koda={skriptaShramba + skriptaEkip} />
      </main>
    </>
  );
}
