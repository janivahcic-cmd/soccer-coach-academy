import type { Metadata } from "next";
import Link from "next/link";
import { IME_STRANI } from "@/lib/sistem";
import Navbar from "../components/Navbar";
import {
  MP_TEDNI, MP_POVZETEK, MP_FAZE, MP_NACELA, MP_PRENOS, MP_PRAVILA, MP_FAZE_IGRE, MP_VLOGE, MP_NASPROTNIK, MP_ORGANIZACIJA, MP_SKICE, MP_PLAN_B, MP_TEKMA,
  MP_SRPE, MP_SEMAFOR, MP_PO_SPRINTIH, MP_KPI, MP_TESTNI_DAN, MP_TESTNI_OPOMBE, MP_VIFT, MP_VRATARJI, MP_ODPRTO, mpDan, mpDm, mpSidro, nasTrening, type MpEnota,
} from "@/lib/master-program";

export const metadata: Metadata = { title: `Master program 2027 – ${IME_STRANI}` };

const H2 = "mt-10 text-2xl font-bold scroll-mt-24";
const KART = "rounded-xl border border-slate-700 bg-slate-950/60 p-4";
const TAB = "w-full border-collapse text-sm [&_td]:border-b [&_td]:border-slate-800 [&_td]:px-2 [&_td]:py-1.5 [&_td]:align-top [&_th]:border-b [&_th]:border-slate-600 [&_th]:px-2 [&_th]:py-1 [&_th]:text-left [&_th]:text-xs [&_th]:uppercase [&_th]:tracking-wider [&_th]:text-slate-400";

function barva(e: MpEnota) {
  const n = `${e.enota} ${e.naslov}`;
  if (/KOLO|TEKMA|GENERALKA|Interna tekma|Kontrolna igra/i.test(n)) return "border-l-rose-500";
  if (e.enota === "MD-1" || /aktivacija|Regeneracija/i.test(e.naslov)) return "border-l-emerald-400";
  if (/TESTNI DAN|EVALVACIJA|PROFIL/.test(n)) return "border-l-amber-400";
  return "border-l-cyan-500";
}

