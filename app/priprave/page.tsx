import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import Navbar from "../components/Navbar";
import * as PP from "@/lib/priprave-primerjava";
import * as P36 from "@/lib/program-36";
import { VAJA_STAFETA, UPORABA_STAFETE } from "@/lib/aktivacija-podaje";
import VajaKartica from "../components/VajaKartica";
import { RAZVOJNI_CIKEL, razvojniCikel } from "@/lib/razvojni-cikel";
import { ogrevanjeDeli, ogrevanjePravila, ogrevanjePriprava, ogrevanjeTeden } from "@/lib/ogrevanje";
import * as HZ from "@/lib/hitrost-z-zogo";
import * as TV from "@/lib/vaje-tekmovalne";
import * as F from "@/lib/forma-13-3";
import { T1_POGOJI, T1_TEDEN, T1_OPOMBE, T1_KONTROLA, treningiT1 } from "@/lib/teden-t1";
import { T1B_POGOJI, T1B_TEDEN, T1B_OPOMBE, T1_AB, treningiT1B } from "@/lib/teden-t1b";
import { T2B_TEDEN, T2B_OPOMBE, T2B_POUDARKI, T2B_KONTROLNI, T2B_EVIDENCA, T2B_EVIDENCA_OPOMBA, treningiT2B } from "@/lib/teden-t2b";
import PdfGumb from "../components/PdfGumb";
import ProgramPoDnevih from "../components/ProgramPoDnevih";
import KondicijaZZogo, { KalkulatorKondicije } from "../components/KondicijaZZogo";
import KondicijaBrezZoge from "../components/KondicijaBrezZoge";
import SvetovalecPriprav from "../components/SvetovalecPriprav";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { skriptaPdfPrenos } from "../components/pdf-prenos";

// Evidenčni list in kontrolni seznam T2-B: vnosi se shranijo v zasebno shrambo (U15Shramba, ključ "evidenca-t2b").
const skriptaEvidenca = `document.querySelectorAll("[data-evidenca]").forEach(function (s) {
  if (s.dataset.evZagnano) return; s.dataset.evZagnano = "1";
  var K = s.dataset.evidenca;
  var polja = s.querySelectorAll("[data-ev]");
  function izracun() {
    var vsota = 0, minut = 0;
    s.querySelectorAll("[data-ev-vrstica]").forEach(function (v) {
      var k = v.dataset.evVrstica;
      var t = Number((s.querySelector("[data-ev='" + k + "-min']") || {}).value) || 0;
      var r = Number((s.querySelector("[data-ev='" + k + "-rpe']") || {}).value) || 0;
      var o = v.querySelector("[data-ev-srpe]");
      o.textContent = t && r ? String(t * r) : "—";
      vsota += t * r; minut += t;
    });
    s.querySelector("[data-ev-vsota]").textContent = vsota ? vsota + " AU" : "—";
    s.querySelector("[data-ev-minut]").textContent = minut ? minut + " min" : "—";
  }
  function zapisi() {
    var SH = window.U15Shramba; if (!SH) return;
    var d = {};
    polja.forEach(function (p) { var v = p.type === "checkbox" ? p.checked : p.value; if (v) d[p.dataset.ev] = v; });
    SH.nastavi(K, d);
  }
  s.addEventListener("input", function () { izracun(); zapisi(); });
  s.addEventListener("change", function () { izracun(); zapisi(); });
  function preberi() {
    var SH = window.U15Shramba;
    if (SH) SH.nalozi(K).then(function (d) {
      d = d || {};
      polja.forEach(function (p) { var v = d[p.dataset.ev]; if (v === undefined) return; if (p.type === "checkbox") p.checked = !!v; else p.value = v; });
      izracun();
    });
  }
  if (document.readyState === "complete") preberi(); else window.addEventListener("load", preberi);
  izracun();
});`;
import { PRIPRAVE31_TEDNI, treningiPriprave31 } from "@/lib/priprave-31";
import { hitrostBloki, hitrostNacela, hitrostPozicije, hitrostTedni, hitrostVarnost } from "@/lib/hitrost-priprave";
import {
  PRIPRAVE,
  mezocikli,
  mikrocikel,
  mikrocikelBrezTekme,
  pravilaRazporeda,
  nogometneVsebine,
  predpostavke,
  progresijaHitrosti,
  progresijaMoci,
  STRUKTURA_MOCI,
  progresijaVzdrzljivosti,
  rezervniPlan,
  spremljanje,
  tedni,
  testi,
  type Progresija,
} from "@/lib/priprave";

export const metadata: Metadata = {
  title: `Zimske priprave 2027 – ${IME_STRANI}`,
};

const BARVA_MEZO: Record<number, string> = {
  1: "bg-sky-500",
  2: "bg-blue-600",
  3: "bg-indigo-500",
};

