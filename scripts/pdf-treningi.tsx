// Izvoz vseh treningov v YAML + SVG skice za generator PDF (3–4 strani, kratka oblika).
// Zagon: npx tsx scripts/pdf-treningi.tsx <mapa>   (KRAJSE=0.7 za še krajša besedila, SAMO=id1,id2 za izbor)
// Nato za vsak trening: python3 naredi_pdf.py <mapa>/<id>/trening-<id>.yaml (skill trening-pdf).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { treningi, type Trening, type Vaja } from "../lib/treningi.ts";
import { fazeIgre } from "../lib/game-model.ts";
import TakticniDiagram from "../app/components/TakticniDiagram.tsx";

const IZHOD = process.argv[2];
mkdirSync(IZHOD, { recursive: true });

const PRINCIPI: Record<string, string> = {};
for (const f of fazeIgre) for (const p of f.podfaze) for (const pr of p.principi) PRINCIPI[pr.koda] = pr.naslov.replace(/\s*\(.*\)\s*$/, "");

const q = (s: unknown) => JSON.stringify(String(s ?? "").replace(/\s+/g, " ").trim());
const brezPik = (s: string) => s.replace(/[.\s]+$/, "");
/** Skrajša besedilo na bistvo: celi stavki do n znakov, sicer rez na besedi. */
const F = Number(process.env.KRAJSE ?? "1");
const SAMO = (process.env.SAMO ?? "").split(",").filter(Boolean);
function kr(x: unknown, n0: number): string {
  const n = Math.round(n0 * F);
  const t = String(x ?? "").replace(/\s+/g, " ").trim();
  if (t.length <= n) return t;
  const stavki = t.split(/(?<=[.;])\s+(?=[A-ZČŠŽ0-9»])/).map((x) => x + " ");
  let o = "";
  for (const st of stavki) {
    if ((o + st).trim().length > n) break;
    o += st;
  }
  o = o.trim().replace(/;$/, ".");
  if (o.length >= n * 0.45) return o;
  return t.slice(0, n).replace(/\s+\S*$/, "").replace(/[,:;–-]$/, "") + " …";
}

function min(x: string) {
  const u = /(\d{1,2}):(\d{2})/.exec(x);
  if (u) return Number(u[1]) * 60 + Number(u[2]);
  const m = /(\d+)/.exec(x);
  return m ? Number(m[1]) : 0;
}
let URNE = false;

function ura(start: number | null, m: number) {
  if (start == null && !URNE) return `${m}′`;
  const t = URNE ? m : start! + m;
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}

