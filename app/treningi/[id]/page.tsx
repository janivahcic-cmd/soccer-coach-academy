import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import { obdobjeIzId } from "@/lib/obdobja";
import { ObdobjeTrak } from "../../components/ObdobjeOznaka";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import VajaKartica, { Seznam } from "../../components/VajaKartica";
import RubrikaOgrevanja from "../../components/RubrikaOgrevanja";
import { najdiTrening, treningi, DELI_TRENINGA } from "@/lib/treningi";
import { prioritete, oznakaPrioritete } from "@/lib/prioritete";
import { PDF_TRENINGI, karticaZa } from "@/lib/dokumenti";
import { tedenCiklaZaTrening } from "@/lib/razvojni-cikel";
import { moduli } from "@/lib/moduli";
import PdfGumb from "../../components/PdfGumb";
import NaIgriscu from "../../components/NaIgriscu";
import HitriTrening from "./HitriTrening";
import { skriptaHitriTrening } from "../../components/hitri-trening-skripta";
import ZaganjalnikSkripte from "../../components/ZaganjalnikSkripte";
import { skriptaPdfPrenos } from "../../components/pdf-prenos";

const skriptaOcena = `document.querySelectorAll("[data-ocena-pr]").forEach(function (s) {
  if (s.dataset.ocenaZagnano) return; s.dataset.ocenaZagnano = "1";
  var stevec = s.querySelector("[data-ocena-stevec]");
  var imena = {}; s.querySelectorAll("input[type=radio]").forEach(function (r) { imena[r.name] = 1; });
  var vseh = Object.keys(imena).length;
  function osvezi() { stevec.textContent = s.querySelectorAll("input[type=radio]:checked").length + "/" + vseh; }
  var K = "ocene-treningov";
  function zapisi() {
    var SH = window.U15Shramba;
    if (!SH) return;
    var d = Object.assign({}, SH.dobi(K) || {});
    Object.keys(imena).forEach(function (n) { var c = s.querySelector("input[name='" + n + "']:checked"); if (c) d[n] = Number(c.value); else delete d[n]; });
    SH.nastavi(K, d);
  }
  s.addEventListener("change", function () { osvezi(); zapisi(); });
  s.querySelector("[data-ocena-ponastavi]").addEventListener("click", function () { s.querySelectorAll("input[type=radio]").forEach(function (r) { r.checked = false; }); osvezi(); zapisi(); });
  function preberi() {
    var SH = window.U15Shramba;
    if (SH) SH.nalozi(K).then(function (d) {
      d = d || {};
      Object.keys(imena).forEach(function (n) { if (d[n]) { var r = s.querySelector("input[name='" + n + "'][value='" + d[n] + "']"); if (r) r.checked = true; } });
      osvezi();
    });
  }
  if (document.readyState === "complete") preberi(); else window.addEventListener("load", preberi);
  osvezi();
});`;
import { organizacijaSkupaj } from "@/lib/ekipe";
import { verigaTreninga, vprasanjaTreninga, OPOMBA_NEPOSREDNO } from "@/lib/veriga-treninga";
import { PODROCJA, razvojTreningov, trendi } from "@/lib/razvoj";
import { kontekstPreveri, glavniProblem, evalvacijaPolja, evalvacijaIzidi } from "@/lib/protokol83";

export const dynamicParams = false;

export function generateStaticParams() {
  return treningi.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/treningi/[id]">): Promise<Metadata> {
  const t = najdiTrening((await params).id);
  return { title: t ? `Trening ${t.datum} – ${IME_STRANI}` : "Trening" };
}


