// Varovalo za imena igralcev (mladoletni): artifakt je javen, zato v njem ne sme biti nobenega imena.
// - besede(): iz podatki/ekipe.json (igralci[].ime, preimenovanja) + neobvezno podatki/varovalo-imena.txt
//   (dodatne besede, ena na vrstico), brez besed iz podatki/varovalo-izjeme.txt;
// - najdi(besedilo, besede): celotne besede, neobčutljivo na velike črke, meje po Unicode črkah
//   (»priročnik« NE vsebuje besede »nik«).
// Ime nikoli ne gre v izpis: v sporočilih je zakrito (prva črka + zvezdice).
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const vrstice = (pot) => (existsSync(pot) ? readFileSync(pot, "utf8").split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith("#")) : []);

export function besedeIzImen(imena, izjeme = []) {
  const brez = new Set(izjeme.map((s) => s.toLocaleLowerCase("sl")));
  const b = new Set();
  for (const ime of imena) for (const w of String(ime).split(/[^\p{L}]+/u)) if (w.length >= 3 && !brez.has(w.toLocaleLowerCase("sl"))) b.add(w.toLocaleLowerCase("sl"));
  return [...b];
}

export function besede(koren = process.cwd()) {
  const dir = join(koren, "podatki");
  const imena = [];
  const pot = join(dir, "ekipe.json");
  if (existsSync(pot)) {
    const d = JSON.parse(readFileSync(pot, "utf8"));
    for (const x of d.igralci ?? []) imena.push(x.ime);
    for (const [a, b] of Object.entries(d.preimenovanja ?? {})) imena.push(a, b);
  }
  imena.push(...vrstice(join(dir, "varovalo-imena.txt")));
  return besedeIzImen(imena, vrstice(join(dir, "varovalo-izjeme.txt")));
}

const ubezi = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export function najdi(besedilo, besede) {
  if (!besede.length) return [];
  const re = new RegExp(`(?<!\\p{L})(${besede.map(ubezi).join("|")})(?!\\p{L})`, "giu");
  const zadetki = new Map();
  for (const m of besedilo.matchAll(re)) { const k = m[1].toLocaleLowerCase("sl"); zadetki.set(k, (zadetki.get(k) ?? 0) + 1); }
  return [...zadetki].map(([beseda, n]) => ({ beseda, n }));
}

export const zakrij = (w) => w[0].toUpperCase() + "*".repeat(Math.max(2, w.length - 1));
