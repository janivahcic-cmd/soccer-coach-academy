import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { treningi } from "@/lib/treningi";
import { prioritete } from "@/lib/prioritete";
import { DRIVE_MAPA } from "@/lib/dokumenti";
import PdfGumb from "../components/PdfGumb";
import { koledarTekem } from "@/lib/tekme";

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
              {[
                ...treningi.filter((t) => (t.sklop ?? "Ostalo") === sklop).map((t) => ({ kljuc: t.id, t, tekma: undefined })),
                ...koledarTekem.filter((k) => k.sklop === sklop).map((k) => ({ kljuc: k.datum, t: undefined, tekma: k })),
              ]
                .sort((a, b) => a.kljuc.localeCompare(b.kljuc))
                .map(({ t, tekma }) =>
                  tekma ? (
                  <li key={`tekma-${tekma.datum}`}>
                    <Link
                      href="/tekme"
                      className="block rounded-xl border border-amber-500/70 bg-amber-950/30 p-5 hover:border-amber-400"
                    >
                      <p className="text-sm text-amber-300">
                        {tekma.dan} · {tekma.ura} · TEKMA · {tekma.tekmovanje}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold">
                        {tekma.domaci} – {tekma.gostje}
                      </h3>
                      <p className="mt-2 text-sm text-slate-400">Po tekmi: vnos kazalnikov in ocen na strani Tekme.</p>
                    </Link>
                  </li>
                  ) : t ? (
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
                  ) : null,
                )}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}
