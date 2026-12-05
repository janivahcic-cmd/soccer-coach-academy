import Link from "next/link";
import Navbar from "./components/Navbar";
import { EKIPA, VERZIJA, razvojniProces } from "@/lib/sistem";
import { treningi } from "@/lib/treningi";
import { tedni } from "@/lib/tedni";
import PregledTedna from "./components/PregledTedna";
import { principiPoKodi, identiteta } from "@/lib/game-model";

const POSTAVA: [string, number, number][] = [
  ["GK", 6, 50], ["LB", 24, 14], ["CB", 21, 37], ["CB", 21, 63], ["RB", 24, 86],
  ["6", 40, 50], ["8", 55, 32], ["8", 55, 68], ["LW", 76, 14], ["9", 82, 50], ["RW", 76, 86],
];

function Igrisce() {
  return (
    <svg viewBox="0 0 100 64" className="mt-4 w-full rounded-xl" role="img" aria-label="Osnovna postava 1-4-3-3">
      <rect width="100" height="64" rx="3" fill="#123f35" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={i * 20} y="0" width="10" height="64" fill="#ffffff07" />
      ))}
      <g fill="none" stroke="#ffffffaa" strokeWidth="0.35">
        <rect x="2" y="2" width="96" height="60" rx="1" />
        <line x1="50" y1="2" x2="50" y2="62" />
        <circle cx="50" cy="32" r="7" />
        <rect x="2" y="17" width="13" height="30" />
        <rect x="85" y="17" width="13" height="30" />
      </g>
      {POSTAVA.map(([k, x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={(y / 100) * 56 + 4} r="3.1" fill={k === "GK" ? "#f4c66b" : "#eaf1fa"} stroke="#0b2a4a" strokeWidth="0.5" />
          <text x={x} y={(y / 100) * 56 + 4.9} textAnchor="middle" fontSize="2.4" fontWeight="800" fill="#0b2a4a">{k}</text>
        </g>
      ))}
    </svg>
  );
}
import { MOTO, casovnica, motoRazlaga, standardIgralcev, standardTrenerjev, stebri } from "@/lib/standard";

