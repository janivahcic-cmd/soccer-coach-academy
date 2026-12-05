import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import VajaKartica from "../components/VajaKartica";
import { IME_STRANI } from "@/lib/sistem";
import { moduli } from "@/lib/moduli";
import { principiPoKodi } from "@/lib/game-model";
import { PODROCJA } from "@/lib/razvoj";

export const metadata: Metadata = { title: `Razvojni moduli – ${IME_STRANI}` };

const naslovPodrocja = (k: string) => PODROCJA.find((p) => p.koda === k)?.naslov ?? k;

export default function ModuliPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm text-slate-400">Razvojni cikel: DESIGN · samostojne teme za položaje</p>
        <h1 className="mt-2 text-4xl font-bold">Razvojni moduli</h1>
        <p className="mt-2 text-slate-300">
          Modul je zaokrožena tema za razvoj določenih položajev: principi, napake, progresija vaj in opazovanje. Ni vezan na datum – v trening ga vključimo, ko ga potrebujemo.
        </p>

        {moduli.map((m) => (
          <article key={m.id} id={m.id} className="mt-10">
            <section className="junak rounded-2xl border border-slate-700 bg-slate-900 p-8">
              <span className="cip-oznaka">Modul · vezisti 6 / 8 / 10</span>
              <h2 className="mt-3 text-3xl font-extrabold">{m.naslov}</h2>
              <p className="mt-1 text-sm text-slate-400">{m.izvirnik}</p>
              <p className="mt-4 text-lg text-slate-100">🎯 {m.cilj}</p>
              <p className="mt-3 max-w-3xl text-slate-300">{m.bistvo}</p>
              <div className="mt-6 grid gap-3 md:grid-cols-3">
                {m.faze.map((f, i) => (
                  <div key={f.kdaj} className="ploscica rounded-xl border border-slate-700 bg-slate-950/60 p-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">{i + 1}. {f.kdaj}</p>
                    <p className="mt-2 text-sm text-slate-200">{f.kaj}</p>
                  </div>
                ))}
              </div>
            </section>

            <h3 className="mt-10 text-2xl font-bold">Štirje ključni principi</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {m.principi.map((p, i) => (
                <div key={p.kljuc} className="princip rounded-xl border border-slate-700 bg-slate-900 p-5">
                  <p className="text-xs font-bold tracking-widest text-slate-400">{i + 1} · {p.kljuc}</p>
                  <p className="mt-1 text-lg font-bold">{p.naslov}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                    {p.tocke.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-amber-700 bg-amber-950/30 p-5 text-amber-100">
              <strong>Strokovna opomba:</strong> {m.opomba}
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <section>
                <h3 className="text-2xl font-bold">Naloge po položajih (1-4-3-3)</h3>
                <table className="mt-4 w-full text-left text-sm">
                  <thead><tr><th className="py-2">Položaj</th><th className="py-2">Glavna naloga</th></tr></thead>
                  <tbody>
                    {m.pozicije.map((p) => (
                      <tr key={p.poz} className="border-t border-slate-800 align-top">
                        <td className="py-2 pr-4 font-bold text-blue-300">{p.poz}</td>
                        <td className="py-2 text-slate-200">{p.naloga}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
              <section>
                <h3 className="text-2xl font-bold">Pet napak, ki jih odpravljamo</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {m.napake.map((n) => (
                    <li key={n.napaka} className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
                      <span className="mr-2 rounded bg-slate-800 px-1.5 py-0.5 text-xs text-slate-300">{n.kriterij}</span>
                      <span className="text-red-300">✗ {n.napaka}</span>
                      <br />→ {n.popravek}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="mt-10 grid gap-6 rounded-2xl border border-slate-700 bg-slate-900 p-6 md:grid-cols-3">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Principi Game Modela</h3>
                <ul className="mt-2 space-y-1 text-sm">
                  {m.principiGM.map((k) => (
                    <li key={k}><Link href={`/game-model#${k}`} className="text-blue-300 hover:underline">{k} – {principiPoKodi[k]?.naslov}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Razvojna področja (IDP)</h3>
                <ul className="mt-2 space-y-2 text-sm text-slate-200">
                  {m.podrocja.map((p) => (
                    <li key={p.naslov}>
                      <strong>{p.naslov}</strong> <span className="text-slate-500">({p.izvirnik})</span> – {p.opis}
                      <span className="block text-xs text-slate-400">Področje v sistemu: {p.kode.map(naslovPodrocja).join(" + ")}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/razvoj#rz-zapisi" className="mt-2 inline-block text-sm text-blue-400 hover:underline">Razvojni zapisi (IDP) →</Link>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Kazalniki na tekmi</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                  {m.kazalniki.map((k) => <li key={k}>{k}</li>)}
                </ul>
              </div>
            </section>

            <h3 className="mt-12 text-2xl font-bold">Progresija vaj (75 min)</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
              {m.organizacija.map((o) => <li key={o}>{o}</li>)}
            </ul>
            {m.vaje.map((v) => <VajaKartica key={v.st} v={v} predpona={`m-${m.id}-`} />)}

            <section className="mt-12 break-inside-avoid rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <h3 className="text-2xl font-bold">Opazovalni list trenerja</h3>
              <p className="mt-1 text-sm text-slate-400">
                Med vajama 4 in 5 opazuj 4 veziste; za vsak sprejem med linijami zapiši ✓ ali ✗. Imena vpiši ročno na natisnjen list (Ctrl + P), v sistemu jih ne hranimo javno – razvojni zapis vneseš v Razvoj igralcev.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead>
                    <tr>
                      <th className="py-2">Položaj / igralec</th>
                      {m.opazovanje.map((o) => <th key={o.kriterij} className="py-2" title={o.vprasanje}>{o.kriterij}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {["6", "8", "8", "10 / višji 8"].map((p, i) => (
                      <tr key={i} className="border-t border-slate-800">
                        <td className="py-4 pr-4 font-bold text-blue-300">{p} <span className="font-normal text-slate-600">________</span></td>
                        {m.opazovanje.map((o) => <td key={o.kriterij} className="py-4 text-slate-600">✓ ___ ✗ ___</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <dl className="mt-4 grid gap-2 text-sm md:grid-cols-3">
                {m.opazovanje.map((o) => (
                  <div key={o.kriterij}>
                    <dt className="font-semibold">{o.kriterij} <span className="text-xs text-slate-500">({o.koda})</span></dt>
                    <dd className="text-slate-300">{o.vprasanje}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </article>
        ))}
      </main>
    </>
  );
}
