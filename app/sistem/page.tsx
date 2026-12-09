import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import {
  nacrtovanjeBlokov,
  razvojniPoudarek,
  CILJ_EKIPE,
  EKIPA,
  VERZIJA,
  VERZIJA_ANALIZE,
  kontekst,
  modelABC,
  nacinSodelovanja,
  osrednjeVodilo,
  igralniModel,
  pozicijskaIgra,
  razvojnaPodrocja,
  elementiOcene,
  ucniIzidiVprasanja,
  kontrolaPredOddajo,
  kakovostTrenerja,
  koncnoNacelo,
  strukturaVaje,
  masterPodrocja,
  razvojniProces,
  temeljnoNacelo,
  IME_STRANI,
  tedenskiCikel,
  posebnaPravilaTedna,
  pravilaABC,
  protokol83,
} from "@/lib/sistem";

export const metadata: Metadata = {
  title: `Sistem razvoja ${VERZIJA} – ${IME_STRANI}`,
  description: `MASTER PROMPT ${VERZIJA} in modul ANALIZA TEKME ${VERZIJA_ANALIZE} za ${EKIPA}`,
};

export default function SistemPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm uppercase tracking-widest text-blue-400">{EKIPA}</p>
        <h1 className="mt-2 text-4xl font-bold">Enoten razvojni sistem</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          MASTER PROMPT {VERZIJA} (napredno nogometno trenerstvo in sistem razvoja igralcev) je glavni sistem. ANALIZA TEKME {VERZIJA_ANALIZE} je njegov
          specializirani analitični modul. Ni dveh ločenih sistemov, ampak en povezan
          razvojni proces.
        </p>

        <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {kontekst.map((k) => (
            <div key={k.oznaka} className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3">
              <dt className="text-xs uppercase tracking-wide text-slate-400">{k.oznaka}</dt>
              <dd className="mt-1 font-medium">{k.vrednost}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 rounded-xl border border-blue-800 bg-blue-950/40 p-5 text-lg font-medium">
          🎯 {CILJ_EKIPE}
        </p>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Razvoj nogometne inteligence</h2>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold">
            {osrednjeVodilo.map((k, i) => (
              <span key={k} className="flex items-center gap-2">
                <span className="rounded-full bg-blue-900/60 px-3 py-1 text-blue-100">{k}</span>
                {i < osrednjeVodilo.length - 1 && <span className="text-blue-400">→</span>}
              </span>
            ))}
          </p>
          <p className="mt-3 max-w-3xl text-sm text-slate-300">
            Vsak trening mora izboljševati sposobnost igralca, da v realni nogometni situaciji pravilno zazna
            informacije, sprejme racionalno odločitev in jo kakovostno izvede.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Temeljno načelo dela</h2>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            {temeljnoNacelo.map((k, i) => (
              <span key={k} className="flex items-center gap-2">
                <span className="rounded-full border border-slate-600 px-3 py-1">{k}</span>
                {i < temeljnoNacelo.length - 1 && <span className="text-blue-400">→</span>}
              </span>
            ))}
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Razvojni cikel</h2>
          <p className="mt-2 text-slate-400">
            Od razumevanja igre do izboljšanja igralca in ekipe.
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {razvojniProces.map((faza, i) => (
              <li
                key={faza.id}
                className="rounded-xl border border-slate-700 bg-slate-900 p-4"
              >
                <span className="text-xs text-slate-400">{i + 1}</span>
                <h3 className="font-bold tracking-wide text-blue-300">{faza.naslov}</h3>
                <p className="mt-2 text-sm">{faza.opis}</p>
                <p className="mt-3 text-xs text-slate-400">{faza.modul}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-slate-400">
            MASTER PROMPT {VERZIJA} ni predloga za mehansko kopiranje, ampak strokovni sistem
            odločanja. ↻ PRILAGODI zapre krog: ugotovitve se vrnejo v MASTER PROMPT {VERZIJA} in začne se
            novo opazovanje.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">MASTER PROMPT {VERZIJA} – {masterPodrocja.length} poglavij</h2>
          <p className="mt-2 text-sm text-slate-400">Povzetek. Celotno besedilo in Priloga A (stalni kontekst ekipe, A/B/C, biološka zrelost, tedenski cikel) sta v prompts/master-prompt-{VERZIJA}.md.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {masterPodrocja.map((p) => (
              <article
                key={p.id}
                className="rounded-xl border border-slate-700 bg-slate-900 p-5"
              >
                <h3 className="font-semibold">{p.naslov}</h3>
                <p className="mt-2 text-sm text-slate-400">{p.opis}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Operativni protokol {VERZIJA} – obvezno zaporedje</h2>
          <p className="mt-2 text-sm text-slate-400">Pogl. 7: vsak trening, analiza in predlog gre skozi teh devet korakov.</p>
          <ol className="mt-4 grid gap-3 md:grid-cols-3">
            {protokol83.map((k, i) => (
              <li key={k.korak} className="rounded-xl border border-blue-800 bg-slate-900 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-300">
                  {i + 1}. {k.korak}
                </p>
                <p className="mt-1 text-sm text-slate-300">{k.opis}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Igralni model – štiri faze</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {igralniModel.map((f) => (
              <article key={f.faza} className="rounded-xl border border-slate-700 bg-slate-900 p-4">
                <h3 className="font-semibold text-blue-300">{f.faza}</h3>
                <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm text-slate-300">
                  {f.vsebine.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Podrobni principi (N1–N8, O1–O6, prehodi) so na strani{" "}
            <Link href="/game-model" className="text-blue-400 hover:underline">Model igre</Link>; trenutni poudarek na strani{" "}
            <Link href="/prioritete" className="text-blue-400 hover:underline">Prioritete</Link>.
          </p>
        </section>

        <section id="pozicijska-igra" className="mt-12 rounded-2xl border border-cyan-800/60 bg-slate-900 p-6">
          <h2 className="text-2xl font-semibold">Priloga B – Pozicijska igra</h2>
          <p className="mt-2 text-slate-300">{pozicijskaIgra.bistvo}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pozicijskaIgra.prednosti.map((p) => (
              <div key={p.naslov} className="rounded-xl border border-slate-700 bg-slate-950/60 p-3">
                <p className="font-semibold text-cyan-300">{p.naslov} prednost</p>
                <p className="mt-1 text-sm text-slate-300">{p.opis}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {([
              ["Pozicijska pravila", pozicijskaIgra.pravila],
              ["Gradnja od zadaj", pozicijskaIgra.gradnja],
              ["Uporaba v načrtovanju", pozicijskaIgra.nacrtovanje],
            ] as [string, string[]][]).map(([n, t]) => (
              <div key={n}>
                <h3 className="font-semibold text-blue-300">{n}</h3>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-300">
                  {t.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-400">
            Predloga treninga:{" "}
            <Link href={`/treningi/${pozicijskaIgra.predloga}`} className="text-blue-400 hover:underline">Pozicijska igra – gradnja, pet koridorjev, polprostori (75 min)</Link>
            {" "}· povezan modul:{" "}
            <Link href="/moduli#lazna-9" className="text-blue-400 hover:underline">Lažna 9</Link>.
          </p>
        </section>

        <section id="razvojni-poudarek" className="mt-12 rounded-2xl border border-amber-700/60 bg-slate-900 p-6">
          <h2 className="text-2xl font-semibold">Priloga D – Glavni razvojni poudarek</h2>
          <p className="mt-2 text-slate-300">Določil trener 7. 12. 2026: vsak teden torek – zadnja linija, sreda – vezna trojka; prioritete 1–3 se vgrajujejo vanju.</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {razvojniPoudarek.map((r) => (
              <div key={r.modul} className="rounded-xl border border-slate-700 bg-slate-950/60 p-4">
                <h3 className="font-semibold text-amber-300">{r.naslov}</h3>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-300">
                  {r.tocke.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <Link href={`/moduli#${r.modul}`} className="mt-2 inline-block text-sm text-blue-400 hover:underline">Razvojni modul →</Link>
              </div>
            ))}
          </div>
        </section>

        <section id="nacrtovanje-blokov" className="mt-12 rounded-2xl border border-emerald-800/60 bg-slate-900 p-6">
          <h2 className="text-2xl font-semibold">Priloga C – Načrtovanje po blokih</h2>
          <p className="mt-2 text-slate-300">{nacrtovanjeBlokov.bistvo}</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {([
              ["Pravila", nacrtovanjeBlokov.pravila],
              ["Naš teden", nacrtovanjeBlokov.teden],
            ] as [string, string[]][]).map(([n, t]) => (
              <div key={n}>
                <h3 className="font-semibold text-emerald-300">{n}</h3>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-slate-300">
                  {t.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-400">
            Matrika s štetjem:{" "}
            <Link href="/prioritete#matrika" className="text-blue-400 hover:underline">Prioritete → Matrika 12 blokov</Link>
            {" "}· prvi protiblok k A1:{" "}
            <Link href={`/treningi/${nacrtovanjeBlokov.predloga}`} className="text-blue-400 hover:underline">Visok pritisk D3 (70 min)</Link>.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Razvojni program U-15 in ocenjevanje igralcev</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {razvojnaPodrocja.map((r) => (
              <div key={r.koda} className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm">
                <span className="mr-2 rounded bg-blue-600 px-1.5 py-0.5 text-xs font-bold">{r.koda}</span>
                <strong>{r.naslov}</strong>
                <p className="mt-1 text-slate-400">{r.opis}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Vsaka ocena: {elementiOcene.join(" · ")}. Igralca primerjamo z njegovim lastnim napredkom – brez lažne številčne natančnosti.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Razvojni model A / B / C</h2>
          <p className="mt-2 text-sm text-slate-400">
            Ista nogometna identiteta, različne razvojne poti. Ne uporabljamo enakega treninga za vse tri skupine
            brez prilagoditev – pri skupnem treningu ima vsaka vaja prilagoditve A/B/C.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {modelABC.map((m) => (
              <article key={m.koda} className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                <h3 className="font-semibold">
                  <span className="mr-2 rounded bg-blue-600 px-2 py-0.5 text-sm">{m.koda}</span>
                  {m.naslov}
                </h3>
                <ul className="mt-3 list-disc space-y-0.5 pl-5 text-sm text-slate-300">
                  {m.poudarki.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <h3 className="mt-6 font-semibold">Skupni trening, prehodi in biološka zrelost (Priloga A)</h3>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-sm text-slate-300">
            {pravilaABC.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Tedenski cikel glede na tekmo (prilagodljiva orientacija)</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="py-2 pr-4">Dan</th>
                  <th className="py-2 pr-4">Vrsta</th>
                  <th className="py-2 pr-4">Vsebina</th>
                  <th className="py-2">RPE (okvirno)</th>
                </tr>
              </thead>
              <tbody>
                {tedenskiCikel.map((d) => (
                  <tr key={d.dan} className="border-t border-slate-800">
                    <td className="py-2 pr-4 font-semibold text-blue-300">{d.dan}</td>
                    <td className="py-2 pr-4">{d.naziv}</td>
                    <td className="py-2 pr-4 text-slate-300">{d.opis}</td>
                    <td className="py-2 whitespace-nowrap">{d.rpe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-slate-400">
            {posebnaPravilaTedna.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Standard opisa vaje ({strukturaVaje.length})</h2>
            <p className="mt-1 text-sm text-slate-400">Trening: osnovni podatki s 3 učnimi izidi → uvodni → glavni → zaključni del; časi se natančno seštejejo.</p>
            <ol className="mt-4 list-decimal space-y-0.5 pl-6 text-sm">
              {strukturaVaje.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Enoten sistem odločanja</h2>
            <ol className="mt-4 space-y-2 text-sm">
              {nacinSodelovanja.map((k, i) => (
                <li key={k.korak} className="flex gap-3">
                  <span className="w-28 shrink-0 font-semibold text-blue-300">
                    {i + 1}. {k.korak}
                  </span>
                  <span className="text-slate-300">{k.vprasanje}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-slate-400">Znanih podatkov ne sprašujemo znova; če manjka ključna informacija, samo najpomembnejše vprašanje.</p>
            <h3 className="mt-6 font-semibold">Trije učni izidi vsakega treninga</h3>
            <ol className="mt-2 list-decimal space-y-0.5 pl-6 text-sm">
              {ucniIzidiVprasanja.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Kontrola kakovosti pred oddajo</h2>
            <ul className="mt-4 space-y-0.5 text-sm">
              {kontrolaPredOddajo.map((k) => (
                <li key={k}>☐ {k}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Kakovost trenerja</h2>
            <ul className="mt-4 space-y-0.5 text-sm">
              {kakovostTrenerja.map((k) => (
                <li key={k}>☐ {k}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-slate-400">Trener ustvarja okolje, v katerem igralci zaznavajo, razmišljajo in se odločajo.</p>
          </div>
        </section>

        <section className="mt-12 rounded-xl border border-amber-600/60 bg-amber-950/20 p-6">
          <h2 className="text-2xl font-semibold">Končno načelo</h2>
          <ul className="mt-3 grid gap-1 font-semibold sm:grid-cols-2">
            {koncnoNacelo.map((k) => (
              <li key={k}>{k}.</li>
            ))}
          </ul>
        </section>

        <section className="mt-12 rounded-xl border border-blue-800 bg-blue-950/40 p-6">
          <h2 className="text-2xl font-semibold">Modul: ANALIZA TEKME {VERZIJA_ANALIZE}</h2>
          <p className="mt-2 text-slate-300">
            Analiza in diagnoza igre v 10 korakih – od štirih faz igre do treninga in
            evalvacije prenosa na tekmo.
          </p>
          <Link
            href="/analiza-tekme"
            className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2 font-medium hover:bg-blue-500"
          >
            Odpri modul →
          </Link>
        </section>
      </main>
    </>
  );
}
