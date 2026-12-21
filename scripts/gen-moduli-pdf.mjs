// PDF razvojnega modula (A4, črno-belo, predloga kot pri treningih): uvod, principi, položaji, časovnica,
// vaje z diagrami, napake, opazovalni list in kontrolni seznam.
// Zagon: npm run gen:moduli-pdf [-- id ...]   (brez id: vsi moduli)
// Izhod: dokumenti/moduli/<id>.pdf. Brez imen igralcev.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { moduli } from "../lib/moduli.ts";
import { DELI_TRENINGA } from "../lib/treningi.ts";
import { principiPoKodi } from "../lib/game-model.ts";
import { esc, minut, seznamHtml, vajaHtml, OSNOVNI_CSS } from "./pdf-skupno.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const DEST = new URL("../dokumenti/moduli/", import.meta.url).pathname;
const argv = process.argv.slice(2);
const predogled = argv.includes("--html");
const izbrani = argv.filter((a) => !a.startsWith("--"));
const seznam = izbrani.length ? moduli.filter((m) => izbrani.includes(m.id)) : moduli;

const principi = Object.fromEntries(Object.entries(principiPoKodi).map(([k, p]) => [k, p.naslov]));

const CSS = `${OSNOVNI_CSS}
.meta { grid-template-columns: 2.2fr .7fr 1fr 1.6fr; }
.bistvo { margin-top: 2mm; font-size: 8.4pt; background: #ececec; padding: 1.6mm 2.4mm; }
.faze { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 2.4mm; border: .6pt solid #000; }
.faze div { padding: 1.2mm 2mm; font-size: 7.6pt; }
.faze div + div { border-left: .4pt solid #000; }
.faze span { display: block; font-size: 6.6pt; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; margin-bottom: .4mm; }
.blok { margin-top: 3mm; break-inside: avoid; }
.kart { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2mm; }
.kart > div { border: .6pt solid #000; padding: 1.2mm 2mm; break-inside: avoid; }
.kart .k { display: inline-block; background: #000; color: #fff; font-weight: 700; font-size: 6.6pt; letter-spacing: .06em; padding: .2mm 1.2mm; }
.kart b { display: block; margin: .6mm 0 .3mm; }
.tab td, .tab th { border-bottom: .4pt solid #bbb; padding: .8mm 1.6mm .8mm 0; vertical-align: top; text-align: left; }
.tab th { font-size: 6.6pt; text-transform: uppercase; letter-spacing: .06em; border-bottom: .6pt solid #000; }
.tab td:first-child { font-weight: 650; white-space: nowrap; }
.cikel { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2mm; }
.ck { border: .6pt solid #000; padding: 1.4mm 2mm; break-inside: avoid; font-size: 7.4pt; }
.ck .k { display: inline-block; background: #000; color: #fff; font-weight: 700; font-size: 6.6pt; padding: .2mm 1.2mm; }
.ck b { display: block; margin: .6mm 0; }
.ck p { margin-top: .8mm; }
.ol td, .ol th { border: .5pt solid #000; padding: .8mm 1mm; font-size: 7pt; text-align: center; }
.ol td:first-child, .ol th:first-child { text-align: left; font-weight: 650; width: 30mm; }
.ol td { height: 7mm; }
.ks ul { list-style: none; padding: 0; columns: 2; column-gap: 6mm; }
.ks li { padding-left: 4mm; text-indent: -4mm; break-inside: avoid; }
.ks li::before { content: "☐ "; }
.dvo2 { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
.nov { break-before: page; }
`;

