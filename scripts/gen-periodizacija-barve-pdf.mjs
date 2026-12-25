// PDF »Vaje po periodizaciji – barve obdobij in ciljev« (priprave 11. 1. – 13. 3. in pomlad 2027).
// Zagon: node scripts/gen-periodizacija-barve-pdf.mjs  →  dokumenti/periodizacija-vaj-barve.pdf
import { createRequire } from "node:module";
import { treningi } from "../lib/treningi.ts";
import { STEBRI, razvrsti } from "../lib/vaje-po-periodizaciji.ts";
import { LESTVICA_VAJ } from "../lib/lestvica-vaj.ts";
import { obdobjeIzId } from "../lib/obdobja.ts";
import { esc, OSNOVNI_CSS } from "./pdf-skupno.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const PREDNOST = ["standardne", "rsa", "1v1", "pritisk", "obramba", "prehodi", "gradnja", "zakljucek", "napad", "hitrost", "rondo", "podaja", "moc", "male-igre", "aerobna", "igra", "ogrevanje", "obnova"];
const OBD = {
  pr1: { ime: "Pripravljalno obdobje 1 · T1–T5 · 11. 1. – 14. 2.", opis: "osnovna in osnovna + specialna priprava: kondicija z žogo, moč, hitrost od 2. tedna, osnovni principi 1-4-3-3", barva: "#0284c7", svetla: "#e0f2fe" },
  pr2: { ime: "Pripravljalno obdobje 2 · T6–T9 · 15. 2. – 13. 3.", opis: "specialna priprava (T6), situacijska priprava z metodo igre (T7–T9), vrh forme za 13. 3.", barva: "#7c3aed", svetla: "#ede9fe" },
  tek: { ime: "Tekmovalna sezona · pomlad 2027", opis: "tedenski mikrocikel MD-4 … MD-1, vzdrževanje moči in hitrosti", barva: "#047857", svetla: "#d1fae5" },
};
// Cilji (namen vaje): druga paleta kot obdobja, da se ne zamenjajo.
const CILJ = {
  kondicija: { ime: "Kondicija", barva: "#dc2626", svetla: "#fee2e2" },
  tehnika: { ime: "Tehnika", barva: "#d97706", svetla: "#fef3c7" },
  taktika: { ime: "Taktika 1-4-3-3", barva: "#15803d", svetla: "#dcfce7" },
  uvod: { ime: "Ogrevanje / obnova", barva: "#64748b", svetla: "#f1f5f9" },
};
const podIme = (id) => STEBRI.flatMap((s) => s.pod).find((p) => p.id === id)?.naslov ?? "Igra";
const DNI = ["ned", "pon", "tor", "sre", "čet", "pet", "sob"];
const kratDat = (iso) => { const d = new Date(iso.slice(0, 10) + "T12:00:00Z"); return `${d.getUTCDate()}. ${d.getUTCMonth() + 1}.`; };
const min = (s) => { const m = String(s).match(/(\d+):(\d+)/); return m ? +m[1] * 60 + +m[2] : +(String(s).match(/\d+/)?.[0] ?? 0); };
const kratko = (s, n) => { const t = String(s ?? "").replace(/\s+/g, " ").trim(); const p = t.split(/(?<=[.!?])\s/)[0]; const x = p.length <= n ? p : p.slice(0, n).replace(/\s\S*$/, "") + " …"; return x; };

const tr = treningi.filter((t) => /^2027-/.test(t.id) && t.id >= "2027-01-11").sort((a, b) => a.id.localeCompare(b.id));
const vrste = tr.flatMap((t) => t.vaje.filter((v) => v.del !== "vratarji").map((v) => {
  const r = razvrsti(v.naslov, v.del ?? "");
  const lv = LESTVICA_VAJ.find((l) => l.naslov === v.naslov);
  const vsi = lv ? lv.pod : r.pod;
  let pod = v.del === "uvodni" ? "ogrevanje" : v.del === "zakljucni" ? "obnova" : /[Ii]zbijanje|[Oo]dvzem/.test(v.naslov) ? "obramba" : PREDNOST.find((x) => vsi.includes(x)) ?? vsi[0] ?? "igra";
  let steber = STEBRI.find((s) => s.pod.some((p) => p.id === pod))?.id ?? "taktika";
  // Kondicijske vsebine (tudi kot igra ali uvod), da se razmerje ujema s kondicijskim načrtom.
  let kond = false;
  if (/^Fartlek|[Vv]zdržljivost|[Ii]ntervaln|[Pp]onavljaln|[Kk]ontrastn|Kondicija|30-15|[Pp]oligon z žogo/.test(v.naslov)) {
    steber = "kondicija"; kond = true;
    pod = /[Kk]ontrastn|[Mm]oč/.test(v.naslov) ? "moc" : /[Ii]ntervaln|[Pp]onavljaln|[Ss]pecialna/.test(v.naslov) ? "male-igre" : "aerobna";
  }
  if ((pod === "ogrevanje" || pod === "obnova") && !kond) steber = "uvod";
  const trajanje = Math.max(0, min(v.konec) - min(v.zacetek));
  return { t, v, pod, steber, trajanje, obd: obdobjeIzId(t.id)?.kljuc ?? "tek", teden: t.sklop?.match(/\b([TP]\d{1,2})\b/)?.[1] ?? "" };
}));

