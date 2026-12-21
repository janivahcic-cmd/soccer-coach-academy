// Priročnik »Baza vaj po pozicijah« (A4, črno-belo): pogoji, načela, trening s 4 postajami,
// nato 7 modulov (GK, CB, FB, CM, W, ST, kolektivna igra) – razvojni cilj, kompetence, kazalniki,
// tedenska uporaba in vseh 79 vaj z diagramom, potekom, poudarki, napakami, progresijo in merilom.
// Zagon: npm run gen:razvojna-baza-pdf [-- --html]   Izhod: dokumenti/razvojna-baza.pdf. Brez imen igralcev.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import {
  RB_POGOJI, RB_NACELA, RB_VPRASANJE, RB_POZICIJE, RB_VSE_VAJE, RB_POSTAJE, RB_POSTAJE_CAS, RB_POSTAJE_OPOMBE,
  RB_LESTVICA, RB_PRAVILO_OCENE, RB_PRESOJA, RB_TEDEN,
} from "../lib/razvojna-baza.ts";
import { principiPoKodi } from "../lib/game-model.ts";
import { esc, diagramSvg, legenda, seznamHtml, OSNOVNI_CSS } from "./pdf-skupno.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const DEST = new URL("../dokumenti/", import.meta.url).pathname;
const predogled = process.argv.includes("--html");
const ime = (k) => principiPoKodi[k]?.naslov?.replace(/\s*\(.*\)\s*$/, "") ?? "";

const CSS = `${OSNOVNI_CSS}
.naslovnica { border: 1.6pt solid #000; padding: 6mm 7mm; margin-top: 4mm; }
.naslovnica h1 { font-size: 24pt; }
.naslovnica .pod { font-size: 10.5pt; margin-top: 1.5mm; }
.pregled { display: grid; grid-template-columns: repeat(8, 1fr); margin-top: 4mm; border: .8pt solid #000; }
.pregled div { padding: 1.6mm 1.4mm; text-align: center; }
.pregled div + div { border-left: .4pt solid #000; }
.pregled b { display: block; font-size: 15pt; }
.pregled span { font-size: 6.8pt; text-transform: uppercase; letter-spacing: .05em; }
.pregled .vsota { background: #000; color: #fff; }
.blok { margin-top: 4mm; break-inside: avoid; }
.tab td, .tab th { border-bottom: .4pt solid #bbb; padding: .9mm 1.6mm .9mm 0; vertical-align: top; text-align: left; }
.tab th { font-size: 6.6pt; text-transform: uppercase; letter-spacing: .06em; border-bottom: .6pt solid #000; }
.tab td:first-child { font-weight: 650; white-space: nowrap; }
.dvo2 { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
.postaje { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2mm; }
.postaje > div { border: .6pt solid #000; padding: 1.4mm 2mm; }
.postaje b.p { font-size: 11pt; display: block; }
.modul { break-before: page; }
.modul .glava h1 { font-size: 15pt; }
.mcilj { margin-top: 2mm; border-left: 2.4pt solid #000; padding: 1mm 0 1mm 3mm; font-size: 9pt; }
.rv { margin-top: 3.4mm; border-top: 1.2pt solid #000; break-inside: avoid; }
.rv header { display: flex; align-items: center; gap: 2.4mm; padding: 1.2mm 0; border-bottom: .4pt solid #999; }
.rv .id { display: inline-flex; min-width: 11mm; height: 6mm; padding: 0 1.4mm; align-items: center; justify-content: center; background: #000; color: #fff; font-weight: 700; font-size: 8.6pt; }
.rv .vl { border: .8pt solid #000; padding: .2mm 1.4mm; font-size: 7pt; font-weight: 700; }
.rv .org { font-size: 7.6pt; margin-top: 1mm; }
.rv .telo { display: grid; grid-template-columns: 72mm 1fr; gap: 4mm; margin-top: 1.6mm; }
.rv figure svg { max-height: 62mm; }
.rv .leg { display: flex; flex-wrap: wrap; gap: 1.6mm; font-size: 6.4pt; margin-top: .8mm; }
.rv .leg span { display: inline-flex; align-items: center; gap: .6mm; }
.rv .noga2 { margin-top: 1.4mm; font-size: 7.6pt; }
.rv .noga2 p + p { margin-top: .5mm; }
.nap2 { list-style: none; padding: 0; }
.nap2 li { padding-left: 3mm; text-indent: -3mm; }
.nap2 li::before { content: "✕ "; }
.tag { display: inline-block; border: .6pt solid #000; padding: 0 1mm; font-size: 6.6pt; font-weight: 700; }
.mer { margin-top: 1mm; border: .6pt solid #000; padding: .8mm 1.6mm; }
`;