function modulHtml(m, st) {
  const trajanje = parseInt(String(m.vaje.at(-1)?.konec ?? "0"), 10) || m.vaje.reduce((a, v) => a + (minut(v.zacetek, v.konec) || 0), 0);
  const ig = m.organizacija.join(" ").match(/(\d+)\s*\+\s*(\d+)\s*vratar/);
  const igralci = ig ? `${ig[1]} + ${ig[2]} vratarji` : "po organizaciji";
  const meta = [
    ["Za koga", m.za],
    ["Trajanje", `${trajanje} min`],
    ["Igralci", igralci],
    ["Principi modela igre", m.principiGM.join(" · ")],
  ];
  const casovnica = m.vaje
    .map((v, i) => {
      const d = minut(v.zacetek, v.konec);
      const glava = v.del && v.del !== m.vaje[i - 1]?.del ? `<tr class="delv"><td colspan="3">${esc(DELI_TRENINGA[v.del])}</td></tr>` : "";
      return `${glava}<tr><td class="num">${esc(v.zacetek)}–${esc(v.konec)}</td><td>${v.st}. ${esc(v.naslov)}</td><td class="num r">${d ? d + "′" : ""}</td></tr>`;
    })
    .join("") + `<tr class="skupaj"><td></td><td>Skupaj</td><td class="num r">${trajanje}′</td></tr>`;
  const kriteriji = m.opazovanje;
  return `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><title>Modul ${esc(m.naslov)}</title><style>${CSS}</style></head><body>
<div class="glava"><div><div class="klub">NK Ljubljana · U-15 · Razvojni modul ${st}</div><h1>${esc(m.naslov)}</h1></div>
<div class="sklop"><b>Modul ${st}</b><br>ni vezan na datum</div></div>
<dl class="meta">${meta.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
<p class="ciljt"><b>Cilj modula:</b> ${esc(m.cilj)}</p>
<p class="bistvo">${esc(m.bistvo)}</p>
<div class="faze">${m.faze.map((f) => `<div><span>${esc(f.kdaj)}</span>${esc(f.kaj)}</div>`).join("")}</div>
<div class="blok"><h2>${esc(m.principiNaslov)}</h2><div class="kart">${m.principi.map((p) => `<div><span class="k">${esc(p.kljuc)}</span><b>${esc(p.naslov)}</b>${seznamHtml(p.tocke)}</div>`).join("")}</div></div>
<div class="dvo">
<div><h2>Časovnica (${trajanje}-minutni trening)</h2><table class="cas-t">${casovnica}</table>
<h2 style="margin-top:3mm">Organizacija</h2>${seznamHtml(m.organizacija)}</div>
<div><h2>Naloge po položajih</h2><table class="tab">${m.pozicije.map((p) => `<tr><td>${esc(p.poz)}</td><td>${esc(p.naloga)}</td></tr>`).join("")}</table></div>
</div>
${m.cikel?.length ? `<div class="blok" style="break-inside:auto"><h2>Šest treningov kot en učni sistem</h2><div class="cikel">${m.cikel.map((t) => `<div class="ck"><span class="k">TRENING ${t.st}${t.datum ? ` · ${Number(t.datum.slice(8, 10))}. ${Number(t.datum.slice(5, 7))}.` : ""}</span><b>${esc(t.naslov)}</b><p><i>Problem:</i> ${esc(t.problem)}</p><table class="tab">${t.casovnica.map(([a, b, c]) => `<tr><td>${esc(a)}′</td><td>${esc(b)}<br><span style="font-size:6.6pt">✓ ${esc(c)}</span></td></tr>`).join("")}</table><p><i>Cilj:</i> ${esc(t.cilj)}</p><p><i>Preverba:</i> ${esc(t.preverba)}</p><p><i>Prenos v tekmo:</i> ${t.prenos.map((x) => `☐ ${esc(x)}`).join(" ")}</p><p><i>18–22 igralcev:</i> ${esc(t.manjsa)}</p></div>`).join("")}</div></div>` : ""}
${m.ocena?.length ? `<div class="blok"><h2>Ocena igralca po treningu (1–5, uteženo; samo številka dresa)</h2><table class="ol"><tr><th>Št.</th>${m.ocena.map((k) => `<th>${esc(k.kazalnik)}<br><span class="tag">${k.utez} %</span></th>`).join("")}<th>Skupaj /100</th></tr>${Array.from({ length: 8 }, () => `<tr><td></td>${m.ocena.map(() => "<td></td>").join("")}<td></td></tr>`).join("")}</table><p style="font-size:6.8pt;margin-top:1mm">Skupaj = vsota (utež × ocena / 5). ${m.ocena.map((k) => `${esc(k.kazalnik)}: 1 = ${esc(k.ena)}, 5 = ${esc(k.pet)}.`).join(" ")}</p></div>` : ""}
${m.tekma?.length ? `<div class="blok"><h2>Štetje na tekmi – raven ekipe (brez imen in številk)</h2><table class="ol"><tr><th>Kazalnik</th><th>Cilj</th><th>Trening</th><th>Tekma 1</th><th>Tekma 2</th><th>Tekma 3</th></tr>${m.tekma.map((k) => `<tr><td>${esc(k.kazalnik)}</td><td>${esc(k.cilj)}</td><td>T${k.trening}</td><td></td><td></td><td></td></tr>`).join("")}</table></div>` : ""}
${m.vaje.map((v) => vajaHtml(v, { id: m.id })).join("")}
<div class="blok nov"><h2>Najpogostejše napake</h2><table class="tab"><tr><th>Kriterij</th><th>Napaka</th><th>Popravek</th></tr>${m.napake.map((n) => `<tr><td>${esc(n.kriterij)}</td><td>${esc(n.napaka)}</td><td>${esc(n.popravek)}</td></tr>`).join("")}</table></div>
<div class="blok"><h2>Opazovalni list</h2><p style="margin-bottom:1mm">${esc(m.opazovanjeNavodilo)}</p>
<table class="ol"><tr><th>Položaj</th>${kriteriji.map((k) => `<th>${esc(k.kriterij)}<br><span class="tag">${esc(k.koda)}</span></th>`).join("")}</tr>${m.opazovanjeVrstice.map((r) => `<tr><td>${esc(r)}</td>${kriteriji.map(() => "<td></td>").join("")}</tr>`).join("")}</table>
<ul style="margin-top:1mm;font-size:7pt">${kriteriji.map((k) => `<li><b>${esc(k.kriterij)}</b> (${esc(k.koda)} ${esc(principi[k.koda] ?? "")}): ${esc(k.vprasanje)}</li>`).join("")}</ul></div>
${m.kontrolniSeznam?.length ? `<div class="blok ks"><h2>Kontrolni seznam med treningom</h2>${seznamHtml(m.kontrolniSeznam)}</div>` : ""}
<div class="blok dvo2">
<div><h2>Kazalniki na tekmi</h2>${seznamHtml(m.kazalniki)}</div>
<div><h2>Področja razvoja</h2><table class="tab">${m.podrocja.map((p) => `<tr><td>${esc(p.naslov)}</td><td>${esc(p.opis)}</td></tr>`).join("")}</table></div>
</div>
<div class="blok dvo2"><div><h2>Opombe</h2>${seznamHtml(m.opombe)}</div>
<div>${m.povezaniTreningi?.length ? `<h2>Povezani treningi v sistemu</h2>${seznamHtml(m.povezaniTreningi.map((t) => `${t.id}: ${t.opis}`))}` : ""}</div></div>
<div class="blok"><h2>Zapis trenerja po treningu</h2><div class="zapis"><div>Kaj je delovalo:</div><div>Kaj ponoviti:</div><div>Prioriteta naslednjega treninga:</div></div></div>
</body></html>`;
}

