import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { POZICIJE } from "../pozicije/data";
import { MIKROCIKEL, OBDOBJA, OCENJEVALNE_TOCKE } from "./data";

export const metadata: Metadata = {
  title: "Sezonski plan 1-4-3-3 | Soccer Coach Academy",
  description: "Sezonski plan po obdobjih s poudarki treninga po pozicijah v sistemu 1-4-3-3.",
};

function Seznam({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5 text-sm text-slate-200 list-disc pl-5">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export default function SezonaPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <p className="text-blue-400 font-semibold uppercase tracking-wide text-sm">Sistem 1-4-3-3</p>
        <h1 className="text-3xl md:text-5xl font-bold mt-2">Sezonski plan po pozicijah</h1>
        <p className="mt-4 text-slate-300 text-lg max-w-3xl leading-relaxed">
          Celotna sezona po obdobjih: cilji, taktične teme, fizična priprava in
          poudarki za vsako pozicijo. Trajanja so okvirna in jih prilagodiš
          koledarju tekmovanja.
        </p>

        {/* Časovnica */}
        <nav className="mt-8 flex gap-2 overflow-x-auto pb-2 text-sm">
          {OBDOBJA.map((o, i) => (
            <a key={o.id} href={`#${o.id}`} className="shrink-0 rounded-full border border-slate-600 px-4 py-2 hover:border-blue-500">
              {i + 1}. {o.ime}
            </a>
          ))}
        </nav>

        <section className="mt-6 rounded-xl border border-blue-500/40 bg-blue-950/40 p-5">
          <h2 className="font-bold text-lg">Ocenjevanje igralcev skozi sezono</h2>
          <p className="mt-1 text-sm text-slate-300">
            Vsak igralec se oceni trikrat po merilih svoje pozicije, da vidiš napredek:
          </p>
          <ol className="mt-3 grid gap-2 sm:grid-cols-3 text-sm">
            {OCENJEVALNE_TOCKE.map((t, i) => (
              <li key={t.id} className="rounded-lg bg-slate-800/70 p-3">
                <span className="font-bold">{i + 1}. {t.ime}</span>
                <span className="block text-slate-400">{t.cas}</span>
              </li>
            ))}
          </ol>
          <Link href="/ocenjevanje" className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-semibold hover:bg-blue-500">
            Odpri ocenjevanje igralcev →
          </Link>
        </section>

        {OBDOBJA.map((o, i) => {
          const tocka = OCENJEVALNE_TOCKE.find((t) => t.id === o.ocenjevanje);
          return (
            <section key={o.id} id={o.id} className="mt-12 scroll-mt-4">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h2 className="text-2xl md:text-3xl font-bold">{i + 1}. {o.ime}</h2>
                <span className="text-blue-300">{o.cas} · {o.trajanje}</span>
              </div>
              {tocka && (
                <p className="mt-2 inline-block rounded-full bg-yellow-400 text-slate-900 text-xs font-bold px-3 py-1">
                  Ocenjevanje: {tocka.ime}
                </p>
              )}
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-5">
                  <h3 className="font-bold text-blue-300 mb-2">Cilji</h3>
                  <Seznam items={o.cilji} />
                </div>
                <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-5">
                  <h3 className="font-bold text-blue-300 mb-2">Taktika 1-4-3-3</h3>
                  <Seznam items={o.taktika} />
                </div>
                <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-5">
                  <h3 className="font-bold text-blue-300 mb-2">Fizična priprava</h3>
                  <Seznam items={o.fizicno} />
                </div>
              </div>
              <div className="mt-4 rounded-xl bg-slate-800/70 border border-slate-700 overflow-hidden">
                <h3 className="font-bold text-blue-300 px-5 pt-4 pb-2">Poudarki po pozicijah</h3>
                <dl className="divide-y divide-slate-700">
                  {POZICIJE.map((p) => (
                    <div key={p.slug} className="grid gap-1 px-5 py-3 md:grid-cols-[230px_1fr] text-sm">
                      <dt>
                        <Link href={`/pozicije/${p.slug}`} className="font-semibold hover:text-blue-400">
                          {p.stevilke.join("/")} · {p.ime}
                        </Link>
                      </dt>
                      <dd className="text-slate-300">{o.poPozicijah[p.slug]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          );
        })}

        <section className="mt-14">
          <h2 className="text-2xl md:text-3xl font-bold">Tedenski mikrocikel (tekma v soboto)</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MIKROCIKEL.map((d) => (
              <div key={d.dan} className="rounded-xl bg-slate-800/70 border border-slate-700 p-4">
                <p className="font-bold">{d.dan}</p>
                <p className="mt-1 text-sm text-slate-300">{d.vsebina}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