function TabelaProgresije({ naslov, data }: { naslov: string; data: Progresija[] }) {
  return (
    <article className="rounded-xl border border-slate-700 bg-slate-900 p-5">
      <h3 className="text-lg font-semibold">{naslov}</h3>
      <div className="mt-3 space-y-4">
        {data.map((p) => (
          <div key={p.faza}>
            <p className="text-sm font-medium">
              <span className="mr-2 rounded bg-slate-800 px-2 py-0.5 text-xs">{p.tedni}</span>
              {p.faza}
            </p>
            <ul className="mt-1 list-disc pl-5 text-sm text-slate-300">
              {p.vsebina.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
            <p className="mt-1 text-xs text-slate-400">{p.volumen}</p>
            {p.merilo && <p className="mt-0.5 text-xs font-medium text-emerald-200">◎ Merilo: {p.merilo}</p>}
          </div>
        ))}
      </div>
    </article>
  );
}

const skriptaZavihki = `(function () {
  var nav = document.querySelector("[data-pp-tabs]"); if (!nav || nav.dataset.ok) return; nav.dataset.ok = "1";
  var panels = [].slice.call(document.querySelectorAll("[data-pp-panel]")), tabs = [].slice.call(nav.querySelectorAll("[data-pp-tab]"));
  function aktiviraj(k) {
    panels.forEach(function (p) { p.hidden = p.dataset.ppPanel !== k; });
    tabs.forEach(function (t) { var a = t.dataset.ppTab === k; t.setAttribute("aria-current", a ? "page" : "false"); t.style.background = a ? "#0f766e" : ""; t.style.color = a ? "#fff" : ""; t.style.borderColor = a ? "#14b8a6" : ""; });
  }
  function izHasha(skok) {
    var h = decodeURIComponent(location.hash.slice(1)), el = h && document.getElementById(h), p = el && el.closest("[data-pp-panel]");
    if (h.indexOf("pp-") === 0 && !p) p = document.querySelector('[data-pp-panel="' + h.slice(3) + '"]');
    aktiviraj(p ? p.dataset.ppPanel : (panels.some(function (x) { return !x.hidden; }) ? panels.filter(function (x) { return !x.hidden; })[0].dataset.ppPanel : "pregled"));
    if (el && skok) setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 30);
  }
  tabs.forEach(function (t) { t.addEventListener("click", function (e) { e.preventDefault(); aktiviraj(t.dataset.ppTab); history.replaceState(null, "", "#pp-" + t.dataset.ppTab); nav.scrollIntoView({ block: "start" }); }); });
  window.addEventListener("hashchange", function () { izHasha(true); });
  izHasha(true);
})();`;

export default function PripravePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm uppercase tracking-widest text-blue-400">NK Ljubljana U-15 · zimske priprave 11. 1. – 13. 3. 2027</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Program zimskih priprav T1–T9</h1>
        <p className="mt-2 max-w-3xl text-slate-300">9 tednov, 3 faze, 35 treningov in 6 tekem do prvenstvene tekme 13. 3. Začni pri svetovalcu: izberi teden in cilj.</p>
        <nav aria-label="Zavihki priprav" data-pp-tabs="" className="sticky top-14 z-20 -mx-2 mt-5 flex gap-1 overflow-x-auto border-b border-slate-700 bg-slate-950/95 px-2 pb-0 pt-2 backdrop-blur">
          <a href="#pp-pregled" data-pp-tab="pregled" className="shrink-0 whitespace-nowrap rounded-t-lg border border-b-0 px-3 py-2 text-sm font-semibold border-slate-600 text-slate-200">Pregled in svetovalec</a>
          <a href="#pp-program" data-pp-tab="program" className="shrink-0 whitespace-nowrap rounded-t-lg border border-b-0 px-3 py-2 text-sm font-semibold border-slate-600 text-slate-200">Program po dnevih</a>
          <a href="#pp-kondicija" data-pp-tab="kondicija" className="shrink-0 whitespace-nowrap rounded-t-lg border border-b-0 px-3 py-2 text-sm font-semibold border-slate-600 text-slate-200">Kondicija</a>
          <a href="#pp-taktika" data-pp-tab="taktika" className="shrink-0 whitespace-nowrap rounded-t-lg border border-b-0 px-3 py-2 text-sm font-semibold border-slate-600 text-slate-200">Taktika</a>
          <a href="#pp-orodja" data-pp-tab="orodja" className="shrink-0 whitespace-nowrap rounded-t-lg border border-b-0 px-3 py-2 text-sm font-semibold border-slate-600 text-slate-200">Orodja in testi</a>
          <a href="#pp-ozadje" data-pp-tab="ozadje" className="shrink-0 whitespace-nowrap rounded-t-lg border border-b-0 px-3 py-2 text-sm font-semibold border-slate-700 text-slate-400">Ozadje</a>
        </nav>
        <div data-pp-panel="pregled" className="pt-6">
          <span id="pp-pregled" className="block scroll-mt-28" />
        <dl className="mb-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {[
            ["Začetek priprav", PRIPRAVE.zacetek],
            ["Prva tekma zimske lige", PRIPRAVE.prvaTekmaZimskaLiga],
            ["Prva prvenstvena tekma", PRIPRAVE.prvaPrvenstvena],
            ["Obseg", `${PRIPRAVE.tednov} tednov · ${PRIPRAVE.treningovNaTeden} treningi/teden · tekma ${PRIPRAVE.ritemTekem}`],
          ].map(([o, v]) => (
            <div key={o} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2">
              <dt className="text-[11px] uppercase text-slate-400">{o}</dt>
              <dd className="text-sm font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
          <Link href="/priprave/odmor" className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-700 bg-blue-950/30 px-4 py-3 hover:border-blue-400"><span><span className="text-xs uppercase tracking-wide text-blue-300">Zdaj · za igralce</span><span className="block font-semibold">Program med odmorom 19. 12. – 10. 1.</span></span><span className="text-sm text-slate-300">1 teden počitka + 2 tedna po 3 samostojni treningi →</span></Link>
          <SvetovalecPriprav />
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Periodizacija – 3 faze: osnovna, specialna, situacijska</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {mezocikli.map((m) => (
              <article key={m.st} className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                <span className={`inline-block h-2 w-10 rounded ${BARVA_MEZO[m.st]}`} />
                <h3 className="mt-2 font-semibold">M{m.st} · {m.naslov}</h3>
                <p className="text-xs text-slate-400">{m.tedni}</p>
                <p className="mt-2 text-sm text-slate-300">{m.cilj}</p>
                {m.merila && <ul className="mt-2 space-y-0.5 text-xs text-emerald-200">{m.merila.map((x) => <li key={x}>◎ {x}</li>)}</ul>}
              </article>
            ))}
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-2 pr-3">Teden</th>
                  <th className="py-2 pr-3">Obremenitev</th>
                  <th className="py-2 pr-3">Telesni fokus</th>
                  <th className="py-2 pr-3">Nogometni fokus</th>
                  <th className="py-2">Tekma</th>
                </tr>
              </thead>
              <tbody>
                {tedni.map((t) => (
                  <tr key={t.st} className="border-t border-slate-800 align-top">
                    <td className="py-2 pr-3">
                      <span className="font-semibold">T{t.st}</span>
                      <br />
                      <span className="text-xs text-slate-400">{t.datumi}</span>
                    </td>
                    <td className="w-40 py-2 pr-3">
                      <div className="h-2 w-full rounded bg-slate-800">
                        <div className={`h-2 rounded ${BARVA_MEZO[t.mezocikel]}`} style={{ width: `${t.obremenitev}%` }} />
                      </div>
                      <span className="text-xs text-slate-400">{t.obremenitev} %</span>
                    </td>
                    <td className="py-2 pr-3 text-slate-300">{t.fokusTelesni}</td>
                    <td className="py-2 pr-3 text-slate-300">{t.fokusNogomet}</td>
                    <td className="py-2 text-slate-300">
                      {t.tekma}
                      {t.minute && <span className="block text-xs text-amber-400">{t.minute}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-slate-400">Obremenitev = % ciljne tekmovalne tedenske obremenitve (sRPE).</p>
          </div>
        </section>
        <section id="forma-13-3" className="mt-12 scroll-mt-20 rounded-xl border border-emerald-700 bg-emerald-950/20 p-5">
          <h2 className="text-2xl font-semibold">Pot do vrhunske forme 13. 3.</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-300">{F.FORMA_UVOD}</p>
          <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-emerald-300">Val obremenitve (% ciljne tekmovalne obremenitve)</h3>
          <div className="mt-2 flex h-40 items-end gap-2" role="img" aria-label="Val obremenitve po tednih T1 do T9">
            {F.VAL.map((v) => (
              <div key={v.t} className="flex h-full flex-1 flex-col items-center justify-end">
                <span className="text-xs text-slate-300">{v.proc}</span>
                <div className={`w-full rounded-t ${v.t === "T6" || v.t === "T9" ? "bg-sky-500" : v.proc >= 100 ? "bg-rose-500" : "bg-emerald-500"}`} style={{ height: `${v.proc}%` }} />
                <span className="mt-1 text-xs font-semibold text-slate-200">{v.t}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Teden</th><th className="py-1 pr-3">Faza</th><th className="py-1">Tekma / igra</th></tr></thead>
              <tbody>{F.VAL.map((v) => <tr key={v.t} className="border-t border-slate-800"><td className="py-1 pr-3"><span className="font-semibold text-emerald-200">{v.t}</span> <span className="text-xs text-slate-500">{v.datumi}</span></td><td className="py-1 pr-3 text-slate-300">{v.faza}</td><td className="py-1 text-slate-300">{v.tekma}</td></tr>)}</tbody>
            </table>
          </div>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">{F.PRAVILO_VALA.map((x) => <li key={x}>{x}</li>)}</ul>

          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-emerald-300">Zadnji teden T9 – po dnevih</h3>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {F.ZADNJI_TEDEN.map((d) => (
              <article key={d.dan} className="rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm">
                <p className="font-semibold"><span className="mr-2 rounded bg-emerald-700 px-2 py-0.5 text-xs">{d.md}</span>{d.dan} <span className="text-xs text-slate-400">· {d.min}</span></p>
                <p className="mt-1 text-slate-300">{d.vsebina}</p>
              </article>
            ))}
          </div>
          <p className="mt-1 text-xs text-slate-400">Dneve prilagodi dejanskemu urniku; MD-1 je vedno dan pred tekmo, brez kondicije.</p>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
              <h3 className="font-semibold text-emerald-300">Kako vemo, da smo v formi</h3>
              <dl className="mt-2 space-y-1 text-sm">{F.KAZALNIKI_FORME.map(([a, b]) => <div key={a}><dt className="inline font-semibold text-slate-100">{a}:</dt> <dd className="inline text-slate-300">{b}</dd></div>)}</dl>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
              <h3 className="font-semibold text-emerald-300">Minute na tekmah</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">{F.MINUTE.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>

          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-emerald-300">Nadzor: odločitev po več signalih</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-3">Signal</th><th className="py-1 pr-3">Kdaj</th><th className="py-1">Odločitev</th></tr></thead>
              <tbody>{F.SIGNALI.map(([a, b, c]) => <tr key={a} className="border-t border-slate-800 align-top"><td className="py-1 pr-3 text-slate-200">{a}</td><td className="py-1 pr-3 text-slate-400">{b}</td><td className="py-1 text-slate-300">{c}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-2 text-sm text-slate-300"><strong className="text-emerald-200">Nedeljski pregled:</strong> {F.NEDELJSKI_PREGLED}</p>
          <p className="mt-1 text-sm text-slate-300"><strong className="text-emerald-200">Merilo kakovosti vaj:</strong> {F.MERILO_KAKOVOSTI}</p>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
              <h3 className="font-semibold text-amber-300">Pred 11. 1. potrdi</h3>
              <ul className="mt-2 space-y-1 text-sm">{F.POTRDITVE.map(([a, b]) => <li key={a}><span className="text-slate-100">☐ {a}</span><br /><span className="text-xs text-slate-400">{b}</span></li>)}</ul>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
              <h3 className="font-semibold text-sky-300">Če se načrt spremeni</h3>
              <dl className="mt-2 space-y-1 text-sm">{F.PRILAGODITVE.map(([a, b]) => <div key={a}><dt className="font-semibold text-slate-100">{a}</dt><dd className="text-slate-300">{b}</dd></div>)}</dl>
            </div>
            <div className="rounded-xl border border-red-800 bg-red-950/20 p-4">
              <h3 className="font-semibold text-red-300">Česa ne delamo</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">{F.CESA_NE.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>
        </div>
        <div data-pp-panel="program" hidden className="pt-6">
          <span id="pp-program" className="block scroll-mt-28" />
          <ProgramPoDnevih />
        <section id="priprave-31" className="mt-8 scroll-mt-20 rounded-xl border border-sky-700 bg-sky-950/20 p-5">
          <h2 className="text-2xl font-semibold">Tedni T2–T9 do prvenstva 13. 3. – 31 igralcev, 65 × 30 m</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-300">Vsak trening ima razdelitev igralcev na 31, površine znotraj 65 × 30 m, časi se seštejejo v trajanje (90 min; razbremenitev T6 3 × 75 min, zmanjševanje T9 75–60 min) in merila pri glavnih vajah. Dnevi so predlog, tekme iz programa priprav – potrdi.</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-400"><tr><th className="py-1 pr-3">Teden</th><th className="pr-3">Poudarek</th><th className="pr-3">Treningi</th><th className="pr-3">sRPE treningov</th><th>Konec tedna</th></tr></thead>
              <tbody>
                {PRIPRAVE31_TEDNI.map(([tt, dat, p, konec]) => {
                  const tr = treningiPriprave31.filter((x) => x.sklop === `Priprave · ${tt}`);
                  const au = tr.reduce((s, x) => s + Number(x.posebnosti[0].match(/sRPE ≈ (\d+)/)?.[1] ?? 0), 0);
                  return (
                    <tr key={tt} className="border-t border-slate-800 align-top">
                      <td className="whitespace-nowrap py-1.5 pr-3"><b>{tt}</b><br /><span className="text-xs text-slate-400">{dat}</span></td>
                      <td className="pr-3 text-slate-300">{p}</td>
                      <td className="pr-3">{tr.map((x, i) => <span key={x.id}>{i ? " · " : ""}<Link href={`/treningi/${x.id}`} className="text-blue-300 hover:underline">{x.datum.split(",")[0].slice(0, 3)} {x.id.slice(8).replace(/^0/, "")}. {Number(x.id.slice(5, 7))}.</Link> <span className="text-xs text-slate-500">{x.trajanje}′</span></span>)}</td>
                      <td className="pr-3">{au} AU</td>
                      <td className="text-slate-300">{konec}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-400">sRPE = ciljni RPE × minute treningov (brez tekme). Tekma do 60–70 min doda ≈ 420–490 AU.</p>
        </section>
        <section id="t1-mikrocikel" className="mt-12 scroll-mt-20 rounded-xl border border-sky-700 bg-sky-950/20 p-5">
          <h2 className="text-2xl font-semibold">Prvi mikrocikel priprav – 11.–17. 1. 2027</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-300">Kakovostna vrnitev v trenažni proces, začetna ocena pripravljenosti ter nogometna in kondicijska osnova. {T1_POGOJI.igralci} · igrišče {T1_POGOJI.igrisce} · 4 treningi po 90 min · {T1_POGOJI.trenerji}. Dnevi so predlog.</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-400"><tr><th className="py-1 pr-3">Dan</th><th className="pr-3">Trening</th><th className="pr-3">Poudarek</th><th className="pr-3">RPE</th><th>sRPE (AU)</th></tr></thead>
              <tbody>
                {T1_TEDEN.map(([dan, tr, p, rpe, au]) => {
                  const t = treningiT1.find((x) => x.datum.includes(dan.split(" ").slice(1).join(" ")));
                  return (
                    <tr key={dan} className="border-t border-slate-800 align-top">
                      <td className="whitespace-nowrap py-1.5 pr-3 font-semibold">{dan}</td>
                      <td className="pr-3">{t ? <Link href={`/treningi/${t.id}`} className="text-blue-300 hover:underline">{tr}</Link> : tr}</td>
                      <td className="pr-3 text-slate-300">{p}</td>
                      <td className="pr-3">{rpe || "—"}</td>
                      <td>{au || "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">Kontrola tedna</h3>
              <table className="mt-1 w-full text-sm"><tbody>{T1_KONTROLA.map(([k, o]) => <tr key={k} className="border-t border-slate-800 align-top"><td className="py-1 pr-3 font-semibold text-sky-300">{k}</td><td className="text-slate-300">{o}</td></tr>)}</tbody></table>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">Opombe</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-300">{T1_OPOMBE.map((o) => <li key={o}>{o}</li>)}</ul>
            </div>
          </div>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Tedenski mikrocikel</h2>
          <p className="mt-1 text-sm text-slate-400">
            Vsak dan ima en prevladujoč telesni poudarek (napetost, trajanje, hitrost, aktivacija), ki ga dosežemo z nogometnimi vsebinami – velikost prostora, število igralcev in trajanje serij določajo obremenitev.
            Tekma je vsakih 14 dni, zato se izmenjujeta teden s tekmo in teden z interno igro.
          </p>

          <div className="mt-4 rounded-xl border border-amber-700 bg-amber-950/30 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-amber-300">
              Pravila razporeda (dnevi in igrišča po urniku)
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
              {pravilaRazporeda.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          <h3 className="mt-8 text-xl font-semibold">A · Teden s tekmo (T1, T3, T5, T7, T9)</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mikrocikel.map((d) => (
              <article key={d.dan} className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                <h3 className="font-semibold text-blue-300">{d.dan}</h3>
                <p className="text-xs text-slate-400">
                  {d.trajanje > 0 ? `${d.trajanje} min · ${d.prostor}` : "prosto"}
                </p>
                <p className="mt-2 text-sm">{d.telesno}</p>
                {d.nogomet.length > 0 && (
                  <ul className="mt-2 list-disc pl-5 text-sm text-slate-300">
                    {d.nogomet.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                )}
                {d.primer !== "—" && <p className="mt-3 border-t border-slate-800 pt-2 text-xs text-slate-400">{d.primer}</p>}
              </article>
            ))}
            <article className="rounded-xl border border-blue-800 bg-blue-950/40 p-5">
              <h3 className="font-semibold">MD · tekma zimske lige</h3>
              <p className="mt-2 text-sm text-slate-300">Rotacija igralcev – vsak igralec dobi minute; v T1 in T3 omejitev minut.</p>
            </article>
          </div>
          <h3 className="mt-10 text-xl font-semibold">B · Teden brez tekme (T2, T4, T8 · T6 razbremenitev)</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {mikrocikelBrezTekme.map((d) => (
              <article key={d.trening} className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                <h4 className="font-semibold text-blue-300">{d.trening}</h4>
                <p className="text-xs text-slate-400">{d.trajanje} · {d.prostor}</p>
                <p className="mt-2 text-sm">{d.telesno}</p>
                <ul className="mt-2 list-disc pl-5 text-sm text-slate-300">
                  {d.nogomet.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-slate-800 pt-2 text-xs text-slate-400">{d.primer}</p>
              </article>
            ))}
          </div>
        </section>
        <Link
          href="/treningi"
          className="mt-4 block rounded-xl border border-slate-700 bg-slate-900 p-5 hover:border-blue-500"
        >
          <span className="text-sm uppercase tracking-wide text-blue-300">Podrobni treningi</span>
          <span className="mt-1 block text-lg font-semibold">T1 (11.–15. 1.) testiranje in vstop · T2 (18.–23. 1.) teden brez tekme z interno igro →</span>
        </Link>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Link
            href="/priprave/individualizacija"
            className="block rounded-xl border border-slate-700 bg-slate-900 p-5 hover:border-blue-500"
          >
            <span className="text-sm uppercase tracking-wide text-blue-300">Po testih 11. in 14. 1.</span>
            <span className="mt-1 block text-lg font-semibold">Kalkulator: osebne razdalje VIFT in ocena PHV →</span>
          </Link>
          <Link
            href="/tekme"
            className="block rounded-xl border border-slate-700 bg-slate-900 p-5 hover:border-blue-500"
          >
            <span className="text-sm uppercase tracking-wide text-blue-300">Vsaka tekma zimske lige</span>
            <span className="mt-1 block text-lg font-semibold">Tekma: kazalniki prioritet, ocene igralcev in trend →</span>
          </Link>
        </div>
        </div>
        <div data-pp-panel="kondicija" hidden className="pt-6">
          <span id="pp-kondicija" className="block scroll-mt-28" />
        <KondicijaZZogo />
        <KondicijaBrezZoge />
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Telesna priprava – progresije</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-400">Vsaka stopnja ima vsebino, odmerek in merilo napredka. V naslednjo stopnjo greš, ko je merilo doseženo – ne samo zato, ker je minil teden.</p>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <TabelaProgresije naslov="Moč in pliometrija (moč A + moč B)" data={progresijaMoci} />
            <TabelaProgresije naslov="Hitrost (ponavljalna metoda, 2–3 min odmora)" data={progresijaHitrosti} />
            <TabelaProgresije naslov="Vzdržljivost in specialna vzdržljivost" data={progresijaVzdrzljivosti} />
          </div>
          <div id="priprave-moc-obnova" className="mt-6 scroll-mt-20 rounded-xl border border-emerald-700 bg-emerald-950/20 p-5">
            <h3 className="text-lg font-semibold text-emerald-200">Moč, pliometrija in obnova v pripravah</h3>
            <dl className="mt-3 grid gap-3 md:grid-cols-2">
              {STRUKTURA_MOCI.map((x) => (
                <div key={x.naslov} className="rounded-lg border border-slate-700 bg-slate-900/60 p-3 text-sm">
                  <dt className="font-semibold text-slate-100">{x.naslov}</dt>
                  <dd className="mt-1 text-slate-300">{x.besedilo}</dd>
                </div>
              ))}
            </dl>
            <Link href="/treningi/periodizacija#pravila-obnove" className="mt-3 inline-block text-sm text-emerald-300 hover:underline">Pravila obnove in tedenski razpored →</Link>
          </div>
        </section>
        <section id="ogrevanje" className="mt-12 scroll-mt-20">
          <h2 className="text-2xl font-semibold">Ogrevanje – sistem A / B / C (U-15)</h2>
          <p className="mt-1 text-sm text-slate-400">Štirje deli od vrha navzdol: segrevanje → mobilnost → aktivacija → priprava. Vsak dan eno zaporedje (stolpec A, B ali C) in priprava po tipu treninga; ~15 min.</p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-2 pr-3">Gibanje</th>
                  <th className="py-2 pr-3">A</th>
                  <th className="py-2 pr-3">B</th>
                  <th className="py-2">C</th>
                </tr>
              </thead>
              {ogrevanjeDeli.map((d) => (
                <tbody key={d.del}>
                  <tr className="border-t-2 border-slate-600 bg-slate-900">
                    <td colSpan={4} className="py-2">
                      <span className="font-semibold text-blue-300">{d.del}</span> <span className="text-slate-400">· {d.cas} · {d.namen}</span>
                      <span className="block text-xs text-emerald-300">{d.odmerek}</span>
                    </td>
                  </tr>
                  {d.vrstice.map(([g, a, b, c]) => (
                    <tr key={g} className="border-t border-slate-800 align-top">
                      <td className="py-1.5 pr-3 font-medium text-slate-300">{g}</td>
                      <td className="py-1.5 pr-3">{a}</td>
                      <td className="py-1.5 pr-3">{b}</td>
                      <td className="py-1.5">{c}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>

          <h3 className="mt-8 text-lg font-semibold">4 · Priprava po tipu treninga</h3>
          <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ogrevanjePriprava.map((p) => (
              <article key={p.tip} className="rounded-lg border border-slate-700 bg-slate-900 p-3">
                <p className="font-semibold">{p.tip}</p>
                <p className="text-xs text-slate-400">{p.kdaj}</p>
                <ul className="mt-1 list-disc pl-5 text-sm text-slate-300">
                  {p.vsebina.map((v) => <li key={v}>{v}</li>)}
                </ul>
                <p className="mt-1 text-xs text-emerald-300">{p.odmerek}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <article className="rounded-xl border border-slate-700 bg-slate-900 p-4">
              <h3 className="font-semibold">Razpored v tednu</h3>
              <ul className="mt-2 space-y-2 text-sm">
                {ogrevanjeTeden.map((t) => (
                  <li key={t.dan}>
                    <span className="font-medium">{t.dan}:</span> zaporedje <b className="text-blue-300">{t.zaporedje}</b> + {t.priprava.toLowerCase()}
                    <span className="block text-xs text-slate-400">{t.opomba}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-xl border border-amber-700/60 bg-amber-950/20 p-4">
              <h3 className="font-semibold text-amber-300">Pravila</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {ogrevanjePravila.map((v) => <li key={v}>{v}</li>)}
              </ul>
            </article>
          </div>
          <div id="aktivacija-stafeta" className="scroll-mt-20">
            <p className="mt-6 text-sm text-slate-300"><b className="text-blue-300">Tekmovalna aktivacija:</b> {UPORABA_STAFETE}</p>
            <VajaKartica v={VAJA_STAFETA} predpona="st" />
          </div>
        </section>
        <section id="hitrost" className="mt-12 scroll-mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold">Hitrost – program priprav (U-15)</h2>
              <p className="mt-1 text-sm text-slate-400">Pospešek 0–20 m, sprememba smeri, krivuljni šprint, največja hitrost, ponavljajoči šprinti in upor – prilagojeno U-15.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/treningi/predloga-hitrost" className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500">Predloga treninga hitrosti (MD-2) →</Link>
              <a href="#hitrost-z-zogo-priprave" className="rounded-xl border border-rose-500/60 px-4 py-2 text-sm font-semibold text-rose-200 hover:bg-rose-950/40">Hitrost z žogo ↓</a>
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {hitrostNacela.map((n, i) => (
              <article key={n.naslov} className="rounded-xl border border-slate-700 bg-slate-900 p-4">
                <h3 className="font-semibold"><span className="mr-2 text-blue-400">{i + 1}.</span>{n.naslov}</h3>
                <p className="mt-1 text-sm text-slate-300">{n.besedilo}</p>
                <p className="mt-2 text-sm text-emerald-300"><span className="font-semibold">U-15: </span>{n.u15}</p>
              </article>
            ))}
          </div>

          <h3 className="mt-8 text-lg font-semibold">Bloki in odmerki</h3>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-2 pr-3">Blok</th>
                  <th className="py-2 pr-3">Izvedba</th>
                  <th className="py-2 pr-3">Odmerek</th>
                  <th className="py-2 pr-3">Odmor</th>
                  <th className="py-2">Tedni</th>
                </tr>
              </thead>
              <tbody>
                {hitrostBloki.map((b) => (
                  <tr key={b.blok} className="border-t border-slate-800 align-top">
                    <td className="py-2 pr-3 font-medium">{b.blok}</td>
                    <td className="py-2 pr-3 text-slate-300">{b.izvedba}</td>
                    <td className="py-2 pr-3 text-slate-300">{b.odmerek}</td>
                    <td className="py-2 pr-3 text-slate-300">{b.odmor}</td>
                    <td className="py-2 text-slate-400">{b.tedni}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-8 text-lg font-semibold">Razpored po tednih</h3>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {hitrostTedni.map((t) => (
              <article key={t.teden} className="rounded-lg border border-slate-700 bg-slate-900 p-3">
                <p className="text-sm font-semibold"><span className="mr-2 rounded bg-blue-600 px-2 py-0.5 text-xs">{t.teden}</span>{t.kdaj}</p>
                <p className="mt-1 text-sm text-slate-300">{t.vsebina}</p>
                <p className="mt-1 text-xs text-slate-400">Volumen: {t.volumen}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <article className="rounded-xl border border-amber-700/60 bg-amber-950/20 p-4">
              <h3 className="font-semibold text-amber-300">Varnost in pravila (U-15)</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {hitrostVarnost.map((v) => <li key={v}>{v}</li>)}
              </ul>
            </article>
            <article className="rounded-xl border border-slate-700 bg-slate-900 p-4">
              <h3 className="font-semibold">Starti po pozicijah</h3>
              <ul className="mt-2 space-y-1 text-sm">
                {hitrostPozicije.map((p) => (
                  <li key={p.pozicija}><span className="font-medium">{p.pozicija}:</span> <span className="text-slate-300">{p.poudarek}</span></li>
                ))}
              </ul>
            </article>
          </div>

          <div id="hitrost-z-zogo-priprave" className="mt-10 scroll-mt-20 rounded-xl border border-rose-800/70 bg-rose-950/10 p-4">
            <h3 className="text-lg font-semibold text-rose-200">Hitrost z žogo – razpored v pripravah (T1–T9)</h3>
            <p className="mt-1 max-w-3xl text-sm text-slate-300">{HZ.HZ_PRIPRAVE_UVOD}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {HZ.HZ_PRIPRAVE.map((t) => (
                <article key={t.teden} className="rounded-lg border border-slate-700 bg-slate-900 p-3">
                  <p className="text-sm font-semibold"><span className="mr-2 rounded bg-rose-600 px-2 py-0.5 text-xs">{t.teden}</span>{t.kdaj}</p>
                  <p className="mt-1 text-sm text-slate-300">{t.vaje}</p>
                  <p className="mt-1 text-xs text-slate-400">Odmerek: {t.odmerek}</p>
                </article>
              ))}
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
              {HZ.HZ_PRIPRAVE_PRAVILA.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <h4 className="mt-5 text-sm font-semibold text-slate-200">Test (T1 in T8)</h4>
            <ul className="mt-1 space-y-1 text-sm">
              {HZ.HZ_TEST.map((r) => <li key={r.test}><span className="font-medium text-rose-200">{r.test}:</span> <span className="text-slate-300">{r.izvedba} ({r.zapis})</span></li>)}
            </ul>
            <h4 className="mt-5 text-sm font-semibold text-slate-200">Šest vaj</h4>
            {HZ.HZ_VAJE.map(({ stopnja, vaja }) => (
              <details key={vaja.st} className="mt-2 rounded-xl border border-slate-700 bg-slate-900/60 p-3">
                <summary className="cursor-pointer font-semibold text-slate-100">
                  <span className="mr-2 text-xs font-bold text-rose-300">Vaja {vaja.st} · {stopnja}</span>{vaja.naslov}
                </summary>
                <VajaKartica v={vaja} predpona={`hzp${vaja.st}`} />
              </details>
            ))}
            <p className="mt-3 text-xs text-slate-400">Sestavine in načela: <Link href="/metodika#hitrost-z-zogo" className="text-rose-300 underline">Metodika → Hitrost z žogo</Link>.</p>
          </div>
        </section>
        </div>
        <div data-pp-panel="taktika" hidden className="pt-6">
          <span id="pp-taktika" className="block scroll-mt-28" />
        <section className="mt-12 rounded-xl border border-cyan-800/60 bg-slate-900 p-5">
          <h2 className="text-2xl font-semibold">{RAZVOJNI_CIKEL.naslov}</h2>
          <p className="text-sm text-cyan-300">{RAZVOJNI_CIKEL.obdobje}</p>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {razvojniCikel.map((t) => (
              <li key={t.teden} className="rounded-lg border border-slate-700 p-3 text-sm">
                <span className="font-bold">{t.teden}</span> <span className="text-slate-400">{t.datumi}</span>
                <span className="block font-semibold">{t.naslov}</span>
              </li>
            ))}
          </ol>
          <Link href="/moduli#razvojni-cikel" className="mt-3 inline-block text-sm text-blue-400 hover:underline">Cikel in moduli →</Link>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Nogometne vsebine</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-400">Tri ravni vsakega treninga – posameznik, skupina, ekipa – vse izhajajo iz modela igre 1-4-3-3 in prioritet tedna.</p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {nogometneVsebine.map((n) => (
              <article key={n.tip} className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                <h3 className="font-semibold">{n.tip}</h3>
                <p className="mt-2 text-sm text-slate-300">{n.vsebina}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="vaje-priprave" className="mt-12 scroll-mt-20 rounded-xl border border-lime-800/70 bg-lime-950/10 p-5">
          <h2 className="text-2xl font-semibold">Taktične vaje po tednih – do igralne forme 13. 3.</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-300">Vsaka vaja nosi taktično temo tedna in kondicijski namen dneva. Od T1 do T9 napreduje od učenja (raven C) do tekmovalne oblike (raven A). Kartice z diagrami: Metodika → Tekmovalne vaje.</p>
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
                    <td className="py-1 pr-3">{t ? <a href={t.drugje ?? `/metodika#tv-${r.i}`} className="text-slate-100 underline decoration-slate-600 hover:text-lime-200">{t.vaja.naslov}</a> : <span className="text-slate-300">Po nasprotniku</span>}</td>
                    <td className="py-1 pr-3 font-semibold text-slate-200">{r.raven}</td>
                    <td className="py-1 pr-3 whitespace-nowrap text-slate-300">{r.doza}</td>
                    <td className="py-1 text-slate-400">{r.kondicija}</td>
                  </tr>
                );
              })}</tbody>
            </table>
          </div>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">{TV.TV_PRIPRAVE_OPOMBE.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        </div>
        <div data-pp-panel="orodja" hidden className="pt-6">
          <span id="pp-orodja" className="block scroll-mt-28" />
        <KalkulatorKondicije />
        <section id="testiranje" className="mt-12 scroll-mt-28">
          <h2 className="text-2xl font-semibold">Testiranje</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-400">Izhodišče v T1 določa osebne cone in skupine; ponovitev v T8 pokaže napredek in odloči o odmerku v T9. Vedno enak protokol, ogrevanje, ura in podlaga.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-2 pr-3">Test</th>
                  <th className="py-2 pr-3">Kaj meri</th>
                  <th className="py-2 pr-3">Kdaj</th>
                  <th className="py-2 pr-3">Cilj v T8</th>
                  <th className="py-2">Opomba</th>
                </tr>
              </thead>
              <tbody>
                {testi.map((t) => (
                  <tr key={t.test} className="border-t border-slate-800 align-top">
                    <td className="py-2 pr-3 font-medium">{t.test}</td>
                    <td className="py-2 pr-3 text-slate-300">{t.kaj}</td>
                    <td className="py-2 pr-3 text-slate-300">{t.kdaj}</td>
                    <td className="py-2 pr-3 font-medium text-emerald-200">{t.cilj ?? "—"}</td>
                    <td className="py-2 text-slate-400">{t.opomba}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="mt-12 rounded-xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="text-2xl font-semibold">Spremljanje obremenitve in zdravja</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-400">Namen: obremenitev, ki jo igralec dejansko prejme, primerjati z načrtovano in pravočasno ukrepati. Ukrepa trener, ne podatek – številke so opozorilo za pogovor z igralcem.</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {spremljanje.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Rezervni plan – vreme in igrišča</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-400">Načelo: ohrani prevladujoči poudarek dneva (moč, vzdržljivost, hitrost) in zamenjaj samo obliko.</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {rezervniPlan.map((r) => (
              <article key={r.situacija} className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                <h3 className="font-semibold">{r.situacija}</h3>
                <p className="text-xs text-slate-400">{r.kje}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                  {r.namesto.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        </div>
        <div data-pp-panel="ozadje" hidden className="pt-6">
          <span id="pp-ozadje" className="block scroll-mt-28" />
          <p className="max-w-3xl text-sm text-slate-400">Predpostavke, različice B prvih dveh tednov in primerjave z drugimi okviri. Glavni program jih ne potrebuje; ostanejo za preverjanje odločitev.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-amber-700 bg-amber-950/30 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-amber-300">Predpostavke načrta</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
              {predpostavke.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <Link
            href="/priprave/odmor"
            className="flex flex-col justify-center rounded-xl border border-blue-700 bg-blue-950/40 p-5 hover:border-blue-400"
          >
            <span className="text-sm uppercase tracking-wide text-blue-300">Za igralce</span>
            <span className="mt-1 text-xl font-semibold">Program med odmorom 19. 12. – 10. 1. →</span>
            <span className="mt-1 text-sm text-slate-400">1 teden počitka + 2 tedna po 3 kratke samostojne treninge</span>
          </Link>
        </div>
        <section id="t1-razlicica-b" className="mt-8 scroll-mt-20 rounded-xl border border-sky-700 bg-sky-950/20 p-5">
          <h2 className="text-2xl font-semibold">T1 – različica B: prvi teden brez maksimalnih testov</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-300">Pon / Tor / Čet / Sob, 4 × 90 min · {T1B_POGOJI.igralci} · {T1B_POGOJI.igrisce} · obremenitev {T1B_POGOJI.obremenitev}. Vsak trening ima glavni problem, tri učne izide in oceno 1–3 po treningu. Izberi A ali B – oba ne.</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-400"><tr><th className="py-1 pr-3">Dan</th><th className="pr-3">Trening</th><th className="pr-3">Glavni problem</th><th className="pr-3">RPE</th><th>sRPE (AU)</th></tr></thead>
              <tbody>
                {T1B_TEDEN.map(([dan, id, tema, problem, rpe, au]) => {
                  const t = treningiT1B.find((x) => x.id === id);
                  return (
                    <tr key={dan} className="border-t border-slate-800 align-top">
                      <td className="whitespace-nowrap py-1.5 pr-3 font-semibold">{dan}</td>
                      <td className="pr-3">{t ? <Link href={`/treningi/${t.id}`} className="text-blue-300 hover:underline">{tema}</Link> : tema}</td>
                      <td className="pr-3 text-slate-300">{problem}</td>
                      <td className="pr-3">{rpe || "—"}</td>
                      <td>{au || "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">A ali B</h3>
              <table className="mt-1 w-full text-sm">
                <thead className="text-xs uppercase text-slate-500"><tr><th className="py-1 pr-2 text-left"></th><th className="pr-2 text-left">A (s testi)</th><th className="text-left">B (brez testov)</th></tr></thead>
                <tbody>{T1_AB.map(([k, a, b]) => <tr key={k} className="border-t border-slate-800 align-top"><td className="py-1 pr-2 font-semibold text-sky-300">{k}</td><td className="pr-2 text-slate-300">{a}</td><td className="text-slate-300">{b}</td></tr>)}</tbody>
              </table>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">Opombe</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-300">{T1B_OPOMBE.map((o) => <li key={o}>{o}</li>)}</ul>
            </div>
          </div>
        </section>
        <section id="t2-razlicica-b" className="mt-8 scroll-mt-20 rounded-xl border border-sky-700 bg-sky-950/20 p-5">
          <h2 className="text-2xl font-semibold">T2 – različica B: podporni koti, posest in izgradnja napada (18.–24. 1.)</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-300">Nadaljevanje poti B: Pon / Tor / Čet / Sob, 4 × 90 min, 31 igralcev (8 / 8 / 8 / 7) na 65 × 30 m. Največ 2 igralni polji hkrati, ostali v tehnični nalogi ali valu. Pot A za ta teden je v tabeli T2–T9 spodaj.</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-xs uppercase text-slate-400"><tr><th className="py-1 pr-3">Dan</th><th className="pr-3">Trening</th><th className="pr-3">Glavni problem</th><th className="pr-3">RPE</th><th>sRPE (AU)</th></tr></thead>
              <tbody>
                {T2B_TEDEN.map(([dan, id, tema, problem, rpe, au]) => {
                  const t = treningiT2B.find((x) => x.id === id);
                  return (
                    <tr key={dan} className="border-t border-slate-800 align-top">
                      <td className="whitespace-nowrap py-1.5 pr-3 font-semibold">{dan}</td>
                      <td className="pr-3">{t ? <Link href={`/treningi/${t.id}`} className="text-blue-300 hover:underline">{tema}</Link> : tema}</td>
                      <td className="pr-3 text-slate-300">{problem}</td>
                      <td className="pr-3">{rpe || "—"}</td>
                      <td>{au || "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">Trije skupni učni poudarki tedna</h3>
              <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-slate-200">{T2B_POUDARKI.map((o) => <li key={o}>{o}</li>)}</ol>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">Opombe</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-300">{T2B_OPOMBE.map((o) => <li key={o}>{o}</li>)}</ul>
            </div>
          </div>
          <div id="t2b-evidenca" data-evidenca="evidenca-t2b" className="mt-5 scroll-mt-20 rounded-lg border border-slate-700 bg-slate-900/40 p-4">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">Kontrolni seznam trenerja (pred vsako enoto)</h3>
            <ul className="mt-2 space-y-1 text-sm text-slate-200">
              {T2B_KONTROLNI.map((k, i) => (
                <li key={k}><label className="flex items-start gap-2"><input type="checkbox" data-ev={`kontrola-${i}`} className="mt-1" /> <span>{k}</span></label></li>
              ))}
            </ul>
            <h3 className="mt-4 text-sm font-bold uppercase tracking-wide text-slate-400">Evidenčni list tedna</h3>
            <div className="mt-1 overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="text-xs uppercase text-slate-400"><tr><th className="py-1 pr-2">Dan</th><th className="pr-2">Prisotnih</th><th className="pr-2">Trajanje (min)</th><th className="pr-2">RPE 1–10</th><th className="pr-2">sRPE</th><th>Glavna ugotovitev / prilagoditev</th></tr></thead>
                <tbody>
                  {T2B_EVIDENCA.map(([k, d]) => (
                    <tr key={k} data-ev-vrstica={k} className="border-t border-slate-800">
                      <td className="whitespace-nowrap py-1 pr-2 font-semibold">{d}</td>
                      <td className="pr-2"><input data-ev={`${k}-pris`} type="number" inputMode="numeric" min={0} max={31} className="w-16 rounded bg-slate-800 px-2 py-1" /></td>
                      <td className="pr-2"><input data-ev={`${k}-min`} type="number" inputMode="numeric" min={0} max={120} className="w-16 rounded bg-slate-800 px-2 py-1" /></td>
                      <td className="pr-2"><input data-ev={`${k}-rpe`} type="number" inputMode="numeric" min={1} max={10} className="w-14 rounded bg-slate-800 px-2 py-1" /></td>
                      <td className="pr-2 font-semibold" data-ev-srpe="">—</td>
                      <td><input data-ev={`${k}-ugot`} type="text" maxLength={200} className="w-full rounded bg-slate-800 px-2 py-1" placeholder="brez imen igralcev" /></td>
                    </tr>
                  ))}
                  <tr className="border-t border-slate-700 font-semibold"><td className="py-1">Skupaj</td><td></td><td data-ev-minut="">—</td><td></td><td data-ev-vsota="">—</td><td className="text-xs font-normal text-slate-400">cilj poti B ≈ 2070 AU (brez tekme)</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-slate-400">{T2B_EVIDENCA_OPOMBA} Brez imen – samo številke.</p>
            <p className="mt-1">Stanje shrambe: <span data-shramba-stanje="" className="text-sm text-slate-400">⏳ Nalagam podatke …</span></p>
          </div>
          <PdfGumb href="/pdf/prirocnik-t2b.pdf" oznaka="Tedenski priročnik T2-B (naslovnica, kontrolni in evidenčni list + 4 treningi)" ime="prirocnik-t2b.pdf" id="pdf-prirocnik-t2b" />
          <ZaganjalnikSkripte koda={skriptaEvidenca + skriptaPdfPrenos} />
        </section>
        <section id="primerjava-36" className="mt-8 scroll-mt-20 rounded-xl border border-amber-700/70 bg-amber-950/10 p-5">
          <h2 className="text-2xl font-semibold">Primerjava z 9-tedenskim programom (36 enot)</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-300">Naš načrt T1–T9 ostane (35 treningov, izdelanih do vaje natančno). Iz programa je prevzeto, kar je manjkalo; kjer se razlikujemo, je razlog zapisan, pri »odloči« čaka tvoja odločitev.</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead><tr className="border-b border-slate-600 text-left text-xs uppercase text-slate-400"><th className="py-1 pr-3">Teden</th><th className="pr-3">9-tedenski program</th><th className="pr-3">Naš načrt</th><th className="pr-3">Ocena</th><th>Opomba</th></tr></thead>
              <tbody>{P36.PRIMERJAVA_36.map((r) => (
                <tr key={r.teden} className="border-b border-slate-800 align-top">
                  <td className="whitespace-nowrap py-1.5 pr-3 font-semibold text-sky-300">{r.teden}<span className="block text-xs font-normal text-slate-400">{r.datum}</span></td>
                  <td className="pr-3 text-slate-300">{r.program}</td>
                  <td className="pr-3">{r.nas}</td>
                  <td className="pr-3"><span className={`rounded px-1.5 py-0.5 text-xs font-bold ${r.ocena === "enako" ? "bg-emerald-900/60 text-emerald-300" : r.ocena === "drugače" ? "bg-sky-900/60 text-sky-300" : "bg-amber-900/60 text-amber-300"}`}>{r.ocena}</span></td>
                  <td className="text-xs text-slate-300">{r.opomba}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div><p className="text-sm font-semibold text-emerald-300">Prevzeto</p><ul className="mt-1 list-disc pl-5 text-sm">{P36.PREVZETO_36.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><p className="text-sm font-semibold text-slate-300">Ne prevzeto – zakaj</p><ul className="mt-1 list-disc pl-5 text-sm text-slate-400">{P36.NE_PREVZETO_36.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </section>
        <section id="primerjava-okvir" className="mt-12 scroll-mt-20 rounded-xl border border-teal-800 bg-slate-900 p-5">
          <h2 className="text-2xl font-semibold">Preverjanje: naš načrt proti 6-tedenskemu okviru obremenitve</h2>
          <p className="mt-1 text-sm text-slate-400">
            Primerjava z uveljavljenim 6-tedenskim okvirom (tedenski sRPE starejših mladincev) – ali naš 9-tedenski načrt sledi istim načelom. Številke okvira so izhodišče, ne pravilo.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-teal-300">6-tedenski okvir</h3>
              <table className="mt-2 w-full text-left text-sm">
                <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-2">Teden</th><th className="py-1 pr-2">Fokus</th><th className="py-1 pr-2">AU</th><th className="py-1">% vrha</th></tr></thead>
                <tbody>{PP.OKVIR_6_TEDNOV.map((t) => (
                  <tr key={t.teden} className="border-t border-slate-800"><td className="py-1 pr-2 font-semibold">{t.teden}</td><td className="py-1 pr-2 text-slate-300">{t.fokus}</td><td className="py-1 pr-2">{t.au}</td><td className="py-1">{t.pct} %</td></tr>
                ))}</tbody>
              </table>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-teal-300">Naš načrt (orientacija: 100 % ≈ {PP.VRH_U15_AU} AU)</h3>
              <table className="mt-2 w-full text-left text-sm">
                <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-2">Teden</th><th className="py-1 pr-2">%</th><th className="py-1 pr-2">≈ AU</th><th className="py-1">Sprememba</th></tr></thead>
                <tbody>{PP.NAS_NACRT.map((t) => (
                  <tr key={t.teden} className="border-t border-slate-800"><td className="py-1 pr-2 font-semibold">{t.teden}</td><td className="py-1 pr-2">{t.pct} %</td><td className="py-1 pr-2">{t.au}</td><td className={`py-1 ${t.porast !== null && t.porast < 0 ? "text-sky-300" : "text-slate-300"}`}>{t.porast === null ? "–" : `${t.porast > 0 ? "+" : ""}${t.porast}`}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </div>
          <h3 className="mt-5 text-sm font-semibold text-slate-200">Ugotovitve</h3>
          <ul className="mt-2 grid gap-2 text-sm md:grid-cols-2">
            {PP.UGOTOVITVE.map((u) => (
              <li key={u.tema} className={`rounded-lg border p-3 ${u.ocena === "ok" ? "border-emerald-800" : "border-amber-700"}`}>
                <span className={`font-semibold ${u.ocena === "ok" ? "text-emerald-300" : "text-amber-300"}`}>{u.ocena === "ok" ? "✓" : "!"} {u.tema}</span>
                <span className="mt-1 block text-xs text-slate-400">Okvir: {u.okvir}</span>
                <span className="mt-1 block text-slate-300">Mi: {u.mi}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-lg bg-slate-950 p-3 text-sm text-slate-300"><b className="text-teal-300">Vaja za T4:</b> {PP.VAJA_PRITISK_PRIPRAVE}</p>
          <p className="mt-2 text-sm"><Link href="/obremenitev" className="text-teal-300 hover:underline">Kalkulator intervalov 30-15 in hitrostnih con (stran Obremenitev) →</Link></p>
        </section>
        </div>
        <ZaganjalnikSkripte koda={skriptaZavihki} />
      </main>
    </>
  );
}
