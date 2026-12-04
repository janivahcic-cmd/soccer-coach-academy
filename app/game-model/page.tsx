import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { EKIPA, IME_STRANI } from "@/lib/sistem";
import {
  GAME_MODEL_VERZIJA,
  fazeIgre,
  identiteta,
  odprtaVprasanja,
  prilagoditveU15,
  sekundarniSistem,
  vloge,
} from "@/lib/game-model";

export const metadata: Metadata = {
  title: `Game Model – ${IME_STRANI}`,
  description: `Model igre ${EKIPA}`,
};

export default function GameModelPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm text-slate-400">
          <Link href="/sistem" className="text-blue-400 hover:underline">
            MASTER PROMPT 7.0
          </Link>{" "}
          / poglavje 2
        </p>
        <h1 className="mt-2 text-4xl font-bold">Game Model – {EKIPA}</h1>
        <p className="mt-2 inline-block rounded-full border border-amber-600 px-3 py-0.5 text-sm text-amber-400">
          Verzija {GAME_MODEL_VERZIJA}
        </p>

        <section className="mt-8 rounded-xl border border-blue-800 bg-blue-950/40 p-6">
          <h2 className="text-xl font-semibold">Igralna identiteta</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-300">
            {identiteta.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </section>

        <nav className="mt-8 flex flex-wrap gap-3 text-sm">
          {fazeIgre.map((f) => (
            <a
              key={f.id}
              href={`#${f.id}`}
              className="rounded-lg border border-slate-700 px-3 py-1 hover:border-blue-500"
            >
              {f.naslov}
            </a>
          ))}
          <a href="#vloge" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-blue-500">
            Vloge
          </a>
        </nav>

        {fazeIgre.map((f) => (
          <section key={f.id} id={f.id} className="mt-14 scroll-mt-6">
            <h2 className="text-3xl font-bold">{f.naslov}</h2>
            <p className="mt-2 text-slate-300">
              <strong>Cilj:</strong> {f.cilj}
            </p>
            {f.struktura && (
              <p className="mt-1 text-sm text-slate-400">
                <strong>Struktura:</strong> {f.struktura}
              </p>
            )}

            {f.podfaze.map((p) => (
              <div key={p.naslov} className="mt-8">
                <h3 className="text-lg font-semibold text-blue-300">{p.naslov}</h3>
                <div className="mt-3 grid gap-4 md:grid-cols-2">
                  {p.principi.map((pr) => (
                    <article
                      key={pr.koda}
                      id={pr.koda}
                      className="scroll-mt-6 rounded-xl border border-slate-700 bg-slate-900 p-5 target:border-blue-500"
                    >
                      <h4 className="font-semibold">
                        <span className="mr-2 rounded bg-blue-900 px-2 py-0.5 text-sm text-blue-200">
                          {pr.koda}
                        </span>
                        {pr.naslov}
                      </h4>
                      <p className="mt-2 text-sm text-slate-300">{pr.opis}</p>
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-400">
                        {pr.vedenja.map((v) => (
                          <li key={v}>{v}</li>
                        ))}
                      </ul>
                      <p className="mt-3 border-t border-slate-800 pt-3 text-xs text-slate-400">
                        📊 {pr.kazalnik}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}

        <section id="vloge" className="mt-14 scroll-mt-6">
          <h2 className="text-3xl font-bold">Vloge v 1-4-3-3</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-2 pr-4">Pozicija</th>
                  <th className="py-2 pr-4">V posesti</th>
                  <th className="py-2">Brez posesti</th>
                </tr>
              </thead>
              <tbody>
                {vloge.map((v) => (
                  <tr key={v.pozicija} className="border-t border-slate-800 align-top">
                    <td className="py-2 pr-4 font-medium">{v.pozicija}</td>
                    <td className="py-2 pr-4 text-slate-300">{v.vPosesti}</td>
                    <td className="py-2 text-slate-300">{v.brezPosesti}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-14 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="text-xl font-semibold">Sekundarni sistem: {sekundarniSistem.sistem}</h2>
            <h3 className="mt-3 text-sm font-semibold text-slate-400">Kdaj</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-300">
              {sekundarniSistem.kdaj.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
            <h3 className="mt-3 text-sm font-semibold text-slate-400">Kaj se spremeni</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-300">
              {sekundarniSistem.spremembe.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="text-xl font-semibold">Prilagoditve za U-15</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
              {prilagoditveU15.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="mt-6 rounded-xl border border-amber-700 bg-amber-950/30 p-5">
          <h2 className="text-xl font-semibold text-amber-300">Odprta vprašanja za trenerja</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {odprtaVprasanja.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
