import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { PRIORITETE_SISTEM, PRIORITETE_VIR, prioritete, usmeritveZaMikrocikel } from "@/lib/prioritete";
import { principiPoKodi } from "@/lib/game-model";
import { treningi } from "@/lib/treningi";

export const metadata: Metadata = {
  title: `Razvojne prioritete – ${IME_STRANI}`,
};

export default function PrioritetePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm text-slate-400">Razvojni cikel: PRIORITIZE</p>
        <h1 className="mt-2 text-4xl font-bold">Razvojne prioritete</h1>
        <p className="mt-2 text-lg text-slate-300">Sistem {PRIORITETE_SISTEM}. {PRIORITETE_VIR}</p>

        {prioritete.map((p) => {
          const t = treningi.filter((x) => x.prioriteta === p.rang);
          return (
            <section key={p.rang} className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <h2 className="text-2xl font-bold">
                <span className="mr-2 text-blue-400">{p.rang}.</span>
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
                  <Link href="/vrednotenje" className="mt-2 inline-block text-sm text-blue-400 hover:underline">
                    Obrazec za vrednotenje →
                  </Link>
                </div>
              </div>
              {p.opomba && <p className="mt-4 text-sm text-slate-400">ℹ️ {p.opomba}</p>}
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
                        {x.id.split("-").reverse().join(". ")}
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
