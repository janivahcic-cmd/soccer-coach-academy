import type { Metadata } from "next";
import Link from "next/link";
import { IME_STRANI } from "@/lib/sistem";
import Navbar from "../../components/Navbar";
import { OBDOBJA, BREZ_DATUMA, SKUPAJ, kratko } from "@/lib/periodizacija";

export const metadata: Metadata = {
  title: `Treningi po periodizaciji – ${IME_STRANI}`,
};

const BARVE: Record<string, { rob: string; tekst: string; bar: string }> = {
  emerald: { rob: "border-emerald-700/60", tekst: "text-emerald-300", bar: "bg-emerald-500" },
  sky: { rob: "border-sky-700/60", tekst: "text-sky-300", bar: "bg-sky-500" },
  amber: { rob: "border-amber-700/60", tekst: "text-amber-300", bar: "bg-amber-500" },
  violet: { rob: "border-violet-700/60", tekst: "text-violet-300", bar: "bg-violet-500" },
  rose: { rob: "border-rose-700/60", tekst: "text-rose-300", bar: "bg-rose-500" },
};

export default function PeriodizacijaPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Link href="/treningi" className="text-sm text-blue-400 hover:underline">← Treningi</Link>
        <h1 className="mt-2 text-3xl font-extrabold">Treningi po periodizaciji – sezona 2026/27</h1>
        <p className="mt-1 text-sm text-slate-400">
          {SKUPAJ} datiranih treningov po obdobjih → mezociklih → tednih (mikrociklih). ▸ = podroben trening v aplikaciji, PDF = pretekli trening na Drivu.
        </p>

        <nav className="mt-5 flex flex-wrap gap-2 text-sm">
          {OBDOBJA.map((o) => (
            <a key={o.id} href={`#per-${o.id}`} className={`rounded-full border ${BARVE[o.barva].rob} px-3 py-1 ${BARVE[o.barva].tekst} hover:bg-slate-800`}>
              {o.naslov.replace(/^\d\.\s*/, "")}
            </a>
          ))}
          <a href="#per-predloge" className="rounded-full border border-slate-600 px-3 py-1 text-slate-300 hover:bg-slate-800">Predloge brez datuma</a>
        </nav>

        <div className="mt-6 flex h-3 overflow-hidden rounded-full" aria-hidden>
          {OBDOBJA.map((o) => {
            const dni = (Date.parse(o.do) - Date.parse(o.od)) / 864e5;
            return <div key={o.id} className={BARVE[o.barva].bar} style={{ flex: dni }} title={o.naslov} />;
          })}
        </div>

        {OBDOBJA.map((o) => {
          const b = BARVE[o.barva];
          const st = o.mezocikli.reduce((n, m) => n + m.tedni.reduce((k, t) => k + t.treningi.length, 0), 0);
          return (
            <section key={o.id} id={`per-${o.id}`} className={`mt-10 scroll-mt-20 rounded-2xl border ${b.rob} bg-slate-900/40 p-5`}>
              <h2 className={`text-xl font-bold ${b.tekst}`}>{o.naslov}</h2>
              <p className="text-sm text-slate-400">{kratko(o.od)} {o.od.slice(0, 4)} – {kratko(o.do)} {o.do.slice(0, 4)} · {st} treningov</p>
              <p className="mt-2 text-sm text-slate-300">{o.cilj}</p>
              {o.opomba && (
                <p className="mt-1 text-xs text-slate-400">
                  {o.opomba} <Link href="/priprave/odmor" className="text-blue-400 hover:underline">Odpri odmor →</Link>
                </p>
              )}
              {o.mezocikli.map((m) => (
                <div key={m.naslov} className="mt-5">
                  <h3 className="font-semibold text-slate-100">{m.naslov}</h3>
                  <p className="text-sm text-slate-400">{m.cilj}</p>
                  {m.nacrti && m.nacrti.length > 0 && (
                    <details className="mt-2 text-sm">
                      <summary className="cursor-pointer text-xs text-slate-400">Tedenski načrti na Drivu ({m.nacrti.length})</summary>
                      <ul className="mt-1 space-y-0.5">
                        {m.nacrti.map((n) => (
                          <li key={n.href + n.tema}>
                            <a href={n.href} target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:underline">{n.obdobje} – {n.tema}</a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    {m.tedni.map((t) => (
                      <div key={t.ponedeljek} className="rounded-xl border border-slate-700 bg-slate-900/70 p-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-semibold text-slate-100">{t.naslov}</span>
                          {t.obremenitev !== undefined && <span className="text-xs text-slate-400">obremenitev {t.obremenitev} %</span>}
                        </div>
                        {t.obremenitev !== undefined && (
                          <div className="mt-1 h-1.5 rounded bg-slate-800"><div className={`h-1.5 rounded ${b.bar}`} style={{ width: `${t.obremenitev}%` }} /></div>
                        )}
                        {t.fokus && <p className="mt-1 text-xs text-slate-400">{t.fokus}</p>}
                        {t.tekme.length > 0 && <p className="mt-1 text-xs text-amber-200">⚽ {t.tekme.join(" · ")}</p>}
                        {t.treningi.length > 0 ? (
                          <ul className="mt-2 space-y-1 text-sm">
                            {t.treningi.map((x) => (
                              <li key={x.href + x.datum} className="flex gap-2">
                                <span className="w-12 shrink-0 text-xs text-slate-500">{kratko(x.datum)}</span>
                                {x.vrsta === "trening" ? (
                                  <Link href={x.href} className="text-slate-100 hover:text-blue-300 hover:underline">▸ {x.tema}</Link>
                                ) : (
                                  <a href={x.href} target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-blue-300 hover:underline">
                                    <span className="mr-1 rounded bg-slate-700 px-1 text-[10px] text-slate-300">PDF</span>{x.tema}
                                  </a>
                                )}
                                <span className="ml-auto shrink-0 text-[11px] text-slate-500">{x.oznaka}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mt-2 text-xs italic text-slate-500">Ni zapisanih treningov.</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          );
        })}

        <section id="per-predloge" className="mt-10 scroll-mt-20 rounded-2xl border border-slate-700 bg-slate-900/40 p-5">
          <h2 className="text-xl font-bold text-slate-200">Predloge in programi brez datuma ({BREZ_DATUMA.length})</h2>
          <p className="text-sm text-slate-400">Vstavi jih v katerikoli mikrocikel glede na temo tedna.</p>
          <ul className="mt-3 space-y-1 text-sm">
            {BREZ_DATUMA.map((t) => (
              <li key={t.id}>
                <Link href={`/treningi/${t.id}`} className="text-slate-100 hover:text-blue-300 hover:underline">▸ {t.tema}</Link>
                <span className="ml-2 text-xs text-slate-500">{t.sklop}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