function Enota({ e }: { e: MpEnota }) {
  const nas = nasTrening(e.datum);
  return (
    <li id={mpSidro(e.datum)} className={`min-w-0 scroll-mt-24 rounded-lg border border-slate-800 border-l-4 ${barva(e)} bg-slate-900/50`}>
      <details>
        <summary className="cursor-pointer list-none p-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <b className="w-24 shrink-0 text-base">{mpDan(e.dan)} {mpDm(e.datum)}</b>
            {e.enota && <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-cyan-200">{e.enota}</span>}
            <span className="font-semibold">{e.naslov}</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">{e.obseg}{e.oznaka ? ` · ${e.oznaka}` : ""} · <span className="text-cyan-300">odpri bloke ▾</span></p>
        </summary>
        <div className="border-t border-slate-800 p-3">
          <ol className="space-y-2 text-sm">
            {e.bloki.map((b, i) => (
              <li key={i} className="grid gap-1 sm:grid-cols-[11rem_1fr]">
                <span className="text-slate-400"><b className="text-slate-200">{i + 1}. {b.ime}</b><br /><span className="text-xs">{b.cas}</span></span>
                <span>{b.tekst}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm">
            {nas ? <Link href={`/treningi/${nas.id}`} className="text-cyan-300 underline">▶ Naš trening v aplikaciji na ta dan: {nas.tema.slice(0, 90)}{nas.tema.length > 90 ? " …" : ""}</Link>
              : <span className="text-slate-400">Na ta dan v aplikaciji ni našega treninga{/KOLO|TEKMA/i.test(e.naslov) ? " (tekma – potrdi termin)" : ""}.</span>}
          </p>
        </div>
      </details>
    </li>
  );
}

export default function MasterProgram() {
  const priprave = MP_TEDNI.filter((t) => t.id.startsWith("T")), pomlad = MP_TEDNI.filter((t) => t.id.startsWith("P"));
  const Teden = ({ t }: { t: (typeof MP_TEDNI)[number] }) => (
    <section id={`mp-${t.id.toLowerCase()}`} className={`${KART} min-w-0 scroll-mt-24`}>
      <h3 className="text-lg font-bold">
        <span className={`mr-2 rounded px-2 py-0.5 text-sm ${t.id.startsWith("T") ? "bg-cyan-800" : "bg-emerald-800"}`}>{t.id}</span>
        {mpDm(t.od)}–{mpDm(t.do)} · {t.tema}
      </h3>
      <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">{t.faza} · načrtovani indeks {t.indeks} %</p>
      <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-3">
        <div><dt className="text-xs text-slate-400">Razmerje</dt><dd>{t.razmerje}</dd></div>
        <div><dt className="text-xs text-slate-400">Kondicijski poudarek</dt><dd>{t.poudarek}</dd></div>
        <div><dt className="text-xs text-slate-400">Opomba k obremenitvi</dt><dd>{t.opomba}</dd></div>
      </dl>
      <ul className="mt-3 grid gap-2">{t.enote.map((e) => <Enota key={e.datum} e={e} />)}</ul>
    </section>
  );
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div id="master-program">
          <p className="text-sm uppercase tracking-widest text-blue-400">NK Ljubljana U-15 · sezona 2027 · različica 5.2</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Master program 2027 – koledar po datumih</h1>
          <p className="mt-2 max-w-3xl text-slate-300">{MP_POVZETEK.obdobje}. {MP_POVZETEK.obseg}.</p>
          <p className="mt-2 max-w-3xl text-sm text-amber-200">{MP_POVZETEK.status}</p>
          <nav className="mt-4 flex flex-wrap gap-2 text-sm">
            {[["#mp-pregled", "Pregled 22 tednov"], ["#mp-priprave", "Priprave T1–T9"], ["#mp-pomlad", "Pomlad P1–P13"], ["#mp-nacela", "6 načel"], ["#mp-pravila", "Pravila izvedbe"], ["#mp-model", "Model igre"], ["#mp-organizacija", "Organizacija 28 + 3"], ["#mp-nadzor", "sRPE in semafor"], ["#mp-testi", "Testni dan in VIFT"], ["#mp-odprto", "Še odprto"]].map(([h, n]) => (
              <a key={h} href={h} className="rounded-full border border-slate-600 px-3 py-1 hover:border-cyan-400">{n}</a>
            ))}
          </nav>
          <p className="mt-3 text-xs text-slate-400">
            Barve enot: <span className="text-cyan-300">■ trening</span> · <span className="text-emerald-300">■ aktivacija / MD-1 / regeneracija</span> · <span className="text-amber-300">■ testi</span> · <span className="text-rose-300">■ tekma</span>. Klik na enoto odpre 5 blokov in povezavo do našega treninga na isti datum.
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {MP_FAZE.map(([d, n, t]) => <div key={d} className={KART}><p className="text-xs text-slate-400">{d}</p><b className="text-cyan-300">{n}</b><p className="mt-1 text-sm text-slate-300">{t}</p></div>)}
          </div>

          <h2 id="mp-pregled" className={H2}>Pregled vseh 22 tednov</h2>
          <div className="mt-3 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Teden</th><th>Datumi</th><th>Indeks</th><th>Glavna tema</th><th>Enote</th></tr></thead>
            <tbody>{MP_TEDNI.map((t) => (
              <tr key={t.id}>
                <td><a href={`#mp-${t.id.toLowerCase()}`} className="font-bold text-cyan-300 underline">{t.id}</a></td>
                <td className="whitespace-nowrap">{mpDm(t.od)}–{mpDm(t.do)}</td>
                <td className="w-28"><div className="h-2 rounded bg-slate-800"><div className={`h-2 rounded ${t.indeks <= 65 ? "bg-emerald-500" : t.indeks >= 82 ? "bg-rose-500" : "bg-cyan-500"}`} style={{ width: `${t.indeks}%` }} /></div><span className="text-xs text-slate-400">{t.indeks} %</span></td>
                <td>{t.tema}</td>
                <td className="whitespace-nowrap text-xs">{t.enote.map((e) => <a key={e.datum} href={`#${mpSidro(e.datum)}`} className="mr-1 text-cyan-300 underline">{mpDan(e.dan)} {mpDm(e.datum)}</a>)}</td>
              </tr>
            ))}</tbody>
          </table></div>
          <p className="mt-1 text-xs text-slate-400">Indeks 58–88 % je trenerjeva načrtovalna ocena poudarka tedna, ne meritev. Odločaj po dejanskem sRPE posameznika.</p>

          <h2 id="mp-priprave" className={H2}>Zimske priprave T1–T9 · 11. 1.–13. 3.</h2>
          <div className="mt-3 grid gap-4">{priprave.map((t) => <Teden key={t.id} t={t} />)}</div>

          <h2 id="mp-pomlad" className={H2}>Tekmovalni del P1–P13 · 15. 3.–15. 6.</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-300">Standardni teden: tor MD-4 · sre MD-3 · pet MD-1 · sob tekma. Ob nedeljski tekmi se vse premakne za 1 dan. Datumi kol so okvirni do uradnega razporeda.</p>
          <div className="mt-3 grid gap-4">{pomlad.map((t) => <Teden key={t.id} t={t} />)}</div>

          <h2 id="mp-nacela" className={H2}>6 stalnih merljivih načel igre 1-4-3-3</h2>
          <p className="mt-1 text-sm text-slate-300">Vsak trening razvija največ 1 glavno taktično težavo in 2–3 opazna vedenja.</p>
          <div className="mt-3 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Načelo</th><th>Zahteva na igrišču</th><th>Kaj trener opazuje</th></tr></thead>
            <tbody>{MP_NACELA.map(([a, b, c], i) => <tr key={a}><td className="font-semibold">{i + 1}. {a}</td><td>{b}</td><td className="text-slate-300">{c}</td></tr>)}</tbody>
          </table></div>
          <h3 className="mt-5 font-bold">Prenos iz vaje v tekmo</h3>
          <div className="mt-2 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Načelo</th><th>V vaji</th><th>Znak v tekmi</th><th>Zapis trenerja</th></tr></thead>
            <tbody>{MP_PRENOS.map(([a, b, c, d]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td><td>{c}</td><td className="text-slate-300">{d}</td></tr>)}</tbody>
          </table></div>
          <p className="mt-1 text-xs text-slate-400">Na tekmi beleži samo načelo tedna (največ dve). Če uspeva v vaji, na tekmi pa ne, najprej povečaj prostor in pritisk, šele nato dodaj novo vsebino.</p>

          <h2 id="mp-pravila" className={H2}>Obvezna pravila izvedbe</h2>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">{MP_PRAVILA.map(([a, b]) => <div key={a} className={KART}><dt className="font-bold text-cyan-300">{a}</dt><dd className="mt-1 text-sm text-slate-300">{b}</dd></div>)}</dl>
          <h3 className="mt-5 font-bold">Četrtek po ponavljajočih šprintih (4. 2. in 11. 2.) – odloča najslabše merilo</h3>
          <div className="mt-2 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Stanje</th><th>Merilo pred enoto</th><th>20/20 in zaviranje</th><th>Moč</th></tr></thead>
            <tbody>{MP_PO_SPRINTIH.map(([a, b, c, d]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>)}</tbody>
          </table></div>
          <p className="mt-1 text-xs text-slate-400">Če je rumenih in rdečih skupaj 9 ali več od 28, 20/20 in moč odpadeta za vso ekipo; ostaneta tehnika in taktika. Pragovi so interni trenerski dogovor.</p>

          <h2 id="mp-model" className={H2}>Igralni model 1-4-3-3</h2>
          <div className="mt-3 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Faza igre</th><th>Cilj</th><th>Ključni sprožilec</th></tr></thead>
            <tbody>{MP_FAZE_IGRE.map(([a, b, c]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td><td className="text-slate-300">{c}</td></tr>)}</tbody>
          </table></div>
          <h3 className="mt-5 font-bold">Vloge po položajih – 3 opazna vedenja</h3>
          <div className="mt-2 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Položaj</th><th>Vedenje 1</th><th>Vedenje 2</th><th>Vedenje 3</th></tr></thead>
            <tbody>{MP_VLOGE.map(([a, b, c, d]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>)}</tbody>
          </table></div>
          <h3 className="mt-5 font-bold">Ključ proti 4 tipom nasprotnika</h3>
          <div className="mt-2 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Nasprotnik</th><th>Ključ rešitve</th><th>Kaj trener opazuje</th></tr></thead>
            <tbody>{MP_NASPROTNIK.map(([a, b, c]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td><td className="text-slate-300">{c}</td></tr>)}</tbody>
          </table></div>

          <h2 id="mp-organizacija" className={H2}>Organizacija 28 + 3 na 65 × 30 m</h2>
          <div className="mt-3 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Igrišče</th><th>2 trenerja</th><th>Rezervni način za 1 trenerja</th></tr></thead>
            <tbody>{MP_ORGANIZACIJA.map(([a, b, c]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td><td className="text-slate-300">{c}</td></tr>)}</tbody>
          </table></div>
          <h3 className="mt-5 font-bold">Postavitve v merilu</h3>
          <ul className="mt-2 list-disc pl-5 text-sm text-slate-300">{MP_SKICE.map((s) => <li key={s}>{s}</li>)}</ul>
          <p className="mt-1 text-xs text-slate-400">Mere pred prvo uporabo preveri z metrom; mali goli stojijo zunaj odmikov sosednjega igrišča.</p>
          <h3 className="mt-5 font-bold">Vratarji: dnevni razpored treh vratarjev</h3>
          <div className="mt-2 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Dan</th><th>Polje A / 1. gol</th><th>Polje B / 2. gol</th><th>Specifična naloga pod nadzorom</th></tr></thead>
            <tbody>{MP_VRATARJI.map(([a, b, c, d]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>)}</tbody>
          </table></div>
          <p className="mt-1 text-xs text-slate-400">Menjava na 5–6 min po končani ponovitvi; brez nenadzorovane vratarske postaje in brez čakanja. Pri 11v11 zunaj čaka 8 igralcev z aktivno nalogo, vstop najpozneje po 7–8 min.</p>
          <h3 className="mt-5 font-bold">Trajanje tekem in Plan B</h3>
          <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-3">{MP_TEKMA.map(([a, b]) => <div key={a} className={KART}><dt className="font-semibold text-cyan-300">{a}</dt><dd className="mt-1 text-slate-300">{b}</dd></div>)}</dl>
          <div className="mt-3 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Situacija</th><th>Prilagoditev</th><th>Kaj ohranimo</th></tr></thead>
            <tbody>{MP_PLAN_B.map(([a, b, c]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td><td className="text-slate-300">{c}</td></tr>)}</tbody>
          </table></div>

          <h2 id="mp-nadzor" className={H2}>Nadzor obremenitve: sRPE, semafor in KPI</h2>
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">{MP_SRPE.map(([a, b]) => <div key={a}><dt className="inline font-semibold">{a}: </dt><dd className="inline text-slate-300">{b}</dd></div>)}</dl>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {MP_SEMAFOR.map(([k, n, kdaj, odl]) => (
              <div key={k} className={`${KART} ${k === "zelena" ? "border-emerald-600" : k === "rumena" ? "border-amber-500" : "border-rose-600"}`}>
                <b className={k === "zelena" ? "text-emerald-300" : k === "rumena" ? "text-amber-300" : "text-rose-300"}>● {n}</b>
                <p className="mt-1 text-sm">{kdaj}</p><p className="mt-1 text-sm text-slate-300">{odl}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Tekmovalni KPI</th><th>Kaj štejemo</th><th>Razlaga</th></tr></thead>
            <tbody>{MP_KPI.map(([a, b, c]) => <tr key={a}><td className="font-semibold">{a}</td><td>{b}</td><td className="text-slate-300">{c}</td></tr>)}</tbody>
          </table></div>

          <h2 id="mp-testi" className={H2}>Testni dan 12. 1. in 2. 3. (90 min, 31 igralcev)</h2>
          <div className="mt-3 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>Minuta</th><th>Skupina 1 (10)</th><th>Skupina 2 (10)</th><th>Skupina 3 (11)</th></tr></thead>
            <tbody>{MP_TESTNI_DAN.map(([a, b, c, d]) => <tr key={a}><td className="whitespace-nowrap font-semibold">{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>)}</tbody>
          </table></div>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{MP_TESTNI_OPOMBE}</p>
          <h3 className="mt-5 font-bold">Razdalje za intervale po VIFT (ravna črta, en tek)</h3>
          <div className="mt-2 overflow-x-auto"><table className={TAB}>
            <thead><tr><th>VIFT (km/h)</th><th>15 s pri 85 %</th><th>20 s pri 85 %</th><th>20 s pri 88 %</th><th>20 s pri 90 %</th></tr></thead>
            <tbody>{MP_VIFT.map((r) => <tr key={r[0]}>{r.map((v, i) => <td key={i} className={i === 0 ? "font-semibold" : ""}>{i === 0 ? v : `${v} m`}</td>)}</tr>)}</tbody>
          </table></div>
          <p className="mt-1 text-xs text-slate-400">Razdalja = VIFT ÷ 3,6 × trajanje (s) × delež. Uporabi 19. 1. (15/15, 85 %), 26. 1. (20/20, 85–88 %) in 4. 2. (20/20, 90 %). Pri teku z obrati razdaljo skrajšaj; na 65 m dolgem igrišču tek nad 60 m zahteva obrat ali veliko igrišče.</p>

          <h2 id="mp-odprto" className={H2}>Še odprto – potrdi klub oziroma trener</h2>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">{MP_ODPRTO.map(([a, b]) => <div key={a} className={KART}><dt className="font-bold text-amber-300">{a}</dt><dd className="mt-1 text-sm text-slate-300">{b}</dd></div>)}</dl>
          <p className="mt-4 max-w-3xl rounded-lg border border-amber-700 bg-amber-950/30 p-3 text-sm text-amber-100">
            Načrtovalni dokument, ne medicinska ali fiziološka ocena posameznika. Obremenitev prilagodi zrelosti, minutam, počutju in navodilom zdravstvenega osebja.
          </p>
        </div>
      </main>
    </>
  );
}
