import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import PregledTedna from "../components/PregledTedna";
import { IME_STRANI } from "@/lib/sistem";
import { aktualniTeden, tedni, type Teden } from "@/lib/tedni";
import { treningi } from "@/lib/treningi";

export const metadata: Metadata = { title: `Urnik – ${IME_STRANI}` };

const KORAKI: [string, string][] = [
  ["Urnik", "Trener pošlje tedenski urnik (slika ali besedilo): dnevi, ure, prosti dnevi, tekma."],
  ["Mikrocikel", "Določimo MD-oznake glede na tekmo in obremenitev vsakega dne (intenziven, taktičen, MD-1 …)."],
  ["Treningi", "Za vsak termin oblikujemo trening po prioriteti tedna in modulih (8.2/8.3, 31 igralcev, prostor)."],
  ["Objava", "PDF na Drive, povezava v urniku; po tekmi analiza določi poudarek naslednjega tedna."],
];

function Teden({ teden, odprt }: { teden: Teden; odprt: boolean }) {
  const st = teden.dnevi.filter((d) => d.vrsta === "trening");
  const pripravljeni = st.filter((d) => treningi.some((t) => t.id === d.datum)).length;
  return (
    <details open={odprt} id={`teden-${teden.id}`} className="group mt-6 rounded-2xl border border-slate-700 bg-slate-900/40 p-4 sm:p-5">
      <summary className="flex cursor-pointer list-none flex-wrap items-end justify-between gap-3">
        <span>
          <span className="block text-2xl font-bold">
            <span className="mr-2 inline-block text-slate-500 transition group-open:rotate-90">▸</span>
            {teden.od} – {teden.do}
          </span>
          <span className="block text-slate-300">{teden.naslov}</span>
        </span>
        <span
          className={`rounded-lg border px-2 py-1 text-xs font-bold ${
            pripravljeni === st.length ? "border-green-700 bg-green-950/50 text-green-300" : "border-amber-600 bg-amber-950/40 text-amber-300"
          }`}
        >
          Treningi pripravljeni {pripravljeni}/{st.length}
        </span>
      </summary>
      <div className="mt-4">
        <PregledTedna teden={teden} />
      </div>
      {teden.poudarki.length > 0 && (
        <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-900 p-5">
          <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-300">Poudarki tedna</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {teden.poudarki.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      )}
    </details>
  );
}

export default function UrnikPage() {
  const zdaj = aktualniTeden(new Date().toISOString().slice(0, 10));
  const zadnji = tedni[tedni.length - 1]?.dnevi.at(-1)?.datum ?? "";
  const brezUrnika = treningi.filter((t) => t.id > zadnji);
  // Prihodnji in aktualni tedni zgoraj, pretekli spodaj (zaprti).
  const prihodnji = tedni.filter((t) => !zdaj || t.id >= zdaj.id);
  const pretekli = tedni.filter((t) => zdaj && t.id < zdaj.id).reverse();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm text-slate-400">Tedenski urnik ekipe · izhodišče za treninge in priprave</p>
        <h1 className="mt-2 text-4xl font-bold">Urnik</h1>
        <p className="mt-2 max-w-3xl text-slate-300">
          Vsak teden vnesemo trenerjev urnik. Iz njega določimo mikrocikel (MD-oznake in obremenitev) in za vsak termin oblikujemo trening.
        </p>

        <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {KORAKI.map(([n, o], i) => (
            <div key={n} className="ploscica rounded-2xl border border-slate-700 bg-slate-900 p-4">
              <p className="text-xs font-bold tracking-widest text-slate-500">KORAK {i + 1}</p>
              <p className="mt-1 font-bold">{n}</p>
              <p className="mt-1 text-sm text-slate-400">{o}</p>
            </div>
          ))}
        </section>

        <Link href="/sestavi-teden" className="mt-4 block rounded-2xl border border-cyan-700 bg-cyan-950/30 p-4 hover:border-cyan-400">
          <span className="font-bold text-cyan-200">🗓 Sestavi teden sam →</span>
          <span className="block text-sm text-slate-300">Vnesi urnik – orodje prepozna obdobje, določi MD-oznake in za vsak termin sestavi trening iz naših vaj.</span>
        </Link>

        <p className="mt-4 text-xs text-slate-400">
          MD = dan tekme · obremenitev: prosto · nizka · srednja · visoka · tekma ·{" "}
          <span className="text-amber-300">NAČRT ŠE NI PRIPRAVLJEN</span> = termin je v urniku, trening še oblikujemo.
        </p>

        {prihodnji.map((t) => (
          <Teden key={t.id} teden={t} odprt />
        ))}

        {brezUrnika.length > 0 && (
          <section className="mt-8 rounded-2xl border border-dashed border-slate-600 p-5">
            <h2 className="text-lg font-bold">Že načrtovani treningi – čakajo na potrjen urnik</h2>
            <p className="mt-1 text-sm text-slate-400">
              Termini so predpostavljeni. Ko prejmemo urnik za ta teden, treninge prilagodimo dejanskim uram, številu igralcev in tekmi.
            </p>
            <ul className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              {brezUrnika.map((t) => (
                <li key={t.id} className="flex gap-2">
                  <Link href={`/treningi/${t.id}`} className="shrink-0 text-blue-400 hover:underline">
                    {t.datum}
                  </Link>
                  <span className="truncate text-slate-400">{t.tema}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {pretekli.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-slate-300">Pretekli tedni</h2>
            {pretekli.map((t) => (
              <Teden key={t.id} teden={t} odprt={false} />
            ))}
          </section>
        )}
      </main>
    </>
  );
}
