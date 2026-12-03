import type { Metadata } from "next";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { IME_STRANI } from "@/lib/sistem";
import { BARVE_SKUPIN, EKIPE, LESTVICA_OCEN, POLOZAJI, kriterijiOcene, navodilaEkipe } from "@/lib/ekipe";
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

        <div
          id="ek-orodje"
          data-polozaji={JSON.stringify(POLOZAJI)}
          data-barve={JSON.stringify(BARVE_SKUPIN)}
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

          <section className="mt-10 rounded-xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="text-2xl font-semibold">Ocene na tekmi</h2>
            <p className="mt-1 text-sm text-slate-400">
              Za vsako tekmo: pozicija, minute, ocena 1–10 in kratka opomba. Povprečje se pokaže pri igralcu v seznamu.
            </p>
            <form id="ek-nova-tekma" className="mt-4 flex flex-wrap items-end gap-2">
              <label className="text-xs text-slate-400">
                Datum
                <input name="datum" type="date" className={`${polje} mt-1 block`} />
              </label>
              <label className="text-xs text-slate-400">
                Nasprotnik
                <input name="nasprotnik" className={`${polje} mt-1 block`} />
              </label>
              <label className="text-xs text-slate-400">
                Ekipa
                <select name="ekipa" className={`${polje} mt-1 block`}>
                  {EKIPE.map((e) => (
                    <option key={e} value={e}>{e} ekipa</option>
                  ))}
                </select>
              </label>
              <label className="text-xs text-slate-400">
                Rezultat
                <input name="rezultat" placeholder="2:1" className={`${polje} mt-1 block w-20`} />
              </label>
              <button type="submit" className={`${gumb} bg-blue-600 text-white hover:bg-blue-500`}>➕ Nova tekma</button>
            </form>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <select id="ek-tekma" aria-label="Izbrana tekma" className={`${polje} min-w-64`} />
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input id="ek-ocene-vsi" type="checkbox" /> pokaži igralce vseh ekip
              </label>
              <button type="button" id="ek-kopiraj-ocene" className={`${gumb} bg-slate-700 hover:bg-slate-600`}>📋 Kopiraj ocene</button>
              <button type="button" id="ek-brisi-tekmo" className="text-sm text-red-400 hover:underline">Izbriši tekmo</button>
            </div>
            <textarea id="ek-ocene-izpis" hidden readOnly rows={6} className={`${polje} mt-3 w-full font-mono text-xs`} />
            <div id="ek-ocene" className="mt-4" />

            <details className="mt-4">
              <summary className="cursor-pointer text-sm text-blue-300">Lestvica in merila ocenjevanja</summary>
              <div className="mt-2 grid gap-4 md:grid-cols-2">
                <ul className="space-y-1 text-sm">
                  {LESTVICA_OCEN.map((l) => (
                    <li key={l.ocena}>
                      <strong className="inline-block w-12">{l.ocena}</strong>
                      <span className="text-slate-300">{l.opis}</span>
                    </li>
                  ))}
                </ul>
                <ul className="list-disc space-y-1 pl-5 text-sm text-slate-300">
                  {kriterijiOcene.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
            </details>

            <h3 className="mt-8 text-lg font-semibold">Pregled po igralcih</h3>
            <div id="ek-pregled" className="mt-2" />
          </section>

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

          <section className="mt-10 rounded-xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="text-xl font-semibold">Varnostna kopija</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" id="ek-izvozi" className={`${gumb} bg-slate-700 hover:bg-slate-600`}>💾 Izvozi</button>
              <button type="button" id="ek-obnovi" className={`${gumb} border border-slate-600 hover:bg-slate-800`}>Obnovi</button>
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
        <ZaganjalnikSkripte koda={skriptaEkip} />
      </main>
    </>
  );
}
