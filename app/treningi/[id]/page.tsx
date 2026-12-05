import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import TakticniDiagram from "../../components/TakticniDiagram";
import { najdiTrening, treningi, DELI_TRENINGA, type Vaja } from "@/lib/treningi";
import { principiPoKodi } from "@/lib/game-model";
import { prioritete } from "@/lib/prioritete";
import { PDF_TRENINGI } from "@/lib/dokumenti";
import PdfGumb from "../../components/PdfGumb";
import { organizacijaSkupaj } from "@/lib/ekipe";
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

function Seznam({ naslov, items }: { naslov: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">{naslov}</h4>
      <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-200">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function VajaKartica({ v }: { v: Vaja }) {
  return (
    <section className="mt-10 break-inside-avoid rounded-2xl border border-slate-700 bg-slate-950/60 p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-2xl font-bold">
          <span className="mr-2 text-blue-400">{v.st}.</span>
          {v.naslov}
        </h3>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-sm">
          {v.del && <span className="mr-2 text-blue-300">{DELI_TRENINGA[v.del]}</span>}
          {v.zacetek}–{v.konec}
        </span>
      </div>
      <p className="mt-3 text-slate-200">
        <strong>Cilj:</strong> {v.cilj}
      </p>
      {v.kognitivniCilj && (
        <p className="mt-1 text-slate-200">
          <strong>Kognitivni / individualni cilj:</strong> {v.kognitivniCilj}
        </p>
      )}

      <div className="mt-5 grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <p className="text-sm"><strong>Prostor:</strong> {v.prostor}</p>
          <p className="text-sm"><strong>Organizacija:</strong> {v.igralci}</p>
          <p className="text-sm"><strong>Oprema:</strong> {v.oprema.join(", ")}</p>
          {v.intervali && <p className="text-sm"><strong>Intervali in odmori:</strong> {v.intervali}</p>}
          {v.zacetniPolozaji && <p className="text-sm"><strong>Začetni položaji:</strong> {v.zacetniPolozaji}</p>}
          {v.vloge && <p className="text-sm"><strong>Vloge igralcev:</strong> {v.vloge}</p>}
          {v.rotacije && <p className="text-sm"><strong>Rotacije in menjave vlog:</strong> {v.rotacije}</p>}
          <Seznam naslov="Potek" items={v.potek} />
          <Seznam naslov="Pravila in omejitve" items={v.pravila} />
          <Seznam naslov="Trenerske intervencije in poudarki" items={v.poudarki} />
          {v.napake && v.napake.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Najpogostejše napake → popravek</h4>
              <ul className="mt-1 space-y-1 text-sm text-slate-200">
                {v.napake.map((n) => (
                  <li key={n.napaka}>
                    <span className="text-red-300">✗ {n.napaka}</span> → {n.popravek}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {v.principi.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Taktični principi</h4>
              <div className="mt-1 flex flex-wrap gap-2">
                {v.principi.map((k) => (
                  <Link
                    key={k}
                    href={`/game-model#${k}`}
                    className="rounded-full border border-blue-700 px-2 py-0.5 text-xs text-blue-300 hover:bg-blue-900"
                  >
                    {k} – {principiPoKodi[k]?.naslov}
                  </Link>
                ))}
              </div>
            </div>
          )}
          <Seznam naslov="Zahtevnejša različica" items={v.progresija} />
          <Seznam naslov="Lažja različica" items={v.regresija} />
          <p className="text-sm"><strong>Povezava s tekmo:</strong> {v.povezavaSTekmo}</p>
        </div>
        {v.diagram && <TakticniDiagram d={v.diagram} id={`d${v.st}`} />}
      </div>

      {v.abc && (
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {(["A", "B", "C"] as const).map((k) => (
            <div key={k} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm">
              <span className="mr-2 rounded bg-blue-600 px-1.5 py-0.5 text-xs font-bold">{k}</span>
              {v.abc![k]}
            </div>
          ))}
        </div>
      )}
      {v.merila && v.merila.length > 0 && (
        <div className="mt-4 rounded-lg border border-green-800 bg-green-950/20 px-4 py-3">
          <Seznam naslov="Merila uspešnosti" items={v.merila} />
        </div>
      )}
    </section>
  );
}

export default async function TreningPage({ params }: PageProps<"/treningi/[id]">) {
  const t = najdiTrening((await params).id);
  if (!t) notFound();
  const prio = prioritete.find((p) => p.rang === t.prioriteta);
  const rz = razvojTreningov[t.id];
  const gp = glavniProblem(t);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm text-slate-400">
          <Link href="/treningi" className="text-blue-400 hover:underline">Treningi</Link>{t.sklop ? ` / ${t.sklop}` : ""} / {t.id}
        </p>
        <h1 className="mt-2 text-4xl font-bold">Trening – {t.datum}</h1>
        <p className="mt-2 text-lg text-slate-300">{t.tema}</p>
        <PdfGumb href={PDF_TRENINGI[t.id]} oznaka="PDF tega treninga" />

        <dl className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["Ura", t.ura],
            ["Trajanje", `${t.trajanje} min`],
            ["Lokacija", t.lokacija],
            ["Vreme", t.vreme],
            ["Igralci", t.igralci],
            ["Prioriteta", `${t.prioriteta} – ${prio?.naslov ?? ""}`],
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

        {t.ucniIzidi && (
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

        <div className="mt-4 rounded-xl border border-blue-800 bg-slate-900 p-5">
          <Seznam naslov="Skupni trening A + B + C (36 + 3)" items={organizacijaSkupaj} />
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Časovnica</h2>
          <ol className="mt-3 divide-y divide-slate-800 rounded-xl border border-slate-700">
            {t.vaje.map((v, i) => (
              <li key={v.st} className="flex gap-4 px-4 py-2 text-sm">
                <span className="w-28 shrink-0 font-mono text-slate-400">{v.zacetek}–{v.konec}</span>
                <span className="w-28 shrink-0 text-xs text-blue-300">{v.del && v.del !== t.vaje[i - 1]?.del ? DELI_TRENINGA[v.del] : ""}</span>
                <span>{v.naslov}</span>
              </li>
            ))}
          </ol>
        </section>

        {t.vaje.map((v) => (
          <VajaKartica key={v.st} v={v} />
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

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Training Quality Control – po treningu</h2>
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

        <section className="mt-10 rounded-xl border border-green-800 bg-green-950/20 p-5">
          <h2 className="text-2xl font-semibold">Evalvacija po treningu</h2>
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
          <p className="mt-3 text-xs text-slate-400">Zapis ostane pri trenerju (dnevnik); brez imen igralcev v skupnih dokumentih.</p>
        </section>
      </main>
    </>
  );
}
