// Revidiran koledar priprav 2027: 4 enote na teden (pon A, tor B, čet C, sob D). Treningi so prestavljeni na nove datume
// (id = datum), treningi, ki niso v revidiranem tednu, so v rezervi (id »rezerva-<prejšnji datum>«, brez termina).
import type { Trening } from "./treningi.ts";

const DAN = ["Nedelja", "Ponedeljek", "Torek", "Sreda", "Četrtek", "Petek", "Sobota"];
const ENOTA: Record<number, string> = { 1: "A – moč in tehnika", 2: "B – glavni taktični dražljaj", 4: "C – hitrost/moč + igra", 6: "D – kontrolirana igra" };
const dt = (iso: string) => new Date(iso + "T12:00:00Z");
const kr = (iso: string) => { const d = dt(iso); return `${d.getUTCDate()}. ${d.getUTCMonth() + 1}.`; };

export function revidirajDatume(treningi: Trening[]) {
  for (const t of treningi) {
    const tm = t.sklop?.match(/T(\d)/)?.[1];
    if (!tm || !t.sklop?.startsWith("Priprave")) continue;
    const rez = t.id.match(/^rezerva-(\d{4}-\d\d-\d\d)/);
    if (rez) {
      t.datum = `Rezerva – brez termina (prej ${DAN[dt(rez[1]).getUTCDay()].toLowerCase()} ${kr(rez[1])}, T${tm})`;
      t.sklop = `Priprave · T${tm} · rezerva`;
      continue;
    }
    const m = t.id.match(/^(2027-\d\d-\d\d)/);
    if (!m || m[1] > "2027-03-13") continue;
    const d = dt(m[1]), wd = d.getUTCDay();
    const enota = m[1] === "2027-03-12" ? "kratka aktivacija pred tekmo, neobvezno" : ENOTA[wd] ?? "";
    t.datum = `${DAN[wd]}, ${d.getUTCDate()}. ${d.getUTCMonth() + 1}. 2027 (T${tm} · ${enota}, predlog)`;
    t.sklop = `Priprave · T${tm}`;
  }
}

/** Kratek datum iz id treninga (»13. 1.«); rezervni trening: »13. 1. – rezerva«. */
export function dmId(id = "") {
  const r = id.startsWith("rezerva-"), x = id.replace(/^rezerva-/, "");
  if (!/^\d{4}-\d\d-\d\d/.test(x)) return id;
  return `${Number(x.slice(8, 10))}. ${Number(x.slice(5, 7))}.${r ? " – rezerva" : ""}`;
}
