import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { treningi } from "@/lib/treningi";
import { prioritete } from "@/lib/prioritete";
import { DRIVE_MAPA } from "@/lib/dokumenti";
import PdfGumb from "../components/PdfGumb";

export const metadata: Metadata = {
  title: `Treningi – ${IME_STRANI}`,
};

export default function TreningiPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-bold">Treningi</h1>
        <p className="mt-2 text-slate-400">Faza DESIGN – treningi, izpeljani iz razvojnih prioritet.</p>
        <PdfGumb href={DRIVE_MAPA} oznaka="Vsi PDF-ji (mapa)" />
        {[...new Set(treningi.map((t) => t.sklop ?? "Ostalo"))].map((sklop) => (
          <section key={sklop} className="mt-10">
            <h2 className="text-xl font-semibold text-blue-300">{sklop}</h2>
            <ul className="mt-4 space-y-3">
              {treningi
                .filter((t) => (t.sklop ?? "Ostalo") === sklop)
                .map((t) => (
                  <li key={t.id}>
                    <Link
                      href={`/treningi/${t.id}`}
                      className="block rounded-xl border border-slate-700 bg-slate-900 p-5 hover:border-blue-500"
                    >
                      <p className="text-sm text-slate-400">
                        {t.datum} · {t.trajanje} min · {t.lokacija}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold">{t.tema}</h3>
                      <p className="mt-2 text-sm text-blue-300">
                        Prioriteta {t.prioriteta}: {prioritete.find((p) => p.rang === t.prioriteta)?.naslov}
                      </p>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}
