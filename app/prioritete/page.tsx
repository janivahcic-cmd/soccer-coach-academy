import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { PRIORITETE_SISTEM, PRIORITETE_VIR, prioritete, usmeritveZaMikrocikel } from "@/lib/prioritete";
import { principiPoKodi } from "@/lib/game-model";
import { treningi } from "@/lib/treningi";
import { AKTUALNI, BLOKI, CONE, FAZE, NASPROTNI, pokritost, premaloPokriti } from "@/lib/matrika";

export const metadata: Metadata = {
  title: `Razvojne prioritete – ${IME_STRANI}`,
};

export default function PrioritetePage() {
  const zdaj = pokritost(AKTUALNI);
  const sezona = pokritost();
  const po = (id: string) => zdaj.find((p) => p.blok.id === id)!;
  const sez = (id: string) => sezona.find((p) => p.blok.id === id)!;
  const barva = (n: number) => (n === 0 ? "border-red-700 bg-red-950/50" : n <= 5 ? "border-amber-700 bg-amber-950/40" : "border-emerald-800 bg-emerald-950/40");
  const manjka = premaloPokriti(zdaj);
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm text-slate-400">Razvojni cikel: PRIORITIZE</p>
        <h1 className="mt-2 text-4xl font-bold">Razvojne prioritete</h1>
        <p className="mt-2 text-lg text-slate-300">Sistem {PRIORITETE_SISTEM}. {PRIORITETE_VIR}</p>


        <section id="matrika" className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">Matrika 12 blokov – pokritost</h2>
          <p className="mt-1 text-sm text-slate-300">
            4 faze igre × 3 cone. Število vaj se samodejno prešteje iz kod Game Modela v treningih. Velika številka: aktualni
            treningi (december, program, predloge – {AKTUALNI.length}); spodaj celotna sezona ({treningi.length}). Štetje je
            približno: PO2, PN1 in PN2 sodijo v več blokov, vaja nima podatka o coni.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] border-separate border-spacing-1 text-sm">
              <thead>
                <tr>
                  <th className="w-32" />
                  {CONE.map((c) => (
                    <th key={c.id} className="text-left text-xs font-semibold uppercase tracking-wide text-slate-400">{c.naslov}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FAZE.map((f) => (
                  <tr key={f.id}>
                    <th className="pr-2 text-left align-top text-xs font-semibold text-slate-300">{f.naslov}</th>
                    {CONE.map((c) => {
                      const b = BLOKI.find((x) => x.faza === f.id && x.cona === c.id)!;
                      const p = po(b.id);
                      return (
                        <td key={c.id} id={`blok-${b.id}`} className={`rounded-lg border p-2 align-top ${barva(p.vaj)}`}>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-bold">{b.id}</span>
                            <span className="text-2xl font-bold">{p.vaj}</span>
                          </div>
                          <div className="text-xs text-slate-200">{b.naslov}</div>
                          <div className="mt-1 text-xs text-slate-400">
                            {b.kode.join(", ")} · {p.minut} min · sezona {sez(b.id).vaj} · protiblok {NASPROTNI[b.id]}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-400">🟥 0 vaj · 🟧 1–5 vaj · 🟩 več kot 5 vaj (aktualni treningi).</p>
          <div className="mt-4 rounded-lg border border-blue-800 bg-blue-950/40 p-3 text-sm text-slate-300">
            <strong>Najmanj pokriti bloki:</strong> {manjka.map((m) => `${m.blok.id} (${m.vaj})`).join(", ")}. Prvi protiblok k
            gradnji (A1) je visok pritisk D3:{" "}
            <Link href="/treningi/predloga-visok-pritisk" className="text-blue-300 hover:underline">predloga Visok pritisk →</Link>{" "}
            Pravila načrtovanja: <Link href="/sistem#nacrtovanje-blokov" className="text-blue-300 hover:underline">Priloga C →</Link>
          </div>
        </section>

        {[...prioritete].sort((a, b) => Number(!a.oznaka) - Number(!b.oznaka)).map((p) => {
          const t = treningi.filter((x) => x.prioriteta === p.rang);
          return (
            <section key={p.rang} className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <h2 className="text-2xl font-bold">
                <span className="mr-2 text-blue-400">{p.oznaka ? `${p.oznaka} ·` : `${p.rang}.`}</span>
                {p.naslov}
              </h2>
              <p className="mt-1 text-slate-300">🎯 {p.cilj}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.vsebine.map((v) => (
                  <span key={v} className="rounded-full bg-slate-800 px-3 py-1 text-sm">{v}</span>
                ))}
              </div>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Principi Game Modela</h3>
                  <ul className="mt-1 space-y-1 text-sm">
                    {p.principi.map((c) => (
                      <li key={c}>
                        <Link href={`/game-model#${c}`} className="text-blue-300 hover:underline">
                          {c} – {principiPoKodi[c]?.naslov}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Kazalniki (merimo na tekmi)</h3>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-300">
                    {p.kazalniki.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                  <Link href="/tekme" className="mt-2 inline-block text-sm text-blue-400 hover:underline">
                    Obrazec za tekmo →
                  </Link>
                </div>
              </div>
              {p.opomba && <p className="mt-4 text-sm text-slate-400">ℹ️ {p.opomba}</p>}
              {p.modul && (
                <Link href={`/moduli#${p.modul}`} className="mt-3 inline-block rounded-lg border border-blue-700 px-3 py-1 text-sm text-blue-300 hover:border-blue-400">
                  Razvojni modul s celotnim treningom →
                </Link>
              )}
              {t.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Treningi s to prioriteto ({t.length})</h3>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {t.map((x) => (
                      <Link
                        key={x.id}
                        href={`/treningi/${x.id}`}
                        className="rounded-lg border border-slate-700 px-2 py-1 text-xs hover:border-blue-500"
                      >
                        {/^\d{4}-/.test(x.id) ? x.id.split("-").reverse().join(". ") : x.datum.replace(/^Predloga – /, "Predloga: ")}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </section>
          );
        })}

        <section className="mt-10 rounded-xl border border-blue-800 bg-blue-950/40 p-5">
          <h2 className="text-xl font-semibold">Usmeritve za načrtovanje</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {usmeritveZaMikrocikel.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
