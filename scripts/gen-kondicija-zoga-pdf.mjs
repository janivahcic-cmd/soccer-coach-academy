// PDF »Kondicijska priprava z žogo – 15 vaj za T1–T9« (cone, tedenski načrt, vaje z diagramom).
// Zagon: npm run gen:kondicija-zoga-pdf  →  dokumenti/kondicija-z-zogo.pdf
import { createRequire } from "node:module";
import { KOND_VAJE, KOND_TEDNI, KATEGORIJE_KOND } from "../lib/kondicija-z-zogo.ts";
import { esc, diagramSvg, legenda, OSNOVNI_CSS } from "./pdf-skupno.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const poId = new Map(KOND_VAJE.map((v) => [v.id, v]));

const CSS = `${OSNOVNI_CSS}
.naslovnica { border: 1.6pt solid #000; padding: 4mm 6mm; margin-top: 1mm; }
.naslovnica h1 { font-size: 19pt; }
.pod { font-size: 9.5pt; margin-top: 1.2mm; }
.kat { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2mm; margin-top: 3mm; }
.kat div { border: .6pt solid #000; padding: 1.4mm 1.8mm; font-size: 7.2pt; }
.kat b { display: block; font-size: 8pt; }
.tedni { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2mm; margin-top: 3mm; }
.ted { border: .6pt solid #000; padding: 1.4mm 2mm; break-inside: avoid; font-size: 7.6pt; }
.ted h3 { font-size: 9pt; } .ted h3 span { font-weight: 400; color: #444; }
.ted ul { list-style: none; padding: 0; margin-top: .6mm; } .ted li + li { margin-top: .5mm; }
.ted .op { margin-top: 1mm; font-style: italic; color: #333; }
.pravila { margin-top: 3mm; border-left: 2.4pt solid #000; padding: 1mm 0 1mm 3mm; font-size: 7.8pt; }
.kv { margin-top: 3mm; border-top: 1.2pt solid #000; break-inside: avoid; }
.kv header { display: flex; align-items: center; gap: 2.4mm; padding: 1.2mm 0; border-bottom: .4pt solid #999; }
.kv .pod2 { font-size: 6.8pt; text-transform: uppercase; letter-spacing: .06em; font-weight: 700; }
.kv .meta2 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: .6mm 3mm; font-size: 7.6pt; margin-top: 1mm; }
.kv .telo { display: grid; grid-template-columns: 80mm 1fr; gap: 4mm; margin-top: 1.4mm; }
.kv figure svg { max-height: 46mm; width: 100%; }
.kv .leg { display: flex; flex-wrap: wrap; gap: 1.6mm; font-size: 6.4pt; margin-top: .8mm; }
.nap2 { list-style: none; padding: 0; } .nap2 li::before { content: "✕ "; }
.kv .noga2 { margin-top: 1mm; font-size: 7.6pt; }
.preskok { break-before: page; }
`;

const vaja = (v) => `<section class="kv">
<header><span class="st">${v.st}</span><div><div class="pod2">${esc(v.kategorija)} · ${esc(v.tedni)}</div><h3>${esc(v.naslov)}</h3></div></header>
<p style="margin-top:1mm"><b>Namen:</b> ${esc(v.namen)}</p>
<div class="meta2">
<p><b>Odmerek:</b> ${esc(v.odmerek)}</p><p><b>Cona:</b> ${esc(v.cona)}</p><p><b>RPE:</b> ${esc(v.rpe)}</p>
<p><b>Prostor:</b> ${esc(v.prostor)}</p><p style="grid-column: span 2"><b>Igralci:</b> ${esc(v.igralci)}</p>
</div>
<div class="telo">
<figure>${diagramSvg(v.diagram, `kz-${v.st}`)}${legenda(v.diagram)}</figure>
<div>
<h4>Izvedba</h4><ol style="padding-left:3.6mm">${v.izvedba.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
<h4>Napake → popravek</h4><ul class="nap2">${v.napake.map((n) => `<li>${esc(n.napaka)} <b>→</b> ${esc(n.popravek)}</li>`).join("")}</ul>
<div class="noga2"><p><b>Težje:</b> ${esc(v.progresija)} · <b>Lažje:</b> ${esc(v.regresija)}</p><p><b>Hitra rast (PHV):</b> ${esc(v.phv)}</p></div>
</div></div>
</section>`;

const html = `<!doctype html><html lang="sl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="naslovnica">
<div class="klub">NK Ljubljana · U-15 · zimske priprave 11. 1. – 13. 3. 2027</div>
<h1>Kondicijska priprava z žogo – 15 vaj za T1–T9</h1>
<p class="pod">Kader 28 + 3 vratarji · prostor 65 × 30 m · vsaka vaja z delom/odmorom, ciljno cono, RPE in prilagoditvijo za hitro rast (PHV)</p>
</div>
<div class="kat">${KATEGORIJE_KOND.map((k) => `<div><b>${esc(k.k)}</b>${esc(k.opis)}</div>`).join("")}</div>
<h2 style="margin-top:3.4mm">Tedenski načrt</h2>
<div class="tedni">${KOND_TEDNI.map((w) => `<div class="ted"><h3>${w.t} <span>· ${esc(w.faza)}</span></h3><ul>${w.vaje.map((x) => `<li><b>${poId.get(x.id).st}. ${esc(poId.get(x.id).naslov)}</b><br>${esc(x.kdaj)}</li>`).join("")}</ul><p class="op">${esc(w.opomba)}</p></div>`).join("")}</div>
<div class="pravila"><b>Pravila:</b> razdalja za 15/15 = VIFT ÷ 3,6 × 15 s × % (tja–nazaj: obrat na polovici; z žogo −10 %). Dan pred testi: RPE ≤ 5–6, brez anaerobnih iger. Obnova: aerobno 12–24 h, anaerobno 48–72 h, moč in hitrost 72–84 h. PHV: tempo ostane, volumen −10 %. Glava ≤ 10 na vajo, drseči start samo od strani. Pri igralcih se uporabljajo le številke dresov.</div>
<div class="preskok"></div>
${KOND_VAJE.map(vaja).join("")}
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
const out = new URL("../dokumenti/kondicija-z-zogo.pdf", import.meta.url).pathname;
await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true,
  displayHeaderFooter: true, headerTemplate: "<span></span>",
  footerTemplate: '<div style="font-size:7px;color:#64748b;width:100%;text-align:center">Kondicijska priprava z žogo · stran <span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
await browser.close();
console.log("Zapisano:", out);
