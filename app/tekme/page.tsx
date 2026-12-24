import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import ZaganjalnikSkripte from "@/app/components/ZaganjalnikSkripte";
import Navbar from "../components/Navbar";
import { kazalniki, postopek, prilagoditve, type Kazalnik } from "@/lib/vrednotenje";
import { prioritete, oznakaPrioritete } from "@/lib/prioritete";
import { principiPoKodi } from "@/lib/game-model";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { EKIPE_TEKME, LESTVICA_OCEN, POLOZAJI, kriterijiOcene } from "@/lib/ekipe";
import { skriptaShramba } from "@/app/components/shramba";
import { OMEJITVE_MINUT } from "@/lib/obremenitev";
import { skriptaTekme } from "./skripta";
import { vseTekme } from "@/lib/tekme";
import AnalizaTekme from "./AnalizaTekme";
import HitriZapis, { skriptaHitriZapis } from "./HitriZapis";
import { skriptaAnalizaTekme } from "./analiza";
import TekmaKartica from "../components/TekmaKartica";

export const metadata: Metadata = {
  title: `Tekme – ${IME_STRANI}`,
};

const gumb = "h-9 w-9 rounded-lg bg-slate-800 text-lg font-bold hover:bg-slate-700 print:hidden";

function Stevec({ k, label }: { k: string; label: string }) {
  return (
    <div data-stej={k} className="flex items-center gap-2">
      <span className="w-16 text-xs text-slate-400">{label}</span>
      <button type="button" data-minus className={gumb} aria-label={`${label} minus`}>−</button>
      <output className="w-8 text-center font-mono text-lg">0</output>
      <button type="button" data-plus className={gumb} aria-label={`${label} plus`}>+</button>
    </div>
  );
}

