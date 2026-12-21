import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import VajaKartica from "../components/VajaKartica";
import TakticniDiagram from "../components/TakticniDiagram";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import PdfGumb from "../components/PdfGumb";
import { skriptaPdfPrenos } from "../components/pdf-prenos";
import { skriptaShramba } from "../components/shramba";
import { skriptaKarton } from "./skripta";
import { IME_STRANI } from "@/lib/sistem";
import { principiPoKodi } from "@/lib/game-model";
import {
  RB_TEDEN,
  RB_BLOK, RB_KAZALNIKI, RB_NACELA, RB_OCENJEVANJE, RB_POGOJI, RB_POZICIJE, RB_TRENING, RB_TRENING_VAJE, RB_VPRASANJE, RB_VSE_VAJE,
  RB_POSTAJE, RB_POSTAJE_CAS, RB_POSTAJE_OPOMBE, RB_LESTVICA, RB_PRAVILO_OCENE, RB_CILJ_BAZE, RB_STANDARD_VAJE, RB_PRESOJA,
} from "@/lib/razvojna-baza";
import { KO_VAJE, KO_POGOJI, KO_TEDEN, KO_TEDEN_OPOMBA, KO_NACELA, KO_PRIPRAVE, KO_PRIPRAVE_OPOMBA, KO_ENOTA, KO_ENOTA_OPOMBA, KO_SPREMLJANJE, KO_SPREMLJANJE_OPOMBA, KO_KONTROLA_FAZE, type KoVaja } from "@/lib/kondicija-u15";
import { TA_VAJE, TA_POGOJI, TA_MODEL, TA_LINIJE, TA_TEDEN, TA_TEDEN_OPOMBA, TA_OPAZOVANJE, TA_OPAZOVANJE_OPOMBA, TA_KONTROLA } from "@/lib/taktika-u15";
import { TE_VAJE, TE_POGOJI, TE_POLOZAJI, TE_SPREMLJANJE, TE_SPREMLJANJE_OPOMBA, TE_TEDEN, TE_KONTROLA } from "@/lib/tehnika-u15";

export const metadata: Metadata = {
  title: `Baza vaj po pozicijah – ${IME_STRANI}`,
  description: "Razvojni model U-15: baza vaj po pozicijah, trening Skeniranje in odločanje, 4-tedenski blok",
};

const blok = "rounded-2xl border border-slate-700 bg-slate-900/40 p-4";
const nb = "text-xs font-bold uppercase tracking-[0.16em] text-sky-300";

const IGRALNE = RB_POZICIJE.filter((p) => p.id !== "KI");

function KarticaModula({ v }: { v: KoVaja }) {
  return (
    <article id={`rb-${v.id}`} className="scroll-mt-16 rounded-2xl border border-slate-700 bg-slate-950/60 p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-amber-300">{v.podrocje}</p>
      <h3 className="text-lg font-bold"><span className="text-sky-300">{v.id}</span> {v.naslov}</h3>
      <p className="mt-1 text-xs text-slate-400">{v.organizacija} · {v.doza}</p>
      {v.problem && <p className="mt-2 rounded-lg border border-red-800/60 bg-red-950/20 px-2 py-1 text-sm"><b className="text-red-300">Glavni problem:</b> {v.problem}</p>}
      <div className="mt-3"><TakticniDiagram d={v.diagram} id={`rbd-${v.id}`} animacija /></div>
      <p className="mt-2 text-sm"><b className="text-emerald-300">Namen:</b> {v.cilj}</p>
      {v.izidi && <div className="mt-2 text-sm"><b className="text-emerald-300">3 opazni učni izidi:</b><ol className="mt-0.5 list-decimal pl-5">{v.izidi.map((x) => <li key={x}>{x}</li>)}</ol></div>}
      {v.izidi && <p className="mt-2 text-sm font-bold text-emerald-300">Izvedba:</p>}
      <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-sm">{v.potek.map((x) => <li key={x}>{x}</li>)}</ol>
      <p className="mt-2 text-sm text-amber-200"><b>Poudarki:</b> {v.poudarki.join(" · ")}</p>
      {v.vprasanja && <p className="mt-1 text-sm text-sky-200"><b>Vprašaj igralce:</b> {v.vprasanja.map((q) => `»${q}«`).join(" ")}</p>}
      {v.napake && (
        <div className="mt-2 text-xs">
          <b className="text-red-300">Najpogostejše napake → popravek</b>
          <ul className="mt-0.5 space-y-0.5">{v.napake.map(([n, pp]) => <li key={n}><span className="text-slate-300">{n}</span> <span className="text-emerald-300">→ {pp}</span></li>)}</ul>
        </div>
      )}
      <div className="mt-2 grid gap-1 text-xs text-slate-300 sm:grid-cols-2">
        <p><b className="text-slate-100">Progresija ↑</b> {v.progresija}</p>
        <p><b className="text-slate-100">Regresija ↓</b> {v.regresija}</p>
        <p><b className="text-emerald-300">Merilo:</b> {v.merilo}</p>
        <p><b className="text-emerald-300">Kdaj:</b> {v.kdaj}</p>
      </div>
      <p className="mt-2 text-xs text-rose-200"><b>Varnost:</b> {v.varnost.join(" ")}</p>
      <p className="mt-1 text-xs text-slate-300"><b>Prenos v igro:</b> {v.prenos}</p>
      {v.principi.length > 0 && <p className="mt-1 text-xs text-slate-400">Principi: {v.principi.map((k) => `${k} ${principiPoKodi[k]?.naslov ?? ""}`.trim()).join(" · ")}</p>}
      {v.vTreningih.length > 0 && <p className="mt-1 text-xs text-slate-400">V treningih priprav: {v.vTreningih.map(([id, o], i) => <span key={id + o}>{i ? " · " : ""}<Link href={`/treningi/${id}`} className="text-blue-300 hover:underline">{id.slice(8).replace(/^0/, "")}. {Number(id.slice(5, 7))}.</Link> {o}</span>)}</p>}
    {v.povezave && <p className="mt-1 text-xs text-slate-400">Povezane vaje: {v.povezave.map(([h, o], i) => <span key={h}>{i ? " · " : ""}{h.startsWith("#") ? <a href={h} className="text-blue-300 hover:underline">{o}</a> : <Link href={h} className="text-blue-300 hover:underline">{o}</Link>}</span>)}</p>}
    </article>
  );
}

