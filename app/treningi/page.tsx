import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { treningi } from "@/lib/treningi";
import { DRIVE_MAPA, PDF_KARTICE, PDF_PRIROCNIK_TRIKOTNIKI, PDF_TRENINGI } from "@/lib/dokumenti";
import PdfGumb from "../components/PdfGumb";
import { koledarTekem } from "@/lib/tekme";
import TekmaKartica from "../components/TekmaKartica";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { POPIS_VAJ_DRIVE } from "@/lib/vaje-drive";
import { ONEDRIVE_DOKUMENTI, ONEDRIVE_KOREN, ONEDRIVE_MAPE, ONEDRIVE_VIDEI } from "@/lib/onedrive-gradivo";
import { DRIVE_MAPE_TRENINGI, DRIVE_MAPE_VIDEI, DRIVE_PREDAVANJA, DRIVE_DOKUMENTI_VAJE, DRIVE_TRENINGI_SEZONE, DRIVE_VIDEI, type Povezava } from "@/lib/drive-gradivo";
import * as OB from "@/lib/obramba-metodika";
import * as BB from "@/lib/bocni-branilci";
import * as DP from "@/lib/vaja-dva-prostora";
import VajaKartica from "../components/VajaKartica";
import TakticniDiagram from "../components/TakticniDiagram";
import { treningiPomlad } from "@/lib/treningi-pomlad";
import { SKLOP_PROGRAM, programTrikotniki } from "@/lib/program-trikotniki";

const skriptaIskanje = String.raw`
(function () {
  // Hitri dostop: prikaži naslednjih 5 datiranih treningov od danes naprej.
  var d = new Date();
  var danes = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  var vrste = Array.prototype.slice.call(document.querySelectorAll("[data-hitri]"));
  var prihodnji = vrste.filter(function (x) { return x.getAttribute("data-hitri") >= danes; }).slice(0, 5);
  vrste.forEach(function (x) { x.hidden = prihodnji.indexOf(x) < 0; });
  var ni = document.getElementById("tr-ni-prihodnjih"); if (ni) ni.hidden = prihodnji.length > 0;
})();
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
      if (q || s) sek.open = vidnih > 0;
    });
  }
  v.addEventListener("input", filtriraj); f.addEventListener("change", filtriraj);
  document.querySelectorAll('a[href="#vaje-drive"], a[href="#drive-gradivo"], a[href="#onedrive-gradivo"], a[href="#obramba-metodika"], a[href="#bocni-branilci"], a[href="#dva-prostora"]').forEach(function (a) {
    a.addEventListener("click", function () { var t = document.getElementById(a.getAttribute("href").slice(1)); if (t) t.open = true; });
  });
  var h = location.hash.slice(1), cilj = h && document.getElementById(h);
  if (cilj && cilj.tagName === "DETAILS") { cilj.open = true; cilj.scrollIntoView(); }
})();
`;

const KRATKO: Record<string, string> = {
  "predloga-tretji-igralec": "Tretji igralec in pozicijska igra",
  "predloga-central-overload": "Centralna premoč + tretji igralec + zaključek",
  "predloga-pozicijska-igra": "Pozicijska igra – gradnja A1, koridorji",
  "predloga-visok-pritisk": "Visok pritisk D3 – 3 podteme",
  "predloga-hitrost": "Hitrost v pripravah – MD-2",
};

/** Zaključeni programi – na dnu strani v arhivu (ostanejo dosegljivi). */
const ARHIV_SKLOPI = [SKLOP_PROGRAM, "Napredni taktični razvoj · Centralna premoč in tretji igralec"];
const ARHIV_PREDLOGE = ["predloga-tretji-igralec", "predloga-central-overload"];
const SKLOPI = [...new Set(treningi.map((t) => t.sklop ?? "Ostalo"))];

