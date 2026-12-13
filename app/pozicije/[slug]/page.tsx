import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Igrisce from "../../components/Igrisce";
import { LESTVICA, POZICIJE, najdiPozicijo } from "../data";

export const dynamicParams = false;

export function generateStaticParams() {
  return POZICIJE.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = najdiPozicijo(slug);
  if (!p) return {};
  return {
    title: `${p.ime} (${p.stevilke.join("/")}) – 1-4-3-3 | Soccer Coach Academy`,
    description: p.povzetek,
  };
}

const ODSEKI = [
  { id: "znanje", ime: "Kaj mora znati" },
  { id: "merila", ime: "Merila" },
  { id: "selekcija", ime: "Selekcija" },
  { id: "trening", ime: "Treningi in priprava" },
  { id: "taktika", ime: "Taktika 1-4-3-3" },
];

function Seznam({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-slate-200 list-disc pl-5">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

function Kartica({ naslov, children }: { naslov: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-5">
      <h3 className="font-bold text-blue-300 mb-3">{naslov}</h3>
      {children}
    </div>
  );
}

export default async function PozicijaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = najdiPozicijo(slug);
  if (!p) notFound();

  const i = POZICIJE.indexOf(p);
  const prejsnja = POZICIJE[i - 1];
  const naslednja = POZICIJE[i + 1];

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <Link href="/pozicije" className="text-sm text-blue-400 hover:underline">
          ← Vse pozicije
        </Link>

        <header className="mt-4 grid gap-6 md:grid-cols-[1fr_220px] items-start">
          <div>
            <div className="flex gap-2">
              {p.stevilke.map((s) => (
                <span key={s} className="grid place-items-center w-11 h-11 rounded-full bg-yellow-400 text-slate-900 font-bold text-lg">
                  {s}
                </span>
              ))}
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mt-3">{p.ime}</h1>
            <p className="text-blue-300 text-lg mt-1">{p.vzdevek}</p>
            <p className="mt-4 text-slate-300 text-lg leading-relaxed max-w-3xl">{p.povzetek}</p>
            <div className="mt-5 rounded-xl border border-blue-500/40 bg-blue-950/40 p-4">
              <p className="font-semibold mb-2">Kaj skavt najprej vpraša:</p>
              <Seznam items={p.kljucnaVprasanja} />
            </div>
          </div>
          <div className="w-44 md:w-full mx-auto">
            <Igrisce aktivna={p.slug} />
          </div>
        </header>

        <nav className="mt-8 flex gap-2 overflow-x-auto pb-2 text-sm">
          {ODSEKI.map((o) => (
            <a key={o.id} href={`#${o.id}`} className="shrink-0 rounded-full border border-slate-600 px-4 py-2 hover:border-blue-500">
              {o.ime}
            </a>
          ))}
        </nav>

        {/* 1. ZNANJE */}
        <section id="znanje" className="mt-10 scroll-mt-4">
          <h2 className="text-2xl md:text-3xl font-bold">1. Kaj mora igralec znati</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Kartica naslov="Tehnika"><Seznam items={p.znanje.tehnika} /></Kartica>
            <Kartica naslov="Taktika"><Seznam items={p.znanje.taktika} /></Kartica>
            <Kartica naslov="Fizična priprava"><Seznam items={p.znanje.fizicno} /></Kartica>
            <Kartica naslov="Mentalno"><Seznam items={p.znanje.mentalno} /></Kartica>
          </div>
        </section>

        {/* 2. MERILA */}
        <section id="merila" className="mt-12 scroll-mt-4">
          <h2 className="text-2xl md:text-3xl font-bold">2. Merila za ocenjevanje</h2>
          <p className="mt-2 text-slate-300 text-sm">
            Lestvica 1–5: {LESTVICA.map((l) => `${l.ocena} = ${l.opis.split(" –")[0]}`).join(", ")}.
          </p>
          <div className="mt-5 grid gap-3">
            {p.merila.map((m) => (
              <div key={m.kriterij} className="rounded-xl bg-slate-800/70 border border-slate-700 p-4 grid gap-3 md:grid-cols-[200px_1fr_1fr_auto] md:items-center">
                <p className="font-bold">{m.kriterij}</p>
                <p className="text-sm"><span className="text-green-400 font-semibold">5 – </span>{m.odlicno}</p>
                <p className="text-sm"><span className="text-red-400 font-semibold">1–2 – </span>{m.slabo}</p>
                <div className="flex gap-1" aria-label="Polja za oceno">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className="grid place-items-center w-7 h-7 rounded border border-slate-500 text-xs text-slate-400">
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. SELEKCIJA */}
        <section id="selekcija" className="mt-12 scroll-mt-4">
          <h2 className="text-2xl md:text-3xl font-bold">3. Selekcija – profil igralca</h2>
          <p className="mt-3 text-slate-200 text-lg leading-relaxed max-w-4xl">{p.selekcija.profil}</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Kartica naslov="Ključni kazalniki"><Seznam items={p.selekcija.kljucniKazalniki} /></Kartica>
            <Kartica naslov="Trenirljivo"><Seznam items={p.selekcija.trenirljivo} /></Kartica>
            <Kartica naslov="Težje trenirljivo"><Seznam items={p.selekcija.tezjeTrenirljivo} /></Kartica>
            <Kartica naslov="Pozor pri selekciji"><Seznam items={p.selekcija.opozorila} /></Kartica>
          </div>
        </section>

        {/* 4. TRENING */}
        <section id="trening" className="mt-12 scroll-mt-4">
          <h2 className="text-2xl md:text-3xl font-bold">4. Treningi in priprava</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {p.trening.vaje.map((v, n) => (
              <div key={v.naziv} className="rounded-xl bg-slate-800/70 border border-slate-700 p-5">
                <p className="text-xs uppercase tracking-wide text-slate-400">Vaja {n + 1}</p>
                <h3 className="font-bold text-lg">{v.naziv}</h3>
                <p className="mt-2 text-sm text-slate-300"><strong className="text-slate-100">Organizacija: </strong>{v.organizacija}</p>
                <p className="mt-2 text-sm text-slate-300"><strong className="text-slate-100">Cilj: </strong>{v.cilj}</p>
                <p className="mt-3 text-sm font-semibold text-blue-300">Poudarki trenerja</p>
                <ul className="mt-1 space-y-1 text-sm text-slate-200 list-disc pl-5">
                  {v.poudarki.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Kartica naslov="Tedenski poudarki"><Seznam items={p.trening.tedenskiPoudarki} /></Kartica>
            <Kartica naslov="Priprava na tekmo"><Seznam items={p.trening.predTekmo} /></Kartica>
          </div>
        </section>

        {/* 5. TAKTIKA */}
        <section id="taktika" className="mt-12 scroll-mt-4">
          <h2 className="text-2xl md:text-3xl font-bold">5. Taktika v sistemu 1-4-3-3</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Kartica naslov="Gradnja igre"><Seznam items={p.taktika.gradnja} /></Kartica>
            <Kartica naslov="Napad"><Seznam items={p.taktika.napad} /></Kartica>
            <Kartica naslov="Obramba"><Seznam items={p.taktika.obramba} /></Kartica>
            <Kartica naslov="Prehod v obrambo (izguba žoge)"><Seznam items={p.taktika.prehodVObrambo} /></Kartica>
            <Kartica naslov="Prehod v napad (odvzem žoge)"><Seznam items={p.taktika.prehodVNapad} /></Kartica>
            <Kartica naslov="Najpomembnejše povezave"><Seznam items={p.taktika.povezave} /></Kartica>
          </div>
        </section>

        <div className="mt-12 flex justify-between gap-4 text-sm">
          {prejsnja ? (
            <Link href={`/pozicije/${prejsnja.slug}`} className="text-blue-400 hover:underline">← {prejsnja.ime}</Link>
          ) : <span />}
          {naslednja ? (
            <Link href={`/pozicije/${naslednja.slug}`} className="text-blue-400 hover:underline text-right">{naslednja.ime} →</Link>
          ) : <span />}
        </div>
      </main>
    </>
  );
}