function Vnos({ k }: { k: Kazalnik }) {
  if (k.vrsta === "ocena") {
    return (
      <div className="flex flex-wrap gap-4">
        {[1, 2].map((p) => (
          <label key={p} className="flex items-center gap-2 text-xs text-slate-400">
            {p}. polčas
            <select data-ocena={`${k.id}:${p}`} className="rounded-lg border border-slate-600 bg-slate-950 px-2 py-1 text-base text-slate-100">
              <option value="">–</option>
              {[1, 2, 3, 4, 5].map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
    );
  }
  if (k.id === "podaje-pritisk") {
    return (
      <div className="grid gap-2 sm:grid-cols-2">
        <Stevec k={`${k.id}:u:1`} label="✔ 1. polč." />
        <Stevec k={`${k.id}:u:2`} label="✔ 2. polč." />
        <Stevec k={`${k.id}:n:1`} label="✘ 1. polč." />
        <Stevec k={`${k.id}:n:2`} label="✘ 2. polč." />
      </div>
    );
  }
  return (
    <div className="flex flex-wrap gap-4">
      <Stevec k={`${k.id}:1`} label="1. polčas" />
      <Stevec k={`${k.id}:2`} label="2. polčas" />
    </div>
  );
}

const polje = "mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100";
const gumbVelik = "rounded-lg px-4 py-2 font-semibold";

/** Začetni seznam igralcev (podatki/ekipe.json je v .gitignore – samo za zasebni artifakt). */
function zacetniSeznam(): string {
  const pot = join(process.cwd(), "podatki", "ekipe.json");
  return existsSync(pot) ? JSON.stringify(JSON.parse(readFileSync(pot, "utf8"))) : '{"verzija":"","igralci":[]}';
}

export default function TekmePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm text-slate-400">Razvojni cikel: EVALUATE → ADAPT</p>
        <h1 className="mt-2 text-4xl font-bold">Tekme</h1>
        <HitriZapis />
        <section className="mt-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-300">Tekme v koledarju in programu priprav · rezultat in analiza</h2>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {[...vseTekme].reverse().map((k) => (
              <TekmaKartica key={k.datum + k.ekipa} tekma={k} />
            ))}
          </div>
          {vseTekme.filter((k) => k.rezultat && !k.analiza).map((k) => (
            <AnalizaTekme key={`a${k.datum}${k.ekipa}`} tekma={k} />
          ))}
        </section>

        <h2 className="mt-10 text-2xl font-bold">Vnos tekme</h2>
        <p className="mt-1 text-slate-300">
          Ena tekma = en vnos: kazalniki prioritet za ekipo ter minute in ocene igralcev. Shrani se v tem brskalniku.
        </p>
        <p data-shramba-stanje="" className="mt-2 text-sm text-slate-400 print:hidden" />

        <section className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="text-xl font-semibold">Postopek</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {postopek.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <div
          id="tk-orodje"
          data-kazalniki={JSON.stringify(kazalniki.map(({ id, prioriteta, naslov, smer, vrsta }) => ({ id, prioriteta, naslov, smer, vrsta })))}
          data-polozaji={JSON.stringify(POLOZAJI)}
          data-omejitve={JSON.stringify(OMEJITVE_MINUT)}
          data-ekipe={JSON.stringify(Object.fromEntries(EKIPE_TEKME.map((e) => [e.koda, e.naziv])))}
          data-zacetni={zacetniSeznam()}
        >
          <section className="mt-10 rounded-xl border border-blue-800 bg-slate-900 p-5 print:hidden">
            <h2 className="text-2xl font-semibold">Izberi ali dodaj tekmo</h2>
            <form id="tk-nova" className="mt-4 flex flex-wrap items-end gap-2">
              <label className="text-xs text-slate-400">
                Ekipa
                <select name="ekipa" className={polje}>
                  {EKIPE_TEKME.map((e) => (
                    <option key={e.koda} value={e.koda}>{e.naziv}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs text-slate-400">Datum<input name="datum" type="date" className={polje} /></label>
              <label className="text-xs text-slate-400">Nasprotnik<input name="nasprotnik" className={polje} /></label>
              <button type="submit" className={`${gumbVelik} bg-blue-600 text-white hover:bg-blue-500`}>➕ Nova tekma</button>
            </form>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <select id="tk-izbira" aria-label="Izbrana tekma" className="min-w-64 rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100" />
              <button type="button" id="tk-brisi" className="text-sm text-red-400 hover:underline">Izbriši tekmo</button>
            </div>
          </section>

          <p id="tk-prazno" className="mt-6 text-slate-400">Dodaj tekmo zgoraj – nato šteješ kazalnike in oceniš igralce.</p>

          <section id="tk-vnos" hidden className="mt-8">
            <h2 className="text-2xl font-semibold">1. Podatki o tekmi</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-5">
              <label className="text-xs text-slate-400">
                Ekipa
                <select data-meta="ekipa" className={polje}>
                  <option value="">–</option>
                  {EKIPE_TEKME.map((e) => (
                    <option key={e.koda} value={e.koda}>{e.naziv}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs text-slate-400">Datum<input type="date" data-meta="datum" className={polje} /></label>
              <label className="text-xs text-slate-400">Nasprotnik<input data-meta="nasprotnik" className={polje} /></label>
              <label className="text-xs text-slate-400">Rezultat<input data-meta="rezultat" placeholder="npr. 2:1" className={polje} /></label>
              <label className="text-xs text-slate-400">
                Moč nasprotnika
                <select data-meta="moc" className={polje}>
                  <option value="">–</option>
                  <option>slabši</option>
                  <option>enak</option>
                  <option>močnejši</option>
                </select>
              </label>
            </div>

            <h2 className="mt-10 text-2xl font-semibold">2. Kazalniki prioritet (ekipa)</h2>
            <p className="mt-1 text-sm text-slate-400 print:hidden">Štej sproti ob igrišču ali z videoposnetka. Vsak klik se shrani.</p>
            {prioritete.map((p) => (
              <div key={p.rang} className="mt-6">
                <h3 className="text-lg font-semibold text-blue-300">{oznakaPrioritete(p.rang)}: {p.naslov}</h3>
                <div className="mt-3 space-y-3">
                  {kazalniki
                    .filter((k) => k.prioriteta === p.rang)
                    .map((k) => (
                      <article key={k.id} className="break-inside-avoid rounded-xl border border-slate-700 bg-slate-950/60 p-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-semibold">
                            {k.naslov}{" "}
                            <span className="text-xs font-normal text-slate-400">({k.smer === "vec" ? "več je bolje" : "manj je bolje"})</span>
                          </h4>
                          <span className="text-sm">
                            Skupaj: <strong id={`vr-sk-${k.id}`} className="font-mono">–</strong>
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-slate-400">
                          {k.kako}{" "}
                          {k.principi.map((c) => (
                            <Link key={c} href={`/game-model#${c}`} className="ml-1 text-xs text-blue-400 hover:underline" title={principiPoKodi[c]?.naslov}>
                              {c}
                            </Link>
                          ))}
                        </p>
                        <div className="mt-3">
                          <Vnos k={k} />
                        </div>
                      </article>
                    ))}
                </div>
              </div>
            ))}

            <h2 className="mt-10 text-2xl font-semibold">3. Igralci: pozicija, minute, ocena</h2>
            <p className="mt-1 text-sm text-slate-400">
              Vpiši samo tiste, ki so igrali. Povprečje se pokaže pri igralcu na strani <Link href="/ekipe" className="text-blue-400 hover:underline">Ekipe</Link>.
            </p>
            <label className="mt-3 flex items-center gap-2 text-sm text-slate-300 print:hidden">
              <input id="tk-vsi" type="checkbox" /> pokaži igralce vseh ekip (gostovanje iz druge ekipe)
            </label>
            <div id="tk-ocene" className="mt-3" />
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

            <h2 className="mt-10 text-2xl font-semibold">4. Opombe</h2>
            <label className="mt-2 block text-xs text-slate-400">
              Kaj je izstopalo, posnetek, poškodbe, poudarek za naslednji teden
              <textarea data-meta="opombe" rows={3} className={polje} />
            </label>

            <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
              <button type="button" id="tk-kopiraj" className={`${gumbVelik} bg-slate-700 hover:bg-slate-600`}>📋 Kopiraj povzetek tekme</button>
              <span id="tk-sporocilo" className="text-sm text-green-300" />
            </div>
            <textarea id="tk-izpis" hidden readOnly rows={12} className={`${polje} mt-3 font-mono text-sm`} />
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Zgodovina in trend</h2>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <p className="text-sm text-slate-400">▲▼ glede na prejšnjo tekmo iste ekipe; zelena = izboljšanje. Klik na tekmo jo odpre.</p>
              <label className="text-xs text-slate-400">
                Prikaži{" "}
                <select id="tk-filter" className="ml-1 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1 text-sm text-slate-100">
                  <option value="">vse ekipe</option>
                  {EKIPE_TEKME.map((e) => (
                    <option key={e.koda} value={e.koda}>{e.naziv}</option>
                  ))}
                </select>
              </label>
            </div>
            <div id="tk-zgodovina" className="mt-3" />
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Pregled po igralcih</h2>
            <div id="tk-pregled" className="mt-3" />
          </section>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Prilagoditev (ADAPT) – kaj spremenimo naslednji teden</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {prilagoditve.map((p) => (
              <article key={p.ce} className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm">
                <p className="font-semibold">Če: {p.ce}</p>
                <p className="mt-1 text-slate-300">→ {p.potem}</p>
              </article>
            ))}
          </div>
        </section>
        <ZaganjalnikSkripte koda={skriptaShramba + skriptaTekme + skriptaAnalizaTekme + skriptaHitriZapis} />
      </main>
    </>
  );
}
