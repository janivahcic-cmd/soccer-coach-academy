// Združi statični izvoz (out/) v eno samostojno stran za objavo kot artifakt.
// Zagon: npm run build:artifact  →  artifact/index.html
// Vsaka podstran postane <section>, navigacija poteka prek #oznak (npr. #priprave).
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
    if (sidro && (!pot || pot === "/game-model" || pot === "/moduli" || pot === "/central-overload" || pot === "/prioritete" || pot === "/sistem" || pot === "/priprave" || pot === "/treningi/arhiv" || pot === "/treningi/periodizacija" || pot === "/treningi" || pot === "/razvoj" || pot === "/obremenitev" || sidro === "#kopija")) return `href="${sidro}"`;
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

const strani = sekcije
  .map((s) => `<section class="pg" id="${s.id}" data-naslov="${s.naslov.replace(/"/g, "&quot;")}" hidden>${s.main}</section>`)
  .join("\n");

const html = `<!DOCTYPE html>
<html lang="sl"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>U-15 Jani Vahčič</title>
<link rel="artifact-thumbnail" href="thumb.png">
<style>
/* VOICE: delovni priročnik trenerja – jasen, strokoven, brez okraskov.
   IDEA: trenerjeva mapa z zavihki (sistem, model igre, analiza, treningi, priprave).
   PICTURE: taktični diagrami igrišča v treningih.
   COLOUR and TYPE: temna klubska modra s steklenimi paneli, modri in cian poudarki; Inter/sistemska pisava.
   LAYOUT: ena stran naenkrat, stranski meni (na telefonu vrstica zgoraj), vsebina do 1150 px. */
${css}
html{scroll-padding-top:170px}@media(min-width:1024px){html{scroll-padding-top:96px}}
body{overflow-x:clip}
.pg[hidden]{display:none}
</style>
</head><body>
${navbar}
${strani}
<script>
{
  const strani = [...document.querySelectorAll(".pg")];
  function pokazi() {
    const h = decodeURIComponent(location.hash.slice(1));
    let cilj = h ? document.getElementById(h) : null;
    let stran = cilj ? (cilj.classList.contains("pg") ? cilj : cilj.closest(".pg")) : null;
    if (!stran) { stran = document.getElementById("domov"); cilj = null; }
    for (const s of strani) s.hidden = s !== stran;
    document.title = stran.dataset.naslov || "U-15 Jani Vahčič";
    const kljuc = "#" + (stran.id.startsWith("trening-") ? "treningi" : stran.id);
    for (const a of document.querySelectorAll(".stranska .skupina a")) {
      if (a.getAttribute("href") === kljuc) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    }
    const akt = document.querySelector(".stranska .skupina a[aria-current]");
    const ns = document.querySelector("[data-naslov-strani]");
    if (ns) ns.textContent = stran.id.startsWith("trening-") ? "Trening" : stran.id === "domov" ? "Ta teden" : akt ? akt.textContent.replace(akt.querySelector(".ikona")?.textContent ?? "", "").trim() : (stran.dataset.naslov || "").split(" – ")[0];
    // Meni »Več«: na računalniku odprt, ko je aktivna stran v dodatnem delu; sicer (in vedno na telefonu) zaprt ob menjavi strani.
    const vecG = document.querySelector("[data-vec]");
    const navG = document.querySelector(".stranska");
    if (vecG && navG) {
      const o = window.innerWidth >= 1024 && !!document.querySelector(".stranska .skupina.dodatna a[aria-current]");
      navG.classList.toggle("odprto", o);
      vecG.setAttribute("aria-expanded", String(o));
      vecG.textContent = o ? "Manj ▴" : "Več ▾";
    }
    // Cilj v zaprtem razdelku (details): odpri njega in vse nadrejene.
    for (let d = cilj; d && d !== stran; d = d.parentElement) if (d.tagName === "DETAILS") d.open = true;
    if (cilj && cilj !== stran) cilj.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }
  // Gumb »Več« odpre ostale strani menija (stanje ob menjavi strani nastavi pokazi()).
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
</script>
</body></html>`;

mkdirSync(DEST, { recursive: true });
writeFileSync(join(DEST, "index.html"), html);
console.log(`Zapisano: artifact/index.html · ${sekcije.length} strani · ${(html.length / 1024).toFixed(0)} KB`);
console.log(sekcije.map((s) => "#" + s.id).join("  "));