function vajaHtml(v) {
  return `<section class="rv">
<header><span class="id">${esc(v.id)}</span><h3>${esc(v.naslov)}</h3>${v.vloga ? `<span class="vl">vloga ${esc(v.vloga)}</span>` : ""}</header>
<p class="org"><b>Organizacija:</b> ${esc(v.organizacija)} &nbsp;·&nbsp; <b>Doza:</b> ${esc(v.doza)}</p>
<div class="telo">
<figure>${diagramSvg(v.diagram, `rb-${v.id}`)}${legenda(v.diagram)}</figure>
<div>
<p class="cilj"><b>Cilj:</b> ${esc(v.cilj)}</p>
<h4>Potek</h4><ol style="padding-left:3.6mm">${v.potek.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
<div class="poud"><h4>Trenerski poudarki</h4>${seznamHtml(v.poudarki)}</div>
${v.napake?.length ? `<h4>Najpogostejše napake → popravek</h4><ul class="nap2">${v.napake.map(([n, p]) => `<li>${esc(n)} <b>→</b> ${esc(p)}</li>`).join("")}</ul>` : ""}
</div>
</div>
<div class="noga2">
<p><b>Lažje:</b> ${esc(v.regresija)} &nbsp; <b>Zahtevneje:</b> ${esc(v.progresija)}</p>
<p><b>Principi:</b> ${v.principi.map((k) => `<span class="tag">${esc(k)}</span> ${esc(ime(k))}`).join(" &nbsp; ")}</p>
<p class="mer"><b>Merilo:</b> ☐ ${esc(v.merilo)}</p>
</div>
</section>`;
}

function modulHtml(p) {
  const teden = RB_TEDEN[p.id] ?? [];
  return `<div class="modul">
<div class="glava"><div><div class="klub">NK Ljubljana U-15 · baza vaj po pozicijah${p.modul ? ` · modul ${esc(p.modul)}` : ""}</div><h1>${esc(p.kratica)} – ${esc(p.pozicija)}</h1></div><div class="sklop"><b>${p.vaje.length} vaj</b></div></div>
${p.razvojniCilj ? `<p class="mcilj"><b>Razvojni cilj:</b> ${esc(p.razvojniCilj)}</p>` : ""}
<p style="margin-top:1.6mm"><b>Fokus:</b> ${esc(p.fokus)}</p>
<div class="blok dvo2">
<div>${p.kompetence ? `<h2>Ključne kompetence</h2>${seznamHtml(p.kompetence)}` : ""}${p.vloge ? `<h2 style="margin-top:2mm">Vloge</h2><table class="tab">${p.vloge.map(([s, o]) => `<tr><td>Št. ${esc(s)}</td><td>${esc(o)}</td></tr>`).join("")}</table>` : ""}
<h2 style="margin-top:2mm">Individualni cilji (en cilj za 4–6 tednov)</h2>${seznamHtml(p.cilji)}</div>
<div>${p.kazalniki ? `<h2>Kazalniki za razvojni karton</h2><table class="tab">${p.kazalniki.map(([k, o]) => `<tr><td>${esc(k)}</td><td>${esc(o)}</td></tr>`).join("")}</table>` : ""}
${teden.length ? `<h2 style="margin-top:2mm">Tedenska uporaba</h2><table class="tab"><tr><th>Trening</th><th>Vaje</th><th>Vsebina</th></tr>${teden.map(([t, n, o]) => `<tr><td>${esc(t)}</td><td>${n.map((x) => `${p.id}-${x}`).join(", ")}</td><td>${esc(o)}</td></tr>`).join("")}</table>` : ""}</div>
</div>
${p.vaje.map(vajaHtml).join("")}
</div>`;
}

