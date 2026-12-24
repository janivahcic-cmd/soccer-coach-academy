import type { Metadata } from "next";
import Link from "next/link";
import { IME_STRANI } from "@/lib/sistem";
import Navbar from "../components/Navbar";
import { ODLOCITVE, PERIODIZACIJA, TEDEN_PRIPRAV, tedniPriprav, MIKROCIKEL, tedniPomladi, POPRAVKI, STANDARD_31, NADZOR, PREDLOGA_VAJE } from "@/lib/revidiran-program";

export const metadata: Metadata = { title: `Revidiran program 2027 – ${IME_STRANI}` };

const H2 = "mt-10 text-2xl font-bold scroll-mt-24";
const KART = "rounded-xl border border-slate-700 bg-slate-950/60 p-4";
const TAB = "w-full border-collapse text-sm [&_td]:border-b [&_td]:border-slate-800 [&_td]:px-2 [&_td]:py-1.5 [&_td]:align-top [&_th]:border-b [&_th]:border-slate-600 [&_th]:px-2 [&_th]:py-1 [&_th]:text-left [&_th]:text-xs [&_th]:uppercase [&_th]:tracking-wider [&_th]:text-slate-400";

export default function RevidiranProgram() {
  const TP = tedniPriprav(), PO = tedniPomladi();
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div id="revidiran-program">
          <p className="text-sm uppercase tracking-widest text-blue-400">NK Ljubljana U-15 · delovna različica 2.0</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Revidiran program priprav in pomladi 2027</h1>
          <p className="mt-2 max-w-3xl text-slate-300">
            Časovni načrt po datumih in periodizaciji: najprej ritem trening – počitek, šele nato izbira vaj. Naši treningi so prestavljeni na te datume; treningi, ki niso v revidiranem tednu, so v rezervi brez termina.
            Tekme niso potrjene – sobote in MD so vezani na predpostavko sobotne tekme in se ob drugem dnevu tekme premaknejo.
          </p>
          <nav className="mt-4 flex flex-wrap gap-2 text-sm">
            {[["#rp-odlocitve", "Odločitve"], ["#rp-periodizacija", "Periodizacija"], ["#rp-priprave", "Priprave T1–T9"], ["#rp-pomlad", "Pomlad P1–P13"], ["#rp-popravki", "Popravki"], ["#rp-standard", "31 igralcev"], ["#rp-nadzor", "Nadzor obremenitve"]].map(([h, n]) => (
              <a key={h} href={h} className="rounded-full border border-slate-600 px-3 py-1 hover:border-cyan-400">{n}</a>
            ))}
          </nav>

          <h2 id="rp-odlocitve" className={H2}>Glavne odločitve</h2>
          <ol className="mt-3 grid gap-3 sm:grid-cols-2">
            {ODLOCITVE.map(([n, t], i) => <li key={n} className={KART}><b className="text-cyan-300">{i + 1}. {n}</b><p className="mt-1 text-sm text-slate-300">{t}</p></li>)}
          </ol>

          <h2 id="rp-periodizacija" className={H2}>Periodizacija celotnega obdobja</h2>
          <div className="mt-3 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Obdobje</th><th>Datumi</th><th>Glavni cilj</th><th>Obremenitev / poudarek</th></tr></thead>
            <tbody>{PERIODIZACIJA.map((p) => <tr key={p.o}><td><a href={`#${p.sidro}`} className="font-bold text-cyan-300 underline">{p.o}</a></td><td className="whitespace-nowrap">{p.datumi}</td><td>{p.cilj}</td><td className="text-slate-300">{p.obremenitev}</td></tr>)}</tbody>
          </table></div>

          <h2 id="rp-priprave" className={H2}>Zimske priprave: 4 enote na teden</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-300">Predlagani dnevi so ponedeljek, torek, četrtek in sobota. Če so termini drugačni, ostane vrstni red obremenitev in počitka.</p>
          <div className="mt-3 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Dan</th><th>Trajanje</th><th>Vsebina in intenzivnost</th><th>Cilj</th></tr></thead>
            <tbody>{TEDEN_PRIPRAV.map(([d, t, v, c]) => <tr key={d}><td className="font-semibold">{d}</td><td className="whitespace-nowrap">{t}</td><td>{v}</td><td className="text-slate-300">{c}</td></tr>)}</tbody>
          </table></div>

          <div className="mt-4 grid gap-4">
            {TP.map((w) => (
              <section key={w.t} id={w.sidro} className={`${KART} min-w-0 scroll-mt-24`}>
                <h3 className="text-lg font-bold"><span className="mr-2 rounded bg-cyan-800 px-2 py-0.5 text-sm">{w.t}</span>{w.obdobje} · {w.tema}</h3>
                <ul className="mt-2 divide-y divide-slate-800">{w.enote.map((e) => (
                  <li key={e.datum} className="grid gap-1 py-2 text-sm sm:grid-cols-[6.5rem_11rem_1fr]">
                    <b>{e.dan}</b>
                    <span className="text-cyan-200">{e.enota}</span>
                    <div>
                      <p>{e.naloga}</p>
                      {e.opomba && <p className="mt-1 text-xs text-amber-200">{e.opomba}</p>}
                      <p className="mt-1">{e.trening ? <Link href={`/treningi/${e.trening.id}`} className="text-cyan-300 underline">▶ Naš trening {e.trening.datum}{e.trening.id.endsWith("-b") ? " (B)" : ""}: {e.trening.tema.slice(0, 80)}{e.trening.tema.length > 80 ? " …" : ""}</Link> : <span className="text-slate-400">Naš trening: potrdi termin</span>}</p>
                    </div>
                  </li>
                ))}</ul>
                <p className="mt-2 text-sm"><b className="text-slate-400">Kontrola tedna:</b> {w.kontrola}</p>
                {w.izven.length > 0 && (
                  <details className="mt-2 text-sm">
                    <summary className="cursor-pointer text-slate-400">Rezervni treningi tega tedna – brez termina ({w.izven.length})</summary>
                    <ul className="mt-1 list-disc pl-5">{w.izven.map((t) => <li key={t.id}><Link href={`/treningi/${t.id}`} className="text-cyan-300 underline">{t.tema.slice(0, 100)}</Link></li>)}</ul>
                  </details>
                )}
              </section>
            ))}
          </div>

          <h2 id="rp-pomlad" className={H2}>Tekmovalno obdobje: standardni mikrocikel</h2>
          <div className="mt-3 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Dan</th><th>MD (tekma v soboto)</th><th>Trajanje</th><th>Namen</th></tr></thead>
            <tbody>{MIKROCIKEL.map(([d, md, t, n]) => <tr key={d}><td className="font-semibold">{d}</td><td>{md}</td><td className="whitespace-nowrap">{t}</td><td className="text-slate-300">{n}</td></tr>)}</tbody>
          </table></div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {PO.map((w) => (
              <section key={w.p} id={w.sidro} className={`${KART} min-w-0 scroll-mt-24`}>
                <h3 className="font-bold"><span className="mr-2 rounded bg-emerald-800 px-2 py-0.5 text-sm">{w.p}</span>{w.obdobje}</h3>
                <p className="mt-1 text-sm text-slate-300">{w.tema}</p>
                <ul className="mt-2 space-y-1 text-sm">{w.enote.map((e) => (
                  <li key={e.datum}><b className="inline-block w-20">{e.dan}</b><span className="inline-block w-14 text-slate-400">{e.md}</span>
                    {e.md === "tekma" ? <span className="text-slate-400">če je potrjena</span> : e.trening ? <Link href={`/treningi/${e.trening.id}`} className="text-cyan-300 underline">naš trening</Link> : <span className="text-amber-200">v programu ni treninga – potrdi termin</span>}
                  </li>
                ))}</ul>
              </section>
            ))}
          </div>

          <h2 id="rp-popravki" className={H2}>Popravki obstoječih vaj in programa</h2>
          <div className="mt-3 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Element</th><th>Popravek</th></tr></thead>
            <tbody>{POPRAVKI.map(([a, b]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td></tr>)}</tbody>
          </table></div>

          <h2 id="rp-standard" className={H2}>Standard izvedbe za 31 igralcev</h2>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">{STANDARD_31.map(([a, b]) => <div key={a} className={KART}><dt className="font-bold text-cyan-300">{a}</dt><dd className="mt-1 text-sm text-slate-300">{b}</dd></div>)}</dl>
          <h3 className="mt-6 font-bold">Zapis vsake vaje</h3>
          <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-2">{PREDLOGA_VAJE.map(([a, b]) => <div key={a}><dt className="inline font-semibold">{a}: </dt><dd className="inline text-slate-300">{b}</dd></div>)}</dl>
          <p className="mt-2 text-xs text-slate-400">Podatek, ki ga iz vaje ni mogoče zanesljivo določiti, trener potrdi na igrišču – ni predstavljen kot preverjen.</p>

          <h2 id="rp-nadzor" className={H2}>Obvezni nadzor obremenitve in varnost</h2>
          <div className="mt-3 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Kazalnik</th><th>Kako beležiti</th><th>Odločitev trenerja</th></tr></thead>
            <tbody>{NADZOR.map(([a, b, c]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td><td className="text-slate-300">{c}</td></tr>)}</tbody>
          </table></div>
          <p className="mt-4 max-w-3xl rounded-lg border border-amber-700 bg-amber-950/30 p-3 text-sm text-amber-100">
            Največja slabost prvotnega razporeda ni pomanjkanje vaj, ampak neenakomerna obremenitev, dve polni enoti na isti dan, preveč kondicijskih dražljajev v nekaterih tednih in premalo organizacije za 31 igralcev.
            To je načrtovalni predlog, ne medicinska ali fiziološka ocena posameznika – obremenitev prilagodi zrelosti, minutam, počutju in navodilom zdravstvenega osebja.
          </p>
        </div>
      </main>
    </>
  );
}
