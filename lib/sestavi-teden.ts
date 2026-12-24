// Podatki za orodje »Sestavi teden«: vaje (iz kazala po periodizaciji), cilji tednov priprav T1–T9 in teme pomladi P1–P13.
// Orodje v brskalniku iz datuma prepozna obdobje, iz urnika določi MD-oznake in za vsak termin sestavi trening iz naših vaj.
import { treningi } from "./treningi.ts";
import { kazaloVaj, STEBRI } from "./vaje-po-periodizaciji.ts";
import { NALOGE_TEDNOV, CILJI, ZACETKI_TEDNOV } from "./svetovalec-priprav.ts";
import { KBZ_VAJE } from "./kondicija-brez-zoge.ts";

export type VajaST = { n: string; h: string; o: string; t: string; md: string; d: "u" | "g" | "z" | "v" | "k"; m: number; p: string[] };
export type TedenST = { t: string; zac: string; naslov: string; cilj: string; faza: string; g: string[]; pp: string[]; ne: string[]; izogibaj: string[]; obvezno: string[] };

const minute = (s: string) => { const m = s.match(/(\d+)'?\s*[–-]\s*(\d+)'?/); return m ? Math.max(3, +m[2] - +m[1]) : 0; };

export function vajeST(): VajaST[] {
  return kazaloVaj().map((k) => ({
    n: k.naslov, h: k.href, o: k.obdobje, t: k.teden, md: k.md,
    d: k.del === "uvodni del" ? "u" : k.del === "zaključni del" ? "z" : k.del === "vratarji" ? "v" : k.del === "kondicijski blok" ? "k" : "g",
    m: k.del === "vratarji" ? 0 : minute(k.minute) || +(k.minute.match(/≈\s*(\d+)/)?.[1] ?? 18), p: k.pod,
  }));
}

export function tedniPriprav(): TedenST[] {
  return NALOGE_TEDNOV.map((n, i) => {
    const z = (s: string) => CILJI.filter((c) => c.status[i] === s).map((c) => (c.id === "specialna" ? "male-igre" : c.id));
    return { t: n.t, zac: ZACETKI_TEDNOV[i], naslov: n.naslov, cilj: n.cilj, faza: n.faza, g: z("G"), pp: z("P"), ne: z("N"), izogibaj: n.izogibaj, obvezno: n.obvezno };
  });
}

/** Pomlad P1–P13: tema iz naših treningov, podsegmenti po vzorcih kazala. */
export function tedniPomladi(): TedenST[] {
  const out: TedenST[] = [];
  for (let i = 1; i <= 13; i++) {
    const tr = treningi.find((t) => t.id >= "2027-03-14" && new RegExp(`· P${i} ·`).test(t.sklop ?? ""));
    const tema = tr?.sklop?.replace(/^.*?· P\d+ · /, "") ?? "";
    const d = new Date(Date.UTC(2027, 2, 15 + 7 * (i - 1)));
    const g = STEBRI.flatMap((s) => s.pod.filter((p) => s.id !== "kondicija" && p.id !== "igra" && p.vzorec.test(tema)).map((p) => p.id));
    out.push({ t: `P${i}`, zac: d.toISOString().slice(0, 10), naslov: tema, cilj: "", faza: "tekmovalno", g: g.length ? g : ["podaja"], pp: [], ne: [], izogibaj: [], obvezno: [] });
  }
  return out;
}

/** Pripravljeni treningi po datumu (da orodje najprej ponudi že izdelan trening). */
export function pripravljeni(): Record<string, string> {
  const o: Record<string, string> = {};
  for (const t of treningi) if (/^\d{4}-\d\d-\d\d$/.test(t.id)) o[t.id] = t.tema ?? t.sklop ?? "";
  return o;
}

export const DNEVI_TESTOV: Record<string, string> = {
  "2027-01-11": "30-15 IFT", "2027-01-14": "šprint 10/30 m in CMJ", "2027-03-01": "30-15 IFT", "2027-03-04": "šprint 10/30 m in CMJ",
};

export const IMENA_POD: Record<string, string> = Object.fromEntries(STEBRI.flatMap((s) => s.pod.map((p) => [p.id, p.naslov])));

/** Kondicijski bloki brez žoge za orodje: kdaj (tedni, MD), koliko minut in odmerek po tednih. */
export function blokiST(hrefIndeks: (h: string) => number) {
  return KBZ_VAJE.map((k) => ({
    i: hrefIndeks(`/priprave#${k.id}`), n: k.naslov, b: k.blok, tedni: k.tedni, md: k.md, m: k.minute, nikoli: k.nikoli ?? "",
    odm: Object.fromEntries(k.tedni.map((t) => { const n = +t.slice(1); const o = k.odmerki.find(([r]) => r.split(/[–,]\s*/).some((x, _i, a) => x === t) || (/T(\d)–T(\d)/.test(r) && n >= +r.match(/T(\d)–T(\d)/)![1] && n <= +r.match(/T(\d)–T(\d)/)![2])); return [t, o ? o[1] : ""]; })),
  }));
}
