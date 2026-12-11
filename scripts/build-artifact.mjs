// Združi statični izvoz (out/) v nekaj samostojnih strani za objavo kot artifakt.
// Zagon: npm run build:artifact  →  artifact/index.html, nacrt.html, metodika.html, december.html, zima.html, pomlad.html
// Vsaka podstran postane <section>, navigacija poteka prek #oznak (npr. #priprave);
// strani so razdeljene po segmentih in obdobjih periodizacije, povezave med datotekami imajo obliko »pomlad.html#oznaka«.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;
const DEST = new URL("../artifact/", import.meta.url).pathname;

function vseHtml(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f.startsWith("_") ? [] : vseHtml(p);
    return f.endsWith(".html") && !f.startsWith("_") && f !== "404.html" ? [p] : [];
  });
}

// Pot → oznaka (le črke, števke, vezaji – zahteva artifakta).
function oznaka(pot) {
  if (pot === "/" || pot === "") return "domov";
  if (pot.startsWith("/treningi/")) return "trening-" + pot.slice("/treningi/".length);
  if (pot === "/priprave/odmor") return "odmor";
  return pot.replace(/^\//, "").replace(/\//g, "-");
}

function potIzDatoteke(f) {
  let r = "/" + relative(OUT, f).replace(/\\/g, "/").replace(/\.html$/, "");
  if (r === "/index") r = "/";
  return r.replace(/\/index$/, "");
}

function prepisiPovezave(html) {
  return html.replace(/href="(\/[^"#]*)?(#[^"]*)?"/g, (m, pot, sidro) => {
    if (sidro && (!pot || pot === "/game-model" || pot === "/moduli" || pot === "/central-overload" || pot === "/prioritete" || pot === "/sistem" || pot === "/priprave" || pot === "/treningi/arhiv" || pot === "/treningi/periodizacija" || pot === "/treningi" || pot === "/razvoj" || pot === "/obremenitev" || pot === "/metodika" || pot === "/gradivo" || sidro === "#kopija")) return `href="${sidro}"`;
    if (pot === undefined) return m;
    return `href="#${oznaka(pot)}"`;
  });
}

const datoteke = vseHtml(OUT);
let css = "";
let navbar = "";
const sekcije = [];

for (const f of datoteke) {
  const pot = potIzDatoteke(f);
  const id = oznaka(pot);
  const html = readFileSync(f, "utf8");

  if (!css) {
    for (const m of html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)) {
      css += readFileSync(join(OUT, m[1]), "utf8") + "\n";
    }
  }
  if (!navbar) navbar = html.match(/<nav[\s\S]*?<\/nav>/)?.[0] ?? "";

  // Vsebina strani brez glavne navigacije; edinstvena id-ja markerjev v diagramih.
  let main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  main = main
    // Vanilla skripte (v Next.js jih zažene ZaganjalnikSkripte) tu postanejo navadne.
    .replace(/<script type="text\/plain" data-artifact-skripta="">/g, "<script>")
    .replace(/id="(d\d+-[pt])"/g, `id="${id}-$1"`)
    .replace(/url\(#(d\d+-[pt])\)/g, `url(#${id}-$1)`);
  const naslov = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? id;
  sekcije.push({ id, naslov, main: prepisiPovezave(main) });
}

navbar = prepisiPovezave(navbar);
sekcije.sort((a, b) => (a.id === "domov" ? -1 : b.id === "domov" ? 1 : a.id.localeCompare(b.id)));

/** Datoteka za stran: segmenti in obdobja periodizacije. */
function datoteka(id) {
  if (["trening-periodizacija", "prioritete", "priprave", "odmor", "priprave-individualizacija"].includes(id)) return "nacrt";
  if (["game-model", "moduli", "metodika", "trening-arhiv", "nov-trening"].includes(id)) return "metodika";
  if (/^trening-(2026-|predloga-|program-)/.test(id)) return "december";
  if (/^trening-2027-/.test(id)) return id < "trening-2027-03-14" ? "zima" : "pomlad";
  return "index";
}
const DATOTEKE = ["index", "nacrt", "metodika", "december", "zima", "pomlad"];
const PRIVZETA = { index: "domov", nacrt: "trening-periodizacija", metodika: "metodika" };

// Kje živi vsaka oznaka (id strani ali elementa).
const kjeJe = new Map();
for (const s of sekcije) kjeJe.set(s.id, datoteka(s.id));
for (const s of sekcije) for (const m of s.main.matchAll(/\sid="([^"]+)"/g)) if (!kjeJe.has(m[1])) kjeJe.set(m[1], datoteka(s.id));

function povezaveMedDatotekami(html, dat, lokalne) {
  return html.replace(/href="#([^"]+)"/g, (m, id) => {
    if (lokalne.has(id)) return m;
    const d = kjeJe.get(id);
    return d && d !== dat ? `href="${d}.html#${id}"` : m;
  });
}

