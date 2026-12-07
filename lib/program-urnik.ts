// Prilagoditev 8 treningov štiritedenskega programa (Third Man & Triangle Play + Elite Tactical Development)
// dejanskemu tedenskemu urniku U-15: torek 16:50–18:00 (70 min, MD-4), sreda 19:45–21:00 (75 min, MD-3),
// petek 18:00–19:00 (60 min, MD-1 – ostane kratek trening pred tekmo, ni del programa), sobota tekma.
// Izvorni program predvideva 90 min; tu so trajanja vaj, intervali in rotacije skrajšani na termin.
import type { Trening } from "./treningi.ts";

type Termin = { dan: string; ura: string; md: string; trajanje: number; intenzivnost: string };

export const TERMIN_TOREK: Termin = { dan: "torek", ura: "16:50–18:00", md: "MD-4", trajanje: 70, intenzivnost: "visoka obremenitev, sRPE 6–7" };
export const TERMIN_SREDA: Termin = { dan: "sreda", ura: "19:45–21:00", md: "MD-3", trajanje: 75, intenzivnost: "srednje visoka obremenitev, sRPE 5–6" };

/** Za vsako vajo: trajanje v minutah in (po potrebi) novi intervali / rotacije. */
type Vaja = [minute: number, intervali?: string, rotacije?: string];

