import Link from "next/link";
import Navbar from "./components/Navbar";
import { EKIPA, VERZIJA, razvojniProces } from "@/lib/sistem";
import { treningi } from "@/lib/treningi";
import { koledarTekem } from "@/lib/tekme";
import { PDF_TRENINGI } from "@/lib/dokumenti";
import TekmaKartica from "./components/TekmaKartica";
import ZaganjalnikSkripte from "./components/ZaganjalnikSkripte";
import { aktualniTeden } from "@/lib/tedni";
import PregledTedna from "./components/PregledTedna";
import { principiPoKodi, identiteta } from "@/lib/game-model";

const POSTAVA: [string, number, number][] = [
  ["GK", 6, 50], ["LB", 24, 14], ["CB", 21, 37], ["CB", 21, 63], ["RB", 24, 86],
  ["6", 40, 50], ["8", 55, 32], ["8", 55, 68], ["LW", 76, 14], ["9", 82, 50], ["RW", 76, 86],
];

function Igrisce() {
  return (
    <svg viewBox="0 0 100 64" className="mt-4 w-full rounded-xl" role="img" aria-label="Osnovna postava 1-4-3-3">
      <rect width="100" height="64" rx="3" fill="#123f35" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={i * 20} y="0" width="10" height="64" fill="#ffffff07" />
      ))}
      <g fill="none" stroke="#ffffffaa" strokeWidth="0.35">
        <rect x="2" y="2" width="96" height="60" rx="1" />
        <line x1="50" y1="2" x2="50" y2="62" />
        <circle cx="50" cy="32" r="7" />
        <rect x="2" y="17" width="13" height="30" />
        <rect x="85" y="17" width="13" height="30" />
      </g>
      {POSTAVA.map(([k, x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={(y / 100) * 56 + 4} r="3.1" fill={k === "GK" ? "#f4c66b" : "#eaf1fa"} stroke="#0b2a4a" strokeWidth="0.5" />
          <text x={x} y={(y / 100) * 56 + 4.9} textAnchor="middle" fontSize="2.4" fontWeight="800" fill="#0b2a4a">{k}</text>
        </g>
      ))}
    </svg>
  );
}
import { MOTO, casovnica, motoRazlaga, standardIgralcev, standardTrenerjev, stebri } from "@/lib/standard";

// Statični izvoz: izbiro »naslednji / zadnji« ob odprtju popravi skripta glede na današnji datum.
const skriptaDanes = `(function () {
  var d = new Date();
  var danes = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  document.querySelectorAll("[data-izbira]").forEach(function (box) {
    var el = Array.prototype.slice.call(box.querySelectorAll(":scope > [data-datum]"));
    var nacin = box.getAttribute("data-izbira");
    var izbran = nacin === "zadnji"
      ? el.filter(function (x) { return x.getAttribute("data-datum") <= danes; }).pop()
      : el.filter(function (x) { return x.getAttribute("data-datum") >= danes; })[0];
    el.forEach(function (x) { x.hidden = x !== izbran; });
    var prazno = box.querySelector(":scope > [data-prazno]");
    if (prazno) prazno.hidden = !!izbran;
  });
})();`;

