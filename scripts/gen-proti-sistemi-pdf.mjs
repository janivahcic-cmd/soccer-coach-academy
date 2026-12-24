// PDF »Naš 1-4-3-3 proti 1-5-3-2, rombu in 1-3-4-2-1« (A4, črno-belo, kot moduli): ideja, tabela, U-15 in vaja s skico.
// Zagon: npm run gen:proti-sistemi-pdf · Izhod: dokumenti/proti-sistemi.pdf. Brez imen igralcev.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { PROTI_SISTEMI } from "../lib/proti-sistemi.ts";
import { esc, seznamHtml, vajaHtml, OSNOVNI_CSS } from "./pdf-skupno.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const IZHOD = new URL("../dokumenti/proti-sistemi.pdf", import.meta.url).pathname;

const CSS = `${OSNOVNI_CSS}
.blok { margin-top: 3mm; break-inside: avoid; }
.tab td, .tab th { border-bottom: .4pt solid #bbb; padding: .8mm 1.6mm .8mm 0; vertical-align: top; text-align: left; }
.tab th { font-size: 6.6pt; text-transform: uppercase; letter-spacing: .06em; border-bottom: .6pt solid #000; }
.tab td:first-child { font-weight: 650; width: 34%; }
.bistvo { margin-top: 2mm; font-size: 8.4pt; background: #ececec; padding: 1.6mm 2.4mm; }
.nov { break-before: page; }
`;

const deli = PROTI_SISTEMI.map((p, i) => {
  const v = { ...p.vaja, st: i + 1 };
  return `<div class="${i ? "nov" : ""}">
<div class="glava"><div><div class="klub">NK Ljubljana · U-15 · Igra proti sistemom</div><h1>Naš 1-4-3-3 ${esc(p.naslov.charAt(0).toLowerCase() + p.naslov.slice(1))}</h1></div>
<div class="sklop"><b>${esc(p.sistem)}</b><br>${i + 1} / ${PROTI_SISTEMI.length}</div></div>
<p class="bistvo">${esc(p.ideja)}</p>
<div class="blok"><h2>Nasprotnik – posledica – naš odgovor</h2><table class="tab"><tr><th>Nasprotnik</th><th>Posledica za nas</th><th>Naš odgovor</th></tr>${p.tocke.map((r) => `<tr><td>${esc(r.njihovo)}</td><td>${esc(r.posledica)}</td><td>${esc(r.nas)}</td></tr>`).join("")}</table></div>
<div class="blok"><h2>U-15</h2>${seznamHtml(p.u15)}</div>
${vajaHtml(v, { id: p.id })}
</div>`;
}).join("");

const html = `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><title>Naš 1-4-3-3 proti sistemom</title><style>${CSS}</style></head><body>${deli}</body></html>`;

mkdirSync(new URL("../dokumenti/", import.meta.url).pathname, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.pdf({
    format: "A4", printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="font-family:Inter,Arial,sans-serif;font-size:7px;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#000"><span>NK Ljubljana U-15 · igra proti sistemom</span><span>1-5-3-2 · romb · 1-3-4-2-1</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
  });
  writeFileSync(IZHOD, buf);
  console.log(`Zapisano: dokumenti/proti-sistemi.pdf · ${(buf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length} str.`);
} finally {
  await browser.close();
}