const NACRT: Record<string, { termin: Termin; vaje: Vaja[]; zamenjave?: [RegExp, string][]; brezOpombe?: boolean }> = {
  // Samostojna predloga »Third Man & Positional Play« (5. 12.): prilagojena najkrajšemu glavnemu terminu (torek, 70 min).
  "predloga-tretji-igralec": {
    termin: TERMIN_TOREK,
    brezOpombe: true, // opomba je v posebnostih namesto »popravka časa« – PDF ostane na 4 straneh
    vaje: [
      [12, "2 min razlaga + 3 × 3 min, 30 s aktivnega odmora (12 min)."],
      [11, "1 min razlaga + 4 × 2 min, 30 s odmora (11 min z menjavami)."],
      [17, "1 min razlaga + 3 × 4 min, 1 min odmora z vprašanji (17 min z menjavami)."],
      [18, "3 × 5 min, 1 min odmora (18 min z menjavami)."],
      [9, "2 × 4 min, 1 min odmora (9 min)."],
      [3, "3 min: lahek tek in hoja, kratek pogovor."],
    ],
    zamenjave: [
      [/Popravek časa: v načrtu je vsota 80 min[^"]*/g, "Po urniku 70 min (torek, MD-4); izvorno 90 min. Vaji 3 in 4 ostaneta glavni del (35 min). Sreda (75 min): zaključni igri +5 min."],
      [/Termin določimo po tedenskem urniku \(zavihek Urnik\)\. 90 min z vajama 3 in 4 \(42 min visoke intenzivnosti\) sodi na MD-4 ali MD-3, ne na MD-1\./g, "Termin po tedenskem urniku: torek 16:50–18:00 (MD-4, 70 min) ali sreda 19:45–21:00 (MD-3, 75 min), nikoli petek (MD-1)."],
    ],
  },
  "program-trikotniki-1": {
    termin: TERMIN_TOREK,
    vaje: [
      [10, "Mobilnost z žogo, podajalni vzorci in 3 × 10 m pospešek."],
      [10, "2 × 4 min, 30 s odmora."],
      [12, "2 × 5 min, 1 min odmora."],
      [12, "4 serije × 2 min, 45 s odmora.", "Menjava branilcev po vsaki seriji."],
      [16, "3 × 4 min, 1 min odmora.", "Po vsaki seriji 4 igralci zamenjajo tehnično postajo; jokerji v polje po 2 serijah."],
      [7, "Neprekinjeno, nova akcija vsakih ~20 s na postajo."],
      [3],
    ],
    zamenjave: [[/4–5 zaključkov na igralca v 12 min je izvedljivo le s 4 goli – z 2 goloma je realno ~2 na igralca\./g, "V 7 min sta s 4 goli realna 2–3 zaključka na igralca, z 2 goloma 1–2."]],
  },
  "program-trikotniki-2": {
    termin: TERMIN_SREDA,
    vaje: [
      [10, "Mobilnost z žogo, podajalni vzorci in 3 × 10 m pospešek."],
      [12, "2 × 2,5 min 3v0 + 2 × 3 min 3v1, 30 s odmora."],
      [12, "4 serije × 2 min, 45 s odmora."],
      [18, "2 × 8 min, 1 min menjave.", "Po 9 min ena ekipa (8) + 2 nevtralna zamenjata postajo."],
      [15, "3 × 4 min, 1 min odmora.", "Menjava nasprotnikov po vsaki seriji."],
      [5, "Neprekinjeno, nova akcija vsakih ~20 s na postajo."],
      [3],
    ],
    zamenjave: [[/menjava po 10 min/g, "menjava po 9 min"]],
  },
  "predloga-central-overload": {
    termin: TERMIN_TOREK,
    vaje: [
      [10, "Mobilnost z žogo, podajalni vzorci, 3 × 10 m pospešek."],
      [10, "2 × 4 min, 30 s odmora."],
      [12, "3 × 3 min, 45 s odmora."],
      [15, "3 × 4,5 min (po ena serija na postaji), 30 s menjave."],
      [12, "3 × 3,5 min, 45 s odmora.", "Po 2 serijah ena ekipa (8) + 2 nevtralna zamenjata postajo."],
      [8, "2 seriji po 3,5 min, 1 min odmora."],
      [3],
    ],
    zamenjave: [[/Blok 39′–54′/g, "Blok 32′–47′"], [/menjava po 10 min/g, "menjava po 2 serijah"]],
  },
  "program-co-4": {
    termin: TERMIN_SREDA,
    vaje: [
      [10, "Mobilnost z žogo, podajalni vzorci, 3 × 10 m pospešek."],
      [12, "3 × 3 min, 45 s odmora.", "Branilci po vsaki seriji; napadalci po 2 serijah menjajo vlogi osmic in 9."],
      [12, "3 × 3 min, 1 min odmora."],
      [16, "2 × 7 min, 2 min menjave.", "Po 7 min ena ekipa (8) + 2 nevtralna zamenjata postajo."],
      [10, "2 seriji po 4 min, 1 min odmora."],
      [12, "3 × 3 min, 1 min odmora.", "Po 2 serijah menjava igrišč (3 igralci iz vsake ekipe)."],
      [3],
    ],
    zamenjave: [[/menjava po 10 min/g, "menjava po 7 min"]],
  },
  "program-trikotniki-3": {
    termin: TERMIN_TOREK,
    vaje: [
      [10, "Mobilnost z žogo, podajalni vzorci in 3 × 10 m pospešek."],
      [12, "3 × 3 min, 45 s odmora."],
      [12, "3 × 3 min, 45 s odmora."],
      [15, "3 × 4 min, 1 min odmora."],
      [13, "3 × 3,5 min, 1 min odmora."],
      [5, "Neprekinjeno, nova akcija vsakih ~20 s na postajo."],
      [3],
    ],
  },
  "program-co-6": {
    termin: TERMIN_SREDA,
    vaje: [
      [10, "Mobilnost z žogo, podajalni vzorci, 3 × 10 m pospešek."],
      [12, "4 serije × 2 min, 45 s odmora."],
      [12, "3 × 3 min, 1 min odmora."],
      [16, "2 × 7 min, 2 min menjave.", "Po 7 min skupini zamenjata igrišči."],
      [12, "3 × 3 min, 1 min odmora."],
      [10, "4 min 3v2 + 4 min 4v3, 1 min odmora.", "Napadalci postanejo branilci naslednjega vala; po polovici časa 4v3."],
      [3],
    ],
  },
  "program-co-7": {
    termin: TERMIN_TOREK,
    vaje: [
      [10, "Mobilnost z žogo, podajalni vzorci, 3 × 10 m pospešek."],
      [15, "3 × 4,5 min (po ena na postaji), 30 s menjave.", "Postaje se zamenjajo po 4,5 min (A → B → C)."],
      [16, "2 × 7 min, 2 min menjave.", "Po 7 min 8 igralcev zamenja postajo."],
      [12, "3 × 3 min, 1 min odmora; branilci se zamenjajo vsako serijo."],
      [14, "2 × 6 min, 1 min menjave strani."],
      [3],
    ],
    zamenjave: [[/z rotacijo po 6 min namesto 8–10 min, da v 18 min/g, "z rotacijo po 4,5 min namesto 8–10 min, da v 15 min"], [/menjava po 9 min/g, "menjava po 7 min"]],
  },
  "program-trikotniki-4": {
    termin: TERMIN_SREDA,
    vaje: [
      [10, "Mobilnost z žogo, podajalni vzorci in 3 × 10 m pospešek."],
      [10, "2 × 4 min, 30 s odmora."],
      [12, "3 × 3 min, 45 s odmora."],
      [16, "2 × 7 min, 2 min menjave.", "Po 7 min 8 igralcev zamenja postajo."],
      [16, "3 × 4 min, 1 min odmora."],
      [8, "Neprekinjeno, nova akcija vsakih ~20 s na postajo."],
      [3],
    ],
    zamenjave: [[/menjava po 9 min/g, "menjava po 7 min"]],
  },
};

/** Oznaka termina za kartice programa, npr. »torek 16:50–18:00 · MD-4 · 70 min«. */
export function terminTreninga(id: string): string | undefined {
  const n = NACRT[id];
  return n && `${n.termin.dan} ${n.termin.ura} · ${n.termin.md} · ${n.termin.trajanje} min`;
}

/** Trening iz programa prilagodi terminu v urniku (trajanje vaj, intervali, rotacije, ura, obremenitev). */
export function poUrniku(t: Trening): Trening {
  const n = NACRT[t.id];
  if (!n) return t;
  if (n.vaje.length !== t.vaje.length) throw new Error(`${t.id}: ${t.vaje.length} vaj, načrt urnika ima ${n.vaje.length}`);
  const { termin } = n;
  let min = 0;
  const vaje = t.vaje.map((v, i) => {
    const [trajanje, intervali, rotacije] = n.vaje[i];
    const zacetek = `${min}′`;
    min += trajanje;
    return { ...v, zacetek, konec: `${min}′`, ...(intervali && { intervali }), ...(rotacije && { rotacije }) };
  });
  if (min !== termin.trajanje) throw new Error(`${t.id}: vaje trajajo ${min} min, termin ${termin.trajanje} min`);
  const posebnosti = t.posebnosti;
  const prilagojen: Trening = {
    ...t,
    ura: `${termin.dan[0].toUpperCase() + termin.dan.slice(1)} ${termin.ura} (${termin.md})`,
    trajanje: termin.trajanje,
    vaje,
    predpostavke: t.predpostavke.map((p) => p.replace(/Predloga brez datuma – termin po Urniku; MD-4 ali MD-3 \(ne MD-1\)\./, `Termin po tedenskem urniku: ${termin.dan} ${termin.ura} (${termin.md}).`)),
    posebnosti: n.brezOpombe ? posebnosti : [
      `Po urniku: ${termin.dan} ${termin.ura} (${termin.md}, ${termin.trajanje} min). Izvorni program predvideva 90 min – vaje so skrajšane (manj serij), vsebine in vrstni red ostanejo.`,
      ...posebnosti,
    ],
    kontrolaKakovosti: t.kontrolaKakovosti.map((k) => (k.kriterij === "Obremenitev" ? { ...k, cilj: `${termin.trajanje} min, ${termin.md} (${termin.dan}); ${termin.intenzivnost}.` } : k)),
  };
  // Besedilne zamenjave (npr. »menjava po 10 min«) v vseh poljih treninga, tudi v opombah diagramov.
  if (!n.zamenjave) return prilagojen;
  let json = JSON.stringify(prilagojen);
  for (const [re, nov] of n.zamenjave) json = json.replace(re, nov);
  return JSON.parse(json);
}
