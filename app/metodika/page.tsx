import type { Metadata } from "next";
import Link from "next/link";
import { IME_STRANI } from "@/lib/sistem";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import VajaKartica from "../components/VajaKartica";
import PdfGumb from "../components/PdfGumb";
import TakticniDiagram from "../components/TakticniDiagram";
import * as OB from "@/lib/obramba-metodika";
import * as BB from "@/lib/bocni-branilci";
import * as DP from "@/lib/vaja-dva-prostora";
import * as OD from "@/lib/metoda-odlocanje";
import * as VO from "@/lib/vaje-odlocanje";
import * as HZ from "@/lib/hitrost-z-zogo";
import * as P3 from "@/lib/proti-343";
import * as ROT from "@/lib/rotacija-prostor";
import * as PL from "@/lib/prosta-linija";
import * as P52 from "@/lib/proti-352";
import { PROTI_SISTEMI } from "@/lib/proti-sistemi";
import { MATCHPACK, SKLOP_12, CONE_GOLA, ENAJSTMETROVKE } from "@/lib/matchpack";
import { skriptaShramba } from "../components/shramba";
import { skriptaMatchpack } from "./matchpack-skripta";
import * as ZN from "@/lib/izhod-zunaj-notri";
import * as KR from "@/lib/hitra-krila";
import * as MS from "@/lib/menjava-strani";
import * as TV from "@/lib/vaje-tekmovalne";

export const metadata: Metadata = { title: `Igra in metodika – ${IME_STRANI}` };

const skriptaOdpri = String.raw`
(function () {
  var h = location.hash.slice(1), c = h && document.getElementById(h);
  for (var d = c; d; d = d.parentElement) if (d.tagName === "DETAILS") d.open = true;
  if (c) c.scrollIntoView();
})();
`;

const POVEZAVE = [
  { href: "/game-model", ikona: "◎", naslov: "Model igre", opis: "načela N, O, PN, PO" },
  { href: "/moduli", ikona: "◈", naslov: "Razvojni moduli", opis: "tematski sklopi z vajami" },
  { href: "/treningi/arhiv", ikona: "▣", naslov: "Arhiv vaj", opis: "pretekli treningi in vaje" },
  { href: "/priprave#ogrevanje", ikona: "↻", naslov: "Ogrevanje A / B / C", opis: "+ štafeta podaj (MD-1)" },
  { href: "/priprave#hitrost", ikona: "⚡", naslov: "Hitrost", opis: "program za U-15" },
  { href: "/razvojna-baza#rb-vrh", ikona: "⌖", naslov: "Baza vaj po pozicijah", opis: "GK, CB, FB, CM, W, ST · 4-tedenski blok" },
  { href: "/ball-mastery#bm-vrh", ikona: "●", naslov: "Ball Mastery", opis: "72 animiranih vaj · 8 sklopov" },
  { href: "/nov-trening", ikona: "＋", naslov: "Nov trening", opis: "sestavi iz vaj" },
];

