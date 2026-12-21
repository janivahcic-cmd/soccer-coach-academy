// PDF »Modul 1 – Kondicijska priprava U-15« (A4, črno-belo): organizacija za 31 igralcev na 65 × 30 m,
// načela, 6 vaj z diagramom, potekom, poudarki, napakami, varnostjo, tedenska vključitev in kontrola kakovosti.
// Zagon: npm run gen:kondicija-pdf [-- --html]   Izhod: dokumenti/kondicija-u15.pdf. Brez imen igralcev.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { KO_VAJE, KO_POGOJI, KO_TEDEN, KO_TEDEN_OPOMBA, KO_KONTROLA, KO_NACELA } from "../lib/kondicija-u15.ts";
import { esc, diagramSvg, legenda, seznamHtml, OSNOVNI_CSS } from "./pdf-skupno.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const DEST = new URL("../dokumenti/", import.meta.url).pathname;
const predogled = process.argv.includes("--html");

const CSS = `${OSNOVNI_CSS}
.naslovnica { border: 1.6pt solid #000; padding: 5mm 7mm; margin-top: 2mm; }
.naslovnica h1 { font-size: 21pt; }
.naslovnica .pod { font-size: 10pt; margin-top: 1.5mm; }
.blok { margin-top: 3.4mm; break-inside: avoid; }
.dvo2 { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
.tab td, .tab th { border-bottom: .4pt solid #bbb; padding: .9mm 1.6mm .9mm 0; vertical-align: top; text-align: left; }
.tab td:first-child { font-weight: 650; white-space: nowrap; }
.kv { margin-top: 3.4mm; border-top: 1.2pt solid #000; break-inside: avoid; }
.kv header { display: flex; align-items: center; gap: 2.4mm; padding: 1.2mm 0; border-bottom: .4pt solid #999; }
.kv .id { display: inline-flex; min-width: 11mm; height: 6mm; padding: 0 1.4mm; align-items: center; justify-content: center; background: #000; color: #fff; font-weight: 700; font-size: 8.6pt; }
.kv .pod2 { font-size: 7pt; text-transform: uppercase; letter-spacing: .06em; font-weight: 700; }
.kv .org { font-size: 7.6pt; margin-top: 1mm; }
.kv .telo { display: grid; grid-template-columns: 84mm 1fr; gap: 4mm; margin-top: 1.6mm; }
.kv figure svg { max-height: 50mm; }
.kv .leg { display: flex; flex-wrap: wrap; gap: 1.6mm; font-size: 6.4pt; margin-top: .8mm; }
.kv .noga2 { margin-top: 1.2mm; font-size: 7.6pt; }
.kv .noga2 p + p { margin-top: .5mm; }
.nap2 { list-style: none; padding: 0; } .nap2 li::before { content: "✕ "; }
.mer { margin-top: 1mm; border: .6pt solid #000; padding: .8mm 1.6mm; }
`;

const datum = (id) => `${Number(id.slice(8))}. ${Number(id.slice(5, 7))}.`;
const vaja = (v) => `<section class="kv">
<header><span class="id">${esc(v.id)}</span><div><div class="pod2">${esc(v.podrocje)}</div><h3>${esc(v.naslov)}</h3></div></header>
<p class="org"><b>Organizacija:</b> ${esc(v.organizacija)} &nbsp;·&nbsp; <b>Doza:</b> ${esc(v.doza)}</p>
<div class="telo">
<figure>${diagramSvg(v.diagram, `ko-${v.id}`)}${legenda(v.diagram)}</figure>
<div>
<p><b>Namen:</b> ${esc(v.cilj)}</p>
<h4>Izvedba</h4><ol style="padding-left:3.6mm">${v.potek.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
<h4>Poudarki</h4>${seznamHtml(v.poudarki)}
<h4>Napake → popravek</h4><ul class="nap2">${(v.napake ?? []).map(([n, p]) => `<li>${esc(n)} <b>→</b> ${esc(p)}</li>`).join("")}</ul>
</div></div>
<div class="noga2">
<p><b>Lažje:</b> ${esc(v.regresija)} &nbsp; <b>Zahtevneje:</b> ${esc(v.progresija)}</p>
<p><b>Kdaj:</b> ${esc(v.kdaj)} &nbsp; <b>Prenos v igro:</b> ${esc(v.prenos)}</p>
<p><b>Varnost:</b> ${esc(v.varnost.join(" "))}</p>
<p><b>V treningih priprav:</b> ${v.vTreningih.map(([id, o]) => `${datum(id)} ${esc(o)}`).join(" · ")}</p>
<p class="mer"><b>Merilo:</b> ☐ ${esc(v.merilo)}</p>
</div></section>`;

const html = `<!doctype html><html lang="sl"><head><meta charset="utf-8"><title>Kondicijska priprava U-15</title><style>${CSS}</style></head><body>
<div class="naslovnica"><div class="klub">Soccer Coach Academy · NK Ljubljana U-15</div>
<h1>Modul 1 – Kondicijska priprava U-15</h1>
<p class="pod">6 področij · ${esc(KO_POGOJI.igralci)} · ${esc(KO_POGOJI.igrisce)}</p></div>
<div class="blok dvo2">
<div><h2>Organizacija</h2><table class="tab"><tr><td>Igralci</td><td>${esc(KO_POGOJI.igralci)}</td></tr><tr><td>Skupine</td><td>${esc(KO_POGOJI.skupine)}</td></tr><tr><td>Igrišče</td><td>${esc(KO_POGOJI.igrisce)}</td></tr><tr><td>Načelo</td><td>${esc(KO_POGOJI.nacelo)}</td></tr></table></div>
<div><h2>Načela odmerjanja U-15</h2><table class="tab">${KO_NACELA.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</table></div>
</div>
${KO_VAJE.map(vaja).join("\n")}
<div class="blok dvo2">
<div><h2>Vključitev v teden</h2><table class="tab">${KO_TEDEN.map(([d, k]) => `<tr><td>${esc(d)}</td><td>${esc(k)}</td></tr>`).join("")}</table><p style="margin-top:1.2mm">${esc(KO_TEDEN_OPOMBA)}</p></div>
<div><h2>Kontrola kakovosti</h2><ul style="list-style:none;padding:0">${KO_KONTROLA.map((k) => `<li>☐ ${esc(k)}</li>`).join("")}</ul></div>
</div>
</body></html>`;

mkdirSync(DEST, { recursive: true });
if (predogled) writeFileSync(`${DEST}kondicija-u15.html`, html);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "load" });
  const pdf = await page.pdf({
    format: "A4", printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: "<span></span>",
    footerTemplate: `<div style="font-family:Inter,Arial,sans-serif;font-size:7px;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#000"><span>NK Ljubljana U-15 · Soccer Coach Academy</span><span>Kondicijska priprava U-15</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
  });
  writeFileSync(`${DEST}kondicija-u15.pdf`, pdf);
  const strani = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`Zapisano: dokumenti/kondicija-u15.pdf · ${strani} strani · ${(pdf.length / 1024).toFixed(0)} KB`);
} finally { await browser.close(); }
