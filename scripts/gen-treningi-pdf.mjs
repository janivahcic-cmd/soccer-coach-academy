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
import { esc, minut, seznamHtml, vajaHtml, rubrikaOgrevanjaHtml, OSNOVNI_CSS } from "./pdf-skupno.mjs";
import { prioritete, oznakaPrioritete } from "../lib/prioritete.ts";
import { kontekstKratko, glavniProblem, evalvacijaPolja, evalvacijaIzidi } from "../lib/protokol83.ts";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const DEST = new URL("../dokumenti/treningi/", import.meta.url).pathname;
const NAJVEC_STRANI = 3;
const argv = process.argv.slice(2);
const predogled = argv.includes("--html"); // shrani tudi HTML (za pregled)
const izbrani = argv.filter((a) => !a.startsWith("--"));
const seznam = izbrani.length ? treningi.filter((t) => izbrani.includes(t.id)) : treningi;

function treningHtml(t) {
  const prio = prioritete.find((p) => p.rang === t.prioriteta);
  const meta = [
    ["Ura", t.ura],
    ["Trajanje", `${t.trajanje} min`],
    ["Lokacija", t.lokacija],
    ["Igralci", t.igralci],
    ["Prioriteta", `${oznakaPrioritete(t.prioriteta)}${prio ? ` – ${prio.naslov}` : ""}`],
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
  const evalv = `<div class="ev"><h2>Evalvacija po treningu</h2><div class="evi">${evalvacijaIzidi(t).map((x, i) => `<div><b>Izid ${i + 1}</b> ☐ doseženo ☐ delno ☐ ne</div>`).join("")}</div><div class="evp">${["Prisotnih", "RPE ekipe (1–10)", "Poškodbe", ...evalvacijaPolja.map((x) => x.kratko)].map((x) => `<div>${esc(x)}:</div>`).join("")}</div>${t.ocenjevanje ? `<div class="evo"><b>Ocena principov (${t.ocenaDo === 5 ? "1 nezadostno · 3 delno uspešno · 5 dosledno in kakovostno" : "1 nezadostno · 2 v razvoju · 3 dobro"})</b>${t.ocenjevanje.map((x, i) => `<div>${i + 1}. ${esc(x)} <span>${(t.ocenaDo === 5 ? [1, 2, 3, 4, 5] : [1, 2, 3]).map((o) => `${o} ☐`).join(" ")}</span></div>`).join("")}</div>` : ""}</div>`;
  const kontrola = t.kontrolaKakovosti
    .map((k) => `<div class="kki"><div><b>${esc(k.kriterij)}</b> – ${esc(k.cilj)}</div><div class="ocena">1 2 3 4 5</div></div>`)
    .join("");

  return `<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><title>Trening ${esc(t.id)}</title><style>
${OSNOVNI_CSS}</style></head><body>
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
${t.ogrevanje ? rubrikaOgrevanjaHtml(t.ogrevanje) + vajaHtml(t.vaje[0], t) + `<h2 class="vaje-h">Vaje</h2>` + t.vaje.slice(1).map((v) => vajaHtml(v, t)).join("") : t.vaje.map((v) => vajaHtml(v, t)).join("")}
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