function SklopSekcija({ sklop }: { sklop: string }) {
  return (
          <details key={sklop} data-tr-sklop={sklop} open={sklop.startsWith("December")} className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
            <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#5ce1d2]">
              <span className="transition group-open:rotate-90">▸</span>
              {sklop}
              <span className="h-px flex-1 bg-slate-800" />
              <span className="font-normal normal-case tracking-normal text-slate-500">{treningi.filter((t) => (t.sklop ?? "Ostalo") === sklop).length} treningov</span>
            </summary>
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
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {[
                ...treningi.filter((t) => (t.sklop ?? "Ostalo") === sklop).map((t) => ({ kljuc: t.id, t, tekma: undefined })),
                ...koledarTekem.filter((k) => k.sklop === sklop).map((k) => ({ kljuc: k.datum, t: undefined, tekma: k })),
              ]
                .sort((a, b) => a.kljuc.localeCompare(b.kljuc))
                .map(({ t, tekma }) =>
                  tekma ? (
                    <li key={`tekma-${tekma.datum}-${tekma.ura}`} data-tr-besedilo={`${tekma.datum} ${tekma.dan} ${tekma.domaci} ${tekma.gostje} tekma`.toLowerCase()}>
                      <TekmaKartica tekma={tekma} kratko />
                    </li>
                  ) : t ? (
                    <li key={t.id} data-tr-besedilo={`${t.id} ${t.datum} ${t.tema} ${t.ciljTreninga} ${t.sklop ?? ""}`.toLowerCase()}>
                      <Link href={`/treningi/${t.id}`} className="flex h-full flex-col rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 hover:border-blue-500">
                        <span className="text-xs font-semibold text-slate-400">{t.datum} · {t.trajanje} min</span>
                        <span className="mt-1 font-semibold leading-snug">{t.tema}</span>
                      </Link>
                    </li>
                  ) : null,
                )}
            </ul>
          </details>
  );
}

export const metadata: Metadata = {
  title: `Treningi – ${IME_STRANI}`,
};

