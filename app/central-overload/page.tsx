import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import VajaKartica from "../components/VajaKartica";
import TakticniDiagram from "../components/TakticniDiagram";
import PdfGumb from "../components/PdfGumb";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { IME_STRANI } from "@/lib/sistem";
import { PDF_PRIROCNIK_CO, PDF_TRENINGI } from "@/lib/dokumenti";
import { treningi } from "@/lib/treningi";
import { terminTreninga } from "@/lib/program-urnik";
import {
  CO,
  MODEL,
  dKoridorji,
  dStrukture,
  PRINCIPI_CO,
  dTretji,
  POPRAVKI_31,
  SKLOPI_VAJ,
  vajeCO,
  PROGRAM_8,
  PROGRAM_8_OPOMBA,
  KOMBINACIJE,
  KOMBINACIJE_OPOMBA,
  KOREKCIJE,
  INDIVIDUALNO,
  KAZALNIKI_CO,
  KAZALNIKI_OPOMBA,
  KONTROLNI_LIST,
  OPOZORILO,
  STANDARD,
} from "@/lib/central-overload";

export const metadata: Metadata = { title: `Centralna premoč – ${IME_STRANI}` };

// Unikatni atributi (data-co-…), da se skripta ne prekriva s kontrolnimi seznami na drugih straneh.
const skriptaKontrola = `document.querySelectorAll("[data-co-kontrola]").forEach(function (s) {
  if (s.dataset.zagnano) return; s.dataset.zagnano = "1";
  var polja = s.querySelectorAll("input[type=checkbox]");
  var st = s.querySelector("[data-co-stevec]");
  function osvezi() { var n = 0; polja.forEach(function (p) { if (p.checked) n++; }); st.textContent = n + "/" + polja.length; }
  polja.forEach(function (p) { p.addEventListener("change", osvezi); });
  s.querySelector("[data-co-ponastavi]").addEventListener("click", function () { polja.forEach(function (p) { p.checked = false; }); osvezi(); });
  osvezi();
});`;

const KAZALO = [
  ["co-model", "I. Model igre"],
  ["co-principi", "II. 8 principov"],
  ["co-vaje", "III. 15 vaj"],
  ["co-program", "IV. 4 tedni · 8 treningov"],
  ["co-primer", "V. Primer treninga"],
  ["co-kombinacije", "VI. 10 kombinacij"],
  ["co-korekcije", "VII. Korekcije"],
  ["co-pozicije", "VIII. Po pozicijah"],
  ["co-merjenje", "IX. Merjenje"],
  ["co-standard", "X–XI. Opozorilo in standard"],
];

const Naslov = ({ id, st, children }: { id: string; st: string; children: React.ReactNode }) => (
  <h2 id={id} className="mt-14 flex items-baseline gap-3 border-b border-slate-700 pb-2 text-2xl font-bold">
    <span className="text-cyan-300">{st}</span>
    {children}
  </h2>
);

