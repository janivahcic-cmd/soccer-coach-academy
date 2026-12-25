// Celoten program 2027 po dnevih in periodizaciji z natančnim opisom vsake vaje (cilj, organizacija,
// izvedba korak za korakom, pravila, poudarki, napake, ravni A/B/C, diagram).
// Zagon: node scripts/gen-program-celoten-pdf.mjs  →  dokumenti/program-2027-po-dnevih.pdf
import { createRequire } from "node:module";
import { treningi } from "../lib/treningi.ts";
import { obdobjeIzId } from "../lib/obdobja.ts";
import { esc, minut, vajaHtml, rubrikaOgrevanjaHtml, OSNOVNI_CSS } from "./pdf-skupno.mjs";
import { PM_VAJE } from "../lib/pomocnik.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const OBD = {
  pr1: { ime: "Pripravljalno obdobje 1", cas: "T1–T5 · 11. 1. – 14. 2. 2027", opis: "Osnovna in osnovna + specialna priprava: kondicija z žogo (fartlek, poligoni, igralne oblike), moč, hitrost od 2. tedna, osnovni principi 1-4-3-3, tehnika v kvadratih.", barva: "#0284c7", svetla: "#e0f2fe" },
  pr2: { ime: "Pripravljalno obdobje 2", cas: "T6–T9 · 15. 2. – 13. 3. 2027", opis: "Specialna priprava (T6 nižji obseg), od 22. 2. situacijska priprava z metodo igre: igre po conah, igra v pogojih tekme, testi, svežina za prvo tekmo 13. 3.", barva: "#7c3aed", svetla: "#ede9fe" },
  tek: { ime: "Tekmovalna sezona", cas: "pomlad · 16. 3. – 11. 6. 2027", opis: "Tedenski mikrocikel do tekme: vzdrževanje moči in hitrosti, tema tedna iz modela igre, standardne situacije, dan pred tekmo nizka intenzivnost.", barva: "#047857", svetla: "#d1fae5" },
};
// Cilj vaje (steber) po naslovu – ista razvrstitev kot v aplikaciji in v PDF-ju barv.
const CILJ = { kondicija: { ime: "Kondicija", barva: "#dc2626" }, tehnika: { ime: "Tehnika", barva: "#d97706" }, taktika: { ime: "Taktika", barva: "#15803d" }, uvod: { ime: "Ogrevanje / obnova", barva: "#64748b" } };
const poNaslovu = new Map(PM_VAJE.map((v) => [v.n, v]));
const ciljVaje = (v) => poNaslovu.get(v.naslov.replace(/\s+/g, " ").trim()) ?? (v.del === "uvodni" ? { c: "uvod", p: "Ogrevanje" } : { c: "taktika", p: "Igra" });
const barvnaVaja = (v, t) => { const c = ciljVaje(v); return vajaHtml(v, t).replace('<section class="vaja', `<section data-c="${c.c}" class="vaja c-${c.c}`).replace("</h3>", `</h3><span class="cchip" style="background:${CILJ[c.c].barva}">${esc(CILJ[c.c].ime)} · ${esc(c.p)}</span>`); };
const DNI = ["nedelja", "ponedeljek", "torek", "sreda", "četrtek", "petek", "sobota"];
const kratDat = (iso) => { const d = new Date(iso.slice(0, 10) + "T12:00:00Z"); return `${d.getUTCDate()}. ${d.getUTCMonth() + 1}.`; };
const ponedeljek = (iso) => { const d = new Date(iso.slice(0, 10) + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };

const tr = treningi.filter((t) => /^2027-/.test(t.id) && t.id >= "2027-01-11").sort((a, b) => a.id.localeCompare(b.id));
const tedni = new Map();
for (const t of tr) { const k = ponedeljek(t.id); if (!tedni.has(k)) tedni.set(k, []); tedni.get(k).push(t); }
const oznakaTedna = (tt) => tt.map((t) => t.sklop?.match(/\b([TP]\d{1,2})\b/)?.[1]).find(Boolean) ?? "";

// Kazalo
const kazalo = [];
let zadnje = "";
for (const [pon, tt] of tedni) {
  const o = obdobjeIzId(tt[0].id)?.kljuc ?? "tek";
  if (o !== zadnje) { kazalo.push(`<tr class="ko"><td colspan="3" style="background:${OBD[o].barva}">${esc(OBD[o].ime)} · ${esc(OBD[o].cas)}</td></tr>`); zadnje = o; }
  const ned = new Date(pon + "T12:00:00Z"); ned.setUTCDate(ned.getUTCDate() + 6);
  kazalo.push(`<tr><td style="border-left:3mm solid ${OBD[o].barva}"><b>${esc(oznakaTedna(tt) || "—")}</b></td><td>${kratDat(pon)} – ${kratDat(ned.toISOString())}</td><td>${tt.map((t) => `${DNI[new Date(t.id.slice(0, 10) + "T12:00:00Z").getUTCDay()].slice(0, 3)} ${kratDat(t.id)}${t.id.endsWith("-b") ? " (B)" : ""}`).join(" · ")}</td></tr>`);
}

// Telo
const deli = [];
zadnje = "";
for (const [pon, tt] of tedni) {
  const o = obdobjeIzId(tt[0].id)?.kljuc ?? "tek";
  const B = OBD[o];
  if (o !== zadnje) {
    deli.push(`<section class="obd-stran" style="border-color:${B.barva}"><div class="obd-pas" style="background:${B.barva}">${esc(B.ime)}</div><p class="obd-cas">${esc(B.cas)}</p><p class="obd-opis">${esc(B.opis)}</p></section>`);
    zadnje = o;
  }
  const ned = new Date(pon + "T12:00:00Z"); ned.setUTCDate(ned.getUTCDate() + 6);
  tt.forEach((t, i) => {
    const d = new Date(t.id.slice(0, 10) + "T12:00:00Z");
    const casovnica = t.vaje.map((v) => `<tr style="border-left:2.2mm solid ${CILJ[ciljVaje(v).c].barva}"><td class="num">${esc(v.zacetek)}–${esc(v.konec)}</td><td>${v.st}. ${esc(v.naslov)}</td><td class="num r">${minut(v.zacetek, v.konec) || ""}′</td></tr>`).join("");
    deli.push(`<section class="trening obd-${o}">
<div class="tpas" style="background:${B.svetla};border-left:4mm solid ${B.barva}"><span style="color:${B.barva}">${esc(B.ime)}${oznakaTedna(tt) ? " · " + esc(oznakaTedna(tt)) : ""} · teden ${kratDat(pon)} – ${kratDat(ned.toISOString())}${i === 0 ? "" : ` · trening ${i + 1}/${tt.length}`}</span></div>
<h1 class="tdan">${DNI[d.getUTCDay()]}, ${kratDat(t.id)} 2027${t.id.endsWith("-b") ? " (pot B)" : ""}</h1>
<p class="tmeta">${esc(t.ura)} · ${t.trajanje} min · ${esc(t.lokacija ?? "")}</p>
<p class="tema">${esc(t.tema)}</p>
${t.ciljTreninga ? `<p class="ciljt"><b>Cilj treninga:</b> ${esc(t.ciljTreninga)}</p>` : ""}
<table class="cas-t">${casovnica}</table>
${t.vratarji?.length ? `<p class="vrk"><b>Vratarji:</b> ${t.vratarji.map(esc).join(" · ")}</p>` : ""}
${t.ogrevanje ? rubrikaOgrevanjaHtml(t.ogrevanje) + barvnaVaja(t.vaje[0], t) + `<h2 class="vaje-h">Vaje</h2>` + t.vaje.slice(1).map((v) => barvnaVaja(v, t)).join("") : t.vaje.map((v) => barvnaVaja(v, t)).join("")}
</section>`);
  });
}

const CSS = `${OSNOVNI_CSS}
.naslovnica { border: 2pt solid #000; padding: 10mm 8mm; margin-top: 20mm; }
.naslovnica h1 { font-size: 24pt; margin: 2mm 0; }
.naslovnica p { font-size: 10pt; }
.leg { display: flex; gap: 6mm; font-size: 9pt; margin-top: 6mm; flex-wrap: wrap; }
.leg i { display: inline-block; width: 6mm; height: 4mm; vertical-align: middle; margin-right: 1.5mm; border-radius: .6mm; }
table.kaz { width: 100%; border-collapse: collapse; font-size: 7.8pt; margin-top: 4mm; }
table.kaz td { padding: .9mm 1.5mm; border-bottom: .3pt solid #ccc; vertical-align: top; }
table.kaz tr.ko td { color: #fff; font-weight: 700; font-size: 9pt; padding: 1.5mm 2mm; }
.obd-stran { break-before: page; border-top: 3mm solid; padding-top: 30mm; text-align: center; }
.obd-pas { color: #fff; font-size: 22pt; font-weight: 800; padding: 6mm; border-radius: 2mm; }
.obd-cas { font-size: 13pt; font-weight: 700; margin-top: 5mm; }
.obd-opis { font-size: 10pt; max-width: 150mm; margin: 4mm auto; }
.trening { break-before: page; }
.tpas { padding: 1.5mm 3mm; font-size: 8pt; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; }
.tdan { font-size: 17pt; margin: 2mm 0 0; text-transform: capitalize; }
.tmeta { font-size: 8.5pt; color: #444; }
.vrk { font-size: 7.6pt; margin: 1.5mm 0; }
/* Barve obdobij */
${Object.entries(OBD).map(([k, b]) => `.obd-${k} .vaja { border-top: 1.6mm solid ${b.barva}; } .obd-${k} .st { background: ${b.barva}; } .obd-${k} h3 { color: ${b.barva}; } .obd-${k} .poud { background: ${b.svetla}; } .obd-${k} .abc .sk { background: ${b.barva}; color: #fff; } .obd-${k} h4 { color: ${b.barva}; } .obd-${k} .tema { border-left: 1.5mm solid ${b.barva}; padding-left: 2mm; }`).join("\n")}
.cchip { color: #fff; font-size: 7pt; font-weight: 700; padding: .5mm 1.8mm; border-radius: .8mm; white-space: nowrap; }
.vaja.c-kondicija .cilj:first-of-type { border-left: 1.2mm solid #dc2626; padding-left: 1.5mm; }
.vaja.c-tehnika .cilj:first-of-type { border-left: 1.2mm solid #d97706; padding-left: 1.5mm; }
.vaja.c-taktika .cilj:first-of-type { border-left: 1.2mm solid #15803d; padding-left: 1.5mm; }
.vaja.c-uvod .cilj:first-of-type { border-left: 1.2mm solid #64748b; padding-left: 1.5mm; }
.nap li b { color: #dc2626; }
/* Barvni diagrami */
.dpolje { fill: #ecfdf5; stroke: #166534; }
.dcona { stroke: #166534; }
.dpoud { fill: #fef9c3; }
.dA { fill: #2563eb; stroke: #1e3a8a; }
.dB { fill: #dc2626; stroke: #7f1d1d; }
.dN { fill: #a3a3a3; stroke: #404040; }
.dGK { fill: #facc15; stroke: #854d0e; }
.dtA, .dtB { fill: #fff; }
`;
const html = `<!doctype html><html lang="sl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="naslovnica"><div class="klub">NK Ljubljana · U-15 · sezona 2026/27</div>
<h1>Program treningov 2027 po dnevih in periodizaciji</h1>
<p>${tr.length} treningov od ${kratDat(tr[0].id)} do ${kratDat(tr.at(-1).id)} 2027 · ${tr.reduce((a, t) => a + t.vaje.length, 0)} vaj · vsaka vaja z natančnim opisom: cilj, organizacija, izvedba korak za korakom, pravila, poudarki, pogoste napake s popravki, ravni A/B/C in diagram.</p>
<div class="leg">${Object.values(OBD).map((o) => `<span><i style="background:${o.barva}"></i>${esc(o.ime)} (${esc(o.cas)})</span>`).join("")}</div></div>
<div class="leg"><b>Cilj vaje:</b>${Object.values(CILJ).map((c) => `<span><i style="background:${c.barva}"></i>${esc(c.ime)}</span>`).join("")}</div>
<div class="leg"><b>Diagrami:</b><span><i style="background:#2563eb"></i>modri</span><span><i style="background:#dc2626"></i>rdeči</span><span><i style="background:#a3a3a3"></i>joker</span><span><i style="background:#facc15"></i>vratar</span></div>
<h2 style="margin-top:8mm">Kazalo po tednih</h2>
<table class="kaz">${kazalo.join("")}</table>
${deli.join("\n")}
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load", timeout: 300000 });
const out = new URL("../dokumenti/program-2027-po-dnevih.pdf", import.meta.url).pathname;
await page.pdf({ path: out, format: "A4", printBackground: true, timeout: 600000,
  displayHeaderFooter: true, headerTemplate: "<span></span>",
  footerTemplate: '<div style="font-size:7px;color:#64748b;width:100%;text-align:center">NK Ljubljana U-15 · Program treningov 2027 po dnevih in periodizaciji · stran <span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
await browser.close();
console.log("Zapisano:", out, tr.length, "treningov");