const steviloVaj = RB_VSE_VAJE.length;
const html = `<!doctype html><html lang="sl"><head><meta charset="utf-8"><title>Baza vaj po pozicijah – priročnik</title><style>${CSS}</style></head><body>
<div class="naslovnica">
<div class="klub">Soccer Coach Academy · NK Ljubljana U-15 · 1-4-3-3</div>
<h1>Baza vaj po pozicijah – priročnik</h1>
<p class="pod">${steviloVaj} razvojnih vaj za 6 pozicij in kolektivno igro · ${RB_POGOJI.igralci} igralcev · igrišče ${esc(RB_POGOJI.igrisce)} · trening ${esc(RB_POGOJI.trajanje)}</p>
<div class="pregled">${RB_POZICIJE.map((p) => `<div><b>${p.vaje.length}</b><span>${esc(p.id === "KI" ? "Kolektivno" : p.kratica)}</span></div>`).join("")}<div class="vsota"><b>${steviloVaj}</b><span>Skupaj</span></div></div>
</div>
<div class="blok dvo2">
<div><h2>Pogoji</h2><table class="tab">
<tr><td>Igralci</td><td>${RB_POGOJI.igralci} – skupine ${RB_POGOJI.skupine.map((s) => s.st).join(" + ")}</td></tr>
<tr><td>Igrišče</td><td>${esc(RB_POGOJI.igrisce)}</td></tr>
<tr><td>Površine</td><td>${esc(RB_POGOJI.povrsina)}</td></tr>
<tr><td>Načelo</td><td>${esc(RB_POGOJI.nacelo)}</td></tr>
</table>
<h2 style="margin-top:3mm">Vprašanje pred vsako vajo</h2><p class="mcilj" style="margin-top:0">${esc(RB_VPRASANJE)}</p></div>
<div><h2>Pet stebrov</h2><table class="tab">${RB_NACELA.map((n) => `<tr><td>${esc(n.naslov)}</td><td>${esc(n.opis)}</td></tr>`).join("")}</table></div>
</div>
<div class="blok"><h2>Trening »Pozicijski razvoj« – 4 postaje, 90 min</h2>
<div class="postaje">${RB_POSTAJE.map((x) => `<div><b class="p">Postaja ${esc(x.postaja)}</b><b>${esc(x.kdo)}</b><br>${esc(x.tema)}<br><span style="font-size:7pt">Vaje: ${x.vaje.map(esc).join(", ")}</span></div>`).join("")}</div>
<table class="tab" style="margin-top:2mm"><tr><th>Min</th><th>Vsebina</th><th>Organizacija</th></tr>${RB_POSTAJE_CAS.map(([c, v, o]) => `<tr><td>${esc(c)}</td><td>${esc(v)}</td><td>${esc(o)}</td></tr>`).join("")}</table>
${seznamHtml(RB_POSTAJE_OPOMBE)}</div>
<div class="blok dvo2">
<div><h2>Ocenjevanje (lestvica 1–5)</h2><table class="tab">${RB_LESTVICA.map(([n, o]) => `<tr><td>${n}</td><td>${esc(o)}</td></tr>`).join("")}</table><p style="margin-top:1.4mm">${esc(RB_PRAVILO_OCENE)}</p></div>
<div><h2>Strokovna presoja</h2><table class="tab">${RB_PRESOJA.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</table></div>
</div>
<div class="blok"><h2>Varnost U-15</h2><ul><li>Glava: največ 10 lahkih dotikov na vajo, pri predložkih nizka in srednja višina.</li><li>Drsni start samo od strani, nikoli od zadaj.</li></ul></div>
${RB_POZICIJE.map(modulHtml).join("\n")}
</body></html>`;

mkdirSync(DEST, { recursive: true });
if (predogled) writeFileSync(`${DEST}razvojna-baza.html`, html);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "load" });
  const pdf = await page.pdf({
    format: "A4", printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="font-family:Inter,Arial,sans-serif;font-size:7px;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#000"><span>NK Ljubljana U-15 · Soccer Coach Academy</span><span>Baza vaj po pozicijah – ${steviloVaj} vaj</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
  });
  writeFileSync(`${DEST}razvojna-baza.pdf`, pdf);
  const strani = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`Zapisano: dokumenti/razvojna-baza.pdf · ${strani} strani · ${(pdf.length / 1024).toFixed(0)} KB`);
} finally {
  await browser.close();
}