export default function TreningiPage() {
  const datirani = treningi.filter((t) => /^\d/.test(t.id)).sort((a, b) => a.id.localeCompare(b.id));
  const predloge = treningi.filter((t) => t.id.startsWith("predloga-") && !ARHIV_PREDLOGE.includes(t.id));
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold">Treningi in načrtovanje</h1>
            <p className="mt-1 text-sm text-slate-400">{treningi.length} treningov – vsak z diagrami, časovnico in PDF.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <details className="relative mt-4">
              <summary className="cursor-pointer list-none rounded-xl border border-slate-600 px-4 py-2.5 font-semibold text-slate-100 hover:bg-slate-800">📄 PDF-ji ▾</summary>
              <div className="absolute right-0 z-20 mt-2 flex w-72 flex-col gap-1 rounded-xl border border-slate-700 bg-slate-900 p-3 shadow-xl">
                <PdfGumb href={DRIVE_MAPA} oznaka="Vsi PDF-ji (mapa)" />
                {PDF_KARTICE.map((k) => <PdfGumb key={k.href} href={k.href} oznaka={k.oznaka} />)}
              </div>
            </details>
            <Link href="/nov-trening" className="mt-4 rounded-xl bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-500">＋ Nov trening</Link>
          </div>
        </div>
        <section className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="min-w-0 rounded-2xl border border-blue-700/70 bg-blue-950/30 p-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-300">Naslednji treningi</h2>
            <ul className="mt-2 divide-y divide-slate-800">
              {datirani.map((t, i) => (
                <li key={t.id} data-hitri={t.id} hidden={i >= 5} className="flex items-center gap-3 py-2">
                  <Link href={`/treningi/${t.id}`} className="min-w-0 flex-1 hover:text-blue-300">
                    <span className="block text-sm font-semibold">{t.datum.replace(/ 20\d\d.*$/, "")} · {t.ura}</span>
                    <span className="block truncate text-xs text-slate-400">{t.tema}</span>
                  </Link>
                  <Link href={`/treningi/${t.id}`} className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500">Načrt</Link>
                  {PDF_TRENINGI[t.id] && (
                    <a href={PDF_TRENINGI[t.id]} target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold hover:bg-white/10">PDF</a>
                  )}
                </li>
              ))}
            </ul>
            <p id="tr-ni-prihodnjih" hidden className="text-sm text-slate-400">Ni načrtovanih treningov – pošlji tedenski urnik.</p>
          </div>
          <div className="min-w-0 rounded-2xl border border-slate-700 bg-slate-900 p-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-300">Predloge (brez datuma)</h2>
            <ul className="mt-2 space-y-1.5">
              {predloge.map((t) => (
                <li key={t.id} className="flex items-center gap-2">
                  <Link href={`/treningi/${t.id}`} className="min-w-0 flex-1 truncate text-sm hover:text-blue-300 hover:underline">
                    {KRATKO[t.id] ?? t.datum.replace(/^Predloga – /, "")}
                  </Link>
                  <span className="shrink-0 text-xs text-slate-500">{t.trajanje} min</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <nav aria-label="Hitre povezave" className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {[
            { href: "/treningi/periodizacija#per-pro", ikona: "★", naslov: "Pro program pomlad", opis: `${treningiPomlad.length} treningov P1–P13`, barva: "text-amber-300" },
            { href: "/treningi/periodizacija", ikona: "▤", naslov: "Periodizacija", opis: "obdobja in sklopi", barva: "text-emerald-300" },
            { href: "/treningi/arhiv", ikona: "▣", naslov: "Arhiv in knjižnica", opis: "pretekli treningi, vaje", barva: "text-blue-300" },
            { href: "/treningi/arhiv#arhiv-cruyff", ikona: "★", naslov: "Cruyffov načrt", opis: "3 treningi, 10 vaj", barva: "text-amber-300" },
            { href: "/treningi/arhiv#arhiv-pritisk", ikona: "◆", naslov: "Igra pod pritiskom", opis: "9 vaj, A/B/C", barva: "text-rose-300" },
            { href: "#vaje-drive", ikona: "▦", naslov: "Vaje iz Drivea", opis: "99 vaj", barva: "text-[#5ce1d2]" },
            { href: "#drive-gradivo", ikona: "▶", naslov: "Videi in mape", opis: "115 videov, sezone", barva: "text-violet-300" },
            { href: "#onedrive-gradivo", ikona: "☁", naslov: "OneDrive", opis: `${ONEDRIVE_DOKUMENTI.reduce((n, g) => n + g.povezave.length, 0)} dokumentov, ${ONEDRIVE_VIDEI.reduce((n, g) => n + g.videi.length, 0)} videov`, barva: "text-sky-300" },
            { href: "#obramba-metodika", ikona: "⛨", naslov: "Metodika obrambe", opis: `${OB.LESTVICA.length} stopenj, 1:1 → tekma`, barva: "text-orange-300" },
            { href: "#dva-prostora", ikona: "⇄", naslov: "Prehodi: 2 prostora", opis: `6 proti 6 na 8 vrat, ${DP.STOPNJE_DVA_PROSTORA.length} stopenj`, barva: "text-lime-300" },
            { href: "#bocni-branilci", ikona: "⇗", naslov: "Bočni branilec", opis: `${BB.BB_VZORCI.length} vzorci teka, ${BB.BB_VAJE.length} vaje`, barva: "text-cyan-300" },
          ].map((x) =>
            x.href.startsWith("#") ? (
              <a key={x.href} href={x.href} className="rounded-xl border border-slate-700 bg-slate-900 p-3 hover:border-blue-500">
                <span className={`block font-semibold ${x.barva}`}>{x.ikona} {x.naslov}</span>
                <span className="block text-xs text-slate-400">{x.opis}</span>
              </a>
            ) : (
              <Link key={x.href} href={x.href} className="rounded-xl border border-slate-700 bg-slate-900 p-3 hover:border-blue-500">
                <span className={`block font-semibold ${x.barva}`}>{x.ikona} {x.naslov}</span>
                <span className="block text-xs text-slate-400">{x.opis}</span>
              </Link>
            ),
          )}
        </nav>
        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <input id="tr-isci" type="search" placeholder="Išči datum, temo ali vsebino …" className="min-w-64 flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" />
          <select id="tr-sklop" aria-label="Sklop" className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100">
            <option value="">Vsi treningi</option>
            {SKLOPI.filter((s) => !ARHIV_SKLOPI.includes(s)).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        {SKLOPI.filter((s) => !ARHIV_SKLOPI.includes(s)).map((sklop) => <SklopSekcija key={sklop} sklop={sklop} />)}
        <details id="vaje-drive" className="group mt-10 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#5ce1d2]">
            <span className="transition group-open:rotate-90">▸</span>
            Vaje iz Drivea – {POPIS_VAJ_DRIVE.reduce((n, v) => n + v.vaje.length, 0)} vaj iz {POPIS_VAJ_DRIVE.length} datotek <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 text-sm text-slate-400">Popis vseh vaj iz priročnikov in katalogov na Drive. Skice in podroben potek so v PDF-ju posamezne datoteke.</p>
          {POPIS_VAJ_DRIVE.map((v, i) => (
            <details key={v.datoteka} open={i === 0} className="mt-4 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2 font-semibold text-slate-100">
                <span>{v.naslov} <span className="text-sm font-normal text-slate-400">· {v.vaje.length} vaj · {v.datum.split("-").reverse().map(Number).join(". ")}</span></span>
                <PdfGumb href={v.pdf} oznaka="PDF" />
              </summary>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-xs">
                  <thead className="text-slate-400">
                    <tr><th className="py-1 pr-3">Vaja</th><th className="pr-3">Sklop</th><th className="pr-3">Oblika</th><th className="pr-3">Prostor</th><th className="pr-3">Kategorija · faza</th><th>Opomba</th></tr>
                  </thead>
                  <tbody>
                    {v.vaje.map(([ime, sklop, oblika, prostor, kat, faza, opomba], j) => (
                      <tr key={j} className="border-t border-slate-800 align-top text-slate-300">
                        <td className="py-1.5 pr-3 font-medium text-slate-100">{ime}</td>
                        <td className="pr-3">{sklop}</td>
                        <td className="pr-3">{oblika}</td>
                        <td className="pr-3">{prostor}</td>
                        <td className="pr-3">{[kat, faza].filter(Boolean).join(" · ")}</td>
                        <td className="text-slate-400">{opomba}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          ))}
        </details>
        <details id="drive-gradivo" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-violet-300">
            <span className="transition group-open:rotate-90">▸</span>
            Videi in mape s treningi (Drive) <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 text-sm text-slate-400">Povezave odprejo zasebne datoteke na tvojem Drivu. Videi so razvrščeni po temah; naslovi so poenoteni (oblika igre · poudarek).</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <SeznamPovezav naslov="Mape s treningi in vajami" povezave={DRIVE_MAPE_TRENINGI} />
            <SeznamPovezav naslov="Mape z videi" povezave={DRIVE_MAPE_VIDEI} />
            <SeznamPovezav naslov="Zbirke vaj in kondicija (dokumenti)" povezave={DRIVE_DOKUMENTI_VAJE} />
            <SeznamPovezav naslov="Predavanja in seminarji" povezave={DRIVE_PREDAVANJA} />
          </div>
          <h3 className="mt-6 text-sm font-bold text-slate-200">Videi vaj po temah – {DRIVE_VIDEI.reduce((n, g) => n + g.videi.length, 0)} posnetkov</h3>
          {DRIVE_VIDEI.map((g) => (
            <details key={g.kljuc} className="mt-3 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">{g.naslov} <span className="text-sm font-normal text-slate-400">· {g.videi.length}</span></summary>
              <ol className="mt-3 grid gap-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {g.videi.map((v, i) => (
                  <li key={v.href}><a href={v.href} target="_blank" rel="noopener noreferrer" className="text-violet-200 hover:underline">▶ {i + 1}. {v.naslov}</a></li>
                ))}
              </ol>
            </details>
          ))}
          <h3 className="mt-6 text-sm font-bold text-slate-200">Treningi prejšnjih sezon</h3>
          {DRIVE_TRENINGI_SEZONE.map((s) => (
            <details key={s.sezona} className="mt-3 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">Sezona {s.sezona} <span className="text-sm font-normal text-slate-400">· {s.treningi.length} datotek</span></summary>
              <a href={s.mapa} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-blue-400 hover:underline">Odpri mapo na Drivu →</a>
              <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {s.treningi.map((t) => (
                  <li key={t.href}><a href={t.href} target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:underline">{t.naslov}</a> <span className="text-xs text-slate-500">{t.opis}</span></li>
                ))}
              </ul>
            </details>
          ))}
        </details>
        <details id="onedrive-gradivo" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
            <span className="transition group-open:rotate-90">▸</span>
            Gradivo na OneDrivu – mape, metodika, videi <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 text-sm text-slate-400">Povezave odprejo zasebne datoteke na tvojem OneDrivu (prijava z Microsoftovim računom). Izbrano je samo trenersko gradivo; naslovi so poenoteni v slovenščini. <a href={ONEDRIVE_KOREN} target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">Odpri OneDrive →</a></p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <SeznamPovezav naslov="Mape" povezave={ONEDRIVE_MAPE} />
            {ONEDRIVE_DOKUMENTI.map((g) => <SeznamPovezav key={g.naslov} naslov={g.naslov} povezave={g.povezave} />)}
          </div>
          <h3 className="mt-6 text-sm font-bold text-slate-200">Videi po temah – {ONEDRIVE_VIDEI.reduce((n, g) => n + g.videi.length, 0)} posnetkov</h3>
          {ONEDRIVE_VIDEI.map((g) => (
            <details key={g.kljuc} className="mt-3 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">{g.naslov} <span className="text-sm font-normal text-slate-400">· {g.videi.length}</span></summary>
              <ol className="mt-3 grid gap-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {g.videi.map((x, i) => (
                  <li key={x.href}><a href={x.href} target="_blank" rel="noopener noreferrer" className="text-sky-200 hover:underline">▶ {i + 1}. {x.naslov}</a></li>
                ))}
              </ol>
            </details>
          ))}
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
                <TakticniDiagram d={v.diagram} id={`bb-${v.id}`} />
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
        <details id="arhiv" className="mt-12 rounded-2xl border border-slate-700 bg-slate-900/60 p-5">
          <summary className="cursor-pointer text-sm font-bold uppercase tracking-widest text-slate-400">Arhiv – zaključeni programi in starejše predloge</summary>
          <p className="mt-2 text-sm text-slate-400">Vsebino zdaj pokrivajo razvojni moduli in aktualne predloge. Treningi ostanejo dosegljivi za ponovno uporabo.</p>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {ARHIV_PREDLOGE.map((id) => (
              <li key={id}><Link href={`/treningi/${id}`} className="rounded-lg border border-slate-700 px-2.5 py-1 hover:border-blue-500">{KRATKO[id] ?? id}</Link></li>
            ))}
          </ul>
          {SKLOPI.filter((s) => ARHIV_SKLOPI.includes(s)).map((sklop) => <SklopSekcija key={sklop} sklop={sklop} />)}
        </details>
        <ZaganjalnikSkripte koda={skriptaIskanje} />
      </main>
    </>
  );
}

function SeznamPovezav({ naslov, povezave }: { naslov: string; povezave: Povezava[] }) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
      <h3 className="text-sm font-bold text-slate-200">{naslov}</h3>
      <ul className="mt-2 space-y-1.5 text-sm">
        {povezave.map((p) => (
          <li key={p.href}><a href={p.href} target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:underline">{p.naslov}</a> <span className="text-xs text-slate-500">– {p.opis}</span></li>
        ))}
      </ul>
    </div>
  );
}