export default function RazvojnaBazaPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <header id="rb-vrh">
          <h1 className="text-3xl font-black tracking-tight">Razvojni model U-15 – baza vaj po pozicijah</h1>
          <p className="mt-2 text-slate-300">
            {RB_POGOJI.igralci} igralcev · igrišče {RB_POGOJI.igrisce} · {RB_POGOJI.trajanje} · {RB_VSE_VAJE.length} vaj za 6 pozicij in kolektivno igro · trening »Skeniranje in odločanje« · 4-tedenski blok
          </p>
          <div className="mt-3"><PdfGumb href="/pdf/razvojna-baza.pdf" oznaka={`Priročnik PDF – vseh ${RB_VSE_VAJE.length} vaj z diagrami`} ime="baza-vaj-po-pozicijah.pdf" id="pdf-razvojna-baza" /></div>
        </header>

        <nav className="sticky top-0 z-10 mt-5 flex flex-wrap gap-2 bg-slate-950/90 py-2 text-sm backdrop-blur">
          <a href="#rb-model" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400">Model</a>
          <a href="#rb-blok" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400">4-tedenski blok</a>
          <a href="#rb-skeniranje" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400">Trening Skeniranje</a>
          <a href="#rb-postaje" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400">Trening 4 postaje</a>
          <a href="#rb-kondicija" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400"><b className="text-sky-300">KO</b> Kondicija</a>
          <a href="#rb-tehnika" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400"><b className="text-sky-300">TE</b> Tehnika</a>
          <a href="#rb-taktika" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400"><b className="text-sky-300">TA</b> Taktika</a>
          {RB_POZICIJE.map((p) => (
            <a key={p.id} href={`#rb-${p.id}`} className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400"><b className="text-sky-300">{p.kratica}</b> {p.pozicija}</a>
          ))}
          <a href="#rb-karton" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400">Razvojni karton</a>
          <a href="#rb-cilj" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400">Stanje baze</a>
        </nav>

        <section id="rb-model" className={`mt-6 scroll-mt-16 ${blok}`}>
          <h2 className={nb}>Razvojni model – pet stebrov</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {RB_NACELA.map((n, i) => (
              <div key={n.naslov} className="rounded-xl border border-slate-700 bg-slate-950/60 p-3">
                <p className="font-bold text-amber-300">{i + 1}. {n.naslov}</p>
                <p className="mt-1 text-xs text-slate-300">{n.opis}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-slate-700 p-3 text-sm">
              <p className="font-semibold">Organizacija ({RB_POGOJI.igralci} igralcev, {RB_POGOJI.igrisce})</p>
              <p className="mt-1 text-slate-300">Skupine: {RB_POGOJI.skupine.map((s) => `${s.ime} (${s.st})`).join(" · ")}</p>
              <p className="mt-1 text-slate-300">{RB_POGOJI.povrsina}</p>
              <p className="mt-1 text-slate-400">{RB_POGOJI.nacelo}</p>
            </div>
            <div className="rounded-xl border border-amber-700/60 bg-amber-950/20 p-3 text-sm">
              <p className="font-semibold text-amber-300">Kontrolno vprašanje pri vsaki vaji</p>
              <p className="mt-1 text-slate-200">{RB_VPRASANJE}</p>
            </div>
          </div>
        </section>

        <section id="rb-blok" className={`mt-6 scroll-mt-16 ${blok}`}>
          <h2 className={nb}>4-tedenski razvojni blok – gradnja napada, igra med linijami, reakcija po izgubi</h2>
          <p className="mt-1 text-xs text-slate-400">3 treningi na teden (90 min) + tekma. Vsak trening se poveže z vajami v aplikaciji.</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {RB_BLOK.map((t) => (
              <div key={t.teden} className="rounded-xl border border-slate-700 bg-slate-950/60 p-3">
                <p className="font-bold">Teden {t.teden} · <span className="text-sky-300">{t.tema}</span></p>
                <p className="mt-0.5 text-xs text-amber-200">{t.poudarek}</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {t.treningi.map((x) => (
                    <li key={x.naslov}>
                      <Link href={x.href} className="font-semibold text-blue-300 hover:underline">{x.naslov}</Link>
                      <span className="text-slate-300"> – {x.vsebina}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="rb-skeniranje" className="mt-10 scroll-mt-16">
          <h2 className="text-2xl font-black">Trening: {RB_TRENING.naslov}</h2>
          <p className="mt-1 text-sm text-slate-400">U-15 · 90 min · {RB_POGOJI.igralci} igralcev · 4 postaje</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <div className={blok}><p className={nb}>Cilj</p><p className="mt-1 text-sm">{RB_TRENING.cilj}</p></div>
            <div className={blok}>
              <p className={nb}>Učni rezultati</p>
              <ul className="mt-1 list-disc pl-5 text-sm">{RB_TRENING.rezultati.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            <div className={blok}><p className={nb}>Merjenje</p><p className="mt-1 text-sm">{RB_TRENING.meritev}</p></div>
          </div>
          <ol className="mt-4 grid gap-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {RB_TRENING_VAJE.map((v) => <li key={v.st} className="rounded-lg bg-slate-900 px-3 py-1.5"><b className="text-sky-300">{v.zacetek}–{v.konec} min</b> · {v.naslov}</li>)}
          </ol>
          {RB_TRENING_VAJE.map((v) => (
            <div key={v.st} id={`rb-skeniranje-vaja-${v.st}`} className="scroll-mt-16">
              <VajaKartica v={v} predpona={`rbs${v.st}`} animacija />
            </div>
          ))}
        </section>

        <section id="rb-postaje" className="mt-12 scroll-mt-16">
          <h2 className="text-2xl font-black">Trening: Pozicijski razvoj – 4 postaje (90 min)</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {RB_POSTAJE.map((x) => (
              <div key={x.postaja} className={blok}>
                <p className="text-lg font-black text-sky-300">Postaja {x.postaja}</p>
                <p className="font-semibold">{x.kdo}</p>
                <p className="text-sm text-slate-300">{x.tema}</p>
                <p className="mt-2 text-xs">Vaje: {x.vaje.map((v, i) => <span key={v}>{i ? " · " : ""}<a href={`#rb-${v}`} className="text-blue-300 hover:underline">{v}</a></span>)}</p>
              </div>
            ))}
          </div>
          <table className="mt-4 w-full text-sm">
            <thead><tr className="border-b border-slate-600 text-left text-xs uppercase text-slate-400"><th className="py-1 pr-3">Min</th><th className="pr-3">Vsebina</th><th>Organizacija</th></tr></thead>
            <tbody>{RB_POSTAJE_CAS.map(([c, v, o]) => <tr key={c} className="border-b border-slate-800 align-top"><td className="py-1.5 pr-3 font-bold text-sky-300">{c}</td><td className="pr-3">{v}</td><td className="text-slate-400">{o}</td></tr>)}</tbody>
          </table>
          <ul className="mt-3 list-disc pl-5 text-xs text-slate-400">{RB_POSTAJE_OPOMBE.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>


        <section id="rb-kondicija" className="mt-12 scroll-mt-16">
          <h2 className="text-2xl font-black"><span className="text-sky-300">KO</span> · Modul 1 – Kondicijska priprava U-15</h2>
          <p className="mt-1 text-sm text-slate-300">8 področij: pospeševanje · največja hitrost · zaviranje in sprememba smeri · agilnost in reakcija · moč in stabilizacija · eksplozivnost in skoki · aerobna vzdržljivost z žogo · ponavljajoče intenzivne akcije.</p>
          <div className="mt-2"><PdfGumb href="/pdf/kondicija-u15.pdf" oznaka="PDF kondicijskega modula (8 vaj z diagrami)" ime="kondicija-u15.pdf" id="pdf-kondicija" /></div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className={blok}>
              <p className={nb}>Organizacija</p>
              <ul className="mt-1 space-y-0.5 text-sm text-slate-300">
                <li><b>Igralci:</b> {KO_POGOJI.igralci}</li>
                <li><b>Skupine:</b> {KO_POGOJI.skupine}</li>
                <li><b>Igrišče:</b> {KO_POGOJI.igrisce}</li>
              </ul>
              <p className="mt-2 text-sm text-amber-200">{KO_POGOJI.nacelo}</p>
            </div>
            <div className={blok}>
              <p className={nb}>Načela odmerjanja U-15</p>
              <ul className="mt-1 space-y-1 text-sm">{KO_NACELA.map(([n, o]) => <li key={n}><b>{n}:</b> <span className="text-slate-300">{o}</span></li>)}</ul>
            </div>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {KO_VAJE.map((v) => <KarticaModula key={v.id} v={v} />)}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div id="rb-kondicija-teden" className={blok}>
              <p className={nb}>Vključitev v tedenske treninge</p>
              <table className="mt-2 w-full text-sm">
                <tbody>{KO_TEDEN.map(([d, k, o]) => <tr key={d} className="border-b border-slate-800 align-top last:border-0"><td className="whitespace-nowrap py-1 pr-3 font-semibold text-sky-300">{d}</td><td className="pr-3">{k}</td><td className="text-xs text-slate-400">{o}</td></tr>)}</tbody>
              </table>
              <p className="mt-2 text-xs text-amber-200">{KO_TEDEN_OPOMBA}</p>
            </div>
            <div id="rb-kondicija-enota" className={blok}>
              <p className={nb}>Vzorčna enota 90 min – pospešek, zaviranje, prehodi</p>
              <table className="mt-2 w-full text-sm">
                <tbody>{KO_ENOTA.map(([c, v, o]) => <tr key={c} className="border-b border-slate-800 align-top last:border-0"><td className="whitespace-nowrap py-1 pr-3 font-semibold text-sky-300">{c}</td><td className="pr-3">{v}</td><td className="text-xs text-slate-400">{o}</td></tr>)}</tbody>
              </table>
              <p className="mt-2 text-xs text-amber-200">{KO_ENOTA_OPOMBA}</p>
            </div>
          </div>
          <div id="rb-kondicija-priprave" className={`mt-3 ${blok}`}>
            <p className={nb}>Kondicija po tednih priprav T1–T9 (v konkretnih treningih)</p>
            <table className="mt-2 w-full text-sm">
              <tbody>{KO_PRIPRAVE.map(([t, d, p, vaje, tr]) => (
                <tr key={t} className="border-b border-slate-800 align-top last:border-0">
                  <td className="whitespace-nowrap py-1 pr-3 font-semibold text-sky-300">{t}</td>
                  <td className="whitespace-nowrap pr-3 text-xs text-slate-400">{d}</td>
                  <td className="pr-3">{p}</td>
                  <td className="whitespace-nowrap pr-3 text-xs">{vaje.map((x, i) => <span key={x}>{i ? " · " : ""}<a href={`#rb-${x}`} className="text-blue-300 hover:underline">{x}</a></span>)}</td>
                  <td className="text-xs text-slate-300">{tr.map(([id, o], i) => <span key={id}>{i ? " · " : ""}<Link href={`/treningi/${id}`} className="text-blue-300 hover:underline">{Number(id.slice(8))}. {Number(id.slice(5, 7))}.</Link> {o}</span>)}</td>
                </tr>
              ))}</tbody>
            </table>
            <p className="mt-2 text-xs text-amber-200">{KO_PRIPRAVE_OPOMBA}</p>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div id="rb-kondicija-obremenitev" className={blok}>
              <p className={nb}>Spremljanje obremenitve</p>
              <table className="mt-2 w-full text-sm">
                <tbody>{KO_SPREMLJANJE.map(([k, a, b]) => <tr key={k} className="border-b border-slate-800 align-top last:border-0"><td className="whitespace-nowrap py-1 pr-3 font-semibold text-sky-300">{k}</td><td className="pr-3 text-xs">{a}</td><td className="text-xs text-slate-400">{b}</td></tr>)}</tbody>
              </table>
              <p className="mt-2 text-xs text-slate-400">{KO_SPREMLJANJE_OPOMBA} <Link href="/obremenitev" className="text-blue-300 hover:underline">Obremenitev → vnos sRPE</Link></p>
            </div>
            <div id="rb-kondicija-kontrola" className={blok}>
              <p className={nb}>Kontrolni seznam trenerja</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {KO_KONTROLA_FAZE.map(([f, t]) => <div key={f}><p className="text-sm font-semibold text-amber-300">{f}</p><ul className="mt-1 space-y-1 text-xs">{t.map((x) => <li key={x}>☐ {x}</li>)}</ul></div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="rb-tehnika" className="mt-12 scroll-mt-16">
          <h2 className="text-2xl font-black"><span className="text-sky-300">TE</span> · Modul 2 – Tehnična priprava U-15</h2>
          <p className="mt-1 text-sm text-slate-300">Sprejem · podaja · vodenje · preigravanje · zaključevanje – tehnika s smerjo, odločitvijo in nasprotnikom, povezana s položaji v 1-4-3-3.</p>
          <div className="mt-2"><PdfGumb href="/pdf/tehnika-u15.pdf" oznaka="PDF tehničnega modula (5 vaj z diagrami)" ime="tehnika-u15.pdf" id="pdf-tehnika" /></div>
          <div className={`mt-3 ${blok}`}>
            <p className={nb}>Organizacija</p>
            <ul className="mt-1 space-y-0.5 text-sm text-slate-300">
              <li><b>Igralci:</b> {TE_POGOJI.igralci}</li>
              <li><b>Skupine:</b> {TE_POGOJI.skupine}</li>
              <li><b>Igrišče:</b> {TE_POGOJI.igrisce}</li>
            </ul>
            <p className="mt-2 text-sm text-amber-200">{TE_POGOJI.nacelo}</p>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {TE_VAJE.map((v) => <KarticaModula key={v.id} v={v} />)}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div id="rb-tehnika-polozaji" className={blok}>
              <p className={nb}>Tehnična prioriteta po položajih (1-4-3-3)</p>
              <table className="mt-2 w-full text-sm">
                <tbody>{TE_POLOZAJI.map(([p, k, v]) => <tr key={p} className="border-b border-slate-800 align-top last:border-0"><td className="whitespace-nowrap py-1 pr-3 font-semibold text-sky-300">{p}</td><td className="pr-3">{k}</td><td className="text-xs">{v.map((x, i) => <span key={x}>{i ? " · " : ""}<a href={`#rb-${x}`} className="text-blue-300 hover:underline">{x}</a></span>)}</td></tr>)}</tbody>
              </table>
            </div>
            <div id="rb-tehnika-napredek" className={blok}>
              <p className={nb}>Spremljanje napredka (začetek T1–T2 in konec T8)</p>
              <table className="mt-2 w-full text-sm">
                <tbody>{TE_SPREMLJANJE.map(([p, k, o]) => <tr key={p} className="border-b border-slate-800 align-top last:border-0"><td className="whitespace-nowrap py-1 pr-3 font-semibold text-sky-300">{p}</td><td className="whitespace-nowrap pr-3 text-xs">{k}</td><td className="text-xs text-slate-300">{o}</td></tr>)}</tbody>
              </table>
              <p className="mt-2 text-xs text-amber-200">{TE_SPREMLJANJE_OPOMBA} <a href="#rb-karton" className="text-blue-300 hover:underline">Razvojni karton</a></p>
            </div>
            <div className={blok}>
              <p className={nb}>Vključitev v teden</p>
              <table className="mt-2 w-full text-sm"><tbody>{TE_TEDEN.map(([d, k]) => <tr key={d} className="border-b border-slate-800 align-top last:border-0"><td className="whitespace-nowrap py-1 pr-3 font-semibold text-sky-300">{d}</td><td>{k}</td></tr>)}</tbody></table>
            </div>
            <div className={blok}>
              <p className={nb}>Kontrola kakovosti pred treningom</p>
              <ul className="mt-2 space-y-1 text-sm">{TE_KONTROLA.map((k) => <li key={k}>☐ {k}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="rb-taktika" className="mt-12 scroll-mt-16">
          <h2 className="text-2xl font-black"><span className="text-sky-300">TA</span> · Modul 3 – Taktična priprava U-15 (1-4-3-3)</h2>
          <p className="mt-1 text-sm text-slate-300">Principi po fazah · vloge linij · 6 taktičnih situacij (izhod, trikotniki, medprostori in globina, visok pritisk, kompaktnost, prehodi) · 4 enote v tednu · opazovalni list.</p>
          <div className="mt-2"><PdfGumb href="/pdf/taktika-u15.pdf" oznaka="PDF taktičnega modula (6 situacij z diagrami)" ime="taktika-u15.pdf" id="pdf-taktika" /></div>
          <div className={`mt-3 ${blok}`}>
            <p className={nb}>Organizacija</p>
            <ul className="mt-1 space-y-0.5 text-sm text-slate-300">
              <li><b>Igralci:</b> {TA_POGOJI.igralci}</li>
              <li><b>Skupine:</b> {TA_POGOJI.skupine}</li>
              <li><b>Igrišče:</b> {TA_POGOJI.igrisce}</li>
            </ul>
            <p className="mt-2 text-sm text-amber-200">{TA_POGOJI.nacelo}</p>
          </div>
          <div id="rb-taktika-model" className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {TA_MODEL.map(([f, t, k]) => (
              <div key={f} className={blok}>
                <p className={nb}>{f}</p>
                <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-sm">{t.map((x) => <li key={x}>{x}</li>)}</ol>
                <p className="mt-2 text-xs text-slate-400">{k.map((c) => `${c} ${principiPoKodi[c]?.naslov ?? ""}`.trim()).join(" · ")}</p>
              </div>
            ))}
          </div>
          <div className={`mt-3 ${blok}`}>
            <p className={nb}>Vloge linij v 1-4-3-3</p>
            <table className="mt-2 w-full text-sm"><tbody>{TA_LINIJE.map(([l, o]) => <tr key={l} className="border-b border-slate-800 align-top last:border-0"><td className="whitespace-nowrap py-1 pr-3 font-semibold text-sky-300">{l}</td><td>{o}</td></tr>)}</tbody></table>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {TA_VAJE.map((v) => <KarticaModula key={v.id} v={v} />)}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div id="rb-taktika-teden" className={blok}>
              <p className={nb}>Štiri enote v tednu</p>
              <table className="mt-2 w-full text-sm"><tbody>{TA_TEDEN.map(([e, t, o, v]) => <tr key={e} className="border-b border-slate-800 align-top last:border-0"><td className="whitespace-nowrap py-1 pr-3 font-semibold text-sky-300">{e}</td><td className="pr-3"><b>{t}</b><span className="block text-xs text-slate-400">{o}</span></td><td className="whitespace-nowrap text-xs">{v.map((x, i) => <span key={x}>{i ? " · " : ""}<a href={`#rb-${x}`} className="text-blue-300 hover:underline">{x}</a></span>)}</td></tr>)}</tbody></table>
              <p className="mt-2 text-xs text-amber-200">{TA_TEDEN_OPOMBA}</p>
            </div>
            <div id="rb-taktika-opazovanje" className={blok}>
              <p className={nb}>Opazovalni list – merljiva opazovanja</p>
              <table className="mt-2 w-full text-sm"><tbody>{TA_OPAZOVANJE.map(([p, k, z]) => <tr key={p} className="border-b border-slate-800 align-top last:border-0"><td className="py-1 pr-3 font-semibold text-sky-300">{p}</td><td className="pr-3 text-xs">{k}</td><td className="text-xs text-slate-400">{z}</td></tr>)}</tbody></table>
              <p className="mt-2 text-xs text-slate-400">{TA_OPAZOVANJE_OPOMBA} <Link href="/video" className="text-blue-300 hover:underline">Video studio</Link></p>
            </div>
          </div>
          <div className={`mt-3 ${blok}`}>
            <p className={nb}>Kontrola kakovosti pred izvedbo</p>
            <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">{TA_KONTROLA.map((k) => <li key={k}>☐ {k}</li>)}</ul>
          </div>
        </section>

        {RB_POZICIJE.map((p) => (
          <section key={p.id} id={`rb-${p.id}`} className="mt-12 scroll-mt-16">
            <h2 className="text-2xl font-black"><span className="text-sky-300">{p.kratica}</span> · {p.pozicija}</h2>
            {p.razvojniCilj && <p className="mt-1 text-sm text-amber-200"><b>Modul {p.modul} – razvojni cilj:</b> {p.razvojniCilj}</p>}
            <p className="mt-1 text-sm text-slate-300"><b>Fokus:</b> {p.fokus}</p>
            {p.kompetence && <p className="mt-1 text-sm text-slate-300"><b>Ključne kompetence:</b> {p.kompetence.join(" · ")}</p>}
            {p.vloge && <div className="mt-2 flex flex-wrap gap-2 text-xs">{p.vloge.map(([st, o]) => <span key={st} className="rounded-lg border border-slate-600 px-2 py-1"><b className="text-sky-300">Št. {st}</b> – {o}</span>)}</div>}
            {p.kazalniki && <p className="mt-1 text-xs text-slate-400"><b>Kazalniki za karton:</b> {p.kazalniki.map(([k, o]) => `${k} (${o})`).join(" · ")}</p>}
            <p className="mt-1 text-sm text-slate-300"><b>Individualni cilji (izberi enega za 4–6 tednov):</b> {p.cilji.join(" · ")}</p>
            {RB_TEDEN[p.id] && (
              <div id={`rb-${p.id}-teden`} className="mt-3 rounded-xl border border-slate-700 bg-slate-900/60 p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Tedenska uporaba ({p.kratica})</p>
                <table className="mt-1 w-full text-sm">
                  <tbody>{RB_TEDEN[p.id].map(([t, vaje, o]) => <tr key={t} className="border-b border-slate-800 align-top last:border-0"><td className="whitespace-nowrap py-1 pr-3 font-semibold text-sky-300">{t}</td><td className="whitespace-nowrap pr-3">{vaje.map((n, i) => <span key={n}>{i ? " · " : ""}<a href={`#rb-${p.id}-${n}`} className="text-blue-300 hover:underline">{n}</a></span>)}</td><td className="text-slate-300">{o}</td></tr>)}</tbody>
                </table>
              </div>
            )}
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {p.vaje.map((v) => (
                <article key={v.id} id={`rb-${v.id}`} className="scroll-mt-16 rounded-2xl border border-slate-700 bg-slate-950/60 p-4">
                  <h3 className="text-lg font-bold"><span className="text-sky-300">{v.id}</span> {v.naslov}{v.vloga && <span className="ml-2 rounded bg-slate-800 px-1.5 py-0.5 align-middle text-xs font-semibold text-amber-300">vloga {v.vloga}</span>}</h3>
                  <p className="mt-1 text-xs text-slate-400">{v.organizacija} · {v.doza}</p>
                  <div className="mt-3"><TakticniDiagram d={v.diagram} id={`rbd-${v.id}`} animacija /></div>
                  <ol className="mt-3 list-decimal space-y-0.5 pl-5 text-sm">{v.potek.map((x) => <li key={x}>{x}</li>)}</ol>
                  <p className="mt-2 text-sm text-amber-200"><b>Poudarki:</b> {v.poudarki.join(" · ")}</p>
                  <div className="mt-2 grid gap-1 text-xs text-slate-300 sm:grid-cols-2">
                    <p><b className="text-emerald-300">Individualni cilj:</b> {v.cilj}</p>
                    <p><b className="text-emerald-300">Merilo:</b> {v.merilo}</p>
                    <p><b className="text-slate-100">Progresija ↑</b> {v.progresija}</p>
                    <p><b className="text-slate-100">Regresija ↓</b> {v.regresija}</p>
                  </div>
                  {v.napake && (
                    <div className="mt-2 text-xs">
                      <b className="text-red-300">Najpogostejše napake → popravek</b>
                      <ul className="mt-0.5 space-y-0.5">{v.napake.map(([n, pp]) => <li key={n}><span className="text-slate-300">{n}</span> <span className="text-emerald-300">→ {pp}</span></li>)}</ul>
                    </div>
                  )}
                  <p className="mt-2 text-xs text-slate-400">Principi: {v.principi.map((k) => `${k} ${principiPoKodi[k]?.naslov ?? ""}`.trim()).join(" · ")}</p>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section id="rb-profil" className={`mt-12 scroll-mt-16 ${blok}`}>
          <h2 className={nb}>Razvojni profil igralca – 9 kazalnikov</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {RB_KAZALNIKI.map(([k, o]) => (
              <div key={k} className="rounded-lg border border-slate-700 p-2 text-sm"><b>{k}</b><span className="block text-xs text-slate-400">{o}</span></div>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-300"><b>Ocenjevanje:</b> {RB_OCENJEVANJE.join(" → ")}. Oceno gradimo na več igralnih situacijah, nikoli na enem treningu.</p>
          <p className="mt-2 text-sm">
            Zapis opažanj in naloge: <Link href="/razvoj#rz-naloge" className="text-blue-300 hover:underline">Razvoj igralcev → razvojne naloge</Link> ·{" "}
            <Link href="/razvoj#rz-pozicije" className="text-blue-300 hover:underline">profili pozicij</Link> ·{" "}
            <Link href="/video" className="text-blue-300 hover:underline">Video studio</Link>
          </p>
        </section>
        <section id="rb-karton" className={`mt-6 scroll-mt-16 ${blok}`} data-pozicije={JSON.stringify(Object.fromEntries(IGRALNE.map((p) => [p.kratica, { pozicija: p.pozicija, kazalniki: p.kazalniki ?? [] }])))}>
          <h2 className={nb}>Razvojni karton igralca</h2>
          <p className="mt-1 text-xs text-slate-400">Lestvica: {RB_LESTVICA.map(([n, o]) => `${n} = ${o}`).join(" · ")}. {RB_PRAVILO_OCENE}</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <label className="text-xs text-slate-400">Številka igralca (samo številka)
              <input id="rbk-st" inputMode="numeric" className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-2 py-1.5 text-sm" placeholder="npr. 8" />
            </label>
            <label className="text-xs text-slate-400">Primarna pozicija
              <select id="rbk-prim" defaultValue="CM" className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-2 py-1.5 text-sm">{IGRALNE.map((p) => <option key={p.kratica} value={p.kratica}>{p.kratica} – {p.pozicija}</option>)}</select>
            </label>
            <label className="text-xs text-slate-400">Sekundarna pozicija
              <select id="rbk-sek" defaultValue="" className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-2 py-1.5 text-sm"><option value="">–</option>{IGRALNE.map((p) => <option key={p.kratica} value={p.kratica}>{p.kratica} – {p.pozicija}</option>)}</select>
            </label>
          </div>
          <div id="rbk-ocene" className="mt-3 grid gap-2 md:grid-cols-2" />
          <p className="mt-2 text-sm">Povprečna ocena: <b id="rbk-povp" className="text-amber-300">–</b></p>
          <label className="mt-2 block text-xs text-slate-400">Kontekst (v katerih situacijah si opazoval; odločitev, ne samo izid)
            <textarea id="rbk-kontekst" rows={2} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-2 py-1.5 text-sm" />
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" id="rbk-shrani" className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-500">Shrani karton</button>
            <button type="button" id="rbk-kopiraj" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:border-sky-400">Kopiraj ocenjevanje</button>
            <button type="button" id="rbk-prenesi" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:border-sky-400">Prenesi (.txt)</button>
            <span id="rbk-stanje" aria-live="polite" className="self-center whitespace-pre-line text-xs text-slate-400" />
          </div>
          <p className="mt-3 text-xs font-semibold text-slate-400">Shranjeni kartoni (zadnja ocena po številki; klik odpre):</p>
          <div id="rbk-seznam" className="mt-1 flex flex-wrap gap-2" />
          <p className="mt-2 text-xs text-slate-500">Kartoni so v tvoji zasebni shrambi, igralec samo s številko.</p>
        </section>

        <section id="rb-cilj" className={`mt-6 scroll-mt-16 ${blok}`}>
          <h2 className={nb}>Stanje baze – cilj 79 vaj</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {RB_CILJ_BAZE.map((c) => {
              const ima = RB_POZICIJE.find((p) => p.kratica === c.modul)?.vaje.length ?? 0;
              return (
                <div key={c.modul} className="rounded-lg border border-slate-700 p-2 text-sm">
                  <b>{c.modul}</b><span className="block text-lg font-black text-sky-300">{ima}/{c.cilj}</span>
                  <span className="mt-1 block h-1.5 rounded bg-slate-800"><span className="block h-1.5 rounded bg-emerald-500" style={{ width: `${Math.min(100, (100 * ima) / c.cilj)}%` }} /></span>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-slate-400">Vsaka vaja vsebuje: {RB_STANDARD_VAJE.join(", ")}. Postopek: najprej vezisti (10 popolnih vaj), nato druge pozicije – vsako vajo preverimo na treningu, preden gre naprej.</p>
          <div className="mt-3 grid gap-2 md:grid-cols-3">
            {RB_PRESOJA.map(([n, o]) => <div key={n} className="rounded-lg border border-amber-700/50 bg-amber-950/20 p-2 text-sm"><b className="text-amber-300">{n}</b><span className="block text-xs text-slate-300">{o}</span></div>)}
          </div>
        </section>
        <ZaganjalnikSkripte koda={skriptaShramba + skriptaKarton + skriptaPdfPrenos} />
      </main>
    </>
  );
}
