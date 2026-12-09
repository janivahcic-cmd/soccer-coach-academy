// Vsi treningi sezone 2026/27, razvrščeni po periodizaciji: obdobje → mezocikel → teden (mikrocikel) → trening.
// Viri: lib/treningi.ts (podrobni treningi), lib/arhiv.ts (pretekli PDF-ji), lib/priprave.ts (mezocikli in tedni zimskih priprav),
// lib/tekme.ts (tekme). Brez imen igralcev.

import { treningi } from "./treningi.ts";
import { arhivTreningov, ARHIV_TEDNI } from "./arhiv.ts";
import { mezocikli, tedni as tedniPriprav, odmor } from "./priprave.ts";
import { koledarTekem } from "./tekme.ts";
import { MEZOCIKLI_POMLAD, tedniPomlad, type NacrtTreninga } from "./sezona-pomlad.ts";

export type VnosTreninga = {
  datum: string; // ISO
  oznaka: string; // MD, teden …
  tema: string;
  href: string;
  vrsta: "trening" | "pdf";
  trajanje?: number;
};

export type TedenPer = {
  ponedeljek: string; // ISO
  naslov: string;
  fokus?: string;
  obremenitev?: number; // % ciljne tekmovalne tedenske obremenitve
  tekme: string[];
  treningi: VnosTreninga[];
  nacrt?: NacrtTreninga[];
  merilo?: string;
  posebnost?: string;
  osnova?: { id: string; oznaka: string }[];
};

export type Mezo = { naslov: string; cilj: string; tedni: TedenPer[]; nacrti?: { obdobje: string; tema: string; href: string }[] };

export type Obdobje = {
  id: string;
  naslov: string;
  od: string;
  do: string;
  barva: string;
  cilj: string;
  mezocikli: Mezo[];
  opomba?: string;
};

const iso = (d: Date) => d.toISOString().slice(0, 10);
const dan = (s: string) => new Date(s + "T12:00:00Z");
export const ponedeljek = (s: string) => {
  const d = dan(s);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return iso(d);
};
const plus = (s: string, n: number) => {
  const d = dan(s);
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
};
export const kratko = (s: string) => {
  const [, m, d] = s.split("-");
  return `${Number(d)}. ${Number(m)}.`;
};
const razpon = (pon: string) => `${kratko(pon)} – ${kratko(plus(pon, 6))}`;

// Vsi datirani treningi (podrobni + arhiv PDF).
const vsi: VnosTreninga[] = [
  ...treningi
    .filter((t) => /^\d{4}-\d{2}-\d{2}$/.test(t.id))
    .map((t) => ({
      datum: t.id,
      oznaka: (t.datum.match(/\(([^)]*)\)/)?.[1] ?? t.datum.split(",")[0]).trim(),
      tema: t.tema,
      href: `/treningi/${t.id}`,
      vrsta: "trening" as const,
      trajanje: t.trajanje,
    })),
  ...arhivTreningov.map((a) => ({
    datum: a.datum,
    oznaka: [a.dan, a.oznaka].filter(Boolean).join(" · "),
    tema: a.tema,
    href: a.pdf,
    vrsta: "pdf" as const,
    trajanje: a.trajanje,
  })),
].sort((a, b) => a.datum.localeCompare(b.datum));

const tekmeTedna = (pon: string) =>
  koledarTekem
    .filter((t) => ponedeljek(t.datum) === pon)
    .map((t) => `${kratko(t.datum)} ${t.domaci} – ${t.gostje}${t.rezultat ? ` ${t.rezultat}` : ""}`);

/** Tedni od-do (ISO), z dodanimi treningi; prazne tedne izpusti, razen če je keep. */
function tedniMed(od: string, doo: string, opis?: (pon: string, i: number) => Partial<TedenPer>, keep = false): TedenPer[] {
  const out: TedenPer[] = [];
  let i = 0;
  for (let pon = ponedeljek(od); pon <= doo; pon = plus(pon, 7), i++) {
    const tr = vsi.filter((t) => t.datum >= od && t.datum <= doo && ponedeljek(t.datum) === pon);
    const tk = tekmeTedna(pon);
    const extra = opis?.(pon, i) ?? {};
    if (!tr.length && !tk.length && !keep && !extra.fokus) continue;
    out.push({ ponedeljek: pon, naslov: razpon(pon), tekme: tk, treningi: tr, ...extra });
  }
  return out;
}

const PRED = ["Prilagoditev", "Obseg", "Intenzivnost", "Specifičnost", "Izostritev"];
const predsezonskiNacrti = ARHIV_TEDNI[0]?.tedni ?? [];
const blokSezone = ARHIV_TEDNI[1]?.tedni ?? [];
const dejanskiNacrti = ARHIV_TEDNI[2]?.tedni ?? [];

