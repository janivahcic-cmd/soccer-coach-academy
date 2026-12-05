import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import { IME_STRANI } from "@/lib/sistem";
import { STEBRI, lekcije } from "@/lib/uefa-pro";

export const metadata: Metadata = { title: `UEFA Pro – ${IME_STRANI}` };

export default function UefaProPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm uppercase tracking-widest text-blue-400">Priprava na UEFA Pro licenco</p>
        <h1 className="mt-2 text-4xl font-bold">UEFA Pro – lekcije in preverjanja</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Vsaka lekcija ima bistvo, ključne točke, vprašanje za preverjanje, odgovor na Pro ravni, napake, ki jih komisija čaka, in povezavo z
          delom pri U-15 (primeri za zagovor).
        </p>

        <nav className="mt-6 flex flex-wrap gap-2 text-sm">
          {lekcije.map((l) => (
            <a key={l.id} href={`#lekcija-${l.id}`} className="rounded-full border border-slate-700 px-3 py-1 text-slate-200 hover:border-blue-500">
              {l.id.replace("-", ".")} · {l.naslov}
            </a>
          ))}
        </nav>

        {STEBRI.map((s) => (
          <section key={s.id} className="mt-12">
            <h2 className="text-2xl font-semibold">{s.naslov}</h2>
            <p className="mt-1 text-sm text-slate-400">{s.opis}</p>
            {lekcije
              .filter((l) => l.steber === s.id)
              .map((l) => (
                <article key={l.id} id={`lekcija-${l.id}`} className="mt-6 rounded-xl border border-slate-700 bg-slate-900 p-6">
                  <h3 className="text-xl font-semibold">
                    Lekcija {l.id.replace("-", ".")}: {l.naslov}
                  </h3>
                  <p className="mt-2 rounded-lg border-l-4 border-blue-500 bg-slate-950 px-4 py-2 text-slate-100">
                    <strong>Bistvo:</strong> {l.bistvo}
                  </p>

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    {l.vsebina.map((v) => (
                      <div key={v.naslov}>
                        <h4 className="text-sm font-semibold text-blue-300">{v.naslov}</h4>
                        <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-200">
                          {v.tocke.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-lg border border-amber-700 bg-amber-950/30 p-4">
                    <h4 className="text-sm font-semibold text-amber-300">Kratko preverjanje</h4>
                    <p className="mt-1 text-sm text-amber-50">{l.preverjanje}</p>
                  </div>

                  <details className="mt-3 rounded-lg border border-green-800 bg-green-950/20 p-4">
                    <summary className="cursor-pointer text-sm font-semibold text-green-300">Odgovor na Pro ravni (najprej poskusi sam)</summary>
                    <blockquote className="mt-2 border-l-2 border-green-600 pl-3 text-sm italic text-slate-100">»{l.odgovor}«</blockquote>
                    {l.dopolnitve && (
                      <>
                        <h5 className="mt-3 text-xs font-semibold uppercase tracking-wide text-green-300">Dopolnitve za višjo oceno</h5>
                        <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-200">
                          {l.dopolnitve.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </details>

                  {l.nacrt && (
                    <details className="mt-3 rounded-lg border border-blue-800 bg-blue-950/20 p-4">
                      <summary className="cursor-pointer text-sm font-semibold text-blue-300">📅 {l.nacrt.naslov}</summary>
                      {l.nacrt.uvod && <p className="mt-2 text-sm text-slate-200">{l.nacrt.uvod}</p>}
                      <div className="mt-3 grid gap-3 md:grid-cols-2">
                        {l.nacrt.dnevi.map((d) => (
                          <div key={d.dan} className="rounded-lg border border-slate-800 p-3">
                            <h5 className="text-sm font-semibold text-slate-100">{d.dan}</h5>
                            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-300">
                              {d.vsebina.map((v) => (
                                <li key={v}>{v}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      {l.nacrt.spremljanje && (
                        <>
                          <h5 className="mt-3 text-xs font-semibold uppercase tracking-wide text-blue-300">Kaj trener spremlja</h5>
                          <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-200">
                            {l.nacrt.spremljanje.map((x) => (
                              <li key={x}>{x}</li>
                            ))}
                          </ul>
                        </>
                      )}
                    </details>
                  )}

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="text-sm font-semibold text-red-300">Napake, ki jih komisija čaka</h4>
                      <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-300">
                        {l.napake.map((n) => (
                          <li key={n}>{n}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-purple-300">Pri U-15 in na zagovoru</h4>
                      <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-300">
                        {l.u15.map((u) => (
                          <li key={u}>{u}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {l.opomba && <p className="mt-3 text-xs text-slate-500">{l.opomba}</p>}
                </article>
              ))}
          </section>
        ))}
      </main>
    </>
  );
}
