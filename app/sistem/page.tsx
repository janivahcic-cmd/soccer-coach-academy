import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import {
  CILJ_EKIPE,
  EKIPA,
  VERZIJA,
  VERZIJA_ANALIZE,
  kontekst,
  modelABC,
  nacinSodelovanja,
  osrednjeVodilo,
  razvojnePrioritete,
  strukturaVaje,
  masterPodrocja,
  razvojniProces,
  temeljnoNacelo,
  IME_STRANI,
  tedenskiCikel,
  posebnaPravilaTedna,
  pravilaABC,
} from "@/lib/sistem";

export const metadata: Metadata = {
  title: `Sistem razvoja ${VERZIJA} – ${IME_STRANI}`,
  description: `MASTER PROMPT ${VERZIJA} in modul MATCH ANALYSIS ${VERZIJA_ANALIZE} za ${EKIPA}`,
};

export default function SistemPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm uppercase tracking-widest text-blue-400">{EKIPA}</p>
        <h1 className="mt-2 text-4xl font-bold">Enoten razvojni sistem</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          MASTER PROMPT {VERZIJA} (Elite Football Coaching &amp; Player Development System) je glavni sistem. MATCH ANALYSIS {VERZIJA_ANALIZE} je njegov
          specializirani analitični modul. Ni dveh ločenih sistemov, ampak en povezan
          razvojni proces.
        </p>

        <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {kontekst.map((k) => (
            <div key={k.oznaka} className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3">
              <dt className="text-xs uppercase tracking-wide text-slate-400">{k.oznaka}</dt>
              <dd className="mt-1 font-medium">{k.vrednost}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 rounded-xl border border-blue-800 bg-blue-950/40 p-5 text-lg font-medium">
          🎯 {CILJ_EKIPE}
        </p>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Osrednje vodilo</h2>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold">
            {osrednjeVodilo.map((k, i) => (
              <span key={k} className="flex items-center gap-2">
                <span className="rounded-full bg-blue-900/60 px-3 py-1 text-blue-100">{k}</span>
                {i < osrednjeVodilo.length - 1 && <span className="text-blue-400">→</span>}
              </span>
            ))}
          </p>
          <p className="mt-3 max-w-3xl text-sm text-slate-300">
            Vsak trening mora izboljševati sposobnost igralca, da v realni nogometni situaciji pravilno zazna
            informacije, sprejme racionalno odločitev in jo kakovostno izvede.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Temeljno načelo dela</h2>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            {temeljnoNacelo.map((k, i) => (
              <span key={k} className="flex items-center gap-2">
                <span className="rounded-full border border-slate-600 px-3 py-1">{k}</span>
                {i < temeljnoNacelo.length - 1 && <span className="text-blue-400">→</span>}
              </span>
            ))}
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Razvojni cikel</h2>
          <p className="mt-2 text-slate-400">
            Od razumevanja igre do izboljšanja igralca in ekipe.
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {razvojniProces.map((faza, i) => (
              <li
                key={faza.id}
                className="rounded-xl border border-slate-700 bg-slate-900 p-4"
              >
                <span className="text-xs text-slate-400">{i + 1}</span>
                <h3 className="font-bold tracking-wide text-blue-300">{faza.naslov}</h3>
                <p className="mt-2 text-sm">{faza.opis}</p>
                <p className="mt-3 text-xs text-slate-400">{faza.modul}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-slate-400">
            MASTER PROMPT {VERZIJA} ni predloga za mehansko kopiranje, ampak strokovni sistem
            odločanja. ↻ ADAPT zapre krog: ugotovitve se vrnejo v MASTER PROMPT {VERZIJA} in začne se
            novo opazovanje.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">MASTER PROMPT {VERZIJA} – {masterPodrocja.length} poglavij</h2>
          <p className="mt-2 text-sm text-slate-400">Poglavja 1–13 iz 7.0 (dopolnjena), poglavja 14–20 so nova v 7.1.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {masterPodrocja.map((p) => (
              <article
                key={p.id}
                className={`rounded-xl border bg-slate-900 p-5 ${p.novo ? "border-amber-500/60" : "border-slate-700"}`}
              >
                <h3 className="font-semibold">
                  {p.naslov}
                  {p.novo && <span className="ml-2 rounded bg-amber-500/20 px-1.5 py-0.5 text-xs text-amber-300">novo v 7.1</span>}
                </h3>
                <p className="mt-2 text-sm text-slate-400">{p.opis}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">14 ključnih razvojnih prioritet</h2>
          <p className="mt-2 text-sm text-slate-400">
            Okvir za vsak trening, analizo in razvojni načrt – ne seznam za hkratno delo. V mezociklu so aktivne največ
            1–3 prioritete (vrstni red na strani{" "}
            <Link href="/prioritete" className="text-blue-400 hover:underline">Prioritete</Link>); vsak trening ima eno glavno.
          </p>
          <ol className="mt-4 grid list-decimal gap-x-8 gap-y-1 pl-6 text-sm sm:grid-cols-2">
            {razvojnePrioritete.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Razvojni model A / B / C</h2>
          <p className="mt-2 text-sm text-slate-400">
            Ista nogometna identiteta, različne razvojne poti. Ne uporabljamo enakega treninga za vse tri skupine
            brez prilagoditev – pri skupnem treningu ima vsaka vaja prilagoditve A/B/C.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {modelABC.map((m) => (
              <article key={m.koda} className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                <h3 className="font-semibold">
                  <span className="mr-2 rounded bg-blue-600 px-2 py-0.5 text-sm">{m.koda}</span>
                  {m.naslov}
                </h3>
                <ul className="mt-3 list-disc space-y-0.5 pl-5 text-sm text-slate-300">
                  {m.poudarki.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <h3 className="mt-6 font-semibold">Skupni trening, prehodi in biološka zrelost (7.1)</h3>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-sm text-slate-300">
            {pravilaABC.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Tedenski cikel glede na tekmo (7.1)</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="py-2 pr-4">Dan</th>
                  <th className="py-2 pr-4">Vrsta</th>
                  <th className="py-2 pr-4">Vsebina</th>
                  <th className="py-2">RPE (okvirno)</th>
                </tr>
              </thead>
              <tbody>
                {tedenskiCikel.map((d) => (
                  <tr key={d.dan} className="border-t border-slate-800">
                    <td className="py-2 pr-4 font-semibold text-blue-300">{d.dan}</td>
                    <td className="py-2 pr-4">{d.naziv}</td>
                    <td className="py-2 pr-4 text-slate-300">{d.opis}</td>
                    <td className="py-2 whitespace-nowrap">{d.rpe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-slate-400">
            {posebnaPravilaTedna.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Obvezna struktura vaje (13)</h2>
            <ol className="mt-4 list-decimal space-y-0.5 pl-6 text-sm">
              {strukturaVaje.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Način sodelovanja</h2>
            <ol className="mt-4 space-y-2 text-sm">
              {nacinSodelovanja.map((k, i) => (
                <li key={k.korak} className="flex gap-3">
                  <span className="w-28 shrink-0 font-semibold text-blue-300">
                    {i + 1}. {k.korak}
                  </span>
                  <span className="text-slate-300">{k.vprasanje}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-slate-400">Pri strokovnih vprašanjih. Operativne prošnje se izvedejo neposredno. Če manjka pomemben podatek: označena predpostavka in eno jasno, ciljno vprašanje.</p>
          </div>
        </section>

        <section className="mt-12 rounded-xl border border-blue-800 bg-blue-950/40 p-6">
          <h2 className="text-2xl font-semibold">Modul: MATCH ANALYSIS {VERZIJA_ANALIZE}</h2>
          <p className="mt-2 text-slate-300">
            Analiza in diagnoza igre v 10 korakih – od štirih faz igre do treninga in
            evalvacije prenosa na tekmo.
          </p>
          <Link
            href="/analiza-tekme"
            className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2 font-medium hover:bg-blue-500"
          >
            Odpri modul →
          </Link>
        </section>
      </main>
    </>
  );
}
