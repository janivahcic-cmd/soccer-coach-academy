// Vaje v 3D: ob gradnji artifakta vstavi katalog (Domov), gumb »▶ Vaje v 3D«, povezavo v meniju,
// id="v3d-<stran>-<n>" na vsak diagram z igralci in figcaption ter skripto, ki ob kliku naloži js/vaje-3d.js.
// Del je bil najprej dodan neposredno v objavljeni artifakt (24. 12. 2026); tukaj je, da ga vsaka nova gradnja ohrani.
import { readFileSync, mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";

const DIR = new URL("./vaje-3d/", import.meta.url).pathname;
const beri = (f) => readFileSync(join(DIR, f), "utf8");
const KATALOG = beri("katalog.html");
const GUMB = beri("gumb.html");
const SKRIPTA = beri("skripta.html");

/** Diagram, ki dobi 3D: figura s figcaption in SVG z igralci (<g data-ig><circle>). */
function oznaciDiagrame(html, dat) {
  let n = 0;
  return html.replace(/<figure\b([^>]*)>([\s\S]*?)<\/figure>/g, (cela, atr, telo) => {
    if (!telo.includes("<figcaption")) return cela;
    const svg = /<svg[\s\S]*?<\/svg>/.exec(telo)?.[0] ?? "";
    if (!/<g[^>]*data-ig[^>]*>\s*<circle/.test(svg)) return cela;
    n++;
    if (/\sid="/.test(atr)) throw new Error(`3D: diagram ${dat} ${n} že ima id – uskladi katalog`);
    return `<figure id="v3d-${dat}-${n}"${atr}>${telo}</figure>`;
  });
}

function zamenjajEnkrat(html, kaj, s, opis) {
  const i = html.indexOf(kaj);
  if (i < 0 || html.indexOf(kaj, i + 1) >= 0) throw new Error(`3D: mesto za ${opis} ni enolično`);
  return html.slice(0, i) + s + html.slice(i + kaj.length);
}

/** Vrne HTML z vstavljenim 3D; `dat` = index | nacrt | metodika | december | zima | pomlad. */
export function vstavi3D(html, dat) {
  if (dat === "index") {
    html = zamenjajEnkrat(html, '<a href="#treningi">Vsi treningi</a>', '<a href="#treningi">Vsi treningi</a><a href="#vaje-3d">Vaje v 3D</a>', "meni");
    // Gumb »Vaje v 3D« pod tremi karticami Domov (vrh ostane: trening, tekma, opravila).
    const hitri = '<nav aria-label="Hitri dostop"';
    html = zamenjajEnkrat(html, hitri, GUMB.replace('style="margin-bottom:20px"', 'style="margin-top:20px"') + hitri, "gumb na Domov");
    const video = '<section class="pg" id="video"';
    html = zamenjajEnkrat(html, video, KATALOG + "\n" + video, "katalog");
    return html;
  }
  html = zamenjajEnkrat(html, '<a href="index.html#treningi">Vsi treningi</a>', '<a href="index.html#treningi">Vsi treningi</a><a href="index.html#vaje-3d">Vaje v 3D</a>', "meni");
  html = oznaciDiagrame(html, dat);
  return html.replace(/\n<\/body><\/html>$/, `\n${SKRIPTA}\n</body></html>`);
}

/** Preveri, da vsak vnos kataloga kaže na obstoječ diagram (stran, zaporedna številka). */
export function preveriKatalog(strani) {
  const V = JSON.parse(/var V = (\[[\s\S]*?\]\])[,;]/.exec(KATALOG)?.[1] ?? "[]");
  const slabi = V.filter((v) => !strani[v[1]]?.includes(`id="v3d-${v[1]}-${v[2]}"`));
  if (!V.length || slabi.length) throw new Error(`3D katalog: ${slabi.length} od ${V.length} vaj nima diagrama (npr. ${slabi[0]?.[0]})`);
  return V.length;
}

export function kopirajJs(dest) {
  mkdirSync(join(dest, "js"), { recursive: true });
  for (const f of ["vaje-3d.js", "vaje-3d-izvorna.js"]) copyFileSync(join(DIR, f), join(dest, "js", f));
}
