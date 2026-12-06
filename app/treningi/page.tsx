import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { treningi } from "@/lib/treningi";
import { prioritete } from "@/lib/prioritete";
import { DRIVE_MAPA, PDF_PRIROCNIK_TRIKOTNIKI } from "@/lib/dokumenti";
import PdfGumb from "../components/PdfGumb";
import { koledarTekem } from "@/lib/tekme";
import TekmaKartica from "../components/TekmaKartica";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { SKLOP_PROGRAM, programTrikotniki } from "@/lib/program-trikotniki";

const skriptaIskanje = String.raw`
(function () {
  var v = document.getElementById("tr-isci"), f = document.getElementById("tr-sklop");
  if (!v || v.dataset.zagnano) return; v.dataset.zagnano = "1";
  function filtriraj() {
    var q = v.value.trim().toLowerCase(), s = f.value;
    document.querySelectorAll("[data-tr-sklop]").forEach(function (sek) {
      var vidnih = 0;
      sek.querySelectorAll("[data-tr-besedilo]").forEach(function (li) {
        var ok = (!s || sek.dataset.trSklop === s) && (!q || li.dataset.trBesedilo.indexOf(q) >= 0);
        li.hidden = !ok; if (ok) vidnih++;
      });
      sek.hidden = vidnih === 0;
    });
  }
  v.addEventListener("input", filtriraj); f.addEventListener("change", filtriraj);
})();
`;

export const metadata: Metadata = {
  title: `Treningi – ${IME_STRANI}`,
};

export default function TreningiPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold">Treningi in načrtovanje</h1>
            <p className="mt-1 text-sm text-slate-400">Faza DESIGN – {treningi.length} treningov, izpeljanih iz razvojnih prioritet. Vsak ima diagrame, časovnico in PDF.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <PdfGumb href={DRIVE_MAPA} oznaka="Vsi PDF-ji (mapa)" />
            <Link href="/nov-trening" className="mt-4 rounded-xl bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-500">＋ Nov trening</Link>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <input id="tr-isci" type="search" placeholder="Išči datum, temo ali vsebino …" className="min-w-64 flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" />
          <select id="tr-sklop" aria-label="Sklop" className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100">
            <option value="">Vsi treningi</option>
            {[...new Set(treningi.map((t) => t.sklop ?? "Ostalo"))].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        {[...new Set(treningi.map((t) => t.sklop ?? "Ostalo"))].map((sklop) => (
          <section key={sklop} data-tr-sklop={sklop} className="mt-10">
            <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#5ce1d2]">
              {sklop}
              <span className="h-px flex-1 bg-slate-800" />
            </h2>
            {sklop === SKLOP_PROGRAM && (
              <details className="mt-4 rounded-2xl border border-cyan-800/60 bg-cyan-950/20 p-5 text-sm text-slate-300">
                <summary className="cursor-pointer font-bold text-cyan-300">Cilj programa, zaporedje in principi (predloge brez datuma – termin po Urniku)</summary>
                <p className="mt-3">{programTrikotniki.cilj}</p>
                <p className="mt-2 text-slate-400">{programTrikotniki.zahteva}</p>
                <ol className="mt-3 flex flex-wrap gap-2">
                  {programTrikotniki.zaporedje.map((z, i) => (
                    <li key={z} className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1">
                      <span className="font-bold text-cyan-300">{i + 1}.</span> {z}
                    </li>
                  ))}
                </ol>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <ul className="space-y-1">
                    {programTrikotniki.principi.map(([n, o]) => (
                      <li key={n}><span className="font-semibold text-slate-100">{n}:</span> {o}</li>
                    ))}
                  </ul>
                  <ul className="space-y-1">
                    {programTrikotniki.pozicije.map(([n, o]) => (
                      <li key={n}><span className="font-semibold text-slate-100">{n}:</span> {o}</li>
                    ))}
                  </ul>
                </div>
                <p className="mt-3 text-amber-200">{programTrikotniki.poudarek}</p>
                <div className="mt-3">
                  <PdfGumb href={PDF_PRIROCNIK_TRIKOTNIKI} oznaka="Priročnik PDF (uvod + 4 treningi)" />
                </div>
              </details>
            )}
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {[
                ...treningi.filter((t) => (t.sklop ?? "Ostalo") === sklop).map((t) => ({ kljuc: t.id, t, tekma: undefined })),
                ...koledarTekem.filter((k) => k.sklop === sklop).map((k) => ({ kljuc: k.datum, t: undefined, tekma: k })),
              ]
                .sort((a, b) => a.kljuc.localeCompare(b.kljuc))
                .map(({ t, tekma }) =>
                  tekma ? (
                    <li key={`tekma-${tekma.datum}`} data-tr-besedilo={`${tekma.datum} ${tekma.dan} ${tekma.domaci} ${tekma.gostje} tekma`.toLowerCase()}>
                      <TekmaKartica tekma={tekma} kratko />
                    </li>
                  ) : t ? (
                    <li key={t.id} data-tr-besedilo={`${t.id} ${t.datum} ${t.tema} ${t.ciljTreninga} ${t.sklop ?? ""}`.toLowerCase()}>
                      <Link href={`/treningi/${t.id}`} className="flex h-full flex-col rounded-2xl border border-slate-700 bg-slate-900 p-5 hover:border-blue-500">
                        <div className="flex items-center justify-between gap-2">
                          <span className="cip-datum">{t.id}</span>
                          <span className="cip-oznaka">Prioriteta {t.prioriteta}</span>
                        </div>
                        <h3 className="mt-3 text-lg font-bold leading-snug">{t.tema}</h3>
                        <p className="mt-2 flex-1 text-sm text-slate-400">
                          {t.datum} · {t.trajanje} min · {t.lokacija}
                          <br />
                          <span className="text-blue-300">{prioritete.find((p) => p.rang === t.prioriteta)?.naslov}</span>
                        </p>
                        <span className="mt-4 self-start rounded-xl border border-slate-600 bg-slate-800/60 px-3 py-1.5 text-sm font-semibold">Odpri podrobnosti →</span>
                      </Link>
                    </li>
                  ) : null,
                )}
            </ul>
          </section>
        ))}
        <ZaganjalnikSkripte koda={skriptaIskanje} />
      </main>
    </>
  );
}
