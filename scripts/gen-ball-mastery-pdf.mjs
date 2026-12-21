// PDF »Ball Mastery – vse vaje« (A4): 72 vaj v 8 sklopih, vsaka z diagramom poti (iz istega animacijskega
// pogona kot stran /ball-mastery), opisom, poudarkom in fazami.
// Zagon: npm run gen:ball-mastery-pdf [-- --html]   Izhod: dokumenti/ball-mastery.pdf. Brez imen igralcev.
import { createRequire } from "node:module";
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BM_SKLOPI, BM_STOPNJE, BM_VSE } from "../lib/ball-mastery.ts";
import { skriptaBallMastery } from "../app/ball-mastery/skripta.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const IZHOD = new URL("../dokumenti/ball-mastery.pdf", import.meta.url).pathname;

const podatki = Object.fromEntries(BM_VSE.map((v) => [v.id, { id: v.id, naslov: v.naslov, gib: v.gib, stozci: v.stozci, vratca: v.vratca }]));

const CSS = `
@page { size: A4; margin: 9mm 10mm 11mm; }
* { box-sizing: border-box; }
body { font-family: "Inter", "Helvetica Neue", Arial, sans-serif; font-size: 8pt; color: #111; margin: 0; }
h1 { font-size: 19pt; margin: 0; letter-spacing: -.01em; }
.pod { font-size: 10.5pt; font-weight: 700; color: #1d4ed8; margin-top: 1mm; }
.avtor { font-size: 8.5pt; color: #444; margin-top: .6mm; }
.stopnje { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2mm; margin-top: 3mm; }
.stopnje div { border: .6pt solid #000; padding: 1.4mm 2mm; font-size: 7.4pt; }
.stopnje b { display: block; font-size: 8pt; }
.legenda { margin-top: 2.2mm; font-size: 7.2pt; background: #f1f5f9; padding: 1.4mm 2.2mm; }
.legenda i { font-style: normal; display: inline-block; width: 7mm; height: 0; border-top: 1.6pt solid #1d4ed8; vertical-align: middle; margin: 0 1mm; }
.legenda i.z { border-top: 1pt dashed #111; } .legenda i.p { border-top-color: #dc2626; }
.kazalo { margin-top: 2.2mm; columns: 4; font-size: 7.4pt; }
.sklop { break-before: page; }
.sklop.prvi { break-before: auto; margin-top: 4mm; }
.sklop h2 { font-size: 13pt; margin: 0; border-bottom: 1.2pt solid #000; padding-bottom: .6mm; }
.sklop h2 span { color: #1d4ed8; }
.info { display: grid; grid-template-columns: 1.2fr 1.4fr 1fr; gap: 3mm; margin: 1.4mm 0 2mm; font-size: 7.3pt; }
.info b { display: block; font-size: 6.4pt; letter-spacing: .06em; text-transform: uppercase; }
.vaje { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.2mm; }
.vaja { border: .6pt solid #000; padding: 1.4mm 1.8mm; break-inside: avoid; }
.vaja h3 { font-size: 8.4pt; margin: 0 0 1mm; }
.vaja h3 span { color: #1d4ed8; }
.vaja svg { display: block; width: 100%; aspect-ratio: 4 / 3; border: .4pt solid #9ca3af; }
.vaja p { margin: .9mm 0 0; line-height: 1.28; }
.vaja .po { font-size: 7.2pt; }
.vaja .fa { font-size: 6.8pt; color: #334155; }
.noga { margin-top: 3mm; font-size: 7pt; color: #444; }
`;

const html = `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><title>Ball Mastery – vse vaje</title><style>${CSS}</style></head><body>
<main id="bm-koren" data-vaje="${esc(JSON.stringify(podatki))}">
<h1>Ball Mastery – vse vaje</h1>
<div class="pod">${BM_VSE.length} vaj · ${BM_SKLOPI.length} sklopov · NK Ljubljana U-14/15 · Jani Vahčič</div>
<div class="avtor">Jani Vahčič, UEFA A licenca · trener NK Ljubljana</div>
<div class="stopnje">${BM_STOPNJE.map((s) => `<div><b>${esc(s.st)} · ${esc(s.naslov)}</b>${esc(s.opis)}</div>`).join("")}</div>
<div class="legenda"><b>Branje diagrama:</b> pogled od zgoraj, igralec začne obrnjen navzgor. Bled igralec = začetek, poln = konec.
<i></i> pot igralca <i class="p"></i> pot partnerja <i class="z"></i> pot žoge · številka v krogu = začetek faze (seznam faz pod vajo).
Svetla noga = leva, temna = desna. D = desna, L = leva noga. Animacije: aplikacija → Soccer Coach Academy → Ball Mastery.</div>
<div class="kazalo">${BM_SKLOPI.map((s) => `<div><b>${esc(s.crka)}</b> ${esc(s.naslov)}</div>`).join("")}</div>
${BM_SKLOPI.map((s, i) => `<section class="sklop${i === 0 ? " prvi" : ""}">
<h2><span>${esc(s.crka)}</span> · ${esc(s.naslov)}</h2>
<div class="info"><div><b>Cilj</b>${esc(s.cilj)}</div><div><b>Organizacija</b>${esc(s.organizacija)}</div><div><b>Doza</b>${esc(s.doza)}</div></div>
<div class="vaje">${s.vaje.map((v) => `<div class="vaja"><h3><span>${esc(v.id)}</span> ${esc(v.naslov)}</h3>
<svg data-bm-staticna="${esc(v.id)}" xmlns="http://www.w3.org/2000/svg"></svg>
<p>${esc(v.opis)}</p><p class="po"><b>Poudarek:</b> ${esc(v.poudarek)}</p><p class="fa"><b>Faze:</b> <span data-bm-faze-za="${esc(v.id)}"></span></p></div>`).join("")}</div>
</section>`).join("\n")}
<p class="noga">Varnost U-15: pri žongliranju z glavo največ 10 lahkih dotikov na igralca. Ball mastery je del ogrevanja ali tehničnega bloka.</p>
</main>
<script>${skriptaBallMastery}</script>
</body></html>`;

const tmp = mkdtempSync(join(tmpdir(), "bm-pdf-"));
const pot = join(tmp, "ball-mastery.html");
writeFileSync(pot, html);
if (process.argv.includes("--html")) { console.log(pot); process.exit(0); }
const b = await chromium.launch();
const p = await b.newPage();
const napake = [];
p.on("pageerror", (e) => napake.push(e.message));
await p.goto("file://" + pot);
await p.waitForFunction(() => document.getElementById("bm-koren")?.dataset.staticno === "1");
if (napake.length) { console.error("Napake:", napake); process.exit(1); }
await p.pdf({ path: IZHOD, format: "A4", printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: "<span></span>",
  footerTemplate: '<div style="font-size:7px;width:100%;text-align:center;color:#555">Ball Mastery – vse vaje · NK Ljubljana U-14/15 · stran <span class="pageNumber"></span>/<span class="totalPages"></span></div>' });
await b.close();
rmSync(tmp, { recursive: true, force: true });
console.log("PDF:", IZHOD);
