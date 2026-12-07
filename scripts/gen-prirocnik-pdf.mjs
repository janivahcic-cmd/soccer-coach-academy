// Priročnik programa »Third Man & Triangle Play«: uvodni del (cilj, principi, pregled, organizacija, spremljanje)
// + 4 treningi (dokumenti/treningi/program-trikotniki-1..4.pdf, najprej: npm run gen:treningi-pdf -- program-trikotniki-N).
// Zagon: npm run gen:prirocnik-pdf
// Izhod: dokumenti/prirocnik-third-man-triangle-play.pdf. Brez imen igralcev.
import { createRequire } from "node:module";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { programTrikotniki as P, treningiProgram, SKLOP_PROGRAM } from "../lib/program-trikotniki.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const KOREN = new URL("../", import.meta.url).pathname;
const IZHOD = join(KOREN, "dokumenti/prirocnik-third-man-triangle-play.pdf");
const pdfTreninga = (t) => join(KOREN, `dokumenti/treningi/${t.id}.pdf`);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const strani = (f) => Number(execFileSync("pdfinfo", [f]).toString().match(/Pages:\s+(\d+)/)[1]);

for (const t of treningiProgram) if (!existsSync(pdfTreninga(t))) throw new Error(`Manjka ${pdfTreninga(t)} – najprej npm run gen:treningi-pdf -- ${t.id}`);

const ORGANIZACIJA = [
  ["Tehnični trikotniki", "8 × 3 + 1 × 4", "vratarji s trenerjem vratarjev"],
  ["Rondo 5v2", "4 mreže po 7", "—"],
  ["4v4 + 4 jokerji", "2 površini po 12", "4 na tehnični postaji"],
  ["8v8 + 5 skozi tretjine", "21", "10 na zaključni postaji, menjava po 10 min"],
  ["Rondo 6v3", "3 mreže po 9", "1 v rotaciji"],
  ["9v9 + 5", "23", "8 na zaključni postaji, menjava po 9 min"],
  ["Igra (namesto 11v11)", "8v8 + 2 vratarja (18)", "6v6 + vratar (13) vzporedno"],
  ["Zaključevanje", "4 postaje po 7", "3 vratarji + trener v 4. golu"],
];

const MERJENJE_TEKMA = [
  "Kombinacije tretjega igralca, ki prebijejo linijo (cilj: več kot na zadnji tekmi).",
  "Zaključki po kombinaciji (strel po vsaj eni povratni podaji).",
  "Prejemi med linijami (6, 8, 10) in prenosi v naslednjo tretjino.",
  "Izgube po 3+ dotikih v sredini (cilj: manj).",
];

const vrsticaVaj = (t) =>
  t.vaje.map((v) => `<li><b>${esc(v.zacetek)}–${esc(v.konec)}</b> ${esc(v.naslov)}</li>`).join("");

let st = 4; // uvod = 3 strani
const kazalo = treningiProgram.map((t, i) => {
  const od = st;
  st += strani(pdfTreninga(t));
  return `<tr><td>Trening ${i + 1}</td><td>${esc(t.tema.replace(/^Program \d\/4 – /, ""))}</td><td class="r">str. ${od}</td></tr>`;
});

