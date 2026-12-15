import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import ZaganjalnikSkripte from "@/app/components/ZaganjalnikSkripte";
import Navbar from "../../components/Navbar";
import { skriptaIndividualizacije } from "./skripta";

export const metadata: Metadata = {
  title: `Individualizacija po testih – ${IME_STRANI}`,
};

export default function IndividualizacijaPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm text-slate-400">
          <Link href="/priprave" className="text-blue-400 hover:underline">Zimske priprave</Link> / testi 11. in 14. 1.
        </p>
        <h1 className="mt-2 text-4xl font-bold">Individualizacija po testih</h1>
        <p className="mt-2 text-lg text-slate-300">
          Iz rezultata 30-15 IFT izračuna osebne razdalje za intervale 15 s / 15 s, iz višine, sedne višine, mase in
          starosti pa oceni biološko zrelost (odmik od PHV).
        </p>

        <section id="ind-kalkulator" className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="text-xl font-semibold">Vnos</h2>
          <p className="mt-1 text-sm text-slate-400">
            En igralec na vrstico, ločeno s podpičjem ali tabulatorjem (lahko prilepiš stolpce iz Excela):
            <br />
            <code className="text-slate-200">Ime; VIFT (km/h); višina (cm); sedna višina (cm); masa (kg); datum rojstva</code>
            <br />
            Zadnji 4 podatki niso obvezni (brez njih ni ocene PHV).
          </p>
          <div className="mt-3 grid gap-3 md:grid-cols-[1fr_auto]">
            <textarea
              id="ind-vnos"
              rows={8}
              className="w-full rounded-lg border border-slate-600 bg-slate-950 p-3 font-mono text-sm text-slate-100"
              placeholder="Jan Novak;19,5;168;86;56;14. 3. 2012"
            />
            <div className="flex flex-col gap-2">
              <label className="text-xs text-slate-400">
                Datum meritve
                <input id="ind-datum" type="date" defaultValue="2027-01-11" className="mt-1 block rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100" />
              </label>
              <button type="button" id="ind-izracunaj" className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500">Izračunaj</button>
              <button type="button" id="ind-kopiraj" className="rounded-lg bg-slate-700 px-4 py-2 hover:bg-slate-600">📋 Kopiraj tabelo</button>
              <button type="button" id="ind-primer" className="rounded-lg border border-slate-600 px-4 py-2 text-sm hover:bg-slate-800">Primer</button>
            </div>
          </div>
          <textarea id="ind-csv" hidden readOnly rows={6} className="mt-3 w-full rounded-lg border border-slate-600 bg-slate-950 p-3 font-mono text-xs" />
          <h2 className="mt-8 text-xl font-semibold">Rezultat</h2>
          <div id="ind-izhod" className="mt-3" />
          <p className="mt-3 text-xs text-slate-500">Podatki ostanejo samo v tej napravi in brskalniku.</p>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-slate-700 bg-slate-900 p-5 text-sm text-slate-300">
            <h2 className="text-lg font-semibold text-slate-100">Intervali po VIFT</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Razdalja za 15 s = VIFT (km/h) ÷ 3,6 × 15 × odstotek.</li>
              <li>T1–T2: 90 % VIFT · T3–T5: 95 % · tedni z manjšo obremenitvijo: 85 %.</li>
              <li>Stožce postavi za vsako skupino posebej (ali za vsakega igralca, če je prostor).</li>
              <li>Ponovni test v T8 (1.–5. 3.) – razdalje posodobi.</li>
            </ul>
          </article>
          <article className="rounded-xl border border-amber-700 bg-amber-950/30 p-5 text-sm text-slate-300">
            <h2 className="text-lg font-semibold text-amber-300">Ocena biološke zrelosti – omejitve</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                Enačba Mirwald in sod. (2002) za dečke: odmik = −9,236 + 0,0002708 · (dolžina nog × sedna višina) − 0,001663 · (starost × dolžina nog) +
                0,007216 · (starost × sedna višina) + 0,02292 · (masa / višina × 100).
              </li>
              <li>Enote: starost v letih (decimalno), višina, sedna višina in dolžina nog v cm, masa v kg.</li>
              <li>
                Negotovost: približno ±1 leto; pri zgodaj in pozno zrelih dečkih je napaka večja (enačba podceni ali preceni odmik). Rezultat je
                približna antropometrična ocena, ne diagnoza.
              </li>
              <li>Natančnejši kazalnik je hitrost rasti: mesečno merjenje višine; &gt; ~7 cm/leto = obdobje hitre rasti.</li>
              <li>
                Ocena PHV sama ne sproži samodejnega zmanjšanja ali povečanja obremenitve (8.3, pogl. 16). Odločitev temelji na longitudinalni rasti,
                koordinaciji, počutju, bolečinah in odzivu na vadbo; zdravstvene odločitve prepusti strokovnjakom.
              </li>
              <li>30-15 IFT (VIFT) spremlja intermitentno zmogljivost in individualizira hitrost intervalov; ni enak laboratorijskemu VO₂max.</li>
              <li>Podatki o zdravju in rasti so osebni – ne objavljaj jih v skupini.</li>
            </ul>
          </article>
        </section>
        <ZaganjalnikSkripte koda={skriptaIndividualizacije} />
      </main>
    </>
  );
}