const ponedeljek = (iso) => { const d = new Date(iso.slice(0, 10) + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
const tedni = new Map();
for (const r of vrste) { const k = ponedeljek(r.t.id); if (!tedni.has(k)) tedni.set(k, []); tedni.get(k).push(r); }

const trak = (rr) => {
  const s = {}; let vse = 0;
  for (const r of rr) { s[r.steber] = (s[r.steber] ?? 0) + r.trajanje; vse += r.trajanje; }
  if (!vse) return "";
  return `<div class="trak">${Object.keys(CILJ).filter((k) => s[k]).map((k) => `<span style="width:${(100 * s[k] / vse).toFixed(1)}%;background:${CILJ[k].barva}">${Math.round(100 * s[k] / vse)} %</span>`).join("")}</div>`;
};

let st = 0, zadnjeObd = "";
const deli = [];
for (const [pon, rr] of tedni) {
  const o = rr[0].obd;
  if (o !== zadnjeObd) { deli.push(`<div class="obd" style="background:${OBD[o].barva}"><b>${esc(OBD[o].ime)}</b><span>${esc(OBD[o].opis)}</span></div>`); zadnjeObd = o; }
  const ned = new Date(pon + "T12:00:00Z"); ned.setUTCDate(ned.getUTCDate() + 6);
  const ted = rr[0].teden;
  const vrstice = [];
  let zadnji = "";
  for (const r of rr) {
    const nov = r.t.id !== zadnji; zadnji = r.t.id;
    const d = new Date(r.t.id.slice(0, 10) + "T12:00:00Z");
    if (nov) vrstice.push(`<tr class="dan" style="border-left:3mm solid ${OBD[o].barva}"><td colspan="4"><b>${DNI[d.getUTCDay()]} ${kratDat(r.t.id)}</b>${r.t.id.endsWith("-b") ? " (B)" : ""} · ${esc(kratko(r.t.tema, 140))}</td></tr>`);
    const c = CILJ[r.steber];
    vrstice.push(`<tr style="border-left:3mm solid ${OBD[o].svetla}"><td class="cas">${esc(r.v.zacetek)}–${esc(r.v.konec)}</td><td class="cilj"><span class="zn" style="background:${c.barva}">${esc(c.ime.split(" ")[0])}</span><span class="pod" style="background:${c.svetla};color:${c.barva}">${esc(podIme(r.pod))}</span></td><td><b>${++st}. ${esc(r.v.naslov)}</b><div class="opis">🎯 ${esc(kratko(r.v.cilj, 150))}</div></td><td class="c">☐</td></tr>`);
  }
  deli.push(`<div class="ted"><div class="tg" style="background:${OBD[o].svetla};border-left:3mm solid ${OBD[o].barva}"><b>${ted ? esc(ted) + " · " : ""}Teden ${kratDat(pon)} – ${kratDat(ned.toISOString())}</b> · ${new Set(rr.map((r) => r.t.id)).size} treningov · ${rr.length} vaj</div>${trak(rr)}
<table class="s"><thead><tr><th>Čas</th><th>Cilj vaje</th><th>Vaja in cilj</th><th>✓</th></tr></thead><tbody>${vrstice.join("")}</tbody></table></div>`);
}

// Povzetek po obdobjih: delež minut po ciljih.
const povzetek = Object.keys(OBD).map((o) => {
  const rr = vrste.filter((r) => r.obd === o);
  if (!rr.length) return "";
  const s = {}; for (const r of rr) s[r.steber] = (s[r.steber] ?? 0) + r.trajanje;
  const vse = Object.values(s).reduce((a, b) => a + b, 0);
  return `<tr><td style="border-left:3mm solid ${OBD[o].barva}"><b>${esc(OBD[o].ime.split(" · ")[0])}</b><br><span class="m">${esc(OBD[o].ime.split(" · ").slice(1).join(" · "))}</span></td><td class="c">${new Set(rr.map((r) => r.t.id)).size}</td><td class="c">${rr.length}</td>${Object.keys(CILJ).map((k) => `<td class="c" style="color:${CILJ[k].barva}"><b>${Math.round(100 * (s[k] ?? 0) / vse)} %</b></td>`).join("")}<td style="width:30%">${trak(rr)}</td></tr>`;
}).join("");

const CSS = `${OSNOVNI_CSS}
.naslovnica { border: 1.6pt solid #000; padding: 4mm 6mm; }
.naslovnica h1 { font-size: 18pt; }
.pod-n { font-size: 9pt; margin-top: 1.2mm; }
.leg { display: flex; flex-wrap: wrap; gap: 2mm 5mm; font-size: 7.6pt; margin: 2.5mm 0; align-items: center; }
.leg i { display: inline-block; width: 4mm; height: 3mm; border-radius: .6mm; vertical-align: middle; margin-right: 1mm; }
.obd { color: #fff; padding: 2mm 3mm; margin-top: 4mm; break-after: avoid; border-radius: 1mm; }
.obd b { display: block; font-size: 11pt; } .obd span { font-size: 7.6pt; }
.ted { margin-top: 3mm; }
.tg { padding: 1.2mm 2mm; font-size: 8.4pt; break-after: avoid; }
.trak { display: flex; height: 3.6mm; margin: .8mm 0 1mm; border-radius: .6mm; overflow: hidden; }
.trak span { color: #fff; font-size: 6pt; font-weight: 700; text-align: center; line-height: 3.6mm; overflow: hidden; white-space: nowrap; }
table.s { width: 100%; border-collapse: collapse; font-size: 7.4pt; }
table.s th { text-align: left; font-size: 6.2pt; text-transform: uppercase; letter-spacing: .08em; border-bottom: 1pt solid #000; padding: .6mm 1mm; }
table.s td { padding: .6mm 1mm; border-bottom: .3pt solid #ddd; vertical-align: top; }
table.s thead { display: table-header-group; }
table.s tr { break-inside: avoid; }
tr.dan td { background: #f8fafc; padding-top: 1mm; font-size: 7.6pt; border-bottom: .5pt solid #94a3b8; }
td.cas { white-space: nowrap; width: 13mm; color: #334155; }
td.cilj { width: 42mm; }
.zn { display: inline-block; color: #fff; font-weight: 700; font-size: 6.2pt; padding: .3mm 1.2mm; border-radius: .6mm; margin-right: 1mm; }
.pod { display: inline-block; font-size: 6.4pt; font-weight: 600; padding: .3mm 1.2mm; border-radius: .6mm; margin-top: .4mm; }
.opis { color: #475569; font-size: 6.8pt; margin-top: .3mm; }
td.c { text-align: center; } .m { color: #555; font-size: 6.8pt; }
table.p { width: 100%; border-collapse: collapse; font-size: 8pt; margin-top: 2mm; }
table.p th { font-size: 6.4pt; text-transform: uppercase; border-bottom: 1pt solid #000; padding: .8mm 1mm; text-align: center; }
table.p td { padding: 1.2mm 1mm; border-bottom: .3pt solid #ccc; vertical-align: middle; }
`;
const prvi = tr[0].id, zadnji = tr.at(-1).id;
const html = `<!doctype html><html lang="sl"><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div class="naslovnica"><div class="klub">NK Ljubljana · U-15 · priprave in pomlad 2027</div>
<h1>Vaje po periodizaciji – barve obdobij in ciljev</h1>
<p class="pod-n">${vrste.length} vaj na ${tr.length} treningih od ${kratDat(prvi)} do ${kratDat(zadnji)} 2027 · po tednih in dnevih · vsaka vaja z oznako cilja in kratkim ciljem</p></div>
<div class="leg"><b>Obdobje (barva traku in dneva):</b>${Object.values(OBD).map((o) => `<span><i style="background:${o.barva}"></i>${esc(o.ime.split(" · ")[0])}</span>`).join("")}</div>
<div class="leg"><b>Cilj vaje (barva oznake):</b>${Object.values(CILJ).map((c) => `<span><i style="background:${c.barva}"></i>${esc(c.ime)}</span>`).join("")}</div>
<p class="m">Barvni trak pod vsakim tednom kaže delež minut po ciljih. Pod oznako cilja je ožji namen (npr. aerobna moč, rondo in posest, pritisk in protipritisk). Program vratarjev je v vsakem treningu posebej. ☐ = kljukica, ko je vaja izvedena.</p>
<h2>Povzetek po obdobjih (delež minut)</h2>
<table class="p"><thead><tr><th style="text-align:left">Obdobje</th><th>Treningi</th><th>Vaje</th>${Object.values(CILJ).map((c) => `<th style="color:${c.barva}">${esc(c.ime)}</th>`).join("")}<th>Razmerje</th></tr></thead><tbody>${povzetek}</tbody></table>
${deli.join("\n")}
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
const out = new URL("../dokumenti/periodizacija-vaj-barve.pdf", import.meta.url).pathname;
await page.pdf({ path: out, format: "A4", printBackground: true, margin: { top: "10mm", bottom: "12mm", left: "9mm", right: "9mm" },
  displayHeaderFooter: true, headerTemplate: "<span></span>",
  footerTemplate: '<div style="font-size:7px;color:#64748b;width:100%;text-align:center">Vaje po periodizaciji – barve obdobij in ciljev · stran <span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
await browser.close();
console.log("Zapisano:", out, vrste.length, "vaj", tr.length, "treningov");