export const OBDOBJA: Obdobje[] = [
  {
    id: "predsezona",
    naslov: "1. Pripravljalno obdobje – predsezona",
    od: "2026-08-03",
    do: "2026-09-06",
    barva: "emerald",
    cilj: "Aerobna baza z žogo, tehnika in dvoboji, nato vse več intenzivnosti in specifičnosti do prvih prvenstvenih tekem.",
    mezocikli: [
      {
        naslov: "Mezocikel P – 5 tednov (prilagoditev → izostritev)",
        cilj: "Postopno: teden 1 prilagoditev, 2 obseg, 3 intenzivnost, 4 specifičnost, 5 izostritev.",
        tedni: tedniMed("2026-08-03", "2026-09-06", (_p, i) => ({ fokus: PRED[i] ? `Teden ${i + 1} – ${PRED[i].toLowerCase()}` : undefined }), true),
        nacrti: predsezonskiNacrti,
      },
    ],
  },
  {
    id: "jesen",
    naslov: "2. Tekmovalno obdobje – jesenski del",
    od: "2026-09-07",
    do: "2026-11-22",
    barva: "sky",
    cilj: "Tedenski mikrocikel MD-4 … MD-1 s tematskim blokom (T1–T11): gradnja, prehod skozi linije, reakcija ob izgubi, protinapad, zaključek.",
    mezocikli: [
      {
        naslov: "Mezocikel J1 – september (gradnja in globina)",
        cilj: "Uvod v tekmovalni ritem, obračanje in prvi dotik naprej, vratar kot 11. igralec, tretji igralec.",
        tedni: tedniMed("2026-09-07", "2026-10-04"),
        nacrti: [...blokSezone.slice(0, 4), ...dejanskiNacrti.filter((t) => !t.obdobje.startsWith("okt"))],
      },
      {
        naslov: "Mezocikel J2 – oktober (prehodi in premoči)",
        cilj: "5 s po izgubi, protinapad v 8 s, premoči 3v2 / 4v3, obrambna tranzicija in kompaktnost.",
        tedni: tedniMed("2026-10-05", "2026-11-01"),
        nacrti: [...blokSezone.slice(4, 8), ...dejanskiNacrti.filter((t) => t.obdobje.startsWith("okt"))],
      },
      {
        naslov: "Mezocikel J3 – november (zaključna tretjina)",
        cilj: "Centri in zasedba kazenskega prostora, napad na nizki blok, ostrina zaključka in standardne situacije.",
        tedni: tedniMed("2026-11-02", "2026-11-22"),
        nacrti: blokSezone.slice(8),
      },
    ],
  },
  {
    id: "zimska-liga",
    naslov: "3. Zimska liga in prehodno obdobje",
    od: "2026-11-23",
    do: "2027-01-10",
    barva: "amber",
    cilj: "Zimska liga ob prioriteti 1 (posest in napredovanje), nato aktivni odmor in samostojni program pred pripravami.",
    mezocikli: [
      {
        naslov: "Mezocikel Z – december (zimska liga, prioriteta 1)",
        cilj: "Racionalna posest, individualna prednost, pozicijska igra in vertikalno napredovanje; teden 14.–20. 12. tema A1 ↔ protitema D3.",
        tedni: tedniMed("2026-11-23", "2026-12-18"),
      },
      {
        naslov: "Prehodno obdobje – odmor (19. 12. – 10. 1.)",
        cilj: odmor.map((t) => `${t.teden} (${t.datumi}): ${t.cilj}`).join(" "),
        tedni: [],
      },
    ],
    opomba: "Program odmora po dnevih je na strani Priprave → Odmor.",
  },
  {
    id: "zimske-priprave",
    naslov: "4. Pripravljalno obdobje – zimske priprave",
    od: "2027-01-11",
    do: "2027-03-13",
    barva: "violet",
    cilj: "9 tednov v 3 mezociklih; vrh forme za prvo prvenstveno tekmo 13. 3. 2027.",
    mezocikli: mezocikli.map((m) => ({
      naslov: `Mezocikel ${m.st} – ${m.naslov} · ${m.tedni}`,
      cilj: m.cilj,
      tedni: tedniPriprav
        .filter((t) => t.mezocikel === m.st)
        .map((t) => {
          const pon = plus("2027-01-11", (t.st - 1) * 7);
          return {
            ponedeljek: pon,
            naslov: `T${t.st} · ${t.datumi}`,
            fokus: `${t.fokusTelesni} · ${t.fokusNogomet}`,
            obremenitev: t.obremenitev,
            tekme: [t.tekma, ...tekmeTedna(pon)],
            treningi: vsi.filter((x) => ponedeljek(x.datum) === pon),
          };
        }),
    })),
  },
  {
    id: "pomlad",
    naslov: "5. Tekmovalno obdobje – spomladanski del",
    od: "2027-03-13",
    do: "2027-06-12",
    barva: "rose",
    cilj: "Prvenstvo od 13. 3. 2027 (13 tednov P1–P13, predvideno do 12. 6.): tedenski mikrocikel torek MD-4 · sreda MD-3 · petek MD-1 · sobota tekma. Vsak teden ima temo v napadu, protitemo v obrambi in merilo, ki ga preverimo na tekmi. Nasprotniki: še zberi.",
    mezocikli: MEZOCIKLI_POMLAD.map((m) => ({
      naslov: `Mezocikel S${m.st} – ${m.naslov} · ${m.tedni}`,
      cilj: m.cilj,
      tedni: tedniPomlad
        .filter((t) => t.mezocikel === m.st)
        .map((t) => ({
          ponedeljek: t.od,
          naslov: `P${t.st} · ${razpon(t.od)}`,
          fokus: `Napad: ${t.tema} · Obramba/prehod: ${t.protitema} · Telesno: ${t.telesno}`,
          obremenitev: t.obremenitev,
          tekme: [t.tekma, ...tekmeTedna(t.od)],
          treningi: vsi.filter((x) => ponedeljek(x.datum) === t.od),
          nacrt: t.treningi,
          merilo: t.merilo,
          posebnost: t.posebnost,
          osnova: t.osnova,
        })),
    })),
  },
];

/** Treningi brez datuma (predloge in programi) – uporabni v kateremkoli obdobju. */
export const BREZ_DATUMA = treningi
  .filter((t) => !/^\d{4}-\d{2}-\d{2}$/.test(t.id))
  .map((t) => ({ id: t.id, sklop: t.sklop ?? "", tema: t.tema, trajanje: t.trajanje }));

export const SKUPAJ = vsi.length;
