import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { EKIPA, VERZIJA, korakiAnalize, IME_STRANI } from "@/lib/sistem";
import { principiPoKodi } from "@/lib/game-model";

export const metadata: Metadata = {
  title: `Match Analysis ${VERZIJA} – ${IME_STRANI}`,
  description: `Analiza nogometne tekme za ${EKIPA}`,
};

const skupine = [
  { naslov: "A. Štiri faze igre", od: 1, do: 4 },
  { naslov: "B. Diagnoza", od: 5, do: 7 },
  { naslov: "C. Od diagnoze do treninga", od: 8, do: 10 },
];

export default function AnalizaTekmePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm text-slate-400">
          <Link href="/sistem" className="text-blue-400 hover:underline">
            MASTER PROMPT {VERZIJA}
          </Link>{" "}
          / modul
        </p>
        <h1 className="mt-2 text-4xl font-bold">MATCH ANALYSIS {VERZIJA}</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Analiza nogometne tekme za {EKIPA}. Igro ocenjujemo glede na Game Model in
          igralno identiteto, ki ju določa glavni sistem.
        </p>

        {skupine.map((s) => (
          <section key={s.naslov} className="mt-10">
            <h2 className="text-2xl font-semibold">{s.naslov}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {korakiAnalize
                .filter((k) => k.st >= s.od && k.st <= s.do)
                .map((k) => (
                  <article
                    key={k.st}
                    className="rounded-xl border border-slate-700 bg-slate-900 p-5"
                  >
                    <h3 className="font-semibold">
                      <span className="mr-2 text-blue-400">{k.st}.</span>
                      {k.naslov}
                    </h3>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-400">
                      {k.kljucnaVprasanja.map((v) => (
                        <li key={v}>{v}</li>
                      ))}
                    </ul>
                    {k.principi && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {k.principi.map((koda) => (
                          <Link
                            key={koda}
                            href={`/game-model#${koda}`}
                            title={principiPoKodi[koda]?.naslov}
                            className="rounded-full border border-blue-700 px-2 py-0.5 text-xs text-blue-300 hover:bg-blue-900"
                          >
                            {koda}
                          </Link>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
            </div>
          </section>
        ))}

        <p className="mt-10 rounded-xl border border-slate-700 bg-slate-900 p-5 text-sm text-slate-300">
          ↻ Povratna zanka: rezultati koraka 10 se vrnejo v MASTER PROMPT {VERZIJA} –
          nadgradnja Game Modela, IDP igralcev in periodizacije.
        </p>
      </main>
    </>
  );
}
