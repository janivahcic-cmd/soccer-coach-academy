// PDF »Seznam vseh vaj z datumi izvedbe« (po dnevih; na koncu še vaje brez datuma z zasnovanimi tedni).
// Zagon: npm run gen:seznam-vaj-pdf  →  dokumenti/seznam-vaj-po-datumih.pdf
import { createRequire } from "node:module";
import { kazaloVaj } from "../lib/vaje-po-periodizaciji.ts";
import { esc, OSNOVNI_CSS } from "./pdf-skupno.mjs";
import { treningi } from "../lib/treningi.ts";
const TEMA = new Map(treningi.map((t) => [t.id, t.tema]));

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const DNI = ["ned", "pon", "tor", "sre", "čet", "pet", "sob"];
const DEL = { "uvodni del": "U", "glavni del": "G", "zaključni del": "Z" };

const vse = kazaloVaj();
const z = [], brez = [];
for (const v of vse) {
  if (v.del === "vratarji") continue;
  const m = v.href.match(/^\/treningi\/(\d{4}-\d{2}-\d{2})/);
  if (m && m[1] < "2027-01-01") continue;
  if (m) z.push({ ...v, iso: m[1], tr: v.href.split("#")[0].slice(10) }); else brez.push(v);
}
const cas = (s) => (s.match(/^\d{1,2}:\d{2}/)?.[0] ?? "").padStart(5, "0");
z.sort((a, b) => a.iso.localeCompare(b.iso) || a.tr.localeCompare(b.tr) || cas(a.minute).localeCompare(cas(b.minute)));