export default function CentralOverloadPage() {
  const primer = treningi.find((t) => t.id === "predloga-central-overload");
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">NK Ljubljana U-15 · {CO.naslov}</p>
        <h1 className="mt-2 text-4xl font-extrabold">Centralna premoč in tretji igralec</h1>
        <p className="mt-1 text-slate-400">{CO.podnaslov}</p>
        <div className="mt-5 rounded-2xl border-2 border-cyan-500/70 bg-cyan-950/30 p-5 text-center">
          <p className="text-xl font-extrabold tracking-wide">{CO.vizija}</p>
          <p className="mt-1 text-sm uppercase tracking-widest text-slate-400">{CO.vizijaEn}</p>
        </div>
        <p className="mt-4 text-slate-300">{CO.namen}</p>
        <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
          {CO.osnova.map(([k, v]) => (
            <div key={k} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2">
              <dt className="text-xs uppercase tracking-wide text-slate-400">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex flex-wrap gap-2">
          <PdfGumb href={PDF_PRIROCNIK_CO} oznaka="Priročnik PDF (model, 15 vaj, primer treninga)" />
        </div>
        <nav aria-label="Vsebina" className="mt-6 flex flex-wrap gap-2 text-sm print:hidden">
          {KAZALO.map(([id, n]) => (
            <a key={id} href={`#${id}`} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 hover:border-cyan-400">
              {n}
            </a>
          ))}
        </nav>

        <Naslov id="co-model" st="I.">Taktični model igre – Centralna premoč</Naslov>
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <div>
            <p className="font-semibold">Številčna premoč v osrednjem delu igrišča, da:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">
              {MODEL.cilji.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="mt-3 rounded-lg border-l-4 border-amber-400 bg-amber-950/30 px-3 py-2 text-sm text-amber-100">{MODEL.opomba}</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {MODEL.koridorji.map(([n, p, o]) => (
                <div key={n} className={`rounded-lg border px-2 py-3 ${n === "Sredina" ? "border-cyan-400 bg-cyan-950/40" : "border-slate-700 bg-slate-900"}`}>
                  <p className="text-xs font-bold uppercase tracking-widest">{n}</p>
                  <p className="text-2xl font-extrabold">{p}</p>
                  <p className="text-xs text-slate-400">{o}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-slate-300">{MODEL.sredina}</p>
          </div>
          <TakticniDiagram d={dKoridorji} id="co-koridorji" />
        </div>
        <h3 className="mt-8 text-lg font-bold">Centralna premoč v sistemu 1-4-3-3 – naloge po pozicijah</h3>
        <table className="mt-2 w-full text-left text-sm">
          <tbody>
            {MODEL.pozicije.map(([p, n]) => (
              <tr key={p} className="border-t border-slate-800">
                <th className="w-40 py-1.5 pr-4 font-semibold">{p}</th>
                <td className="py-1.5 text-slate-300">{n}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3 className="mt-8 text-lg font-bold">Tri možne strukture v napadu</h3>
        <div className="mt-3 grid gap-4 lg:grid-cols-3">
          {dStrukture.map((d, i) => (
            <div key={d.naslov} className="rounded-xl border border-slate-700 bg-slate-900 p-3">
              <p className="font-bold text-cyan-300">{MODEL.strukture[i][0]}</p>
              <p className="mb-2 text-sm text-slate-300">{MODEL.strukture[i][1]}</p>
              <TakticniDiagram d={d} id={`co-str${i}`} />
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-400">{MODEL.strukturaOpomba}</p>

        <Naslov id="co-principi" st="II.">Osem ključnih taktičnih principov</Naslov>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_22rem]">
          <ol className="grid gap-3 sm:grid-cols-2">
            {PRINCIPI_CO.map((p, i) => (
              <li key={p.naslov} className="rounded-xl border border-slate-700 bg-slate-900 p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  {i + 1}. načelo
                </p>
                <p className="text-lg font-bold">{p.naslov}</p>
                <ul className="mt-1 list-disc pl-5 text-sm text-slate-300">
                  {p.tocke.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {p.vprasanje && <p className="mt-2 text-sm italic text-amber-200">{p.vprasanje}</p>}
              </li>
            ))}
          </ol>
          <div>
            <TakticniDiagram d={dTretji} id="co-tretji" />
          </div>
        </div>

        <Naslov id="co-vaje" st="III.">Zbirka 15 taktičnih vaj</Naslov>
        <p className="mt-3 text-slate-300">Od tehnične izvedbe do igre proti aktivnemu nasprotniku. Čas pri vaji je trajanje bloka (vaje niso vezane na datum).</p>
        <details className="mt-4 rounded-xl border border-amber-700/60 bg-amber-950/20 p-4 text-sm">
          <summary className="cursor-pointer font-bold text-amber-200">Prilagoditve organizacije za 31 igralcev na 65 × 30 m ({POPRAVKI_31.length})</summary>
          <table className="mt-3 w-full text-left">
            <tbody>
              {POPRAVKI_31.map(([k, o]) => (
                <tr key={k} className="border-t border-slate-800 align-top">
                  <th className="w-56 py-1.5 pr-4 font-semibold">{k}</th>
                  <td className="py-1.5 text-slate-300">{o}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
        {SKLOPI_VAJ.map((s) => (
          <section key={s.kljuc} className="mt-10">
            <h3 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#5ce1d2]">
              {s.naslov}
              <span className="h-px flex-1 bg-slate-800" />
            </h3>
            {vajeCO
              .filter((v) => s.vaje.includes(v.st))
              .map((v) => (
                <VajaKartica key={v.st} v={v} predpona="co-v" />
              ))}
          </section>
        ))}

        <Naslov id="co-program" st="IV.">Štiritedenski program – 8 glavnih treningov</Naslov>
        <p className="mt-3 text-slate-300">{PROGRAM_8_OPOMBA}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {PROGRAM_8.map((t) => (
            <article key={t.teden} className="rounded-xl border border-slate-700 bg-slate-900 p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">{t.tema}</p>
              <h3 className="text-lg font-bold">{t.teden}</h3>
              {t.treningi.map((tr) => (
                <div key={tr.n} className="mt-3 border-t border-slate-800 pt-3">
                  <p className="font-semibold">
                    Trening {tr.n}: {tr.naslov}
                  </p>
                  {tr.id && terminTreninga(tr.id) && <p className="text-xs font-semibold text-amber-300">{terminTreninga(tr.id)}</p>}
                  <p className="text-sm text-slate-300">{tr.vsebine.join(" · ")}</p>
                  <p className="mt-1 text-xs text-slate-400">Vaje iz zbirke: {tr.vaje.join(", ")}</p>
                  {tr.id ? (
                    <span className="mt-2 flex flex-wrap gap-2">
                      <Link href={`/treningi/${tr.id}`} className="rounded-lg border border-cyan-700 px-2.5 py-1 text-sm font-semibold text-cyan-200 hover:border-cyan-400">
                        Odpri načrt →
                      </Link>
                      {PDF_TRENINGI[tr.id] && <PdfGumb href={PDF_TRENINGI[tr.id]} oznaka="PDF" />}
                    </span>
                  ) : (
                    <p className="mt-2 inline-block rounded-md border border-slate-600 px-2 py-0.5 text-xs font-bold tracking-wider text-slate-400">NAČRT ŠE NI PRIPRAVLJEN</p>
                  )}
                </div>
              ))}
            </article>
          ))}
        </div>

        <Naslov id="co-primer" st="V.">Celovit primer treninga – po urniku 70 min (izvorni program 90 min)</Naslov>
        {primer && (
          <div className="mt-4 rounded-2xl border border-cyan-800/60 bg-cyan-950/20 p-5">
            <p className="text-lg font-bold">{primer.tema}</p>
            <p className="mt-1 text-sm text-slate-300">
              <b>Glavni problem:</b> {primer.problem}
            </p>
            <ol className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
              {primer.vaje.map((v) => (
                <li key={v.st}>
                  <span className="font-mono text-cyan-300">
                    {v.zacetek}–{v.konec}
                  </span>{" "}
                  {v.naslov}
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={`/treningi/${primer.id}`} className="rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500">
                Odpri celoten načrt →
              </Link>
              {PDF_TRENINGI[primer.id] && <PdfGumb href={PDF_TRENINGI[primer.id]} oznaka="PDF treninga" />}
            </div>
          </div>
        )}

        <Naslov id="co-kombinacije" st="VI.">10 kombinacij za igro v napadu</Naslov>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {KOMBINACIJE.map(([en, sl, kdo], i) => (
            <div key={en} className="rounded-xl border border-slate-700 bg-slate-900 p-3">
              <p className="text-xs font-bold text-slate-400">{i + 1}</p>
              <p className="font-bold">{en}</p>
              <p className="text-sm text-slate-300">{sl}</p>
              <p className="mt-1 text-xs text-cyan-300">{kdo}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 rounded-lg border-l-4 border-amber-400 bg-amber-950/30 px-3 py-2 text-sm text-amber-100">{KOMBINACIJE_OPOMBA}</p>

        <Naslov id="co-korekcije" st="VII.">Trenerske korekcije – kaj zahtevam od igralcev</Naslov>
        <table className="mt-4 w-full text-left text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-wide text-slate-400">
              <th className="py-1.5 pr-4">Situacija</th>
              <th className="py-1.5">Korekcija</th>
            </tr>
          </thead>
          <tbody>
            {KOREKCIJE.map(([s, k]) => (
              <tr key={s} className="border-t border-slate-800">
                <td className="py-1.5 pr-4 text-slate-300">{s}</td>
                <td className="py-1.5 font-bold text-cyan-200">{k}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <Naslov id="co-pozicije" st="VIII.">Individualni razvoj po pozicijah</Naslov>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {INDIVIDUALNO.map(([p, t]) => (
            <div key={p} className="rounded-xl border border-slate-700 bg-slate-900 p-3">
              <p className="font-bold">{p}</p>
              <ul className="mt-1 list-disc pl-5 text-sm text-slate-300">
                {t.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Naslov id="co-merjenje" st="IX.">Merjenje napredka – performance analysis</Naslov>
        <p className="mt-3 text-slate-300">{KAZALNIKI_OPOMBA}</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wide text-slate-400">
                <th className="py-1.5">Kazalnik (po vsaki glavni igralni vaji)</th>
                <th className="py-1.5 text-right">Ocena</th>
              </tr>
            </thead>
            <tbody>
              {KAZALNIKI_CO.map((k) => (
                <tr key={k} className="border-t border-slate-800">
                  <td className="py-1.5">{k}</td>
                  <td className="py-1.5 text-right font-mono text-slate-400">1–5</td>
                </tr>
              ))}
            </tbody>
          </table>
          <section data-co-kontrola="" className="rounded-2xl border border-slate-700 bg-slate-900 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold">Tedenski kontrolni list – opazovanje igralcev</h3>
              <span className="flex items-center gap-3">
                <span data-co-stevec="" className="cip-datum text-base">
                  0/{KONTROLNI_LIST.length}
                </span>
                <button type="button" data-co-ponastavi="" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:border-blue-400 print:hidden">
                  Ponastavi
                </button>
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {KONTROLNI_LIST.map((k) => (
                <li key={k}>
                  <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-800 bg-slate-950/50 px-4 py-2.5 hover:border-slate-600">
                    <input type="checkbox" className="mt-1 h-4 w-4 accent-cyan-400" />
                    <span>{k}</span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <Naslov id="co-standard" st="X.">Najpomembnejše strokovno opozorilo</Naslov>
        <div className="mt-4 rounded-2xl border border-amber-600/70 bg-amber-950/20 p-5">
          <p className="text-lg font-bold text-amber-200">{OPOZORILO.naslov}</p>
          <ul className="mt-2 list-disc pl-5 text-slate-300">
            {OPOZORILO.razlogi.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-lg font-extrabold">
            {OPOZORILO.prioriteta.map((p, i) => (
              <span key={p} className="flex items-center gap-2">
                {i > 0 && <span className="text-amber-300">→</span>}
                {p}
              </span>
            ))}
          </p>
          <p className="mt-1 text-sm text-slate-400">Ne pa avtomatično: dva dotika za vsako ceno.</p>
          <p className="mt-3 text-slate-300">{OPOZORILO.sredina}</p>
        </div>
        <h2 className="mt-14 flex items-baseline gap-3 border-b border-slate-700 pb-2 text-2xl font-bold">
          <span className="text-cyan-300">XI.</span>Končni razvojni standard NK Ljubljana U-15
        </h2>
        <ol className="mt-4 grid gap-2 sm:grid-cols-2">
          {STANDARD.map((s, i) => (
            <li key={s} className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2">
              <span className="mr-2 font-bold text-cyan-300">{i + 1}.</span>
              {s}
            </li>
          ))}
        </ol>
        <div className="mt-8 rounded-2xl border-2 border-cyan-500/70 bg-cyan-950/30 p-6 text-center">
          <p className="text-xs uppercase tracking-widest text-slate-400">Moja vizija igre</p>
          <p className="mt-1 text-2xl font-extrabold">{CO.vizijaEn.toUpperCase()}</p>
          <p className="mt-1 text-lg">{CO.vizija}</p>
        </div>
        <ZaganjalnikSkripte koda={skriptaKontrola} />
      </main>
    </>
  );
}
