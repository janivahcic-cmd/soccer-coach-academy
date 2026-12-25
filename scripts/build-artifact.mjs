// Združi statični izvoz (out/) v nekaj samostojnih strani za objavo kot artifakt.
// Zagon: npm run build:artifact  →  artifact/index.html, nacrt.html, metodika.html, december.html, zima.html, pomlad.html
// Vsaka podstran postane <section>, navigacija poteka prek #oznak (npr. #priprave);
// strani so razdeljene po segmentih in obdobjih periodizacije, povezave med datotekami imajo obliko »pomlad.html#oznaka«.
import { vstavi3D, preveriKatalog, kopirajJs, uskladiKatalog } from "./vstavi-3d.mjs";
import { treningi as TRENINGI_3D } from "../lib/treningi.ts";
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { NOVO, DNI_NOVO } from "../lib/novo.ts";
import { KATALOG } from "../lib/katalog-domov.ts";
import { skriptaShramba, skriptaKopija } from "../app/components/shramba.ts";
import { skriptaSemafor } from "../app/components/semafor.ts";
import { skriptaNaIgriscu } from "../app/components/na-igriscu-skripta.ts";
import { skriptaHitriTrening } from "../app/components/hitri-trening-skripta.ts";
import { skriptaAnimacijaDiagrama } from "../app/components/animacija-diagrama.ts";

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
    if (sidro && (!pot || pot === "/game-model" || pot === "/moduli" || pot === "/central-overload" || pot === "/prioritete" || pot === "/sistem" || pot === "/priprave" || pot === "/treningi/arhiv" || pot === "/treningi/periodizacija" || pot === "/treningi" || pot === "/razvoj" || pot === "/obremenitev" || pot === "/metodika" || pot === "/gradivo" || pot === "/video" || pot === "/analiziraj" || pot === "/ball-mastery" || pot === "/razvojna-baza" || pot === "/viri" || pot === "/vaje-po-periodizaciji" || sidro === "#kopija")) return `href="${sidro}"`;
    if (pot === undefined) return m;
    if (sidro && pot.startsWith("/treningi/") && sidro.startsWith("#" + pot.slice("/treningi/".length) + "-vaja-")) return `href="${sidro}"`; // točno vaja v treningu
    if (pot.startsWith("/pdf/")) return `href="${pot.slice(1)}"`; // PDF v artifaktu (pdf/…)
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
    // Skupni modul shrambe je v vsaki datoteki samo enkrat (na začetku telesa) – iz skript strani ga odstranimo.
    .split(skriptaShramba).join("")
    .split(skriptaSemafor).join("")
    // Vrh treninga (prisotnost, 5 min): skripta enkrat na datoteko.
    .replace(/<script>\/\*u15-ht\*\/[\s\S]*?<\/script>/g, "")
    // Način »Na igrišču« je pri vsakem treningu – skripto vstavimo enkrat na datoteko (na koncu telesa).
    .split(`<script>${skriptaNaIgriscu}</script>`).join("")
    .replace(/id="(d\d+-[pt])"/g, `id="${id}-$1"`)
    .replace(/url\(#(d\d+-[pt])\)/g, `url(#${id}-$1)`);
  const naslov = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? id;
  sekcije.push({ id, naslov, main: prepisiPovezave(main) });
}

navbar = prepisiPovezave(navbar);
sekcije.sort((a, b) => (a.id === "domov" ? -1 : b.id === "domov" ? 1 : a.id.localeCompare(b.id)));

/** Datoteka za stran: segmenti in obdobja periodizacije. */
function datoteka(id) {
  if (["trening-periodizacija", "prioritete", "priprave", "odmor", "priprave-individualizacija", "revidiran-program", "master-program"].includes(id)) return "nacrt";
  if (id === "zimske-priprave") return "zima";
  if (id === "tekmovalna-sezona") return "pomlad";
  if (["game-model", "moduli", "metodika", "trening-arhiv", "nov-trening", "analiziraj", "ball-mastery", "razvojna-baza", "viri", "vaje-po-periodizaciji"].includes(id)) return "metodika";
  if (/^trening-(2026-|predloga-|program-)/.test(id)) return "december";
  if (/^trening-rezerva-2027-/.test(id)) return "zima";
  if (/^trening-2027-/.test(id)) return id < "trening-2027-03-14" ? "zima" : "pomlad";
  return "index";
}
const DATOTEKE = ["index", "nacrt", "metodika", "december", "zima", "pomlad"];
const PRIVZETA = { index: "domov", nacrt: "trening-periodizacija", metodika: "metodika" };

// Kje živi vsaka oznaka (id strani ali elementa).
const kjeJe = new Map();
for (const s of sekcije) kjeJe.set(s.id, datoteka(s.id));
for (const s of sekcije) for (const m of s.main.matchAll(/\sid="([^"]+)"/g)) if (!kjeJe.has(m[1])) kjeJe.set(m[1], datoteka(s.id));

// Pregleden sloj (CSS) in lupina (iskanje, spodnja vrstica na telefonu, »← Domov«) s katalogom modulov.
const oblikaCss = readFileSync(new URL("./artifact-oblika.css", import.meta.url), "utf8");
const lupinaJs = readFileSync(new URL("./artifact-lupina.js", import.meta.url), "utf8");
function ciljKataloga(href) {
  const [pot, sidro] = href.split("#");
  const id = sidro || oznaka(pot);
  const file = id === "vaje-3d" ? "index" : kjeJe.get(id);
  if (!file) throw new Error(`Katalog domov: povezava ${href} ne obstaja v artifaktu.`);
  return { file: `${file}.html`, hash: id };
}
const katalogJs = JSON.stringify(KATALOG.map((p) => ({
  id: p.id, title: p.naslov, icon: p.ikona,
  items: p.postavke.map((x) => ({ name: x.naslov, desc: x.opis, kw: x.kljucne, ...ciljKataloga(x.href) })),
}))).replace(/</g, "\\u003c");
for (const p of KATALOG) for (const h of [p.href, ...p.cipi.map((c) => c.href)]) ciljKataloga(h);
const lupina = (dat) => lupinaJs.replace("__KATALOG__", () => katalogJs).replace("__DATOTEKA__", JSON.stringify(`${dat}.html`));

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
    let akt = null;
    for (const sk of document.querySelectorAll(".stranska .skupina")) {
      let ima = false;
      for (const a of sk.querySelectorAll(".pod-strani a")) {
        if (sidroMenija(a) === kljuc) { a.setAttribute("aria-current", "page"); ima = true; akt = a; } else a.removeAttribute("aria-current");
      }
      if (ima) sk.setAttribute("data-odprta", ""); else sk.removeAttribute("data-odprta");
      const g = sk.querySelector("a.glavna");
      if (g) { if (ima) g.setAttribute("aria-current", "page"); else g.removeAttribute("aria-current"); }
    }
    // Telefon: aktivni razdelek pomakni v vidni del vrstice menija.
    const ag = document.querySelector(".stranska a.glavna[aria-current]"), vr = ag && ag.closest(".skupine");
    if (vr && vr.scrollWidth > vr.clientWidth) vr.scrollLeft = Math.max(0, ag.getBoundingClientRect().left - vr.getBoundingClientRect().left + vr.scrollLeft - 12);
    for (const ns of document.querySelectorAll("[data-naslov-strani]")) ns.textContent = stran.id.startsWith("trening-2") || stran.id.startsWith("trening-p") && !stran.id.startsWith("trening-periodizacija") ? "Trening" : akt ? akt.textContent.trim() : (stran.dataset.naslov || "").split(" – ")[0];
    // Cilj v zaprtem razdelku (details): odpri njega in vse nadrejene.
    for (let d = cilj; d && d !== stran; d = d.parentElement) if (d.tagName === "DETAILS") d.open = true;
    if (cilj && cilj !== stran) cilj.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", pokazi);
  pokazi();
  // Brskalnik ob nalaganju sam skoči na sidro – položaj popravimo po nalaganju.
  window.addEventListener("load", pokazi);
}
</script>`;

// Novosti (lib/novo.ts): stran, na kateri je element, za rdečo piko v meniju.
const stranNovosti = (id) => sekcije.find((s) => s.id === id || s.main.includes(` id="${id}"`))?.id;
const novo = NOVO.map((n) => ({ id: n.id, datum: n.datum, stran: stranNovosti(n.id) })).filter((n) => n.stran);
for (const n of NOVO) if (!stranNovosti(n.id)) console.warn(`OPOZORILO: novost »${n.id}« ni na nobeni strani`);
const skriptaNovo = `<script>
{
  const NOVO = ${JSON.stringify(novo)}, DNI = ${DNI_NOVO};
  const sveze = NOVO.filter((n) => (Date.now() - new Date(n.datum + "T00:00:00").getTime()) / 864e5 < DNI);
  const fmt = (d) => d.split("-").slice(1).reverse().map(Number).join(". ") + ".";
  const cilj = (a) => (a.getAttribute("href") || "").replace(/^[a-z]+\\.html/, "");
  for (const n of sveze) {
    const el = document.getElementById(n.id);
    if (el) {
      el.classList.add("novo-rdece");
      if (!el.querySelector(":scope > .novo-znacka")) el.insertAdjacentHTML("afterbegin", '<span class="novo-znacka" title="Novo – dodano ' + fmt(n.datum) + '">NOVO · ' + fmt(n.datum) + '</span>');
    }
    for (const a of document.querySelectorAll(".stranska a, nav a")) {
      const h = cilj(a);
      if (h === "#" + n.stran || (n.stran.startsWith("trening-2") && h === "#treningi")) a.classList.add("novo-meni");
    }
    for (const a of document.querySelectorAll(".pg a")) if (cilj(a) === "#" + n.id) a.classList.add("novo-povezava");
    for (const a of document.querySelectorAll("#novo a")) if (cilj(a) === "#" + n.id || cilj(a) === "#" + n.stran && n.stran.startsWith("trening-")) a.classList.add("novo-povezava");
  }
  for (const g of document.querySelectorAll(".stranska .skupina")) if (g.querySelector(".novo-meni")) g.querySelector("a.glavna")?.classList.add("novo-meni");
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
${oblikaCss}
html{scroll-padding-top:170px}@media(min-width:1024px){html{scroll-padding-top:96px}}
body{overflow-x:clip}
.pg[hidden]{display:none}
.novo-rdece{outline:2px solid #ef4444;outline-offset:4px;border-radius:12px}
.novo-znacka{display:inline-block;background:#dc2626;color:#fff;font-size:11px;font-weight:800;letter-spacing:.06em;padding:2px 8px;border-radius:999px;margin:0 8px 6px 0;vertical-align:middle}
.novo-meni::after{content:"";display:inline-block;width:8px;height:8px;background:#ef4444;border-radius:50%;margin-left:6px;vertical-align:middle}
.novo-povezava{outline:2px solid #ef4444;outline-offset:2px;border-radius:10px}
@media print{.novo-znacka{display:none}.novo-rdece{outline:0}}
</style>
</head><body>`;

mkdirSync(DEST, { recursive: true });
const zgrajene = {};
for (const dat of DATOTEKE) {
  const moje = sekcije.filter((s) => datoteka(s.id) === dat);
  const lokalne = new Set();
  for (const s of moje) { lokalne.add(s.id); for (const m of s.main.matchAll(/\sid="([^"]+)"/g)) lokalne.add(m[1]); }
  const strani = moje
    .map((s) => `<section class="pg" id="${s.id}" data-naslov="${s.naslov.replace(/"/g, "&quot;")}" hidden>${povezaveMedDatotekami(s.main, dat, lokalne)}</section>`)
    .join("\n");
  const html = `${glava}\n<script>${skriptaShramba}${skriptaSemafor}${skriptaKopija}</script>\n${povezaveMedDatotekami(navbar, dat, lokalne)}\n${strani}\n${skripta(PRIVZETA[dat] ?? moje[0]?.id ?? "domov")}
${skriptaNovo}\n<script>${skriptaAnimacijaDiagrama}</script>${strani.includes("data-igrisce") ? `\n<script>${skriptaNaIgriscu}</script>` : ""}${strani.includes("data-ht=") ? `\n<script>${skriptaHitriTrening}</script>` : ""}\n<script>${lupina(dat)}</script>\n</body></html>`;
  zgrajene[dat] = vstavi3D(html, dat);
  console.log(`Zapisano: artifact/${dat}.html · ${moje.length} strani · ${(zgrajene[dat].length / 1024).toFixed(0)} KB`);
}
console.log(`Vaje v 3D: usklajenih vnosov ${uskladiKatalog(zgrajene, new Map(TRENINGI_3D.map((t) => [`trening-${t.id}`, t.datum])))}.`);
console.log(`Vaje v 3D: katalog ${preveriKatalog(zgrajene)} vaj, vse z diagramom.`);
for (const dat of DATOTEKE) writeFileSync(join(DEST, `${dat}.html`), zgrajene[dat]);
kopirajJs(DEST);
// PDF treningov (brez imen igralcev) → artifact/pdf/treningi/ (samo datumski, ki jih aplikacija povezuje).
const PDF_TR = new URL("../dokumenti/treningi/", import.meta.url).pathname;
if (existsSync(PDF_TR)) {
  mkdirSync(join(DEST, "pdf/treningi"), { recursive: true });
  const n = readdirSync(PDF_TR).filter((f) => /^(rezerva-)?\d{4}-\d{2}-\d{2}(-b)?\.pdf$/.test(f));
  for (const f of n) copyFileSync(join(PDF_TR, f), join(DEST, "pdf/treningi", f));
  console.log(`Kopirano: artifact/pdf/treningi/ (${n.length} PDF)`);
}
// PDF razvojnih modulov (brez osebnih podatkov) → artifact/pdf/moduli/.
const PDF_MODULI = new URL("../dokumenti/moduli/", import.meta.url).pathname;
if (existsSync(PDF_MODULI)) {
  mkdirSync(join(DEST, "pdf/moduli"), { recursive: true });
  for (const f of readdirSync(PDF_MODULI).filter((f) => f.endsWith(".pdf"))) {
    copyFileSync(join(PDF_MODULI, f), join(DEST, "pdf/moduli", f));
    console.log(`Kopirano: artifact/pdf/moduli/${f}`);
  }
}
// Videi animacij vaj (samo številke položajev, brez imen) → artifact/video/.
const VIDEO = new URL("../dokumenti/video/", import.meta.url).pathname;
if (existsSync(VIDEO)) {
  mkdirSync(join(DEST, "video"), { recursive: true });
  for (const f of readdirSync(VIDEO).filter((x) => /\.(mp4|webm)$/.test(x))) copyFileSync(join(VIDEO, f), join(DEST, "video", f));
  console.log("Kopirano: artifact/video/");
}
// PDF programa priprav po dnevih → artifact/pdf/program-po-dnevih.pdf.
const PDF_PD = new URL("../dokumenti/program-po-dnevih.pdf", import.meta.url).pathname;
if (existsSync(PDF_PD)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_PD, join(DEST, "pdf/program-po-dnevih.pdf"));
  console.log("Kopirano: artifact/pdf/program-po-dnevih.pdf");
}
// PDF kondicije z žogo → artifact/pdf/kondicija-z-zogo.pdf.
const PDF_KZ = new URL("../dokumenti/kondicija-z-zogo.pdf", import.meta.url).pathname;
if (existsSync(PDF_KZ)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_KZ, join(DEST, "pdf/kondicija-z-zogo.pdf"));
  console.log("Kopirano: artifact/pdf/kondicija-z-zogo.pdf");
}
// PDF igre proti sistemom → artifact/pdf/proti-sistemi.pdf.
const PDF_PS = new URL("../dokumenti/proti-sistemi.pdf", import.meta.url).pathname;
if (existsSync(PDF_PS)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_PS, join(DEST, "pdf/proti-sistemi.pdf"));
  console.log("Kopirano: artifact/pdf/proti-sistemi.pdf");
}
// PDF priročnika Baza vaj po pozicijah → artifact/pdf/razvojna-baza.pdf.
const PDF_RB = new URL("../dokumenti/razvojna-baza.pdf", import.meta.url).pathname;
if (existsSync(PDF_RB)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_RB, join(DEST, "pdf/razvojna-baza.pdf"));
  console.log("Kopirano: artifact/pdf/razvojna-baza.pdf");
}
// Tedenski priročnik poti B → artifact/pdf/prirocnik-t2b.pdf.
const PDF_T2B = new URL("../dokumenti/prirocnik-t2b.pdf", import.meta.url).pathname;
if (existsSync(PDF_T2B)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_T2B, join(DEST, "pdf/prirocnik-t2b.pdf"));
  console.log("Kopirano: artifact/pdf/prirocnik-t2b.pdf");
}
// PDF kondicijskega modula → artifact/pdf/kondicija-u15.pdf.
const PDF_KO = new URL("../dokumenti/kondicija-u15.pdf", import.meta.url).pathname;
if (existsSync(PDF_KO)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_KO, join(DEST, "pdf/kondicija-u15.pdf"));
  console.log("Kopirano: artifact/pdf/kondicija-u15.pdf");
}
// PDF tehničnega modula → artifact/pdf/tehnika-u15.pdf.
const PDF_TE = new URL("../dokumenti/tehnika-u15.pdf", import.meta.url).pathname;
if (existsSync(PDF_TE)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_TE, join(DEST, "pdf/tehnika-u15.pdf"));
  console.log("Kopirano: artifact/pdf/tehnika-u15.pdf");
}
// PDF taktičnega modula → artifact/pdf/taktika-u15.pdf.
const PDF_TA = new URL("../dokumenti/taktika-u15.pdf", import.meta.url).pathname;
if (existsSync(PDF_TA)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_TA, join(DEST, "pdf/taktika-u15.pdf"));
  console.log("Kopirano: artifact/pdf/taktika-u15.pdf");
}
// PDF Ball Mastery (vse vaje) → artifact/pdf/ball-mastery.pdf.
const PDF_BM = new URL("../dokumenti/ball-mastery.pdf", import.meta.url).pathname;
if (existsSync(PDF_BM)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_BM, join(DEST, "pdf/ball-mastery.pdf"));
  console.log("Kopirano: artifact/pdf/ball-mastery.pdf");
}
// PDF vaj po periodizaciji v barvah → artifact/pdf/periodizacija-vaj-barve.pdf.
const PDF_PB = new URL("../dokumenti/periodizacija-vaj-barve.pdf", import.meta.url).pathname;
if (existsSync(PDF_PB)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_PB, join(DEST, "pdf/periodizacija-vaj-barve.pdf"));
  console.log("Kopirano: artifact/pdf/periodizacija-vaj-barve.pdf");
}
// Vaje ogrevanja A/B/C.
const PDF_OGV = new URL("../dokumenti/ogrevanje-vaje-abc.pdf", import.meta.url).pathname;
if (existsSync(PDF_OGV)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_OGV, join(DEST, "pdf/ogrevanje-vaje-abc.pdf"));
  console.log("Kopirano: artifact/pdf/ogrevanje-vaje-abc.pdf");
}
// Vsa ogrevanja.
const PDF_OG = new URL("../dokumenti/ogrevanja-vsa.pdf", import.meta.url).pathname;
if (existsSync(PDF_OG)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_OG, join(DEST, "pdf/ogrevanja-vsa.pdf"));
  console.log("Kopirano: artifact/pdf/ogrevanja-vsa.pdf");
}
// Treningi po dnevih – vsak na eni strani A4.
const PDF_1S = new URL("../dokumenti/treningi-po-dnevih-1-stran.pdf", import.meta.url).pathname;
if (existsSync(PDF_1S)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_1S, join(DEST, "pdf/treningi-po-dnevih-1-stran.pdf"));
  console.log("Kopirano: artifact/pdf/treningi-po-dnevih-1-stran.pdf");
}
// Celoten program 2027 po dnevih → artifact/pdf/program-2027-po-dnevih.pdf.
const PDF_P27 = new URL("../dokumenti/program-2027-po-dnevih.pdf", import.meta.url).pathname;
if (existsSync(PDF_P27)) {
  mkdirSync(join(DEST, "pdf"), { recursive: true });
  copyFileSync(PDF_P27, join(DEST, "pdf/program-2027-po-dnevih.pdf"));
  console.log("Kopirano: artifact/pdf/program-2027-po-dnevih.pdf");
}
console.log(`Skupaj ${sekcije.length} strani.`);