function Okvir({ naslov, povezava, children }: { naslov: string; povezava?: { href: string; naslov: string }; children: React.ReactNode }) {
  return (
    <section className="flex flex-col">
      <div className="mb-2 flex items-end justify-between gap-2">
        <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-300">{naslov}</h2>
        {povezava && (
          <Link href={povezava.href} className="text-xs text-blue-400 hover:underline">
            {povezava.naslov} →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const danes = new Date().toISOString().slice(0, 10);
  const tedenZdaj = aktualniTeden(danes);
  const datirani = treningi.filter((t) => /^\d/.test(t.id));
  const nasl = datirani.find((t) => t.id >= danes)?.id;
  const prihodnje = koledarTekem.filter((k) => !k.rezultat);
  const odigrane = koledarTekem.filter((k) => k.rezultat);
  const naslTekma = prihodnje.find((k) => k.datum >= danes)?.datum;
  const zadnjaTekma = odigrane.filter((k) => k.datum <= danes).at(-1)?.datum ?? odigrane.at(-1)?.datum;
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6 lg:hidden">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#5ce1d2]">{EKIPA}</p>
          <h1 className="mt-1 text-3xl font-extrabold">Ta teden</h1>
        </div>
        <h1 className="sr-only max-lg:hidden">Ta teden</h1>

        <div className="grid gap-5 lg:grid-cols-3">
          <Okvir naslov="Naslednji trening" povezava={{ href: "/treningi", naslov: "Vsi treningi" }}>
            <div data-izbira="naslednji" className="flex-1">
              {datirani.map((t) => (
                <article key={t.id} data-datum={t.id} hidden={t.id !== nasl} className="flex h-full flex-col rounded-2xl border border-blue-700/70 bg-blue-950/30 p-5">
                  <p className="text-xs font-semibold text-slate-300">
                    {t.datum} · {t.ura} · {t.trajanje} min
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug">{t.tema}</h3>
                  <p className="mt-2 flex-1 text-sm text-slate-400">{t.vaje.map((v) => v.naslov.split(" – ")[0].split(":")[0]).join(" · ")}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link href={`/treningi/${t.id}`} className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500">
                      Odpri načrt
                    </Link>
                    {PDF_TRENINGI[t.id] && (
                      <a href={PDF_TRENINGI[t.id]} target="_blank" rel="noreferrer" className="rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/10">
                        PDF ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
              <p data-prazno hidden={!!nasl} className="rounded-2xl border border-dashed border-slate-600 p-5 text-sm text-slate-400">
                Ni načrtovanega treninga – pošlji tedenski urnik.
              </p>
            </div>
          </Okvir>

          <Okvir naslov="Naslednja tekma" povezava={{ href: "/tekme", naslov: "Tekme" }}>
            <div data-izbira="naslednji" className="flex-1">
              {prihodnje.map((k) => (
                <div key={k.datum} data-datum={k.datum} hidden={k.datum !== naslTekma} className="h-full">
                  <TekmaKartica tekma={k} />
                </div>
              ))}
              <p data-prazno hidden={!!naslTekma} className="rounded-2xl border border-dashed border-slate-600 p-5 text-sm text-slate-400">
                Ni vnesene tekme.
              </p>
            </div>
          </Okvir>

          <Okvir naslov="Zadnja tekma" povezava={{ href: "/tekme", naslov: "Vse tekme" }}>
            <div data-izbira="zadnji" className="flex-1">
              {odigrane.map((k) => (
                <div key={k.datum} data-datum={k.datum} hidden={k.datum !== zadnjaTekma} className="h-full">
                  <TekmaKartica tekma={k} kratko />
                </div>
              ))}
              <p data-prazno hidden={!!zadnjaTekma} className="rounded-2xl border border-dashed border-slate-600 p-5 text-sm text-slate-400">
                Še ni odigrane tekme.
              </p>
            </div>
          </Okvir>
        </div>

        {tedenZdaj && (
          <section className="mt-8">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <h2 className="text-xl font-bold">
                Urnik · {tedenZdaj.od} – {tedenZdaj.do}
              </h2>
              <Link href="/urnik" className="text-sm text-blue-400 hover:underline">
                Celoten urnik →
              </Link>
            </div>
            <PregledTedna teden={tedenZdaj} kompakten />
          </section>
        )}

        <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["/nov-trening", "＋", "Nov trening"],
            ["/tekme", "⚑", "Vnos tekme"],
            ["/obremenitev", "⌁", "Obremenitev"],
            ["/ekipe", "♟", "Ekipe A / B / C"],
          ].map(([href, ikona, naslov]) => (
            <Link key={href} href={href} className="ploscica flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 p-4 font-semibold hover:border-blue-500">
              <span className="text-xl text-cyan-300" aria-hidden="true">{ikona}</span>
              {naslov}
            </Link>
          ))}
        </section>

        <details className="mt-10 rounded-2xl border border-slate-700 bg-slate-900/50 p-5">
          <summary className="cursor-pointer text-lg font-bold">Sistem, igralna identiteta in standardi</summary>
          <p className="mt-4 max-w-3xl text-slate-300">
            <strong className="text-white">{MOTO}</strong> {motoRazlaga}
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">Operativni sistem</h2>
                  <p className="text-sm text-slate-400">Enoten cikel odločanja – vsaka tekma določi poudarek naslednjega tedna.</p>
                </div>
                <span className="whitespace-nowrap rounded-lg border border-green-700 bg-green-950/50 px-2 py-1 text-[11px] font-bold tracking-wider text-green-300">MASTER {VERZIJA}</span>
              </div>
              <ol className="mt-4 divide-y divide-slate-800">
                {razvojniProces.map((f, i) => (
                  <li key={f.id} className="py-2.5">
                    <p className="text-sm font-bold">
                      <span className="mr-2 font-mono text-slate-500">{String(i + 1).padStart(2, "0")}</span>
                      {f.naslov}
                    </p>
                    <p className="text-xs text-slate-400">{f.opis}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <h2 className="text-xl font-bold">Igralna identiteta</h2>
              <p className="mt-2 text-slate-300">
                {identiteta[0]} {identiteta[1]}
              </p>
              <Igrisce />
              <p className="mt-2 text-xs text-slate-400">Principov Game Modela: {Object.keys(principiPoKodi).length}</p>
              <Link href="/game-model" className="mt-3 inline-block text-sm text-blue-400 hover:underline">
                Game Model →
              </Link>
            </div>
          </div>

          <h2 className="mt-10 text-2xl font-bold">Pot do 13. 3. 2027</h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-4">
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

          <h2 className="mt-10 text-2xl font-bold">Profesionalni standard</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stebri.map((s) => (
              <article key={s.naslov} className="flex flex-col rounded-2xl border border-slate-700 bg-slate-900 p-5">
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

          <div className="mt-10 grid gap-4 md:grid-cols-2">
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
          </div>
        </details>
        <ZaganjalnikSkripte koda={skriptaDanes} />
      </main>
    </>
  );
}
