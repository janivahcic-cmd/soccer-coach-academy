import type { Metadata } from "next";
import Link from "next/link";
import { IME_STRANI } from "@/lib/sistem";
import Navbar from "../../components/Navbar";
import PdfGumb from "../../components/PdfGumb";
import { ARHIV_PROGRAMI, ARHIV_PROGRAMI_JULIJ, CRUYFF, PRITISK, ARHIV_TEDNI, arhivTreningov, knjiznicaVaj } from "@/lib/arhiv";

export const metadata: Metadata = {
  title: `Pretekli treningi in knjižnica vaj – ${IME_STRANI}`,
};

const slug = (x: string) =>
  x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const fmt = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `${Number(d)}. ${Number(m)}. ${y}`;
};

export default function ArhivPage() {
  const steviloVaj = knjiznicaVaj.reduce((s, g) => s + g.vaje.length, 0);
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Link href="/treningi" className="text-sm text-blue-400 hover:underline">← Treningi</Link>
        <h1 className="mt-2 text-3xl font-extrabold">Pretekli treningi in knjižnica vaj</h1>
        <p className="mt-1 text-sm text-slate-400">
          {arhivTreningov.length} treningov (avg.–okt. 2026), tedenski načrti, programi in {steviloVaj} vaj iz tvojih map na Drive. PDF-ji ostanejo v izvirnih mapah.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {ARHIV_PROGRAMI.map((p) => <PdfGumb key={p.href} href={p.href} oznaka={p.oznaka} />)}
        </div>

        <nav className="mt-6 flex flex-wrap gap-2 text-sm">
          <a href="#arhiv-treningi" className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-blue-500">Treningi</a>
          <a href="#arhiv-tedni" className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-blue-500">Tedenski načrti</a>
          <a href="#arhiv-programi" className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-blue-500">Programi (julij)</a>
          <a href="#arhiv-cruyff" className="rounded-lg border border-amber-600 bg-amber-950/30 px-3 py-1.5 font-semibold text-amber-200 hover:border-amber-400">★ Cruyffov načrt</a>
          <a href="#arhiv-pritisk" className="rounded-lg border border-rose-600 bg-rose-950/30 px-3 py-1.5 font-semibold text-rose-200 hover:border-rose-400">◆ Igra pod pritiskom</a>
          {knjiznicaVaj.map((g) => (
            <a key={g.skupina} href={`#arhiv-vaje-${slug(g.skupina)}`} className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-blue-500">{g.skupina}</a>
          ))}
        </nav>

        <section id="arhiv-treningi" className="mt-10">
          <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#5ce1d2]">
            Pretekli treningi <span className="h-px flex-1 bg-slate-800" />
          </h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {arhivTreningov.map((t) => (
              <li key={t.datum + t.tema} id={`arhiv-t-${t.datum}${t.oznaka?.startsWith("skupina B") && arhivTreningov.filter((x) => x.datum === t.datum).length > 1 ? "-b" : ""}`} className="rounded-xl border border-slate-700 bg-slate-900 p-4">
                <details>
                  <summary className="cursor-pointer list-none">
                    <span className="text-xs font-semibold text-slate-400">
                      {t.dan} {fmt(t.datum)} · {t.kraj} · {t.trajanje} min{t.oznaka ? ` · ${t.oznaka}` : ""}
                    </span>
                    {t.nacrt && <span className="ml-2 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-slate-400">iz tedenskega načrta</span>}
                    <span className="mt-1 block font-semibold leading-snug">{t.tema}</span>
                  </summary>
                  <ol className="mt-3 space-y-1 text-sm text-slate-300">
                    {t.deli.map(([v, min], i) => (
                      <li key={i} className="flex gap-2">
                        <span className="w-10 shrink-0 text-right text-slate-500">{min}′</span>
                        <span>{v}</span>
                      </li>
                    ))}
                  </ol>
                </details>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <a href={t.pdf} target="_blank" rel="noreferrer" className="rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white hover:bg-blue-500">PDF</a>
                  {t.dodatni?.map((d) => (
                    <a key={d.href} href={d.href} target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-3 py-1.5 hover:bg-white/10">{d.oznaka}</a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="arhiv-tedni" className="mt-12">
          <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#5ce1d2]">
            Tedenski načrti <span className="h-px flex-1 bg-slate-800" />
          </h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {ARHIV_TEDNI.map((g) => (
              <div key={g.skupina} className="rounded-xl border border-slate-700 bg-slate-900 p-4">
                <h3 className="text-sm font-semibold text-slate-100">{g.skupina}</h3>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {g.tedni.map((t) => (
                    <li key={t.href + t.tema} className="flex gap-2">
                      <span className="w-24 shrink-0 text-xs text-slate-500">{t.obdobje}</span>
                      <a href={t.href} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-blue-300 hover:underline">{t.tema}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="arhiv-programi" className="mt-12">
          <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#5ce1d2]">
            Programi in vsebinski sklopi (julij 2026) <span className="h-px flex-1 bg-slate-800" />
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {ARHIV_PROGRAMI_JULIJ.map((p) => <PdfGumb key={p.href} href={p.href} oznaka={p.oznaka} />)}
          </div>
        </section>

        <h2 className="mt-14 text-2xl font-extrabold">Knjižnica vaj</h2>
        <div id="arhiv-cruyff" className="mt-4 rounded-2xl border border-amber-700/50 bg-amber-950/20 p-5 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-amber-200">Cruyffov načrt – 3 treningi – vaje C1–C10 so takoj spodaj</h3>
            <PdfGumb href={CRUYFF.pdf} oznaka="Izvirnik (Drive)" />
          </div>
          <p className="mt-2 text-slate-300">{CRUYFF.poudarek}</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {CRUYFF.treningi.map((t) => (
              <div key={t.naslov} className="rounded-lg border border-slate-700 bg-slate-900 p-3">
                <p className="font-semibold text-slate-100">{t.naslov}</p>
                <ol className="mt-1 list-decimal pl-5 text-slate-300">{t.vaje.map((v) => <li key={v}>{v}</li>)}</ol>
              </div>
            ))}
          </div>
        </div>
        <div id="arhiv-pritisk" className="mt-6 rounded-2xl border border-rose-700/50 bg-rose-950/20 p-5 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-rose-200">Igra pod pritiskom – katalog 9 vaj (V1–V9) – opisi vaj so spodaj</h3>
            <PdfGumb href={PRITISK.pdf} oznaka="Katalog s skicami (Drive)" />
          </div>
          <p className="mt-2 text-slate-300">{PRITISK.cilj}</p>
          <p className="mt-1 text-xs text-slate-400">{PRITISK.prostor}</p>
          <ul className="mt-3 grid gap-2 md:grid-cols-3">
            {PRITISK.kljuci.map((k) => <li key={k} className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-200">{k}</li>)}
          </ul>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-400"><tr><th className="py-1 pr-2">Vaja</th><th className="pr-2">Stopnja</th><th className="pr-2">Dotiki</th><th className="pr-2">Pravilo, ki dviga pritisk</th><th>Dan</th></tr></thead>
              <tbody>
                {PRITISK.lestvica.map(([k, n, st, d, pr, dan]) => (
                  <tr key={k} className="border-t border-slate-800 text-slate-300">
                    <td className="py-1 pr-2"><span className="font-semibold text-rose-200">{k}</span> {n}</td><td className="pr-2">{st}</td><td className="pr-2">{d}</td><td className="pr-2">{pr}</td><td>{dan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {PRITISK.treningi.map((t) => (
              <div key={t.naslov} className="rounded-lg border border-slate-700 bg-slate-900 p-3">
                <p className="font-semibold text-slate-100">{t.naslov}</p>
                <ol className="mt-1 list-decimal pl-5 text-slate-300">{t.vaje.map((v) => <li key={v}>{v}</li>)}</ol>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Klici trenerja</p>
          <ul className="mt-1 flex flex-wrap gap-2 text-xs">
            {PRITISK.klici.map(([k, o]) => <li key={k} className="rounded bg-rose-900/30 px-2 py-0.5 text-rose-100">{k} <span className="text-slate-400">– {o}</span></li>)}
          </ul>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-400">{PRITISK.opombe.map((o) => <li key={o}>{o}</li>)}</ul>
        </div>
        {knjiznicaVaj.map((g) => (
          <section key={g.skupina} id={`arhiv-vaje-${slug(g.skupina)}`} className="mt-12">
            <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#5ce1d2]">
              {g.skupina} <span className="h-px flex-1 bg-slate-800" />
            </h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {g.vaje.map((v) => (
                <li key={v.naslov} className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm">
                  <h3 className="font-semibold text-slate-100">{v.naslov}</h3>
                  <p className="mt-1 text-xs text-slate-400">{v.prostor} · {v.doza}</p>
                  <p className="mt-2 text-slate-300">{v.opis}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5 text-xs">
                    {v.poudarki.map((p) => <li key={p} className="rounded bg-amber-900/30 px-2 py-0.5 text-amber-200">{p}</li>)}
                  </ul>
                  {v.iz.length > 0 && <p className="mt-2 text-xs text-slate-500">
                    Iz treningov:{" "}
                    {v.iz.map((d, i) => (
                      <span key={d}>{i > 0 && ", "}<a href={`#arhiv-t-${d}`} className="text-blue-400 hover:underline">{fmt(d)}</a></span>
                    ))}
                  </p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}
