// Kartice za igrišče: en list A4 (ležeče) na trening – časovnica, organizacija, diagrami in 3 poudarki na vajo.
// Vsi prihodnji datirani treningi + predloge v enem PDF-ju (za tisk ali telefon na igrišču).
// Zagon: npm run gen:kartice -- [--od=2026-12-07] [--do=2027-01-31] [--brez-predlog] [--izhod=ime] [id ...]
// Izhod: dokumenti/kartice/<ime>.pdf (privzeto kartice-za-igrisce). Drive sprejme največ 10 MB – zato po delih.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { treningi } from "../lib/treningi.ts";
import { esc, minut, diagramSvg } from "./pdf-skupno.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const DEST = new URL("../dokumenti/kartice/", import.meta.url).pathname;
const argv = process.argv.slice(2);
const od = argv.find((a) => a.startsWith("--od="))?.slice(5) ?? new Date().toISOString().slice(0, 10);
const doDatuma = argv.find((a) => a.startsWith("--do="))?.slice(5) ?? "9999";
const ime = argv.find((a) => a.startsWith("--izhod="))?.slice(8) ?? "kartice-za-igrisce";
const izbrani = argv.filter((a) => !a.startsWith("--"));

const datirani = treningi.filter((t) => /^\d{4}-\d{2}-\d{2}$/.test(t.id) && t.id >= od && t.id <= doDatuma).sort((a, b) => a.id.localeCompare(b.id));
const predloge = argv.includes("--brez-predlog") ? [] : treningi.filter((t) => t.id.startsWith("predloga-"));
const seznam = izbrani.length ? treningi.filter((t) => izbrani.includes(t.id)) : [...datirani, ...predloge];

const kratko = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/[\s,;:–-]+\S*$/, "") + " …" : s);

function vajaKartica(v, t) {
  const d = minut(v.zacetek, v.konec);
  const napaka = v.napake?.[0];
  return `<article class="v${v.diagram ? "" : " brez"}">
<h3><span class="st">${v.st}</span>${esc(v.naslov)}<span class="cas">${esc(v.zacetek)}–${esc(v.konec)}${d ? ` · ${d}′` : ""}</span></h3>
${v.diagram ? `<figure>${diagramSvg(v.diagram, `${t.id}-${v.st}`)}</figure>` : ""}
<p class="org"><b>Prostor:</b> ${esc(kratko(v.prostor, 110))} <b>Igralci:</b> ${esc(kratko(v.igralci, 120))}</p>
${v.intervali ? `<p class="org"><b>Čas:</b> ${esc(kratko(v.intervali, 130))}</p>` : ""}
<ul>${v.poudarki.slice(0, 3).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
${napaka ? `<p class="np">✗ ${esc(kratko(napaka.napaka, 80))} → <b>${esc(kratko(napaka.popravek, 90))}</b></p>` : ""}
</article>`;
}

function listHtml(t) {
  const glavni = t.vaje.filter((v) => v.diagram || (minut(v.zacetek, v.konec) ?? 0) > 6);
  const kratke = t.vaje.filter((v) => !glavni.includes(v));
  return `<section class="list">
<header><div><div class="klub">NK Ljubljana U-15 · kartica za igrišče</div><h1>${esc(t.datum.replace(/\s*\(.*\)$/, ""))}</h1></div>
<div class="meta">${esc(t.ura)} · ${t.trajanje} min · ${esc(kratko(t.lokacija, 60))}<br>${esc(kratko(t.igralci, 70))}</div></header>
<p class="tema"><b>Tema:</b> ${esc(t.tema)}</p>
<ol class="cv">${t.vaje.map((v) => `<li><b>${esc(v.zacetek)}–${esc(v.konec)}</b> ${v.st}. ${esc(kratko(v.naslov, 60))}</li>`).join("")}</ol>
<div class="mreza">${glavni.map((v) => vajaKartica(v, t)).join("")}</div>
${kratke.length ? `<p class="kr">${kratke.map((v) => `<b>${v.st}. ${esc(v.naslov)}</b> (${esc(v.zacetek)}–${esc(v.konec)}): ${esc(kratko(v.potek.join(" "), 140))}`).join(" · ")}</p>` : ""}
</section>`;
}