export default async function TreningPage({ params }: PageProps<"/treningi/[id]">) {
  const t = najdiTrening((await params).id);
  if (!t) notFound();
  const cikel = tedenCiklaZaTrening(t.id);
  const prio = prioritete.find((p) => p.rang === t.prioriteta);
  const rz = razvojTreningov[t.id];
  const gp = glavniProblem(t);
  const veriga = verigaTreninga(t);
  // Prejšnji / naslednji: datirani po datumu, predloge znotraj svojega sklopa.
  const niz = /^\d{4}-\d{2}-\d{2}$/.test(t.id) ? treningi.filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x.id)).sort((a, b) => a.id.localeCompare(b.id)) : treningi.filter((x) => x.sklop === t.sklop);
  const ix = niz.findIndex((x) => x.id === t.id);
  const prej = niz[ix - 1];
  const nasl = niz[ix + 1];
  const sidroVaje = (st: number) => `${t.id}-vaja-${st}`;

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm text-slate-400">
          <Link href="/treningi" className="text-blue-400 hover:underline">Treningi</Link>{t.sklop ? ` / ${t.sklop}` : ""} / {t.id}
        </p>
        <h1 className="mt-2 text-4xl font-bold">Trening – {t.datum}</h1>
        <p className="mt-2 text-lg text-slate-300">{t.tema}</p>
        {obdobjeIzId(t.id) && <ObdobjeTrak o={obdobjeIzId(t.id)!} />}
        <HitriTrening t={t} prej={/^\d{4}-\d{2}-\d{2}/.test(t.id) ? treningi.map((x) => x.id.slice(0, 10)).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d < t.id.slice(0, 10)).sort().pop() : undefined} />
        <ZaganjalnikSkripte koda={skriptaHitriTrening} />
        {cikel && (
          <a
            href={`/moduli#${cikel.modul ?? "razvojni-cikel"}`}
            className="mt-3 inline-flex flex-wrap items-center gap-2 rounded-lg border border-cyan-700/70 bg-cyan-950/40 px-3 py-1.5 text-sm hover:border-cyan-400"
          >
            <span className="font-bold text-cyan-300">Razvojni cikel · {cikel.teden}</span>
            <span className="text-slate-200">
              {cikel.modul ? `Modul ${moduli.findIndex((m) => m.id === cikel.modul) + 1}: ${moduli.find((m) => m.id === cikel.modul)?.naslov}` : "Integracija modulov 1–3"}
            </span>
          </a>
        )}
        <div className="flex flex-wrap gap-2">
          <PdfGumb href={PDF_TRENINGI[t.id]} oznaka="PDF tega treninga" ime={`trening-${t.id}.pdf`} id={`pdf-trening-${t.id}`} />
          <ZaganjalnikSkripte koda={skriptaPdfPrenos} />
          <PdfGumb href={karticaZa(t.id)?.href} oznaka="Kartica za igrišče (1 list)" />
          <NaIgriscu t={t} />
        </div>
        <nav aria-label="Vaje" className="mt-4 flex flex-wrap gap-2 print:hidden">
          {t.vaje.map((v) => (
            <a key={v.st} href={`#${sidroVaje(v.st)}`} className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-sm hover:border-blue-500">
              <span className="font-mono text-xs text-slate-400">{v.zacetek}</span> {v.st}. {v.naslov.split(" – ")[0].split(":")[0]}
            </a>
          ))}
        </nav>
        <nav aria-label="Sosednja treninga" className="mt-3 flex flex-wrap justify-between gap-2 text-sm print:hidden">
          {prej ? <Link href={`/treningi/${prej.id}`} className="text-blue-400 hover:underline">← {prej.datum}</Link> : <span />}
          {nasl && <Link href={`/treningi/${nasl.id}`} className="text-blue-400 hover:underline">{nasl.datum} →</Link>}
        </nav>

        <dl className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["Ura", t.ura],
            ["Trajanje", `${t.trajanje} min`],
            ["Lokacija", t.lokacija],
            ["Vreme", t.vreme],
            ["Igralci", t.igralci],
            ["Prioriteta", `${oznakaPrioritete(t.prioriteta)} – ${prio?.naslov ?? ""}`],
          ].map(([o, v]) => (
            <div key={o} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2">
              <dt className="text-xs uppercase text-slate-400">{o}</dt>
              <dd className="text-sm font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 rounded-xl border border-blue-800 bg-blue-950/40 p-5">
          🎯 <strong>Cilj treninga:</strong> {t.ciljTreninga}
        </p>

        {veriga ? (
          <section id={`veriga-${t.id}`} className="mt-4 rounded-xl border border-green-800 bg-green-950/20 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-green-300">Veriga treninga: igra → prepoznaj → odločitev → izvedba → tekma</p>
            <ol className="mt-2 grid gap-2 md:grid-cols-5">
              {veriga.map((k) => (
                <li key={k.st} className="rounded-lg border border-green-900 bg-slate-950/50 p-3 text-sm">
                  <p className="text-xs font-bold text-green-300">{k.st} · {k.naslov}</p>
                  <p className="mt-1 text-slate-200">{k.besedilo}</p>
                </li>
              ))}
            </ol>
            <details id={`proti-golu-${t.id}`} className="mt-3 text-sm">
              <summary className="cursor-pointer font-semibold text-slate-200">Usmerjena igra – 6 vprašanj za ta trening (po temi tedna)</summary>
              <ul className="mt-2 grid gap-1 md:grid-cols-2">
                {vprasanjaTreninga(t).map((q) => (
                  <li key={q}><label className="flex cursor-pointer items-start gap-2"><input type="checkbox" className="mt-1 accent-green-400" />{q}</label></li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-slate-400">{OPOMBA_NEPOSREDNO}</p>
            </details>
          </section>
        ) : t.ucniIzidi && (
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              ["1 · KAJ se naučimo", t.ucniIzidi.kaj],
              ["2 · Katero ODLOČITEV izboljšamo", t.ucniIzidi.odlocitev],
              ["3 · KAKO preverimo prenos v tekmo", t.ucniIzidi.prenos],
            ].map(([n, b]) => (
              <div key={n} className="rounded-xl border border-green-800 bg-green-950/20 p-4 text-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-green-300">{n}</p>
                <p className="mt-1 text-slate-200">{b}</p>
              </div>
            ))}
          </div>
        )}

        {t.ogrevanje && (
          <div className="mt-6">
            <RubrikaOgrevanja o={t.ogrevanje} id={`ogr-${t.id}`}>
              <div id={sidroVaje(t.vaje[0].st)} className="scroll-mt-4"><VajaKartica v={t.vaje[0]} /></div>
            </RubrikaOgrevanja>
          </div>
        )}

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Časovnica</h2>
          <ol className="mt-3 divide-y divide-slate-800 rounded-xl border border-slate-700">
            {t.vaje.map((v, i) => (
              <li key={v.st} className="flex gap-2 sm:gap-4 px-3 sm:px-4 py-2 text-sm">
                <span className="w-20 sm:w-28 shrink-0 font-mono text-slate-400">{v.zacetek}–{v.konec}</span>
                <span className="w-16 sm:w-28 shrink-0 text-xs text-blue-300">{v.del && v.del !== t.vaje[i - 1]?.del ? DELI_TRENINGA[v.del] : ""}</span>
                <a href={`#${sidroVaje(v.st)}`} className="min-w-0 break-words hover:text-blue-300 hover:underline">{v.naslov}</a>
              </li>
            ))}
          </ol>
        </section>

        {t.ogrevanje && <h2 className="mt-10 text-2xl font-semibold">Vaje</h2>}
        {t.vaje.filter((v, i) => !(t.ogrevanje && i === 0)).map((v) => (
          <div key={v.st} id={sidroVaje(v.st)} className={`scroll-mt-4 ${obdobjeIzId(t.id) ? `border-l-4 pl-3 ${obdobjeIzId(t.id)!.rob}` : ""}`}>
            <VajaKartica v={v} />
          </div>
        ))}

        {t.vratarji && (
          <section className="mt-10 break-inside-avoid rounded-2xl border border-yellow-700 bg-yellow-950/20 p-6">
            <h2 className="text-2xl font-semibold text-yellow-300">🧤 Vratarji (3) – trener vratarjev</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-200">
              {t.vratarji.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </section>
        )}

        <details className="mt-10 rounded-2xl border border-slate-700 bg-slate-900/40 p-5">
          <summary className="cursor-pointer text-lg font-semibold">Ozadje in priprava: glavni problem, razvoj igralca, kontekst, predpostavke</summary>
        <section className="mt-4 rounded-xl border border-orange-800 bg-orange-950/20 p-5">
          <h2 className="text-lg font-semibold text-orange-200">🔎 Glavni problem</h2>
          <p className="mt-1 text-sm">
            <strong className="text-orange-200">Faza:</strong> {gp.faza} · <strong className="text-orange-200">Problem:</strong> {gp.problem}
          </p>
          <div className="mt-3 grid gap-3 text-sm md:grid-cols-3">
            <p><strong className="text-orange-200">Opažanje:</strong> {gp.opazanje}</p>
            <p><strong className="text-orange-200">Dokaz:</strong> {gp.dokaz}</p>
            <p><strong className="text-orange-200">Razlaga:</strong> {gp.razlaga}</p>
          </div>
        </section>

        {rz && (
          <section className="mt-4 rounded-xl border border-purple-800 bg-purple-950/20 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-semibold text-purple-200">🌱 Razvoj igralca</h2>
              <Link href="/razvoj" className="text-sm text-blue-400 hover:underline">Razvoj igralcev →</Link>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {PODROCJA.filter((p) => rz.fokus[p.koda]).map((p) => (
                <span key={p.koda} className={`rounded-full px-2 py-0.5 text-xs ${rz.fokus[p.koda] === 3 ? "bg-purple-500 font-bold text-white" : rz.fokus[p.koda] === 2 ? "bg-purple-800 text-purple-100" : "bg-purple-950 text-purple-300"}`}>
                  {p.naslov} {"●".repeat(rz.fokus[p.koda]!)}
                </span>
              ))}
            </div>
            <div className="mt-3 grid gap-3 text-sm md:grid-cols-3">
              <p><strong className="text-purple-200">Izziv dneva:</strong> {rz.izziv}</p>
              <div>
                <strong className="text-purple-200">Opazuj (IDP, 3–4 igralci):</strong>
                <ul className="mt-1 list-disc pl-5">
                  {rz.opazuj.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
              <p><strong className="text-purple-200">Glas igralca:</strong> {rz.glasIgralca}</p>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Trendi:{" "}
              {rz.trendi.map((id, i) => (
                <span key={id}>
                  {i > 0 && " · "}
                  {trendi.find((x) => x.id === id)?.naslov}
                </span>
              ))}
            </p>
          </section>
        )}

        <div className="mt-6 rounded-xl border border-amber-500 bg-amber-950/20 p-5">
          <Seznam naslov="✅ Potrditev konteksta pred treningom" items={kontekstPreveri(t)} />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-amber-700 bg-amber-950/30 p-5">
            <Seznam naslov="Predpostavke (preveri)" items={t.predpostavke} />
          </div>
          <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
            <Seznam naslov="Organizacija in hladno vreme" items={t.posebnosti} />
          </div>
        </div>

        {!t.igralci.startsWith("31") && (
          <div className="mt-4 rounded-xl border border-blue-800 bg-slate-900 p-5">
            <Seznam naslov="Skupni trening A + B + C (36 + 3)" items={organizacijaSkupaj} />
          </div>
        )}

        </details>

        <details className="mt-4 rounded-2xl border border-green-800 bg-green-950/10 p-5">
          <summary className="cursor-pointer text-lg font-semibold">Po treningu: kontrola kakovosti, evalvacija in ocena</summary>
        <section className="mt-4">
          <h2 className="text-xl font-semibold">Kontrola kakovosti</h2>
          <table className="mt-4 w-full text-left text-sm">
            <thead className="text-slate-400">
              <tr>
                <th className="py-2 pr-4">Kriterij</th>
                <th className="py-2 pr-4">Cilj</th>
                <th className="py-2">Ocena 1–5</th>
              </tr>
            </thead>
            <tbody>
              {t.kontrolaKakovosti.map((k) => (
                <tr key={k.kriterij} className="border-t border-slate-800 align-top">
                  <td className="py-2 pr-4 font-medium">{k.kriterij}</td>
                  <td className="py-2 pr-4 text-slate-300">{k.cilj}</td>
                  <td className="py-2 text-slate-500">☐ ☐ ☐ ☐ ☐</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-6 rounded-xl border border-green-800 bg-green-950/20 p-5">
          <h2 className="text-xl font-semibold">Evalvacija po treningu</h2>
          <h3 className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Učni izidi – doseženo / delno / ne</h3>
          <ul className="mt-1 space-y-1 text-sm text-slate-200">
            {evalvacijaIzidi(t).map((i) => (
              <li key={i}>☐ ☐ ☐ &nbsp;{i}</li>
            ))}
          </ul>
          <ul className="mt-3 list-disc space-y-0.5 pl-5 text-sm text-slate-200">
            {evalvacijaPolja.map((p) => (
              <li key={p.kratko}>{p.vprasanje}</li>
            ))}
          </ul>
          {t.ocenjevanje && (
            <div id={`${t.id}-ocena`} data-ocena-pr="" className="mt-5 scroll-mt-20 rounded-lg border border-slate-700 bg-slate-950/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Ocena izvedbe principov ({t.ocenaDo === 5 ? "1 = nezadostno, 3 = delno uspešno, 5 = dosledno in kakovostno" : "1 = nezadostno, 2 = v razvoju, 3 = dobro"})</h3>
                <span className="flex items-center gap-3 text-sm">
                  Ocenjeni kriteriji <span data-ocena-stevec="" className="cip-datum text-sm">0/{t.ocenjevanje.length}</span>
                  <button type="button" data-ocena-ponastavi="" className="rounded-lg border border-slate-600 px-3 py-1 text-xs hover:border-blue-400 print:hidden">Ponastavi ocenjevanje</button>
                </span>
              </div>
              <ol className="mt-3 space-y-2 text-sm">
                {t.ocenjevanje.map((k, i) => (
                  <li key={k} className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-2">
                    <span>{i + 1}. {k}</span>
                    <span className="flex gap-1">
                      {(t.ocenaDo === 5 ? [1, 2, 3, 4, 5] : [1, 2, 3]).map((o) => (
                        <label key={o} className="cursor-pointer">
                          <input type="radio" name={`oc-${t.id}-${i}`} value={o} className="peer sr-only" />
                          <span className="inline-block w-9 rounded-md border border-slate-600 py-1 text-center peer-checked:border-cyan-400 peer-checked:bg-cyan-900 peer-checked:text-white">{o}</span>
                        </label>
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {t.ocenjevanje && <p className="mt-2 text-xs text-slate-400">Ocene se shranijo v tvojo zasebno shrambo (<span data-shramba-stanje="">…</span>).</p>}
          <p className="mt-3 text-xs text-slate-400">Zapis ostane pri trenerju (dnevnik); brez imen igralcev v skupnih dokumentih.</p>
        </section>
        </details>
        {t.ocenjevanje && <ZaganjalnikSkripte koda={skriptaOcena} />}
      </main>
    </>
  );
}
