import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { skriptaShramba } from "../components/shramba";
import { skriptaVzroki } from "./skripta";
import { IME_STRANI, EKIPA } from "@/lib/sistem";
import { GRADNIKI, HIPOTEZE, OBLIKE, OPAZANJA, POSTEN, PRITISK, PRITISK_PRAVILA, PROBLEMI, RAVNI, VZROKI_VERZIJA } from "@/lib/vzroki";

export const metadata: Metadata = {
  title: `Analiziraj problem – ${IME_STRANI}`,
  description: `Od problema na tekmi do hipoteze, vaje in merila za ${EKIPA}`,
};

const KORAKI = [
  ["1", "Problem", "Kaj se ponavlja na tekmah?"],
  ["2", "Opažanja", "Kaj si dejansko videl – brez razlage."],
  ["3", "Hipoteze", "Možni vzroki z drugimi razlagami in manjkajočimi podatki."],
  ["4", "Vaja", "Sistem jo sestavi sam – za tvoje igralce, čas in raven."],
  ["5", "Preizkus", "Merilo pred in po; sklep šele po več ponovitvah."],
];

export default function AnalizirajPage() {
  const opazanja = Object.fromEntries(OPAZANJA.map((o) => [o.id, o.besedilo]));
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <section className="scroll-mt-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">Diagnostika · orodje {VZROKI_VERZIJA}</p>
          <h1 className="mt-2 text-4xl font-bold">Diagnostika problemov</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-300">
            Od problema na tekmi do preverljive hipoteze, konkretne vaje in merila. Sistem predlaga po pravilih in za vsako hipotezo sam sestavi vajo z diagramom – po številu igralcev, času, ravni in nasprotniku. Ti odločaš.
          </p>

          <ol className="mt-6 grid gap-2 sm:grid-cols-5">
            {KORAKI.map(([st, naslov, opis]) => (
              <li key={st} className="rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2">
                <p className="text-sm font-bold text-emerald-300">{st}. {naslov}</p>
                <p className="mt-1 text-xs text-slate-400">{opis}</p>
              </li>
            ))}
          </ol>

          <div
            id="vz-orodje"
            className="mt-8"
            data-problemi={JSON.stringify(PROBLEMI)}
            data-hipoteze={JSON.stringify(HIPOTEZE)}
            data-opazanja={JSON.stringify(opazanja)}
            data-oblike={JSON.stringify(OBLIKE)}
            data-gradniki={JSON.stringify(GRADNIKI)}
            data-ravni={JSON.stringify(RAVNI)}
            data-pritiskp={JSON.stringify(PRITISK_PRAVILA)}
          >
            <div id="vz-krog" className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-5" aria-label="Učni krog">
              {[
                ["k-hip", "Hipoteze v preverjanju"],
                ["k-pre", "Zapisani preizkusi"],
                ["k-zdrzi", "Hipoteze, ki zdržijo"],
                ["k-razvoj", "Odprti razvojni cilji"],
                ["k-ocene", "Ponovne ocene"],
              ].map(([id, t]) => (
                <div key={id} className="rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2">
                  <p id={id} className="text-2xl font-extrabold text-white">–</p>
                  <p className="text-xs text-slate-400">{t}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-4 rounded-2xl border border-slate-700 bg-slate-900/40 p-4 md:grid-cols-2">
              <label className="text-sm" data-vhod="">
                <span className="font-bold text-slate-300">Problem</span>
                <select id="vz-problem" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-2">
                  <option value="">– izberi –</option>
                  {PROBLEMI.map((p) => (
                    <option key={p.id} value={p.id}>{p.faza}: {p.naslov}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm" data-vhod="">
                <span className="font-bold text-slate-300">Nasprotnik je igral</span>
                <select id="vz-pritisk" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-2">
                  {PRITISK.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </label>
              <div className="grid gap-3 sm:grid-cols-3 md:col-span-2">
                <label className="text-sm">
                  <span className="font-bold text-slate-300">Vir opažanja</span>
                  <select id="vz-vir" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-2">
                    <option>tekma</option>
                    <option>trening</option>
                    <option>video</option>
                  </select>
                </label>
                <label className="text-sm">
                  <span className="font-bold text-slate-300">Tekma ali dogodek</span>
                  <input id="vz-dogodek" type="text" maxLength={80} placeholder="npr. 8. krog, gostovanje" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-2" />
                </label>
                <label className="text-sm">
                  <span className="font-bold text-slate-300">Kdaj se ponavlja</span>
                  <input id="vz-obdobje" type="text" maxLength={80} placeholder="npr. zadnje 3 tekme, 2. polčas" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-2" />
                </label>
              </div>
              <fieldset className="md:col-span-2" data-vhod="">
                <legend className="text-sm font-bold text-slate-300">Kaj si videl? (označi vse, kar se je ponavljalo)</legend>
                <div className="mt-2 grid gap-1 sm:grid-cols-2">
                  {OPAZANJA.map((o) => (
                    <label key={o.id} className="flex items-start gap-2 text-sm">
                      <input type="checkbox" data-op={o.id} className="mt-1" />
                      <span>{o.besedilo}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <h2 className="mt-8 text-2xl font-bold">Možni vzroki</h2>
            <p className="mt-1 text-sm text-slate-400">Razvrščeno po ujemanju s problemom, opažanji in pritiskom nasprotnika. Prikazanih je največ 5.</p>
            <div id="vz-hipoteze" className="mt-3">
              <p className="text-sm text-slate-400">Izberi problem ali vsaj eno opažanje.</p>
            </div>

            <div id="vz-lastne" className="mt-3" />
            <details id="vz-l" className="mt-3 rounded-xl border border-violet-800 bg-violet-950/20 p-3">
              <summary className="cursor-pointer text-sm font-bold text-violet-200">＋ Dodaj lastno hipotezo (ko noben vzrok s seznama ne ustreza)</summary>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="text-sm sm:col-span-2">Možni vzrok<input id="vz-l-naslov" type="text" maxLength={140} placeholder="npr. 6 se ponudi prepozno, ko centralni dobi žogo" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Mehanizem – zakaj bi to povzročilo problem?<textarea id="vz-l-meh" rows={2} maxLength={300} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Dokazi za in proti<textarea id="vz-l-dokazi" rows={2} maxLength={300} placeholder="ZA: … / PROTI: …" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Hipoteza ne drži, če …<input id="vz-l-ne" type="text" maxLength={200} placeholder="npr. izgube ostanejo, tudi ko se 6 ponudi pravočasno" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Merilo (kaj štejemo)<input id="vz-l-merilo" type="text" maxLength={140} placeholder="npr. uspešni izhodi skozi 6 na 10 poskusov" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Smer merila
                  <select id="vz-l-smer" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5"><option value="vec">več je bolje</option><option value="manj">manj je bolje</option></select>
                </label>
              </div>
              <p className="mt-2 text-xs text-amber-300">Brez imen igralcev – hipoteza velja za ekipo, linijo ali vlogo.</p>
              <div className="mt-2 flex items-center gap-3"><button id="vz-l-shrani" type="button" className="rounded-lg bg-violet-700 px-3 py-1.5 text-sm font-bold hover:bg-violet-600">Shrani hipotezo</button><span id="vz-l-napaka" className="text-sm text-red-300" /></div>
            </details>


            <div id="vz-gen" className="mt-6 hidden rounded-2xl border border-sky-800 bg-sky-950/20 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-sky-300">Ustvari vajo</p>
                  <p className="text-sm text-slate-400">Za hipotezo: <span id="vz-g-hipoteza" className="text-slate-200" /> · vajo sestavi sistem iz tvojih okoliščin.</p>
                </div>
                <button id="vz-g-zapri" type="button" className="rounded-lg border border-slate-600 px-2 py-1 text-xs">Zapri</button>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-4">
                <label className="text-sm">Igralci v polju<input id="vz-g-igralci" type="number" defaultValue={16} min={4} max={30} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Vratarji<input id="vz-g-vratarji" type="number" defaultValue={2} min={0} max={4} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Čas (min)<input id="vz-g-cas" type="number" defaultValue={20} min={8} max={40} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Raven
                  <select id="vz-g-raven" defaultValue="B" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5">
                    {Object.entries(RAVNI).map(([k, r]) => <option key={k} value={k}>{r.ime}</option>)}
                  </select>
                </label>
              </div>
              <div id="vz-g-izhod" className="mt-4" />
              <div id="vz-g-osnutek" className="mt-4 hidden rounded-xl border border-emerald-800 bg-slate-950/60 p-3">
                <p className="text-sm font-bold uppercase tracking-wide text-emerald-300">Prenos v naslednji trening – osnutek</p>
                <p className="text-xs text-slate-400">Sestavljen iz tvojih izbir. Dopolni ga in potrdi sam; brez imen igralcev.</p>
                <label className="mt-2 block text-sm">Datum treninga<input id="vz-g-datum" type="date" className="ml-2 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1" /></label>
                <textarea id="vz-g-besedilo" rows={16} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 font-mono text-xs" />
                <div className="mt-2 flex flex-wrap gap-2">
                  <button type="button" data-osn="kopiraj" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm">Kopiraj</button>
                  <button type="button" data-osn="txt" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm">Prenesi TXT</button>
                  <span data-osn-sporocilo className="self-center text-xs text-slate-400" />
                </div>
              </div>
            </div>

            <div id="vz-obrazec" className="mt-6 hidden rounded-2xl border border-emerald-800 bg-emerald-950/20 p-4">
              <p className="text-sm font-bold uppercase tracking-wide text-emerald-300">Zapiši preizkus</p>
              <p id="vz-o-naslov" className="mt-1 text-lg font-bold" />
              <p className="text-sm text-slate-400">Vaja: <span id="vz-o-vaja" /></p>
              <p className="text-sm text-slate-400">Merilo: <span id="vz-o-merilo" /></p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <label className="text-sm">Datum<input id="vz-o-datum" type="date" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Merilo pred<input id="vz-o-pred" type="number" step="any" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Merilo po<input id="vz-o-po" type="number" step="any" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Velikost vzorca (npr. 10 sprejemov)<input id="vz-o-n" type="number" min="0" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Tvoj sklep
                  <select id="vz-o-sklep" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5">
                    <option value="nejasno">nejasno</option>
                    <option value="potrjuje">potrjuje</option>
                    <option value="ne potrjuje">ne potrjuje</option>
                  </select>
                </label>
                <label className="text-sm">Odločitev trenerja
                  <select id="vz-o-odl" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5">
                    <option value="">še ne</option>
                    <option value="nadaljuj enako">nadaljuj enako</option>
                    <option value="spremeni eno spremenljivko">spremeni eno spremenljivko</option>
                    <option value="prenesi na tekmo">prenesi na tekmo</option>
                    <option value="opusti hipotezo">opusti hipotezo</option>
                  </select>
                </label>
                <label className="text-sm">Pogoji (tekma/trening, raven, igrišče)<input id="vz-o-kontekst" type="text" maxLength={120} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm">Kaj spremeniš (ena spremenljivka)<input id="vz-o-spremenljivka" type="text" maxLength={120} placeholder="npr. obvezen pogled pred sprejemom" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm sm:col-span-2">Kaj ostane enako<input id="vz-o-enako" type="text" maxLength={120} placeholder="npr. prostor, število igralcev, pritisk" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
                <label className="text-sm sm:col-span-3">Opomba<input id="vz-o-opomba" type="text" maxLength={200} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" /></label>
              </div>
              <p className="mt-2 text-xs text-amber-300">Ne vpisuj imen igralcev – zapis velja za ekipo ali linijo.</p>
              <p id="vz-o-napaka" className="text-sm text-red-300" />
              <div className="mt-3 flex gap-2">
                <button id="vz-o-shrani" type="button" className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-bold hover:bg-emerald-600">Shrani</button>
                <button id="vz-o-preklici" type="button" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm">Prekliči</button>
              </div>
            </div>

            <h2 className="mt-10 text-2xl font-bold">Preizkusi in ponovitve</h2>
            <p data-shramba-stanje="" className="mt-1 text-sm text-slate-400" />
            <div id="vz-preizkusi" className="mt-2" />
          </div>

          <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/30 p-4">
            <h2 className="text-lg font-bold">Pravila poštenosti</h2>
            <ul className="mt-2 ml-5 list-disc text-sm text-slate-300">
              {POSTEN.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>

          <details className="group mt-6 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
            <summary className="cursor-pointer text-sm font-bold uppercase tracking-wide text-sky-300">Knjižnica hipotez ({HIPOTEZE.length})</summary>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {HIPOTEZE.map((h) => (
                <div key={h.id} className="rounded-xl border border-slate-700 bg-slate-900/60 p-3 text-sm">
                  <p className="font-bold">{h.naslov}</p>
                  <p className="mt-1 text-slate-300">{h.mehanizem}</p>
                  <p className="mt-1"><span className="text-slate-400">Merilo:</span> {h.merilo}</p>
                  <p className="mt-1"><a className="text-sky-300 underline" href={h.vaja.href}>{h.vaja.naslov} →</a></p>
                </div>
              ))}
            </div>
          </details>
        </section>
        <ZaganjalnikSkripte koda={skriptaShramba + skriptaVzroki} />
      </main>
    </>
  );
}