const html = `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><title>Priročnik – ${esc(SKLOP_PROGRAM)}</title><style>
@page { size: A4; margin: 11mm 12mm 13mm; }
* { box-sizing: border-box; }
body { margin: 0; font-family: Inter, "Helvetica Neue", Arial, sans-serif; font-size: 9pt; line-height: 1.35; color: #000; }
h1 { font-size: 22pt; margin: 0 0 1mm; letter-spacing: -0.3px; }
h2 { font-size: 11.5pt; margin: 5mm 0 2mm; padding-bottom: 1mm; border-bottom: 1.4px solid #000; text-transform: uppercase; letter-spacing: 0.6px; }
h3 { font-size: 10pt; margin: 0 0 1mm; }
p { margin: 0 0 2mm; }
.nad { font-size: 8pt; letter-spacing: 1.5px; text-transform: uppercase; }
.cilj { border: 2px solid #000; padding: 3mm 4mm; margin: 3mm 0; font-size: 10.5pt; font-weight: 600; }
.zap { display: flex; gap: 1.5mm; align-items: stretch; margin: 2mm 0; }
.zap div { flex: 1; border: 1.2px solid #000; padding: 2mm; font-size: 8.3pt; }
.zap b { display: block; font-size: 13pt; }
.zap .p { flex: 0 0 auto; border: 0; padding: 0; align-self: center; font-size: 12pt; }
table { width: 100%; border-collapse: collapse; margin: 1mm 0 2mm; }
th, td { border: 0.8px solid #000; padding: 1.2mm 1.8mm; text-align: left; vertical-align: top; }
th { background: #e6e6e6; font-size: 8.3pt; }
td.r { text-align: right; white-space: nowrap; }
.dva { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
.tr { border: 1.2px solid #000; padding: 2.5mm 3mm; break-inside: avoid; }
.tr ul { margin: 1mm 0 0; padding-left: 4mm; font-size: 8.2pt; }
.tr .ui { font-size: 8.2pt; margin: 1mm 0; }
ul { margin: 0 0 2mm; padding-left: 4.5mm; }
li { margin: 0.4mm 0; }
.poud { border-left: 3px solid #000; padding: 1.5mm 3mm; margin: 2mm 0; font-weight: 600; }
.ocena td { height: 6.5mm; }
.ocena td.k { width: 46%; }
.nova { break-before: page; }
.mala { font-size: 7.8pt; }
</style></head><body>
<div class="nad">NK Ljubljana U-15 · razvojni trening program</div>
<h1>Third Man &amp; Triangle Play</h1>
<div>4 progresivni treningi po urniku (torek 70 min, sreda 75 min) · 31 igralcev (28 + 3 vratarji) · 65 × 30 m · 3 trenerji + trener vratarjev</div>
<div class="cilj">${esc(P.cilj)}</div>
<p>${esc(P.zahteva)}</p>

<h2>Zaporedje igre – rdeča nit vseh 4 treningov</h2>
<div class="zap">${P.zaporedje.map((z, i) => `<div><b>${i + 1}</b>${esc(z)}</div>`).join('<div class="p">→</div>')}</div>

<div class="dva">
<div><h2>5 principov</h2><table>${P.principi.map(([n, o]) => `<tr><th style="width:30%">${esc(n)}</th><td>${esc(o)}</td></tr>`).join("")}</table></div>
<div><h2>Vloge po pozicijah (1-4-3-3)</h2><table>${P.pozicije.map(([n, o]) => `<tr><th style="width:22%">${esc(n)}</th><td>${esc(o)}</td></tr>`).join("")}</table>
<div class="poud">${esc(P.poudarek)}</div></div>
</div>

<h2>Vsebina priročnika</h2>
<table><tr><td>Uvod</td><td>Cilj, principi, pregled programa, organizacija za 31 igralcev, spremljanje napredka</td><td class="r">str. 1</td></tr>${kazalo.join("")}</table>
<p class="mala">Vsak trening ima svojo časovnico, diagrame, napake s popravki, A/B/C diferenciacijo in evalvacijo; številčenje v nogi strani je znotraj posameznega treninga.</p>

<div class="nova"></div>
<h2 style="margin-top:0">Pregled programa: od trikotnika do zaključka</h2>
<div class="dva">
${treningiProgram
  .map(
    (t, i) => `<div class="tr"><h3>${i + 1}. ${esc(t.tema.replace(/^Program \d\/4 – /, ""))}</h3>