const skripta = (privzeta) => `<script>
{
  const strani = [...document.querySelectorAll(".pg")];
  const sidroMenija = (a) => (a.getAttribute("href") || "").replace(/^[a-z]+\\.html/, "");
  function pokazi() {
    const h = decodeURIComponent(location.hash.slice(1));
    let cilj = h ? document.getElementById(h) : null;
    let stran = cilj ? (cilj.classList.contains("pg") ? cilj : cilj.closest(".pg")) : null;
    if (!stran) { stran = document.getElementById("${privzeta}") || strani[0]; cilj = null; }
    for (const s of strani) s.hidden = s !== stran;
    document.title = stran.dataset.naslov || "U-15 Jani Vahčič";
    const kljuc = "#" + (stran.id.startsWith("trening-") && stran.id !== "trening-periodizacija" && stran.id !== "trening-arhiv" ? "treningi" : stran.id);
    for (const a of document.querySelectorAll(".stranska .skupina a")) {
      if (sidroMenija(a) === kljuc) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    }
    const akt = document.querySelector(".stranska .skupina a[aria-current]");
    const ns = document.querySelector("[data-naslov-strani]");
    if (ns) ns.textContent = stran.id.startsWith("trening-2") || stran.id.startsWith("trening-p") && !stran.id.startsWith("trening-periodizacija") ? "Trening" : stran.id === "domov" ? "Ta teden" : akt ? akt.textContent.replace(akt.querySelector(".ikona")?.textContent ?? "", "").trim() : (stran.dataset.naslov || "").split(" – ")[0];
    // Meni »Več« (samo telefon) se ob menjavi strani zapre.
    const vecG = document.querySelector("[data-vec]");
    const navG = document.querySelector(".stranska");
    if (vecG && navG) { navG.classList.remove("odprto"); vecG.setAttribute("aria-expanded", "false"); vecG.textContent = "Več ▾"; }
    // Cilj v zaprtem razdelku (details): odpri njega in vse nadrejene.
    for (let d = cilj; d && d !== stran; d = d.parentElement) if (d.tagName === "DETAILS") d.open = true;
    if (cilj && cilj !== stran) cilj.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }
  const vec = document.querySelector("[data-vec]");
  const nav = document.querySelector(".stranska");
  if (vec && nav) vec.addEventListener("click", () => {
    const o = nav.classList.toggle("odprto");
    vec.setAttribute("aria-expanded", String(o));
    vec.textContent = o ? "Manj ▴" : "Več ▾";
  });
  window.addEventListener("hashchange", pokazi);
  pokazi();
  // Brskalnik ob nalaganju sam skoči na sidro – položaj popravimo po nalaganju.
  window.addEventListener("load", pokazi);
}
</script>`;

const glava = `<!DOCTYPE html>
<html lang="sl"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>U-15 Jani Vahčič</title>
<link rel="artifact-thumbnail" href="thumb.png">
<style>
/* VOICE: delovni priročnik trenerja – jasen, strokoven, brez okraskov.
   IDEA: trenerjeva mapa v šestih segmentih (ta teden, treningi, načrt sezone, igra in metodika, igralci, gradivo).
   PICTURE: taktični diagrami igrišča v treningih.
   COLOUR and TYPE: temna klubska modra s steklenimi paneli, modri in cian poudarki; Inter/sistemska pisava.
   LAYOUT: ena stran naenkrat, stranski meni (na telefonu vrstica zgoraj), vsebina do 1150 px; datoteke po obdobjih. */
${css}
html{scroll-padding-top:170px}@media(min-width:1024px){html{scroll-padding-top:96px}}
body{overflow-x:clip}
.pg[hidden]{display:none}
</style>
</head><body>`;

mkdirSync(DEST, { recursive: true });
for (const dat of DATOTEKE) {
  const moje = sekcije.filter((s) => datoteka(s.id) === dat);
  const lokalne = new Set();
  for (const s of moje) { lokalne.add(s.id); for (const m of s.main.matchAll(/\sid="([^"]+)"/g)) lokalne.add(m[1]); }
  const strani = moje
    .map((s) => `<section class="pg" id="${s.id}" data-naslov="${s.naslov.replace(/"/g, "&quot;")}" hidden>${povezaveMedDatotekami(s.main, dat, lokalne)}</section>`)
    .join("\n");
  const html = `${glava}\n${povezaveMedDatotekami(navbar, dat, lokalne)}\n${strani}\n${skripta(PRIVZETA[dat] ?? moje[0]?.id ?? "domov")}\n</body></html>`;
  writeFileSync(join(DEST, `${dat}.html`), html);
  console.log(`Zapisano: artifact/${dat}.html · ${moje.length} strani · ${(html.length / 1024).toFixed(0)} KB`);
}
console.log(`Skupaj ${sekcije.length} strani.`);