export default function Home() {
  // Statični izvoz: teden, ki ob gradnji še traja ali je naslednji.
  const danes = new Date().toISOString().slice(0, 10);
  const tedenZdaj = tedni.find((t) => t.dnevi[t.dnevi.length - 1].datum >= danes) ?? tedni[tedni.length - 1];
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="lg:hidden">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#5ce1d2]">{EKIPA} · Performance &amp; Development</p>
          <h1 className="mt-1 text-3xl font-extrabold">Pregled ekipe</h1>
        </div>
        <h1 className="sr-only max-lg:hidden">Pregled ekipe</h1>

        <section className="relative mt-6 overflow-hidden lg:mt-0 rounded-3xl border border-blue-700/60 bg-gradient-to-br from-[#1a4a78] via-[#123459] to-[#0d2744] p-8 shadow-2xl sm:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border-[36px] border-white/[0.04]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-6 bottom-[-140px] h-80 w-80 rounded-full border-[28px] border-[#5ce1d2]/[0.06]" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#5ce1d2]">Elite youth development · sezona 2026/27</p>
          <h2 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Razvijamo igralce.
            <br />
            Gradimo prepoznavno igro.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            <strong className="text-white">{MOTO}</strong> {motoRazlaga}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/nov-trening" className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-blue-900/50 hover:bg-blue-500">＋ Načrtuj trening</Link>
            <Link href="/treningi" className="rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 font-semibold hover:bg-white/10">Treningi</Link>
            <Link href="/tekme" className="rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 font-semibold hover:bg-white/10">Analiza tekme</Link>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Treningi v sistemu", String(treningi.length), "z diagrami, časovnico in PDF"],
            ["Principi Game Modela", String(Object.keys(principiPoKodi).length), "N1–N8 · O1–O6 · PN1–PN4 · PO1–PO3"],
            ["Operativni standard", VERZIJA, "MASTER PROMPT · 9 korakov"],
            ["Prva prvenstvena tekma", "13. 3.", "2027 – cilj zimskih priprav"],
          ].map(([o, v, p]) => (
            <div key={o} className="ploscica rounded-2xl border border-slate-700 bg-slate-900 p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">{o}</p>
              <p className="mt-2 text-4xl font-extrabold tracking-tight">{v}</p>
              <p className="mt-1 text-xs text-slate-400">{p}</p>
            </div>
          ))}
        </section>

        {tedenZdaj && (
          <section className="mt-6">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold">Tedenski urnik · {tedenZdaj.od} – {tedenZdaj.do}</h2>
                <p className="text-sm text-slate-400">{tedenZdaj.naslov}</p>
              </div>
              <Link href="/teden" className="text-sm text-blue-400 hover:underline">Pregled tedna →</Link>
            </div>
            <PregledTedna teden={tedenZdaj} kompakten />
          </section>
        )}

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Operativni sistem</h2>
                <p className="text-sm text-slate-400">Enoten cikel odločanja – vsaka tekma določi poudarek naslednjega tedna.</p>
              </div>
              <span className="whitespace-nowrap rounded-lg border border-green-700 bg-green-950/50 px-2 py-1 text-[11px] font-bold tracking-wider text-green-300">MASTER {VERZIJA}</span>
            </div>
            <ol className="mt-4 divide-y divide-slate-800">
              {razvojniProces.map((f, i) => (
                <li key={f.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div>
                    <p className="text-sm font-bold">
                      <span className="mr-2 font-mono text-slate-500">{String(i + 1).padStart(2, "0")}</span>
                      {f.naslov}
                    </p>
                    <p className="text-xs text-slate-400">{f.opis}</p>
                  </div>
                  <span className="hidden shrink-0 rounded-md border border-slate-700 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-300 sm:block">{f.modul.split(" · ")[0]}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="text-xl font-bold">Igralna identiteta</h2>
            <p className="mt-2 text-slate-300">{identiteta[0]} {identiteta[1]}</p>
            <Igrisce />
            <Link href="/game-model" className="mt-3 inline-block text-sm text-blue-400 hover:underline">Game Model →</Link>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-center text-3xl font-bold">Profesionalni standard</h2>
          <p className="mt-2 text-center text-slate-400">Sedem stebrov, na katerih stoji vsako delo z ekipo.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stebri.map((s, i) => (
              <article
                key={s.naslov}
                className={`flex flex-col rounded-2xl border border-slate-700 bg-slate-900 p-5 ${i === stebri.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}
              >
                <h3 className="text-lg font-semibold">
                  <span className="mr-2">{s.ikona}</span>
                  {s.naslov}
                </h3>
                <p className="mt-2 flex-1 text-sm text-slate-300">{s.opis}</p>
                {s.povezava && (
                  <Link href={s.povezava.href} className="mt-3 text-sm text-blue-400 hover:underline">
                    {s.povezava.naslov} →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">Pot do 13. 3. 2027</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {casovnica.map((c, i) => (
              <li key={c.obdobje}>
                <Link href={c.href} className="block h-full rounded-2xl border border-slate-700 bg-slate-900 p-5 hover:border-blue-500">
                  <span className="text-xs font-semibold text-blue-300">KORAK {i + 1}</span>
                  <span className="mt-1 block font-semibold">{c.obdobje}</span>
                  <span className="mt-2 block text-sm text-slate-300">{c.vsebina}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-blue-800 bg-blue-950/40 p-6">
            <h2 className="text-xl font-semibold">Standard trenerjev</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-300">
              {standardTrenerjev.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-blue-800 bg-blue-950/40 p-6">
            <h2 className="text-xl font-semibold">Standard igralcev</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-300">
              {standardIgralcev.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </article>
        </section>

        <p className="mt-16 text-center text-xl font-semibold text-slate-200">
          Delamo po programu. Merimo napredek. Prilagajamo. <span className="text-blue-400">{MOTO}</span>
        </p>
      </main>
    </>
  );
}