/** Številka vaje, katere naslov je med zadnjimi vrsticami strani (premalo vsebine pod njim), sicer null. */
function osiroteliNaslov(buf, strani) {
  let dir;
  try {
    dir = mkdtempSync(join(tmpdir(), "modul-"));
    const pot = join(dir, "m.pdf");
    writeFileSync(pot, buf);
    for (let p = 1; p < strani; p++) {
      const vrstice = execFileSync("pdftotext", ["-f", String(p), "-l", String(p), "-layout", pot, "-"], { encoding: "utf8" })
        .split("\n").map((v) => v.trim()).filter(Boolean);
      for (const v of vrstice.slice(-14, -1)) {
        const m = v.match(/^(\d+)\s+.*\d+′–\d+′/);
        if (m) return m[1];
      }
    }
    return null;
  } catch {
    return null;
  } finally {
    if (dir) rmSync(dir, { recursive: true, force: true });
  }
}
const steviloStrani = (buf) => (buf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;

mkdirSync(DEST, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
try {
  for (const m of seznam) {
    const st = moduli.indexOf(m) + 1;
    const html = modulHtml(m, st);
    if (predogled) writeFileSync(`${DEST}${m.id}.html`, html);
    await page.setContent(html, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const narediPdf = () => page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="font-family:Inter,Arial,sans-serif;font-size:7px;width:100%;padding:0 12mm;display:flex;justify-content:space-between;color:#000"><span>NK Ljubljana U-15 · razvojni modul ${st}</span><span>${esc(m.naslov)}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
    });
    let buf = await narediPdf();
    const prelomi = new Set();
    for (let i = 0; i < 8; i++) {
      const sirota = osiroteliNaslov(buf, steviloStrani(buf));
      if (!sirota || prelomi.has(sirota)) break;
      await page.evaluate((st) => { document.querySelector(`section.vaja[data-st="${st}"]`).style.breakBefore = "page"; }, sirota);
      prelomi.add(sirota);
      buf = await narediPdf();
    }
    writeFileSync(`${DEST}${m.id}.pdf`, buf);
    const strani = steviloStrani(buf);
    console.log(`Zapisano: dokumenti/moduli/${m.id}.pdf · ${strani} str.`);
  }
} finally {
  await browser.close();
}
