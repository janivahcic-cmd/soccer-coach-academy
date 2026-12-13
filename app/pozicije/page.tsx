import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Igrisce from "../components/Igrisce";
import { EKIPNA_NACELA, LESTVICA, POZICIJE } from "./data";

export const metadata: Metadata = {
  title: "Pozicije v sistemu 1-4-3-3 | Soccer Coach Academy",
  description:
    "Kaj mora igralec znati na posamezni poziciji, merila, selekcija, treningi in taktika v sistemu 1-4-3-3.",
};

export default function PozicijePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <p className="text-blue-400 font-semibold uppercase tracking-wide text-sm">
          Sistem 1-4-3-3
        </p>
        <h1 className="text-3xl md:text-5xl font-bold mt-2">
          Kaj trenerji in skavti iščejo na vsaki poziciji
        </h1>
        <p className="mt-4 text-slate-300 text-lg max-w-3xl leading-relaxed">
          Za vsako pozicijo: kaj mora igralec znati, merila za ocenjevanje,
          selekcija, treningi in priprava ter naloge v vseh fazah igre.
          Izberi številko na igrišču ali kartico pozicije.
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,340px)_1fr] items-start">
          <div className="max-w-[340px] mx-auto w-full md:sticky md:top-6">
            <Igrisce />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {POZICIJE.map((p) => (
              <Link
                key={p.slug}
                href={`/pozicije/${p.slug}`}
                className="block rounded-xl bg-slate-800/70 border border-slate-700 p-5 hover:border-blue-500 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="flex gap-1">
                    {p.stevilke.map((s) => (
                      <span
                        key={s}
                        className="grid place-items-center w-9 h-9 rounded-full bg-blue-600 font-bold"
                      >
                        {s}
                      </span>
                    ))}
                  </span>
                  <div>
                    <h2 className="font-bold text-lg leading-tight">{p.ime}</h2>
                    <p className="text-sm text-blue-300">{p.vzdevek}</p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1 text-sm text-slate-300 list-disc pl-5">
                  {p.kljucnaVprasanja.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </div>

        <section className="mt-14">
          <h2 className="text-2xl md:text-3xl font-bold">Ekipna načela po fazah igre</h2>
          <p className="mt-2 text-slate-300">
            Vsaka pozicija izvaja svoje naloge znotraj teh skupnih načel.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {EKIPNA_NACELA.map((f) => (
              <div key={f.faza} className="rounded-xl bg-slate-800/70 border border-slate-700 p-5">
                <h3 className="font-bold text-blue-300">{f.faza}</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-200 list-disc pl-5">
                  {f.nacela.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-5">
            <h2 className="text-2xl font-bold">Lestvica ocenjevanja (1–5)</h2>
            <p className="mt-2 text-sm text-slate-300">
              Merila pri vsaki poziciji ocenjujemo z opazovanjem na treningu in
              tekmi. Oceno daj na podlagi več tekem, ne ene same.
            </p>
            <ul className="mt-4 space-y-2">
              {LESTVICA.map((l) => (
                <li key={l.ocena} className="flex gap-3 text-sm">
                  <span className="grid place-items-center shrink-0 w-7 h-7 rounded bg-blue-600 font-bold">
                    {l.ocena}
                  </span>
                  <span className="text-slate-200">{l.opis}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-5">
            <h2 className="text-2xl font-bold">Načela selekcije (U-13 do U-17)</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-200 list-disc pl-5">
              <li>
                Ocenjuj štiri področja: <strong>tehnika, taktika, fizično, mentalno</strong>.
                Pri mladih imata tehnika in odločanje večjo težo kot trenutna moč.
              </li>
              <li>
                <strong>Biološka zrelost:</strong> igralci istega letnika se lahko
                razlikujejo za več let razvoja. Zgodaj razviti zmagujejo z
                močjo, pozno razviti pa so pogosto tehnično boljši.
              </li>
              <li>
                <strong>Relativni starostni učinek:</strong> igralci, rojeni na
                začetku leta, so pogosto preveč zastopani. Preveri, ali ne
                spregledaš mlajših v letniku.
              </li>
              <li>
                Ločuj, kaj je <strong>trenirljivo</strong> (tehnika, pozicioniranje)
                in kaj je <strong>težje trenirljivo</strong> (hitrost, osebnost).
              </li>
              <li>
                Igralca opazuj na več pozicijah – pri U-15 se profil še oblikuje.
              </li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