export default function MetodikaPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-3xl font-extrabold">Igra in metodika</h1>
        <p className="mt-1 text-sm text-slate-400">Kako igramo in kako to učimo: model igre, moduli, metodike po temah in knjižnica vaj.</p>
        <nav aria-label="Metodika" className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
          {POVEZAVE.map((x) => (
            <Link key={x.href} href={x.href} className="rounded-xl border border-slate-700 bg-slate-900 p-3 hover:border-blue-500">
              <span className="block font-semibold text-orange-300">{x.ikona} {x.naslov}</span>
              <span className="block text-xs text-slate-400">{x.opis}</span>
            </Link>
          ))}
        </nav>
        <h2 className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Metodike po temah</h2>
        <details id="racionalno-odlocanje" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
            <span className="transition group-open:rotate-90">▸</span>
            Racionalno odločanje pod pritiskom – metoda v 5 stopnjah <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <div className="mt-2 max-w-3xl rounded-xl border border-amber-600/60 bg-amber-950/20 p-3 text-sm">
            <p className="text-xs font-bold uppercase tracking-wide text-amber-300">Naša opredelitev racionalnosti v igri</p>
            <p className="mt-1 text-slate-200">{P3.RACIONALNOST_OPREDELITEV}</p>
          </div>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{OD.ODL_UVOD}</p>
          <p className="mt-2 max-w-3xl text-sm text-slate-400"><strong className="text-slate-200">Veščina (opazljivo):</strong> {OD.ODL_VESCINA}</p>
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Štiri vprašanja pred sprejemom</h3>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-slate-300">{OD.ODL_VPRASANJA.map(([a, b]) => <li key={a}><strong className="text-amber-200">{a}</strong>{b ? " " + b : ""}</li>)}</ol>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Kratki trenerski klici</h3>
              <dl className="mt-2 space-y-1">{OD.ODL_KLICI.map(([a, b]) => <div key={a}><dt className="inline font-semibold text-amber-200">{a}</dt> <dd className="inline text-slate-300">– {b}</dd></div>)}</dl>
            </div>
          </div>
          <h3 className="mt-5 text-sm font-bold text-slate-200">Stopnje razvoja</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Stopnja</th><th className="py-1 pr-3">Poudarek</th><th className="py-1 pr-3">Učno okolje</th><th className="py-1 pr-3">Omejitev</th><th className="py-1">Kriterij za prehod</th></tr></thead>
              <tbody>{OD.ODL_STOPNJE.map((r) => <tr key={r.st} className="border-t border-slate-800"><td className="py-1 pr-3 font-semibold text-amber-200">{r.st}</td><td className="py-1 pr-3 text-slate-300">{r.poudarek}</td><td className="py-1 pr-3 text-slate-300">{r.okolje}</td><td className="py-1 pr-3 text-slate-300">{r.omejitev}</td><td className="py-1 text-slate-300">{r.kriterij}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-400">{OD.ODL_STOPNJE_OPOMBA}</p>
          <div className="mt-4 rounded-xl border border-slate-700 bg-slate-900/60 p-3 text-sm">
            <h3 className="font-bold text-slate-200">Načela metode</h3>
            <ul className="mt-2 space-y-1 text-slate-300">{OD.ODL_NACELA.map(([a, b]) => <li key={a}><strong className="text-amber-200">{a}</strong> {b}</li>)}</ul>
          </div>
          <h3 className="mt-5 text-sm font-bold text-slate-200">Blok šestih tednov (zima)</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Teden</th><th className="py-1 pr-3">Poudarek</th><th className="py-1 pr-3">Ključna vaja</th><th className="py-1">Preverba</th></tr></thead>
              <tbody>{OD.ODL_BLOK.map((r) => <tr key={r.teden} className="border-t border-slate-800"><td className="py-1 pr-3 font-semibold text-amber-200">{r.teden}</td><td className="py-1 pr-3 text-slate-300">{r.poudarek}</td><td className="py-1 pr-3 text-slate-300">{r.vaja}</td><td className="py-1 text-slate-300">{r.preverba}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-400">{OD.ODL_BLOK_OPOMBA}</p>
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-3">
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Spremljanje napredka</h3>
              <dl className="mt-2 space-y-1">{OD.ODL_SPREMLJANJE.map(([a, b]) => <div key={a}><dt className="font-semibold text-amber-200">{a}</dt><dd className="text-slate-300">{b}</dd></div>)}</dl>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Prilagoditve po ravneh in pozicijah</h3>
              <dl className="mt-2 space-y-1">{OD.ODL_INDIVIDUALIZACIJA.map(([a, b]) => <div key={a}><dt className="font-semibold text-amber-200">{a}</dt><dd className="text-slate-300">{b}</dd></div>)}</dl>
            </div>
            <div className="rounded-xl border border-red-800 bg-red-950/30 p-3">
              <h3 className="font-bold text-red-300">Tveganja metode</h3>
              <dl className="mt-2 space-y-1">{OD.ODL_TVEGANJA.map(([a, b]) => <div key={a}><dt className="font-semibold text-slate-200">{a}</dt><dd className="text-slate-300">→ {b}</dd></div>)}</dl>
            </div>
          </div>
          <h3 id="vaje-odlocanje" className="mt-6 text-sm font-bold uppercase tracking-wide text-amber-300">Vaje po stopnjah</h3>
          <p className="mt-1 max-w-3xl text-sm text-slate-400">{VO.DOZA_ODLOCANJE}</p>
          {VO.VAJE_ODLOCANJE.map(({ stopnja, vaja }) => (
            <details key={vaja.st} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">
                <span className="mr-2 text-xs font-bold text-amber-300">{stopnja}</span>{vaja.naslov}
              </summary>
              <VajaKartica v={vaja} predpona={`odl${vaja.st}`} />
            </details>
          ))}
          <div className="mt-4 rounded-xl border border-slate-700 bg-slate-900/60 p-3 text-sm">
            <h3 className="font-bold text-slate-200">Kognitivni del brez žoge</h3>
            <dl className="mt-2 space-y-1">{VO.KOGNITIVNO_ODLOCANJE.map(([a, b]) => <div key={a}><dt className="font-semibold text-amber-200">{a}</dt><dd className="text-slate-300">{b}</dd></div>)}</dl>
          </div>
          <p className="mt-4 max-w-3xl rounded-xl border border-amber-800 bg-amber-950/30 p-3 text-sm text-amber-100"><strong>Ključno sporočilo:</strong> {OD.ODL_SPOROCILO}</p>
        </details>
        <details id="tekmovalne-vaje" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-lime-300">
            <span className="transition group-open:rotate-90">▸</span>
            Tekmovalne vaje – od priprav (T1–T9) do pomladi (P1–P11) <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{TV.TV_UVOD}</p>
          <h3 className="mt-4 text-sm font-bold uppercase tracking-wide text-lime-300">Priprave 11. 1. – 13. 3.: pot do igralne forme</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {TV.TV_FAZE.map((f) => (
              <div key={f.faza} className="rounded-lg border border-slate-700 bg-slate-900/60 p-2 text-xs">
                <p className="font-semibold text-lime-200">{f.faza}</p>
                <p className="text-slate-400">{f.tedni} · raven {f.raven}</p>
                <p className="mt-1 text-slate-300">{f.cilj}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Teden</th><th className="py-1 pr-3">Dan</th><th className="py-1 pr-3">Vaja</th><th className="py-1 pr-3">Raven</th><th className="py-1 pr-3">Doza</th><th className="py-1">Kondicijski namen</th></tr></thead>
              <tbody>{TV.TV_PRIPRAVE.map((r, k) => {
                const t = r.i >= 0 ? TV.TV_VAJE[r.i] : null;
                return (
                  <tr key={k} className="border-t border-slate-800 align-top">
                    <td className="py-1 pr-3 whitespace-nowrap"><span className="font-semibold text-lime-200">{r.teden}</span> <span className="text-xs text-slate-500">{r.datumi}</span></td>
                    <td className="py-1 pr-3 text-slate-300">{r.dan}</td>
                    <td className="py-1 pr-3">{t ? <a href={t.drugje ?? `#tv-${r.i}`} className="text-slate-100 underline decoration-slate-600 hover:text-lime-200">{t.vaja.naslov}</a> : <span className="text-slate-300">Po nasprotniku</span>}</td>
                    <td className="py-1 pr-3 font-semibold text-slate-200">{r.raven}</td>
                    <td className="py-1 pr-3 whitespace-nowrap text-slate-300">{r.doza}</td>
                    <td className="py-1 text-slate-400">{r.kondicija}</td>
                  </tr>
                );
              })}</tbody>
            </table>
          </div>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">{TV.TV_PRIPRAVE_OPOMBE.map((x) => <li key={x}>{x}</li>)}</ul>
          <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-lime-300">Tekmovalni del od 13. 3.: vzdrževanje po tednih</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Teden</th><th className="py-1 pr-3">Dan</th><th className="py-1 pr-3">Model igre</th><th className="py-1 pr-3">Vaja</th><th className="py-1">Kdaj</th></tr></thead>
              <tbody>{TV.TV_VAJE.map((r, i) => (
                <tr key={i} className="border-t border-slate-800 align-top">
                  <td className="py-1 pr-3 font-semibold text-lime-200">{r.teden}</td>
                  <td className="py-1 pr-3 text-slate-300">{r.md}</td>
                  <td className="py-1 pr-3 text-slate-400">{r.koda}</td>
                  <td className="py-1 pr-3"><a href={r.drugje ? r.drugje : `#tv-${i}`} className="text-slate-100 underline decoration-slate-600 hover:text-lime-200">{r.vaja.naslov}</a></td>
                  <td className="py-1 text-slate-300">{r.kdaj}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Pravila uporabe</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">{TV.TV_PRAVILA.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Izbira po nasprotniku</h3>
              <dl className="mt-2 space-y-1">{TV.TV_IZBIRA.map(([a, b]) => <div key={a}><dt className="font-semibold text-lime-200">{a}</dt><dd className="text-slate-300">{b}</dd></div>)}</dl>
            </div>
          </div>
          <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-lime-300">Vaje</h3>
          {TV.TV_VAJE.map((r, i) => r.drugje ? null : (
            <details key={i} id={`tv-${i}`} className="mt-2 scroll-mt-20 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100"><span className="mr-2 text-xs font-bold text-lime-300">{r.teden} · {r.md}</span>{r.vaja.naslov}</summary>
              <VajaKartica v={r.vaja} predpona={`tv${i}`} />
            </details>
          ))}
          <p className="mt-2 text-xs text-slate-400">Vaje za P1 in P10 (izhod z vratarjem in 6, prosti branilec, preskok na 9) so v razdelku <a href="#proti-343" className="text-sky-300 underline">1-4-3-3 proti 1-3-4-3</a>.</p>
        </details>
        <details id="rotacija-prostor" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-lime-300">
            <span className="transition group-open:rotate-90">▸</span>
            Ustvarjanje prostora – rotiraj skupaj: vezist, napadalec, bočni (zaporedje 1-2-3, 4 vaje) <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{ROT.ROT_IDEJA}</p>
          <h3 className="mt-4 text-sm font-bold text-slate-200">Zaporedje 1-2-3 (skoraj hkrati)</h3>
          <div className="mt-2 grid gap-3 text-sm lg:grid-cols-3">
            {ROT.ROT_ZAPOREDJE.map((x) => (
              <div key={x.korak} className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
                <p className="font-bold text-lime-200"><span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-lime-400 text-xs text-slate-900">{x.korak}</span>{x.kdo}</p>
                <p className="mt-1 text-slate-300"><strong className="text-slate-200">Kaj:</strong> {x.kaj}</p>
                <p className="mt-1 text-slate-300"><strong className="text-slate-200">Učinek:</strong> {x.ucinek}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
            <div className="rounded-xl border border-amber-800/60 bg-amber-950/10 p-3">
              <h3 className="font-bold text-amber-300">Racionalna odločitev: kaj naredi branilec?</h3>
              <table className="mt-2 w-full text-left">
                <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Če</th><th className="py-1">Potem</th></tr></thead>
                <tbody>{ROT.ROT_ODLOCITEV.map((x) => <tr key={x.ce} className="border-t border-slate-800 align-top"><td className="py-1 pr-3 font-semibold text-amber-100">{x.ce}</td><td className="py-1 text-slate-300">{x.potem}</td></tr>)}</tbody>
              </table>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Pravila</h3>
              <ul className="mt-2 space-y-1 text-slate-300">{ROT.ROT_PRAVILA.map(([a, b]) => <li key={a}><strong className="text-lime-200">{a}</strong> {b}</li>)}</ul>
            </div>
          </div>
          <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-lime-300">Vaje – od zaporedja do igre</h3>
          {ROT.ROT_VAJE.map((vaja) => (
            <details key={vaja.st} id={`rot-${vaja.st}`} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100"><span className="mr-2 text-xs font-bold text-lime-300">Vaja {vaja.st}</span>{vaja.naslov}</summary>
              <VajaKartica v={vaja} predpona={`rot${vaja.st}`} />
            </details>
          ))}
          <h3 className="mt-5 text-sm font-bold text-slate-200">Kdaj v načrtu</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Kdaj</th><th className="py-1 pr-3">Vaje</th><th className="py-1 pr-3">Raven</th><th className="py-1">Doza</th></tr></thead>
              <tbody>{ROT.ROT_NACRT.map((r) => <tr key={r.kdaj} className="border-t border-slate-800"><td className="py-1 pr-3 font-semibold text-lime-200">{r.kdaj}</td><td className="py-1 pr-3 text-slate-300">{r.vaje}</td><td className="py-1 pr-3 text-slate-300">{r.raven}</td><td className="py-1 text-slate-300">{r.doza}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
            <div className="rounded-xl border border-emerald-800 bg-emerald-950/20 p-3">
              <h3 className="font-bold text-emerald-300">U-15: prilagoditve</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">{ROT.ROT_U15.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Povezano</h3>
              <p className="mt-2 text-slate-300"><a href="#tekmovalne-vaje" className="text-sky-300 underline">Tekmovalne vaje</a> (polprostor, hiter napad) · <a href="#proti-343" className="text-sky-300 underline">1-4-3-3 proti 1-3-4-3</a> · <a href="#racionalno-odlocanje" className="text-sky-300 underline">Racionalno odločanje</a></p>
            </div>
          </div>
        </details>
        <details id="prosti-pas" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
            <span className="transition group-open:rotate-90">▸</span>
            Prosti pas za zaslonom – igra 4 proti 4 (sprejemalec, zaslon, 3 vaje) <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{PL.PL_IDEJA}</p>
          <div className="mt-4 grid gap-3 text-sm lg:grid-cols-3">
            {PL.PL_VLOGE.map((x) => (
              <div key={x.vloga} className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
                <p className="font-bold text-cyan-200">{x.vloga}</p>
                <p className="mt-1 text-xs text-slate-400">{x.kje}</p>
                <p className="mt-1 text-slate-300">{x.naloga}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
            <div className="rounded-xl border border-amber-800/60 bg-amber-950/10 p-3">
              <h3 className="font-bold text-amber-300">Racionalna odločitev podajalca</h3>
              <table className="mt-2 w-full text-left">
                <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Če</th><th className="py-1">Potem</th></tr></thead>
                <tbody>{PL.PL_ODLOCITEV.map((x) => <tr key={x.ce} className="border-t border-slate-800 align-top"><td className="py-1 pr-3 font-semibold text-amber-100">{x.ce}</td><td className="py-1 text-slate-300">{x.potem}</td></tr>)}</tbody>
              </table>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Pravila</h3>
              <ul className="mt-2 space-y-1 text-slate-300">{PL.PL_PRAVILA.map(([a, b]) => <li key={a}><strong className="text-cyan-200">{a}</strong> {b}</li>)}</ul>
            </div>
          </div>
          <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-cyan-300">Vaje – od igre 4 proti 4 do igre na gol</h3>
          {PL.PL_VAJE.map((vaja) => (
            <details key={vaja.st} id={`pas-${vaja.st}`} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100"><span className="mr-2 text-xs font-bold text-cyan-300">Vaja {vaja.st}</span>{vaja.naslov}</summary>
              <VajaKartica v={vaja} predpona={`pas${vaja.st}`} />
            </details>
          ))}
          <h3 className="mt-5 text-sm font-bold text-slate-200">Kdaj v načrtu</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Kdaj</th><th className="py-1 pr-3">Vaja</th><th className="py-1">Namen</th></tr></thead>
              <tbody>{PL.PL_NACRT.map((r) => <tr key={r.kdaj} className="border-t border-slate-800"><td className="py-1 pr-3 font-semibold text-cyan-200">{r.kdaj}</td><td className="py-1 pr-3 text-slate-300">{r.vaja}</td><td className="py-1 text-slate-300">{r.namen}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-slate-400">Povezano: <a href="#rotacija-prostor" className="text-sky-300 underline">Ustvarjanje prostora z rotacijo</a> · <a href="#racionalno-odlocanje" className="text-sky-300 underline">Racionalno odločanje</a> · <a href="#tv-5" className="text-sky-300 underline">Menjava strani prek šestice</a></p>
        </details>
        <details id="izhod-zunaj-notri" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-teal-300">
            <span className="transition group-open:rotate-90">▸</span>
            Izhod zunaj–notri – gor, nazaj, skozi: 8 proti 3, notranja iz sence (3 vaje) <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{ZN.ZN_IDEJA}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Kdo</th><th className="py-1 pr-3">Naloga</th><th className="py-1">Klic</th></tr></thead>
              <tbody>{ZN.ZN_VLOGE.map((r) => <tr key={r.kdo} className="border-t border-slate-800 align-top"><td className="py-1 pr-3 font-semibold text-teal-200">{r.kdo}</td><td className="py-1 pr-3 text-slate-300">{r.naloga}</td><td className="py-1 text-slate-300">{r.klic}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-amber-800/60 bg-amber-950/10 p-3 text-sm">
            <h3 className="font-bold text-amber-300">Odločitev notranjega igralca</h3>
            <table className="mt-2 w-full text-left">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Če</th><th className="py-1">Potem</th></tr></thead>
              <tbody>{ZN.ZN_ODLOCITEV.map((x) => <tr key={x.ce} className="border-t border-slate-800 align-top"><td className="py-1 pr-3 font-semibold text-amber-100">{x.ce}</td><td className="py-1 text-slate-300">{x.potem}</td></tr>)}</tbody>
            </table>
          </div>
          <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-teal-300">Vaje – od izhoda proti 3 do igre</h3>
          {ZN.ZN_VAJE.map((vaja) => (
            <details key={vaja.st} id={`zn-${vaja.st}`} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100"><span className="mr-2 text-xs font-bold text-teal-300">Vaja {vaja.st}</span>{vaja.naslov}</summary>
              <VajaKartica v={vaja} predpona={`zn${vaja.st}`} />
            </details>
          ))}
          <h3 className="mt-5 text-sm font-bold text-slate-200">Kdaj v načrtu</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Kdaj</th><th className="py-1 pr-3">Vaja</th><th className="py-1">Namen</th></tr></thead>
              <tbody>{ZN.ZN_NACRT.map((r) => <tr key={r.kdaj} className="border-t border-slate-800"><td className="py-1 pr-3 font-semibold text-teal-200">{r.kdaj}</td><td className="py-1 pr-3 text-slate-300">{r.vaja}</td><td className="py-1 text-slate-300">{r.namen}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-emerald-800 bg-emerald-950/20 p-3 text-sm">
            <h3 className="font-bold text-emerald-300">U-15</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">{ZN.ZN_U15.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <p className="mt-3 text-sm text-slate-400">Povezano: <a href="#proti-352" className="text-sky-300 underline">Proti 1-3-5-2 (izhod 3 proti 2)</a> · <a href="#prosti-pas" className="text-sky-300 underline">Prosti pas za zaslonom</a> · <a href="#rotacija-prostor" className="text-sky-300 underline">Ustvarjanje prostora</a> · <a href="#racionalno-odlocanje" className="text-sky-300 underline">Racionalno odločanje</a></p>
        </details>
        <details id="menjava-strani" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
            <span className="transition group-open:rotate-90">▸</span>
            Menjava strani – potegni na eno stran, zaključi na drugi (igra 6 proti 5) <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{MS.MS_IDEJA}</p>
          <div className="mt-4 rounded-xl border border-amber-800/60 bg-amber-950/10 p-3 text-sm">
            <h3 className="font-bold text-amber-300">Kdaj menjati</h3>
            <table className="mt-2 w-full text-left">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Če</th><th className="py-1">Potem</th></tr></thead>
              <tbody>{MS.MS_ODLOCITEV.map((x) => <tr key={x.ce} className="border-t border-slate-800 align-top"><td className="py-1 pr-3 font-semibold text-amber-100">{x.ce}</td><td className="py-1 text-slate-300">{x.potem}</td></tr>)}</tbody>
            </table>
          </div>
          <details id="ms-1" className="mt-3 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
            <summary className="cursor-pointer font-semibold text-slate-100"><span className="mr-2 text-xs font-bold text-cyan-300">Vaja</span>{MS.VAJA_MS.naslov}</summary>
            <VajaKartica v={MS.VAJA_MS} predpona="ms1" />
          </details>
          <ul className="mt-3 space-y-1 text-sm text-slate-300">{MS.MS_NACRT.map((r) => <li key={r.kdaj}><strong className="text-cyan-200">{r.kdaj}:</strong> {r.namen}</li>)}</ul>
          <p className="mt-3 text-sm text-slate-400">Povezano: <a href="#tv-5" className="text-sky-300 underline">Menjava strani prek šestice</a> · <a href="#prosti-pas" className="text-sky-300 underline">Prosti pas za zaslonom</a> · <a href="#racionalno-odlocanje" className="text-sky-300 underline">Klici »Okrog!« in »Sredina!«</a></p>
        </details>
        <details id="proti-343" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
            <span className="transition group-open:rotate-90">▸</span>
            Naš 1-4-3-3 proti 1-3-4-3 – izhod v coni 1 (3 vaje) <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{P3.P343_IDEJA}</p>
          <div className="mt-4 grid gap-3 text-sm lg:grid-cols-3">
            {P3.P343_SITUACIJE.map((x, i) => (
              <div key={i} className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
                <p className="font-bold text-sky-200">Situacija {i + 1}</p>
                <p className="mt-1 text-slate-300"><strong className="text-slate-200">Problem:</strong> {x.problem}</p>
                <p className="mt-1 text-slate-300"><strong className="text-slate-200">Rešitev:</strong> {x.resitev}</p>
                <p className="mt-1 text-amber-100/90"><strong className="text-amber-300">Racionalnost:</strong> {x.racionalnost}</p>
                <p className="mt-1 text-xs text-slate-400">Merilo: {x.merilo}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-sky-300">Vaje</h3>
          {P3.P343_VAJE.map((vaja) => (
            <details key={vaja.st} id={`p343-${vaja.st}`} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100"><span className="mr-2 text-xs font-bold text-sky-300">Situacija {vaja.st}</span>{vaja.naslov}</summary>
              <VajaKartica v={vaja} predpona={`p343${vaja.st}`} />
            </details>
          ))}
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Teme za celoten načrt proti 1-3-4-3</h3>
              <dl className="mt-2 space-y-1">{P3.P343_TEME.map(([a, b]) => <div key={a}><dt className="inline font-semibold text-sky-200">{a}:</dt> <dd className="inline text-slate-300">{b}</dd></div>)}</dl>
            </div>
            <div className="rounded-xl border border-emerald-800 bg-emerald-950/20 p-3">
              <h3 className="font-bold text-emerald-300">U-15: prilagoditve</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">{P3.P343_U15.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </details>
        <details id="proti-352" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
            <span className="transition group-open:rotate-90">▸</span>
            Naš 1-4-3-3 proti 1-3-5-2 – izhod, hrbet bočnega vezista, pritisk (3 vaje) <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{P52.P352_IDEJA}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Nasprotnik</th><th className="py-1 pr-3">Posledica za nas</th><th className="py-1">Naš odgovor</th></tr></thead>
              <tbody>{P52.P352_TOCKE.map((r) => <tr key={r.njihovo} className="border-t border-slate-800 align-top"><td className="py-1 pr-3 font-semibold text-sky-200">{r.njihovo}</td><td className="py-1 pr-3 text-slate-300">{r.posledica}</td><td className="py-1 text-slate-300">{r.nas}</td></tr>)}</tbody>
            </table>
          </div>
          <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-sky-300">Vaje</h3>
          {P52.P352_VAJE.map((vaja) => (
            <details key={vaja.st} id={`p352-${vaja.st}`} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100"><span className="mr-2 text-xs font-bold text-sky-300">Vaja {vaja.st}</span>{vaja.naslov}</summary>
              <VajaKartica v={vaja} predpona={`p352${vaja.st}`} />
            </details>
          ))}
          <h3 className="mt-5 text-sm font-bold text-slate-200">Kdaj v načrtu</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Kdaj</th><th className="py-1 pr-3">Vaja</th><th className="py-1">Namen</th></tr></thead>
              <tbody>{P52.P352_NACRT.map((r) => <tr key={r.kdaj} className="border-t border-slate-800"><td className="py-1 pr-3 font-semibold text-sky-200">{r.kdaj}</td><td className="py-1 pr-3 text-slate-300">{r.vaja}</td><td className="py-1 text-slate-300">{r.namen}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-emerald-800 bg-emerald-950/20 p-3 text-sm">
            <h3 className="font-bold text-emerald-300">U-15</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">{P52.P352_U15.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <p className="mt-3 text-sm text-slate-400">Povezano: <a href="#proti-343" className="text-sky-300 underline">1-4-3-3 proti 1-3-4-3</a> · <a href="#tv-3" className="text-sky-300 underline">Hiter izhod po osvojitvi</a> · <a href="#tv-6" className="text-sky-300 underline">Protinapad prek devetke</a> · <a href="#tv-2" className="text-sky-300 underline">Gor–nazaj–skozi</a></p>
        </details>
        <div id="pdf-proti-sistemi" className="mt-4"><PdfGumb href="/pdf/proti-sistemi.pdf" oznaka="PDF s skicami: naš 1-4-3-3 proti 1-5-3-2, rombu in 1-3-4-2-1" ime="proti-sistemom.pdf" /></div>
        {PROTI_SISTEMI.map((p) => (
          <details key={p.id} id={p.id} className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
            <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
              <span className="transition group-open:rotate-90">▸</span>
              Naš 1-4-3-3 {p.naslov.charAt(0).toLowerCase() + p.naslov.slice(1)} (1 vaja) <span className="h-px flex-1 bg-slate-800" />
            </summary>
            <p className="mt-2 max-w-3xl text-sm text-slate-300">{p.ideja}</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Nasprotnik</th><th className="py-1 pr-3">Posledica za nas</th><th className="py-1">Naš odgovor</th></tr></thead>
                <tbody>{p.tocke.map((r) => <tr key={r.njihovo} className="border-t border-slate-800 align-top"><td className="py-1 pr-3 font-semibold text-sky-200">{r.njihovo}</td><td className="py-1 pr-3 text-slate-300">{r.posledica}</td><td className="py-1 text-slate-300">{r.nas}</td></tr>)}</tbody>
              </table>
            </div>
            <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-sky-300">Vaja</h3>
            <details id={`${p.id}-vaja`} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">{p.vaja.naslov}</summary>
              <VajaKartica v={p.vaja} predpona={p.id} />
              <figure id={`${p.id}-video`} className="mt-4">
                <figcaption className="mb-2 text-xs font-bold uppercase tracking-wide text-sky-300">Video animacija vaje</figcaption>
                <video controls playsInline preload="metadata" className="w-full max-w-3xl rounded-xl border border-slate-700 bg-black"><source src={`video/${p.id}.mp4`} type="video/mp4" /><source src={`video/${p.id}.webm`} type="video/webm" /></video>
              </figure>
            </details>
            <div className="mt-4 rounded-xl border border-emerald-800 bg-emerald-950/20 p-3 text-sm">
              <h3 className="font-bold text-emerald-300">U-15</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">{p.u15.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <p className="mt-3 text-sm text-slate-400">Povezano: <a href="#proti-352" className="text-sky-300 underline">1-4-3-3 proti 1-3-5-2</a> · <a href="#proti-343" className="text-sky-300 underline">1-4-3-3 proti 1-3-4-3</a></p>
          </details>
        ))}
        <details id="matchpack" className="group mt-4 scroll-mt-20 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="cursor-pointer text-xl font-semibold">Matchpack proti nasprotniku – izberi formacijo</summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">Izberi, kako igra naslednji nasprotnik: dobiš 3 sprožilce pritiska, 2 ključna prostora za napad in 2 priporočeni vaji iz naše baze za teden pred tekmo.</p>
          <label className="mt-3 block text-sm">Formacija nasprotnika{" "}
            <select data-matchpack-izbira="" className="ml-2 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5">
              {MATCHPACK.map((m) => <option key={m.id} value={m.id}>{m.formacija}</option>)}
            </select>
          </label>
          {MATCHPACK.map((m, i) => (
            <div key={m.id} data-matchpack={m.id} hidden={i !== 0} className="mt-3 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-rose-800 bg-slate-950/60 p-3 text-sm"><p className="font-bold text-rose-300">3 sprožilci pritiska</p><ol className="mt-1 list-decimal space-y-1 pl-5 text-slate-300">{m.sprozilci.map((x) => <li key={x}>{x}</li>)}</ol></div>
              <div className="rounded-xl border border-emerald-800 bg-slate-950/60 p-3 text-sm"><p className="font-bold text-emerald-300">2 ključna prostora za napad</p><ol className="mt-1 list-decimal space-y-1 pl-5 text-slate-300">{m.prostori.map((x) => <li key={x}>{x}</li>)}</ol></div>
              <div className="rounded-xl border border-sky-800 bg-slate-950/60 p-3 text-sm"><p className="font-bold text-sky-300">2 priporočeni vaji</p><ul className="mt-1 space-y-1">{m.vaje.map((v) => <li key={v.href}><a href={v.href} className="text-blue-400 underline">{v.naslov} →</a></li>)}</ul></div>
            </div>
          ))}
          <h3 id="sklop-12" className="mt-6 scroll-mt-20 text-sm font-bold uppercase tracking-wide text-sky-300">Sklop 12 taktičnih in situacijskih tem</h3>
          <ol className="mt-2 grid gap-2 md:grid-cols-2">
            {SKLOP_12.map((t) => (
              <li key={t.st} className="rounded-xl border border-slate-800 bg-slate-950/50 p-3 text-sm">
                <p className="font-semibold text-slate-100">{t.st}. {t.tema}</p>
                <p className="mt-1 text-slate-300">{t.kaj}</p>
                <p className="mt-1">{t.vaje.map((v) => <a key={v.href + v.naslov} href={v.href} className="mr-3 text-blue-400 underline">{v.naslov} →</a>)}</p>
              </li>
            ))}
          </ol>
        </details>

        <details id="enajstmetrovke" className="group mt-4 scroll-mt-20 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="cursor-pointer text-xl font-semibold">Enajstmetrovke in cone zaključka – beleženje na treningu</summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{ENAJSTMETROVKE.ideja}</p>
          <p className="mt-2 max-w-3xl rounded-lg border border-amber-800 bg-amber-950/30 p-2 text-xs text-amber-100">{ENAJSTMETROVKE.opomba}</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3 text-sm">
            <div><p className="font-bold text-sky-300">Rutina izvajalca</p><ol className="mt-1 list-decimal space-y-1 pl-5 text-slate-300">{ENAJSTMETROVKE.rutina.map((x) => <li key={x}>{x}</li>)}</ol></div>
            <div><p className="font-bold text-sky-300">Vaja na treningu</p><ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">{ENAJSTMETROVKE.vaja.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><p className="font-bold text-sky-300">U-15</p><ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">{ENAJSTMETROVKE.u15.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          <div id="em-belezenje" className="mt-4 rounded-xl border border-slate-700 bg-slate-950/60 p-3">
            <p className="text-sm font-semibold">Beleženje (zasebna shramba, samo številke igralcev)</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
              <label>Datum <input data-em="datum" type="date" className="rounded border border-slate-700 bg-slate-950 px-2 py-1" /></label>
              <label>Št. igralca <input data-em="st" type="number" min={1} max={99} className="w-20 rounded border border-slate-700 bg-slate-950 px-2 py-1" /></label>
              <label>Vrsta <select data-em="vrsta" className="rounded border border-slate-700 bg-slate-950 px-2 py-1"><option value="11m">enajstmetrovka</option><option value="zakljucek">zaključek iz igre</option></select></label>
            </div>
            <p className="mt-2 text-xs text-slate-400">Klikni cono (pogled izvajalca), nato izid.</p>
            <div className="mt-1 grid max-w-sm grid-cols-3 gap-1 rounded-lg border-4 border-slate-200 p-1">
              {CONE_GOLA.map((c) => (
                <button key={c.id} type="button" data-em-cona={c.id} title={c.naziv} className="rounded bg-slate-800 px-1 py-3 text-xs text-slate-200 hover:bg-slate-700">
                  {c.naziv}<span data-em-proc={c.id} className="block font-bold text-emerald-300" />
                </button>
              ))}
            </div>
            <div className="mt-2 flex gap-2 text-sm">
              <button type="button" data-em-izid="gol" className="rounded-lg bg-emerald-700 px-3 py-1.5 font-semibold">Gol</button>
              <button type="button" data-em-izid="obramba" className="rounded-lg bg-amber-700 px-3 py-1.5 font-semibold">Obranjen</button>
              <button type="button" data-em-izid="mimo" className="rounded-lg bg-rose-800 px-3 py-1.5 font-semibold">Mimo okvirja</button>
              <button type="button" data-em-razveljavi="" className="rounded-lg border border-slate-600 px-3 py-1.5">Razveljavi zadnjega</button>
            </div>
            <p data-em-stanje="" className="mt-2 text-sm text-slate-300" />
            <div data-em-tabela="" className="mt-2 overflow-x-auto text-xs" />
          </div>
        </details>

        <details id="hitra-krila" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-lime-300">
            <span className="transition group-open:rotate-90">▸</span>
            Hitra krila – za hrbet, širina v valovih, 2 proti 1 na boku (3 vaje) <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{KR.KR_IDEJA}</p>
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
            <div className="rounded-xl border border-amber-800/60 bg-amber-950/10 p-3">
              <h3 className="font-bold text-amber-300">Odločitev krila</h3>
              <table className="mt-2 w-full text-left">
                <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Če</th><th className="py-1">Potem</th></tr></thead>
                <tbody>{KR.KR_ODLOCITEV.map((x) => <tr key={x.ce} className="border-t border-slate-800 align-top"><td className="py-1 pr-3 font-semibold text-amber-100">{x.ce}</td><td className="py-1 text-slate-300">{x.potem}</td></tr>)}</tbody>
              </table>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Klici</h3>
              <ul className="mt-2 space-y-1 text-slate-300">{KR.KR_KLICI.map(([a, b]) => <li key={a}><strong className="text-lime-200">{a}</strong> {b}</li>)}</ul>
            </div>
          </div>
          <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-lime-300">Vaje – od ogrevanja do igre na boku</h3>
          {KR.KR_VAJE.map((vaja) => (
            <details key={vaja.st} id={`kr-${vaja.st}`} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100"><span className="mr-2 text-xs font-bold text-lime-300">Vaja {vaja.st}</span>{vaja.naslov}</summary>
              <VajaKartica v={vaja} predpona={`kr${vaja.st}`} />
            </details>
          ))}
          <h3 className="mt-5 text-sm font-bold text-slate-200">Kdaj v načrtu</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Kdaj</th><th className="py-1 pr-3">Vaja</th><th className="py-1">Namen</th></tr></thead>
              <tbody>{KR.KR_NACRT.map((r) => <tr key={r.kdaj} className="border-t border-slate-800"><td className="py-1 pr-3 font-semibold text-lime-200">{r.kdaj}</td><td className="py-1 pr-3 text-slate-300">{r.vaja}</td><td className="py-1 text-slate-300">{r.namen}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-emerald-800 bg-emerald-950/20 p-3 text-sm">
            <h3 className="font-bold text-emerald-300">U-15</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">{KR.KR_U15.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <p className="mt-3 text-sm text-slate-400">Povezano: <a href="#bocni-branilci" className="text-sky-300 underline">Sodobni bočni branilec</a> · <a href="#hitrost-z-zogo" className="text-sky-300 underline">Hitrost z žogo</a> · <a href="#izhod-zunaj-notri" className="text-sky-300 underline">Gor – nazaj – skozi</a></p>
        </details>
        <details id="hitrost-z-zogo" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-rose-300">
            <span className="transition group-open:rotate-90">▸</span>
            Hitrost z žogo – od reakcije do igre (6 vaj) <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{HZ.HZ_UVOD}</p>
          <h3 className="mt-4 text-sm font-bold text-slate-200">Šest sestavin hitrosti z žogo</h3>
          <div className="mt-2 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {HZ.HZ_SESTAVINE.map((x) => (
              <div key={x.ime} className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
                <p className="font-semibold text-rose-200">{x.ime}</p>
                <p className="mt-1 text-slate-300">{x.kaj}</p>
                <p className="mt-1 text-xs text-slate-400">Merilo: {x.merilo}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Načela</h3>
              <ul className="mt-2 space-y-1 text-slate-300">{HZ.HZ_NACELA.map(([a, b]) => <li key={a}><strong className="text-rose-200">{a}</strong> {b}</li>)}</ul>
            </div>
            <div className="rounded-xl border border-emerald-800 bg-emerald-950/20 p-3">
              <h3 className="font-bold text-emerald-300">U-15: varnost in obseg</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">{HZ.HZ_U15.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <h3 className="mt-5 text-sm font-bold text-slate-200">Merjenje napredka</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Test</th><th className="py-1 pr-3">Izvedba</th><th className="py-1">Zapis</th></tr></thead>
              <tbody>{HZ.HZ_TEST.map((r) => <tr key={r.test} className="border-t border-slate-800"><td className="py-1 pr-3 font-semibold text-rose-200">{r.test}</td><td className="py-1 pr-3 text-slate-300">{r.izvedba}</td><td className="py-1 text-slate-300">{r.zapis}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-400">{HZ.HZ_TEST_OPOMBA}</p>
          <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-rose-300">Vaje od reakcije do igre</h3>
          {HZ.HZ_VAJE.map(({ stopnja, vaja }) => (
            <details key={vaja.st} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">
                <span className="mr-2 text-xs font-bold text-rose-300">{vaja.st} · {stopnja}</span>{vaja.naslov}
              </summary>
              <VajaKartica v={vaja} predpona={`hz${vaja.st}`} />
            </details>
          ))}
          <div className="mt-4 rounded-xl border border-slate-700 bg-slate-900/60 p-3 text-sm">
            <h3 className="font-bold text-slate-200">Kje v tednu</h3>
            <dl className="mt-2 space-y-1">{HZ.HZ_TEDEN.map(([a, b]) => <div key={a}><dt className="inline font-semibold text-rose-200">{a}:</dt> <dd className="inline text-slate-300">{b}</dd></div>)}</dl>
          </div>
        </details>
        <details id="obramba-metodika" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
            <span className="transition group-open:rotate-90">▸</span>
            Metodika obrambe – od posameznika do moštva <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            Lestvica učenja igre v obrambi, povzeta s svojimi besedami in prenesena na naš model igre (O1–O6, PO1–PO3) in teden. Vsaka stopnja gre po istem vrstnem redu oblik: čez linijo → na mala vrata → na vrata z vratarjem → čez linijo in na vrata.{" "}
            <a href={OB.OBRAMBA_VIR} target="_blank" rel="noopener noreferrer" className="text-orange-300 hover:underline">Celotno gradivo z risbami (OneDrive) →</a>{" "}
            <Link href="/game-model" className="text-orange-300 hover:underline">Model igre →</Link>
          </p>
          <h3 className="mt-4 text-sm font-bold text-slate-200">Šest ključev obrambe (veljajo od 1:1 do 11:11)</h3>
          <ul className="mt-2 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {OB.KLJUCI_OBRAMBE.map((k, i) => (
              <li key={k.kljuc} className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
                <span className="font-semibold text-orange-200">{i + 1}. {k.kljuc}</span>
                <span className="mt-1 block text-slate-400">{k.opis}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3 text-sm">
              <h3 className="font-bold text-slate-200">Posameznik – osnova</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">{OB.POSAMEZNIK.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3 text-sm">
              <h3 className="font-bold text-slate-200">Osnovno ali specialno sodelovanje</h3>
              <dl className="mt-2 space-y-2">{OB.OSNOVNO_SPECIALNO.map(([a, b]) => <div key={a}><dt className="font-semibold text-orange-200">{a}</dt><dd className="text-slate-300">{b}</dd></div>)}</dl>
              <h3 className="mt-3 font-bold text-slate-200">Opombe za U-15</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">{OB.OPOMBE_U15.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <h3 className="mt-5 text-sm font-bold text-slate-200">Lestvica – {OB.LESTVICA.length} stopenj</h3>
          {OB.LESTVICA.map((s) => (
            <details key={s.id} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">
                {s.naslov} <span className="text-sm font-normal text-slate-400">· {s.skupina} · {s.kdaj}</span>
              </summary>
              <p className="mt-2 text-sm text-slate-300">{s.organizacija}</p>
              <div className="mt-2 grid gap-3 text-sm md:grid-cols-2">
                <div><h4 className="font-semibold text-orange-200">Pravila branjenja</h4><ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">{s.pravila.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><h4 className="font-semibold text-orange-200">Napredovanje</h4><ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">{s.napredovanje.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </div>
              <p className="mt-2 flex flex-wrap gap-1 text-xs">{s.kode.map((k) => <span key={k} className="rounded bg-slate-800 px-1.5 py-0.5 font-semibold text-orange-200">{k}</span>)}</p>
            </details>
          ))}
        </details>
        <details id="dva-prostora" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-lime-300">
            <span className="transition group-open:rotate-90">▸</span>
            Prehodi med dvema prostoroma – 6 proti 6 na 8 malih vrat <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            Igra za prehode, pogled na dva prostora hkrati in hitro novo organizacijo. Kdor prej prepozna, kam gre igra, ustvari premoč, še preden žoga pride. Primerno za MD-4 in MD-3 (U13 do članov).
          </p>
          <VajaKartica v={DP.VAJA_DVA_PROSTORA} predpona="dp" />
          <div className="mt-4 grid gap-3 text-sm md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Napredovanje – 7 stopenj</h3>
              <dl className="mt-2 space-y-1">{DP.STOPNJE_DVA_PROSTORA.map(([a, b]) => <div key={a}><dt className="font-semibold text-lime-200">{a}</dt><dd className="text-slate-300">{b}</dd></div>)}</dl>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Kako spremenim obremenitev</h3>
              <dl className="mt-2 space-y-1">{DP.OBREMENITEV_DVA_PROSTORA.map(([a, b]) => <div key={a}><dt className="font-semibold text-lime-200">{a}</dt><dd className="text-slate-300">→ {b}</dd></div>)}</dl>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Kje v tednu</h3>
              <dl className="mt-2 space-y-1">{DP.TEDEN_DVA_PROSTORA.map(([a, b]) => <div key={a}><dt className="font-semibold text-lime-200">{a}</dt><dd className="text-slate-300">{b}</dd></div>)}</dl>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
              <h3 className="font-bold text-slate-200">Vprašanja med serijami</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">{DP.VPRASANJA_DVA_PROSTORA.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </details>
        <details id="bocni-branilci" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
            <span className="transition group-open:rotate-90">▸</span>
            Sodobni bočni branilec – notranji tek, zunanji tek, prehod <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            {BB.BB_UVOD} Povzeto s svojimi besedami po analizi mednarodnega mladinskega turnirja U-17 (2026) in preneseno na naš model igre.{" "}
            <Link href="/game-model" className="text-cyan-300 hover:underline">Model igre →</Link>
          </p>
          <h3 className="mt-4 text-sm font-bold text-slate-200">Kaj se spreminja</h3>
          <ul className="mt-2 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {BB.BB_OPAZANJA.map((k) => (
              <li key={k.naslov} className="rounded-xl border border-slate-700 bg-slate-900/60 p-3">
                <span className="font-semibold text-cyan-200">{k.naslov}</span>
                <span className="mt-1 block text-slate-400">{k.opis}</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-5 text-sm font-bold text-slate-200">Trije vzorci</h3>
          {BB.BB_VZORCI.map((v) => (
            <details key={v.id} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">{v.naslov}</summary>
              <div className="mt-3 grid gap-4 lg:grid-cols-2">
                <div className="space-y-2 text-sm">
                  <p><span className="font-semibold text-cyan-200">Sprožilec: </span><span className="text-slate-300">{v.sprozilec}</span></p>
                  <div><h4 className="font-semibold text-cyan-200">Kako</h4><ol className="mt-1 list-decimal space-y-1 pl-5 text-slate-300">{v.kako.map((x) => <li key={x}>{x}</li>)}</ol></div>
                  <p><span className="font-semibold text-cyan-200">Kaj ustvari: </span><span className="text-slate-300">{v.ustvari}</span></p>
                  <div><h4 className="font-semibold text-cyan-200">Napake</h4><ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">{v.napake.map((x) => <li key={x}>{x}</li>)}</ul></div>
                  <p className="flex flex-wrap gap-1 text-xs">{v.kode.map((k) => <span key={k} className="rounded bg-slate-800 px-1.5 py-0.5 font-semibold text-cyan-200">{k}</span>)}</p>
                </div>
                <TakticniDiagram d={v.diagram} id={`bb-${v.id}`} animacija />
              </div>
            </details>
          ))}
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3 text-sm">
              <h3 className="font-bold text-slate-200">Odločitev bočnega: ČE → POTEM</h3>
              <dl className="mt-2 space-y-2">{BB.BB_ODLOCITVE.map(([a, b]) => <div key={a}><dt className="text-slate-300">{a}</dt><dd className="font-semibold text-cyan-200">→ {b}</dd></div>)}</dl>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-3 text-sm">
              <h3 className="font-bold text-slate-200">Prenos na naš model in U-15</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">{BB.BB_U15.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <h3 className="mt-5 text-sm font-bold text-slate-200">Vaje – {BB.BB_VAJE.length}</h3>
          {BB.BB_VAJE.map((s) => (
            <details key={s.naslov} className="mt-2 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">
                {s.naslov} <span className="text-sm font-normal text-slate-400">· {s.kdaj}</span>
              </summary>
              <p className="mt-2 text-sm text-slate-300">{s.organizacija}</p>
              <div className="mt-2 grid gap-3 text-sm md:grid-cols-3">
                <div><h4 className="font-semibold text-cyan-200">Pravila</h4><ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">{s.pravila.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><h4 className="font-semibold text-cyan-200">Poudarki</h4><ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">{s.poudarki.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><h4 className="font-semibold text-cyan-200">Napredovanje</h4><ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">{s.napredovanje.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </div>
              <p className="mt-2 flex flex-wrap gap-1 text-xs">{s.kode.map((k) => <span key={k} className="rounded bg-slate-800 px-1.5 py-0.5 font-semibold text-cyan-200">{k}</span>)}</p>
            </details>
          ))}
        </details>
        <ZaganjalnikSkripte koda={skriptaOdpri + skriptaShramba + skriptaMatchpack} />
      </main>
    </>
  );
}
