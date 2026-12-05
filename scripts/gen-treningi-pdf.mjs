// PDF za vsak trening – posebna predloga za tisk (A4, črno-belo, 2–3 strani).
// Gradi neposredno iz lib/treningi.ts (ne potrebuje out/).
// Zagon: npm run gen:treningi-pdf [-- id ...]
// Izhod: dokumenti/treningi/<id>.pdf
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { treningi, DELI_TRENINGA } from "../lib/treningi.ts";
import { principiPoKodi } from "../lib/game-model.ts";
import { prioritete } from "../lib/prioritete.ts";
import { kontekstKratko, glavniProblem, evalvacijaPolja, evalvacijaIzidi } from "../lib/protokol83.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const DEST = new URL("../dokumenti/treningi/", import.meta.url).pathname;
const NAJVEC_STRANI = 3;
const argv = process.argv.slice(2);
const predogled = argv.includes("--html"); // shrani tudi HTML (za pregled)
const izbrani = argv.filter((a) => !a.startsWith("--"));
const seznam = izbrani.length ? treningi.filter((t) => izbrani.includes(t.id)) : treningi;

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const minut = (a, b) => {
  const m = (s) => { const x = String(s).match(/(\d+):(\d+)/); if (x) return +x[1] * 60 + +x[2]; const y = String(s).match(/(\d+)/); return y ? +y[1] : NaN; };
  const d = m(b) - m(a);
  return Number.isFinite(d) && d > 0 ? d : null;
};

