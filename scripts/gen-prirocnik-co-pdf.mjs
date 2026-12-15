// Priročnik »Central Overload & Third Man Development U-15« (Elite Tactical Development Program):
// model igre, 8 principov, 15 vaj (vsaka na svoji strani z diagramom), 4-tedenski program, kombinacije, korekcije,
// individualni razvoj, merjenje, opozorilo in standard + treningi 3 (celovit primer), 4, 6 in 7 iz dokumenti/treningi/.
// Treningi 1, 2, 5, 8 so v priročniku Third Man & Triangle Play (npm run gen:prirocnik-pdf).
// Zagon: npm run gen:treningi-pdf -- predloga-central-overload program-co-4 program-co-6 program-co-7 && npm run gen:prirocnik-co-pdf
// Izhod: dokumenti/prirocnik-central-overload.pdf. Brez imen igralcev.
import { createRequire } from "node:module";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { esc, diagramSvg, legenda, vajaHtml, OSNOVNI_CSS } from "./pdf-skupno.mjs";
import { terminTreninga } from "../lib/program-urnik.ts";
import {
  CO, MODEL, dKoridorji, dStrukture, PRINCIPI_CO, dTretji, POPRAVKI_31, SKLOPI_VAJ, vajeCO, PROGRAM_8, PROGRAM_8_OPOMBA,
  KOMBINACIJE, KOMBINACIJE_OPOMBA, KOREKCIJE, INDIVIDUALNO, KAZALNIKI_CO, KAZALNIKI_OPOMBA, KONTROLNI_LIST, OPOZORILO, STANDARD,
} from "../lib/central-overload.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const KOREN = new URL("../", import.meta.url).pathname;
const IZHOD = join(KOREN, "dokumenti/prirocnik-central-overload.pdf");
const PRILOGE = ["predloga-central-overload", "program-co-4", "program-co-6", "program-co-7"].map((id) => join(KOREN, `dokumenti/treningi/${id}.pdf`));
for (const f of PRILOGE) if (!existsSync(f)) throw new Error(`Manjka ${f} – najprej npm run gen:treningi-pdf -- <id>`);
const strani = (f) => Number(execFileSync("pdfinfo", [f]).toString().match(/Pages:\s+(\d+)/)[1]);

