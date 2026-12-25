// Vsa ogrevanja (uvodni del) iz treningov v artifaktu – vsako enkrat, z vsemi datumi izvedbe in celotnim opisom.
// Zagon: node scripts/gen-ogrevanja-pdf.mjs  →  dokumenti/ogrevanja-vsa.pdf
import { createRequire } from "node:module";
import { treningi } from "../lib/treningi.ts";
import { obdobjeIzId } from "../lib/obdobja.ts";
import { esc, vajaHtml, OSNOVNI_CSS } from "./pdf-skupno.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const jeOgrevanje = (v) => !/ohlaj|obnova/i.test(v.naslov) && (v.del === "uvodni" || /ogrev|aktivacij/i.test(v.naslov));
const SKUP = [
  { k: "pr1", ime: "Pripravljalno obdobje 1 (11. 1. – 14. 2.)", barva: "#0284c7", svetla: "#e0f2fe" },
  { k: "pr2", ime: "Pripravljalno obdobje 2 (15. 2. – 13. 3.)", barva: "#7c3aed", svetla: "#ede9fe" },
  { k: "tek", ime: "Tekmovalna sezona (16. 3. – 11. 6.)", barva: "#047857", svetla: "#d1fae5" },
  { k: "dec", ime: "December 2026", barva: "#475569", svetla: "#f1f5f9" },
  { k: "rez", ime: "Rezervne različice (pot B) in predloge tem", barva: "#b45309", svetla: "#fef3c7" },
];
const skupina = (id) => /^2026-/.test(id) ? "dec" : /^2027-/.test(id) ? (obdobjeIzId(id)?.kljuc ?? "tek") : "rez";
const DNI = ["ned", "pon", "tor", "sre", "čet", "pet", "sob"];
const dat = (id) => { const m = id.match(/(\d{4})-(\d{2})-(\d{2})/); if (!m) return "predloga"; const d = new Date(`${m[1]}-${m[2]}-${m[3]}T12:00:00Z`); return `${DNI[d.getUTCDay()]} ${+m[3]}. ${+m[2]}.${/-b$/.test(id) ? " (B)" : ""}`; };

const po = new Map();
for (const t of [...treningi].sort((a, b) => a.id.localeCompare(b.id)))
  for (const v of t.vaje) if (jeOgrevanje(v)) {
    const k = v.naslov.trim();
    if (!po.has(k)) po.set(k, { v, t, ids: [] });
    po.get(k).ids.push(t.id);
  }
const vse = [...po.values()];
for (const x of vse) x.sk = skupina(x.ids.find((i) => /^2027-/.test(i)) ?? x.ids[0]);

const kazalo = [], telo = [];
let n = 0;
for (const S of SKUP) {
  const xs = vse.filter((x) => x.sk === S.k);
  if (!xs.length) continue;
  kazalo.push(`<tr class="ks"><td colspan="3" style="background:${S.barva}">${esc(S.ime)} · ${xs.length}</td></tr>`);
  telo.push(`<div class="skup" style="background:${S.barva}">${esc(S.ime)}</div>`);
  for (const x of xs) {
    n++;
    const datumi = x.ids.map(dat).join(" · ");
    kazalo.push(`<tr><td style="border-left:2.5mm solid ${S.barva}">${n}</td><td>${esc(x.v.naslov)}</td><td>${x.ids.length}× · ${esc(datumi.length > 70 ? datumi.slice(0, 70) + " …" : datumi)}</td></tr>`);
    const html = vajaHtml({ ...x.v, st: n }, x.t).replace('<section class="vaja', `<section style="--b:${S.barva};--s:${S.svetla}" class="vaja og`);
    telo.push(`<div class="og-wrap"><p class="kdaj" style="background:${S.svetla};border-left:3mm solid ${S.barva}"><b>Izvedba ${x.ids.length}×:</b> ${esc(datumi)}</p>${html}</div>`);
  }
}

const CSS = `${OSNOVNI_CSS}
.og-wrap { break-inside: avoid-page; margin-top: 5mm; }
.kdaj { font-size: 7.8pt; padding: 1.2mm 2.5mm; margin: 0; }
.vaja.og { border-top: 1.4mm solid var(--b); margin-top: 0; }
.vaja.og .st { background: var(--b); }
.vaja.og h3, .vaja.og h4 { color: var(--b); }
.vaja.og .poud { background: var(--s); }
.vaja.og .abc .sk { background: var(--b); color: #fff; }
.nap li b { color: #dc2626; }
.skup { break-before: page; color: #fff; font-weight: 800; font-size: 15pt; padding: 4mm 5mm; border-radius: 1.5mm; }
.nasl { border: 2pt solid #000; padding: 8mm; margin-top: 15mm; }
.nasl h1 { font-size: 22pt; margin: 2mm 0; }
table.kaz { width: 100%; border-collapse: collapse; font-size: 7.6pt; margin-top: 4mm; }
table.kaz td { padding: .8mm 1.5mm; border-bottom: .3pt solid #ccc; vertical-align: top; }
table.kaz tr.ks td { color: #fff; font-weight: 700; font-size: 9pt; padding: 1.5mm 2mm; }
.dpolje { fill: #ecfdf5; stroke: #166534; } .dcona { stroke: #166534; } .dpoud { fill: #fef9c3; }
.dA { fill: #2563eb; stroke: #1e3a8a; } .dB { fill: #dc2626; stroke: #7f1d1d; } .dN { fill: #a3a3a3; stroke: #404040; } .dGK { fill: #facc15; stroke: #854d0e; } .dtA, .dtB { fill: #fff; }
`;
const html = `<!doctype html><html lang="sl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="nasl"><div class="klub">NK Ljubljana · U-15 · sezona 2026/27</div><h1>Vsa ogrevanja</h1>
<p>${vse.length} različnih ogrevanj in aktivacij iz ${new Set(vse.flatMap((x) => x.ids)).size} treningov. Vsako je navedeno enkrat, z vsemi datumi izvedbe, ciljem, organizacijo, izvedbo korak za korakom, poudarki, napakami s popravki in diagramom. Razvrščeno po obdobjih.</p></div>
<h2 style="margin-top:6mm">Kazalo</h2><table class="kaz">${kazalo.join("")}</table>
${telo.join("\n")}
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load", timeout: 300000 });
const out = new URL("../dokumenti/ogrevanja-vsa.pdf", import.meta.url).pathname;
await page.pdf({ path: out, format: "A4", printBackground: true, timeout: 600000, displayHeaderFooter: true, headerTemplate: "<span></span>",
  footerTemplate: '<div style="font-size:7px;color:#64748b;width:100%;text-align:center">NK Ljubljana U-15 · Vsa ogrevanja · stran <span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
await browser.close();
console.log("Zapisano:", out, vse.length, "ogrevanj");
