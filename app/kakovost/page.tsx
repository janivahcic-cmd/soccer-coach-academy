import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { skriptaShramba } from "../components/shramba";
import { skriptaKakovost } from "./skripta";
import { IME_STRANI, EKIPA } from "@/lib/sistem";
import { KROG_PREIZKUS, ROCNA, preveriVse } from "@/lib/kakovost";

export const metadata: Metadata = {
  title: `Center kakovosti – ${IME_STRANI}`,
  description: `Samodejna preverba vseh treningov in merila kakovosti z dokazi za ${EKIPA}`,
};

const datum = (d: string) => d.replace(/\s*\(.*\)$/, "");

export default function KakovostPage() {
  const rez = preveriVse();
  const ok = rez.reduce((a, r) => a + r.ok, 0), vsi = rez.reduce((a, r) => a + r.vsi, 0);
  const odstotek = Math.round((ok / vsi) * 100);
  const vsiTreningi = rez[0]?.vsi ?? 0;
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">Dokumenti in podatki · kakovost</p>
        <h1 className="mt-2 text-4xl font-bold">Center kakovosti</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Kakovost se dokaže, ne odkljuka. Kar lahko preveri aplikacija, preveri sama ob vsaki objavi na vseh {vsiTreningi} treningih. Kar zahteva igrišče in trenerjevo presojo, potrdiš z dokazom – brez dokaza kljukice ni.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
            <p className="text-3xl font-extrabold text-white">{odstotek} %</p>
            <p className="text-sm text-slate-400">samodejnih preverb izpolnjenih ({ok} / {vsi})</p>
          </div>
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
            <p id="kk-rocno-st" className="text-3xl font-extrabold text-white">–</p>
            <p className="text-sm text-slate-400">ročnih meril potrjenih z dokazom</p>
          </div>
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
            <p id="kk-krog-st" className="text-3xl font-extrabold text-white">–</p>
            <p className="text-sm text-slate-400">korakov preizkusa celotnega kroga</p>
          </div>
        </div>

        <section id="kk-samodejno" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold">1 · Samodejna preverba treningov</h2>
          <p className="mt-2 text-slate-400">Izračunano ob zadnji objavi. Klikni merilo, da vidiš treninge, kjer ne drži – to je seznam za dopolnitev.</p>
          <div className="mt-4 space-y-2">
            {rez.map((r) => {
              const pol = r.ok === r.vsi;
              return (
                <details key={r.id} className={`rounded-xl border p-3 ${pol ? "border-emerald-800 bg-emerald-950/10" : "border-amber-800 bg-amber-950/10"}`}>
                  <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-2">
                    <span><span className="mr-2 text-xs font-bold uppercase tracking-wide text-slate-400">{r.podrocje}</span>{r.merilo}</span>
                    <span className={`font-bold ${pol ? "text-emerald-300" : "text-amber-300"}`}>{pol ? "✓ " : ""}{r.ok} / {r.vsi}</span>
                  </summary>
                  {r.napake.length ? (
                    <ul className="mt-2 space-y-1 text-sm">
                      {r.napake.map((n) => (
                        <li key={n.id}>
                          <a href={`/treningi/${n.id}`} className="text-sky-300 underline">{datum(n.datum)}</a> <span className="text-slate-400">– {n.opis}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-emerald-200">Vsi treningi izpolnjujejo to merilo.</p>
                  )}
                </details>
              );
            })}
          </div>
        </section>

        <section id="kk-rocno" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold">2 · Merila, ki jih potrdi trener</h2>
          <p className="mt-2 text-slate-400">Odkljukaj merilo ali vpiši dokaz (datum, kje, kaj) – oboje se shrani v tvojo zasebno shrambo. Brez imen igralcev.</p>
          <p data-shramba-stanje="" className="mt-1 text-sm text-slate-400" />
          {ROCNA.map((p, pi) => (
            <div key={p.podrocje} className="mt-5">
              <h3 className="font-semibold text-emerald-300">{p.podrocje}</h3>
              <ul className="mt-2 space-y-2">
                {p.merila.map((m, mi) => (
                  <li key={m} data-merilo={`${pi}-${mi}`} className="rounded-lg border border-slate-800 bg-slate-900/40 p-3">
                    <label className="flex items-start gap-3 text-sm">
                      <input type="checkbox" className="mt-1" aria-label="potrjeno z dokazom" />
                      <span className="flex-1">
                        {m}
                        <input data-dokaz="" type="text" maxLength={200} placeholder="Dokaz: npr. 12. 1., trening T1-2, zapis v Diagnostiki" className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5" />
                        <span data-datum="" className="mt-1 block text-xs text-emerald-300" />
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section id="kk-krog" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold">3 · Preizkus celotnega kroga</h2>
          <p className="mt-2 text-slate-400">Enkrat na obdobje: en problem od tekme do ponovne ocene, po korakih v aplikaciji. Če kateri korak ne gre, ga zapiši v opombo.</p>
          <ol className="mt-4 space-y-2">
            {KROG_PREIZKUS.map((k, i) => (
              <li key={k.korak} className="rounded-lg border border-slate-800 px-3 py-2 text-sm">
                <label className="flex items-start gap-3">
                  <input type="checkbox" data-krog={String(i)} className="mt-1" />
                  <span className="flex-1">{i + 1}. {k.korak} <a href={k.href} className="text-sky-300 underline">{k.kje} →</a></span>
                </label>
              </li>
            ))}
          </ol>
          <label className="mt-4 block text-sm">Opomba preizkusa (datum, kaj je šlo narobe)
            <textarea id="kk-opomba" rows={3} maxLength={600} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 p-2" />
          </label>
        </section>
        <ZaganjalnikSkripte koda={skriptaShramba + skriptaKakovost} />
      </main>
    </>
  );
}