const slika = (d, id) => `<figure><figcaption>${esc(d.naslov)}</figcaption>${diagramSvg(d, id)}${legenda(d)}</figure>`;
const tabela = (vrstice, glava) =>
  `<table class="t">${glava ? `<tr>${glava.map((g) => `<th>${esc(g)}</th>`).join("")}</tr>` : ""}${vrstice.map((r) => `<tr>${r.map((c, i) => (i === 0 && !glava ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join("")}</tr>`).join("")}</table>`;

const html = `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><title>Central Overload &amp; Third Man Development U-15</title><style>
${OSNOVNI_CSS}
body { font-size: 8.6pt; line-height: 1.32; }
.nova { break-before: page; }
.nad { font-size: 7.4pt; letter-spacing: .16em; text-transform: uppercase; font-weight: 600; }
h1 { font-size: 22pt; margin-top: 1mm; }
.pod { font-size: 9pt; margin-top: .6mm; }
.viz { margin: 4mm 0 3mm; border: 2pt solid #000; padding: 3mm; text-align: center; }
.viz b { display: block; font-size: 13pt; letter-spacing: .02em; }
.viz span { font-size: 8pt; letter-spacing: .14em; text-transform: uppercase; }
h2 { font-size: 9pt; margin-top: 4.5mm; }
h2.p { margin-top: 0; }
.t { margin: 1mm 0 2mm; }
.t th, .t td { border: .5pt solid #000; padding: .9mm 1.6mm; text-align: left; vertical-align: top; }
.t th { background: #e9e9e9; font-weight: 650; }
.dva { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; align-items: start; }
.tri { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; }
.kart { border: .6pt solid #000; padding: 1.6mm 2.2mm; break-inside: avoid; }
.kart b.n { display: block; font-size: 9.4pt; }
.kart small { display: block; font-size: 6.6pt; letter-spacing: .1em; text-transform: uppercase; }
.kart ul { margin-top: .6mm; }
.princ { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2mm; }
.opo { border-left: 2.4pt solid #000; padding: 1mm 0 1mm 3mm; margin: 2mm 0; font-weight: 600; }
.koridor { display: grid; grid-template-columns: 1fr 1.04fr 1fr; gap: 1.5mm; margin: 2mm 0; text-align: center; }
.koridor div { border: .8pt solid #000; padding: 1.5mm; }
.koridor div.s { background: #e3e3e3; border-width: 1.6pt; }
.koridor b { display: block; font-size: 13pt; }
figure svg { max-height: 95mm; }
.vaja-str .telo > figure { width: 96mm; }
.vaja-str .telo > .besedilo { margin-right: 100mm; }
.vaja-str figure svg { max-height: 120mm; }
.sklop { font-size: 7pt; letter-spacing: .16em; text-transform: uppercase; font-weight: 700; margin-bottom: 1mm; }
.ocn td { height: 5.4mm; padding-top: .5mm; padding-bottom: .5mm; }
.prio { display: flex; gap: 2mm; align-items: center; font-size: 12pt; font-weight: 750; margin: 2mm 0; }
.std { columns: 2; column-gap: 6mm; padding-left: 5mm; }
.std li { break-inside: avoid; margin: .6mm 0; }
.mala { font-size: 7.6pt; }
</style></head><body>
<div class="nad">NK Ljubljana U-15 · Soccer Coach Academy</div>
<h1>Central Overload &amp; Third Man Development U-15</h1>
<div class="pod">${esc(CO.naslov)} · ${esc(CO.podnaslov)}</div>
<div class="viz"><b>${esc(CO.vizija)}</b><span>${esc(CO.vizijaEn)}</span></div>
<p>${esc(CO.namen)}</p>
${tabela(CO.osnova)}

<h2>I. Taktični model igre – Central Overload</h2>
<div class="dva"><div>
<p><b>Številčna premoč v osrednjem delu igrišča, da:</b></p><ul>${MODEL.cilji.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
<p class="opo">${esc(MODEL.opomba)}</p>
<div class="koridor">${MODEL.koridorji.map(([n, p, o]) => `<div class="${n === "Sredina" ? "s" : ""}">${esc(n.toUpperCase())}<b>${esc(p)}</b>${esc(o)}</div>`).join("")}</div>
<p>${esc(MODEL.sredina)}</p>
</div>${slika(dKoridorji, "pk")}</div>
<h2>Naloge po pozicijah v 1-4-3-3</h2>
${tabela(MODEL.pozicije)}

<div class="nova"></div>
<h2 class="p">Tri možne strukture v napadu</h2>
<div class="tri">${dStrukture.map((d, i) => `<div><p><b>${esc(MODEL.strukture[i][0])}</b> – ${esc(MODEL.strukture[i][1])}</p>${slika(d, `ps${i}`)}</div>`).join("")}</div>
<p class="mala">${esc(MODEL.strukturaOpomba)}</p>
<h2>II. Osem ključnih taktičnih principov</h2>
<div class="dva"><div class="princ">${PRINCIPI_CO.map((p, i) => `<div class="kart"><small>${i + 1} · ${esc(p.en)}</small><b class="n">${esc(p.naslov)}</b><ul>${p.tocke.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>${p.vprasanje ? `<p class="mala"><i>${esc(p.vprasanje)}</i></p>` : ""}</div>`).join("")}</div>
<div>${slika(dTretji, "pt")}</div></div>

<div class="nova"></div>
<h2 class="p">III. Zbirka 15 taktičnih vaj – pregled</h2>
${tabela(SKLOPI_VAJ.flatMap((s) => vajeCO.filter((v) => s.vaje.includes(v.st)).map((v) => [s.kljuc, `${v.st}. ${v.naslov}`, v.prostor, v.igralci])), ["Sklop", "Vaja", "Prostor", "Igralci (31)"])}
<h2>Prilagoditve organizacije za 31 igralcev na 65 × 30 m</h2>
${tabela(POPRAVKI_31)}

${SKLOPI_VAJ.flatMap((s) => vajeCO.filter((v) => s.vaje.includes(v.st)).map((v) => `<div class="nova vaja-str"><div class="sklop">${esc(s.naslov)}</div>${vajaHtml(v, { id: "co" })}</div>`)).join("")}

<div class="nova"></div>
<h2 class="p">IV. Štiritedenski program – 8 glavnih treningov</h2>
<p>${esc(PROGRAM_8_OPOMBA)}</p>
${tabela(
  PROGRAM_8.flatMap((t) => t.treningi.map((tr) => [t.teden, `${tr.n}. ${tr.naslov}`, tr.vsebine.join(" · "), tr.vaje.join(", "), tr.id ? (terminTreninga(tr.id) ?? "").replace(/^(\S{3})\S* (\S+) · (MD-\d) · (\d+) min$/, "$1 $2 · $3 · $4′") : "še ni pripravljen"])),
  ["Teden", "Trening", "Vsebine", "Vaje", "Termin"],
)}
<p class="mala">Na koncu priročnika so priloženi celotni načrti treningov 3 (V. celovit primer: Central Overload + Third Man + Finishing), 4, 6 in 7. Treningi 1, 2, 5 in 8 so v priročniku Third Man &amp; Triangle Play.</p>
<h2>VI. 10 kombinacij za igro v napadu</h2>
${tabela(KOMBINACIJE.map(([en, sl, kdo], i) => [`${i + 1}. ${en}`, sl, kdo]), ["Kombinacija", "Opis", "Kdo"])}
<p class="opo">${esc(KOMBINACIJE_OPOMBA)}</p>
<h2>VII. Trenerske korekcije</h2>
<div class="dva">${tabela(KOREKCIJE.slice(0, 5), ["Situacija", "Korekcija"])}${tabela(KOREKCIJE.slice(5), ["Situacija", "Korekcija"])}</div>

<div class="nova"></div>
<h2 class="p">VIII. Individualni razvoj po pozicijah</h2>
<div class="tri">${INDIVIDUALNO.map(([p, t]) => `<div class="kart"><b class="n">${esc(p)}</b><ul>${t.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>
<h2>IX. Merjenje napredka – ocena po glavni igralni vaji (1–5)</h2>
<p class="mala">${esc(KAZALNIKI_OPOMBA)}</p>
<table class="t ocn"><tr><th style="width:34%">Kazalnik</th>${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<th>Tr. ${n}</th>`).join("")}<th>Tekma</th></tr>
${KAZALNIKI_CO.map((k) => `<tr><td>${esc(k)}</td>${"<td></td>".repeat(9)}</tr>`).join("")}</table>
<h2>Tedenski kontrolni list – opazovanje igralcev</h2>
<table class="t ocn"><tr><th style="width:50%">Merilo (☐ opaženo)</th>${[1, 2, 3, 4].map((n) => `<th>${n}. teden</th>`).join("")}</tr>
${KONTROLNI_LIST.map((k) => `<tr><td>${esc(k)}</td>${"<td></td>".repeat(4)}</tr>`).join("")}</table>

<h2>X. Najpomembnejše strokovno opozorilo – ${esc(OPOZORILO.naslov)}</h2>
<ul>${OPOZORILO.razlogi.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
<div class="prio">${OPOZORILO.prioriteta.map(esc).join(" → ")}</div>
<p class="mala">Ne pa avtomatično: dva dotika za vsako ceno.</p>
<p class="opo">${esc(OPOZORILO.sredina)}</p>
<div style="break-inside: avoid"><h2>XI. Končni razvojni standard NK Ljubljana U-15</h2>
<ol class="std">${STANDARD.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
<div class="viz"><span>Moja vizija igre</span><b>${esc(CO.vizijaEn.toUpperCase())}</b><span>${esc(CO.vizija)}</span></div></div>
</body></html>`;

const tmp = mkdtempSync(join(tmpdir(), "prirocnik-co-"));
try {
  const brskalnik = await chromium.launch();
  const stran = await brskalnik.newPage();
  await stran.setContent(html, { waitUntil: "networkidle" });
  const glavni = join(tmp, "glavni.pdf");
  writeFileSync(
    glavni,
    await stran.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="font-family:Inter,Arial,sans-serif;font-size:7px;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#000"><span>NK Ljubljana U-15 · Central Overload &amp; Third Man Development</span><span>Kontroliraj sredino. Izkoristi prostor. Zaključi napad.</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
    }),
  );
  if (process.argv.includes("--html")) writeFileSync(join(KOREN, "dokumenti/prirocnik-central-overload.html"), html);
  await brskalnik.close();
  execFileSync("pdfunite", [glavni, ...PRILOGE, IZHOD]);
  console.log(`Zapisano: ${IZHOD.replace(KOREN, "")} · ${strani(IZHOD)} str. (priročnik ${strani(glavni)} + treningi ${PRILOGE.map(strani).join(" + ")})`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
