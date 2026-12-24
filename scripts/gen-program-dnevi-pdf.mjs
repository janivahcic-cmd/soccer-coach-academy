// PDF »Program priprav po dnevih« (11. 1. – 13. 3. 2027): tedni, faze, vsak trening z vajami in tekme.
// Zagon: npm run gen:program-dnevi-pdf  →  dokumenti/program-po-dnevih.pdf
import { createRequire } from "node:module";
import { treningi } from "../lib/treningi.ts";
import { vseTekme } from "../lib/tekme.ts";
import { tedni, mezocikli } from "../lib/priprave.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const esc = (t) => String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const ZACETKI = ["2027-01-11", "2027-01-18", "2027-01-25", "2027-02-01", "2027-02-08", "2027-02-15", "2027-02-22", "2027-03-01", "2027-03-08", "2027-03-15"];
const BARVA = { 1: "#0e7490", 2: "#b45309", 3: "#047857" };
const kratek = (id) => { const [, m, d] = id.slice(0, 10).split("-"); return `${Number(d)}. ${Number(m)}.`; };
const oznaka = (datum) => (datum.match(/\(([^)]*)\)/)?.[1] ?? "").split(/,\s*predlog|\s*–|;/)[0].replace(/,\s*$/, "").trim();
const minute = (v) => { const a = parseInt(v.zacetek), b = parseInt(v.konec); return Number.isFinite(a) && Number.isFinite(b) ? b - a : null; };

const tr = treningi.filter((t) => /^2027-0[1-3]-\d\d$/.test(t.id) && t.id >= "2027-01-11" && t.id <= "2027-03-13");
const trB = treningi.filter((t) => /^2027-01-\d\d-b$/.test(t.id));
const tekme = vseTekme.filter((k) => k.datum >= "2027-01-11" && k.datum <= "2027-03-13");

const tedniHtml = tedni.map((w, i) => {
  const od = ZACETKI[i], ddo = ZACETKI[i + 1];
  const faza = mezocikli.find((m) => m.st === w.mezocikel);
  const dni = [
    ...tr.filter((t) => t.id >= od && t.id < ddo).map((t) => ({ id: t.id, t })),
    ...tekme.filter((k) => k.datum >= od && k.datum < ddo).map((k) => ({ id: k.datum + "z", k })),
  ].sort((a, b) => a.id.localeCompare(b.id));
  const b = trB.filter((t) => t.id >= od && t.id < ddo);
  const vrstice = dni.map((d) => d.t ? `
      <tr>
        <td class="dan"><b>${esc(d.t.datum.split(",")[0].slice(0, 3))} ${kratek(d.id)}</b><br><span>${d.t.trajanje} min</span></td>
        <td><span class="oz">${esc(oznaka(d.t.datum))}</span> <b>${esc(d.t.tema)}</b>
          <ol>${d.t.vaje.map((v) => `<li>${esc(v.naslov)}${minute(v) ? ` <span>(${minute(v)}′)</span>` : ""}</li>`).join("")}</ol>
        </td>
      </tr>` : `
      <tr class="tekma">
        <td class="dan"><b>${esc(d.k.dan.split(" ")[0].replace(/,$/, ""))} ${kratek(d.k.datum)}</b><br><span>tekma</span></td>
        <td><b>${esc(d.k.tekmovanje.split(" · ")[0])}</b> <span class="siv">${d.k.ura === "potrdi termin" ? "· termin in nasprotnik: potrdi" : esc(d.k.ura)}</span></td>
      </tr>`).join("");
  return `
  <section class="teden" style="--b:${BARVA[w.mezocikel]}">
    <h2>T${w.st} · ${esc(w.datumi)} <span>${esc(faza?.naslov)} · obremenitev ${w.obremenitev} %</span></h2>
    <p class="fokus">${esc(w.fokusTelesni)}</p>
    <table>${vrstice}</table>
    ${b.length ? `<p class="b">Različica B (brez maksimalnih testov): ${b.map((t) => `${esc(t.datum.split(",")[0].slice(0, 3))} ${kratek(t.id)} – ${esc(t.tema)}`).join(" · ")}</p>` : ""}
  </section>`;
}).join("");

const html = `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><style>
@page { size: A4; margin: 12mm 11mm 13mm; }
body { font-family: Inter, "Segoe UI", Arial, sans-serif; color: #0f172a; font-size: 9.2pt; line-height: 1.35; margin: 0; }
h1 { font-size: 18pt; margin: 0; color: #0b3a6b; } .pod { color: #475569; margin: 2px 0 8px; }
.faze { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 10px; }
.faze div { border-left: 4px solid; padding: 4px 7px; background: #f8fafc; font-size: 8.3pt; } .faze b { display: block; font-size: 9pt; }
.teden { break-inside: avoid; border: 1px solid #cbd5e1; border-left: 5px solid var(--b); border-radius: 6px; padding: 6px 9px 7px; margin-bottom: 8px; }
h2 { font-size: 11.5pt; margin: 0; color: var(--b); } h2 span { font-size: 8.5pt; color: #334155; font-weight: 600; margin-left: 6px; }
.fokus { margin: 2px 0 5px; color: #334155; font-size: 8.5pt; }
table { width: 100%; border-collapse: collapse; } td { border-top: 1px solid #e2e8f0; padding: 3px 4px; vertical-align: top; }
td.dan { width: 50px; white-space: nowrap; } td.dan span, ol span, .siv { color: #64748b; font-weight: 400; }
.oz { display: inline-block; background: #e0f2fe; color: #075985; font-weight: 700; font-size: 7.8pt; padding: 0 4px; border-radius: 3px; }
ol { margin: 2px 0 0; padding-left: 15px; font-size: 8.3pt; columns: 2; column-gap: 14px; } li { break-inside: avoid; }
tr.tekma td { background: #fff7ed; } tr.tekma b { color: #9a3412; }
.b { margin: 4px 0 0; font-size: 8pt; color: #475569; }
.noga { font-size: 7.8pt; color: #64748b; margin-top: 4px; }
</style></head><body>
<h1>Program zimskih priprav po dnevih · NK Ljubljana U-15</h1>
<p class="pod">11. 1. – 13. 3. 2027 · kader 28 + 3 · treningi 90 min (T6 75 min, T9 75 / 75 / 60 / 60 min) · dnevi so predlog po urniku</p>
<div class="faze">${mezocikli.map((m) => `<div style="border-color:${BARVA[m.st]}"><b>${esc(m.naslov)} · ${esc(m.tedni)}</b>${esc(m.cilj)}</div>`).join("")}</div>
${tedniHtml}
<p class="noga">Tekme: termin in nasprotnik potrdi. Hitrost: 2–3 min aktivnega odmora med ponovitvami, 7 min med serijama. Moč: 2 × na teden v T1–T5, 1 × v T6–T9. Obnova: aerobno 12–24 h, anaerobno 48–72 h, moč in hitrost 72–84 h.</p>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
const out = new URL("../dokumenti/program-po-dnevih.pdf", import.meta.url).pathname;
await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true,
  displayHeaderFooter: true, headerTemplate: "<span></span>",
  footerTemplate: '<div style="font-size:7px;color:#64748b;width:100%;text-align:center">Program priprav po dnevih · stran <span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
await browser.close();
console.log("Zapisano:", out);
