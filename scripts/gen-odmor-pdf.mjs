// Generira PDF programa med odmorom za igralce iz lib/priprave.ts.
// Zagon: npm run gen:odmor-pdf  →  dokumenti/program-odmor-u15.pdf
import { createRequire } from "node:module";
import { krogMoci, odmor, odmorPravila, PRIPRAVE } from "../lib/priprave.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const tedniHtml = odmor
  .map(
    (t) => `
  <section class="teden">
    <h2>${esc(t.teden)} <span>${esc(t.datumi)}</span></h2>
    <p class="cilj">${esc(t.cilj)}</p>
    <div class="grid g${t.treningi.length}">
      ${t.treningi
        .map(
          (tr) => `
        <div class="kartica">
          <h3>${esc(tr.oznaka)} <small>${esc(tr.trajanje)}</small></h3>
          <ul>${tr.vsebina.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>
        </div>`,
        )
        .join("")}
    </div>
  </section>`,
  )
  .join("");

const vrsticeDnevnika = Array.from({ length: 7 }, () => "<tr><td></td><td></td><td></td><td></td><td></td></tr>").join("");

const html = `<!doctype html>
<html lang="sl"><head><meta charset="utf-8"><style>
  @page { size: A4; margin: 14mm 14mm 14mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: "DejaVu Sans", Arial, sans-serif; color: #0f172a; font-size: 10pt; line-height: 1.35; margin: 0; }
  header { border-bottom: 3px solid #1d4ed8; padding-bottom: 6px; margin-bottom: 10px; }
  header .klub { color: #1d4ed8; font-weight: 700; letter-spacing: .08em; font-size: 9pt; text-transform: uppercase; }
  h1 { margin: 2px 0 2px; font-size: 20pt; }
  header p { margin: 0; color: #475569; }
  .uvod { background: #eff6ff; border-left: 4px solid #1d4ed8; padding: 8px 10px; margin: 10px 0 12px; }
  h2 { font-size: 13pt; margin: 12px 0 2px; color: #1e3a8a; }
  h2 span { font-weight: 400; color: #64748b; font-size: 10pt; margin-left: 6px; }
  .cilj { margin: 0 0 6px; color: #334155; }
  .grid { display: grid; gap: 8px; }
  .g1 { grid-template-columns: 1fr; } .g3 { grid-template-columns: repeat(3, 1fr); }
  .kartica { border: 1px solid #cbd5e1; border-radius: 6px; padding: 7px 9px; break-inside: avoid; }
  h3 { margin: 0 0 3px; font-size: 10.5pt; } h3 small { font-weight: 400; color: #64748b; }
  ul, ol { margin: 0; padding-left: 15px; } li { margin: 1px 0; }
  .dva { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; break-inside: avoid; }
  .box { border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px 10px; }
  .box.opozorilo { border-color: #f59e0b; background: #fffbeb; }
  .box h2 { margin-top: 0; }
  .opomba { color: #64748b; font-size: 9pt; margin-top: 4px; }
  table { width: 100%; border-collapse: collapse; margin-top: 4px; }
  th, td { border: 1px solid #94a3b8; padding: 5px 6px; text-align: left; font-size: 9pt; }
  td { height: 22px; } th { background: #e2e8f0; }
  .dnevnik { margin-top: 14px; break-inside: avoid; }
  .ime { margin: 6px 0 4px; }
  footer { margin-top: 10px; color: #64748b; font-size: 8.5pt; text-align: center; }
</style></head><body>
  <header>
    <div class="klub">NK Ljubljana · U-15</div>
    <h1>Program med zimskim odmorom</h1>
    <p>19. 12. 2026 – 10. 1. 2027 · priprave se začnejo ${esc(PRIPRAVE.zacetek)} · prva tekma zimske lige ${esc(PRIPRAVE.prvaTekmaZimskaLiga)}</p>
  </header>
  <div class="uvod">Prvi teden počivaj. V drugem in tretjem tednu opravi <strong>3 kratke treninge na teden</strong> (vmes vsaj en dan premora).
  Tako boš 11. 1. pripravljen in se izogneš poškodbam ob začetku priprav.</div>
  ${tedniHtml}
  <div class="dva">
    <div class="box">
      <h2>${esc(krogMoci.naslov)}</h2>
      <ol>${krogMoci.vaje.map((v) => `<li>${esc(v)}</li>`).join("")}</ol>
      <p class="opomba">${esc(krogMoci.opomba)}</p>
    </div>
    <div class="box opozorilo">
      <h2>Pravila</h2>
      <ul>${odmorPravila.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </div>
  </div>
  <section class="dnevnik">
    <h2>Dnevnik treningov</h2>
    <p class="ime">Ime in priimek: ______________________________________</p>
    <p class="opomba">Napor (RPE): 1 = zelo lahko · 5 = naporno · 10 = največji napor. Dnevnik prinesi na prvi trening 11. 1.</p>
    <table>
      <thead><tr><th style="width:16%">Datum</th><th style="width:18%">Trening (A/B/C)</th><th style="width:16%">Trajanje (min)</th><th style="width:16%">Napor 1–10</th><th>Opombe (bolečine, počutje)</th></tr></thead>
      <tbody>${vrsticeDnevnika}</tbody>
    </table>
  </section>
  <footer>NK Ljubljana U-15 · Soccer Coach Academy</footer>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
const out = new URL("../dokumenti/program-odmor-u15.pdf", import.meta.url).pathname;
await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log("Zapisano:", out);
