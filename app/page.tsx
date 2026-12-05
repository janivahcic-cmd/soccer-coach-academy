import Link from "next/link";
import Navbar from "./components/Navbar";
import { EKIPA, IME_STRANI, VERZIJA } from "@/lib/sistem";
import { MOTO, casovnica, motoRazlaga, standardIgralcev, standardTrenerjev, stebri } from "@/lib/standard";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-14">
        <section className="text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-blue-300">{EKIPA} · sezona 2026/27</p>
          <h1 className="mt-3 text-5xl font-bold sm:text-6xl">⚽ {IME_STRANI}</h1>
          <p className="mt-6 text-3xl font-semibold text-blue-400">{MOTO}</p>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">{motoRazlaga}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/treningi" className="rounded-xl bg-blue-600 px-6 py-3 text-lg font-semibold text-white hover:bg-blue-500">
              Treningi
            </Link>
            <Link href="/priprave" className="rounded-xl border border-slate-600 px-6 py-3 text-lg hover:bg-slate-800">
              Zimske priprave
            </Link>
            <Link href="/sistem" className="rounded-xl border border-slate-600 px-6 py-3 text-lg hover:bg-slate-800">
              Sistem {VERZIJA}
            </Link>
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