const CSS = `@page { size: A4 landscape; margin: 7mm 8mm; }
* { box-sizing: border-box; }
body { margin: 0; font-family: Inter, Arial, sans-serif; color: #000; font-size: 8.4pt; line-height: 1.25; }
.list { width: 281mm; height: 196mm; overflow: hidden; break-after: page; }
.list:last-child { break-after: auto; }
.in { transform-origin: top left; }
header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 1.5pt solid #000; padding-bottom: 1mm; }
.klub { font-size: 7pt; text-transform: uppercase; letter-spacing: .06em; }
h1 { margin: 0; font-size: 13pt; }
.meta { text-align: right; font-size: 8pt; }
.tema { margin: 1mm 0; }
.cv { display: flex; flex-wrap: wrap; gap: 0 4mm; margin: 0 0 1.5mm; padding: 1mm 2mm; list-style: none; background: #eee; font-size: 7.8pt; }
.mreza { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2mm; }
.v { border: .8pt solid #000; padding: 1.5mm; break-inside: avoid; }
.v h3 { margin: 0 0 1mm; font-size: 9pt; display: flex; gap: 1.5mm; align-items: baseline; }
.st { background: #000; color: #fff; border-radius: 2px; padding: 0 1.4mm; }
.cas { margin-left: auto; white-space: nowrap; font-weight: 400; font-size: 7.6pt; }
figure { margin: 0 0 1mm; }
figure svg { width: 100%; height: auto; max-height: 44mm; display: block; }
.org { margin: .5mm 0; font-size: 7.6pt; }
ul { margin: .8mm 0; padding-left: 4mm; }
li { margin: 0; }
.np { margin: .8mm 0 0; font-size: 7.6pt; }
.kr { margin: 1.5mm 0 0; font-size: 7.6pt; border-top: .6pt solid #000; padding-top: 1mm; }`;

mkdirSync(DEST, { recursive: true });
const html = `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><title>Kartice za igrišče</title><style>${CSS}</style></head><body>${seznam.map((t) => `<section class="list"><div class="in">${listHtml(t).replace(/^<section class="list">|<\/section>$/g, "")}</div></section>`).join("")}</body></html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1100, height: 800 } });
  await page.setContent(html, { waitUntil: "load" });
  await page.emulateMedia({ media: "print" });
  // Vsak list pomanjšaj, dokler vsebina ne gre na eno stran.
  const merila = await page.evaluate(() =>
    [...document.querySelectorAll(".list")].map((l) => {
      const notranji = l.querySelector(".in");
      const H = l.clientHeight;
      const W = l.clientWidth;
      let s = 1;
      notranji.style.width = `${W}px`;
      for (let i = 0; i < 20 && notranji.scrollHeight * s > H; i++) {
        s -= 0.03;
        notranji.style.width = `${W / s}px`;
        notranji.style.transform = `scale(${s})`;
      }
      return Math.round(s * 100) / 100;
    }),
  );
  const buf = await page.pdf({ format: "A4", landscape: true, printBackground: true, preferCSSPageSize: true });
  writeFileSync(`${DEST}${ime}.pdf`, buf);
  const strani = (buf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
  const majhna = seznam.filter((_, i) => merila[i] < 0.8).map((t, i) => `${t.id} (${merila[seznam.indexOf(t)]})`);
  console.log(`Zapisano: dokumenti/kartice/${ime}.pdf · ${seznam.length} treningov · ${strani} str.${majhna.length ? ` · močno pomanjšano: ${majhna.join(", ")}` : ""}`);
} finally {
  await browser.close();
}