// ---------------------------------------------------------------------------
// Diagram (črno-belo)
// ---------------------------------------------------------------------------
function diagramSvg(d, id) {
  const k = Math.max(d.sirina, d.visina) / 30;
  const r = 0.85 * k;
  const rob = 1.6 * k;
  const crta = 0.11 * k;
  const o = [];
  o.push(`<svg viewBox="${-rob} ${-rob} ${d.sirina + 2 * rob} ${d.visina + 2 * rob}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(d.naslov)}">`);
  o.push(`<defs>
<marker id="${id}-m" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#000"/></marker>
<pattern id="${id}-h" width="${0.6 * k}" height="${0.6 * k}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${0.6 * k}" stroke="#000" stroke-width="${0.05 * k}" stroke-opacity="0.35"/></pattern>
<pattern id="${id}-n" width="${0.35 * k}" height="${0.35 * k}" patternUnits="userSpaceOnUse"><path d="M0,0 L${0.35 * k},${0.35 * k} M${0.35 * k},0 L0,${0.35 * k}" stroke="#000" stroke-width="${0.03 * k}"/></pattern>
</defs>`);
  // Igrišče
  o.push(`<rect x="0" y="0" width="${d.sirina}" height="${d.visina}" fill="#fff" stroke="#000" stroke-width="${crta * 1.6}"/>`);
  // Cone
  for (const c of d.cone ?? []) {
    o.push(`<rect x="${c.x}" y="${c.y}" width="${c.s}" height="${c.v}" fill="${c.poudarjena ? `url(#${id}-h)` : "none"}" stroke="#000" stroke-opacity="${c.poudarjena ? 0.9 : 0.55}" stroke-width="${crta}" stroke-dasharray="${0.55 * k} ${0.35 * k}"/>`);
    if (c.oznaka) o.push(`<text x="${c.x + 0.35 * k}" y="${c.y + 1.05 * k}" font-size="${0.75 * k}" fill="#000" font-style="italic" stroke="#fff" stroke-width="${0.25 * k}" paint-order="stroke">${esc(c.oznaka)}</text>`);
  }
  // Goli (z mrežo)
  for (const g of d.goli ?? []) {
    const t = 0.9 * k;
    const [x, y, w, h] = g.navpicen ? [g.x - t / 2, g.y - g.velikost / 2, t, g.velikost] : [g.x - g.velikost / 2, g.y - t / 2, g.velikost, t];
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}-n)" stroke="#000" stroke-width="${crta * 1.8}"/>`);
  }
  // Stožci
  for (const s of d.stozci ?? []) {
    o.push(`<polygon points="${s.x},${s.y - 0.45 * k} ${s.x - 0.38 * k},${s.y + 0.32 * k} ${s.x + 0.38 * k},${s.y + 0.32 * k}" fill="#000"/>`);
  }
  // Puščice
  const oznake = [];
  for (const p of d.puscice ?? []) {
    const dx = p.do.x - p.od.x, dy = p.do.y - p.od.y;
    const L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L;
    // začetek in konec odmaknjena od igralca
    const x1 = p.od.x + ux * r * 1.05, y1 = p.od.y + uy * r * 1.05;
    const x2 = p.do.x - ux * r * 0.3, y2 = p.do.y - uy * r * 0.3;
    const sw = crta * 1.35;
    if (p.vrsta === "vodenje") {
      // valovita črta
      const n = Math.max(4, Math.round(L / (0.9 * k)));
      const A = 0.28 * k;
      const nx = -uy, ny = ux;
      let pot = `M${x1},${y1}`;
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        const w = i === n ? 0 : Math.sin(t * n * Math.PI) * A * (i % 2 ? 1 : -1);
        pot += ` L${x1 + (x2 - x1) * t + nx * w},${y1 + (y2 - y1) * t + ny * w}`;
      }
      o.push(`<path d="${pot}" fill="none" stroke="#000" stroke-width="${sw}" stroke-linejoin="round" marker-end="url(#${id}-m)"/>`);
    } else {
      o.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" stroke-width="${sw}"${p.vrsta === "tek" ? ` stroke-dasharray="${0.45 * k} ${0.3 * k}"` : ""} marker-end="url(#${id}-m)"/>`);
    }
    if (p.oznaka) oznake.push(`<text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 0.45 * k}" font-size="${0.68 * k}" text-anchor="middle" fill="#000" stroke="#fff" stroke-width="${0.3 * k}" paint-order="stroke">${esc(p.oznaka)}</text>`);
  }
  // Igralci
  for (const ig of d.igralci) {
    const sw = crta * 1.2;
    if (ig.ekipa === "GK") {
      o.push(`<rect x="${ig.x - r}" y="${ig.y - r}" width="${2 * r}" height="${2 * r}" rx="${0.25 * r}" fill="#fff" stroke="#000" stroke-width="${sw * 1.6}"/>`);
    } else if (ig.ekipa === "A") {
      o.push(`<circle cx="${ig.x}" cy="${ig.y}" r="${r}" fill="#000"/>`);
    } else if (ig.ekipa === "B") {
      o.push(`<circle cx="${ig.x}" cy="${ig.y}" r="${r}" fill="#fff" stroke="#000" stroke-width="${sw * 1.4}"/>`);
    } else {
      o.push(`<circle cx="${ig.x}" cy="${ig.y}" r="${r}" fill="#b5b5b5" stroke="#000" stroke-width="${sw}"/>`);
    }
    if (ig.oznaka) o.push(`<text x="${ig.x}" y="${ig.y + 0.29 * k}" font-size="${0.8 * k}" font-weight="700" text-anchor="middle" fill="${ig.ekipa === "A" ? "#fff" : "#000"}">${esc(ig.oznaka)}</text>`);
  }
  // Žoge
  for (const z of d.zoge ?? []) {
    o.push(`<circle cx="${z.x}" cy="${z.y}" r="${0.38 * k}" fill="#fff" stroke="#000" stroke-width="${crta}"/><circle cx="${z.x}" cy="${z.y}" r="${0.13 * k}" fill="#000"/>`);
  }
  o.push(...oznake);
  o.push(`<text x="${d.sirina}" y="${d.visina + 1.15 * k}" font-size="${0.7 * k}" fill="#000" text-anchor="end">${d.sirina} × ${d.visina} m</text>`);
  o.push("</svg>");
  return o.join("");
}