function kratko(naslov: string) {
  let s = naslov.split(/[:–(]/)[0].trim();
  s = s.replace(/^Ogrevanje.*$/i, "Ogrevanje").replace(/^Ohlajanje.*$/i, "Ohlajanje");
  if (s.length > 26) s = s.slice(0, 24).replace(/\s+\S*$/, "") + " …";
  return s;
}

function svg(v: Vaja, ime: string) {
  if (!v.diagram) return null;
  const html = renderToStaticMarkup(React.createElement(TakticniDiagram, { d: v.diagram, id: ime }));
  const m = /<svg[\s\S]*<\/svg>/.exec(html);
  if (!m) return null;
  const s = m[0]
    .replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif"')
    .replace(/ class="[^"]*"/g, "")
    .replace(/ role="img"/, "");
  return s;
}

function legenda(v: Vaja) {
  const d = v.diagram!;
  const e = new Set(d.igralci.map((i) => i.ekipa));
  const k: string[] = [];
  if (e.has("A")) k.push("● modri");
  if (e.has("B")) k.push("● rdeči");
  if (e.has("N")) k.push("● nevtralni");
  if (e.has("GK")) k.push("● vratar");
  const p = new Set((d.puscice ?? []).map((x) => x.vrsta));
  if (p.has("podaja")) k.push("⟶ podaja");
  if (p.has("tek")) k.push("⇢ tek");
  if (p.has("vodenje")) k.push("┈ vodenje");
  return k.join(" ");
}

function delVaje(v: Vaja, i: number, n: number): string {
  if (v.del) return v.del;
  if (i === 0) return "uvodni";
  if (i === n - 1 && /ohlaj|zaključ|analiz|plan minut/i.test(v.naslov)) return "zakljucni";
  return "glavni";
}

function yaml(t: Trening, mapa: string): string {
  const L: string[] = [];
  const zac = /(\d{1,2}):(\d{2})/.exec(t.ura);
  const start = zac ? Number(zac[1]) * 60 + Number(zac[2]) : null;
  URNE = t.vaje.some((v) => /\d:\d{2}/.test(v.zacetek));
  const md = /MD[-+]\d+/.exec(t.datum)?.[0] ?? "";
  const datum = t.datum.replace(/\s*\(.*\)\s*$/, "");
  const vOkl = /\(([^)]*)\)/.exec(t.datum)?.[1] ?? "";
  L.push(`selekcija: "NK Ljubljana · U-15"`);
  L.push(`datum: ${q(datum || t.id)}`);
  if (md) L.push(`md: ${q(md)}`);
  L.push(`md_opis: ${q([t.sklop, vOkl.replace(/\s*·?\s*MD[-+]\d+/, "")].filter(Boolean).join(" · "))}`);
  L.push(`podnaslov: ${q(t.vaje.map((v) => kratko(v.naslov)).join(" → "))}`);
  L.push(`ura: ${q(t.ura)}`);
  const skupaj = t.vaje.reduce((s, v) => s + (min(v.konec) - min(v.zacetek)), 0);
  L.push(`trajanje: ${skupaj}`);
  L.push(`prostor: ${q(t.lokacija)}`);
  if (t.vreme) L.push(`prostor_opomba: ${q(t.vreme)}`);
  L.push(`igralci: ${q(t.igralci)}`);
  L.push(`cilj: ${q(kr(t.ciljTreninga, 200))}`);
  if (t.ucniIzidi) {
    L.push(`ucimo: ${q(kr(t.ucniIzidi.kaj, 140))}`);
    L.push(`odlocitev: ${q(kr(t.ucniIzidi.odlocitev, 140))}`);
    L.push(`prenos: ${q(kr(t.ucniIzidi.prenos, 140))}`);
  }
  const prev = [...t.predpostavke, ...t.posebnosti].slice(0, 4).map((p) => kr(p, 150));
  if (prev.length) {
    L.push("preveri:");
    for (const p of prev) L.push(`  - ${q(p)}`);
  }
  if (t.vratarji?.length) {
    L.push("vratarji:");
    for (const g of t.vratarji.slice(0, 4)) {
      const m = /^(\d{1,2}[:.]\d{2}\s*[–-]\s*\d{1,2}[:.]\d{2}|\d+['′]?\s*[–-]\s*\d+['′]?|\d+['′]\s*[–-]?\s*→?|[^:]{1,24}?):\s*(.*)$/.exec(g);
      L.push(`  - cas: ${q(m ? m[1] : "")}`);
      L.push(`    kaj: ${q(kr(m ? m[2] : g, 110))}`);
    }
  }
  if (t.kontrolaKakovosti?.length) {
    L.push("kontrola:");
    for (const k of t.kontrolaKakovosti.slice(0, 4)) L.push(`  - [${q(k.kriterij)}, ${q(kr(k.cilj, 80))}]`);
  }
  L.push("vaje:");
  t.vaje.forEach((v, i) => {
    const a = min(v.zacetek);
    const b = min(v.konec);
    const delv = delVaje(v, i, t.vaje.length);
    if (!v.diagram && (delv !== "glavni" || b - a <= 10 || /ogrev|ohlaj|plan minut|zaključ|aktivacij/i.test(v.naslov))) {
      L.push(`  - ime: ${q(v.naslov)}`);
      L.push(`    kratko: ${q(kratko(v.naslov))}`);
      L.push(`    del: ${delv}`);
      L.push(`    od: ${q(ura(start, a))}`);
      L.push(`    do: ${q(ura(start, b))}`);
      L.push(`    min: ${b - a}`);
      L.push(`    cilj: ${q(kr(v.cilj, 120))}`);
      L.push(`    odlocitev: ${q(kr(v.kognitivniCilj ?? v.poudarki[0] ?? "—", 110))}`);
      L.push("    kartica:");
      L.push(`      prostor: ${q(kr(v.prostor, 70))}`);
      L.push(`      organizacija: ${q(kr(v.igralci, 110))}`);
      L.push(`      doza: ${q(kr(v.intervali ?? `${b - a}′`, 80))}`);
      if (v.potek.length) {
        L.push("    koraki:");
        for (let j = 0; j < Math.min(3, v.potek.length); j++) L.push(`      - [${q(kr(v.potek[j], 110))}, ${q(kr(v.poudarki[j] ?? "—", 70))}]`);
      }
      return;
    }
    L.push(`  - ime: ${q(v.naslov)}`);
    L.push(`    kratko: ${q(kratko(v.naslov))}`);
    L.push(`    del: ${delVaje(v, i, t.vaje.length)}`);
    L.push(`    od: ${q(ura(start, a))}`);
    L.push(`    do: ${q(ura(start, b))}`);
    L.push(`    min: ${b - a}`);
    L.push(`    cilj: ${q(kr(v.cilj, 150))}`);
    L.push(`    odlocitev: ${q(kr(v.kognitivniCilj ?? v.poudarki[0] ?? "—", 140))}`);
    L.push("    kartica:");
    L.push(`      prostor: ${q(kr(v.prostor, 90))}`);
    if (v.zacetniPolozaji) L.push(`      postavitev: ${q(kr(v.zacetniPolozaji, 150))}`);
    const org = [kr(v.igralci, 150), v.rotacije ? kr(v.rotacije, 90) : ""].filter(Boolean);
    L.push("      organizacija:");
    for (const o of org) L.push(`        - ${q(o)}`);
    L.push(`      doza: ${q(kr(v.intervali ?? `${b - a}′`, 80))}`);
    if (v.pravila.length) L.push(`      pravila: ${q(v.pravila.slice(0, 3).map((p) => brezPik(kr(p, 80))).join(" · "))}`);
    if (v.oprema.length) L.push(`      oprema: ${q(v.oprema.slice(0, 5).join(", "))}`);
    const s = svg(v, `t${t.id}v${v.st}`);
    if (s) {
      const ime = `v${i + 1}.svg`;
      writeFileSync(join(mapa, ime), s);
      L.push(`    skica: ${ime}`);
      L.push(`    skica_legenda: ${q(legenda(v))}`);
      if (F >= 1 && v.diagram!.legenda?.length) L.push(`    skica_opis: ${q(kr(v.diagram!.legenda[0], 160))}`);
    }
    const n = Math.min(F < 1 ? 3 : 4, Math.max(v.potek.length, v.poudarki.length));
    if (n) {
      L.push("    koraki:");
      for (let j = 0; j < n; j++) {
        const kaj = v.potek[j] ?? v.poudarki[j] ?? "";
        const pou = v.potek[j] != null ? v.poudarki[j] ?? "—" : "—";
        L.push(`      - [${q(kr(kaj, 120))}, ${q(kr(pou, 80))}]`);
      }
    }
    if (v.napake?.length) {
      L.push("    napake:");
      for (const x of v.napake.slice(0, 2)) L.push(`      - [${q(kr(x.napaka, 80))}, ${q(kr(x.popravek, 80))}]`);
    }
    if (v.abc) {
      L.push("    ravni:");
      for (const r of ["A", "B", "C"] as const) L.push(`      ${r}: ${q(kr(v.abc[r], 60))}`);
    }
    if (v.progresija[0]) L.push(`    tezje: ${q(kr(v.progresija[0], 70))}`);
    if (v.regresija[0]) L.push(`    lazje: ${q(kr(v.regresija[0], 70))}`);
    if (v.merila?.length) {
      L.push("    merila:");
      for (const m of v.merila.slice(0, F < 1 ? 1 : 2)) L.push(`      - ${q(kr(m, 80))}`);
    }
    if (v.povezavaSTekmo) L.push(`    tekma: ${q(kr(v.povezavaSTekmo, 110))}`);
    if (v.principi.length) {
      L.push(`    principi: [${v.principi.slice(0, 3).map((p) => (PRINCIPI[p] ? `[${q(p)}, ${q(PRINCIPI[p])}]` : `[${q(p)}]`)).join(", ")}]`);
    }
  });
  return L.join("\n") + "\n";
}

const seznam: string[] = [];
for (const t of treningi) {
  if (SAMO.length && !SAMO.includes(t.id)) continue;
  const mapa = join(IZHOD, t.id);
  mkdirSync(mapa, { recursive: true });
  writeFileSync(join(mapa, `trening-${t.id}.yaml`), yaml(t, mapa));
  seznam.push(t.id);
}
writeFileSync(join(IZHOD, "seznam.txt"), seznam.join("\n") + "\n");
console.log("treningov:", seznam.length);
