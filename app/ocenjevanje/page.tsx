import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Ocenjevanje from "./Ocenjevanje";

export const metadata: Metadata = {
  title: "Ocenjevanje igralcev | Soccer Coach Academy",
  description: "Ocenjevanje igralcev po merilih pozicije v sistemu 1-4-3-3 skozi sezono.",
};

export default function OcenjevanjePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <p className="text-blue-400 font-semibold uppercase tracking-wide text-sm">Sezona</p>
        <h1 className="text-3xl md:text-5xl font-bold mt-2">Ocenjevanje igralcev</h1>
        <p className="mt-4 text-slate-300 text-lg max-w-3xl leading-relaxed">
          Dodaj igralce, izberi sezono in ocenjevalno točko ter oceni vsakega
          po merilih njegove pozicije (1–5). Tabela napredka pokaže razliko med
          začetkom sezone, zimo in koncem sezone.
        </p>
        <Ocenjevanje />
      </main>
    </>
  );
}
