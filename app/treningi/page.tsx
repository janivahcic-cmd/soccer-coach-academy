import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { treningi } from "@/lib/treningi";
import { prioritete } from "@/lib/prioritete";

export const metadata: Metadata = {
  title: "Treningi – Soccer Coach Academy",
};

export default function TreningiPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-bold">Treningi</h1>
        <p className="mt-2 text-slate-400">Faza DESIGN – treningi, izpeljani iz razvojnih prioritet.</p>
        <ul className="mt-8 space-y-4">
          {treningi.map((t) => (
            <li key={t.id}>
              <Link
                href={`/treningi/${t.id}`}
                className="block rounded-xl border border-slate-700 bg-slate-900 p-5 hover:border-blue-500"
              >
                <p className="text-sm text-slate-400">
                  {t.datum} · {t.ura} · {t.lokacija}
                </p>
                <h2 className="mt-1 text-xl font-semibold">{t.tema}</h2>
                <p className="mt-2 text-sm text-blue-300">
                  Prioriteta {t.prioriteta}: {prioritete.find((p) => p.rang === t.prioriteta)?.naslov}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
