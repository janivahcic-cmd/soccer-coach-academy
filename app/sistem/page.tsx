import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import {
  CILJ_EKIPE,
  EKIPA,
  VERZIJA,
  kontekst,
  masterPodrocja,
  razvojniProces,
  temeljnoNacelo,
  IME_STRANI,
} from "@/lib/sistem";

export const metadata: Metadata = {
  title: `Sistem razvoja ${VERZIJA} – ${IME_STRANI}`,
  description: `MASTER PROMPT ${VERZIJA} in modul MATCH ANALYSIS ${VERZIJA} za ${EKIPA}`,
};

export default function SistemPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm uppercase tracking-widest text-blue-400">{EKIPA}</p>
        <h1 className="mt-2 text-4xl font-bold">Enoten razvojni sistem</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          MASTER PROMPT {VERZIJA} je glavni sistem. MATCH ANALYSIS {VERZIJA} je njegov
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
          <h2 className="text-2xl font-semibold">Temeljno načelo</h2>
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
          <h2 className="text-2xl font-semibold">MASTER PROMPT {VERZIJA} – 10 poglavij</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {masterPodrocja.map((p) => (
              <article
                key={p.id}
                className="rounded-xl border border-slate-700 bg-slate-900 p-5"
              >
                <h3 className="font-semibold">{p.naslov}</h3>
                <p className="mt-2 text-sm text-slate-400">{p.opis}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-xl border border-blue-800 bg-blue-950/40 p-6">
          <h2 className="text-2xl font-semibold">Modul: MATCH ANALYSIS {VERZIJA}</h2>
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
