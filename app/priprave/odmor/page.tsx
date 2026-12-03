import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import { krogMoci, odmor, odmorPravila } from "@/lib/priprave";
import { PDF_ODMOR } from "@/lib/dokumenti";
import PdfGumb from "../../components/PdfGumb";

export const metadata: Metadata = {
  title: "Program med odmorom – NK Ljubljana U-15",
};

export default function OdmorPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-12">
        <p className="text-sm text-slate-400">
          <Link href="/priprave" className="text-blue-400 hover:underline">Zimske priprave</Link> / za igralce
        </p>
        <h1 className="mt-2 text-4xl font-bold">Program med odmorom</h1>
        <p className="mt-2 text-lg text-slate-300">
          NK Ljubljana U-15 · 19. 12. 2026 – 10. 1. 2027 · priprave se začnejo 11. 1., prva tekma 16./17. 1.
        </p>
        <PdfGumb href={PDF_ODMOR} oznaka="Program v PDF (za tisk)" />
        <p className="mt-4 rounded-xl border border-blue-800 bg-blue-950/40 p-5">
          Prvi teden počivaj. V drugem in tretjem tednu opravi 3 kratke treninge na teden. Tako boš 11. 1. pripravljen
          in se izogneš poškodbam ob začetku priprav.
        </p>

        {odmor.map((t) => (
          <section key={t.teden} className="mt-10">
            <h2 className="text-2xl font-semibold">
              {t.teden} <span className="text-base font-normal text-slate-400">· {t.datumi}</span>
            </h2>
            <p className="mt-1 text-slate-300">{t.cilj}</p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {t.treningi.map((tr) => (
                <article key={tr.oznaka} className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                  <h3 className="font-semibold">{tr.oznaka}</h3>
                  <p className="text-xs text-slate-400">{tr.trajanje}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                    {tr.vsebina.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-10 rounded-xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="text-xl font-semibold">{krogMoci.naslov}</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-300">
            {krogMoci.vaje.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ol>
          <p className="mt-2 text-sm text-slate-400">{krogMoci.opomba}</p>
        </section>

        <section className="mt-6 rounded-xl border border-amber-700 bg-amber-950/30 p-5">
          <h2 className="text-xl font-semibold text-amber-300">Pravila</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {odmorPravila.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
