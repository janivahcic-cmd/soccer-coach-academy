// Vaje ogrevanja iz trenerjevega načrta (zaporedja A/B/C + priprava) – samo vaje, natisljivo.
// Zagon: node scripts/gen-ogrevanje-vaje-pdf.mjs  →  dokumenti/ogrevanje-vaje-abc.pdf
import { createRequire } from "node:module";
import { ogrevanjeDeli, ogrevanjePriprava, ogrevanjeTeden } from "../lib/ogrevanje.ts";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const BARVE = ["#ea580c", "#0284c7", "#7c3aed"];
const ZAP = [["A", "#dc2626", "Trening 1 · moč in napetost (MD-4)"], ["B", "#2563eb", "Trening 2 · vzdržljivost (MD-3) · MD-1 skrajšano"], ["C", "#047857", "Trening 3 · hitrost (MD-2) · tekma skrajšano"]];

const strani = ZAP.map(([z, barva, kdaj], zi) => `<section class="stran">
<div class="glava" style="background:${barva}"><div><div class="mali">NK Ljubljana U-15 · vaje ogrevanja</div><h1>Zaporedje ${z}</h1></div><div class="kdaj">${esc(kdaj)}</div></div>
${ogrevanjeDeli.map((d, di) => `<div class="del" style="border-left:3mm solid ${BARVE[di]}">
<div class="dh"><b style="color:${BARVE[di]}">${esc(d.del)}</b><span>${esc(d.cas)}</span></div>
<p class="odm">${esc(d.odmerek)}</p>
<ol>${d.vrstice.map((r) => `<li><span class="gib">${esc(r[0])}</span>${esc(r[zi + 1])}</li>`).join("")}</ol></div>`).join("")}
<div class="del" style="border-left:3mm solid #0f766e"><div class="dh"><b style="color:#0f766e">4 · Priprava</b><span>3–4 min</span></div><p class="odm">Po tipu dneva: ${esc(ogrevanjeTeden.filter((t) => t.zaporedje.startsWith(z)).map((t) => t.priprava).join(" / "))} – vaje na zadnji strani.</p></div>
</section>`).join("");

const priprava = `<section class="stran">
<div class="glava" style="background:#0f766e"><div><div class="mali">NK Ljubljana U-15 · vaje ogrevanja</div><h1>4 · Priprava po tipu dneva</h1></div><div class="kdaj">zadnji del ogrevanja, 3–4 min</div></div>
${ogrevanjePriprava.map((p) => `<div class="del" style="border-left:3mm solid #0f766e"><div class="dh"><b style="color:#0f766e">${esc(p.tip)}</b><span>${esc(p.odmerek)}</span></div><p class="odm">${esc(p.kdaj)}</p><ol>${p.vsebina.map((v) => `<li>${esc(v)}</li>`).join("")}</ol></div>`).join("")}
<h2>Razpored v tednu</h2>
<table>${ogrevanjeTeden.map((t) => `<tr><td>${esc(t.dan)}</td><td><b>${esc(t.zaporedje)}</b></td><td>${esc(t.priprava)}</td></tr>`).join("")}</table>
</section>`;

const CSS = `@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: "Inter", Arial, sans-serif; color: #111; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.stran { width: 210mm; height: 297mm; padding: 10mm 12mm; break-after: page; overflow: hidden; }
.glava { color: #fff; display: flex; justify-content: space-between; align-items: flex-end; padding: 4mm 5mm; border-radius: 2mm; }
.mali { font-size: 8pt; opacity: .9; text-transform: uppercase; letter-spacing: .06em; }
h1 { margin: 1mm 0 0; font-size: 22pt; }
.kdaj { font-size: 9pt; text-align: right; max-width: 80mm; }
.del { margin-top: 4mm; padding: 1mm 0 1mm 3.5mm; }
.dh { display: flex; justify-content: space-between; font-size: 12pt; }
.dh span { font-size: 9pt; color: #444; }
.odm { font-size: 8.3pt; color: #444; margin: .8mm 0 1.2mm; }
ol { margin: 0; padding-left: 5.5mm; font-size: 10pt; line-height: 1.45; }
.gib { display: inline-block; min-width: 42mm; color: #555; font-size: 8.5pt; }
h2 { font-size: 12pt; margin: 6mm 0 2mm; }
table { border-collapse: collapse; width: 100%; font-size: 9pt; }
td { border-bottom: .4pt solid #ccc; padding: 1.2mm 2mm; }
`;
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(`<!doctype html><html lang="sl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${strani}${priprava}</body></html>`);
const out = new URL("../dokumenti/ogrevanje-vaje-abc.pdf", import.meta.url).pathname;
await page.pdf({ path: out, width: "210mm", height: "297mm", printBackground: true });
await browser.close();
console.log("Zapisano:", out);
