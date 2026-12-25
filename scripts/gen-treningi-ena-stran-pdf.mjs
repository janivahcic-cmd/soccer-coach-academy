// Vsak trening na eni strani A4 (barvno po periodizaciji in ciljih), priprave in pomlad 2027.
// Zagon: node scripts/gen-treningi-ena-stran-pdf.mjs  →  dokumenti/treningi-po-dnevih-1-stran.pdf
import { createRequire } from "node:module";
import { treningi } from "../lib/treningi.ts";
import { obdobjeIzId } from "../lib/obdobja.ts";
import { PM_VAJE } from "../lib/pomocnik.ts";
import { esc, minut, diagramSvg, rubrikaOgrevanjaHtml, OSNOVNI_CSS } from "./pdf-skupno.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const OBD = {
  pr1: { ime: "Pripravljalno obdobje 1", barva: "#0284c7", svetla: "#e0f2fe" },
  pr2: { ime: "Pripravljalno obdobje 2", barva: "#7c3aed", svetla: "#ede9fe" },
  tek: { ime: "Tekmovalna sezona", barva: "#047857", svetla: "#d1fae5" },
};
const CILJ = { kondicija: { ime: "Kondicija", barva: "#dc2626" }, tehnika: { ime: "Tehnika", barva: "#d97706" }, taktika: { ime: "Taktika", barva: "#15803d" }, uvod: { ime: "Ogrevanje/obnova", barva: "#64748b" } };
const poNaslovu = new Map(PM_VAJE.map((v) => [v.n, v]));
const ciljVaje = (v) => poNaslovu.get(v.naslov.replace(/\s+/g, " ").trim()) ?? (v.del === "uvodni" ? { c: "uvod", p: "Ogrevanje" } : { c: "taktika", p: "Igra" });
const DNI = ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"];
const kratDat = (iso) => { const d = new Date(iso.slice(0, 10) + "T12:00:00Z"); return `${d.getUTCDate()}. ${d.getUTCMonth() + 1}.`; };
const ponedeljek = (iso) => { const d = new Date(iso.slice(0, 10) + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
const kratko = (s, n) => { const t = String(s ?? "").replace(/\s+/g, " ").trim(); return t.length <= n ? t : t.slice(0, n).replace(/\s\S*$/, "") + " …"; };

const tr = treningi.filter((t) => /^2027-/.test(t.id) && t.id >= "2027-01-11").sort((a, b) => a.id.localeCompare(b.id));
const tedenOznaka = new Map();
for (const t of tr) { const k = ponedeljek(t.id); const o = t.sklop?.match(/\b([TP]\d{1,2})\b/)?.[1]; if (o && !tedenOznaka.has(k)) tedenOznaka.set(k, o); }

const strani = tr.map((t) => {
  const o = obdobjeIzId(t.id)?.kljuc ?? "tek";
  const B = OBD[o];
  const d = new Date(t.id.slice(0, 10) + "T12:00:00Z");
  const ted = tedenOznaka.get(ponedeljek(t.id)) ?? "";
  const vaje = t.vaje.map((v, vi) => {
    if (t.ogrevanje && vi === 0) return `${rubrikaOgrevanjaHtml(t.ogrevanje)}<div class="og1"><div class="dg">${v.diagram ? diagramSvg(v.diagram, `e${t.id}-${v.st}o`) : ""}</div><div class="tx"><div class="vh"><span class="st" style="background:#ea580c">${v.st}</span><b class="vn">${esc(v.naslov)}</b><span class="cas">${esc(v.zacetek)}–${esc(v.konec)}</span></div><div class="org"><b>Organizacija:</b> ${esc(kratko(v.prostor, 110))} · ${esc(kratko(v.igralci, 110))}</div><div class="org"><b>Doza:</b> ${esc(kratko(v.intervali ?? "", 220))}</div></div></div><p class="vaje-h1">Vaje</p>`;
    const c = ciljVaje(v), C = CILJ[c.c], dur = minut(v.zacetek, v.konec);
    const koraki = (v.izvedba?.length ? v.izvedba : v.potek).slice(0, 4).map((k) => `<li>${esc(kratko(k, 150))}</li>`).join("");
    const nap = v.napake?.[0];
    return `<div class="v" style="border-left:2mm solid ${C.barva}">
<div class="dg">${v.diagram ? diagramSvg(v.diagram, `e${t.id}-${v.st}`) : ""}</div>
<div class="tx">
<div class="vh"><span class="st" style="background:${B.barva}">${v.st}</span><b class="vn">${esc(v.naslov)}</b><span class="cas">${esc(v.zacetek)}–${esc(v.konec)}${dur ? ` · ${dur}′` : ""}</span></div>
<div><span class="chip" style="background:${C.barva}">${esc(C.ime)} · ${esc(c.p)}</span> <span class="cilj">${esc(kratko(v.cilj, 210))}</span></div>
<div class="org"><b>Prostor:</b> ${esc(kratko(v.prostor, 110))} · <b>Igralci:</b> ${esc(kratko(v.igralci, 120))}${v.intervali ? ` · <b>Doza:</b> ${esc(kratko(v.intervali, 110))}` : ""}</div>
${koraki ? `<ol>${koraki}</ol>` : ""}
${nap ? `<div class="nap"><b>Napaka →</b> ${esc(kratko(nap.napaka, 100))} <b>→</b> ${esc(kratko(nap.popravek, 110))}</div>` : ""}
</div></div>`;
  }).join("");
  return `<section class="stran"><div class="vsebina">
<div class="glava" style="background:${B.svetla};border-left:4mm solid ${B.barva}">
<div><div class="obd" style="color:${B.barva}">${esc(B.ime)}${ted ? " · " + esc(ted) : ""}</div><h1>${DNI[d.getUTCDay()]}, ${kratDat(t.id)} 2027${t.id.endsWith("-b") ? " (pot B)" : ""}</h1></div>
<div class="meta">${esc(t.ura)} · ${t.trajanje} min<br>${esc(kratko(t.lokacija ?? "", 50))}</div></div>
<p class="tema"><b>Tema:</b> ${esc(kratko(t.tema, 260))}</p>
${t.ciljTreninga ? `<p class="tema"><b>Cilj treninga:</b> ${esc(kratko(t.ciljTreninga, 260))}</p>` : ""}
${vaje}
${t.vratarji?.length ? `<p class="vr"><b>Vratarji:</b> ${esc(kratko(t.vratarji.join(" · "), 260))}</p>` : ""}
<p class="podpis">Prisotnih: ____ · RPE ekipe: ____ · Opombe: ______________________________________________</p>
</div></section>`;
}).join("\n");

const CSS = `@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: "Inter", "Helvetica Neue", Arial, sans-serif; color: #111; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.stran { width: 210mm; height: 297mm; padding: 8mm 9mm 7mm; overflow: hidden; break-after: page; }
.vsebina { transform-origin: top left; }
.glava { display: flex; justify-content: space-between; align-items: center; padding: 2mm 3mm; }
.obd { font-size: 7.5pt; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; }
h1 { font-size: 15pt; margin: .5mm 0 0; text-transform: capitalize; }
.meta { font-size: 8pt; text-align: right; }
.tema { font-size: 7.6pt; margin: 1.2mm 0 0; }
.v { display: flex; gap: 2.5mm; margin-top: 1.8mm; padding: 1.2mm 0 1.2mm 2mm; border-top: .3pt solid #ddd; break-inside: avoid; }
.dg { flex: 0 0 44mm; }
.dg svg { width: 44mm; height: auto; display: block; }
.tx { flex: 1; font-size: 7pt; line-height: 1.28; min-width: 0; }
.vh { display: flex; align-items: center; gap: 1.5mm; }
.st { color: #fff; font-weight: 700; width: 4.6mm; height: 4.6mm; display: inline-flex; align-items: center; justify-content: center; font-size: 7.5pt; flex: none; }
.vn { font-size: 8.4pt; flex: 1; }
.cas { font-size: 7pt; color: #444; white-space: nowrap; }
.chip { color: #fff; font-weight: 700; font-size: 6.3pt; padding: .3mm 1.2mm; border-radius: .6mm; white-space: nowrap; }
.cilj { color: #222; }
.org { color: #333; margin-top: .4mm; }
ol { margin: .4mm 0 0; padding-left: 4mm; }
li { margin: 0; }
.nap { margin-top: .4mm; color: #333; }
.nap b { color: #dc2626; }
.vr, .podpis { font-size: 7pt; margin: 1.6mm 0 0; }
.podpis { color: #555; }
${OSNOVNI_CSS.slice(0, OSNOVNI_CSS.indexOf(".vaje-h"))}
.og1 { display: flex; gap: 2.5mm; padding: 1mm 0 0 2mm; } .og1 .dg { flex: 0 0 30mm; } .og1 .dg svg { width: 30mm; }
.vaje-h1 { font-size: 8pt; font-weight: 800; letter-spacing: .08em; margin: 1.5mm 0 0; border-bottom: .8pt solid #000; }
.dpolje { fill: #ecfdf5; stroke: #166534; }
.dcona { stroke: #166534; }
.dpoud { fill: #fef9c3; }
.dA { fill: #2563eb; stroke: #1e3a8a; }
.dB { fill: #dc2626; stroke: #7f1d1d; }
.dN { fill: #a3a3a3; stroke: #404040; }
.dGK { fill: #facc15; stroke: #854d0e; }
.dtA, .dtB { fill: #fff; }
`;
const html = `<!doctype html><html lang="sl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${strani}</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
await page.setContent(html, { waitUntil: "load", timeout: 300000 });
await page.emulateMedia({ media: "print" });
// Vsak trening na eno stran: preveliko vsebino pomanjšaj (zoom), da se prilega višini strani.
const pomanjsano = await page.evaluate(() => {
  const out = [];
  document.querySelectorAll(".stran").forEach((s, i) => {
    const v = s.querySelector(".vsebina");
    const na = s.clientHeight - 15 * 3.78; // notranja višina (minus odmika)
    const h = v.scrollHeight;
    if (h > na) { const f = na / h; v.style.zoom = String(f); out.push([i, Math.round(f * 100)]); }
  });
  return out;
});
const out = new URL("../dokumenti/treningi-po-dnevih-1-stran.pdf", import.meta.url).pathname;
await page.pdf({ path: out, width: "210mm", height: "297mm", printBackground: true, timeout: 600000 });
await browser.close();
console.log("Zapisano:", out, tr.length, "treningov; pomanjšano:", pomanjsano.length, pomanjsano.length ? "najmanj " + Math.min(...pomanjsano.map((x) => x[1])) + " %" : "");
