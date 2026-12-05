import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import PregledTedna from "../components/PregledTedna";
import { IME_STRANI } from "@/lib/sistem";
import { tedni } from "@/lib/tedni";

export const metadata: Metadata = { title: `Pregled tedna – ${IME_STRANI}` };

export default function TedenPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm text-slate-400">Tedenski urnik · treningi, tekma in obremenitev</p>
        <h1 className="mt-2 text-4xl font-bold">Pregled tedna</h1>
        {tedni.map((teden) => (
          <section key={teden.id} id={`teden-${teden.id}`} className="mt-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold">
                  {teden.od} – {teden.do}
                </h2>
                <p className="text-slate-300">{teden.naslov}</p>
              </div>
              <p className="text-xs text-slate-400">MD = dan tekme · obremenitev: prosto · nizka · srednja · visoka · tekma</p>
            </div>
            <div className="mt-4">
              <PregledTedna teden={teden} />
            </div>
            <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-900 p-5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-300">Poudarki tedna</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {teden.poudarki.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