<div class="ui"><b>Cilj:</b> ${esc(t.ciljTreninga)}</div>
<div class="ui"><b>Uspeh:</b> ${esc(t.ucniIzidi?.kaj)} ${esc(t.ucniIzidi?.odlocitev)}</div>
<ul>${vrsticaVaj(t)}</ul></div>`,
  )
  .join("")}
</div>

<h2>Organizacija za 31 igralcev</h2>
<table><tr><th>Vsebina</th><th>Igralci v vaji</th><th>Ostali</th></tr>${ORGANIZACIJA.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>
<p class="mala">Na 65 × 30 m klasična igra 11v11 ni smiselna – namesto nje 8v8 + 6v6 vzporedno. Popravki trenerjevega osnutka (število skupin, goli za 4–5 zaključkov na igralca, prečne cone, box 6 + nižji 8) so zapisani v »posebnostih« vsakega treninga.</p>

<div class="nova"></div>
<h2 style="margin-top:0">Umestitev v tedenski urnik</h2>
<ul>
<li>Termini po tedenskem urniku: <b>torek 16:50–18:00 (MD-4, 70 min)</b> in <b>sreda 19:45–21:00 (MD-3, 75 min)</b>, nikoli petek (MD-1). Izvorni program predvideva 90 min – vaje imajo manj serij, vsebine in vrstni red ostanejo.</li>
<li>Vrstni red 1 → 2 → 3 → 4 je obvezen; razmik največ 7 dni med treningoma (en trening programa na teden ali dva v tednu brez tekme).</li>
<li>Treningi 1 in 3 sta na torek, 2 in 4 na sredo (v štiritedenskem programu Elite Tactical Development so to treningi 1, 2, 5 in 8).</li>
<li>2 dotika nista sama sebi namen: 3. dotik je dovoljen za izhod iz pritiska ali prodor.</li>
</ul>

<h2>Spremljanje napredka (1 nezadostno · 2 v razvoju · 3 dobro)</h2>
<table class="ocena"><tr><th class="k">Kazalnik</th>${treningiProgram.map((_, i) => `<th>Trening ${i + 1}</th>`).join("")}<th>Tekma</th></tr>
${treningiProgram[0].ocenjevanje.map((k) => `<tr><td class="k">${esc(k)}</td>${"<td></td>".repeat(treningiProgram.length + 1)}</tr>`).join("")}
<tr><td class="k"><b>Skupaj (od 21)</b></td>${"<td></td>".repeat(treningiProgram.length + 1)}</tr></table>

<h2>Kaj štejemo na tekmi po programu</h2>
<table class="ocena"><tr><th class="k">Merilo</th><th>1. polčas</th><th>2. polčas</th><th>Skupaj</th></tr>
${MERJENJE_TEKMA.map((m) => `<tr><td class="k">${esc(m)}</td><td></td><td></td><td></td></tr>`).join("")}</table>

<h2>Opombe trenerjev</h2>
<table class="ocena">${"<tr><td style=\"height:8mm\"></td></tr>".repeat(5)}</table>
</body></html>`;

const tmp = mkdtempSync(join(tmpdir(), "prirocnik-"));
try {
  const brskalnik = await chromium.launch();
  const stran = await brskalnik.newPage();
  await stran.setContent(html, { waitUntil: "networkidle" });
  const uvod = join(tmp, "uvod.pdf");
  writeFileSync(
    uvod,
    await stran.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="font-family:Inter,Arial,sans-serif;font-size:7px;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#000"><span>NK Ljubljana U-15 · priročnik Third Man &amp; Triangle Play</span><span>Uvod <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
    }),
  );
  await brskalnik.close();
  const n = strani(uvod);
  if (n !== 3) throw new Error(`Uvod ima ${n} strani (pričakovano 3) – popravi kazalo ali vsebino.`);
  execFileSync("pdfunite", [uvod, ...treningiProgram.map(pdfTreninga), IZHOD]);
  console.log(`Zapisano: ${IZHOD.replace(KOREN, "")} · ${strani(IZHOD)} str.`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
