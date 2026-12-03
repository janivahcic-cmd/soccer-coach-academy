import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { EKIPA, VERZIJA, masterPodrocja, razvojniCikel } from "@/lib/sistem";

export const metadata: Metadata = {
  title: `Sistem razvoja ${VERZIJA} – Soccer Coach Academy`,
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

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Razvojni cikel</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {razvojniCikel.map((faza, i) => (
              <li
                key={faza.id}
                className="relative rounded-xl border border-slate-700 bg-slate-900 p-5"
              >
                <span className="text-xs text-slate-400">Korak {i + 1}</span>
                <h3 className="mt-1 font-bold text-blue-300">{faza.naslov}</h3>
                <p className="mt-1 text-sm font-medium">{faza.vloga}</p>
                <p className="mt-3 text-sm text-slate-400">{faza.izhod}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-slate-400">
            ↻ Ugotovitve evalvacije se vrnejo v MASTER PROMPT {VERZIJA} kot nadgradnja
            Game Modela, IDP in načrta.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">MASTER PROMPT {VERZIJA} – področja</h2>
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