// Legenda simbolov (samo tisto, kar je na diagramu)
function legenda(d) {
  const ima = (e) => d.igralci.some((i) => i.ekipa === e);
  const vr = (v) => (d.puscice ?? []).some((p) => p.vrsta === v);
  const s = (svg) => `<svg viewBox="0 0 24 12" width="18" height="9">${svg}</svg>`;
  const el = [];
  if (ima("A")) el.push(`${s('<circle cx="6" cy="6" r="5" fill="#000"/>')}modri`);
  if (ima("B")) el.push(`${s('<circle cx="6" cy="6" r="4.4" fill="#fff" stroke="#000" stroke-width="1.3"/>')}rdeči`);
  if (ima("N")) el.push(`${s('<circle cx="6" cy="6" r="4.6" fill="#b5b5b5" stroke="#000" stroke-width=".7"/>')}joker (sivi)`);
  if (ima("GK")) el.push(`${s('<rect x="1.5" y="1.5" width="9" height="9" rx="1.5" fill="#fff" stroke="#000" stroke-width="1.3"/>')}vratar (rumeni)`);
  if (vr("podaja")) el.push(`${s('<line x1="1" y1="6" x2="19" y2="6" stroke="#000" stroke-width="1.2"/><path d="M17,2.5 L23,6 L17,9.5z"/>')}podaja`);
  if (vr("tek")) el.push(`${s('<line x1="1" y1="6" x2="19" y2="6" stroke="#000" stroke-width="1.2" stroke-dasharray="3 2"/><path d="M17,2.5 L23,6 L17,9.5z"/>')}tek`);
  if (vr("vodenje")) el.push(`${s('<path d="M1,6 L4,3.5 L7,8.5 L10,3.5 L13,8.5 L16,6 L19,6" fill="none" stroke="#000" stroke-width="1.1"/><path d="M17,2.5 L23,6 L17,9.5z"/>')}vodenje`);
  if ((d.stozci ?? []).length) el.push(`${s('<polygon points="6,1.5 1.5,10 10.5,10" fill="#000"/>')}stožec`);
  if ((d.zoge ?? []).length) el.push(`${s('<circle cx="6" cy="6" r="4.2" fill="#fff" stroke="#000"/><circle cx="6" cy="6" r="1.4"/>')}žoga`);
  if ((d.cone ?? []).some((c) => c.poudarjena)) el.push(`${s('<rect x="1" y="2" width="14" height="8" fill="#e5e5e5" stroke="#000" stroke-dasharray="2 1.4" stroke-width=".8"/>')}cona (rumena)`);
  return `<div class="leg">${el.map((e) => `<span>${e}</span>`).join("")}</div>`;
}

