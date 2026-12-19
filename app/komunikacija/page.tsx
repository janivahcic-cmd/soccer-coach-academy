import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import { IME_STRANI, EKIPA } from "@/lib/sistem";
import { ODL_KLICI } from "@/lib/metoda-odlocanje";
import { KR_KLICI } from "@/lib/hitra-krila";
import { KOM_NACELA, KOM_POGOVOR, KOM_PREDLOGE, KOM_UVOD, KOM_VPRASANJA } from "@/lib/komunikacija";

export const metadata: Metadata = {
  title: `Komunikacija – ${IME_STRANI}`,
  description: `Klici na igrišču, predloge sporočil in pogovori z igralci za ${EKIPA}`,
};

const KLICI: { skupina: string; klici: [string, string][] }[] = [
  { skupina: "Odločanje in podaje", klici: ODL_KLICI },
  { skupina: "Krila in bočni branilci", klici: KR_KLICI },
];

export default function KomunikacijaPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">AI Trener Jani · komunikacija</p>
        <h1 className="mt-2 text-4xl font-bold">Komunikacija</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">{KOM_UVOD}</p>
        <nav className="mt-6 flex flex-wrap gap-2 text-sm" aria-label="Na tej strani">
          {[
            ["#kom-klici", "Klici na igrišču"],
            ["#kom-predloge", "Predloge sporočil"],
            ["#kom-vprasanja", "Vprašanja po treningu"],
            ["#kom-pogovor", "Pogovor z igralcem"],
          ].map(([h, t]) => (
            <a key={h} href={h} className="rounded-full border border-slate-700 px-3 py-1 text-slate-300 hover:text-white">{t}</a>
          ))}
        </nav>

        <section id="kom-klici" className="mt-10 scroll-mt-24">
          <h2 className="text-2xl font-bold">Klici na igrišču</h2>
          <p className="mt-2 text-slate-400">Skupni besednjak ekipe – isti na treningu in na tekmi.</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {KLICI.map((k) => (
              <div key={k.skupina} className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <h3 className="font-semibold text-emerald-300">{k.skupina}</h3>
                <ul className="mt-2 space-y-2 text-sm">
                  {k.klici.map(([klic, pomen]) => (
                    <li key={klic}><strong className="text-white">{klic}</strong> <span className="text-slate-400">– {pomen}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="mt-6 font-semibold">Kako trener uporablja glas</h3>
          <ul className="mt-2 grid gap-2 md:grid-cols-2">
            {KOM_NACELA.map(([n, o]) => (
              <li key={n} className="rounded-lg border border-slate-800 px-3 py-2 text-sm"><strong>{n}</strong> <span className="text-slate-400">{o}</span></li>
            ))}
          </ul>
        </section>

        <section id="kom-predloge" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold">Predloge sporočil</h2>
          <p className="mt-2 text-slate-400">Za skupino ekipe ali starše. Prazna mesta [ … ] izpolni sam; imen igralcev v skupinska sporočila ne piši.</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {KOM_PREDLOGE.map((p) => (
              <div key={p.naslov} className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-semibold">{p.naslov}</h3>
                  <span className="text-xs text-slate-500">{p.kdaj}</span>
                </div>
                <p className="mt-2 rounded-lg bg-slate-950/60 p-3 text-sm text-slate-300">{p.besedilo}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="kom-vprasanja" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold">Vprašanja po treningu</h2>
          <p className="mt-2 text-slate-400">2–3 minute v krogu: izberi eno vprašanje iz dveh skupin, ne vseh.</p>
          <div className="mt-4 grid gap-4 md:grid-cols-4">
            {KOM_VPRASANJA.map((v) => (
              <div key={v.faza} className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <h3 className="font-semibold text-emerald-300">{v.faza}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-300">
                  {v.vprasanja.map((q) => <li key={q}>{q}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="kom-pogovor" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold">Pogovor z igralcem</h2>
          <p className="mt-2 text-slate-400">5–10 minut, ločeno od ekipe. Zapis cilja hrani pri sebi, ne v skupnih dokumentih.</p>
          <ol className="mt-4 space-y-2">
            {KOM_POGOVOR.map((k) => (
              <li key={k.korak} className="grid gap-1 rounded-lg border border-slate-800 px-4 py-3 md:grid-cols-[140px_1fr_1fr] md:gap-4">
                <strong className="text-emerald-300">{k.korak}</strong>
                <span className="text-sm text-slate-300">{k.kaj}</span>
                <em className="text-sm text-slate-400">{k.primer}</em>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
}
