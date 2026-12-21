// PDF »Modul 1 – Kondicijska priprava U-15« (A4, črno-belo): organizacija za 31 igralcev na 65 × 30 m,
// načela, 6 vaj z diagramom, potekom, poudarki, napakami, varnostjo, tedenska vključitev in kontrola kakovosti.
// Z argumentom --tehnika izdela »Modul 2 – Tehnična priprava U-15« (dokumenti/tehnika-u15.pdf).
// Zagon: npm run gen:kondicija-pdf [-- --tehnika] [-- --html]   Izhod: dokumenti/kondicija-u15.pdf. Brez imen igralcev.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { KO_VAJE, KO_POGOJI, KO_TEDEN, KO_TEDEN_OPOMBA, KO_NACELA, KO_PRIPRAVE, KO_PRIPRAVE_OPOMBA, KO_ENOTA, KO_ENOTA_OPOMBA, KO_SPREMLJANJE, KO_SPREMLJANJE_OPOMBA, KO_KONTROLA_FAZE } from "../lib/kondicija-u15.ts";
import { TE_VAJE, TE_POGOJI, TE_POLOZAJI, TE_SPREMLJANJE, TE_SPREMLJANJE_OPOMBA, TE_TEDEN, TE_KONTROLA } from "../lib/tehnika-u15.ts";
import { esc, diagramSvg, legenda, seznamHtml, OSNOVNI_CSS } from "./pdf-skupno.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const DEST = new URL("../dokumenti/", import.meta.url).pathname;
const predogled = process.argv.includes("--html");
const TE = process.argv.includes("--tehnika");
const IME = TE ? "tehnika-u15" : "kondicija-u15";
const NASLOV = TE ? "Modul 2 – Tehnična priprava U-15" : "Modul 1 – Kondicijska priprava U-15";
const POG = TE ? TE_POGOJI : KO_POGOJI;
const VAJE = TE ? TE_VAJE : KO_VAJE;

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
${v.vTreningih.length ? `<p><b>V treningih priprav:</b> ${v.vTreningih.map(([id, o]) => `${datum(id)} ${esc(o)}`).join(" · ")}</p>` : ""}
${v.povezave ? `<p><b>Povezane vaje:</b> ${v.povezave.map(([, o]) => esc(o)).join(" · ")}</p>` : ""}
<p class="mer"><b>Merilo:</b> ☐ ${esc(v.merilo)}</p>
</div></section>`;

const tab2 = (rows) => `<table class="tab">${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`;
const uvod2 = TE
  ? `<div><h2>Tehnika po položajih (1-4-3-3)</h2>${tab2(TE_POLOZAJI.map(([p, k, v]) => [p, `${k} (${v.join(", ")})`]))}</div>`
  : `<div><h2>Načela odmerjanja U-15</h2>${tab2(KO_NACELA)}</div>`;
const konec = TE
  ? `<div class="blok"><h2>Spremljanje napredka (začetek T1–T2 in konec T8)</h2>${tab2(TE_SPREMLJANJE)}<p style="margin-top:1.2mm">${esc(TE_SPREMLJANJE_OPOMBA)}</p></div>
<div class="blok dvo2"><div><h2>Vključitev v teden</h2>${tab2(TE_TEDEN)}</div><div><h2>Kontrola kakovosti</h2><ul style="list-style:none;padding:0">${TE_KONTROLA.map((k) => `<li>☐ ${esc(k)}</li>`).join("")}</ul></div></div>`
  : `<div class="blok dvo2">
<div><h2>Vključitev v teden</h2><table class="tab">${KO_TEDEN.map(([d, k]) => `<tr><td>${esc(d)}</td><td>${esc(k)}</td></tr>`).join("")}</table><p style="margin-top:1.2mm">${esc(KO_TEDEN_OPOMBA)}</p></div>
<div><h2>Vzorčna enota 90 min</h2>${tab2(KO_ENOTA.map(([c, v]) => [c, v]))}<p style="margin-top:1.2mm">${esc(KO_ENOTA_OPOMBA)}</p></div>
</div>
<div class="blok"><h2>Kondicija po tednih priprav T1–T9</h2>${tab2(KO_PRIPRAVE.map(([t, d, p, v, tr]) => [`${t} ${d}`, p, v.join(", "), tr.map(([id, o]) => `${datum(id)} ${o}`).join(" · ")]))}<p style="margin-top:1.2mm">${esc(KO_PRIPRAVE_OPOMBA)}</p></div>
<div class="blok"><h2>Spremljanje obremenitve</h2>${tab2(KO_SPREMLJANJE)}<p style="margin-top:1.2mm">${esc(KO_SPREMLJANJE_OPOMBA)}</p></div>
<div class="blok"><h2>Kontrolni seznam trenerja</h2><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm">${KO_KONTROLA_FAZE.map(([f, t]) => `<div><b>${esc(f)}</b><ul style="list-style:none;padding:0">${t.map((x) => `<li>☐ ${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div></div>`;

const html = `<!doctype html><html lang="sl"><head><meta charset="utf-8"><title>${esc(NASLOV)}</title><style>${CSS}</style></head><body>
<div class="naslovnica"><div class="klub">Soccer Coach Academy · NK Ljubljana U-15</div>
<h1>${esc(NASLOV)}</h1>
<p class="pod">${VAJE.length} vaj · ${esc(POG.igralci)} · ${esc(POG.igrisce)}</p></div>
<div class="blok dvo2">
<div><h2>Organizacija</h2><table class="tab"><tr><td>Igralci</td><td>${esc(POG.igralci)}</td></tr><tr><td>Skupine</td><td>${esc(POG.skupine)}</td></tr><tr><td>Igrišče</td><td>${esc(POG.igrisce)}</td></tr><tr><td>Načelo</td><td>${esc(POG.nacelo)}</td></tr></table></div>
${uvod2}
</div>
${VAJE.map(vaja).join("\n")}
${konec}
</body></html>`;

mkdirSync(DEST, { recursive: true });
if (predogled) writeFileSync(`${DEST}${IME}.html`, html);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "load" });
  const pdf = await page.pdf({
    format: "A4", printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: "<span></span>",
    footerTemplate: `<div style="font-family:Inter,Arial,sans-serif;font-size:7px;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#000"><span>NK Ljubljana U-15 · Soccer Coach Academy</span><span>${NASLOV}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
  });
  writeFileSync(`${DEST}${IME}.pdf`, pdf);
  const strani = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`Zapisano: dokumenti/${IME}.pdf · ${strani} strani · ${(pdf.length / 1024).toFixed(0)} KB`);
} finally { await browser.close(); }