// ---------------------------------------------------------------------------
// HTML
// ---------------------------------------------------------------------------
const seznamHtml = (a, cls = "") => (a?.length ? `<ul class="${cls}">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");

function vajaHtml(v, t) {
  const dur = minut(v.zacetek, v.konec);
  const principi = v.principi.map((k) => `<span class="tag">${esc(k)}</span> ${esc(principiPoKodi[k]?.naslov ?? "")}`).join(" &nbsp; ");
  const pr = [
    v.progresija.length ? `<p><b>Zahtevneje:</b> ${v.progresija.map(esc).join(" · ")}</p>` : "",
    v.regresija.length ? `<p><b>Lažje:</b> ${v.regresija.map(esc).join(" · ")}</p>` : "",
  ].join("");
  return `<section class="vaja${v.diagram ? "" : " brez"}" data-st="${v.st}">
<header><span class="st">${v.st}</span><h3>${esc(v.naslov)}</h3><span class="cas">${v.del ? `<span class="del">${esc(DELI_TRENINGA[v.del])}</span> ` : ""}${esc(v.zacetek)}–${esc(v.konec)}${dur ? ` · ${dur}′` : ""}</span></header>
<div class="telo">
${v.diagram ? `<figure><figcaption>${esc(v.diagram.naslov)}</figcaption>${diagramSvg(v.diagram, `d${t.id}-${v.st}`)}${legenda(v.diagram)}${v.diagram.legenda?.length ? seznamHtml(v.diagram.legenda, "dleg") : ""}</figure>` : ""}
<div class="besedilo">
<p class="cilj"><b>Cilj:</b> ${esc(v.cilj)}</p>
${v.kognitivniCilj ? `<p class="cilj"><b>Kognitivni cilj:</b> ${esc(v.kognitivniCilj)}</p>` : ""}
<table class="org"><tr><th>Prostor</th><td>${esc(v.prostor)}</td></tr><tr><th>Igralci</th><td>${esc(v.igralci)}</td></tr>${v.intervali ? `<tr><th>Intervali</th><td>${esc(v.intervali)}</td></tr>` : ""}${v.zacetniPolozaji ? `<tr><th>Začetek</th><td>${esc(v.zacetniPolozaji)}</td></tr>` : ""}${v.vloge ? `<tr><th>Vloge</th><td>${esc(v.vloge)}</td></tr>` : ""}${v.rotacije ? `<tr><th>Rotacije</th><td>${esc(v.rotacije)}</td></tr>` : ""}${v.oprema.length ? `<tr><th>Oprema</th><td>${esc(v.oprema.join(", "))}</td></tr>` : ""}</table>
${v.potek.length ? `<h4>Potek</h4>${seznamHtml(v.potek)}` : ""}
${v.pravila.length ? `<h4>Pravila</h4>${seznamHtml(v.pravila)}` : ""}
${v.poudarki.length ? `<div class="poud"><h4>Trenerski poudarki</h4>${seznamHtml(v.poudarki)}</div>` : ""}
${v.napake?.length ? `<h4>Pogoste napake → popravek</h4><ul class="nap">${v.napake.map((n) => `<li>${esc(n.napaka)} <b>→</b> ${esc(n.popravek)}</li>`).join("")}</ul>` : ""}
</div>
</div>
${v.abc ? `<table class="abc"><tr>${["A", "B", "C"].map((k) => `<td><span class="sk">${k}</span>${esc(v.abc[k])}</td>`).join("")}</tr></table>` : ""}
<div class="noga">${principi ? `<p><b>Principi:</b> ${principi}</p>` : ""}${pr}<p><b>Povezava s tekmo:</b> ${esc(v.povezavaSTekmo)}</p>${v.merila?.length ? `<p class="mer"><b>Merila uspešnosti:</b> ${v.merila.map((m) => `☐ ${esc(m)}`).join(" &nbsp; ")}</p>` : ""}</div>
</section>`;
}

function treningHtml(t) {
  const prio = prioritete.find((p) => p.rang === t.prioriteta);
  const meta = [
    ["Ura", t.ura],
    ["Trajanje", `${t.trajanje} min`],
    ["Lokacija", t.lokacija],
    ["Igralci", t.igralci],
    ["Prioriteta", `${t.prioriteta}${prio ? ` – ${prio.naslov}` : ""}`],
  ];
  const casovnica = t.vaje
    .map((v, i) => {
      const d = minut(v.zacetek, v.konec);
      const glava = v.del && v.del !== t.vaje[i - 1]?.del ? `<tr class="delv"><td colspan="3">${esc(DELI_TRENINGA[v.del])}</td></tr>` : "";
      return `${glava}<tr><td class="num">${esc(v.zacetek)}–${esc(v.konec)}</td><td>${v.st}. ${esc(v.naslov)}</td><td class="num r">${d ? d + "′" : ""}</td></tr>`;
    })
    .join("") + (t.vaje.some((v) => v.del) ? `<tr class="skupaj"><td></td><td>Skupaj (vključno s prehodi in odmori)</td><td class="num r">${t.vaje.reduce((a, v) => a + (minut(v.zacetek, v.konec) || 0), 0)}′</td></tr>` : "");
  const izidi = t.ucniIzidi
    ? `<div class="izidi"><div><span>1 · KAJ se naučimo</span>${esc(t.ucniIzidi.kaj)}</div><div><span>2 · KATERO ODLOČITEV izboljšamo</span>${esc(t.ucniIzidi.odlocitev)}</div><div><span>3 · KAKO preverimo prenos v tekmo</span>${esc(t.ucniIzidi.prenos)}</div></div>`
    : "";
  const gp = glavniProblem(t);
  const problem = `<div class="gp"><div class="gpg"><span>Glavni problem</span><b>Faza:</b> ${esc(gp.faza)} · <b>Problem:</b> ${esc(gp.problem)}</div><div class="gpt"><div><span>Opažanje</span>${esc(gp.opazanje)}</div><div><span>Dokaz</span>${esc(gp.dokaz)}</div><div><span>Razlaga</span>${esc(gp.razlaga)}</div></div></div>`;
  const kontekst = `<p class="ktx"><b>POTRDI KONTEKST PRED TRENINGOM:</b> ${kontekstKratko.map((x) => `☐ ${esc(x)}`).join(" &nbsp;")}</p>`;
  const evalv = `<div class="ev"><h2>Evalvacija po treningu</h2><div class="evi">${evalvacijaIzidi(t).map((x, i) => `<div><b>Izid ${i + 1}</b> ☐ doseženo ☐ delno ☐ ne</div>`).join("")}</div><div class="evp">${["Prisotnih", "RPE ekipe (1–10)", "Poškodbe", ...evalvacijaPolja.map((x) => x.kratko)].map((x) => `<div>${esc(x)}:</div>`).join("")}</div>${t.ocenjevanje ? `<div class="evo"><b>Ocena principov (1 nezadostno · 2 v razvoju · 3 dobro)</b>${t.ocenjevanje.map((x, i) => `<div>${i + 1}. ${esc(x)} <span>1 ☐ 2 ☐ 3 ☐</span></div>`).join("")}</div>` : ""}</div>`;
  const kontrola = t.kontrolaKakovosti
    .map((k) => `<div class="kki"><div><b>${esc(k.kriterij)}</b> – ${esc(k.cilj)}</div><div class="ocena">1 2 3 4 5</div></div>`)
    .join("");

  return `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><title>Trening ${esc(t.id)}</title><style>
@page { size: A4; margin: 10mm 11mm 12mm; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: Inter, "Helvetica Neue", Arial, sans-serif; font-size: 8.2pt; line-height: 1.27; color: #000; }
b { font-weight: 650; }
h1, h2, h3, h4, p, ul, figure, table { margin: 0; }
ul { padding-left: 3.6mm; }
li { margin: 0.1mm 0; }
.glava { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 1.6pt solid #000; padding-bottom: 2mm; }
.klub { font-size: 7.2pt; letter-spacing: .14em; text-transform: uppercase; font-weight: 600; }
h1 { font-size: 17pt; font-weight: 750; letter-spacing: -.01em; margin-top: .6mm; }
.sklop { text-align: right; font-size: 7.4pt; }
.sklop b { display: inline-block; border: 1pt solid #000; padding: .6mm 2mm; font-size: 8.6pt; margin-bottom: .8mm; }
.meta { display: grid; grid-template-columns: .8fr .6fr 1fr 1.5fr 1.6fr; border-bottom: .6pt solid #000; }
.meta div { padding: 1.4mm 2mm 1.4mm 0; }
.meta div + div { padding-left: 2mm; border-left: .4pt solid #999; }
.meta dt { font-size: 6.4pt; text-transform: uppercase; letter-spacing: .08em; color: #444; }
.meta dd { margin: 0; font-weight: 600; }
.tema { margin-top: 2.4mm; font-size: 11pt; font-weight: 700; }
.ciljt { margin-top: 1.5mm; border-left: 2.4pt solid #000; padding: 1mm 0 1mm 3mm; font-size: 9pt; }
.dvo { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 5mm; margin-top: 3mm; }
h2 { font-size: 7.4pt; text-transform: uppercase; letter-spacing: .12em; font-weight: 700; border-bottom: .6pt solid #000; padding-bottom: .6mm; margin-bottom: 1.2mm; }
table { border-collapse: collapse; width: 100%; }
.cas-t td { padding: .9mm 1mm .9mm 0; border-bottom: .4pt solid #bbb; vertical-align: top; }
.num { white-space: nowrap; font-variant-numeric: tabular-nums; }
.r { text-align: right; }
.cas-t td.num:first-child { padding-right: 3mm; }
.preveri ul { list-style: none; padding: 0; }
.preveri li { padding-left: 4mm; text-indent: -4mm; }
.preveri li::before { content: "☐ "; }
.vr { margin-top: 3mm; border: .6pt solid #000; padding: 1.6mm 2.4mm; }
.vr h2 { border: 0; margin-bottom: .6mm; padding: 0; }
.vaja { margin-top: 3.2mm; border-top: 1.2pt solid #000; }
.vaja header, h4 { break-after: avoid; }
.noga, li, tr, .poud, .cilj, .org { break-inside: avoid; }
.vaja header { display: flex; align-items: center; gap: 2.4mm; padding: 1.4mm 0; border-bottom: .4pt solid #999; }
.st { display: inline-flex; width: 6mm; height: 6mm; align-items: center; justify-content: center; background: #000; color: #fff; font-weight: 700; font-size: 9.5pt; }
h3 { font-size: 10.5pt; font-weight: 700; flex: 1; }
.cas { font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.telo { display: flow-root; margin-top: 1.8mm; }
.telo > figure { float: right; width: 70mm; margin-left: 4mm; }
.telo > .besedilo { margin-right: 74mm; }
.vaja.brez .telo > .besedilo { margin-right: 0; }
.cilj { margin-bottom: 1.4mm; }
.org th { text-align: left; font-weight: 600; font-size: 6.8pt; text-transform: uppercase; letter-spacing: .06em; color: #333; width: 15mm; padding: .5mm 0; vertical-align: top; }
.org td { padding: .5mm 0; }
.org tr + tr th, .org tr + tr td { border-top: .3pt solid #ccc; }
h4 { font-size: 6.8pt; text-transform: uppercase; letter-spacing: .08em; font-weight: 700; margin-top: 1.3mm; margin-bottom: .3mm; }
.poud { margin-top: 1.8mm; background: #ececec; padding: .2mm 2mm 1.2mm; }
.poud ul { list-style: none; padding-left: 0; }
.poud li { padding-left: 3mm; text-indent: -3mm; font-weight: 550; }
.poud li::before { content: "▸ "; }
figure { break-inside: avoid; }
figcaption { font-size: 7pt; font-weight: 600; margin-bottom: 1mm; }
figure svg { width: 100%; height: auto; max-height: 80mm; display: block; }
.leg { display: flex; flex-wrap: wrap; gap: .6mm 2.6mm; font-size: 6.6pt; margin-top: 1mm; }
.leg span { white-space: nowrap; display: inline-flex; align-items: center; gap: .8mm; }
.dleg { font-size: 6.8pt; margin-top: .8mm; color: #222; }
.noga { margin-top: 1.8mm; font-size: 7.4pt; color: #222; border-top: .3pt dotted #888; padding-top: 1mm; }
.noga p + p { margin-top: .4mm; }
.abc { margin-top: 1.6mm; table-layout: fixed; }
.abc td { width: 33.3%; vertical-align: top; border: .5pt solid #000; padding: 1mm 1.6mm; font-size: 7.6pt; }
.abc .sk { display: inline-block; background: #000; color: #fff; font-weight: 700; padding: 0 1.2mm; margin-right: 1.2mm; }
.mer { margin-top: .6mm; }
.tag { display: inline-block; border: .5pt solid #000; padding: 0 1mm; font-weight: 700; font-size: 6.6pt; }
.po { margin-top: 2mm; }
.po > h2 + .kk { break-before: avoid; }
.po h2 { break-after: avoid; }
.kk { columns: 2; column-gap: 6mm; font-size: 7.4pt; }
.kki { display: flex; gap: 2mm; justify-content: space-between; border-bottom: .4pt solid #bbb; padding: .5mm 0; break-inside: avoid; }
.ocena { white-space: nowrap; letter-spacing: .35em; text-align: right; font-variant-numeric: tabular-nums; }
.zapis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; margin-top: 1.5mm; font-size: 7.6pt; }
.zapis div { border-bottom: .5pt solid #000; padding-top: 4mm; }
.izidi { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 2mm; border: .6pt solid #000; }
.izidi div { padding: 1.2mm 2mm; font-size: 7.8pt; }
.izidi div + div { border-left: .4pt solid #000; }
.izidi span { display: block; font-size: 6.4pt; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; margin-bottom: .4mm; }
.delv td { font-size: 6.6pt; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; padding-top: 1.4mm !important; border-bottom: .6pt solid #000 !important; }
.skupaj td { font-weight: 700; border-bottom: 0 !important; }
.del { font-size: 6.4pt; text-transform: uppercase; letter-spacing: .06em; border: .5pt solid #000; padding: 0 1mm; margin-right: 1mm; font-weight: 600; }
.nap { list-style: none; padding-left: 0; }
.nap li { padding-left: 3mm; text-indent: -3mm; }
.nap li::before { content: "✗ "; }
.gp { margin-top: 2mm; border: .6pt solid #000; }
.gpg { padding: 1.1mm 2mm; border-bottom: .4pt solid #000; font-size: 7.8pt; }
.gp span { display: block; font-size: 6.4pt; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; margin-bottom: .3mm; }
.gpt { display: grid; grid-template-columns: 1fr 1.3fr 1.2fr; font-size: 7.4pt; }
.gpt div { padding: 1mm 2mm; }
.gpt div + div { border-left: .4pt solid #000; }
.ktx { margin-top: 2mm; font-size: 7.4pt; border-top: .6pt solid #000; padding-top: .8mm; }
.ev { margin-top: 1.6mm; break-inside: avoid; }
.ev h2 { margin-bottom: .6mm; }
.evi { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; font-size: 7.2pt; }
.evo { display: grid; grid-template-columns: 1fr 1fr; gap: .4mm 4mm; font-size: 7pt; margin-top: 1mm; }
.evo b { grid-column: 1 / -1; font-size: 7pt; }
.evo span { float: right; white-space: nowrap; }
.evp { display: grid; grid-template-columns: 1fr 1fr 1fr 1.3fr; gap: 0 3mm; font-size: 7pt; }
.evp div { border-bottom: .5pt solid #000; padding-top: .6mm; height: 7.5mm; }
.opombe { margin-top: 1.5mm; height: 7mm; border: .5pt solid #000; padding: 1mm 1.6mm; font-size: 7pt; color: #444; }
</style></head><body>
<div class="glava"><div><div class="klub">NK Ljubljana · U-15 · Trening</div><h1>${esc(t.datum.replace(/\s*\(.*\)$/, ""))}</h1></div>
<div class="sklop"><b>${esc(t.sklop ?? "Trening")}</b><br>${esc(t.datum.match(/\((.*)\)$/)?.[1] ?? "")}</div></div>
<dl class="meta">${meta.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
<p class="tema">${esc(t.tema)}</p>
<p class="ciljt"><b>Cilj treninga:</b> ${esc(t.ciljTreninga)}</p>
${izidi}
${problem}
<div class="dvo">
<div><h2>Časovnica</h2><table class="cas-t">${casovnica}</table></div>
<div class="preveri"><h2>Pred treningom preveri</h2>${seznamHtml([...t.predpostavke, ...t.posebnosti])}</div>
</div>
${kontekst}
${t.vratarji?.length ? `<div class="vr"><h2>Vratarji – trener vratarjev</h2>${seznamHtml(t.vratarji)}</div>` : ""}
${t.vaje.map((v) => vajaHtml(v, t)).join("")}
<div class="po"><h2>Po treningu – kontrola kakovosti</h2>
<div class="kk">${kontrola}</div>
${evalv}</div>
</body></html>`;
}


/** Vrne številko vaje, katere naslov je med zadnjimi vrsticami katere od strani (razen zadnje), sicer null. */
function osiroteliNaslov(buf, strani) {
  let dir;
  try {
    dir = mkdtempSync(join(tmpdir(), "trening-"));
    const pot = join(dir, "t.pdf");
    writeFileSync(pot, buf);
    for (let p = 1; p < strani; p++) {
      const vrstice = execFileSync("pdftotext", ["-f", String(p), "-l", String(p), "-layout", pot, "-"], { encoding: "utf8" })
        .split("\n").map((v) => v.trim()).filter(Boolean);
      // Zadnja vrstica je noga strani; naslov vaje v zadnjih 8 vrsticah besedila = premalo vsebine pod njim.
      for (const v of vrstice.slice(-9, -1)) {
        const m = v.match(/^(\d+)\s+.*(\d{1,2}:\d{2}–\d{1,2}:\d{2}|\d+'–\d+')/);
        if (m) return m[1];
      }
    }
    return null;
  } catch {
    return null; // brez pdftotext preverjanje preskočimo
  } finally {
    if (dir) rmSync(dir, { recursive: true, force: true });
  }
}

// ---------------------------------------------------------------------------
mkdirSync(DEST, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
try {
  for (const t of seznam) {
    const html = treningHtml(t);
    if (predogled) writeFileSync(`${DEST}${t.id}.html`, html);
    await page.setContent(html, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    let buf, strani, scale = 1;
    const prelomi = new Set();
    let umaknjeno = false;
    const narediPdf = () => page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      scale,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="font-family:Inter,Arial,sans-serif;font-size:7px;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#000"><span>NK Ljubljana U-15 · trening ${t.id}</span><span>Rezultat sledi programu.</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
    });
    // 1) Pomanjšaj (največ do 86 %), dokler trening ni na NAJVEC_STRANI straneh (8.2, pogl. 23: berljivost pred številom strani).
    for (;;) {
      buf = await narediPdf();
      strani = (buf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
      if (strani <= NAJVEC_STRANI || scale <= 0.86) break;
      scale = Math.max(0.86, Math.round((scale - 0.04) * 100) / 100);
    }
    // 2) Osirotel naslov vaje na dnu strani -> vaja se začne na novi strani (pdftotext, če je na voljo).
    //    Prelom, ki bi dokument podaljšal čez dovoljeno (8.2, pogl. 23: največ 4 strani), se razveljavi – prejšnji ostanejo.
    const meja = Math.max(strani, NAJVEC_STRANI + 1);
    for (let i = 0; i < 6; i++) {
      const sirota = osiroteliNaslov(buf, strani);
      if (!sirota || prelomi.has(sirota)) break;
      const prelom = (v) => page.evaluate(([st, v]) => { document.querySelector(`section.vaja[data-st="${st}"]`).style.breakBefore = v; }, [sirota, v]);
      await prelom("page");
      const novi = await narediPdf();
      const noveStrani = (novi.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
      if (noveStrani > meja) {
        await prelom("");
        umaknjeno = true;
        break;
      }
      prelomi.add(sirota);
      buf = novi;
      strani = noveStrani;
    }
    writeFileSync(`${DEST}${t.id}.pdf`, buf);
    console.log(`Zapisano: dokumenti/treningi/${t.id}.pdf · ${strani} str.${scale < 1 ? ` · merilo ${scale}` : ""}${prelomi.size ? ` · prelom pred vajo ${[...prelomi].join(", ")}` : ""}${umaknjeno ? " · en prelom razveljavljen (preveč strani)" : ""}`);
  }
} finally {
  await browser.close();
}
