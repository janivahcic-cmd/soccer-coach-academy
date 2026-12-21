// Tedenski izvedbeni priročnik poti B (T2-B): naslovnica s pregledom tedna, skupnimi poudarki,
// organizacijo 31 igralcev, kontrolnim seznamom in praznim evidenčnim listom + PDF vseh 4 treningov.
// Zagon: npm run gen:prirocnik-t2b (najprej npm run gen:treningi-pdf -- <id-ji>)
// Izhod: dokumenti/prirocnik-t2b.pdf. Brez imen igralcev.
import { createRequire } from "node:module";
import { mkdtempSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { esc, diagramSvg } from "./pdf-skupno.mjs";
import { T2B_TEDEN, T2B_OPOMBE, T2B_POUDARKI, T2B_KONTROLNI, T2B_EVIDENCA, T2B_EVIDENCA_OPOMBA, D_VZOREC } from "../lib/teden-t2b.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const DOK = new URL("../dokumenti/", import.meta.url).pathname;
const ids = T2B_TEDEN.map((r) => r[1]).filter(Boolean);
const au = T2B_TEDEN.reduce((s, r) => s + r[5], 0);

const html = `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><style>
@page { size: A4; margin: 12mm 13mm; }
body { font-family: "DejaVu Sans", Arial, sans-serif; font-size: 9.6pt; color: #111; margin: 0; }
.nasl { background: #0B6B3A; color: #fff; padding: 14px 16px; border-radius: 6px; }
.nasl h1 { margin: 0; font-size: 20pt; } .nasl p { margin: 4px 0 0; font-size: 10pt; }
h2 { font-size: 11.5pt; color: #0B6B3A; border-bottom: 1.5px solid #0B6B3A; margin: 12px 0 5px; padding-bottom: 2px; }
table { width: 100%; border-collapse: collapse; } td, th { border: 1px solid #bbb; padding: 3px 5px; vertical-align: top; text-align: left; }
th { background: #e8f3ec; font-size: 8.6pt; } .r { text-align: right; white-space: nowrap; }
ul { margin: 3px 0; padding-left: 16px; } li { margin: 1px 0; }
.dva { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; } svg { width: 100%; height: auto; }
.prazno td { height: 24px; } .mal { font-size: 8.2pt; color: #444; } .kv { font-size: 11pt; }
.lom { break-before: page; }
</style></head><body>
<div class="nasl"><h1>NK Ljubljana U-15 · 2. teden – pot B</h1><p>Izvedbeni priročnik · 18.–24. 1. 2027 · igralni model 1-4-3-3 · 31 igralcev (28 + 3 vratarji, skupine 8 / 8 / 8 / 7) · igrišče 65 × 30 m · 4 × 90 min</p></div>
<h2>Tedenski načrt</h2>
<table><tr><th>Dan</th><th>Tema</th><th>Glavni problem</th><th class="r">RPE</th><th class="r">sRPE</th></tr>
${T2B_TEDEN.map(([d, , t, p, r, a]) => `<tr><td style="white-space:nowrap"><b>${esc(d)}</b></td><td>${esc(t)}</td><td>${esc(p)}</td><td class="r">${r || "—"}</td><td class="r">${a || "—"}</td></tr>`).join("")}
<tr><td></td><td colspan="3"><b>Skupaj (brez tekme)</b></td><td class="r"><b>${au} AU</b></td></tr></table>
<div class="dva">
<div><h2>Trije skupni učni poudarki</h2><ol>${T2B_POUDARKI.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>
<h2>Organizacija 31 igralcev</h2><ul><li>Osnovne skupine 8 / 8 / 8 / 7 (v prvih treh po en vratar).</li><li>Na 65 × 30 m nikoli 4 velike postaje hkrati: največ 2 igralni polji, ostali v tehnični nalogi ali v valu.</li><li>Čakajoči igralci imajo vedno jasno nalogo z žogo.</li></ul>
<h2>Opombe</h2><ul class="mal">${T2B_OPOMBE.map((o) => `<li>${esc(o)}</li>`).join("")}</ul></div>
<div><h2>Izgradnja napada v 1-4-3-3 (v merilu)</h2>${diagramSvg(D_VZOREC, "pr-vzorec")}<p class="mal">${esc(D_VZOREC.legenda.join(" · "))}</p></div>
</div>
<div class="lom"></div>
<h2>Kontrolni seznam trenerja (pred vsako enoto)</h2>
<table>${T2B_KONTROLNI.map((k) => `<tr><td style="width:22px" class="kv">☐</td><td>${esc(k)}</td></tr>`).join("")}</table>
<h2>Evidenčni list tedna</h2>
<table class="prazno"><tr><th>Dan</th><th>Prisotnih</th><th>Trajanje (min)</th><th>RPE 1–10</th><th>sRPE (RPE × min)</th><th style="width:40%">Glavna ugotovitev / prilagoditev</th></tr>
${T2B_EVIDENCA.map(([, d]) => `<tr><td><b>${esc(d)}</b></td><td></td><td></td><td></td><td></td><td></td></tr>`).join("")}
<tr><td><b>Skupaj</b></td><td></td><td></td><td></td><td></td><td></td></tr></table>
<p class="mal">${esc(T2B_EVIDENCA_OPOMBA)}</p>
<h2>Opazovalni list sobote (primerjava s 1. tednom)</h2>
<table class="prazno"><tr><th>Merilo</th><th>Ekipa 1</th><th>Ekipa 2</th><th>Ekipa 3</th><th>Ekipa 4</th><th>1. teden</th></tr>
${["Pogled pred sprejemom", "Kot podpore po podaji", "Širina in globina", "Kontroliran izhod iz prve linije", "Odziv po izgubi (5 s)"].map((m) => `<tr><td>${m}</td><td></td><td></td><td></td><td></td><td></td></tr>`).join("")}</table>
<p class="mal">Vpisuj delež (npr. 6/10) po številkah igralcev, brez imen. Posameznikov ne razvrščaj javno. Na naslednjih straneh: 4 treningi tedna z diagrami in merili.</p>
</body></html>`;

const tmp = mkdtempSync(join(tmpdir(), "prir-"));
try {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent(html, { waitUntil: "load" });
  await p.pdf({ path: join(tmp, "naslov.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true });
  await b.close();
  const deli = ids.map((id) => join(DOK, "treningi", `${id}.pdf`));
  for (const d of deli) if (!existsSync(d)) throw new Error(`Manjka ${d} – najprej npm run gen:treningi-pdf -- ${ids.join(" ")}`);
  execFileSync("pdfunite", [join(tmp, "naslov.pdf"), ...deli, join(DOK, "prirocnik-t2b.pdf")]);
  const str = execFileSync("pdfinfo", [join(DOK, "prirocnik-t2b.pdf")]).toString().match(/Pages:\s+(\d+)/)?.[1];
  console.log(`Zapisano: dokumenti/prirocnik-t2b.pdf · ${str} strani`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