const ponedeljek = (iso) => { const d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
const kratDat = (iso) => { const d = new Date(iso + "T12:00:00Z"); return `${d.getUTCDate()}. ${d.getUTCMonth() + 1}.`; };
const tedni = new Map();
for (const v of z) { const k = ponedeljek(v.iso); if (!tedni.has(k)) tedni.set(k, []); tedni.get(k).push(v); }

const OBD = { december: "December 2026", priprave: "Zimske priprave 11. 1. – 13. 3. 2027", pomlad: "Pomlad 2027" };
let zadnjeOb = "", st = 0;
const vrstice = [];
for (const [pon, vaje] of tedni) {
  const ob = vaje[0].obdobje;
  if (ob !== zadnjeOb) { vrstice.push(`<tr class="ob"><td colspan="7">${esc(OBD[ob] ?? ob)}</td></tr>`); zadnjeOb = ob; }
  const ned = new Date(pon + "T12:00:00Z"); ned.setUTCDate(ned.getUTCDate() + 6);
  const tz = vaje[0].teden && vaje[0].teden !== "December" ? ` · ${esc(vaje[0].teden)}` : "";
  vrstice.push(`<tr class="ted"><td colspan="7">Teden ${kratDat(pon)} – ${kratDat(ned.toISOString().slice(0, 10))}${tz} · ${vaje.length} vaj</td></tr>`);
  let zadnjiTr = "";
  for (const v of vaje) {
    const d = new Date(v.iso + "T12:00:00Z");
    const nov = v.tr !== zadnjiTr; zadnjiTr = v.tr;
    vrstice.push(`<tr class="${nov ? "nov" : ""}"><td class="num">${nov ? `<b>${DNI[d.getUTCDay()]} ${d.getUTCDate()}. ${d.getUTCMonth() + 1}.</b>` : ""}</td><td class="num">${nov ? esc(v.md) : ""}</td><td class="num">${esc(v.minute)}</td><td class="c">${DEL[v.del] ?? ""}</td><td>${++st}. ${esc(v.naslov)}</td><td class="m">${esc(v.pod.slice(0, 2).join(", "))}</td><td class="c">☐</td></tr>`);
  }
}

const skupine = [["Banka vaj", "Banka vaj z opisom"], ["Kondicija z žogo", "Kondicija z žogo"], ["Kondicija brez žoge", "Kondicija brez žoge"]];
const brezHtml = skupine.map(([k, ime]) => {
  const a = brez.filter((v) => v.datum === k);
  if (!a.length) return "";
  return `<tr class="ted"><td colspan="5">${esc(ime)} · ${a.length} vaj · uporaba po izbiri v predvidenih tednih</td></tr>` +
    a.map((v) => `<tr><td>${++st}. ${esc(v.naslov)}</td><td class="num">${esc(v.teden)}</td><td class="num">${esc(v.md)}</td><td class="num">${esc(v.minute)}</td><td class="c">☐</td></tr>`).join("");
}).join("");
const ostalo = brez.filter((v) => !skupine.some(([k]) => v.datum === k));

const pred = new Map();
for (const v of ostalo) { const k = v.href.split("#")[0].slice(10); if (!pred.has(k)) pred.set(k, []); pred.get(k).push(v); }
const rezIme = (id) => { const d = id.slice(8, 18); return `Rezerva (prej ${kratDat(d)}${id.endsWith("-b") ? ", B" : ""}): ${esc(TEMA.get(id) ?? id)} · brez termina`; };
const predHtml = [...pred].sort(([a], [b]) => (a.startsWith("rezerva-") ? 0 : 1) - (b.startsWith("rezerva-") ? 0 : 1) || a.localeCompare(b)).map(([id, a]) => `<tr class="ted"><td colspan="4">${id.startsWith("rezerva-") ? rezIme(id) : `Predloga: ${esc(TEMA.get(id) ?? id)} · termin po tedenskem urniku`}</td></tr>` +
  a.map((v) => `<tr><td>${++st}. ${esc(v.naslov)}</td><td class="num">${esc(v.minute)}</td><td class="c">${DEL[v.del] ?? ""}</td><td class="c">☐</td></tr>`).join("")).join("");
const prvi = z[0]?.iso, zadnji = z.at(-1)?.iso;
const dni = new Set(z.map((v) => v.tr)).size;
const CSS = `${OSNOVNI_CSS}
.naslovnica { border: 1.6pt solid #000; padding: 4mm 6mm; }
.naslovnica h1 { font-size: 18pt; }
.pod { font-size: 9pt; margin-top: 1.2mm; }
.leg { margin: 2.4mm 0 1mm; font-size: 7.4pt; color: #333; }
table.s { width: 100%; border-collapse: collapse; margin-top: 2mm; font-size: 7.6pt; }
table.s th { text-align: left; font-size: 6.4pt; text-transform: uppercase; letter-spacing: .08em; border-bottom: 1pt solid #000; padding: .8mm 1mm; }
table.s td { padding: .55mm 1mm; border-bottom: .3pt solid #ccc; vertical-align: top; }
table.s thead { display: table-header-group; }
table.s tr { break-inside: avoid; }
tr.ob td { background: #000; color: #fff; font-weight: 700; font-size: 9pt; padding: 1.2mm 2mm; }
tr.ted td { background: #e8eef5; font-weight: 700; padding: 1mm 1.4mm; border-bottom: .6pt solid #000; }
tr.nov td { border-top: .8pt solid #555; }
td.c { text-align: center; } td.m { color: #444; font-size: 6.8pt; }
.preskok { break-before: page; }
`;
const html = `<!doctype html><html lang="sl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="naslovnica"><div class="klub">NK Ljubljana · U-15 · priprave in pomlad 2027</div>
<h1>Seznam vseh vaj z datumi izvedbe</h1>
<p class="pod">${z.length} vaj na ${dni} treningih od ${kratDat(prvi)} ${prvi.slice(0, 4)} do ${kratDat(zadnji)} ${zadnji.slice(0, 4)} · na koncu še ${brez.length - ostalo.length} vaj brez datuma (banka vaj, kondicija) po tednih in ${ostalo.length} vaj v ${pred.size} rezervnih treningih in predlogah (brez termina)</p></div>
<p class="leg">Razpored po revidiranem programu 2027: v pripravah 4 enote na teden (pon, tor, čet, sob), brez dvojnih treningov. <b>Del:</b> U = uvodni, G = glavni, Z = zaključni · <b>MD</b> = dan glede na tekmo · <b>Čas</b> = ura v treningu · ☐ = kljukica, ko je vaja izvedena. Program vratarjev je v vsakem treningu posebej in ni v seznamu.</p>
<table class="s"><thead><tr><th>Datum</th><th>MD</th><th>Čas</th><th>Del</th><th>Vaja</th><th>Vsebina</th><th>✓</th></tr></thead><tbody>${vrstice.join("")}</tbody></table>
<div class="preskok"></div>
<h2>Vaje brez datuma – za izbiro v predvidenih tednih</h2>
<table class="s"><thead><tr><th>Vaja</th><th>Tedni</th><th>MD</th><th>Trajanje</th><th>✓</th></tr></thead><tbody>${brezHtml}</tbody></table>
<h2 style="margin-top:4mm">Rezervni treningi in predloge – brez termina</h2>
<table class="s"><thead><tr><th>Vaja</th><th>Čas</th><th>Del</th><th>✓</th></tr></thead><tbody>${predHtml}</tbody></table>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
const out = new URL("../dokumenti/seznam-vaj-po-datumih.pdf", import.meta.url).pathname;
await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true,
  displayHeaderFooter: true, headerTemplate: "<span></span>",
  footerTemplate: '<div style="font-size:7px;color:#64748b;width:100%;text-align:center">Seznam vaj z datumi izvedbe · stran <span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
await browser.close();
console.log("Zapisano:", out, "z datumom", z.length, "brez", brez.length, "ostalo", ostalo.length);
