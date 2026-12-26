// Treningi NK Ljubljana U-15 (faza DESIGN).
// Struktura treninga in vaje po MASTER PROMPTU 8.2 (pogl. 8, 9, 24); starejši treningi so dopolnjeni v lib/treningi-82.ts.
// Diagrami so podatki (enote = metri), izriše jih komponenta TaktičniDiagram.

import { dopolniStandard } from "./vaje-standard.ts";
import { dopolnitve82, prehodi82, type Dopolnitev } from "./treningi-82.ts";
import { DOPOLNITVE_KAKOVOST } from "./diagrami-kakovost.ts";
import { treningiModelIgre } from "./treningi-model-igre.ts";
import { treningiRazbremenitev } from "./treningi-razbremenitev.ts";
import { treningiT9 } from "./treningi-t9.ts";
import { trening20261208 } from "./trening-2026-12-08.ts";
import { trening20261211 } from "./trening-2026-12-11.ts";
import { treningTretjiIgralec } from "./trening-tretji-igralec.ts";
import { treningPozicijskaIgra } from "./trening-pozicijska-igra.ts";
import { treningVisokPritisk } from "./trening-visok-pritisk.ts";
import { treningHitrost, uskladitevHitrosti } from "./hitrost-priprave.ts";
import { uporabiPoudarke } from "./poudarki-priprave.ts";
import { uporabiOgrevanje } from "./ogrevanje.ts";
import { trening20261215, trening20261217 } from "./teden-2026-12-14.ts";
import { treningiProgram } from "./program-trikotniki.ts";
import { treningCentralOverload } from "./trening-central-overload.ts";
import { treningiCO } from "./treningi-co.ts";
import { trening20261209 } from "./trening-2026-12-09.ts";
import { treningiPomlad } from "./treningi-pomlad.ts";
import { P343_VAJE } from "./proti-343.ts";
import { TV_VAJE } from "./vaje-tekmovalne.ts";
import { VAJA_ZN_1, VAJA_ZN_2 } from "./izhod-zunaj-notri.ts";
import { VAJA_KR_3 } from "./hitra-krila.ts";
import { treningiT1 } from "./teden-t1.ts";
import { vstaviKondicijoFaza1 } from "./kondicija-faza1.ts";
import { vstaviVajeKvadrat } from "./vaje-kvadrat.ts";
import { vstaviIgreSituacijske } from "./igre-situacijske.ts";
import { vstaviIgrePaket2 } from "./igre-paket-2.ts";
import { vstaviVajePaket4 } from "./vaje-paket-4.ts";
import { vstaviVajePaket3 } from "./vaje-paket-3.ts";
import { urediPriprave } from "./uredi-priprave.ts";
import { uskladiOgrevanja, type RubrikaOgrevanja } from "./ogrevanje-rubrika.ts";
import { treningiT1B } from "./teden-t1b.ts";
import { treningiT2B } from "./teden-t2b.ts";
import { treningiPriprave31 } from "./priprave-31.ts";
import { vstaviUcniCikel } from "./cikel-priprave.ts";
import { vstaviProtiGolu } from "./cikel-pomlad.ts";
import { vstaviNoveVaje } from "./vstavki-nove.ts";
import { vstaviLestvico } from "./vstavki-lestvica.ts";
import { dopolniKakovost } from "./dopolni-kakovost.ts";
import { revidirajDatume } from "./revidirani-datumi.ts";

export type Tocka = { x: number; y: number };

export type DiagramIgralec = Tocka & {
  ekipa: "A" | "B" | "N" | "GK";
  oznaka?: string;
};

export type DiagramPuscica = {
  od: Tocka;
  do: Tocka;
  vrsta: "podaja" | "tek" | "vodenje";
  oznaka?: string;
};

export type Diagram = {
  naslov: string;
  sirina: number; // m (vodoravno)
  visina: number; // m (navpično)
  cone?: { x: number; y: number; s: number; v: number; oznaka?: string; poudarjena?: boolean }[];
  goli?: { x: number; y: number; navpicen: boolean; velikost: number }[];
  stozci?: Tocka[];
  zoge?: Tocka[];
  igralci: DiagramIgralec[];
  puscice?: DiagramPuscica[];
  legenda?: string[];
};

export type Vaja = {
  st: number;
  naslov: string;
  zacetek: string;
  konec: string;
  // Struktura vaje – MASTER PROMPT 7.0, pogl. 6 → 8.2, pogl. 9 (številka elementa v oklepaju).
  cilj: string; // (1) glavni taktični in tehnični cilj
  prostor: string;
  igralci: string;
  oprema: string[];
  potek: string[];
  pravila: string[];
  poudarki: string[];
  principi: string[]; // kode modela igre
  progresija: string[];
  regresija: string[];
  povezavaSTekmo: string;
  diagram?: Diagram;
  /** (2) Kognitivni in individualni cilj – kaj igralec zazna in odloči. */
  kognitivniCilj?: string;
  /** (6) Delovni intervali in odmori, npr. "3 × 4 min / 1 min". */
  intervali?: string;
  /** (8) Rotacije in menjave vlog. */
  rotacije?: string;
  /** (11) A/B/C prilagoditve (A Performance, B Development, C Foundation). */
  abc?: { A: string; B: string; C: string };
  /** (13) Merila za vrednotenje uspešnosti (opazljiva, merljiva). */
  merila?: string[];
  // --- MASTER PROMPT 8.2, pogl. 8 in 9 ---
  /** Del treninga (8.2, pogl. 8): uvodni, glavni ali zaključni. */
  del?: "uvodni" | "glavni" | "zakljucni";
  /** (9.6) Začetni položaji igralcev. */
  zacetniPolozaji?: string;
  /** (9.7) Vloge igralcev. */
  vloge?: string;
  /** Kako izvajamo – korak za korakom (postavitev, začetek, potek, menjave, konec). */
  izvedba?: string[];
  /** (9.13–14) Najpogostejše napake in konkretni popravki. */
  napake?: { napaka: string; popravek: string }[];
};

export const DELI_TRENINGA: Record<NonNullable<Vaja["del"]>, string> = {
  uvodni: "Uvodni del",
  glavni: "Glavni del",
  zakljucni: "Zaključni del",
};

/** Tri obvezna učna izida (MASTER PROMPT 8.2, pogl. 24). */
export type UcniIzidi = {
  /** KAJ se mora igralec naučiti? */
  kaj: string;
  /** KAKŠNO ODLOČITEV mora izboljšati? */
  odlocitev: string;
  /** KAKO bomo preverili prenos v tekmo? */
  prenos: string;
};

export type Trening = {
  id: string;
  /** Sklop, npr. "Priprave · T1". */
  sklop?: string;
  datum: string;
  ura: string;
  trajanje: number; // min
  lokacija: string;
  vreme: string;
  igralci: string;
  prioriteta: number; // rang iz lib/prioritete.ts
  tema: string;
  ciljTreninga: string;
  predpostavke: string[];
  posebnosti: string[];
  vaje: Vaja[];
  kontrolaKakovosti: { kriterij: string; cilj: string }[];
  /** Vzporedni program za vratarje (trener vratarjev). */
  vratarji?: string[];
  /** Trije učni izidi (8.2, pogl. 24). */
  ucniIzidi?: UcniIzidi;
  /** Trenerjeva formulacija glavnega igralnega problema (8.3, korak 2) – nadomesti samodejno izpeljavo. */
  problem?: string;
  /** Ocena izvedbe principov po treningu (1 = nezadostno, 2 = v razvoju, 3 = dobro). */
  ocenjevanje?: string[];
  /** Lestvica ocenjevanja: 3 (privzeto, 1–3) ali 5 (1 nezadostno, 3 delno uspešno, 5 dosledno in kakovostno). */
  ocenaDo?: 3 | 5;
  /** Rubrika »Ogrevanje« (zaporedje A/B/C po datumu in periodizaciji, 4 deli s časi). */
  ogrevanje?: RubrikaOgrevanja;
};

/** Kontrola časa (8.2, pogl. 8 in 26): vaje si sledijo brez lukenj in se seštejejo v trajanje treninga. */
export function preveriCas(t: Trening): string[] {
  // "18:05" (ura) ali "45'" (minuta treninga)
  const min = (h: string) => (h.includes(":") ? h.split(":").map(Number).reduce((a, b) => a * 60 + b) : parseInt(h, 10));
  const napake: string[] = [];
  for (let i = 1; i < t.vaje.length; i++) {
    if (t.vaje[i].zacetek !== t.vaje[i - 1].konec) napake.push(`vaja ${t.vaje[i].st} se začne ${t.vaje[i].zacetek}, prejšnja se konča ${t.vaje[i - 1].konec}`);
  }
  const vsota = t.vaje.reduce((s, v) => s + min(v.konec) - min(v.zacetek), 0);
  if (vsota !== t.trajanje) napake.push(`vsota vaj ${vsota} min ≠ trajanje ${t.trajanje} min`);
  return napake;
}

// --- Diagrami -------------------------------------------------------------

const diagramRondo: Diagram = {
  naslov: "Rondo 5v2 – ena od 5 mrež (12 × 12 m)",
  sirina: 12,
  visina: 12,
  stozci: [
    { x: 0, y: 0 }, { x: 12, y: 0 }, { x: 0, y: 12 }, { x: 12, y: 12 },
  ],
  zoge: [{ x: 1.2, y: 6 }],
  igralci: [
    { x: 0.6, y: 6, ekipa: "A", oznaka: "1" },
    { x: 6, y: 0.6, ekipa: "A", oznaka: "2" },
    { x: 11.4, y: 6, ekipa: "A", oznaka: "3" },
    { x: 9.5, y: 11.4, ekipa: "A", oznaka: "4" },
    { x: 6, y: 11.4, ekipa: "A", oznaka: "5" },
    { x: 5, y: 3.8, ekipa: "B" },
    { x: 6.5, y: 8.4, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 1.2, y: 6 }, do: { x: 10.5, y: 6 }, vrsta: "podaja", oznaka: "razcepna podaja = 1 točka" },
  ],
  legenda: ["Modri: posest (5)", "Rdeči: branilca (2)", "Razcepna podaja med branilcema = točka"],
};

const diagramIFT: Diagram = {
  naslov: "30-15 IFT – postavitev (3 vzporedne proge po 40 m na VU)",
  sirina: 46,
  visina: 49,
  cone: [
    { x: 3, y: 2, s: 3, v: 45, poudarjena: true },
    { x: 21.5, y: 2, s: 3, v: 45, poudarjena: true },
    { x: 40, y: 2, s: 3, v: 45, poudarjena: true },
    { x: 0, y: 17, s: 46, v: 0.01 },
    { x: 0, y: 32, s: 46, v: 0.01 },
  ],
  stozci: [
    { x: 3, y: 2 }, { x: 3, y: 47 }, { x: 6, y: 2 }, { x: 6, y: 47 },
    { x: 21.5, y: 2 }, { x: 21.5, y: 47 }, { x: 24.5, y: 2 }, { x: 24.5, y: 47 },
    { x: 40, y: 2 }, { x: 40, y: 47 }, { x: 43, y: 2 }, { x: 43, y: 47 },
  ],
  igralci: [
    { x: 4.5, y: 5, ekipa: "A" }, { x: 4.5, y: 9, ekipa: "A" }, { x: 4.5, y: 13, ekipa: "GK" },
    { x: 4.5, y: 20, ekipa: "B" }, { x: 4.5, y: 24, ekipa: "B" }, { x: 4.5, y: 28, ekipa: "GK" },
    { x: 4.5, y: 35, ekipa: "A" }, { x: 4.5, y: 39, ekipa: "B" }, { x: 4.5, y: 43, ekipa: "GK" },
    { x: 1, y: 9, ekipa: "N", oznaka: "T" },
    { x: 1, y: 24, ekipa: "N", oznaka: "T" },
    { x: 1, y: 39, ekipa: "N", oznaka: "T" },
  ],
  puscice: [
    { od: { x: 6, y: 5 }, do: { x: 40, y: 5 }, vrsta: "tek", oznaka: "40 m" },
    { od: { x: 40, y: 7 }, do: { x: 6, y: 7 }, vrsta: "tek" },
  ],
  legenda: [
    "Rumene cone = 3-metrske tolerančne cone na začetku, sredini (20 m) in koncu (40 m)",
    "30 s teka (po zvočnih signalih) / 15 s pasivnega odmora; začetek 8 km/h, +0,5 km/h na stopnjo",
    "Proge A, B in C, vsaka 15 m široka: 12 igralcev + 1 vratar; T = merilec, ki beleži stopnjo",
    "Igralec izpade po 3. zamudi v tolerančno cono; zapiše se zadnja v celoti opravljena stopnja (VIFT)",
  ],
};

const diagramIntervali: Diagram = {
  naslov: "Intervalni tek 15/15 po VIFT – 3 skupine (vzdolž VU)",
  sirina: 80,
  visina: 30,
  stozci: [
    { x: 62, y: 5 }, { x: 69, y: 15 }, { x: 76, y: 25 },
  ],
  igralci: [
    { x: 4, y: 5, ekipa: "A", oznaka: "1" },
    { x: 4, y: 15, ekipa: "B", oznaka: "2" },
    { x: 4, y: 25, ekipa: "N", oznaka: "3" },
  ],
  puscice: [
    { od: { x: 6, y: 5 }, do: { x: 61, y: 5 }, vrsta: "tek", oznaka: "skupina 1 · VIFT < 18 km/h → 60 m" },
    { od: { x: 6, y: 15 }, do: { x: 68, y: 15 }, vrsta: "tek", oznaka: "skupina 2 · VIFT 18–20 km/h → 67 m" },
    { od: { x: 6, y: 25 }, do: { x: 75, y: 25 }, vrsta: "tek", oznaka: "skupina 3 · VIFT > 20 km/h → 74 m" },
  ],
  legenda: [
    "15 s tek do stožca svoje skupine, 15 s odmor na mestu, nato 15 s tek nazaj",
    "Razdalja = VIFT (km/h) ÷ 3,6 × 15 s × 0,85 (85 % VIFT v T1)",
    "Start ob robu igrišča – proga je dolga do 76 m",
  ],
};

const diagramSSG3v3: Diagram = {
  naslov: "3v3 + 1 joker z vodenjem čez črto – eno od 5 igrišč (22 × 16 m)",
  sirina: 22,
  visina: 16,
  cone: [
    { x: 0, y: 0, s: 2.5, v: 16, poudarjena: true },
    { x: 19.5, y: 0, s: 2.5, v: 16, poudarjena: true },
  ],
  stozci: [
    { x: 0, y: 0 }, { x: 22, y: 0 }, { x: 0, y: 16 }, { x: 22, y: 16 },
    { x: 2.5, y: 0 }, { x: 2.5, y: 16 }, { x: 19.5, y: 0 }, { x: 19.5, y: 16 },
  ],
  zoge: [{ x: 7.8, y: 9.2 }],
  igralci: [
    { x: 7, y: 9, ekipa: "A", oznaka: "1" },
    { x: 11, y: 4, ekipa: "A", oznaka: "2" },
    { x: 14, y: 12, ekipa: "A", oznaka: "3" },
    { x: 10, y: 8, ekipa: "B" },
    { x: 13, y: 6, ekipa: "B" },
    { x: 16, y: 10, ekipa: "B" },
    { x: 11, y: 14.5, ekipa: "N", oznaka: "J" },
  ],
  puscice: [
    { od: { x: 7.8, y: 9.8 }, do: { x: 10.6, y: 14 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 11.6, y: 14 }, do: { x: 13.6, y: 12.6 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 14.6, y: 12 }, do: { x: 20.5, y: 12 }, vrsta: "vodenje", oznaka: "vodenje v cono = točka" },
  ],
  legenda: [
    "Modri napadajo desno, rdeči levo; joker (sivi) igra z ekipo v posesti",
    "Točka: vodenje žoge v nasprotnikovo končno cono (2,5 m)",
    "Ob osvojitvi žoge takoj napad v drugo smer – veliko pospeševanj in zaviranj",
  ],
};

const diagramTesti: Diagram = {
  naslov: "Testne postaje: šprint 30 m · 20 m z vodenjem in proga s 3 rezi · CMJ (VU1/2)",
  sirina: 52,
  visina: 36,
  cone: [
    { x: 4, y: 3, s: 40, v: 6, poudarjena: true },
    { x: 4, y: 14, s: 12, v: 12, oznaka: "CMJ + podaje" },
    { x: 20, y: 13, s: 28, v: 21, oznaka: "hitrost z žogo" },
  ],
  stozci: [
    { x: 5, y: 4 }, { x: 5, y: 8 }, { x: 15, y: 4 }, { x: 15, y: 8 }, { x: 25, y: 4 }, { x: 25, y: 8 }, { x: 35, y: 4 }, { x: 35, y: 8 },
    { x: 23, y: 16 }, { x: 43, y: 16 },
    { x: 28, y: 29 }, { x: 32, y: 25 }, { x: 36, y: 29 },
  ],
  zoge: [{ x: 23.6, y: 17.5 }, { x: 23.6, y: 30.4 }],
  igralci: [
    { x: 4.5, y: 6, ekipa: "A" },
    { x: 37, y: 10.5, ekipa: "N", oznaka: "T" },
    { x: 10, y: 19, ekipa: "B" },
    { x: 7, y: 23, ekipa: "N", oznaka: "T" },
    { x: 22.5, y: 18.5, ekipa: "A" },
    { x: 44.5, y: 19, ekipa: "N", oznaka: "T" },
    { x: 22.5, y: 31.5, ekipa: "A" },
    { x: 40, y: 32, ekipa: "N", oznaka: "T" },
  ],
  puscice: [
    { od: { x: 6.5, y: 6 }, do: { x: 34.5, y: 6 }, vrsta: "tek", oznaka: "šprint 30 m" },
    { od: { x: 24.5, y: 17.5 }, do: { x: 42.5, y: 17.5 }, vrsta: "vodenje", oznaka: "20 m z vodenjem" },
    { od: { x: 24.5, y: 29.5 }, do: { x: 27.6, y: 29.2 }, vrsta: "vodenje" },
    { od: { x: 28.4, y: 28.6 }, do: { x: 31.6, y: 25.4 }, vrsta: "vodenje" },
    { od: { x: 32.4, y: 25.4 }, do: { x: 35.6, y: 28.6 }, vrsta: "vodenje" },
    { od: { x: 36.4, y: 28.6 }, do: { x: 39.6, y: 25.4 }, vrsta: "vodenje", oznaka: "3 rezi" },
  ],
  legenda: [
    "Rumena cona: šprint 30 m + 5 m za ustavljanje. Telefoni v počasnem posnetku pravokotno na črto na 10 m, 20 m in 30 m",
    "Hitrost z žogo: 20 m z vodenjem (isti start, žoga pod nadzorom čez črto) in proga 5 m – rez – 5 m – rez – 5 m – rez – 5 m, levo in desno",
    "T pri CMJ snema skok z aplikacijo – vedno enako kot v T8; čakajoči podajajo",
    "3 skupine po 12, menjava postaj vsakih 7 min; primanjkljaj žoge = 20 m z žogo – 20 m brez žoge",
  ],
};

const diagramIntervaliT2: Diagram = {
  ...diagramIntervali,
  naslov: "Intervalni tek 15/15 po VIFT – T2 (90 % VIFT, vzdolž VU)",
  sirina: 86,
  stozci: [{ x: 66, y: 5 }, { x: 73, y: 15 }, { x: 81, y: 25 }],
  puscice: [
    { od: { x: 6, y: 5 }, do: { x: 65, y: 5 }, vrsta: "tek", oznaka: "skupina 1 · VIFT < 18 km/h → 64 m" },
    { od: { x: 6, y: 15 }, do: { x: 72, y: 15 }, vrsta: "tek", oznaka: "skupina 2 · VIFT 18–20 km/h → 71 m" },
    { od: { x: 6, y: 25 }, do: { x: 80, y: 25 }, vrsta: "tek", oznaka: "skupina 3 · VIFT > 20 km/h → 79 m" },
  ],
  legenda: [
    "15 s tek do stožca svoje skupine, 15 s odmor na mestu, nato 15 s tek nazaj",
    "Razdalja = VIFT (km/h) ÷ 3,6 × 15 s × 0,90 (90 % VIFT v T2)",
    "Če imaš individualne VIFT: razdaljo izračunaj za vsakega igralca",
  ],
};

const diagram7v7Cone: Diagram = {
  naslov: "7v7 na končni coni – eno od 3 igrišč (45 × 35 m; pri 36 igralcih 6v6)",
  sirina: 45,
  visina: 35,
  cone: [
    { x: 0, y: 0, s: 5, v: 35, poudarjena: true },
    { x: 40, y: 0, s: 5, v: 35, poudarjena: true },
  ],
  stozci: [
    { x: 0, y: 0 }, { x: 45, y: 0 }, { x: 0, y: 35 }, { x: 45, y: 35 },
    { x: 5, y: 0 }, { x: 5, y: 35 }, { x: 40, y: 0 }, { x: 40, y: 35 },
  ],
  zoge: [{ x: 21.8, y: 17.8 }],
  igralci: [
    { x: 9, y: 17, ekipa: "A" }, { x: 15, y: 7, ekipa: "A" }, { x: 15, y: 28, ekipa: "A" },
    { x: 21, y: 17, ekipa: "A" }, { x: 27, y: 9, ekipa: "A" }, { x: 28, y: 23, ekipa: "A" },
    { x: 33, y: 14, ekipa: "A" },
    { x: 12, y: 13, ekipa: "B" }, { x: 18, y: 12, ekipa: "B" }, { x: 18, y: 23, ekipa: "B" },
    { x: 23, y: 12, ekipa: "B" }, { x: 30, y: 17, ekipa: "B" }, { x: 34, y: 27, ekipa: "B" },
    { x: 36, y: 8, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 21.8, y: 17.8 }, do: { x: 27.3, y: 22.4 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 28.6, y: 22.4 }, do: { x: 41.5, y: 12.6 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 33.8, y: 13.6 }, do: { x: 41.5, y: 11.6 }, vrsta: "tek", oznaka: "vtek" },
  ],
  legenda: [
    "Točka: podaja soigralcu, ki pravočasno vteče v končno cono (v coni ne sme čakati)",
    "Dvojna točka: pred tem kombinacija s tretjim igralcem",
    "Brez jokerjev – višja zahtevnost kot 6v6 + 4",
  ],
};

const diagramSektor: Diagram = {
  naslov: "Sektorski trening: gradnja 1-4-3 proti pritisku 6 igralcev (polovica VU)",
  sirina: 52,
  visina: 68,
  cone: [{ x: 46, y: 14, s: 6, v: 40, poudarjena: true }],
  goli: [{ x: 0, y: 34, navpicen: true, velikost: 7.32 }],
  zoge: [{ x: 2.6, y: 35.2 }],
  igralci: [
    { x: 1.5, y: 34, ekipa: "GK" },
    { x: 8, y: 26, ekipa: "A", oznaka: "4" },
    { x: 8, y: 42, ekipa: "A", oznaka: "5" },
    { x: 14, y: 8, ekipa: "A", oznaka: "2" },
    { x: 14, y: 60, ekipa: "A", oznaka: "3" },
    { x: 16, y: 34, ekipa: "A", oznaka: "6" },
    { x: 26, y: 24, ekipa: "A", oznaka: "8" },
    { x: 26, y: 44, ekipa: "A", oznaka: "8" },
    { x: 49, y: 34, ekipa: "N", oznaka: "9" },
    { x: 11, y: 30, ekipa: "B" }, { x: 16, y: 18, ekipa: "B" }, { x: 16, y: 50, ekipa: "B" },
    { x: 31, y: 31, ekipa: "B" }, { x: 30, y: 42, ekipa: "B" }, { x: 37, y: 37, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 2.8, y: 35.6 }, do: { x: 7, y: 41 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 8.8, y: 41.2 }, do: { x: 15, y: 35 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 16.8, y: 33.2 }, do: { x: 25, y: 25 }, vrsta: "podaja", oznaka: "3" },
    { od: { x: 27.6, y: 24.6 }, do: { x: 47.5, y: 33.5 }, vrsta: "podaja", oznaka: "4" },
  ],
  legenda: [
    "Modri: vratar + 4 branilci + 6 + dva 8 · Rdeči: 3 napadalci + 3 vezni pritiskajo",
    "Modri dosežejo točko s podajo jokerju 9 v ciljni coni (rumena) ali z vodenjem čez sredinsko črto",
    "Rdeči po osvojitvi žoge zaključijo na gol v 8 s",
  ],
};

const diagramValovi: Diagram = {
  naslov: "Prehodi v valovih 3v2 na 2 gola (VU1/2, polje 52 × 44 m)",
  sirina: 52,
  visina: 68,
  cone: [{ x: 0, y: 12, s: 52, v: 44 }],
  goli: [
    { x: 0, y: 34, navpicen: true, velikost: 7.32 },
    { x: 52, y: 34, navpicen: true, velikost: 7.32 },
  ],
  zoge: [{ x: 11.6, y: 35.4 }],
  igralci: [
    { x: 1.5, y: 34, ekipa: "GK" },
    { x: 50.5, y: 34, ekipa: "GK" },
    { x: 12, y: 22, ekipa: "A" }, { x: 10, y: 34, ekipa: "A" }, { x: 12, y: 46, ekipa: "A" },
    { x: 34, y: 28, ekipa: "B" }, { x: 34, y: 40, ekipa: "B" },
    { x: 4, y: 6, ekipa: "A" }, { x: 9.5, y: 6, ekipa: "A" }, { x: 15, y: 6, ekipa: "A" },
    { x: 37, y: 62, ekipa: "B" }, { x: 42.5, y: 62, ekipa: "B" }, { x: 48, y: 62, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 12, y: 35.4 }, do: { x: 22, y: 35.4 }, vrsta: "vodenje" },
    { od: { x: 22.5, y: 34.5 }, do: { x: 30, y: 21.5 }, vrsta: "podaja" },
    { od: { x: 13.5, y: 21 }, do: { x: 30, y: 20 }, vrsta: "tek" },
    { od: { x: 13.5, y: 47 }, do: { x: 40, y: 46 }, vrsta: "tek" },
  ],
  legenda: [
    "Val 1: trije modri napadajo desno proti dvema rdečima (3v2); igralec z žogo z vodenjem veže branilca, nato poda",
    "Ko akcija konča: dva rdeča + en nov rdeči iz vrste takoj napadejo levo (3v2) proti dvema novima modrima",
    "Vrsti čakata zunaj polja (zgoraj modri, spodaj rdeči); vsak val največ ~10 s",
  ],
};

const diagramStruktura: Diagram = {
  naslov: "Interna igra: struktura 1-4-3-3 pri gradnji proti pritisku (celo VU)",
  sirina: 105,
  visina: 68,
  cone: [{ x: 46, y: 12, s: 20, v: 44, poudarjena: true }],
  goli: [
    { x: 0, y: 34, navpicen: true, velikost: 7.32 },
    { x: 105, y: 34, navpicen: true, velikost: 7.32 },
  ],
  zoge: [{ x: 13.5, y: 46.5 }],
  igralci: [
    { x: 2, y: 34, ekipa: "GK" },
    { x: 12, y: 24, ekipa: "A", oznaka: "4" }, { x: 12, y: 44, ekipa: "A", oznaka: "5" },
    { x: 20, y: 34, ekipa: "A", oznaka: "6" },
    { x: 28, y: 6, ekipa: "A", oznaka: "2" }, { x: 28, y: 62, ekipa: "A", oznaka: "3" },
    { x: 50, y: 22, ekipa: "A", oznaka: "8" }, { x: 50, y: 46, ekipa: "A", oznaka: "8" },
    { x: 55, y: 4, ekipa: "A", oznaka: "7" }, { x: 55, y: 64, ekipa: "A", oznaka: "11" },
    { x: 62, y: 34, ekipa: "A", oznaka: "9" },
    { x: 27, y: 34, ekipa: "B" }, { x: 24, y: 18, ekipa: "B" }, { x: 24, y: 50, ekipa: "B" },
    { x: 42, y: 21, ekipa: "B" }, { x: 42, y: 47, ekipa: "B" }, { x: 36, y: 34, ekipa: "B" },
    { x: 70, y: 14, ekipa: "B" }, { x: 72, y: 27, ekipa: "B" }, { x: 72, y: 41, ekipa: "B" }, { x: 70, y: 54, ekipa: "B" },
    { x: 103, y: 34, ekipa: "GK" },
  ],
  puscice: [
    { od: { x: 4, y: 35.5 }, do: { x: 10, y: 43 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 14, y: 46 }, do: { x: 25.5, y: 60.5 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 30.5, y: 60.5 }, do: { x: 47.5, y: 47.5 }, vrsta: "podaja", oznaka: "3 – med linije" },
  ],
  legenda: [
    "Modri 1-4-3-3: centralna branilca široko, 6 med njima, bočna branilca visoko, 8-ka med linijami (rumena cona)",
    "Rdeči: pritisk 1-4-3-3",
    "Ekipe z 9 igralci igrajo brez 9 (8-ki napadata prostor med linijami)",
  ],
};


// --- Diagrami: december (prioriteta 1) --------------------------------------

const diagramTretji: Diagram = {
  naslov: "Vzorec tretjega igralca (Y) – eden od 6 sektorjev (20 × 20 m)",
  sirina: 20,
  visina: 20,
  zoge: [{ x: 10.6, y: 18 }],
  igralci: [
    { x: 10, y: 18.5, ekipa: "A", oznaka: "1" },
    { x: 10, y: 10.5, ekipa: "A", oznaka: "2" },
    { x: 5, y: 13.5, ekipa: "A", oznaka: "3" },
    { x: 16, y: 8.5, ekipa: "A", oznaka: "4" },
    { x: 11.2, y: 9.6, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 10, y: 17.8 }, do: { x: 10, y: 11.4 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 9.4, y: 11 }, do: { x: 5.7, y: 13.1 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 16, y: 7.8 }, do: { x: 16, y: 3.6 }, vrsta: "tek" },
    { od: { x: 5.6, y: 13 }, do: { x: 15.4, y: 4 }, vrsta: "podaja", oznaka: "3 – tretji igralec" },
  ],
  legenda: [
    "1 igra navpično na 2 (pod pritiskom od zadaj – rdeči); 2 odigra povratno na 3, ki je obrnjen",
    "4 začne tek v globino v trenutku podaje 2 → 3; 3 igra z enim dotikom v tek 4",
    "Rotacija: 1 → 2 → 3 → 4 → vrsta pri 1; nato zrcalno (3 na desni, 4 na levi)",
  ],
};

const diagramKanali: Diagram = {
  naslov: "Igra 9v9 s 5 kanali – zasedenost širine in globine (VU 1/2, 60 × 44 m)",
  sirina: 60,
  visina: 44,
  cone: [
    { x: 0, y: 0, s: 60, v: 8.8 },
    { x: 0, y: 8.8, s: 60, v: 8.8, poudarjena: true },
    { x: 0, y: 17.6, s: 60, v: 8.8 },
    { x: 0, y: 26.4, s: 60, v: 8.8, poudarjena: true },
    { x: 0, y: 35.2, s: 60, v: 8.8 },
  ],
  goli: [
    { x: 0, y: 22, navpicen: true, velikost: 7.32 },
    { x: 60, y: 22, navpicen: true, velikost: 7.32 },
  ],
  zoge: [{ x: 17.6, y: 23.4 }],
  igralci: [
    { x: 1.5, y: 22, ekipa: "GK" },
    { x: 10, y: 13, ekipa: "A", oznaka: "4" },
    { x: 10, y: 31, ekipa: "A", oznaka: "5" },
    { x: 17, y: 22, ekipa: "A", oznaka: "6" },
    { x: 28, y: 4.4, ekipa: "A", oznaka: "2" },
    { x: 28, y: 39.6, ekipa: "A", oznaka: "3" },
    { x: 31, y: 13, ekipa: "A", oznaka: "8" },
    { x: 31, y: 31, ekipa: "A", oznaka: "8" },
    { x: 43, y: 22, ekipa: "A", oznaka: "9" },
    { x: 22, y: 15, ekipa: "B" }, { x: 23, y: 26.5, ekipa: "B" }, { x: 27, y: 20, ekipa: "B" },
    { x: 37, y: 9, ekipa: "B" }, { x: 37, y: 19, ekipa: "B" }, { x: 37, y: 28, ekipa: "B" },
    { x: 46, y: 14, ekipa: "B" }, { x: 46, y: 30, ekipa: "B" },
    { x: 58.5, y: 22, ekipa: "GK" },
  ],
  puscice: [
    { od: { x: 11.2, y: 14.2 }, do: { x: 15.8, y: 20.6 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 18, y: 23.6 }, do: { x: 27, y: 38.2 }, vrsta: "podaja", oznaka: "2 – menjava strani" },
    { od: { x: 32.4, y: 32 }, do: { x: 44, y: 35 }, vrsta: "tek", oznaka: "vtek" },
  ],
  legenda: [
    "5 kanalov (polovična prostora rumeno): v posesti mora biti vsak kanal zaseden z vsaj enim igralcem",
    "Bočna igralca (2, 3) držita zunanja kanala; 8-ki v polovičnih prostorih; 9 v sredini",
    "Gol po menjavi strani (podaja iz enega zunanjega/polovičnega kanala na drugo stran) = 2 točki",
  ],
};

/** Ohlajanje s povratno informacijo (zadnja vaja decembrskih treningov). */
// --- Diagrami: T4 (prioriteta 2 – visok presing) ----------------------------

const diagramPresing: Diagram = {
  naslov: "Visok presing 1-4-3-3: sprožilec = podaja na bočnega branilca (80 m igrišča, nasprotnikov gol levo)",
  sirina: 80,
  visina: 68,
  cone: [{ x: 0, y: 0, s: 26, v: 22, oznaka: "past ob črti", poudarjena: true }],
  goli: [{ x: 0, y: 34, navpicen: true, velikost: 7.32 }],
  zoge: [{ x: 15.5, y: 9.5 }],
  igralci: [
    // Nasprotnik (rdeči) gradi iz ozadja v 1-4-3-3.
    { x: 1.5, y: 34, ekipa: "B" },
    { x: 8, y: 25, ekipa: "B" }, { x: 8, y: 43, ekipa: "B" },
    { x: 16, y: 8, ekipa: "B" }, { x: 16, y: 60, ekipa: "B" },
    { x: 18, y: 34, ekipa: "B" },
    { x: 28, y: 24, ekipa: "B" }, { x: 28, y: 44, ekipa: "B" },
    { x: 40, y: 6, ekipa: "B" }, { x: 40, y: 62, ekipa: "B" },
    { x: 44, y: 34, ekipa: "B" },
    // Mi (modri) v visokem presingu.
    { x: 13, y: 22, ekipa: "A", oznaka: "9" },
    { x: 19, y: 14, ekipa: "A", oznaka: "7" },
    { x: 14, y: 44, ekipa: "A", oznaka: "11" },
    { x: 26, y: 18, ekipa: "A", oznaka: "8" },
    { x: 31, y: 41, ekipa: "A", oznaka: "8" },
    { x: 24, y: 32, ekipa: "A", oznaka: "6" },
    { x: 37, y: 10, ekipa: "A", oznaka: "2" },
    { x: 46, y: 29, ekipa: "A", oznaka: "4" },
    { x: 46, y: 41, ekipa: "A", oznaka: "5" },
    { x: 43, y: 54, ekipa: "A", oznaka: "3" },
    { x: 76, y: 34, ekipa: "GK" },
  ],
  puscice: [
    { od: { x: 8.6, y: 24 }, do: { x: 15, y: 9.6 }, vrsta: "podaja", oznaka: "sprožilec" },
    { od: { x: 19, y: 15.5 }, do: { x: 17.4, y: 10.6 }, vrsta: "tek" },
    { od: { x: 13, y: 23.5 }, do: { x: 9.6, y: 25.5 }, vrsta: "tek" },
    { od: { x: 26.5, y: 19.5 }, do: { x: 21, y: 31 }, vrsta: "tek" },
    { od: { x: 37.5, y: 11.5 }, do: { x: 41, y: 7.5 }, vrsta: "tek" },
    { od: { x: 14.6, y: 42.5 }, do: { x: 16.2, y: 35.6 }, vrsta: "tek" },
  ],
  legenda: [
    "Modri: 9 in krila pritiskajo zadnjo linijo; 8-ki in 6 v sredini pokrijejo vezne; obrambna linija visoko, bočni branilec stopi na krilo",
    "Rdeči: nasprotnik gradi v 1-4-3-3; po podaji na bočnega branilca (sprožilec) ga 7 pritiska od znotraj navzven, 9 zapre podajo nazaj na centralnega branilca, 8 drsi na 6",
    "Oddaljeno krilo (11) se pomakne v notranjost, vratar stoji ~28 m pred golom za visoko linijo",
  ],
};

function ohlajanje(st: number, zacetek: string, vprasanji: [string, string], povezava: string): Vaja {
  return {
    st,
    naslov: "Ohlajanje in povratna informacija",
    zacetek,
    konec: "19:00",
    cilj: "Postopna umiritev in utrditev ključnega sporočila treninga.",
    prostor: "Ob igrišču.",
    igralci: "Vsi.",
    oprema: ["—"],
    potek: [
      "2 min lahek tek in hoja (v mrazu brez dolgega statičnega raztezanja na prostem).",
      "3 min pogovor v krogu: 2 vprašanji igralcem (glej poudarke).",
      "Raztezanje v garderobi, ne na igrišču.",
    ],
    pravila: ["Igralci takoj oblečejo dodatne sloje."],
    poudarki: vprasanji.map((v, i) => `Vprašanje ${i + 1}: »${v}«`),
    principi: [],
    progresija: [],
    regresija: [],
    povezavaSTekmo: povezava,
  };
}

const DEC_PREDPOSTAVKE = [
  "Datum, ura in igrišče so predpostavka (ritem kot 4. 12.: torek, četrtek, petek 18:00–19:00, VU 1/2). Prilagodi dejanskemu urniku – vsebina ostane enaka.",
  "36 igralcev + 3 vratarji (A, B, C trenirajo skupaj), 3 trenerji + trener vratarjev; oprema: 40 žog, ~60 stožcev, majice v 4 barvah (po 10).",
  "Če je tekma naslednji dan (MD-1): glavno igro skrajšaj za tretjino, brez dolgih šprintov.",
];

const DEC_POSEBNOSTI = [
  "Mraz: dolgi rokavi, kape, rokavice; sloje slačijo šele po aktivaciji.",
  "Vse postavljeno pred 18:00; korekcije max 20–30 s; čakajoči nikoli ne stojijo.",
  "Pitje vode tudi v mrazu.",
];

// --- Treningi -------------------------------------------------------------

const diagram3v2Sektor: Diagram = {
  naslov: "3v2 v sektorju – točka samo po tretjem igralcu (eden od 6 sektorjev, 20 × 20 m)",
  sirina: 20,
  visina: 20,
  cone: [{ x: 0, y: 0, s: 20, v: 4, oznaka: "ciljna cona", poudarjena: true }],
  zoge: [{ x: 7.4, y: 18.4 }],
  igralci: [
    { x: 8, y: 18.5, ekipa: "A", oznaka: "1" },
    { x: 4, y: 11, ekipa: "A", oznaka: "2" },
    { x: 16, y: 10.5, ekipa: "A", oznaka: "3" },
    { x: 5.2, y: 8.6, ekipa: "B" },
    { x: 12, y: 7.5, ekipa: "B" },
    { x: 1.2, y: 19, ekipa: "N", oznaka: "4" },
  ],
  puscice: [
    { od: { x: 8, y: 18.5 }, do: { x: 4, y: 11 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 8, y: 18.5 }, do: { x: 11.5, y: 15.5 }, vrsta: "tek" },
    { od: { x: 4, y: 11 }, do: { x: 11.5, y: 15.5 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 11.5, y: 15.5 }, do: { x: 16, y: 10.5 }, vrsta: "podaja", oznaka: "3" },
    { od: { x: 16, y: 10.5 }, do: { x: 16.5, y: 2.5 }, vrsta: "vodenje" },
  ],
  legenda: [
    "Modri (3) napadajo ciljno cono, rdeči (2) branita; sivi 4 čaka v vrsti in zamenja igralca, ki izgubi žogo",
    "Primer: 2 pod pritiskom vrne žogo 1 (po teku), 1 igra na prostega 3 – tretji igralec; točka z vodenjem v ciljno cono",
    "Brez vzorca: igralci sami izberejo, kdaj in s kom; 6 s za akcijo",
  ],
};

const diagramLeteci: Diagram = {
  naslov: "Leteči šprint: 15 m postopnega pospeška + 20 m največje hitrosti (ena od 6 prog)",
  sirina: 50,
  visina: 16,
  cone: [
    { x: 2, y: 4, s: 15, v: 8, oznaka: "pospešek 15 m" },
    { x: 17, y: 4, s: 20, v: 8, oznaka: "največja hitrost 20 m", poudarjena: true },
    { x: 37, y: 4, s: 11, v: 8, oznaka: "iztek" },
  ],
  stozci: [
    { x: 2, y: 4 }, { x: 2, y: 12 }, { x: 17, y: 4 }, { x: 17, y: 12 },
    { x: 37, y: 4 }, { x: 37, y: 12 }, { x: 48, y: 4 }, { x: 48, y: 12 },
  ],
  igralci: [{ x: 4.5, y: 9, ekipa: "A", oznaka: "1" }],
  puscice: [
    { od: { x: 4.5, y: 9 }, do: { x: 16.5, y: 9 }, vrsta: "tek" },
    { od: { x: 17.5, y: 9 }, do: { x: 36.5, y: 9 }, vrsta: "tek" },
  ],
  legenda: [
    "Prvih 15 m postopno pospešuj, v označenem polju 20 m največja hitrost, nato 10 m izteka (osnovni protokol za U-15)",
    "Vrnitev s hojo ob progi (popoln odmor 3 min); igralci po obdobju hitre rasti v T7–T8 standardni protokol 20 + 25 m",
  ],
};

// --- Diagrami za teden 7.–13. 12. (MASTER PROMPT 8.2, pogl. 22: mere in število igralcev kot v opisu) ---

const diagramPoz5v5: Diagram = {
  naslov: "Pozicijska igra 5v5 + 2 stranska + 2 globinska jokerja – eno od 3 igrišč (30 × 24 m)",
  sirina: 30,
  visina: 24,
  cone: [{ x: 11, y: 0, s: 8, v: 24, poudarjena: true }],
  stozci: [
    { x: 0, y: 0 }, { x: 30, y: 0 }, { x: 0, y: 24 }, { x: 30, y: 24 },
    { x: 11, y: 0 }, { x: 19, y: 0 }, { x: 11, y: 24 }, { x: 19, y: 24 },
  ],
  zoge: [{ x: 1.5, y: 12 }],
  igralci: [
    { x: 0.8, y: 12, ekipa: "GK", oznaka: "J" },
    { x: 29.2, y: 12, ekipa: "GK", oznaka: "J" },
    { x: 15, y: 0.8, ekipa: "N", oznaka: "J" },
    { x: 15, y: 23.2, ekipa: "N", oznaka: "J" },
    { x: 6, y: 7, ekipa: "A", oznaka: "1" },
    { x: 6, y: 17, ekipa: "A", oznaka: "2" },
    { x: 12.8, y: 12.5, ekipa: "A", oznaka: "3" },
    { x: 17, y: 6, ekipa: "A", oznaka: "4" },
    { x: 22, y: 17, ekipa: "A", oznaka: "5" },
    { x: 9, y: 11, ekipa: "B" },
    { x: 10, y: 18.5, ekipa: "B" },
    { x: 15.5, y: 15.5, ekipa: "B" },
    { x: 19.4, y: 6.8, ekipa: "B" },
    { x: 24, y: 10, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 1.5, y: 11.6 }, do: { x: 5.4, y: 7.6 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 6.7, y: 6.9 }, do: { x: 16.3, y: 6.1 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 16.7, y: 6.7 }, do: { x: 13.3, y: 11.8 }, vrsta: "podaja", oznaka: "3 povratna" },
    { od: { x: 13.6, y: 12.5 }, do: { x: 28.4, y: 12 }, vrsta: "podaja", oznaka: "4 naprej" },
  ],
  legenda: [
    "Smer napada modrih → (od levega do desnega globinskega jokerja); rdeči napadajo v nasprotno smer",
    "4 dobi žogo s hrbtom, rdeči za njim → povratna podaja na obrnjenega 3, ki igra naprej = dvojna točka",
    "Šrafirano = srednja cona 8 m; stranska jokerja (J, sivi) igrata z ekipo v posesti; globinska jokerja (J) sta vratarja",
  ],
};

function diagramIgraPolje(sirinaPolja: number, naslov: string): Diagram {
  const y0 = 2;
  const c = y0 + sirinaPolja / 2;
  const k = sirinaPolja / 44;
  const ry = y0 + sirinaPolja + 3;
  const rondo = (x: number): DiagramIgralec[] => [
    { x: x + 1.2, y: ry + 5.5, ekipa: "N" }, { x: x + 8, y: ry + 1.2, ekipa: "N" },
    { x: x + 14.8, y: ry + 5.5, ekipa: "N" }, { x: x + 8, y: ry + 9.8, ekipa: "N" },
    { x: x + 5.2, y: ry + 5.5, ekipa: "N", oznaka: "B" }, { x: x + 10.8, y: ry + 5.5, ekipa: "N", oznaka: "B" },
  ];
  return {
    naslov,
    sirina: 52,
    visina: 68,
    cone: [
      { x: 0, y: y0, s: 52, v: sirinaPolja, oznaka: `igralno polje 52 × ${sirinaPolja} m` },
      { x: 18, y: c - 12 * k, s: 16, v: 24 * k, poudarjena: true },
      { x: 4, y: ry, s: 16, v: 11 },
      { x: 30, y: ry, s: 16, v: 11 },
    ],
    goli: [
      { x: 0, y: c, navpicen: true, velikost: 7.32 },
      { x: 52, y: c, navpicen: true, velikost: 7.32 },
    ],
    zoge: [{ x: 2.6, y: c + 0.8 }],
    igralci: [
      { x: 1.5, y: c, ekipa: "GK" },
      { x: 8, y: c - 7 * k, ekipa: "A", oznaka: "4" },
      { x: 8, y: c + 7 * k, ekipa: "A", oznaka: "5" },
      { x: 15, y: c - 16 * k, ekipa: "A", oznaka: "2" },
      { x: 15, y: c + 16 * k, ekipa: "A", oznaka: "3" },
      { x: 14, y: c, ekipa: "A", oznaka: "6" },
      { x: 24, y: c - 8 * k, ekipa: "A", oznaka: "8" },
      { x: 24, y: c + 8 * k, ekipa: "A", oznaka: "8" },
      { x: 34, y: c - 17 * k, ekipa: "A", oznaka: "7" },
      { x: 34, y: c + 17 * k, ekipa: "A", oznaka: "11" },
      { x: 39, y: c, ekipa: "A", oznaka: "9" },
      { x: 50.5, y: c, ekipa: "GK" },
      { x: 44, y: c - 15 * k, ekipa: "B" }, { x: 45, y: c - 5 * k, ekipa: "B" },
      { x: 45, y: c + 5 * k, ekipa: "B" }, { x: 44, y: c + 15 * k, ekipa: "B" },
      { x: 37, y: c - 8 * k, ekipa: "B" }, { x: 36, y: c + 3 * k, ekipa: "B" }, { x: 31, y: c + 10 * k, ekipa: "B" },
      { x: 20, y: c - 13 * k, ekipa: "B" }, { x: 20, y: c - 3 * k, ekipa: "B" }, { x: 19, y: c + 14 * k, ekipa: "B" },
      ...rondo(4),
      ...rondo(30),
    ],
    puscice: [
      { od: { x: 2.8, y: c + 0.6 }, do: { x: 7.3, y: c + 6.4 * k }, vrsta: "podaja", oznaka: "1" },
      { od: { x: 8.8, y: c + 6.6 * k }, do: { x: 23.3, y: c + 8 * k }, vrsta: "podaja", oznaka: "2" },
      { od: { x: 23.4, y: c + 7.2 * k }, do: { x: 14.7, y: c + 0.6 }, vrsta: "podaja", oznaka: "3 povratna" },
      { od: { x: 14.8, y: c - 0.6 }, do: { x: 33.3, y: c - 16.4 * k }, vrsta: "podaja", oznaka: "4" },
    ],
    legenda: [
      "Modri (1-4-3-3) napadajo → desni gol; rdeči (1-4-3-3) pritiskajo s 3 napadalci",
      "Vzorec: vratar → CB → 8 (s hrbtom, pod pritiskom) → povratna na obrnjenega 6 → krilo",
      "Šrafirano = cona med linijami; sivi = tretja ekipa (12): 2 ronda 4v2 ob igrišču (B = branilca v rondu)",
    ],
  };
}

const diagramIgra44 = diagramIgraPolje(44, "Igra 1-4-3-3 na 2 gola (52 × 44 m) + 2 ronda 4v2 čakajoče ekipe (16 × 11 m) – polovica igrišča");

const diagram6v6Cone: Diagram = {
  naslov: "6v6 na končni coni – eno od 3 igrišč (40 × 22 m, končni coni 5 m)",
  sirina: 40,
  visina: 22,
  cone: [
    { x: 0, y: 0, s: 5, v: 22, poudarjena: true },
    { x: 35, y: 0, s: 5, v: 22, poudarjena: true },
  ],
  stozci: [
    { x: 0, y: 0 }, { x: 40, y: 0 }, { x: 0, y: 22 }, { x: 40, y: 22 },
    { x: 5, y: 0 }, { x: 5, y: 22 }, { x: 35, y: 0 }, { x: 35, y: 22 },
  ],
  zoge: [{ x: 19.6, y: 11.6 }],
  igralci: [
    { x: 9, y: 11, ekipa: "A" },
    { x: 14, y: 4, ekipa: "A" },
    { x: 14, y: 18, ekipa: "A" },
    { x: 19, y: 11, ekipa: "A" },
    { x: 26, y: 15.5, ekipa: "A" },
    { x: 28, y: 5, ekipa: "A" },
    { x: 12, y: 8, ekipa: "B" },
    { x: 17, y: 7, ekipa: "B" },
    { x: 17, y: 15, ekipa: "B" },
    { x: 23, y: 12, ekipa: "B" },
    { x: 30, y: 9, ekipa: "B" },
    { x: 31, y: 17, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 19.8, y: 11.8 }, do: { x: 25.4, y: 15 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 25.5, y: 15.1 }, do: { x: 20.2, y: 12.2 }, vrsta: "podaja", oznaka: "2 stena" },
    { od: { x: 20, y: 10.6 }, do: { x: 28, y: 6.2 }, vrsta: "podaja", oznaka: "3" },
    { od: { x: 28.6, y: 4.6 }, do: { x: 36.5, y: 4.6 }, vrsta: "tek", oznaka: "vtek" },
  ],
  legenda: [
    "Modri napadajo → desno končno cono, rdeči ← levo",
    "Točka: podaja soigralcu, ki pravočasno vteče v cono; dvojna točka po steni ali tretjem igralcu",
    "Vratarja kot globinska jokerja v conah ali s trenerjem vratarjev (ni prikazano)",
  ],
};


// --- Diagrami, usklajeni z besedilom (8.2, pogl. 22) ---------------------------

/** Sorazmerno preslika diagram na nove mere (vsi položaji, cone, goli, puščice). */
function skaliraj(d: Diagram, sirina: number, visina: number, naslov: string, legenda = d.legenda): Diagram {
  const kx = sirina / d.sirina;
  const ky = visina / d.visina;
  const t = <T extends Tocka>(p: T): T => ({ ...p, x: Math.round(p.x * kx * 10) / 10, y: Math.round(p.y * ky * 10) / 10 });
  return {
    ...d,
    naslov,
    sirina,
    visina,
    legenda,
    cone: d.cone?.map((c) => ({ ...t(c), s: Math.round(c.s * kx * 10) / 10, v: Math.round(c.v * ky * 10) / 10 })),
    goli: d.goli?.map(t),
    stozci: d.stozci?.map(t),
    zoge: d.zoge?.map(t),
    igralci: d.igralci.map(t),
    puscice: d.puscice?.map((a) => ({ ...a, od: t(a.od), do: t(a.do) })),
  };
}

const diagramPoz32 = skaliraj(
  diagramPoz5v5,
  32,
  30,
  "Pozicijska igra 5v5 + 2 stranska + 2 globinska jokerja – eno od 3 igrišč (32 × 30 m)",
);

const diagramStruktura70 = skaliraj(
  diagramStruktura,
  70,
  64,
  "Igra 10v10 na velika gola: struktura 1-4-3-3 pri gradnji proti pritisku (VU med kazenskima prostoroma, ~70 × 64 m)",
  [
    "Modri 1-4-3-3: centralna branilca široko, 6 med njima, bočna branilca visoko, 8-ka med linijami (rumena cona)",
    "Rdeči: pritisk 1-4-3-3 · 10 + vratar na ekipo, tretja ekipa ob strani v 2 rondih 4v2 (ni prikazano)",
  ],
);

const diagramPresing65: Diagram = {
  ...skaliraj(
    diagramPresing,
    65,
    68,
    "Visok presing 1-4-3-3 proti gradnji (65 m: velik gol rdečih levo, 2 mala gola modrih na sredinski črti desno)",
  ),
  goli: [
    { x: 0, y: 34, navpicen: true, velikost: 7.32 },
    { x: 65, y: 20, navpicen: true, velikost: 3 },
    { x: 65, y: 48, navpicen: true, velikost: 3 },
  ],
};

const diagram5v5Cone: Diagram = {
  ...skaliraj(diagram6v6Cone, 32, 25, "5v5 + 2 stranska jokerja na končni coni – eno od 3 igrišč (32 × 25 m, končni coni 3 m)", [
    "Modri napadajo → desno končno cono, rdeči ← levo; stranska jokerja (J, sivi) igrata z ekipo v posesti",
    "Brez žoge: na sprožilec (podaja nazaj, slab sprejem, nasprotnik obrnjen proti svojemu golu) »SKUPAJ!« – najbližji v loku, drugi kritje",
    "Prikazano: modri so žogo pravkar osvojili → stena (1–2), podaja 3 in vtek v končno cono v 6 s",
  ]),
  cone: [
    { x: 0, y: 0, s: 3, v: 25, poudarjena: true },
    { x: 29, y: 0, s: 3, v: 25, poudarjena: true },
  ],
  stozci: [
    { x: 0, y: 0 }, { x: 32, y: 0 }, { x: 0, y: 25 }, { x: 32, y: 25 },
    { x: 3, y: 0 }, { x: 3, y: 25 }, { x: 29, y: 0 }, { x: 29, y: 25 },
  ],
};
// 5v5: brez enega modrega in enega rdečega, + 2 stranska jokerja.
diagram5v5Cone.igralci = [
  ...diagram5v5Cone.igralci.filter((_, i) => i !== 0 && i !== 6),
  { x: 16, y: 0.8, ekipa: "N", oznaka: "J" },
  { x: 16, y: 24.2, ekipa: "N", oznaka: "J" },
];


export const treningi: Trening[] = [
  {
    id: "2026-12-04",
    sklop: "December · prioriteta 1",
    datum: "Petek, 4. 12. 2026",
    ura: "18:00–19:00",
    trajanje: 60,
    lokacija: "VU, 1/2 igrišča",
    vreme: "Hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Racionalnost igre v posesti: povratna podaja, dvojna podaja, tretji igralec, širina in globina",
    ciljTreninga:
      "Igralci prepoznajo, kdaj z dvojno podajo ali tretjim igralcem preigrati pritisk namesto duela, in to izvedejo z odprtim telesom in natančno podajo (prioriteta 3 vgrajena).",
    predpostavke: [
      "Trajanje 60 min (standard je 90) – manj vaj, brez ločenega tehničnega bloka.",
      "Polovica igrišča ≈ 52 × 68 m, umetna trava; 1 fiksni velik gol + 1 prenosni velik gol na sredinski črti.",
      "Trenerji: 3 trenerji (en na igrišče) + trener vratarjev. Če je trenerjev manj, tretje igrišče vodi kapetan ekipe po jasnih pravilih, trener kroži.",
      "Oprema: 40 žog, ~60 stožcev, majice v 4 barvah (po 10).",
      "Tekma ta vikend ni znana: obremenitev je zmerna. Če je tekma v soboto (MD-1), igro (vaja 4) skrajšaj na 2 × 4 min in brez sprinterskih tekov.",
    ],
    posebnosti: [
      "Organizacija po MASTER PROMPT 8.2 (Priloga A): skupine po razvojnih ravneh – A (16 igralcev v polju + 2 vratarja), B (14 + 1), C (6). Prilagoditve A/B/C so pri vsaki vaji.",
      "Hladno vreme: igralci pridejo v dolgih rokavih, kapah in rokavicah; slojev ne slačijo pred koncem vaje 2.",
      "Vse postavljeno pred 18:00; korekcije do 20–30 s, raje individualno med igro; čakajoča ekipa ima svoj rondo.",
      "Pitje vode tudi v mrazu (odmora 18:18 in 18:36).",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Aktivacija v parih z žogo",
        zacetek: "18:00",
        konec: "18:08",
        cilj: "Dvig telesne temperature v mrazu in priprava sprejema/podaje z odprtim telesom.",
        prostor: "Polovica igrišča, prosto gibanje v parih (18 parov).",
        igralci: "18 parov znotraj iste ravni: A 8 parov, B 7 parov, C 3 pari; vratarji s trenerjem vratarjev.",
        oprema: ["14 žog"],
        potek: [
          "2 min: lahek tek s podajami v paru (razdalja 8–10 m), vmes mobilnost bokov in gležnjev v gibanju.",
          "3 min: podaja – sprejem z nogo, ki je dlje od soigralca – vodenje 3 m – podaja nazaj. Pred sprejemom pogled čez ramo.",
          "3 min: dvojna podaja v gibanju: A poda B, B vrne z enim dotikom v tek A (povratna podaja v prostor).",
        ],
        pravila: ["Nihče ne stoji: tudi igralec brez žoge se giblje.", "Zadnje 3 min: 2 dotika kot usmeritev (ne kot kazen)."],
        poudarki: [
          "Pogled čez ramo pred prihodom žoge.",
          "Sprejem v smeri igre, ne pod sabo.",
          "Povratna podaja v prostor pred soigralcem, ne v noge.",
        ],
        principi: ["N3"],
        progresija: ["En dotik pri povratni podaji.", "Pasivni tretji igralec, ki pritiska sprejemalca."],
        regresija: ["Večja razdalja in več dotikov."],
        povezavaSTekmo: "Sprejem z odprtim telesom je osnova za vsako kombinacijo v vajah 2–4 in na tekmi (N3).",
        kognitivniCilj: "Igralec pred sprejemom pogleda čez ramo in se odloči, v katero smer bo sprejel (stran od pritiska).",
        intervali: "2 + 3 + 3 min neprekinjeno, med deli 15 s za navodilo.",
        rotacije: "Vloge v paru (podajalec/sprejemalec) se menjajo vsako ponovitev; na 3. del trener zamenja pare znotraj ravni.",
        abc: {
          A: "Razdalja 12 m, sprejem z eno nogo in podaja z drugo; povratna podaja z enim dotikom, kadar je mogoče.",
          B: "Razdalja 10 m, sprejem z nogo, ki je dlje od soigralca; 2 dotika kot usmeritev.",
          C: "Razdalja 8 m, podaja in sprejem z notranjim delom stopala; trener popravlja orientacijo telesa pri vsakem paru.",
        },
        merila: ["Trener pri 3 parih vsake ravni šteje sprejeme v smeri igre: A ≥ 9/10, B ≥ 8/10, C ≥ 6/10.", "Pogled čez ramo pred vsakim sprejemom v 2. delu."],
      },
      {
        st: 2,
        naslov: "Rondo 5v2 z razcepno podajo",
        zacetek: "18:08",
        konec: "18:20",
        cilj: "Hitra cirkulacija žoge in iskanje podaje med branilcema namesto duela.",
        prostor: "5 mrež 12 × 12 m.",
        igralci: "5 mrež po ravneh: A 2 mreži po 8 (6v2), B 2 mreži po 7 (5v2), C 1 mreža po 6 (4v2).",
        oprema: ["16 stožcev", "8 žog (rezervne ob mrežah)", "Majice za branilce"],
        potek: [
          "5 napadalcev na robu, 2 branilca v sredini.",
          "Branilec, ki osvoji žogo ali povzroči napako, zamenja z napadalcem, ki je naredil napako.",
          "Serije po 2 min, po vsaki seriji obvezna menjava branilcev (mraz – nihče ne stoji dlje časa).",
        ],
        pravila: [
          "Dotiki po ravneh (usmeritev, prednost ima pravilna odločitev – glej A/B/C).",
          "Razcepna podaja med branilcema = 1 točka.",
          "10 zaporednih podaj = 1 točka.",
        ],
        poudarki: [
          "Igralci na robu se premikajo, da odprejo podajno linijo (kot med branilcema).",
          "Telo odprto proti naslednji podaji že pred sprejemom.",
          "Ne podaj soigralcu, ki je v senci branilca.",
        ],
        principi: ["N3", "N6"],
        progresija: ["En dotik.", "6v3 v 14 × 14 m (bližje tekmi)."],
        regresija: ["3 dotiki ali 5v1."],
        povezavaSTekmo: "Iskanje podaje skozi linijo namesto duela – neposredno prioriteta 1.",
        diagram: diagramRondo,
        kognitivniCilj: "Zaznati, ali je kot med branilcema odprt, in se odločiti: razcepna podaja (odprt) ali podaja ob strani, ki ga odpre (zaprt).",
        intervali: "4 serije × 2 min, 30 s odmora (menjava branilcev).",
        rotacije: "Branilec, ki osvoji žogo, zamenja igralca, ki je naredil napako; po vsaki seriji obvezno nova branilca.",
        abc: {
          A: "6v2 v 12 × 12 m: 5 na robu + 1 v sredini med branilcema; 1–2 dotika; točka samo za razcepno podajo na igralca v sredini.",
          B: "5v2 v 12 × 12 m; 2 dotika kot usmeritev, 3 dovoljeni, kadar odpre boljšo podajo.",
          C: "4v2 v 14 × 14 m (več časa); brez omejitve dotikov; trener pred serijo pokaže »kot« med branilcema.",
        },
        merila: ["Razcepne podaje na serijo: A ≥ 4, B ≥ 3, C ≥ 2.", "Branilca ne osvojita žoge pogosteje kot vsakih 20 s (A) / 15 s (B, C)."],
      },
      {
        st: 3,
        naslov: "Pozicijska igra 6v6 + 4 jokerji – tretji igralec",
        zacetek: "18:20",
        konec: "18:37",
        cilj: "Preigrati pritisk s povratno podajo in tretjim igralcem ter izkoristiti širino in globino.",
        prostor: "3 igrišča 32 × 30 m vzporedno (na VU 1/2 ni prostora – takrat 3 × 30 × 22 m); srednja cona 10 m označena.",
        igralci:
          "3 igrišča po 12: igrišče A – 5v5 iz A + 2 jokerja A; igrišče B – 5v5 iz B + 2 jokerja A; igrišče B/C – 5v5 (vsaka ekipa 3 C + 2 B) + 2 jokerja A. Vratarji kot globinski jokerji (en na igrišče).",
        oprema: ["16 stožcev", "12 žog", "Majice v 2 barvah", "Majice za jokerje"],
        potek: [
          "Ekipa v posesti igra od enega globinskega jokerja do drugega.",
          "Ob izgubi žoge druga ekipa takoj napada v isto smer (prehod).",
          "3 serije po 4 min, 1 min aktivni odmor (sprostilni tek, voda). Po vsaki seriji zamenjava stranskih jokerjev.",
        ],
        pravila: [
          "Točka: žoga od enega globinskega jokerja do drugega.",
          "Dvojna točka: če je bila v akciji vsaj ena kombinacija s tretjim igralcem.",
          "Jokerji: ne smejo podati drug drugemu direktno.",
          "Dotiki po ravneh (glej A/B/C) – usmeritev, ne absolutna omejitev.",
          "V srednji coni ni duelov z žogo ob nogi – če si pod pritiskom, igraj (prepoved preigravanja v srednji coni).",
        ],
        poudarki: [
          "Ko je podaja naprej zaprta: povratna podaja in tretji igralec, ki je obrnjen.",
          "Stranska jokerja držita širino – ne zapirata prostora soigralcem.",
          "Igralec za hrbtom branilca (med linijami) se giblje, dokler ni na podajni liniji.",
          "Po izgubi žoge 5 s protipritiska (pripravlja PO2).",
        ],
        principi: ["N2", "N4", "N5", "N6"],
        progresija: [
          "Jokerji en dotik.",
          "Točka velja samo, če globinski joker prejme podajo iz srednje cone.",
          "Odstrani stranske jokerje (6v6 + 2) – manj prostora, več pritiska.",
        ],
        regresija: ["Brez pravila o srednji coni.", "7v5 v korist ekipe v posesti."],
        povezavaSTekmo:
          "Globinska jokerja predstavljata vratarja in napadalca, stranska pa bočne branilce/krila. Isti vzorec kot gradnja 1-4-3-3: privabi, povratna podaja, tretji igralec, napredovanje (N2, N4).",
        diagram: diagramPoz32,
        kognitivniCilj: "Ko je podaja naprej zaprta, prepoznati, kdo je tretji igralec (obrnjen, na podajni liniji), in ga uporabiti; joker prepozna, kdaj žogo zadrži in kdaj jo takoj vrne.",
        intervali: "3 serije × 4 min, 1 min aktivnega odmora.",
        rotacije: "Jokerji A se po vsaki seriji zamenjajo: A-igralci z igrišča A gredo za jokerje na igrišči B in B/C, dosedanji jokerji v 5v5 na igrišču A – vsak igralec A je največ eno serijo joker.",
        abc: {
          A: "Igrišče 30 × 22 m (manj prostora); jokerji 1 dotik kot usmeritev; točka velja samo, če globinski joker prejme podajo iz srednje cone. Kot jokerji pri B in C: kakovost podaje in komunikacija (»obrni se«, »nazaj«).",
          B: "32 × 30 m, osnovna pravila; 2–3 dotiki kot usmeritev; prepoved preigravanja v srednji coni.",
          C: "Mešano z B, 32 × 30 m; brez omejitve dotikov; v srednji coni preigravanje dovoljeno; točka tudi po povratni podaji (ne le po tretjem igralcu).",
        },
        merila: ["Točke po tretjem igralcu na serijo na ekipo: A ≥ 3, B ≥ 2, B/C ≥ 1.", "Izgubljene žoge v srednji coni: ≤ 2 na serijo na ekipo."],
      },
      {
        st: 4,
        naslov: "Igra 1-4-3-3 na 2 gola – kombinacije v igri",
        zacetek: "18:37",
        konec: "18:53",
        cilj: "Prenos kombinacij (povratna, dvojna podaja, tretji igralec) v igro z jasno strukturo 1-4-3-3.",
        prostor: "Igralno polje 52 × 44 m z velikima goloma; ob strani cona 16 × 11 m za rondo čakajoče ekipe.",
        igralci: "3 ekipe po 12 + vratar: ekipa A (12 A), ekipa B (12 B), mešana ekipa (4 A + 2 B + 6 C). 2 ekipi igrata (10 + vratar, 2 menjavi rotirata), tretja ob strani igra 2 ronda 4v2.",
        oprema: ["2 velika gola (1 prenosni)", "Majice v 3 barvah", "10 žog za goloma", "4 stožci za cono ronda"],
        potek: [
          "3 tekme po 4,5 min, vmes 30 s za menjavo: A–B, B–mešana, A–mešana (stalni razpored, ne »zmagovalec ostane« – vsaka ekipa igra 2 tekmi).",
          "Čakajoča ekipa: rondo 6v3 / 7v3 v coni ob strani (2 dotika).",
          "Vratar čakajoče ekipe dela s trenerjem vratarjev za golom.",
        ],
        pravila: [
          "Gol = 1 točka.",
          "Gol po kombinaciji s tretjim igralcem ali dvojni podaji = 2 točki.",
          "Gol po podaji igralcu v coni med linijami = 2 točki.",
          "Začetek vsake akcije pri vratarju (gradnja od zadaj – N1).",
        ],
        poudarki: [
          "Struktura: centralna branilca široko, 6 med njima ali pred njima, krila na širini.",
          "Ko je ena stran zaprta: povratna podaja in menjava strani (N6).",
          "Ne iščemo duela, ko je soigralec prost – trener po akciji kratko vpraša: »Kdo je bil prost?«",
          "Varovanje: vsaj 3 + 1 za žogo – centralna branilca, bočni šibke strani v notranjosti in 6 (PO1).",
        ],
        principi: ["N1", "N4", "N5", "N6", "PO1"],
        progresija: ["Največ 3 dotiki za igralce v polju.", "Gol velja samo, če so vsi igralci ekipe čez sredinsko črto polja."],
        regresija: ["Brez omejitve dotikov in brez obveznega začetka pri vratarju."],
        povezavaSTekmo:
          "Igra v sistemu 1-4-3-3 z isto strukturo kot na tekmi; točkovanje nagrajuje racionalne kombinacije namesto duelov.",
        diagram: diagramIgra44,
        kognitivniCilj: "Po vsaki akciji igralec zna odgovoriti »Kdo je bil prost?« – zaznavanje prostega igralca pred odločitvijo za duel.",
        intervali: "3 × 4,5 min, 30 s menjave; čakajoča ekipa v rondu (aktivni odmor).",
        rotacije: "Stalni razpored tekem; v ekipi 2 menjavi rotirata vsake 1,5 min; v mešani ekipi igralci A igrajo na pozicijah 6 in 8 (povezovanje).",
        abc: {
          A: "Proti mešani ekipi A igra z enim igralcem manj (9 + vratar); 2–3 dotiki kot usmeritev; gol po kombinaciji s tretjim = 2 točki, gol po duelu = 0.",
          B: "Osnovna pravila; od B pričakujemo stabilno gradnjo od vratarja in menjavo strani.",
          C: "V mešani ekipi C igrajo na krilu in bočnem branilcu (več časa in prostora); brez omejitve dotikov; igralec A ob njih je »povezovalec«, ne izvajalec vseh akcij.",
        },
        merila: ["Akcije s tretjim igralcem na tekmo na ekipo: ≥ 3 (A ≥ 4).", "Pravilen odgovor na »Kdo je bil prost?« pri ≥ 2 od 3 vprašanj."],
      },
      {
        st: 5,
        naslov: "Ohlajanje in povratna informacija",
        zacetek: "18:53",
        konec: "19:00",
        cilj: "Postopna umiritev in utrditev ključnega sporočila treninga.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: [
          "2 min lahek tek in hoja (v mrazu brez dolgega statičnega raztezanja na prostem).",
          "3 min pogovor v krogu: 2 vprašanji igralcem (glej poudarke).",
          "Raztezanje v garderobi, ne na igrišču.",
        ],
        pravila: ["Igralci takoj oblečejo dodatne sloje."],
        poudarki: [
          "Vprašanje 1: »Kdaj je bila povratna podaja boljša rešitev od duela?«",
          "Vprašanje 2: »Kako ste prepoznali, da je tretji igralec prost?«",
        ],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Igralci sami ubesedijo rešitev – podpora samostojnemu odločanju (identiteta).",
        kognitivniCilj: "Igralec z lastnimi besedami opiše situacijo, v kateri je izbral povratno podajo ali tretjega igralca.",
        intervali: "7 min: 4 min ohlajanje, 3 min pogovor po ravneh.",
        rotacije: "Pogovor v 3 krogih (A, B, C), vsak trener vodi eno skupino.",
        abc: {
          A: "»Kdaj si izbral tretjega igralca namesto povratne podaje in zakaj?«",
          B: "»Kdaj je bila povratna podaja boljša rešitev od duela?«",
          C: "»Kdaj si pred sprejemom pogledal čez ramo in kaj si videl?«",
        },
        merila: ["Vsak igralec navede vsaj en konkreten primer s treninga."],
      },
    ],
    vratarji: [
      "18:00–18:08: aktivacija s trenerjem vratarjev (lovljenje nizkih in srednjih žog, padci na obe strani).",
      "18:08–18:18: igra z nogo – sprejem in podaja pod pritiskom trenerja (priprava na vlogo globinskega jokerja).",
      "18:20 dalje: globinska jokerja v pozicijski igri, nato vratarja v igri; vratar čakajoče ekipe dela s trenerjem vratarjev za golom.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Vse vaje 2–4 nagrajujejo kombinacije namesto duela." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaji 3 in 4 vsebujeta nasprotnika, smer in prehod." },
      { kriterij: "Intenzivnost", cilj: "Zmerna do visoka v vajah 3–4; prilagodi, če je tekma v soboto." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 45 od 60 min; nihče ne stoji več kot 1 min." },
      { kriterij: "Število ponovitev", cilj: "Vsak igralec ≥ 15 akcij s tretjim igralcem/dvojno podajo (vaji 2–3)." },
      { kriterij: "Kakovost odločanja", cilj: "Opazuj: manj preigravanj v srednji coni proti koncu vaje 3." },
      { kriterij: "Individualna vključenost", cilj: "Vsi igralci rotirajo v vlogo jokerja in branilca v rondu." },
      { kriterij: "Prenos v tekmo", cilj: "Na naslednji tekmi štej kazalnike prioritete 1 (izhodiščna meritev)." },
    ],
  },
  // ===================== DECEMBER · PRIORITETA 1 (8. – 18. 12. 2026) =====================
  // Teden 7.–13. 12. po dejanskem urniku: tor 16:50–18:00 (MD-4), sre 19:45–21:00 (MD-3), pet 18:00–19:00 (MD-1), sob 13:00 NK Opatija – NK Ljubljana U-15 Jani Vahčič (ni zimska liga).
  trening20261208,
  trening20261209,
  trening20261211,
  // Teden 14.–20. 12. po urniku in Prilogi C (tema A1 ↔ protitema D3): lib/teden-2026-12-14.ts
  trening20261215,
  trening20261217,
  // Petek 18. 12. po urniku kluba odpade (trening20261218 ostane v lib/teden-2026-12-14.ts za ponovno uporabo).
  // ===================== PRIPRAVE · TEDEN 1 (11. – 17. 1. 2027) =====================
  {
    id: "2027-01-11",
    sklop: "Priprave · T1",
    datum: "Ponedeljek, 11. 1. 2027 (T1-1)",
    ura: "po urniku",
    trajanje: 90,
    lokacija: "VU",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Začetek priprav: meritve, standardizirano ogrevanje, 30-15 IFT, rondo",
    ciljTreninga:
      "Izmeriti izhodiščno stanje (rast, intermitentna vzdržljivost) in igralce varno vrniti k žogi po treh tednih odmora.",
    predpostavke: [
      "Teden 1: T1-1 pon, T1-2 sre, T1-3 čet, T1-4 pet, tekma sob 16. 1. Če je tekma v nedeljo, T1-2 do T1-4 zamakni za en dan.",
      "Med T1-1 (maksimalni test) in T1-2 je vsaj en prost dan (pravilo 48 ur).",
      "Za 30-15 IFT: zvočni posnetek na telefonu + prenosni zvočnik, ~30 stožcev, merilni trak 50 m.",
      "Za meritve: tehtnica, merilni trak (ali višinomer) ob steni, klop/stol znane višine za sedno višino.",
    ],
    posebnosti: [
      "Igralci prinesejo dnevnik odmora – trener ga pobere ob prihodu (podatek o pripravljenosti).",
      "Ogrevanje pred testom je standardizirano – v T8 ga ponovimo identično, sicer rezultati niso primerljivi.",
      "Vratarji tečejo test kot igralci (vzdržljivost je pomembna tudi za vratarja), po en vratar na progo; po rondu še osnovno vratarsko ogrevanje brez skokov.",
      "Po testu le nizka intenzivnost; igralci se takoj oblečejo (mraz + izčrpanost).",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Meritve in aktivacija v rotaciji",
        zacetek: "0'",
        konec: "20'",
        cilj: "Izmeriti telesno višino, sedno višino in maso (ocena biološke zrelosti) brez stanja na mrazu.",
        prostor: "Ob igrišču (meritve) in tretjina VU (aktivacija).",
        igralci: "3 skupine po 12 + 1 vratar v vsaki skupini.",
        oprema: ["Tehtnica", "Merilni trak / višinomer", "Klop znane višine", "Seznam igralcev", "10 žog"],
        potek: [
          "Postaja 1 (trener 1): telesna in sedna višina.",
          "Postaja 2 (trener 2): telesna masa in pobiranje dnevnikov odmora.",
          "Postaja 3: podaje v parih in žongliranje v gibanju (samostojno).",
          "Menjava vsakih ~6 min.",
        ],
        pravila: ["Meritve brez copat, v trenirki brez bunde.", "Na postaji 3 nihče ne stoji."],
        poudarki: ["Natančnost meritev (na 0,5 cm) – iz njih izračunamo odmik od PHV."],
        principi: [],
        progresija: [],
        regresija: ["Če meritve ne gredo v 20 min: dokončaj jih na T1-3."],
        povezavaSTekmo: "Podatek o zrelosti določa individualno doziranje skokov in šprintov v celotnih pripravah.",
      },
      {
        st: 2,
        naslov: "Standardizirano ogrevanje",
        zacetek: "20'",
        konec: "35'",
        cilj: "Popolna priprava na maksimalen test; enako ogrevanje kot v T8.",
        prostor: "Polovica VU.",
        igralci: "Vsi igralci.",
        oprema: ["Stožci"],
        potek: [
          "Preventivno ogrevanje – 1. del (tekalne vaje, 8 min).",
          "Dinamično raztezanje in šprinterska abeceda (4 min).",
          "3 progresivni teki 40 m (60 %, 75 %, 85 %), med njimi hoja nazaj.",
        ],
        pravila: ["Vsak trener vodi ogrevanje po istem zapisu, da ga v T8 lahko ponovi."],
        poudarki: ["Brez maksimalnih šprintov pred testom."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Preventivno ogrevanje je osnova ogrevanja v celotnih pripravah.",
      },
      {
        st: 3,
        naslov: "30-15 Intermittent Fitness Test",
        zacetek: "35'",
        konec: "60'",
        cilj: "Izmeriti VIFT – osnova za individualne razdalje pri intervalnem teku (T1-2, T2).",
        prostor: "3 vzporedne proge po 40 m na VU, vsaka 15 m široka (glej diagram).",
        igralci: "Proge A, B in C, na vsaki 12 igralcev + 1 vratar; na vsaki progi en trener beleži (potrebni 3 merilci).",
        oprema: ["Telefon + zvočnik", "~30 stožcev", "Merilni trak", "Seznam igralcev in pisalo"],
        potek: [
          "Igralci tečejo po zvočnih signalih: 30 s teka v ritmu signalov, 15 s pasivnega odmora (hoja do najbližje črte).",
          "Začetna hitrost 8 km/h, vsaka stopnja +0,5 km/h.",
          "Ko igralec tretjič ne doseže tolerančne cone, izstopi in trenerju pove svoje ime; trener zapiše zadnjo v celoti opravljeno stopnjo (VIFT).",
        ],
        pravila: [
          "Igralec mora ob signalu biti v 3-metrski coni ob črti.",
          "Izstop po tretji zamudi (ne po prvi).",
          "Vsak teče na svoji ravni liniji, brez prehitevanja čez druge.",
        ],
        poudarki: ["Glasna spodbuda do konca – test je maksimalen.", "Trener sproti beleži izstope; po testu igralci hodijo, ne sedejo."],
        principi: [],
        progresija: [],
        regresija: ["Igralec z bolečino ali boleznijo ne teče testa – opravi ga v T2."],
        povezavaSTekmo: "VIFT neposredno napoveduje sposobnost ponavljanja visoko intenzivnih akcij na tekmi.",
        diagram: diagramIFT,
      },
      {
        st: 4,
        naslov: "Rondo 5v2 – sproščeno",
        zacetek: "60'",
        konec: "78'",
        cilj: "Ponovni stik z žogo po testu, nizka intenzivnost, veliko dotikov.",
        prostor: "5 mrež 12 × 12 m (kot 4. 12.).",
        igralci: "4 skupine po 7 (5v2) in 1 skupina po 8 (6v2) – 5 mrež; 5v2 ostane, ker daje dovolj rešitev za podajo. Vratarji vključeni kot napadalci.",
        oprema: ["16 stožcev", "8 žog", "Majice"],
        potek: ["Serije po 2 min z menjavo branilcev, skupaj ~16 min."],
        pravila: ["2 dotika.", "Razcepna podaja = točka."],
        poudarki: ["Odprto telo, pogled pred sprejemom (N3).", "Gibanje za odpiranje podajne linije."],
        principi: ["N3", "N6"],
        progresija: ["1 dotik v zadnjih 2 serijah."],
        regresija: ["3 dotiki."],
        povezavaSTekmo: "Nadaljevanje prioritete 1 iz decembra – kontinuiteta vsebin pred in po odmoru.",
        diagram: diagramRondo,
      },
      {
        st: 5,
        naslov: "Ohlajanje in uvodni sestanek",
        zacetek: "78'",
        konec: "90'",
        cilj: "Predstaviti cilje priprav in sistem spremljanja.",
        prostor: "Ob igrišču / garderoba.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: [
          "3 min lahek tek in hoja.",
          "Sestanek (8 min): cilj prvenstva 13. 3., ritem tekem vsakih 14 dni, omejitev minut v T1.",
          "Razlaga RPE 1–10 in kratkega vprašalnika o počutju (spanje, utrujenost, bolečine, počutje).",
        ],
        pravila: ["Po vsakem treningu igralec poroča RPE."],
        poudarki: ["Igralci razumejo, zakaj omejujemo minute in merimo obremenitev."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Samostojnost in odgovornost igralcev (identiteta).",
      },
    ],
    vratarji: [
      "0'–20': meritve kot igralci (višina, sedna višina, masa).",
      "20'–35': standardizirano ogrevanje skupaj z ekipo.",
      "35'–57': vratarji tečejo 30-15 IFT kot igralci (vzdržljivost je pomembna tudi za vratarja).",
      "60' dalje: rondo, nato osnovno vratarsko ogrevanje (lovljenje, padci) – brez skokov in visokih žog po odmoru.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Vsi igralci izmerjeni in testirani (ali dogovorjen nadomestni termin)." },
      { kriterij: "Reprezentativnost igre", cilj: "Ni cilj tega treninga (testni dan)." },
      { kriterij: "Intenzivnost", cilj: "Maksimalna v testu, nato nizka." },
      { kriterij: "Aktivni čas igralcev", cilj: "Nihče ne čaka pri miru dlje od 2 min." },
      { kriterij: "Število ponovitev", cilj: "—" },
      { kriterij: "Kakovost odločanja", cilj: "Rondo: razcepne podaje kljub utrujenosti." },
      { kriterij: "Individualna vključenost", cilj: "Vsak igralec ima VIFT in meritve v tabeli." },
      { kriterij: "Prenos v tekmo", cilj: "VIFT uporabljen pri T1-2 (individualne razdalje)." },
    ],
  },
  {
    id: "rezerva-2027-01-13",
    sklop: "Priprave · T1",
    datum: "Sreda, 13. 1. 2027 (T1-2)",
    ura: "po urniku",
    trajanje: 90,
    lokacija: "VU",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Vzdržljivost: intervalni tek po VIFT, igra v posesti in izhod z vratarjem in šestico (prioriteta 1)",
    ciljTreninga:
      "Razvijati aerobno moč z individualno doziranim intervalnim tekom in z igro, ki nadaljuje racionalno igro v posesti (povratna podaja, tretji igralec), ter začeti prvo tekmovalno vajo pomladi (izhod z vratarjem in 6).",
    predpostavke: [
      "VIFT vseh igralcev je znan iz T1-1. Igralci brez testa tečejo v skupini 1.",
      "Če je na voljo le 75 min: vajo 5 skrajšaj na 2 igri.",
    ],
    posebnosti: [
      "Obremenitev T1 = 60 % ciljne: intervalni tek pri 85 % VIFT (ne 90–95 %).",
      "Igralci z bolečinami po testu (mišična vnetica) opravijo intervale v skupini 1.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje z žogo: podajanje s tretjim igralcem",
        zacetek: "0'",
        konec: "15'",
        cilj: "Ogrevanje s tehniko podaje in sprejema v vzorcu tretjega igralca.",
        prostor: "6 trikotnikov 12 m na polovici VU.",
        igralci: "6 skupin po 6 (2 postaji več, enake mere).",
        oprema: ["12 stožcev", "8 žog"],
        potek: [
          "Preventivno ogrevanje – 1. del (6 min).",
          "Vzorec: A poda B, B vrne A (povratna podaja), A poda C (tretji igralec), C vodi naprej; menjava pozicij za podajo (9 min).",
        ],
        pravila: ["2 dotika, sprejem z nogo, ki je dlje od podajalca."],
        poudarki: ["Pogled čez ramo pred sprejemom.", "Povratna podaja v sprednjo nogo soigralca."],
        principi: ["N2", "N3"],
        progresija: ["1 dotik pri povratni podaji."],
        regresija: ["Večja razdalja, več dotikov."],
        povezavaSTekmo: "Isti vzorec kot pri gradnji 1-4-3-3 (CB – 6 – CB – 8).",
      },
      {
        st: 2,
        naslov: "Intervalni tek 15/15 po VIFT",
        zacetek: "15'",
        konec: "35'",
        cilj: "Aerobna moč z individualno razdaljo – vsak igralec dela pri enaki relativni intenzivnosti.",
        prostor: "Vzdolž VU, proge do 76 m (glej diagram).",
        igralci: "3 skupine glede na VIFT.",
        oprema: ["6 stožcev", "Štoparica / piščalka", "Seznam skupin"],
        potek: [
          "2 seriji × 6 min (12 ponovitev 15 s teka / 15 s odmora), med serijama 3 min hoje in pitja.",
          "Skupina 1 (VIFT < 18 km/h): 60 m · skupina 2 (18–20 km/h): 67 m · skupina 3 (> 20 km/h): 74 m.",
          "Razdalja = VIFT ÷ 3,6 × 15 × 0,85.",
        ],
        pravila: ["Na piščalko start, do stožca v 15 s, 15 s miruješ na mestu, nato nazaj."],
        poudarki: ["Enakomeren tempo – ne šprint na začetku.", "Kdor stožca 2-krat zapored ne doseže, gre v nižjo skupino."],
        principi: [],
        progresija: ["T2: 2 × 7 min pri 90 % VIFT."],
        regresija: ["2 × 5 min."],
        povezavaSTekmo: "Hitrejša regeneracija med visoko intenzivnimi akcijami na tekmi.",
        diagram: diagramIntervali,
      },
      {
        st: 3,
        naslov: "Pozicijska igra 6v6 + 4 jokerji – tretji igralec",
        zacetek: "35'",
        konec: "57'",
        cilj: "Nadaljevati prioriteto 1: preigrati pritisk s povratno podajo in tretjim igralcem.",
        prostor: "3 igrišča 32 × 30 m (na VU 1/2 ni prostora – takrat 3 × 30 × 22 m) (kot 4. 12.).",
        igralci: "3 igrišča (namesto 2) z enakimi merami, na vsakem 12 igralcev: 5v5 + 2 stranska jokerja (rotacija vsake 2 min); vratarji kot globinski jokerji (en na igrišče).",
        oprema: ["16 stožcev", "12 žog", "Majice v 2 barvah + jokerji"],
        potek: ["3 serije po 5 min, 1,5 min aktivnega odmora, menjava jokerjev."],
        pravila: [
          "Točka: od globinskega jokerja do drugega.",
          "Dvojna točka: s kombinacijo s tretjim igralcem.",
          "V srednji coni ni preigravanja.",
        ],
        poudarki: [
          "Ko je naprej zaprto: povratna podaja in tretji igralec.",
          "Stranski jokerji držijo širino (N5).",
        ],
        principi: ["N2", "N4", "N5", "N6"],
        progresija: ["Jokerji en dotik."],
        regresija: ["7v5 v korist ekipe v posesti."],
        povezavaSTekmo: "Igralci vajo poznajo iz decembra – hitrejši začetek in neposredna primerjava kakovosti.",
        diagram: diagramPoz32,
      },
      {
        ...P343_VAJE[0],
        st: 4,
        naslov: "Izhod z vratarjem in šestico (tekmovalna vaja T1, raven C)",
        zacetek: "57'",
        konec: "80'",
        cilj: "Prvi korak tekmovalne vaje pomladi: premoč z vratarjem in 6 v izhodu ter podaja naprej, ko je prva linija pritiska premagana.",
        prostor: "2 polovici VU (vsaka ~45 × 50 m) z velikim golom in ciljno cono 7 m; tretja skupina na 2 mrežah 14 × 14 m ob strani.",
        igralci: "3 skupine po 12 (sestavljene po položajih). Na vsaki polovici: vratar + 7 modrih (4, 5, 2, 3, 6, 8, 10) proti 5 rdečim. Tretja skupina: rondo 5 proti 1 na 2 mrežah (6 igralcev na mrežo).",
        intervali: "3 serije × 5 min, 1,5 min odmora s kratko korekcijo; vključno z 2 min prehoda.",
        rotacije: "Po vsaki seriji ena skupina iz izhoda v rondo in rondo skupina v izhod – vsak igralec 2 seriji v izhodu, 1 v rondu. Rdeči napadalci se menjajo vsako serijo.",
        potek: [
          "Raven C (T1): dva rdeča napadalca pritiskata, tretji le v senci pokriva 6 (ne napada žoge) – v coni pritiska je 5 proti 2.",
          "Vratar začne igro z nogo; modri s kratkimi podajami privabijo pritisk in najdejo prostega (6 ali bočni na šibki strani).",
          "Ko je prva linija premagana, podaja v ciljno cono na 8 ali 10 – točka. Rdeča vezna v ciljni coni branita pasivno.",
          "Ob izgubi rdeči napadajo velik gol (8 s), modri takoj protipritisk.",
        ],
        pravila: [
          "T1: prosti dotiki; trener pred podajo sme poimenovati prostega igralca.",
          "Točka samo, če je podaja v ciljno cono sledila izhodu čez prvo linijo.",
          "Vratar sme igrati z roko samo pri povratni podaji z glavo ali prsmi.",
        ],
        poudarki: [
          "»Poglej, preden pride!« – kdo je prost.",
          "»Privabi in pojdi!« – po tretji kratki podaji naprej.",
          "Kondicijski namen T1: aerobna osnova – daljše serije, nižji pritisk, veliko dotikov z žogo.",
        ],
        progresija: ["T4: raven B (5 proti 3, 2 dotika) – Metodika → Tekmovalne vaje."],
        regresija: ["Rdeči samo 1 napadalec v pritisku (5 proti 1)."],
        merila: [
          "Izhodi čez prvo linijo brez izgube / vsi začetki (T1: izhodišče, zapiši odstotek).",
          "Naslednja podaja po izhodu gre naprej (da/ne).",
        ],
        povezavaSTekmo:
          "Na tekmi zimske lige 16./17. 1. štej izhode iz vratarja čez prvo linijo – isto merilo kot v vaji (Metodika → Tekmovalne vaje).",
      },
      {
        st: 5,
        naslov: "Ohlajanje",
        zacetek: "80'",
        konec: "90'",
        cilj: "Umiritev in poročanje obremenitve.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: ["Lahek tek in hoja 4 min.", "Vsak igralec sporoči RPE (1–10)."],
        pravila: ["Raztezanje v garderobi."],
        poudarki: ["Primerjava RPE s pričakovanim (cilj: 5–6)."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Spremljanje obremenitve za varen T2.",
      },
    ],
    vratarji: [
      "0'–15': vratarsko ogrevanje (lovljenje, kratke podaje z nogo).",
      "15'–32': namesto intervalnega teka vratarski intervali: 6 × (20 s reakcije, padci in vstajanja / 40 s odmor), 2 seriji.",
      "35'–57': s trenerjem vratarjev ali v pozicijski igri.",
      "57'–80': dva vratarja v izhodu (začneta vsako akcijo z nogo, tretji centralni branilec); tretji vratar s trenerjem vratarjev – podaje z nogo pod pritiskom; menjava po vsaki seriji.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Intervali po VIFT + igra s prioriteto 1." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaji 3 in 4 z nasprotnikom, smerjo in prehodom (vaja 4 z ob izgubi napadom na velik gol)." },
      { kriterij: "Intenzivnost", cilj: "Zmerna (RPE ekipe 5–6)." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 65 od 90 min." },
      { kriterij: "Število ponovitev", cilj: "24 intervalov na igralca; ≥ 15 kombinacij s tretjim igralcem." },
      { kriterij: "Kakovost odločanja", cilj: "Manj preigravanj v srednji coni kot 4. 12." },
      { kriterij: "Individualna vključenost", cilj: "Vsak igralec v pravi VIFT skupini." },
      { kriterij: "Prenos v tekmo", cilj: "Na tekmi 16./17. 1. opazuj kombinacije s tretjim igralcem in štej izhode iz vratarja čez prvo linijo." },
    ],
  },
  {
    id: "2027-01-14",
    sklop: "Priprave · T1",
    datum: "Četrtek, 14. 1. 2027 (T1-3)",
    ura: "po urniku",
    trajanje: 75,
    lokacija: "VU1/2",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Testi CMJ, šprint 30 m in 20 m z vodenjem, osnovni program moči, igra 3v3 + 1",
    ciljTreninga:
      "Izmeriti eksplozivnost ter hitrost brez žoge in z njo, naučiti tehniko osnovnih vaj moči (lastna teža, v paru) in kratko visoko intenzivno igro (MD-2).",
    predpostavke: [
      "Telefon s počasnim posnetkom (240 fps) za šprint in aplikacija za merjenje skoka za CMJ.",
      "Tekma v soboto: to je MD-2 – maksimalni šprinti so primerni, volumen moči je majhen (tehnika).",
    ],
    posebnosti: [
      "Igralci v obdobju hitre rasti (iz meritev T1-1): pliometrija le polovica doskokov.",
      "Vratarji: test CMJ, nato trener vratarjev.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje: preventivni del in šprinterska abeceda",
        zacetek: "0'",
        konec: "15'",
        cilj: "Popolna priprava na maksimalne šprinte in skoke.",
        prostor: "Polovica VU1/2.",
        igralci: "Vsi.",
        oprema: ["Stožci"],
        potek: ["Preventivno ogrevanje – 1. in 2. del (10 min).", "Šprinterska abeceda + 3 pospeški 20 m (5 min)."],
        pravila: ["Enako ogrevanje bo pred testom v T8."],
        poudarki: ["Kakovost doskoka pri vajah 2. dela preventivnega ogrevanja (kolena nad prsti)."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Preventiva poškodb kolena in gležnja.",
      },
      {
        st: 2,
        naslov: "Testne postaje: šprint 30 m · 20 m z vodenjem in proga s 3 rezi · CMJ",
        zacetek: "15'",
        konec: "41'",
        cilj: "Izhodiščne vrednosti hitrosti brez žoge in z njo ter eksplozivne moči (primerjava v T8).",
        prostor: "VU1/2: proga 35 m, 2 progi 20 m z vodenjem in proga s 3 rezi, prostor za CMJ (glej diagram).",
        igralci: "Vsi skupaj v 6 progah (vodenje na signal), nato 3 skupine po 12, menjava vsakih 7 min.",
        oprema: ["4 telefoni (10 m, 20 m, 30 m, CMJ)", "Štoparica za progo s 3 rezi", "14 stožcev", "12 žog", "Seznam igralcev"],
        potek: [
          "Uvod (5 min): vodenje na signal (Metodika → Hitrost z žogo, vaja 1) – 2 × 4 po 15 m, odmor 45 s; priprava na test z žogo.",
          "Postaja 1 – šprint 30 m: 2 poskusa, start iz mirovanja 0,5 m za črto, vmes 2 min odmora. Vmesna časa na 10 m in 20 m, končni čas na 30 m (20 m brez žoge je primerjava za test z žogo).",
          "Postaja 2 – hitrost z žogo: 20 m z vodenjem (2 poskusa, žoga prečka črto pod nadzorom, v 2 m od igralca), nato proga s 3 rezi (1 × levo, 1 × desno; čas + napake).",
          "Postaja 3 – CMJ: 3 skoki, vmes 30 s; šteje najboljši. Čakajoči: podaje v trikotniku z dvojno podajo.",
        ],
        pravila: [
          "Vsak igralec vedno enako izvede start in skok (zapiši izvedbo za T8).",
          "Primanjkljaj žoge = čas 20 m z vodenjem – čas 20 m brez žoge (manjši je boljši).",
        ],
        poudarki: [
          "Snemanje pravokotno na ciljno črto, telefon na stativu ali trdni podlagi.",
          "Pri vodenju šteje le poskus, ko žoga ostane pod nadzorom – sicer ponovi po 2 min.",
        ],
        principi: [],
        progresija: [],
        regresija: ["Igralec z bolečino ne izvaja šprinta ne testa z žogo."],
        povezavaSTekmo: "Hitrost in eksplozivnost sta ključni v prehodih in duelih; hitrost z žogo v protinapadu.",
        diagram: diagramTesti,
      },
      {
        st: 3,
        naslov: "Osnovni program moči (lastna teža, v paru)",
        zacetek: "41'",
        konec: "55'",
        cilj: "Naučiti tehniko vaj moči in preventivnih vaj, ki jih bomo stopnjevali do T5.",
        prostor: "Polovica VU1/2, pari.",
        igralci: "18 parov.",
        oprema: ["—"],
        potek: [
          "2 kroga: počep 8, razkoračni počep 8/nogo, dvig medenice 10, sklece 8, opora 30 s.",
          "Nordijski upogib asistiran (partner drži gležnje) 2 × 3.",
          "Kopenhagenska opora s kratko ročico (koleno na partnerjevih rokah) 2 × 15 s/stran.",
          "Tehnika doskoka: 2 × 5 skokov z mehkim doskokom in zadržkom 2 s.",
        ],
        pravila: ["Kakovost pred številom; trener popravlja tehniko."],
        poudarki: [
          "Kolena v smeri prstov, hrbet raven.",
          "Nordijski upogib: počasi navzdol, roke ujamejo padec.",
        ],
        principi: [],
        progresija: ["T2: 2 × 10, nordijski 2 × 4."],
        regresija: ["Igralci v hitri rasti: brez skokov, nordijski 2 × 2."],
        povezavaSTekmo: "Moč zadnje lože in primikalk zmanjšuje tveganje mišičnih poškodb v šprintu in duelu.",
      },
      {
        st: 4,
        naslov: "3v3 + 1 joker z vodenjem čez črto",
        zacetek: "55'",
        konec: "70'",
        cilj: "Kratka visoko intenzivna igra: pospeševanja, zaviranja, dueli, hitri prehodi.",
        prostor: "5 igrišč 22 × 16 m s končnima conama 2,5 m.",
        igralci: "5 × (3v3 + 1 joker) = 35 igralcev; 36. igralec je drugi joker na enem igrišču (rotacija).",
        oprema: ["32 stožcev", "12 žog", "Majice"],
        potek: ["3 serije × 2 min, odmor 2 min; po vsaki seriji drug joker."],
        pravila: ["Točka: vodenje žoge v nasprotnikovo končno cono.", "Joker igra z ekipo v posesti, 2 dotika."],
        poudarki: [
          "Po izgubi žoge takoj pritisk (PO2).",
          "Z jokerjem povratna podaja, nato napad prostora (N2).",
        ],
        principi: ["N2", "PO2"],
        progresija: ["T3: 4–5 serij × 2–3 min."],
        regresija: ["4v4 brez jokerja na večjem prostoru (manj intenzivno)."],
        povezavaSTekmo: "Intenzivnost duelov in prehodov tekme v majhnem prostoru.",
        diagram: diagramSSG3v3,
      },
      {
        st: 5,
        naslov: "Ohlajanje",
        zacetek: "70'",
        konec: "75'",
        cilj: "Umiritev in poročanje RPE.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: ["Lahek tek in hoja 3 min, RPE."],
        pravila: ["Raztezanje v garderobi."],
        poudarki: [],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "—",
      },
    ],
    vratarji: [
      "0'–15': preventivno ogrevanje z ekipo.",
      "15'–41': testi CMJ in šprint 30 m z ekipo (vratarji se testirajo enako; test z vodenjem le po želji).",
      "41'–55': program moči z ekipo + dodatno: stabilizacija ramen (opora, plazenje).",
      "55' dalje: vratarski blok – odrivi v stran (nizki in srednji), 3 serije × 6 na stran.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Vsi testirani; tehnika moči naučena." },
      { kriterij: "Reprezentativnost igre", cilj: "3v3 + 1 z jasno smerjo in prehodi." },
      { kriterij: "Intenzivnost", cilj: "Visoka pri šprintih in 3v3, nizka pri moči." },
      { kriterij: "Aktivni čas igralcev", cilj: "Čakajoči pri CMJ podajajo – nihče ne stoji." },
      { kriterij: "Število ponovitev", cilj: "8 vodenj na signal, 2 šprinta, 2 × 20 m z vodenjem, proga s 3 rezi L + D, 3 skoki, 2 kroga moči na igralca." },
      { kriterij: "Kakovost odločanja", cilj: "3v3: uporaba jokerja namesto duela." },
      { kriterij: "Individualna vključenost", cilj: "Prilagoditev za igralce v hitri rasti." },
      { kriterij: "Prenos v tekmo", cilj: "Svežina za soboto – brez utrujenosti v petek." },
    ],
  },
  {
    id: "rezerva-2027-01-15",
    sklop: "Priprave · T1",
    datum: "Petek, 15. 1. 2027 (T1-4)",
    ura: "po urniku",
    trajanje: 60,
    lokacija: "MU ali ODBOJ",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Aktivacija pred tekmo, osnovna organizacija standardnih situacij, plan minut",
    ciljTreninga: "Svežina za tekmo 16. 1., jasna organizacija ekipe in razdelitev minut (največ 45 min na igralca).",
    predpostavke: [
      "Zimska liga: Modri (A ekipa) in Beli (B + C) igrata vsak svojo tekmo 2 × 40 min; leteče menjave so dovoljene.",
      "Vratarji: za Modre branita 2 vratarja (eden je iz B), tretji vratar brani za Bele in je po potrebi rezerva Modrih (razpored na strani Ekipe, polje Liga).",
      "Modri: 16 igralcev v polju + 2 vratarja · Beli: 20 igralcev v polju + 1 vratar.",
    ],
    posebnosti: [
      "Nizek volumen – nobena vaja ne sme biti utrujajoča.",
      "Plan minut igralcem povej na tem treningu, ne šele na tekmi.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Rondo 5v2 in reakcijski šprinti",
        zacetek: "0'",
        konec: "18'",
        cilj: "Aktivacija in hitrost reakcije.",
        prostor: "5 mrež 12 × 12 m.",
        igralci: "4 skupine po 7 (5v2) in 1 skupina po 8 (6v2) – 5 mrež; 5v2 ostane, ker daje dovolj rešitev za podajo.",
        oprema: ["16 stožcev", "8 žog"],
        potek: [
          "Preventivno ogrevanje – 1. del skrajšano (5 min).",
          "Rondo 5v2, 4 serije × 2 min (8 min).",
          "Reakcijski šprinti 5 m na vizualni signal trenerja, 4 ponovitve (5 min).",
        ],
        pravila: ["Rondo: 2 dotika."],
        poudarki: ["Hitrost odločitve, ne hitrost teka."],
        principi: ["N3"],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Ostrina pred tekmo brez utrujenosti.",
        diagram: diagramRondo,
      },
      {
        st: 2,
        naslov: "Igra 7v7 nizke intenzivnosti – struktura gradnje",
        zacetek: "18'",
        konec: "35'",
        cilj: "Ponoviti strukturo 1-4-3-3 pri gradnji v igri brez visoke obremenitve.",
        prostor: "MU, 2 igrišči ali eno igrišče z menjavo.",
        igralci: "Modri (A) in Beli (B + C) ločeno, v postavah za tekmo; 6v6 na 3 igriščih ali z menjavo.",
        oprema: ["Mali ali veliki goli", "Majice"],
        potek: ["2 × 6 min, med njima 2 min; na pol hitrosti pritiska nasprotnika."],
        pravila: ["Nasprotnik pritiska s 50 % – cilj je struktura, ne boj."],
        poudarki: ["Centralna branilca široko, 6 med linijama ali med branilcema (N1)."],
        principi: ["N1", "N5"],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Igralci vidijo svojo vlogo v ekipi, s katero bodo začeli.",
      },
      {
        st: 3,
        naslov: "Standardne situacije – osnovna organizacija",
        zacetek: "35'",
        konec: "52'",
        cilj: "Vsak igralec ve svojo nalogo pri kotu in prostem udarcu v obrambi in napadu.",
        prostor: "Kazenski prostor MU (ali ODBOJ s stožci).",
        igralci: "Obe ekipi (1. in 2. polčas) zaporedoma.",
        oprema: ["Žoge", "Stožci"],
        potek: [
          "Kot v obrambi: kombinirano – 3 v prostoru (prva vratnica, 6 m, druga vratnica), ostali pokrivajo igralce.",
          "Kot v napadu: 1 osnovna različica (napad prve vratnice + igralec na robu kazenskega prostora).",
          "Brez ponavljanja udarcev z glavo do utrujenosti – največ ~5 udarcev z glavo na igralca (smernice za mlade).",
        ],
        pravila: ["Hoja skozi pozicije, nato 3 izvedbe na polovični hitrosti."],
        poudarki: ["Kdo je odgovoren za odbite žoge na robu kazenskega prostora (O6)."],
        principi: ["O6", "N8"],
        progresija: ["V M3 (T7–T8) celoten sistem standardnih situacij."],
        regresija: [],
        povezavaSTekmo: "Standardne situacije odločajo izenačene tekme.",
      },
      {
        st: 4,
        naslov: "Plan minut in zaključek",
        zacetek: "52'",
        konec: "60'",
        cilj: "Igralci vedo, kdaj igrajo in koliko.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["Seznam ekip"],
        potek: [
          "Na igrišču je 10 igralcev × 80 min = 800 minut. Pri omejitvi 45 min potrebuje ekipa vsaj 18 igralcev v polju.",
          "Modri (16 v polju): 16 × 45 = 720 min – premalo. Posodi 2 igralca iz B (ta vikend ne igrata pri Belih) → 18 v polju, ~44 min na igralca. Druga možnost: najbolje pripravljeni igrajo do 50 min (zapiši izjemo).",
          "Beli (20 v polju, 18 po posoji): povprečno 40–44 min, vsak 35–45 min.",
          "Leteče menjave: menjuj v blokih po ~10 min (npr. 3–4 igralci naenkrat), da nihče ne preseže 45 min; pomočnik ob klopi sproti piše minute.",
          "Vratarji: Modra vratarja branita vsak en polčas (40 min). Vratar Belih brani celo tekmo – po tekmi preveri, kako se počuti (prva tekma po odmoru).",
          "Igralci, ki ne igrajo ali igrajo manj kot 20 min: dopolnilni trening na prvem treningu T2.",
        ],
        pravila: ["Omejitev 45 min velja brez izjem (tudi ob rezultatu)."],
        poudarki: ["Na tekmi opazujemo prioriteto 1 – izhodiščna meritev kazalnikov."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Varen vstop v tekmovanje po odmoru.",
      },
    ],
    vratarji: [
      "0'–18': aktivacija, kratke reakcijske naloge, lovljenje.",
      "18'–35': vratarji v igri 7v7 – začetek gradnje.",
      "35'–52': standardne situacije: postavitev zidu, komunikacija pri kotih, izhod na predložek.",
      "52': plan minut – kdo brani na tekmi.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Svežina + jasna organizacija." },
      { kriterij: "Reprezentativnost igre", cilj: "7v7 v strukturi 1-4-3-3." },
      { kriterij: "Intenzivnost", cilj: "Nizka (RPE ekipe 3–4)." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 40 od 60 min." },
      { kriterij: "Število ponovitev", cilj: "Vsak igralec vsaj enkrat na svoji poziciji pri standardnih situacijah." },
      { kriterij: "Kakovost odločanja", cilj: "—" },
      { kriterij: "Individualna vključenost", cilj: "Vsak igralec pozna svoje minute." },
      { kriterij: "Prenos v tekmo", cilj: "Na tekmi 16. 1. izmeri kazalnike prioritete 1 (izhodišče)." },
    ],
  },
  // ===================== PRIPRAVE · TEDEN 2 (18. – 24. 1. 2027) – brez tekme =====================
  {
    id: "2027-01-18",
    sklop: "Priprave · T2",
    datum: "Ponedeljek, 18. 1. 2027 (T2-1)",
    ura: "po urniku",
    trajanje: 75,
    lokacija: "MU ali VU1/2",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Moč in napetost: sprejem pod pritiskom, program moči (stopnja 2), prosti centralni branilec",
    ciljTreninga:
      "Stopnjevati moč in toleranco na pospeševanja/zaviranja ter izboljšati sprejem z odprtim telesom pod pritiskom nasprotnika.",
    predpostavke: [
      "T2 brez tekme: T2-1 pon, T2-2 sre, T2-3 pet, T2-4 sob (interna igra). Med napornimi dnevi je vedno prost dan.",
      "Ponedeljek je 48 ur po tekmi 16. 1. – igralci, ki so igrali, so pripravljeni na moč.",
      "Če ponedeljek ni na voljo: T2-1 v torek, T2-2 v četrtek, T2-3 v petek je takrat prepozno → hitrost združi z interno igro (glej T2-4, regresija).",
    ],
    posebnosti: [
      "Igralci, ki na tekmi 16. 1. niso igrali ali so igrali manj kot 20 min: na koncu dodatno 2 × 3 min 3v3 (dopolnilni trening).",
      "Igralci v hitri rasti: pliometrija polovica, nordijski 2 × 3.",
      "Po tekmi preveri vprašalnik počutja – igralci z oceno bolečin 4–5 izpustijo pliometrijo.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Preventivno ogrevanje (1. in 2. del)",
        zacetek: "0'",
        konec: "15'",
        cilj: "Preventivno ogrevanje in priprava na moč.",
        prostor: "Polovica igrišča.",
        igralci: "Vsi.",
        oprema: ["Stožci"],
        potek: ["1. del: tekalne vaje (8 min).", "2. del: moč, ravnotežje, skoki – stopnja 1→2 (7 min)."],
        pravila: ["Kakovost izvedbe pred hitrostjo."],
        poudarki: ["Kolena nad prsti pri doskokih in počepih."],
        principi: [],
        progresija: ["T3: 2. del na stopnji 2–3."],
        regresija: [],
        povezavaSTekmo: "Preventiva poškodb kolena in gležnja.",
      },
      {
        st: 2,
        naslov: "Sprejem pod pritiskom 1 + 1 (napadalec in branilec za hrbtom)",
        zacetek: "15'",
        konec: "27'",
        cilj: "Sprejem z odprtim telesom in prvi dotik stran od pritiska (N3) – individualna tehnika v kontekstu.",
        prostor: "7 kanalov 10 × 15 m.",
        igralci: "Skupine po 4: podajalec, sprejemalec, branilec, prejemnik na drugi strani.",
        oprema: ["28 stožcev", "14 žog"],
        potek: [
          "Podajalec poda sprejemalcu; branilec za njim pritiska.",
          "Sprejemalec se s prvim dotikom obrne stran od pritiska in poda prejemniku na drugi strani kanala.",
          "Menjava vlog po 4 ponovitvah. 3 serije: pasiven → polaktiven → aktiven branilec.",
        ],
        pravila: ["Pred sprejemom obvezen pogled čez ramo.", "Največ 2 dotika do podaje."],
        poudarki: [
          "Pogled čez ramo tik preden podajalec poda.",
          "Sprejem z nogo, ki je dlje od branilca.",
          "Če je branilec preblizu: povratna podaja podajalcu (racionalna rešitev, ne duel).",
        ],
        principi: ["N3", "N2"],
        progresija: ["Branilec povsem aktiven, en dotik za povratno podajo."],
        regresija: ["Branilec pasiven (le prisotnost)."],
        povezavaSTekmo: "Igralec 6 in 8 pri sprejemu s hrbtom proti nasprotnikovemu golu.",
      },
      {
        st: 3,
        naslov: "Program moči – stopnja 2 (lastna teža, v paru)",
        zacetek: "27'",
        konec: "47'",
        cilj: "Stopnjevati obseg moči in pliometrije iz T1.",
        prostor: "Polovica igrišča, pari.",
        igralci: "18 parov.",
        oprema: ["—"],
        potek: [
          "2 kroga × 10: počep, razkoračni počep/nogo, dvig medenice (enonožno 6/nogo), sklece; opora 40 s.",
          "Nordijski upogib 2 × 4 (partner drži gležnje).",
          "Kopenhagenska opora s kratko ročico 2 × 20 s/stran.",
          "Pliometrija ~50 dotikov: 3 × 5 skokov z doskokom in zadržkom, 2 × 10 poskokov z gležnji (pogo), 2 × 5 skokov v daljino z zadržkom.",
        ],
        pravila: ["Med serijami 45–60 s; trener popravlja tehniko."],
        poudarki: ["Mehak in tih doskok.", "Nordijski: čim počasneje navzdol."],
        principi: [],
        progresija: ["T3: enonožne vaje 3 × 8, nordijski 2 × 5."],
        regresija: ["Hitra rast: brez skokov v daljino, nordijski 2 × 3."],
        povezavaSTekmo: "Moč za duel, pospešek in zaviranje; preventiva mišic zadnje lože in primikalk.",
      },
      {
        ...P343_VAJE[1],
        st: 4,
        naslov: "Prosti centralni branilec: vstop z vodenjem (tekmovalna vaja T2, raven C)",
        zacetek: "47'",
        konec: "67'",
        cilj: "Prepoznati prostega centralnega branilca, ko pritiska le devetka, zamenjati stran in vstopiti v prostor z vodenjem; napetost s kratkimi dvoboji in zaviranjem.",
        prostor: "VU1/2 razdeljena po dolžini na 2 polji ~50 × 34 m, črta vstopa 20 m od gola; na vsakem velik gol z vratarjem. Na MU 2 polji 40 × 30 m.",
        igralci: "2 polji po 18: vratar + 8 modrih (4, 5, 2, 3, 6, 8, 7, 11) proti 5 rdečim (9, 2 vezna, 2 wingbacka) + 5 čakajočih, ki po vsaki seriji zamenjajo 5 igralcev. Tretji vratar s trenerjem vratarjev.",
        intervali: "4 × 3 min, 1,5 min odmora; vključno z 2 min prehoda.",
        rotacije: "Po vsaki seriji 5 čakajočih zamenja 5 igralcev (vedno tudi rdečo 9 – visoka intenzivnost); centralna branilca zamenjata stran.",
        potek: [
          "Igra se začne pri centralnem branilcu, ki ga pritiska 9; menjava strani neposredno ali prek vratarja ali 6.",
          "Raven C (T2): wingbacka le zapirata podajo po črti, ne pritiskata; trener pokaže prostega branilca.",
          "Prosti branilec po pregledu vstopi čez črto z vodenjem (1 točka) in nadaljuje s podajo krilu ali naprej (2 točki).",
          "Rdeči po osvojitvi napadajo velik gol v 8 s – modri takoj protipritisk.",
        ],
        poudarki: [
          "»Kdo je prost?« – pred menjavo strani.",
          "»Vstopi!« – ko je prostor pred branilcem prazen; »Podaj, če se zapre.«",
          "Kondicijski namen T2 (moč): kratki dvoboji, zaviranje in pospešek z vodenjem.",
        ],
        progresija: ["T4: raven B – wingbacka pritiskata (Metodika → Tekmovalne vaje, P1)."],
        regresija: ["Brez wingbackov, črta vstopa 15 m."],
        merila: [
          "Vstopi prostega branilca brez izgube / priložnosti (T2: izhodišče, zapiši).",
          "Podaje vstran brez namena (štej, primerjaj s T4).",
        ],
        povezavaSTekmo: "Ko nas pritiska ena devetka, je en branilec vedno prost – na interni igri 23. 1. štej vstope centralnih branilcev.",
      },
      {
        st: 5,
        naslov: "Dopolnilni del in ohlajanje",
        zacetek: "67'",
        konec: "75'",
        cilj: "Izenačiti obremenitev igralcev z malo minutami na tekmi 16. 1.",
        prostor: "Eno igrišče 22 × 16 m.",
        igralci: "Igralci z < 20 min na tekmi; ostali ohlajanje.",
        oprema: ["Žoge", "Stožci"],
        potek: ["Dopolnilni: 2 × 3 min 3v3, odmor 1,5 min.", "Ostali: lahek tek 3 min, raztezanje v garderobi.", "Vsi: RPE."],
        pravila: [],
        poudarki: [],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Enakomerna pripravljenost celotne ekipe.",
      },
    ],
    vratarji: [
      "0'–15': preventivno ogrevanje z ekipo.",
      "15'–27': igra z nogo pod pritiskom (sprejem in podaja s pritiskom trenerja za hrbtom).",
      "27'–45': program moči z ekipo + ramena.",
      "47'–67': dva vratarja v golih pri vaji »prosti centralni branilec« (povezava pri menjavi strani); tretji vratar s trenerjem vratarjev – strel s 16 m, odbitki; menjava po 2 serijah.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Moč, pospeševanja in sprejem pod pritiskom." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaji 2 in 4 z nasprotnikom." },
      { kriterij: "Intenzivnost", cilj: "Visoka v kratkih serijah vaje 4 (RPE 7–8), zmerna v ostalem." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 55 od 75 min." },
      { kriterij: "Število ponovitev", cilj: "≥ 12 sprejemov pod pritiskom na igralca; ~50 pliometričnih dotikov." },
      { kriterij: "Kakovost odločanja", cilj: "Povratna podaja, ko je branilec preblizu; prosti branilec vstopi samo v prazen prostor." },
      { kriterij: "Individualna vključenost", cilj: "Dopolnilni del opravljen; prilagoditve za hitro rast." },
      { kriterij: "Prenos v tekmo", cilj: "Sprejem z odprtim telesom pri 6 in 8 v interni igri (T2-4)." },
    ],
  },
  {
    id: "2027-01-19",
    sklop: "Priprave · T2",
    datum: "Sreda, 20. 1. 2027 (T2-2)",
    ura: "po urniku",
    trajanje: 90,
    lokacija: "VU",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Vzdržljivost: intervali 15/15 (90 % VIFT), 7v7 na končni coni, menjava strani prek šestice na velikem polju",
    ciljTreninga:
      "Stopnjevati aerobno moč in prenesti racionalno igro v posesti v večji prostor ter v menjavo strani prek šestice na velikem polju.",
    predpostavke: [
      "VIFT iz T1-1; igralci, ki testa niso opravili, tečejo v skupini 1.",
      "Na VU 4 prenosna vrata (4 m) za vajo menjave strani na obeh polovicah.",
      "Če je na voljo le 75 min: vajo 3 skrajšaj na 3 serije.",
    ],
    posebnosti: [
      "Vratarji: med intervali s trenerjem vratarjev (igra z nogo – priprava na gradnjo), v vaji 4 podaje z nogo pri menjavi strani.",
      "Pitje vode med serijami tudi v mrazu.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje: podajanje v rombu z menjavo strani",
        zacetek: "0'",
        konec: "15'",
        cilj: "Ogrevanje s tehniko podaje, tretjim igralcem in menjavo strani (N6).",
        prostor: "6 rombov (stranica 12 m) na polovici VU.",
        igralci: "6 skupin po 6 (2 postaji več, enake mere).",
        oprema: ["16 stožcev", "8 žog"],
        potek: [
          "Preventivno ogrevanje – 1. del (6 min).",
          "Romb: A → B (povratna podaja) → A → C (tretji igralec, obrnjen) → D (menjava strani); vsak sledi svoji podaji (9 min).",
        ],
        pravila: ["2 dotika; podaja v sprednjo nogo."],
        poudarki: ["Tretji igralec se odpre šele, ko je povratna podaja na poti (časovna usklajenost)."],
        principi: ["N2", "N6"],
        progresija: ["1 dotik."],
        regresija: ["Brez menjave strani."],
        povezavaSTekmo: "Vzorec 6 – 8 – menjava strani na krilo.",
      },
      {
        st: 2,
        naslov: "Intervalni tek 15/15 – 90 % VIFT",
        zacetek: "15'",
        konec: "31'",
        cilj: "Aerobna moč pri višji intenzivnosti kot v T1.",
        prostor: "Vzdolž VU, proge do 81 m (glej diagram).",
        igralci: "3 skupine glede na VIFT.",
        oprema: ["6 stožcev", "Piščalka"],
        potek: [
          "2 seriji × 5 min (10 ponovitev 15 s / 15 s), med serijama 3 min hoje in pitja – del teka nadomesti igra na velikem polju (vaja 4).",
          "Skupina 1: 64 m · skupina 2: 71 m · skupina 3: 79 m.",
        ],
        pravila: ["Start na piščalko; 15 s miruješ pri stožcu, nato nazaj."],
        poudarki: ["Enakomeren tempo.", "Kdor 2-krat zapored ne doseže stožca, gre v nižjo skupino."],
        principi: [],
        progresija: ["T3: intervale nadomestijo SSG (specialna vzdržljivost)."],
        regresija: ["2 × 4 min pri 85 %."],
        povezavaSTekmo: "Hitrejša regeneracija med visoko intenzivnimi akcijami.",
        diagram: diagramIntervaliT2,
      },
      {
        st: 3,
        naslov: "7v7 na končni coni – pravočasen vtek in tretji igralec",
        zacetek: "31'",
        konec: "56'",
        cilj: "Racionalna igra v posesti v večjem prostoru: širina, globina, pravočasen vtek za obrambno linijo.",
        prostor: "3 igrišča 45 × 35 m (cela VU; na VU 1/2: 3 × 40 × 22 m) s končnima conama 5 m.",
        igralci: "3 × 6v6 = 36 igralcev na 3 igriščih (vratarji s trenerjem vratarjev).",
        oprema: ["16 stožcev", "12 žog", "Majice"],
        potek: ["4 serije × 4 min, odmor 1,5 min."],
        pravila: [
          "Točka: podaja soigralcu, ki vteče v končno cono (v coni ne sme čakati).",
          "Dvojna točka: s kombinacijo s tretjim igralcem pred podajo v cono.",
          "Največ 3 dotiki.",
        ],
        poudarki: [
          "Širina: en igralec na vsaki strani (N5).",
          "Vtek ob pravem trenutku – ko ima soigralec z žogo čas za podajo (odprta žoga).",
          "Če je naprej zaprto: povratna podaja in menjava strani (N6).",
        ],
        principi: ["N2", "N5", "N6", "N8"],
        progresija: ["Največ 2 dotika.", "Točka le, če vtekač žogo sprejme in jo zadrži v coni."],
        regresija: ["Joker za ekipo v posesti (8v7)."],
        povezavaSTekmo: "Napad prostora za obrambno linijo ob pravem trenutku (zadnja tretjina).",
        diagram: diagram7v7Cone,
      },
      {
        ...TV_VAJE[5].vaja,
        st: 4,
        naslov: "Menjava strani prek šestice (tekmovalna vaja T2, raven C)",
        zacetek: "56'",
        konec: "83'",
        cilj: "Privabiti blok na eno stran in z največ štirimi podajami prenesti žogo na prosto stran; aerobna moč v igri na velikem polju.",
        prostor: "Obe polovici VU, na vsaki polje 48 × 55 m s tremi navpičnimi koridorji (17 + 21 + 17 m) in dvojimi vrati (4 m) v bočnih koridorjih.",
        igralci: "2 polji po 18: 8 modrih (4 branilci, 6, 8, 10, krilo) proti 6 rdečim (3 spredaj, 2 vezna, wingback) + 4 čakajoči, ki po vsaki seriji zamenjajo 4 igralce. Vratarji s trenerjem vratarjev (podaje z nogo pri menjavi strani).",
        intervali: "4 × 5 min, 1,5 min odmora; vključno z 2 min prehoda.",
        rotacije: "Po vsaki seriji 4 čakajoči zamenjajo 4 igralce; krilo zamenja stran; osmici menjata vlogi s 6.",
        potek: [
          "Igra se začne pri bočnem na strani rdečih; modri s kratkimi podajami privabijo rdeče.",
          "Raven C (T2): brez wingbacka na prosti strani, menjava v največ 4 podajah.",
          "Sprejemnik na prosti strani napade: prodor skozi vrata = 2 točki, podaja med linije = 1 točka.",
          "Ob izgubi rdeči napadajo vrata na nasprotni strani (8 s); modri takoj protipritisk.",
        ],
        poudarki: [
          "»Privabi, da premakneš blok.« – »Hitrost podaje je del taktike.«",
          "6 sprejema z odprtim telesom in že ve, kje je prosta stran.",
          "Klica: »Sredina!« – menjava prek šestice; »Okrog!« – ko je šestica zaprta, prek centralnih branilcev.",
          "Kondicijski namen T2: veliko polje in stalno premikanje bloka nadomestita del teka 15/15.",
        ],
        progresija: ["T5 in pomlad (P5): raven B in A – Metodika → Tekmovalne vaje."],
        regresija: ["Rdeči 5 (brez enega spredaj), menjava v 5 podajah."],
        merila: [
          "Menjave strani, po katerih sprejemnik v 5 s prodre ali poda med linije (T2: izhodišče).",
          "Število podaj za menjavo (cilj ≤ 4, v pomladi ≤ 3).",
        ],
        povezavaSTekmo: "Prosta stran obstaja vedno, če jo dosežemo, preden se blok premakne – na interni igri 23. 1. štej menjave strani z nadaljevanjem napada.",
      },
      {
        st: 5,
        naslov: "Ohlajanje",
        zacetek: "83'",
        konec: "90'",
        cilj: "Umiritev in RPE.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: ["Lahek tek in hoja 3 min.", "Kratko vprašanje: »Kdaj je bila povratna podaja vratarju prava odločitev?«", "RPE."],
        pravila: ["Raztezanje v garderobi."],
        poudarki: [],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Igralci ubesedijo odločitve.",
      },
    ],
    vratarji: [
      "0'–15': ogrevanje v rombu z ekipo (podaje z nogo).",
      "15'–29': vratarski intervali (reakcija – padec – vstajanje, 2 × 5 ponovitev po 15 s).",
      "31' dalje: globinska jokerja v 7v7, nato s trenerjem vratarjev dolge podaje z nogo za menjavo strani (vaja 4 je brez velikih golov).",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Aerobna moč + prioriteta 1 v gradnji." },
      { kriterij: "Reprezentativnost igre", cilj: "Menjava strani z nasprotnikom, smerjo in prehodom na velikem polju." },
      { kriterij: "Intenzivnost", cilj: "Zmerna do visoka (RPE ekipe 6–7)." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 65 od 90 min." },
      { kriterij: "Število ponovitev", cilj: "20 intervalov; vsak branilec/vezist ≥ 12 menjav strani." },
      { kriterij: "Kakovost odločanja", cilj: "Povratne podaje in tretji igralec namesto duelov v gradnji." },
      { kriterij: "Individualna vključenost", cilj: "Vratarji vključeni v gradnjo; vsi v pravi VIFT skupini." },
      { kriterij: "Prenos v tekmo", cilj: "V interni igri (T2-4) štej menjave strani z nadaljevanjem napada." },
    ],
  },
  {
    id: "2027-01-21",
    sklop: "Priprave · T2",
    datum: "Petek, 22. 1. 2027 (T2-3)",
    ura: "po urniku",
    trajanje: 60,
    lokacija: "VU1/2",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Hitrost: pospešek in reakcija, prehodi v valovih 3v2 na 2 gola",
    ciljTreninga:
      "Razvijati pospešek in hitrost reakcije ter hitro odločanje v prehodu v napad (prvi pogled naprej, vezanje branilca, podaja ob pravem trenutku).",
    predpostavke: [
      "Četrtek je prost – igralci so spočiti (hitrost vedno na sveže noge).",
      "Prenosni velik gol na sredinski črti (kot 4. 12.).",
    ],
    posebnosti: [
      "Popoln odmor med šprinti (1 min na 10 m) – hitrost se ne razvija v utrujenosti.",
      "Čakanje v vrsti pri valovih je hkrati odmor; igralci so oblečeni v vrsti.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje: preventivni del in šprinterska abeceda",
        zacetek: "0'",
        konec: "13'",
        cilj: "Priprava na maksimalne šprinte.",
        prostor: "Polovica VU1/2.",
        igralci: "Vsi.",
        oprema: ["Stožci"],
        potek: ["Preventivno ogrevanje – 1. del (7 min).", "Abeceda: skiping, zanoženje, poskoki, 3 pospeški 20 m (6 min)."],
        pravila: [],
        poudarki: ["Aktivna roka, nagib telesa pri pospešku."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "—",
      },
      {
        st: 2,
        naslov: "Pospešek in reakcija",
        zacetek: "13'",
        konec: "27'",
        cilj: "Tehnika pospeška (T1–T2 faza) in hitrost reakcije na vizualni signal.",
        prostor: "6 prog po 20 m.",
        igralci: "6 skupin po 6 (2 postaji več, enake mere).",
        oprema: ["16 stožcev"],
        potek: [
          "4 × 10 m iz različnih položajev (stoja, bočno, hrbet, iz sede).",
          "3 × lovljenje v paru: igralec spredaj odide na signal, igralec 2 m zadaj ga lovi 15 m.",
          "2 × 20 m maksimalno.",
        ],
        pravila: ["Odmor: hoja nazaj + čakanje (≈ 1 min na 10 m)."],
        poudarki: ["Prvi trije koraki kratki in močni.", "Reakcija na signal, ne na soigralca."],
        principi: [],
        progresija: ["T3: leteči šprinti 20 m."],
        regresija: [],
        povezavaSTekmo: "Prvi metri po osvojitvi ali izgubi žoge (PN1, PO2).",
      },
      {
        st: 3,
        naslov: "Prehodi v valovih 3v2 na 2 gola",
        zacetek: "27'",
        konec: "52'",
        cilj: "Hitra in racionalna odločitev v številčni prednosti: vezati branilca in podati ob pravem trenutku (PN1–PN4).",
        prostor: "Polje 52 × 44 m z velikima goloma (glej diagram).",
        igralci: "2 vratarja v golih, tretji menja na polovici; dve vrsti igralcev (modri, rdeči).",
        oprema: ["2 velika gola (1 prenosni)", "Majice v 2 barvah", "20 žog za goloma"],
        potek: [
          "Trije modri napadajo proti dvema rdečima (3v2).",
          "Ko se akcija konča (gol, out, obramba), dva rdeča branilca + en nov rdeči takoj napadejo v drugo smer proti dvema novima modrima.",
          "3 serije × 6 min, odmor 2 min; menjava barv po 2. seriji.",
        ],
        pravila: [
          "Akcija mora končati v ~10 s (strel ali izguba).",
          "Gol po podaji, ki je vezala branilca (2v1) = 2 točki.",
        ],
        poudarki: [
          "Prvi pogled naprej (PN1).",
          "Igralec z žogo vodi v branilca in ga veže, šele nato poda (PN4).",
          "Širina: zunanja napadalca tečeta široko, ne proti žogi.",
        ],
        principi: ["PN1", "PN2", "PN4"],
        progresija: ["4v3 v valovih.", "Branilca dobita tretjega, ki se vrača 3 s zamika."],
        regresija: ["2v1 v valovih."],
        povezavaSTekmo: "Protinapad po osvojitvi žoge – hitro, a racionalno.",
        diagram: diagramValovi,
      },
      {
        st: 4,
        naslov: "Ohlajanje in napoved interne igre",
        zacetek: "52'",
        konec: "60'",
        cilj: "Umiritev, sestave ekip za soboto.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["Seznam ekip"],
        potek: ["Lahek tek 3 min.", "Ekipe A, B, C za interno igro in naloga: vsak igralec opazuje eno odločitev pri gradnji.", "RPE."],
        pravila: [],
        poudarki: [],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Priprava na igro v strukturi tekme.",
      },
    ],
    vratarji: [
      "0'–13': preventivno ogrevanje z ekipo.",
      "13'–25': reakcijski odrivi in kratki pospeški (2–5 m) iz vratarskega položaja.",
      "27' dalje: vratarja v valovih 3v2 – postavitev in 1v1 izhodi.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Pospešek + hitre odločitve v prehodu." },
      { kriterij: "Reprezentativnost igre", cilj: "Valovi z nasprotnikom, smerjo in golom." },
      { kriterij: "Intenzivnost", cilj: "Maksimalna v kratkih akcijah, popoln odmor." },
      { kriterij: "Aktivni čas igralcev", cilj: "Načrtno nižji (odmor za hitrost) – ≥ 35 od 60 min." },
      { kriterij: "Število ponovitev", cilj: "~10 šprintov + ≥ 8 akcij v valovih na igralca." },
      { kriterij: "Kakovost odločanja", cilj: "Podaja po vezanju branilca, ne prezgodaj." },
      { kriterij: "Individualna vključenost", cilj: "Vsi v obeh vlogah (napad, obramba)." },
      { kriterij: "Prenos v tekmo", cilj: "Protinapadi v interni igri (T2-4)." },
    ],
  },
  {
    id: "2027-01-23",
    sklop: "Priprave · T2",
    datum: "Sobota, 23. 1. 2027 (T2-4)",
    ura: "po urniku",
    trajanje: 90,
    lokacija: "VU",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Interna igra – turnir 3 ekip v strukturi 1-4-3-3 (nadomesti tekmo)",
    ciljTreninga:
      "Obremenitev v strukturi tekme (vsak igralec 40 min) in druga meritev kazalnikov prioritete 1 v igri 11v11/10v10.",
    predpostavke: [
      "VU je na voljo 90 min. Če ga ni: igra 9v9 na VU1/2, 3 × 15 min.",
      "Če je na voljo samo 75 min: 3 × 15 min.",
      "Regresija, če T2-3 ni bil mogoč: ogrevanju dodaj 4 × 20 m pospeška.",
    ],
    posebnosti: [
      "3 ekipe po 12 + vratar; vsaka ekipa igra 2 × 20 min (A–B, B–C, A–C), 2 menjavi na ekipo rotirata.",
      "Čakajoča ekipa: 10 min rondo, nato opazovalna naloga (oblečeni).",
      "Trenerja štejeta kazalnike prioritete 1 (glej vajo 2).",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje pred tekmo",
        zacetek: "0'",
        konec: "17'",
        cilj: "Ogrevanje kot pred prvenstveno tekmo (rutina za celo sezono).",
        prostor: "Polovica VU.",
        igralci: "Vse 3 ekipe.",
        oprema: ["Stožci", "Žoge"],
        potek: [
          "Preventivno ogrevanje – 1. del (6 min).",
          "Rondo 5v2 po ekipah (5 min).",
          "Pozicijska igra 5 min + 3 pospeški 20 m.",
        ],
        pravila: [],
        poudarki: ["Ista rutina kot pred tekmami zimske lige."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Standardizirana rutina ogrevanja pred tekmo.",
      },
      {
        st: 2,
        naslov: "Turnir 3 ekip: 3 × 20 min",
        zacetek: "17'",
        konec: "85'",
        cilj: "Igra v strukturi tekme; prenos prioritete 1 (racionalnost v posesti) v igro na celem igrišču.",
        prostor: "Celo VU z velikima goloma.",
        igralci: "Ekipe A, B, C po 12 + vratar.",
        oprema: ["Majice v 3 barvah", "Žoge za goloma", "Seznam za štetje kazalnikov"],
        potek: [
          "17'–37': A – B (C rondo 10 min, nato opazovanje).",
          "41'–61': B – C (A čaka).",
          "65'–85': A – C (B čaka).",
          "Med tekmami 4 min za menjavo in pitje.",
        ],
        pravila: [
          "Normalna pravila igre (brez dodatnih točk) – meri se, kar igralci naredijo sami.",
          "Ekipa z 10 igra 1-4-3-3 brez enega krila, ekipa z 9 brez 9.",
          "Vsaka akcija iz outa vratarja se začne z gradnjo (N1).",
        ],
        poudarki: [
          "Trener 1 šteje: nepotrebne duele (izguba v preigravanju, ko je bil soigralec prost).",
          "Trener 2 šteje: kombinacije s tretjim igralcem ali dvojno podajo, ki pripeljejo do obrnjenega igralca.",
          "Med igro le kratke individualne korekcije, ne ustavljanje.",
        ],
        principi: ["N1", "N2", "N4", "N5", "N6"],
        progresija: ["T4: 3 × 22 min s pravili presinga (T4-4)."],
        regresija: ["3 × 15 min (75 min trening ali VU1/2)."],
        povezavaSTekmo: "Nadomesti tekmovalno obremenitev v tednu brez tekme; druga meritev kazalnikov prioritete 1.",
        diagram: diagramStruktura,
      },
      {
        st: 3,
        naslov: "Ohlajanje in kratka analiza",
        zacetek: "85'",
        konec: "90'",
        cilj: "Povratna informacija in RPE.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["Seznam s štetjem"],
        potek: [
          "Trener pove obe številki (nepotrebni dueli, kombinacije) in jih primerja s tekmo 16. 1.",
          "Opazovalci povedo po eno opažanje.",
          "RPE.",
        ],
        pravila: [],
        poudarki: ["Pohvali konkretne dobre odločitve (ne splošno)."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Igralci vidijo merljiv napredek.",
      },
    ],
    vratarji: [
      "0'–17': ogrevanje pred tekmo s trenerjem vratarjev (streli, predložki).",
      "17'–85': vratarji v turnirju; vsak vratar vsaj 40 min.",
      "85': kratka analiza – ena dobra in ena izboljšava.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Igra v strukturi tekme + meritev kazalnikov." },
      { kriterij: "Reprezentativnost igre", cilj: "Najvišja v tednu (celo igrišče, 1-4-3-3)." },
      { kriterij: "Intenzivnost", cilj: "Tekmovalna (RPE 7–8)." },
      { kriterij: "Aktivni čas igralcev", cilj: "40 min igre na igralca + ogrevanje + rondo." },
      { kriterij: "Število ponovitev", cilj: "—" },
      { kriterij: "Kakovost odločanja", cilj: "Manj nepotrebnih duelov kot na tekmi 16. 1." },
      { kriterij: "Individualna vključenost", cilj: "Vsak igralec 2 × 20 min." },
      { kriterij: "Prenos v tekmo", cilj: "Kazalniki zapisani za primerjavo s tekmo 30./31. 1." },
    ],
  },
  // ===================== PRIPRAVE · TEDEN 3 (25. – 31. 1. 2027) – tekma 30./31. 1. =====================
  {
    id: "2027-01-25",
    sklop: "Priprave · T3",
    datum: "Ponedeljek, 25. 1. 2027 (T3-1 · MD-5)",
    ura: "po urniku",
    trajanje: 75,
    lokacija: "MU ali VU1/2",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Moč in napetost: tretji igralec pod pritiskom, enonožna moč, gor – nazaj – skozi 8 proti 3 s protipritiskom",
    ciljTreninga:
      "Kombinacijo s tretjim igralcem izvesti pod aktivnim pritiskom in po izgubi žoge v 5 s preiti v protipritisk; razvoj enonožne moči.",
    predpostavke: [
      "T3 s tekmo 30./31. 1.: T3-1 pon (MD-5), T3-2 sre (MD-3), T3-3 čet (MD-2), T3-4 pet (MD-1). Če je tekma v nedeljo, vse treninge od srede zamakni za en dan.",
      "Ponedeljek je 48 ur po interni igri T2-4.",
      "Tedenski indeks obremenitve T3 je 85 % (T2 75 %).",
    ],
    posebnosti: [
      "Igralci v hitri rasti: enonožni poskoki izpustijo, nordijski 2 × 3.",
      "Mezocikel 2 (specialna vzdržljivost): igre 4v4 so glavni vir obremenitve – serije in odmore drži natančno.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Preventivno ogrevanje (1. in 2. del, stopnja 2)",
        zacetek: "0'",
        konec: "15'",
        cilj: "Preventivno ogrevanje in priprava na moč.",
        prostor: "Polovica igrišča.",
        igralci: "Vsi.",
        oprema: ["Stožci"],
        potek: ["1. del: tekalne vaje (8 min).", "2. del: moč, ravnotežje, skoki – stopnja 2 (7 min)."],
        pravila: ["Kakovost izvedbe pred hitrostjo."],
        poudarki: ["Kolena nad prsti pri doskokih in počepih."],
        principi: [],
        progresija: ["T4: stopnja 2–3."],
        regresija: [],
        povezavaSTekmo: "Preventiva poškodb kolena in gležnja.",
      },
      {
        st: 2,
        naslov: "Tretji igralec pod pritiskom (Y z aktivnim branilcem)",
        zacetek: "15'",
        konec: "28'",
        cilj: "Prepoznati, kdaj je igralec pod pritiskom in je rešitev tretji igralec (N2), ter izvesti kombinacijo s pravim tempom podaje.",
        prostor: "6 sektorjev 20 × 20 m.",
        igralci: "6 skupin po 6: podajalec, stena, tretji igralec, branilec, 2 v vrsti; rotacija vlog po 3 ponovitvah.",
        oprema: ["24 stožcev", "18 žog", "Majice"],
        potek: [
          "Vzorec iz decembra (Y): podaja steni → povratna podaja → globinska podaja tretjemu igralcu.",
          "Serija 1 (4 min): branilec polaktiven za steno.",
          "Serija 2 (4 min): branilec aktiven – če stene ne pritiska, se stena obrne sama (racionalna rešitev).",
          "Serija 3 (4 min): + drugi branilec na tretjega igralca; tretji igralec mora prejeti v gibanju.",
        ],
        pravila: ["Stena 1 dotik, tretji igralec sprejem v smeri naprej.", "Akcija največ 6 s."],
        poudarki: [
          "Stena: pogled čez ramo – če je branilec blizu, povratna podaja; če ni, obrat.",
          "Tretji igralec začne gibanje, ko podajalec poda steni (ne kasneje).",
          "Podaja na sprednjo nogo tretjega igralca, ne v noge.",
        ],
        principi: ["N2", "N3"],
        progresija: ["T5: brez vzorca – 3v2 v sektorju, točka samo po kombinaciji s tretjim."],
        regresija: ["Branilec pasiven."],
        povezavaSTekmo: "6 ali 8 s hrbtom proti golu pod pritiskom – rešitev je tretji igralec (kazalnik prioritete 1).",
        diagram: diagramTretji,
      },
      {
        st: 3,
        naslov: "Program moči – razvoj (enonožna moč)",
        zacetek: "28'",
        konec: "47'",
        cilj: "Razvoj enonožne moči; pliometrija nizka (T3).",
        prostor: "Polovica igrišča, pari.",
        igralci: "18 parov.",
        oprema: ["Klopi ali stožci za bolgarski počep (po možnosti)"],
        potek: [
          "3 × 6/nogo: bolgarski počep, enonožni mrtvi dvig (partner drži za roko pri ravnotežju).",
          "Izpadni koraki v 3 smeri 2 × 3/nogo; sklece 3 × 8.",
          "Nordijski upogib 2 × 5, Kopenhagenska opora 2 × 20 s/stran.",
          "Pliometrija ~60 dotikov: 3 × 5 skokov z doskokom in zadržkom, 2 × 4 enonožni poskoki/nogo z zadržkom, 2 × 10 pogo.",
        ],
        pravila: ["Med serijami 45–60 s; trener popravlja tehniko."],
        poudarki: ["Koleno ne pade navznoter.", "Enonožni doskok: zadrži 2 s."],
        principi: [],
        progresija: ["T4: pliometrija ~80 dotikov, skoki v daljino."],
        regresija: ["Hitra rast: brez enonožnih poskokov, nordijski 2 × 3."],
        povezavaSTekmo: "Enonožni odriv in zaviranje – vsak šprint, sprememba smeri in duel.",
      },
      {
        ...VAJA_ZN_1,
        st: 4,
        naslov: "Gor – nazaj – skozi: 8 proti 3 na dveh polovicah s pasom, protipritisk 5 s",
        zacetek: "47'",
        konec: "69'",
        cilj: "Tretji igralec pod pritiskom (N2, N3): gor do notranjega v pasu, nazaj do obrnjenega, skozi do zunanjega, ki vteče; po izgubi takoj protipritisk (PO2).",
        prostor: "3 polja 32 × 18 m (dve polovici 14 m + pas 4 m), v vsakem kotu mali gol. Na VU1/2 3 polja ena ob drugem po širini.",
        igralci: "3 polja po 12 igralcev: 8 modrih (6 zunaj, 2 notri) proti 3 rdečim, 1 čaka; vsak vratar je zunanji igralec na koncu svojega polja.",
        oprema: ["12 malih golov (4 na polje)", "36 stožcev", "18 žog", "Majice v 3 barvah"],
        intervali: "5 serij × 3 min, odmor 1,5 min; vključno z 2 min prehoda in razlage.",
        rotacije: "Po vsaki seriji: rdeča trojka ven, 3 modri (2 zunanja + 1 notranji) gredo pritiskat, čakajoči vstopi – vsak igralec je v 5 serijah vsaj enkrat v pritisku.",
        pravila: [
          ...VAJA_ZN_1.pravila,
          "Modri po izgubi: točka, če žogo osvojijo nazaj v 5 s (trener glasno šteje).",
        ],
        poudarki: [
          ...VAJA_ZN_1.poudarki,
          "Po izgubi: najbližji takoj na žogo, ostali zaprejo pot do malih golov (PO2).",
        ],
        principi: ["N2", "N3", "PO2"],
        progresija: ["T4–T5: notranja 1 dotik, rdeči 4.", "T7: prenos v igro – vaja 3 razdelka Izhod zunaj–notri."],
        regresija: ["4 serije × 3 min.", "Rdeči 2."],
        povezavaSTekmo: "Kazalnik prioritete 1 (kombinacije s tretjim) in prehod v obrambo (PO2) na tekmi 30./31. 1.",
      },
      {
        st: 5,
        naslov: "Ohlajanje",
        zacetek: "69'",
        konec: "75'",
        cilj: "Umiritev in povratna informacija.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: ["Lahek tek 3 min, raztezanje v garderobi.", "RPE v Obremenitev."],
        pravila: [],
        poudarki: ["Vprašanje: »Kdaj je bila povratna podaja boljša rešitev kot obrat?«"],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Igralec razume, zakaj izbere tretjega igralca.",
      },
    ],
    vratarji: [
      "0'–15': preventivno ogrevanje z ekipo.",
      "15'–28': igra z nogo kot stena: povratna podaja z 1 dotikom pod pritiskom trenerja (3 × 8).",
      "28'–45': program moči z ekipo + ramena.",
      "47'–69': vratar je zunanji igralec na koncu polja v 8 proti 3 (igra z nogo, »Okrog!«); v odmorih strel s 16 m in odbitki (3 × 6).",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Tretji igralec pod pritiskom + protipritisk." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaji 2 in 4 z aktivnim nasprotnikom." },
      { kriterij: "Intenzivnost", cilj: "Visoka v 4v4 (RPE 7–8), zmerna v ostalem." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 55 od 75 min." },
      { kriterij: "Število ponovitev", cilj: "≥ 12 kombinacij s tretjim na igralca; ~60 pliometričnih dotikov." },
      { kriterij: "Kakovost odločanja", cilj: "Povratna podaja ali obrat glede na položaj branilca." },
      { kriterij: "Individualna vključenost", cilj: "Prilagoditve za hitro rast." },
      { kriterij: "Prenos v tekmo", cilj: "Kombinacije s tretjim igralcem na tekmi 30./31. 1." },
    ],
  },
  {
    id: "2027-01-26",
    sklop: "Priprave · T3",
    datum: "Sreda, 27. 1. 2027 (T3-2 · MD-3)",
    ura: "po urniku",
    trajanje: 90,
    lokacija: "VU",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Vzdržljivost: pozicijska igra s tretjim igralcem, gradnja proti pritisku s protipritiskom, igra 10v10",
    ciljTreninga:
      "Največji volumen tedna: tretji igralec v pozicijski igri in pri gradnji proti pritisku, prehod v obrambo v 5 s v igri na velika gola.",
    predpostavke: [
      "Celo VU 90 min. Če je samo VU1/2: vaja 4 kot igra 9v9 s 5 kanali (pravilo koridorjev kot v predlogi Pozicijska igra).",
      "Trije trenerji: vsak vodi eno igrišče v vaji 2 in eno ekipo v vaji 3.",
    ],
    posebnosti: [
      "MD-3: zadnji naporen trening pred tekmo – po njem ni več velikih obremenitev.",
      "Igralci, ki bodo na tekmi igrali največ (60 min), naj v vaji 4 igrajo 2 igri namesto 3.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje z žogo + rondo 5v2 (razcepna podaja)",
        zacetek: "0'",
        konec: "15'",
        cilj: "Ogrevanje in aktivacija podajne igre.",
        prostor: "5 mrež 12 × 12 m.",
        igralci: "4 skupine po 7 (5v2) in 1 skupina po 8 (6v2) – 5 mrež.",
        oprema: ["20 stožcev", "10 žog"],
        potek: ["Preventivno ogrevanje – 1. del (6 min).", "Rondo 5v2: 4 serije × 2 min (9 min)."],
        pravila: ["2 dotika; razcepna podaja med branilcema = točka."],
        poudarki: ["Telo odprto, podaja na pravo nogo."],
        principi: ["N3"],
        progresija: ["1 dotik."],
        regresija: ["3 dotiki."],
        povezavaSTekmo: "Hitrost podajne igre pod pritiskom.",
        diagram: diagramRondo,
      },
      {
        st: 2,
        naslov: "Pozicijska igra 5v5 + 2 jokerja: tretji igralec",
        zacetek: "15'",
        konec: "37'",
        cilj: "Ohraniti posest s kombinacijami s tretjim igralcem in preigrati srednjo cono (N2, N4); po izgubi protipritisk (PO2).",
        prostor: "3 igrišča 32 × 30 m vzporedno s srednjo cono 10 m (na VU1/2 ni prostora – takrat 3 × 30 × 22 m).",
        igralci: "3 igrišča (namesto 2) z enakimi merami, na vsakem 12 igralcev: 5v5 + 2 stranska jokerja (rotacija vsake 2 min); vratarji kot globinski jokerji (en na igrišče).",
        oprema: ["36 stožcev", "18 žog", "Majice v 3 barvah"],
        potek: ["4 serije × 4 min, odmor 1,5 min."],
        pravila: [
          "Točka: 6 zaporednih podaj ali podaja skozi srednjo cono do igralca na drugi strani.",
          "Dvojna točka: prehod srednje cone po kombinaciji s tretjim igralcem.",
          "Po izgubi žoge: točka za osvojitev v 5 s.",
        ],
        poudarki: [
          "Igralec, ki prejme, že ve, komu bo podal (pogled pred sprejemom).",
          "Tretji igralec se odpre v prostor za pritiskom.",
          "Po izgubi: najbližji na žogo, ostali zapirajo podaje (PO2).",
        ],
        principi: ["N2", "N3", "N4", "PO2"],
        progresija: ["T5: 2 dotika v srednji coni."],
        regresija: ["Brez srednje cone."],
        povezavaSTekmo: "Igra med linijami in preigravanje pritiska s tretjim igralcem.",
        diagram: diagramPoz32,
      },
      {
        st: 3,
        naslov: "Sektorski trening: gradnja 1-4-3 proti pritisku 6 + protipritisk",
        zacetek: "37'",
        konec: "57'",
        cilj: "Gradnja proti organiziranemu pritisku s tretjim igralcem (N1, N2); po izgubi žoge takoj protipritisk, da nasprotnik ne zaključi (PO2).",
        prostor: "Polovica VU z velikim golom; ciljna cona 6 m na sredinski črti.",
        igralci: "3 ekipe po 12 + vratar: modri gradijo (vratar + 4 + 6 + 2 × 8 + joker 9), rdeči pritiskajo s 6; tretja ekipa čaka v 2 rondih ob strani; rotacija vsakih 6 min.",
        oprema: ["Stožci za ciljno cono", "Majice", "Žoge pri vratarju"],
        potek: ["3 serije × 6 min (vsaka ekipa enkrat gradi, enkrat pritiska, enkrat čaka)."],
        pravila: [
          "Modri: točka s podajo jokerju 9 v ciljni coni ali vodenjem čez sredinsko črto.",
          "Rdeči: po osvojitvi zaključijo na gol v 8 s.",
          "Modri po izgubi: 2 točki, če žogo osvojijo nazaj v 5 s.",
        ],
        poudarki: [
          "Centralna branilca široko, 6 med linijama ali med branilcema (N1).",
          "Ko je 6 pokrit: povratna podaja vratarju ali centralnemu branilcu in 8 kot tretji igralec.",
          "Zavarovanje med napadom: 6 in centralni branilec nikoli v isti liniji z žogo (PO1).",
        ],
        principi: ["N1", "N2", "PO1", "PO2"],
        progresija: ["T5: rdeči pritiskajo s 7 (+ 8-ka)."],
        regresija: ["Rdeči pritiskajo s 5."],
        povezavaSTekmo: "Gradnja proti visokemu pritisku nasprotnika na tekmi 30./31. 1.",
        diagram: diagramSektor,
      },
      {
        st: 4,
        naslov: "Igra 10v10: tretji igralec in prehod v obrambo",
        zacetek: "57'",
        konec: "84'",
        cilj: "Prenos prioritete 1 in prehoda v obrambo v igro na velika gola.",
        prostor: "VU med kazenskima prostoroma (~70 × 64 m), velika gola.",
        igralci: "3 ekipe po 12 + vratar. 2 ekipi igrata (10 + vratar na igrišču, 2 menjavi rotirata vsake 3 min), tretja ob strani igra 2 ronda 4v2.",
        oprema: ["Majice v 3 barvah", "Žoge za goloma"],
        potek: ["3 igre × 8 min, odmor 2 min: A–B, B–C, A–C."],
        pravila: [
          "Gol po kombinaciji s tretjim igralcem velja dvojno.",
          "Ekipa, ki izgubi žogo in jo v 5 s osvoji nazaj, dobi točko (šteje trener).",
        ],
        poudarki: ["Racionalnost: prosta podaja pred dueli.", "Po izgubi 5 s protipritisk blizu mesta izgube; nosilec brez pritiska ali manjšina → umik in zaščita sredine (PO2, PO3)."],
        principi: ["N2", "N4", "N6", "PO2", "PO3"],
        progresija: [],
        regresija: ["3 × 6 min."],
        povezavaSTekmo: "Igra v strukturi tekme 3 dni pred tekmo.",
        diagram: diagramStruktura70,
      },
      {
        st: 5,
        naslov: "Ohlajanje in povratna informacija",
        zacetek: "84'",
        konec: "90'",
        cilj: "Umiritev; ključno sporočilo za tekmo.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: ["Lahek tek in hoja 3 min.", "Ključno sporočilo za tekmo (1 stavek).", "RPE v Obremenitev."],
        pravila: ["Igralci takoj oblečejo dodatne sloje."],
        poudarki: ["Vprašanje: »Kaj narediš prvih 5 sekund po izgubi žoge?«"],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Jasno sporočilo pred tekmo.",
      },
    ],
    vratarji: [
      "0'–15': ogrevanje s trenerjem vratarjev (igra z nogo, lovljenje).",
      "15'–35': globinski jokerji v pozicijski igri (en na igrišče).",
      "37'–55': modri vratar začne gradnjo pod pritiskom; rdeči vratar brani zaključke.",
      "57'–84': vratarji v igri 10v10 (vsak 2 igri).",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Tretji igralec + protipritisk v igri." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaje 2–4 z nasprotnikom in smerjo." },
      { kriterij: "Intenzivnost", cilj: "Največji volumen tedna (RPE 7)." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 65 od 90 min." },
      { kriterij: "Število ponovitev", cilj: "≥ 10 gradenj na ekipo v vaji 3." },
      { kriterij: "Kakovost odločanja", cilj: "Manj nepotrebnih duelov; povratna podaja, ko je 6 pokrit." },
      { kriterij: "Individualna vključenost", cilj: "Igralci z največ minutami na tekmi – 2 igri v vaji 4." },
      { kriterij: "Prenos v tekmo", cilj: "Kazalniki prioritete 1 na tekmi 30./31. 1." },
    ],
  },
  {
    id: "2027-01-28",
    sklop: "Priprave · T3",
    datum: "Četrtek, 28. 1. 2027 (T3-3 · MD-2)",
    ura: "po urniku",
    trajanje: 60,
    lokacija: "VU1/2",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Hitrost: pospešek in sprememba smeri, prehodi 3v2 → 4v3 s protipritiskom, zaključek s krila",
    ciljTreninga: "Pospešek in sprememba smeri na spočite noge; hitri prehodi z zaključkom in protipritiskom napadalcev po izgubi.",
    predpostavke: [
      "48 ur po T3-2, 48 ur pred tekmo: kratko, hitro, popoln odmor.",
      "VU1/2 z dvema goloma (en lahko prenosni).",
    ],
    posebnosti: [
      "Igralci v hitri rasti: obrat 90° le 1 ponovitev na stran, brez upora.",
      "Mraz pod −3 °C: šprinte skrajšaj na 15 m.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje + šprinterska abeceda",
        zacetek: "0'",
        konec: "13'",
        cilj: "Priprava na šprinte.",
        prostor: "6 prog po 20 m.",
        igralci: "6 skupin po 6.",
        oprema: ["Stožci"],
        potek: ["Preventivno ogrevanje – 1. del (6 min).", "Abeceda: skipi, striženje, odrivi (5 min).", "2 × stopnjevanje 30 m."],
        pravila: [],
        poudarki: ["Nagib naprej pri pospešku, aktivne roke."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Priprava na eksplozivne akcije.",
      },
      {
        st: 2,
        naslov: "Pospešek in sprememba smeri (505)",
        zacetek: "13'",
        konec: "25'",
        cilj: "Pospešek 10–20 m in zaviranje s spremembo smeri (T3–T5).",
        prostor: "6 prog po 20 m.",
        igralci: "6 skupin po 6.",
        oprema: ["24 stožcev"],
        potek: [
          "4 × 10 m iz različnih položajev.",
          "2 × 505/stran (5 m – obrat – 5 m) kot vaja.",
          "2 × 20 m na signal (reakcija).",
          "Odmor 1 min na 10 m (skupno ~160 m).",
        ],
        pravila: ["Vsak šprint 100 %."],
        poudarki: ["Zaviranje v nizkem položaju, obrat čez zunanjo nogo."],
        principi: [],
        progresija: ["T4: lovljenje v paru na 20 m."],
        regresija: ["6 ponovitev skupaj."],
        povezavaSTekmo: "Sprememba smeri v duelu in pri prehodu.",
      },
      {
        st: 3,
        naslov: "Prehodi v valovih 3v2 → 4v3 s protipritiskom",
        zacetek: "25'",
        konec: "45'",
        cilj: "Hiter napad s številčno premočjo (PN2) in takojšen protipritisk napadalcev po izgubi (PO2).",
        prostor: "VU1/2, polje 52 × 44 m z dvema goloma.",
        igralci: "3 skupine po 12 v vrstah (modri in rdeči): 2 skupini na polju, tretja zaključek s 3. trenerjem; rotacija vsakih 7 min.",
        oprema: ["2 gola", "Žoge", "Majice"],
        potek: [
          "3 napadalci proti 2 branilcema; po zaključku ali izgubi se 2 branilca s 1 dodatnim igralcem odpravijo v napad v drugo smer (val).",
          "Po 4 min: 4v3 enako.",
          "Napadalci, ki izgubijo žogo, 5 s protipritisk, nato iz polja.",
        ],
        pravila: ["Zaključek v 8 s.", "Gol po protipritisku (osvojitev v 5 s) velja dvojno."],
        poudarki: ["Napad na zunanjo polovico branilca, podaja v pravem trenutku.", "Po izgubi: najbližji takoj na žogo."],
        principi: ["PN2", "N8", "PO2"],
        progresija: ["T4: osvoji in zaključi iz cone presinga."],
        regresija: ["Samo 3v2."],
        povezavaSTekmo: "Protinapad in prehod v obrambo – odločilni trenutki tekme.",
        diagram: diagramValovi,
      },
      {
        st: 4,
        naslov: "Zaključek: krilo 1v1 + predložek",
        zacetek: "45'",
        konec: "55'",
        cilj: "Krilo v 1v1 (N7) in napad prve, druge vratnice in roba kazenskega prostora (N8).",
        prostor: "Pol VU1/2 z velikim golom.",
        igralci: "3 skupine po 12: krila, napadalci in branilci v vrstah.",
        oprema: ["Žoge", "Stožci"],
        potek: ["Krilo 1v1 proti bočnemu branilcu, predložek; 9 prva vratnica, 8 druga vratnica, druga 8 rob.", "Obe strani, 10 min."],
        pravila: ["Zaključek v 8 s."],
        poudarki: ["Prostor pred branilcem, nizek predložek med vratarja in branilce."],
        principi: ["N7", "N8"],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Zaključek akcij s krila.",
      },
      {
        st: 5,
        naslov: "Ohlajanje",
        zacetek: "55'",
        konec: "60'",
        cilj: "Umiritev.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: ["Lahek tek in hoja 3 min.", "RPE v Obremenitev."],
        pravila: [],
        poudarki: [],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Svežina za MD-1.",
      },
    ],
    vratarji: [
      "0'–13': ogrevanje z ekipo, nato s trenerjem vratarjev.",
      "13'–23': reakcija in odriv (4 × 3 reakcijske obrambe).",
      "25'–45': vratarja na golih pri prehodih; tretji vratar predložki s trenerjem vratarjev.",
      "45'–55': predložki – izhod ali ostanem (odločitev).",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Hitrost + prehodi s protipritiskom." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaja 3: prehodi na 2 gola." },
      { kriterij: "Intenzivnost", cilj: "Kratki maksimalni napori, popoln odmor (RPE 5–6)." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 40 od 60 min." },
      { kriterij: "Število ponovitev", cilj: "~10 šprintov + ≥ 6 prehodov na igralca." },
      { kriterij: "Kakovost odločanja", cilj: "Podaja v pravem trenutku pri 3v2." },
      { kriterij: "Individualna vključenost", cilj: "Prilagoditve za hitro rast in mraz." },
      { kriterij: "Prenos v tekmo", cilj: "Protinapadi in protipritisk na tekmi." },
    ],
  },
  {
    id: "rezerva-2027-01-29",
    sklop: "Priprave · T3",
    datum: "Petek, 29. 1. 2027 (T3-4 · MD-1)",
    ura: "po urniku",
    trajanje: 60,
    lokacija: "MU ali ODBOJ",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 1,
    tema: "Aktivacija pred tekmo, standardne situacije (2. različica), plan minut (največ 60 min)",
    ciljTreninga: "Svežina za tekmo 30./31. 1., utrjene standardne situacije in jasen plan minut (največ 60 min na igralca).",
    predpostavke: [
      "Zimska liga: Modri (A ekipa) in Beli (B + C) igrata vsak svojo tekmo 2 × 40 min z letečimi menjavami.",
    ],
    posebnosti: [
      "Nizek volumen – nobena vaja ne sme biti utrujajoča.",
      "Plan minut igralcem povej na tem treningu, ne šele na tekmi.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Rondo 5v2 in reakcijski šprinti",
        zacetek: "0'",
        konec: "17'",
        cilj: "Aktivacija in hitrost reakcije.",
        prostor: "5 mrež 12 × 12 m.",
        igralci: "4 skupine po 7 (5v2) in 1 skupina po 8 (6v2) – 5 mrež.",
        oprema: ["20 stožcev", "10 žog"],
        potek: ["Preventivno ogrevanje – 1. del skrajšano (5 min).", "Rondo 5v2, 4 serije × 2 min (8 min).", "Reakcijski šprinti 5 m na signal, 4 ponovitve (4 min)."],
        pravila: ["Rondo: 2 dotika."],
        poudarki: ["Hitrost odločitve, ne hitrost teka."],
        principi: ["N3"],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Ostrina pred tekmo brez utrujenosti.",
        diagram: diagramRondo,
      },
      {
        st: 2,
        naslov: "Igra 6v6 nizke intenzivnosti – tretji igralec pri gradnji",
        zacetek: "17'",
        konec: "32'",
        cilj: "Ponoviti tretjega igralca pri gradnji v strukturi ekipe, ki začne tekmo, brez visoke obremenitve.",
        prostor: "3 igrišča 40 × 30 m z malimi goli (MU) ali eno igrišče z menjavo.",
        igralci: "3 igrišča, na vsakem 12 igralcev: 6v6 v postavah za tekmo (1 igrišče Modri, 2 igrišči Beli).",
        oprema: ["Mali goli", "Majice"],
        potek: ["2 × 5 min, med njima 2 min; nasprotnik pritiska s 50 %."],
        pravila: ["Nasprotnik pritiska s 50 % – cilj je struktura, ne boj."],
        poudarki: ["Ko je 6 pokrit: povratna podaja in 8 kot tretji igralec (N2)."],
        principi: ["N1", "N2"],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Igralci ponovijo svojo vlogo v ekipi, s katero začnejo.",
      },
      {
        st: 3,
        naslov: "Standardne situacije – 2. različica",
        zacetek: "32'",
        konec: "50'",
        cilj: "Utrditi organizacijo iz T1 in dodati 2. različico kota v napadu ter prosti udarec z boka.",
        prostor: "Kazenski prostor MU (ali ODBOJ s stožci).",
        igralci: "Ekipe po vrsti, kot bodo igrale na tekmi.",
        oprema: ["Žoge", "Stožci"],
        potek: [
          "Kot v obrambi: kombinirano – ponovitev iz T1 (3 v prostoru, ostali pokrivajo igralce).",
          "Kot v napadu: 2. različica – kratka izvedba (2v1 ob kotni zastavici) ali predložek na drugo vratnico.",
          "Prosti udarec z boka: predložek med vratarja in obrambno linijo.",
          "Največ ~5 udarcev z glavo na igralca.",
        ],
        pravila: ["Hoja skozi pozicije, nato 3 izvedbe vsake različice."],
        poudarki: ["Kdo pokriva rob kazenskega prostora in zavarovanje za protinapad (O6, PO1)."],
        principi: ["O6", "N8", "PO1"],
        progresija: ["V M3 (T7–T8) celoten sistem standardnih situacij."],
        regresija: [],
        povezavaSTekmo: "Standardne situacije odločajo izenačene tekme.",
      },
      {
        st: 4,
        naslov: "Plan minut in zaključek",
        zacetek: "50'",
        konec: "60'",
        cilj: "Igralci vedo, kdaj igrajo in koliko.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["Seznam ekip"],
        potek: [
          "Modri (16 igralcev v polju): povprečno 50 min; 6 igralcev do 60 min, ostali 40–50 min. Leteče menjave v blokih po ~10–15 min.",
          "Beli (20 igralcev v polju): povprečno 40 min; vsak 35–50 min. Kdor je v T1 igral manj, začne.",
          "Igralci, posojeni Modrim v T1, tokrat igrajo pri Belih.",
          "Vratarji: enako kot v T1 – modra vratarja vsak en polčas, vratar Belih celo tekmo. Če Modri potrebujejo rezervo, vratar Belih preide k Modrim – takrat Beli potrebujejo nadomestnega vratarja (dogovori vnaprej).",
          "Minute vpiši na strani Tekme – Obremenitev opozori, če kdo preseže 60 min.",
        ],
        pravila: ["Omejitev 60 min velja brez izjem (tudi ob rezultatu)."],
        poudarki: ["Na tekmi merimo prioriteto 1 (druga tekma – primerjava s 16. 1.)."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Postopno povečevanje minut po odmoru (T1 45 → T3 60).",
      },
    ],
    vratarji: [
      "0'–17': aktivacija, kratke reakcijske naloge, lovljenje.",
      "17'–32': vratarji v igri 6v6 – začetek gradnje s tretjim igralcem.",
      "32'–50': standardne situacije: zid, komunikacija pri kotih, izhod na predložek.",
      "50': plan minut – kdo brani na tekmi.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Svežina + organizacija + minute." },
      { kriterij: "Reprezentativnost igre", cilj: "6v6 v ekipah, ki bodo igrale." },
      { kriterij: "Intenzivnost", cilj: "Nizka (RPE ekipe 3–4)." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 40 od 60 min." },
      { kriterij: "Število ponovitev", cilj: "Vsak igralec vsaj enkrat na svoji poziciji pri vsaki standardni situaciji." },
      { kriterij: "Kakovost odločanja", cilj: "—" },
      { kriterij: "Individualna vključenost", cilj: "Vsak igralec pozna svoje minute." },
      { kriterij: "Prenos v tekmo", cilj: "Druga meritev kazalnikov prioritete 1 (primerjava s 16. 1.)." },
    ],
  },
  // ===================== PRIPRAVE · TEDEN 4 (1. – 7. 2. 2027) – brez tekme · prioriteta 2 =====================
  {
    id: "2027-02-01",
    sklop: "Priprave · T4",
    datum: "Ponedeljek, 1. 2. 2027 (T4-1)",
    ura: "po urniku",
    trajanje: 75,
    lokacija: "MU ali VU1/2",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 2,
    tema: "Moč in napetost: pritisk – kritje, program moči (razvoj), 5v5 + 2 s presingom na sprožilec",
    ciljTreninga:
      "Naučiti individualni del presinga (približevanje v loku, usmerjanje, kritje pod 45°) in ga prenesti v igro v majhnem prostoru ob razvoju moči.",
    predpostavke: [
      "T4 brez tekme: T4-1 pon, T4-2 sre, T4-3 pet, T4-4 sob (interna igra). Med napornimi dnevi je prost dan.",
      "Ponedeljek je 48 ur po tekmi 30./31. 1. – igralci, ki so igrali, so pripravljeni na moč.",
      "Tedenski indeks obremenitve T4 je 95 % (T3 85 %): v Obremenitvi preveri, da porast posameznika ne preseže ~+25 %.",
    ],
    posebnosti: [
      "Igralci z manj kot 30 min na tekmi 30./31. 1.: na koncu dodatno 2 × 3 min 5v5 (dopolnilni del).",
      "Igralci v hitri rasti: pliometrija polovica, nordijski 2 × 3, brez enonožnih skokov.",
      "Prvič uvedemo besedilo presinga: »SKUPAJ!« (sprožilec), »LOK« (zapri senco), »KRITJE« (drugi igralec).",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Preventivno ogrevanje (1. in 2. del, stopnja 2–3)",
        zacetek: "0'",
        konec: "15'",
        cilj: "Preventivno ogrevanje in priprava na moč.",
        prostor: "Polovica igrišča.",
        igralci: "Vsi.",
        oprema: ["Stožci"],
        potek: ["1. del: tekalne vaje (8 min).", "2. del: moč, ravnotežje, skoki – stopnja 2–3 (7 min)."],
        pravila: ["Kakovost izvedbe pred hitrostjo."],
        poudarki: ["Kolena nad prsti pri doskokih in počepih."],
        principi: [],
        progresija: ["T5: 2. del na stopnji 3."],
        regresija: [],
        povezavaSTekmo: "Preventiva poškodb kolena in gležnja.",
      },
      {
        st: 2,
        naslov: "Pritisk – kritje: 1v1 → 2v2 v kanalu",
        zacetek: "15'",
        konec: "28'",
        cilj: "Individualna tehnika presinga: približevanje v loku, ki zapre eno stran, zaviranje pred nasprotnikom in kritje pod 45° (O2, O4).",
        prostor: "6 kanalov 12 × 20 m (ciljna črta na obeh koncih).",
        igralci: "6 skupin po 6: 3 napadalci, 3 branilci; menjava vlog po vsaki seriji.",
        oprema: ["24 stožcev", "12 žog", "Majice v 2 barvah"],
        potek: [
          "Serija 1 (4 min): 1v1 – branilec poda napadalcu in ga napade v loku; napadalec skuša voditi čez ciljno črto.",
          "Serija 2 (4 min): 2v2 – drugi branilec pokriva pod kotom 45° za prvim; na podajo med napadalcema se vlogi zamenjata.",
          "Serija 3 (4 min): 2v2 + ciljni igralec na črti – napadalca dosežeta točko s podajo ciljnemu igralcu ali vodenjem čez črto.",
        ],
        pravila: ["Branilca dosežeta točko z osvojitvijo žoge in vodenjem čez sredino kanala.", "Akcija traja največ 8 s."],
        poudarki: [
          "Hitro na pot, zadnji 2–3 m kratki koraki in nizko težišče.",
          "Lok: telo zapira notranjo stran – nasprotnika usmerimo ob črto.",
          "Kritje: dovolj blizu za pomoč, dovolj daleč, da ga ena podaja ne preigra.",
          "Ne skačemo v nogo – počakamo na slab dotik (sprožilec).",
        ],
        principi: ["O2", "O4"],
        progresija: ["T5: 3v3 z uvedbo sprožilca »podaja nazaj«."],
        regresija: ["Napadalec le vodi (brez podaje), branilec polaktiven."],
        povezavaSTekmo: "Krilo pri pritisku na bočnega branilca, 8 pri pritisku na nasprotnikovega veznega.",
      },
      {
        st: 3,
        naslov: "Program moči – razvoj (stopnja 3)",
        zacetek: "28'",
        konec: "48'",
        cilj: "Razvoj enonožne moči in pliometrije (T3–T5).",
        prostor: "Polovica igrišča, pari.",
        igralci: "18 parov.",
        oprema: ["Klopi ali stožci za bolgarski počep (po možnosti)", "Majice/brisače za vlečenje v paru"],
        potek: [
          "3 × 6/nogo: bolgarski počep (zadnja noga na klopi ali na partnerjevem kolenu), enonožni mrtvi dvig.",
          "Izpadni koraki v 3 smeri 2 × 3/nogo; sklece z dvigom roke 3 × 6; vlečenje v paru 3 × 8.",
          "Nordijski upogib 2 × 5, Kopenhagenska opora 2 × 20 s/stran.",
          "Pliometrija ~80 dotikov: 3 × 5 skokov v višino, 3 × 4 enonožni poskoki/nogo z zadržkom, 2 × 5 skokov v daljino, 2 × 10 pogo.",
        ],
        pravila: ["Med serijami 45–60 s; trener popravlja tehniko."],
        poudarki: ["Koleno ne pade navznoter pri enonožnih vajah.", "Mehak in tih doskok."],
        principi: [],
        progresija: ["T5: največji volumen (3 × 8, pliometrija ~100 dotikov)."],
        regresija: ["Hitra rast: brez enonožnih poskokov, nordijski 2 × 3."],
        povezavaSTekmo: "Moč za zaviranje in duel pri presingu; preventiva zadnje lože in primikalk.",
      },
      {
        st: 4,
        naslov: "5v5 + 2 jokerja: presing na sprožilec",
        zacetek: "48'",
        konec: "68'",
        cilj: "Prenos pritiska in kritja v igro: ekipa skupaj stopi na sprožilec in žogo osvoji v 6 s (O1, O4); po osvojitvi hiter prehod (PN1).",
        prostor: "3 igrišča 32 × 25 m s končnima conama 3 m (na VU1/2: 3 × 30 × 22 m).",
        igralci: "3 igrišča, na vsakem 12 igralcev: 5v5 + 2 stranska jokerja (rotacija vsake serije).",
        oprema: ["36 stožcev", "18 žog", "Majice v 3 barvah"],
        potek: ["5 serij × 3 min, odmor 2 min."],
        pravila: [
          "Ekipa v posesti: točka s sprejemom v končni coni.",
          "Ekipa brez žoge: 2 točki, če žogo osvoji v 6 s po sprožilcu (podaja nazaj, slab sprejem, nasprotnik obrnjen proti svojemu golu) – trener glasno šteje.",
          "Jokerja igrata z ekipo v posesti, 2 dotika.",
        ],
        poudarki: [
          "»SKUPAJ!« – ob sprožilcu stopijo vsi, ne en igralec.",
          "Najbližji pritiska v loku, drugi kritje, ostali zaprejo najbližje podaje.",
          "Brez sprožilca: kompaktno, zapremo sredino, čakamo.",
          "Po osvojitvi: prvi pogled naprej (PN1).",
        ],
        principi: ["O1", "O2", "O4", "PN1"],
        progresija: ["T5: 6 serij; točka za osvojitev samo na nasprotnikovi polovici igrišča."],
        regresija: ["4 serije × 3 min; brez časovne omejitve 6 s."],
        povezavaSTekmo: "Skupni sprožilci presinga – osnova za presing 1-4-3-3 v T4-2 in T4-4.",
        diagram: diagram5v5Cone,
      },
      {
        st: 5,
        naslov: "Dopolnilni del in ohlajanje",
        zacetek: "68'",
        konec: "75'",
        cilj: "Izenačiti obremenitev igralcev z malo minutami na tekmi 30./31. 1.",
        prostor: "Eno igrišče 32 × 25 m.",
        igralci: "Igralci z < 30 min na tekmi; ostali ohlajanje.",
        oprema: ["Žoge", "Stožci"],
        potek: ["Dopolnilni: 2 × 3 min 5v5, odmor 1,5 min.", "Ostali: lahek tek 3 min, raztezanje v garderobi.", "Vsi: RPE v Obremenitev."],
        pravila: [],
        poudarki: ["Vprašanje igralcem: »Kdaj stopimo skupaj?« (sprožilci)."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Enakomerna pripravljenost celotne ekipe.",
      },
    ],
    vratarji: [
      "0'–15': preventivno ogrevanje z ekipo.",
      "15'–28': izhodi iz gola na globinske podaje (vratar za visoko linijo): 3 × 6 izhodov, odločitev »ven / ostanem«.",
      "28'–46': program moči z ekipo + ramena.",
      "48'–68': vratarji kot globinski jokerji v končnih conah 5v5 (en na igrišče) – igra z nogo pod pritiskom.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Pritisk – kritje in skupni sprožilec." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaji 2 in 4 z nasprotnikom in smerjo." },
      { kriterij: "Intenzivnost", cilj: "Visoka v 5v5 (RPE 7–8), zmerna v ostalem." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 55 od 75 min." },
      { kriterij: "Število ponovitev", cilj: "≥ 15 akcij pritiska na igralca; ~80 pliometričnih dotikov." },
      { kriterij: "Kakovost odločanja", cilj: "Pritisk na sprožilec, ne na vsako podajo." },
      { kriterij: "Individualna vključenost", cilj: "Dopolnilni del opravljen; prilagoditve za hitro rast." },
      { kriterij: "Prenos v tekmo", cilj: "»SKUPAJ!« slišimo v T4-2 in T4-4." },
    ],
  },
  {
    id: "2027-02-02",
    sklop: "Priprave · T4",
    datum: "Sreda, 3. 2. 2027 (T4-2)",
    ura: "po urniku",
    trajanje: 90,
    lokacija: "VU",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 2,
    tema: "Visok presing 1-4-3-3: prva linija na zadnjo linijo, pritisk v sredini, visoka obrambna linija · ponavljajoči šprinti",
    ciljTreninga:
      "Uvesti celoten visok presing 1-4-3-3 (vloge vseh linij in vratarja) in ga ponoviti v igri 10v10; največji volumen tedna s ponavljajočimi šprinti.",
    predpostavke: [
      "Celo VU je na voljo 90 min. Če je samo VU1/2: vaja 3 na 65 m ni mogoča – igraj jo 8v8 na polovici z golom in ciljno črto.",
      "Trije trenerji: eden vodi presing ekipo, drugi gradnjo nasprotnika, tretji čakajočo ekipo.",
    ],
    posebnosti: [
      "Pred vajo 3 na tabli ali s stožci pokaži postavitev (diagram) – 3 minute, ne več.",
      "Igralci v hitri rasti: ponavljajoči šprinti 1 serija.",
      "Vsaka ekipa ima isto strukturo 1-4-3-3; pri 12 igralcih 2 menjavi rotirata.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje z žogo + rondo 5v2 s pritiskom v paru",
        zacetek: "0'",
        konec: "15'",
        cilj: "Ogrevanje in uvod v usklajen pritisk dveh igralcev (O1, O4).",
        prostor: "5 mrež 12 × 12 m.",
        igralci: "4 skupine po 7 (5v2) in 1 skupina po 8 (6v2) – 5 mrež.",
        oprema: ["20 stožcev", "10 žog", "Majice"],
        potek: ["Preventivno ogrevanje – 1. del (6 min).", "Rondo 5v2: 4 serije × 2 min (9 min)."],
        pravila: ["Branilca menjata, ko osvojita žogo ali po 6 s brez osvojitve (oba ven).", "Posest: 2 dotika."],
        poudarki: ["Branilca se premikata skupaj: eden pritiska, drugi zapira podajo skozi sredino."],
        principi: ["O1", "O4"],
        progresija: ["1 dotik za posest."],
        regresija: ["3 dotiki."],
        povezavaSTekmo: "Par 9 + krilo ali 8 + 8 pri skupnem pritisku.",
        diagram: diagramRondo,
      },
      {
        st: 2,
        naslov: "Ponavljajoči šprinti v obliki presinga",
        zacetek: "15'",
        konec: "27'",
        cilj: "Sposobnost ponavljanja šprintov (specialna vzdržljivost, od T4) – v gibanju presinga.",
        prostor: "6 prog po 20 m (stožec na 20 m = »nasprotnik«).",
        igralci: "6 skupin po 6.",
        oprema: ["24 stožcev"],
        potek: [
          "2 × 6 × 20 m, odmor 20 s med šprinti, 4 min med serijama.",
          "Šprint v loku proti stožcu (zapiranje sence), zaviranje v kratkih korakih in vrnitev s hojo.",
          "Med serijama: aktiven odmor (podaje v paru).",
        ],
        pravila: ["Vsi začnejo na znak »SKUPAJ!«."],
        poudarki: ["Zadnji 3 m zaviranje in nizko težišče – kot pred nasprotnikom."],
        principi: ["O1"],
        progresija: ["T5: 2 × 7 × 20 m."],
        regresija: ["Hitra rast ali bolečine: 1 serija."],
        povezavaSTekmo: "Ponavljajoči se pritiski v presingu (3–5 šprintov v nekaj sekundah).",
      },
      {
        st: 3,
        naslov: "Visok presing 1-4-3-3 proti gradnji 1-4-3-3 (65 m)",
        zacetek: "27'",
        konec: "55'",
        cilj: "Vloge v visokem presingu: 9 in krila na zadnjo linijo, 8-ki in 6 na vezne, obrambna linija visoko na proste igralce, vratar za linijo (O1, O2, O5).",
        prostor: "65 m VU (od nasprotnikovega gola do 10 m čez sredino) s polno širino; velik gol pri rdečih, 2 mala gola na sredinski črti za modre.",
        igralci: "3 ekipe po 12 + vratar: ena presinga (modri), druga gradi (rdeči), tretja ob strani igra 2 ronda 4v2; rotacija vsakih 7 min.",
        oprema: ["Majice v 3 barvah", "2 mala gola", "Žoge pri rdečem vratarju", "Stožci"],
        potek: [
          "Vsaka akcija se začne pri rdečem vratarju (gradnja kratko).",
          "3 serije × 7 min (vsaka ekipa enkrat presinga), med serijami 1,5 min menjava.",
          "Prvih 5 akcij serije trener ustavi enkrat in pokaže položaj (zamrznjena slika), nato igra brez ustavljanja.",
        ],
        pravila: [
          "Rdeči: točka z vodenjem ali podajo čez sredinsko črto na igralca v gibanju.",
          "Modri: 2 točki za gol v 10 s po osvojitvi žoge na nasprotnikovi polovici (velik gol), 1 točka za vsako osvojitev na nasprotnikovi polovici.",
          "Podaja za našo obrambno linijo, ki jo pobere vratar ali branilec – brez točke za rdeče; če jo prejme rdeči napadalec – točka za rdeče.",
        ],
        poudarki: [
          "9: lok na centralnega branilca, senca zapre drugo stran/6.",
          "Krilo: med centralnim in bočnim branilcem; ob podaji na bočnega pritisk od znotraj navzven.",
          "8-ki in 6: vsak svojega veznega, razdalja, ki ne dovoli obrata.",
          "Obrambna linija: ob sprožilcu naprej, pokriti napadalce, zgostiti sredino; bočni branilec stopi na krilo.",
          "Vratar: 25–30 m pred golom, izhod na dolgo žogo.",
          "Po 2–3 neuspešnih pritiskih: »BLOK!« – umik v srednji blok 1-4-1-4-1.",
        ],
        principi: ["O1", "O2", "O4", "O5", "PN1"],
        progresija: ["T5: rdeči lahko igrajo tudi dolgo – presing mora preprečiti čas za dolgo podajo (zaprta žoga)."],
        regresija: ["Rdeči brez 9 (10 igralcev), modri presingajo z vsemi 11."],
        povezavaSTekmo: "Visok presing na tekmah zimske lige 13./14. 2. in v prvenstvu.",
        diagram: diagramPresing65,
      },
      {
        st: 4,
        naslov: "Igra 10v10: presing in prehod v napad",
        zacetek: "55'",
        konec: "83'",
        cilj: "Presing v igri na velika gola: ko presing uspe – hiter zaključek (PN1–PN3), ko ne – umik in kompaktnost (O3).",
        prostor: "VU med kazenskima prostoroma (~70 × 64 m), velika gola.",
        igralci: "3 ekipe po 12 + vratar. 2 ekipi igrata (10 + vratar na igrišču, 2 menjavi rotirata vsake 3 min), tretja ob strani igra 2 ronda 4v2.",
        oprema: ["Majice v 3 barvah", "Žoge za goloma"],
        potek: ["3 igre × 8 min, odmor 2 min: A–B, B–C, A–C."],
        pravila: [
          "Gol po osvojitvi žoge na nasprotnikovi polovici in zaključku v 10 s velja dvojno.",
          "Vratarjev izmet ali podaja: vedno kratko (vadimo presing na gradnjo).",
        ],
        poudarki: ["Sprožilec, »SKUPAJ!«, po osvojitvi prvi pogled naprej.", "Po izgubi žoge 5 s protipritisk (PO2)."],
        principi: ["O1", "O2", "O3", "PN1", "PN2", "PN3", "PO2"],
        progresija: ["T5: 3 × 10 min."],
        regresija: ["3 × 6 min."],
        povezavaSTekmo: "Celotna faza obrambe in prehoda v napad v strukturi tekme.",
        diagram: diagramStruktura70,
      },
      {
        st: 5,
        naslov: "Ohlajanje in povratna informacija",
        zacetek: "83'",
        konec: "90'",
        cilj: "Umiritev in utrditev vlog v presingu.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: ["Lahek tek in hoja 3 min.", "Pogovor po linijah (2 min): vsaka linija pove svojo nalogo v presingu.", "RPE v Obremenitev."],
        pravila: ["Igralci takoj oblečejo dodatne sloje."],
        poudarki: ["Vprašanje: »Kdo je prost, ko presingamo – in kdo ga pokrije?«"],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Igralci znajo opisati svojo vlogo v presingu.",
      },
    ],
    vratarji: [
      "0'–15': ogrevanje s trenerjem vratarjev (igra z nogo, izhodi).",
      "15'–25': izhodi na globinske žoge iz 25–30 m (vratar za visoko linijo), 3 × 5.",
      "27'–52': rdeči vratar gradi pod pritiskom (kratko, odločitev pod pritiskom); modri vratar stoji visoko in pobira podaje za linijo.",
      "55'–83': vratarji v igri 10v10 (vsak vratar 2 igri).",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Visok presing 1-4-3-3 z vlogami vseh linij." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaji 3 in 4 na velikem prostoru z velikima goloma." },
      { kriterij: "Intenzivnost", cilj: "Največji volumen tedna (RPE 7–8)." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 65 od 90 min." },
      { kriterij: "Število ponovitev", cilj: "≥ 12 akcij presinga na ekipo v vaji 3; 12 ponavljajočih šprintov." },
      { kriterij: "Kakovost odločanja", cilj: "Presing na sprožilec; »BLOK!« po neuspešnih pritiskih." },
      { kriterij: "Individualna vključenost", cilj: "Vsak igralec ve svojo nalogo v presingu (pogovor po linijah)." },
      { kriterij: "Prenos v tekmo", cilj: "Število osvojenih žog na nasprotnikovi polovici v T4-4." },
    ],
  },
  {
    id: "2027-02-04",
    sklop: "Priprave · T4",
    datum: "Petek, 5. 2. 2027 (T4-3)",
    ura: "po urniku",
    trajanje: 60,
    lokacija: "VU1/2",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 2,
    tema: "Hitrost in prehod v napad: pospešek, reakcijski šprinti, osvoji in zaključi v 10 s",
    ciljTreninga:
      "Razvijati pospešek in reakcijo na spočite noge ter po osvojitvi žoge v presingu hitro zaključiti (PN1–PN3).",
    predpostavke: [
      "Petek je 48 ur po T4-2 in dan pred interno igro – volumen nizek, intenzivnost visoka, popoln odmor med šprinti.",
      "Na VU1/2 en velik (lahko prenosni) gol; drugi gol mali za vajo 3.",
    ],
    posebnosti: [
      "Igralci v hitri rasti: šprinti brez omejitev (kratki, popoln odmor), brez skokov.",
      "Če je mraz pod −3 °C: ogrevanje podaljšaj za 3 min, šprinte skrajšaj na 15 m.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje + šprinterska abeceda",
        zacetek: "0'",
        konec: "13'",
        cilj: "Priprava na šprinte.",
        prostor: "6 prog po 20 m.",
        igralci: "6 skupin po 6.",
        oprema: ["Stožci"],
        potek: ["Preventivno ogrevanje – 1. del (6 min).", "Abeceda: skipi, striženje, odrivi (5 min).", "2 × stopnjevanje 30 m na 70 % in 85 %."],
        pravila: [],
        poudarki: ["Telo nagnjeno naprej pri pospešku, aktivne roke."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Priprava na eksplozivne akcije.",
      },
      {
        st: 2,
        naslov: "Pospešek in reakcijski šprinti",
        zacetek: "13'",
        konec: "25'",
        cilj: "Pospešek 10–20 m in reakcija na signal (T3–T5).",
        prostor: "6 prog po 20 m.",
        igralci: "6 skupin po 6 (v paru: lovec in bežeči).",
        oprema: ["24 stožcev"],
        potek: [
          "4 × 10 m iz različnih položajev (sed, leže, obrnjen).",
          "4 × 20 m v paru: na znak trenerja lovec lovi bežečega (1 m prednosti).",
          "2 × reakcijski šprint na barvo stožca (levo/desno).",
          "Odmor 1 min na 10 m (skupno ~180 m).",
        ],
        pravila: ["Vsak šprint 100 %; če kakovost pade, končamo."],
        poudarki: ["Prvi 3 koraki kratki in močni."],
        principi: [],
        progresija: ["T5: leteči šprint 20–30 m (največja hitrost)."],
        regresija: ["6 ponovitev skupaj."],
        povezavaSTekmo: "Prvi korak v presingu in protinapadu.",
      },
      {
        st: 3,
        naslov: "Osvoji in zaključi: 4v4 v coni presinga → napad 4v2 na velik gol",
        zacetek: "25'",
        konec: "45'",
        cilj: "Po osvojitvi žoge: prvi pogled naprej, izhod iz cone pritiska, zaključek v 10 s (PN1–PN3).",
        prostor: "Cona presinga 25 × 30 m na sredini VU1/2; pred njo napadalni prostor 30 m z velikim golom in vratarjem; za cono mali gol.",
        igralci: "3 skupine po 12: na postaji A (velik gol) 4v4 + 2 rdeča branilca + 2 modra napadalca na čakanju; postaja B enako na mali gol; 3. skupina zaključek s 3. trenerjem; rotacija vsakih 6 min.",
        oprema: ["Prenosni velik gol", "2 mala gola", "Stožci", "Žoge pri trenerju", "Majice"],
        potek: [
          "Trener poda žogo rdečim v coni presinga; modri presingajo.",
          "Ko modri osvojijo žogo, podajo naprej in s 2 igralcema iz cone napadejo 4v2 + vratar.",
          "Rdeči ob izgubi takoj protipritisk 5 s (PO2), nato se umaknejo.",
          "3 serije × 6 min (vsaka skupina enkrat na vsaki postaji).",
        ],
        pravila: ["Zaključek v 10 s po osvojitvi, sicer akcija konča.", "Rdeči po osvojitvi točka z vodenjem čez zadnjo črto cone."],
        poudarki: [
          "Prvi pogled naprej – je napadalec prost za hrbtom?",
          "Prva podaja stran od pritiska (PN3).",
          "Tekači v globino takoj, ne čakajo žoge.",
        ],
        principi: ["O1", "PN1", "PN2", "PN3", "PO2"],
        progresija: ["Rdeči dobijo 3. branilca, ki se vrača iz cone (4v3)."],
        regresija: ["Brez časovne omejitve 10 s."],
        povezavaSTekmo: "Gol po visokem presingu – najkrajša pot do zadetka.",
      },
      {
        ...VAJA_KR_3,
        st: 4,
        naslov: "2 proti 1 na boku → 3 proti 2: prekrivanje bočnega in odločitev krila",
        zacetek: "45'",
        konec: "55'",
        cilj: "Po protinapadu ustvariti 2 proti 1 na boku: krilo napade branilca, bočni prekriva ali vteče noter, 9 pozno napade prostor pred branilcem; zaključek v 8 s (N6–N8, PN2).",
        prostor: "3 polja 35 × 30 m na VU1/2 z bočnima kanaloma 10 m; polje A velik (prenosni) gol z vratarjem, polji B in C mali gol; 2 stožca 7 m pred golom za vtek.",
        igralci: "3 skupine po 12: 3 trojke (bočni, krilo, 9) + 3 branilci (2 v kanalih, 1 centralni). Vratar na polju A, druga vratarja s trenerjem vratarjev, menjava po seriji.",
        oprema: ["1 velik (prenosni) gol", "2 mala gola", "Stožci za kanale in prostor vteka", "Majice", "Žoge pri podajalcu"],
        intervali: "2 serije × 4 min, 1 min odmora; vključno z 1 min prehoda. Akcija vsakih ~25 s izmenično z leve in desne.",
        rotacije: "Trojke izmenično levo/desno; po 1. seriji branilci zamenjajo z eno trojko.",
        potek: [
          "Serija 1 – 2 proti 1 + 9 proti centralnemu: podajalec poda bočnemu, bočni krilu pred branilcem v kanalu.",
          "Krilo napade branilca; bočni »Grem čez!« (prekrivanje) ali »Noter!« (notranji tek).",
          "Branilec gre z bočnim → krilo noter (strel ali 9); branilec ostane → podaja bočnemu v globino, predložek ali rez nazaj.",
          "9 vteče pozno med stožca; zaključek v 8 s.",
          "Serija 2 – 3 proti 2: drugi branilec pomaga v kanalu – prosta postane podaja na 9.",
        ],
        merila: ["Pravilne odločitve krila (ven/noter) ≥ 4/5.", "Zaključek v 8 s pri ≥ 3/4 akcij."],
        povezavaSTekmo: "Po osvojitvi in hitrem prehodu: ko branilec zapre krilo, bočni ustvari 2 proti 1 – izkoristek protinapada na boku.",
      },
      {
        st: 5,
        naslov: "Ohlajanje",
        zacetek: "55'",
        konec: "60'",
        cilj: "Umiritev; napoved interne igre.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: ["Lahek tek in hoja 3 min.", "Napoved ekip za T4-4 in naloga: osvojene žoge na nasprotnikovi polovici.", "RPE v Obremenitev."],
        pravila: [],
        poudarki: ["Vprašanje: »Kaj je prva stvar, ki jo narediš, ko osvojiš žogo?«"],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Priprava na interno igro.",
      },
    ],
    vratarji: [
      "0'–13': ogrevanje z ekipo, nato s trenerjem vratarjev.",
      "13'–23': reakcija in odriv: 4 × 3 reakcijske obrambe na strel od blizu.",
      "25'–45': vratar na velikem golu pri vaji 3 (1v1 in strel po protinapadu); drugi vratar rotira.",
      "45'–55': vratarji v zaključku 2v1/3v2.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Hitrost na spočite noge in zaključek po osvojitvi." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaja 3: presing → protinapad na gol." },
      { kriterij: "Intenzivnost", cilj: "Kratki maksimalni napori s popolnim odmorom (RPE 5–6)." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 40 od 60 min." },
      { kriterij: "Število ponovitev", cilj: "~10 šprintov + ≥ 6 prehodov na igralca." },
      { kriterij: "Kakovost odločanja", cilj: "Prva podaja naprej ali stran od pritiska." },
      { kriterij: "Individualna vključenost", cilj: "Prilagoditev za hitro rast in mraz." },
      { kriterij: "Prenos v tekmo", cilj: "Zaključki v 10 s po osvojitvi v T4-4." },
    ],
  },
  {
    id: "2027-02-06",
    sklop: "Priprave · T4",
    datum: "Sobota, 6. 2. 2027 (T4-4)",
    ura: "po urniku",
    trajanje: 90,
    lokacija: "VU",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 2,
    tema: "Interna igra – turnir 3 ekip z visokim presingom 1-4-3-3 (nadomesti tekmo)",
    ciljTreninga:
      "Obremenitev v strukturi tekme (vsak igralec 44 min) in prva meritev kazalnikov prioritete 2 v igri 11v11/10v10.",
    predpostavke: [
      "VU je na voljo 90 min. Če ga ni: igra 9v9 na VU1/2, 3 × 15 min.",
      "Če je na voljo samo 75 min: 3 × 17 min.",
    ],
    posebnosti: [
      "3 ekipe po 12 + vratar; vsaka ekipa igra 2 × 22 min (A–B, B–C, A–C), 2 menjavi na ekipo rotirata.",
      "Čakajoča ekipa: 8 min rondo, nato opazovalna naloga (oblečeni) – šteje osvojene žoge na nasprotnikovi polovici.",
      "Trenerji štejejo kazalnike prioritete 2 (glej vajo 2) – vpiši jih na strani Tekme kot interno tekmo.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje pred tekmo",
        zacetek: "0'",
        konec: "14'",
        cilj: "Ogrevanje kot pred prvenstveno tekmo (rutina za celo sezono).",
        prostor: "Polovica VU.",
        igralci: "Vse 3 ekipe.",
        oprema: ["Stožci", "Žoge"],
        potek: ["Preventivno ogrevanje – 1. del (6 min).", "Rondo 5v2 po ekipah s pritiskom v paru (4 min).", "Pozicijska igra 4 min + 3 pospeški 20 m v loku (presing)."],
        pravila: [],
        poudarki: ["Ista rutina kot pred tekmami zimske lige."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Standardizirana rutina ogrevanja pred tekmo.",
      },
      {
        st: 2,
        naslov: "Turnir 3 ekip: 3 × 22 min z visokim presingom",
        zacetek: "14'",
        konec: "86'",
        cilj: "Visok presing 1-4-3-3 v igri na celem igrišču; meritev kazalnikov prioritete 2.",
        prostor: "Celo VU z velikima goloma.",
        igralci: "Ekipe A, B, C po 12 + vratar.",
        oprema: ["Majice v 3 barvah", "Žoge za goloma", "Seznam za štetje kazalnikov"],
        potek: [
          "14'–36': A – B (C rondo 8 min, nato opazovanje).",
          "39'–61': B – C (A čaka).",
          "64'–86': A – C (B čaka).",
          "Med tekmami 3 min za menjavo in pitje.",
        ],
        pravila: [
          "Vratar začne vsako akcijo s kratko gradnjo – nasprotnik vadi visok presing.",
          "Normalna pravila igre (brez dodatnih točk) – meri se, kar igralci naredijo sami.",
          "Ekipa z 10 igra 1-4-3-3 brez enega krila.",
        ],
        poudarki: [
          "Trener 1 šteje: osvojene žoge na nasprotnikovi polovici po skupnem sprožilcu.",
          "Trener 2 šteje: podaje, ki jih nasprotnik prejme med našimi linijami, in podaje za našo obrambno linijo.",
          "Trener 3 (ali opazovalci): kombinacije s tretjim igralcem (prioriteta 1 ostaja).",
          "Med igro le kratke korekcije (»SKUPAJ!«, »BLOK!«), ne ustavljanje.",
        ],
        principi: ["O1", "O2", "O3", "O4", "O5", "PN1", "PO2"],
        progresija: ["T5 (tekma 13./14. 2.): visok presing na tekmi, meritev kazalnikov prioritete 2."],
        regresija: ["3 × 15 min (75 min trening ali VU1/2)."],
        povezavaSTekmo: "Nadomesti tekmovalno obremenitev v tednu brez tekme; prva meritev kazalnikov prioritete 2.",
        diagram: diagramPresing,
      },
      {
        st: 3,
        naslov: "Ohlajanje in kratka analiza",
        zacetek: "86'",
        konec: "90'",
        cilj: "Povratna informacija in RPE.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["Seznam s štetjem"],
        potek: [
          "Trener pove 3 številke: osvojene žoge na nasprotnikovi polovici, podaje med linijami, podaje za linijo.",
          "Opazovalci povedo po eno opažanje o presingu.",
          "RPE v Obremenitev.",
        ],
        pravila: [],
        poudarki: ["Pohvali konkretne skupne pritiske (ne posameznika, ki je tekel sam)."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Izhodišče za primerjavo s tekmo 13./14. 2.",
      },
    ],
    vratarji: [
      "0'–14': ogrevanje pred tekmo s trenerjem vratarjev (streli, predložki, izhodi).",
      "14'–86': vratarji v turnirju; vsak vratar vsaj 44 min. Pri presingu nasprotnika: kratka gradnja pod pritiskom; pri našem presingu: visok položaj za linijo.",
      "86': kratka analiza – ena dobra in ena izboljšava.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Visok presing v strukturi tekme + meritev kazalnikov prioritete 2." },
      { kriterij: "Reprezentativnost igre", cilj: "Najvišja v tednu (celo igrišče, 1-4-3-3)." },
      { kriterij: "Intenzivnost", cilj: "Tekmovalna (RPE 7–8)." },
      { kriterij: "Aktivni čas igralcev", cilj: "44 min igre na igralca + ogrevanje + rondo." },
      { kriterij: "Število ponovitev", cilj: "≥ 15 akcij presinga na ekipo na igro." },
      { kriterij: "Kakovost odločanja", cilj: "Presing na sprožilec; umik v blok po neuspehu." },
      { kriterij: "Individualna vključenost", cilj: "Vsak igralec 2 × 22 min." },
      { kriterij: "Prenos v tekmo", cilj: "Kazalniki zapisani za primerjavo s tekmo 13./14. 2." },
    ],
  },
  // ===================== PRIPRAVE · TEDEN 5 (8. – 14. 2. 2027) – tekma 13./14. 2. · prioriteti 1 + 2 · največja obremenitev =====================
  {
    id: "2027-02-08",
    sklop: "Priprave · T5",
    datum: "Ponedeljek, 8. 2. 2027 (T5-1 · MD-5)",
    ura: "po urniku",
    trajanje: 75,
    lokacija: "MU ali VU1/2",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 2,
    tema: "Moč in napetost: 3v2 s tretjim igralcem, program moči (največji volumen), izmenjava zunaj–notri proti presingu (pokrivanje človek na človeka)",
    ciljTreninga:
      "Tretjega igralca uporabiti brez vzorca, ko ga igra ponudi (prioriteta 1), in presing na sprožilec izvesti visoko na nasprotnikovi polovici (prioriteta 2); največji volumen moči in pliometrije v pripravah.",
    predpostavke: [
      "8. 2. je Prešernov dan (praznik): preveri, ali je objekt odprt. Če ni treninga, T5-1 izvedi v torek 9. 2. – ostali treningi ostanejo (torek MD-4, sreda MD-3).",
      "T5 s tekmo 13./14. 2.: T5-1 pon (MD-5), T5-2 sre (MD-3), T5-3 čet (MD-2), T5-4 pet (MD-1). Če je tekma v nedeljo, vse treninge od srede zamakni za en dan.",
      "Tedenski indeks obremenitve T5 je 100 % – največ v pripravah (T4 95 %). Po T5 sledi razbremenilni teden T6.",
    ],
    posebnosti: [
      "Igralci v hitri rasti: pliometrija polovica, nordijski 2 × 3, brez enonožnih poskokov.",
      "Igralci, ki so imeli v Obremenitvi opozorilo »porast« v T4: v vaji 4 največ 4 serije.",
      "Ponedeljek je 48 ur po interni igri T4-4 (6. 2.) – kdor je igral manj kot 30 min, v vaji 4 vse serije.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Preventivno ogrevanje (1. in 2. del, stopnja 3)",
        zacetek: "0'",
        konec: "15'",
        cilj: "Preventivno ogrevanje in priprava na največji volumen moči v pripravah.",
        prostor: "Polovica igrišča.",
        igralci: "Vsi.",
        oprema: ["Stožci"],
        potek: ["1. del: tekalne vaje (7 min).", "2. del: moč, ravnotežje, skoki – stopnja 3 (8 min)."],
        pravila: ["Kakovost izvedbe pred hitrostjo."],
        poudarki: ["Kolena nad prsti pri doskokih in počepih.", "Mehak in tih doskok."],
        principi: [],
        progresija: [],
        regresija: ["Hitra rast: 2. del na stopnji 2."],
        povezavaSTekmo: "Preventiva poškodb kolena in gležnja v tednu največje obremenitve.",
      },
      {
        st: 2,
        naslov: "3v2 v sektorju: tretji igralec brez vzorca",
        zacetek: "15'",
        konec: "28'",
        cilj: "Prepoznati, kdaj je tretji igralec prava rešitev (N2), in ga uporabiti brez vnaprej določenega vzorca.",
        prostor: "6 sektorjev 20 × 20 m s ciljno cono 4 m.",
        igralci: "6 skupin po 6: 3 napadalci, 2 branilca, 1 v vrsti; rotacija po vsaki akciji (kdor izgubi žogo, gre v vrsto).",
        oprema: ["24 stožcev", "18 žog", "Majice v 2 barvah"],
        potek: [
          "Trener ali igralec v vrsti poda žogo napadalcu na zadnji črti sektorja.",
          "3 serije × 3 min, odmor 1 min; po vsaki seriji zamenjava branilcev.",
          "Zadnja serija: branilca smeta pritiskati takoj (brez »prostega« prvega sprejema).",
        ],
        pravila: [
          "Točka: vodenje ali sprejem v ciljni coni – samo po kombinaciji s tretjim igralcem.",
          "Akcija največ 6 s.",
          "Branilca: točka, če žogo osvojita in jo podata v vrsto.",
        ],
        poudarki: [
          "Igralec pod pritiskom s hrbtom: povratna podaja – kdo je tretji, ki je obrnjen?",
          "Tretji igralec se odpre, ko podajalec dobi žogo, ne ko jo že poda.",
          "Če prostor je, se obrni sam – kombinacija ni sama sebi namen (racionalnost).",
        ],
        principi: ["N2", "N3", "N6"],
        progresija: ["T7: 4v3 v večjem sektorju z zaključkom na mali gol."],
        regresija: ["Branilca pasivna prvi 2 s akcije."],
        povezavaSTekmo: "Kazalnik prioritete 1: kombinacije s tretjim igralcem na tekmi 13./14. 2.",
        diagram: diagram3v2Sektor,
      },
      {
        st: 3,
        naslov: "Program moči – največji volumen (razvoj, T5)",
        zacetek: "28'",
        konec: "48'",
        cilj: "Vrh razvojne faze moči in pliometrije (3 × 8, ~100 dotikov) pred razbremenitvijo v T6.",
        prostor: "Polovica igrišča, pari.",
        igralci: "18 parov.",
        oprema: ["Klopi ali stožci za bolgarski počep (po možnosti)", "Nizke ovire ali stožci"],
        potek: [
          "3 × 8/nogo: bolgarski počep, enonožni mrtvi dvig.",
          "Izpadni koraki v 3 smeri 3 × 3/nogo; sklece v različnih variantah 3 × 10; vlečenje v paru 3 × 8.",
          "Nordijski upogib 2 × 5, Kopenhagenska opora 2 × 25 s/stran.",
          "Pliometrija ~100 dotikov: 3 × 6 skokov v daljino z zadržkom, 3 × 5 enonožni poskoki/nogo, 3 × 6 preskoki nizkih ovir, 2 × 10 pogo.",
        ],
        pravila: ["Med serijami 45–60 s; trener popravlja tehniko.", "Kdor izgubi tehniko (koleno navznoter), konča serijo."],
        poudarki: ["Koleno ne pade navznoter.", "Enonožni doskok: zadrži 2 s.", "Pri skokih v daljino: odriv z obema rokama naprej."],
        principi: [],
        progresija: ["T6: isti program, volumen −40 %; T7: moč-hitrost (kontrastne vaje)."],
        regresija: ["Hitra rast: pliometrija ~50 dotikov, brez enonožnih poskokov, nordijski 2 × 3."],
        povezavaSTekmo: "Enonožni odriv in zaviranje – vsak šprint v presingu, sprememba smeri in duel.",
      },
      {
        ...VAJA_ZN_2,
        st: 4,
        naslov: "Izmenjava zunaj–notri proti pokrivanju človek na človeka: notranji gre ven, bočni vstopi – rdeči pritiskajo na sprožilec",
        zacetek: "48'",
        konec: "70'",
        prostor: "3 polja 40 × 44 m: velik gol z vratarjem modrih na levi, ciljna cona 6 m na desni (na VU1/2: 3 × 36 × 40 m).",
        igralci: "3 polja × (vratar + 7 proti 5) = 36 igralcev + 3 vratarji; rdeči in modri zamenjajo po 2 serijah.",
        rotacije: "Brez čakajočih: po 2 serijah 5 rdečih zamenja s 5 modrimi (2 notranja, 2 bočna, 9); centralna ostaneta, vratarji ostanejo.",
        cilj: "Z izmenjavo notranjega (6, 8) in bočnega ustvariti prostega igralca v sredini, ko nasprotnik pokriva človek na človeka (N2, N3, N5); rdeči vadijo skupen presing na sprožilec (O1, O2).",
        intervali: "4 × 4 min, 1 min odmora; vključno s 3 min prehoda in razlage.",
        poudarki: [
          ...VAJA_ZN_2.poudarki,
          "Rdeči: »SKUPAJ!« na sprožilec (podaja nazaj, slab sprejem) – pokrivalec sledi notranjemu ven samo, če je za njim kritje.",
        ],
        principi: ["N2", "N3", "N5", "O1", "O2"],
        progresija: [...(VAJA_ZN_2.progresija ?? []), "T7 (24. 2.): prenos v igro – igra s prvo tretjino, izhod prek notranjega šteje."],
        povezavaSTekmo: "Ko nasprotnik pokriva naše vezne človek na človeka, izmenjava zunaj–notri ustvari prostega igralca; na tekmi 13./14. 2. štejemo izhode prek notranjega.",
      },
      {
        st: 5,
        naslov: "Ohlajanje",
        zacetek: "70'",
        konec: "75'",
        cilj: "Umiritev in povratna informacija.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: ["Lahek tek 3 min, raztezanje v garderobi.", "RPE v Obremenitev."],
        pravila: [],
        poudarki: ["Vprašanje: »Kateri sprožilec smo danes najpogosteje izkoristili?«"],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Igralci poimenujejo sprožilce, ki jih bomo iskali na tekmi.",
      },
    ],
    vratarji: [
      "0'–15': preventivno ogrevanje z ekipo.",
      "15'–28': igra z nogo pod pritiskom: kratka podaja po povratni podaji, podaja v tek (3 × 8).",
      "28'–46': program moči z ekipo + ramena in bočni odrivi.",
      "48'–70': vratar modrih v izmenjavi zunaj–notri: začetek vsake akcije, kot za vrnitev, menjava strani z eno podajo; vratar rdečih – zaustavljanje ciljne cone.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Tretji igralec brez vzorca + visoka osvojitev žoge." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaji 2 in 4 z aktivnim nasprotnikom in odločanjem." },
      { kriterij: "Intenzivnost", cilj: "Visoka v izmenjavi zunaj–notri (RPE 7–8), moč tehnično zahtevna." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 55 od 75 min." },
      { kriterij: "Število ponovitev", cilj: "≥ 10 akcij 3v2 na igralca; ~100 pliometričnih dotikov." },
      { kriterij: "Kakovost odločanja", cilj: "Tretji igralec samo, ko je prava rešitev; presing samo na sprožilec." },
      { kriterij: "Individualna vključenost", cilj: "Prilagoditve za hitro rast in opozorila »porast«." },
      { kriterij: "Prenos v tekmo", cilj: "Kazalnika prioritet 1 in 2 na tekmi 13./14. 2." },
    ],
  },
  {
    id: "2027-02-09",
    sklop: "Priprave · T5",
    datum: "Sreda, 10. 2. 2027 (T5-2 · MD-3)",
    ura: "po urniku",
    trajanje: 90,
    lokacija: "VU",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 2,
    tema: "Visok presing proti gradnji, ki igra tudi dolgo · igra 11v11 po pozicijah (prioriteti 1 + 2) · ponavljajoči šprinti 2 × 6 × 20 m",
    ciljTreninga:
      "Visok presing 1-4-3-3 mora preprečiti tudi dolgo podajo (zaprta žoga, O5); v igri 11v11 vsak igralec izvaja svojo vlogo v posesti (tretji igralec) in brez posesti (presing). Največji volumen tedna.",
    predpostavke: [
      "Celo VU je na voljo 90 min. Če je samo VU1/2: vaja 3 kot 8v8 na polovici z golom in ciljno črto, vaja 4 kot 9v9 na polovici.",
      "Trije trenerji: eden vodi presing ekipo, drugi gradnjo nasprotnika, tretji čakajočo ekipo.",
      "Ekipe v vaji 4 sestavi po pozicijah v 1-4-3-3 (vsak igralec na svoji poziciji ali 2. poziciji s strani Ekipe).",
    ],
    posebnosti: [
      "Igralci v hitri rasti: ponavljajoči šprinti 1 serija.",
      "Pred vajo 3 na kratko ponovi besedilo presinga: »SKUPAJ!«, »LOK«, »KRITJE«, »BLOK!« – 2 minuti.",
      "Najzahtevnejši trening v pripravah: pitje vode v vsakem odmoru.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje z žogo + rondo 5v2 s pritiskom v paru",
        zacetek: "0'",
        konec: "15'",
        cilj: "Ogrevanje z žogo in priprava na presing: dva branilca pritiskata skupaj (lok + kritje).",
        prostor: "5 mrež 12 × 12 m.",
        igralci: "4 skupine po 7 (5v2) in 1 skupina po 8 (6v2).",
        oprema: ["20 stožcev", "10 žog", "Majice za branilce"],
        potek: ["5 min tek z žogo in mobilnost.", "3 serije × 3 min rondo, menjava branilcev po vsaki seriji."],
        pravila: ["2 dotika.", "Branilca: točka, če zapreta razcepno podajo in prisilita podajo nazaj."],
        poudarki: ["Prvi branilec v loku, drugi zapre razcepno podajo.", "Napadalci: telo odprto, scanning pred sprejemom."],
        principi: ["O2", "O4", "N3"],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Pritisk v paru je osnovna enota presinga.",
        diagram: diagramRondo,
      },
      {
        st: 2,
        naslov: "Ponavljajoči šprinti v obliki presinga (2 × 7)",
        zacetek: "15'",
        konec: "27'",
        cilj: "Sposobnost ponavljanja šprintov – največji volumen v pripravah.",
        prostor: "6 prog po 20 m (stožec na 20 m = »nasprotnik«).",
        igralci: "6 skupin po 6.",
        oprema: ["24 stožcev"],
        potek: [
          "2 × 7 × 20 m, odmor 20 s med šprinti, 4 min med serijama.",
          "Šprint v loku proti stožcu (zapiranje sence), zaviranje v kratkih korakih, vrnitev s hojo.",
          "Med serijama: aktiven odmor (podaje v paru).",
        ],
        pravila: ["Vsi začnejo na znak »SKUPAJ!«."],
        poudarki: ["Zadnji 3 m zaviranje in nizko težišče – kot pred nasprotnikom."],
        principi: ["O1"],
        progresija: ["T7: kontrastni šprinti (skok + šprint 10 m)."],
        regresija: ["Hitra rast ali bolečine: 1 serija."],
        povezavaSTekmo: "Ponavljajoči se pritiski v presingu (3–5 šprintov v nekaj sekundah).",
      },
      {
        st: 3,
        naslov: "Visok presing proti gradnji, ki igra tudi dolgo (65 m)",
        zacetek: "27'",
        konec: "53'",
        cilj: "Presing, ki nasprotniku ne pusti časa za dolgo podajo (zaprta žoga – O5); obrambna linija in vratar zavarujeta prostor za linijo.",
        prostor: "65 m VU (od nasprotnikovega gola do 10 m čez sredino) s polno širino; velik gol pri rdečih, 2 mala gola na sredinski črti za modre.",
        igralci: "3 ekipe po 12 + vratar: ena presinga (modri), druga gradi (rdeči), tretja ob strani igra 2 ronda 4v2; rotacija vsakih 7 min.",
        oprema: ["Majice v 3 barvah", "2 mala gola", "Žoge pri rdečem vratarju", "Stožci"],
        potek: [
          "Vsaka akcija se začne pri rdečem vratarju; rdeči smejo igrati kratko ali dolgo.",
          "3 serije × 7 min (vsaka ekipa enkrat presinga), med serijami 1,5 min menjava.",
          "Brez ustavljanja – popravki v odmoru med serijami.",
        ],
        pravila: [
          "Rdeči: točka z vodenjem ali podajo čez sredinsko črto na igralca v gibanju; dolga podaja, ki jo rdeči sprejmejo za našo linijo = 2 točki.",
          "Modri: 2 točki za gol v 10 s po osvojitvi na nasprotnikovi polovici, 1 točka za vsako osvojitev na nasprotnikovi polovici.",
          "Dolga podaja, ki jo pobere naš vratar ali branilec – točka za modre.",
        ],
        poudarki: [
          "Zaprta žoga (nasprotnik pod pritiskom, ne more podati dolgo): linija naprej. Odprta žoga: linija nazaj (O5).",
          "9 in krila zapirajo kratke podaje, 8-ki in 6 vezne; obrambna linija pokriva proste igralce in zgosti sredino.",
          "Vratar: visoko za linijo, prvi na dolgo žogo.",
          "Po 2–3 neuspešnih pritiskih: »BLOK!« – umik v srednji blok 1-4-1-4-1.",
        ],
        principi: ["O1", "O2", "O4", "O5", "PN1"],
        progresija: ["T7: celoten model igre v igri 11v11 z enakimi pravili točkovanja."],
        regresija: ["Rdeči samo kratko (kot v T4)."],
        povezavaSTekmo: "Visok presing na tekmi 13./14. 2. – nasprotniki v zimski ligi pod pritiskom pogosto igrajo dolgo.",
        diagram: diagramPresing65,
      },
      {
        st: 4,
        naslov: "Igra 11v11 po pozicijah: tretji igralec in presing (3 × 10 min)",
        zacetek: "53'",
        konec: "85'",
        cilj: "Prioriteti 1 in 2 v strukturi tekme: tretji igralec pri gradnji in med linijami (N2, N4), visok presing in protipritisk (O1, PO2). Vloge po pozicijah.",
        prostor: "VU med kazenskima prostoroma (~70 × 64 m), velika gola.",
        igralci: "3 ekipe po 12 + vratar, sestavljene po pozicijah 1-4-3-3. 2 ekipi igrata (10 + vratar = 11 na igrišču, 2 menjavi rotirata vsakih 5 min), tretja ob strani igra 2 ronda 4v2.",
        oprema: ["Majice v 3 barvah", "Žoge za goloma"],
        potek: ["3 igre × 10 min, odmor 1 min: A–B, B–C, A–C."],
        pravila: [
          "Gol po kombinaciji s tretjim igralcem ali po osvojitvi na nasprotnikovi polovici (zaključek v 10 s) velja dvojno.",
          "Vratarjev izmet: kratko ali dolgo – po izbiri (presing se mora prilagoditi).",
        ],
        poudarki: [
          "Vsak igralec pozna svojo vlogo v posesti in brez posesti (Model igre 0.2 – vloge).",
          "Ko je soigralec pod pritiskom: kdo je tretji?",
          "Po izgubi žoge 5 s protipritisk, nato umik in kompaktnost.",
        ],
        principi: ["N2", "N4", "O1", "O2", "O3", "PO2"],
        progresija: ["T7: 11v11 na celem igrišču, 2 × 15 min."],
        regresija: ["3 × 8 min."],
        povezavaSTekmo: "Generalka za tekmo 13./14. 2.: struktura, vloge in oba kazalnika prioritet.",
        diagram: diagramStruktura70,
      },
      {
        st: 5,
        naslov: "Ohlajanje in povratna informacija",
        zacetek: "85'",
        konec: "90'",
        cilj: "Umiritev in utrditev ključnega sporočila.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: ["Lahek tek 2 min, raztezanje.", "RPE v Obremenitev."],
        pravila: [],
        poudarki: ["Vprašanje 1: »Kdaj smo linijo potisnili naprej in kdaj umaknili?«", "Vprašanje 2: »Kje smo našli tretjega igralca?«"],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Igralci razumejo zaprto in odprto žogo.",
      },
    ],
    vratarji: [
      "0'–15': ogrevanje s trenerjem vratarjev (lovljenje, padci, igra z nogo).",
      "15'–25': izhodi na dolge podaje za linijo in hitro podajanje z roko (6 × 3).",
      "27'–50': rdeči vratar začne gradnjo (kratko/dolgo); modri vratar visoko za linijo, prvi na dolgo žogo.",
      "53'–85': vratarji v igri 11v11; vratar čakajoče ekipe s trenerjem vratarjev (streli po kombinaciji).",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Presing proti dolgi igri + vloge v 11v11." },
      { kriterij: "Reprezentativnost igre", cilj: "Najvišja v tednu (11v11 po pozicijah)." },
      { kriterij: "Intenzivnost", cilj: "Visoka (RPE ekipe 7–8) – največji volumen priprav." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 65 od 90 min." },
      { kriterij: "Število ponovitev", cilj: "≥ 15 akcij presinga na ekipo; 14 ponavljajočih šprintov." },
      { kriterij: "Kakovost odločanja", cilj: "Linija naprej ob zaprti žogi, nazaj ob odprti." },
      { kriterij: "Individualna vključenost", cilj: "Vsak igralec na svoji poziciji." },
      { kriterij: "Prenos v tekmo", cilj: "Oba kazalnika prioritet na tekmi 13./14. 2." },
    ],
  },
  {
    id: "2027-02-11",
    sklop: "Priprave · T5",
    datum: "Četrtek, 11. 2. 2027 (T5-3 · MD-2)",
    ura: "po urniku",
    trajanje: 60,
    lokacija: "VU1/2",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 2,
    tema: "Hitrost in eksplozivnost: leteči šprinti (največja hitrost), osvojitev in protinapad 4v3, zaključek",
    ciljTreninga: "Največja hitrost v letečem šprintu in hiter prehod v napad po osvojitvi žoge (PN1–PN4) s kakovostnim zaključkom.",
    predpostavke: [
      "Dan po najzahtevnejšem treningu (T5-2): kratke akcije s popolnim odmorom, nizek skupni volumen.",
      "Leteči šprint potrebuje 60 m ravne proge – na VU1/2 diagonalno ali vzdolž stranske črte.",
    ],
    posebnosti: [
      "Igralci v hitri rasti: leteči šprinti 3 ponovitve, brez zadnjega šprinta.",
      "Leteči šprinti samo, ko so igralci ogreti in spočiti – v mrazu dodaj 2 min ogrevanja, ne skrajšaj odmora.",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Ogrevanje + šprinterska abeceda",
        zacetek: "0'",
        konec: "12'",
        cilj: "Priprava na največjo hitrost.",
        prostor: "6 prog po 30 m.",
        igralci: "6 skupin po 6.",
        oprema: ["Stožci"],
        potek: ["Lahek tek in mobilnost (5 min).", "Šprinterska abeceda: A-skip, B-skip, striženje, visoki koleni (5 min).", "2 stopnjevanja 40 m na 70 % in 85 %."],
        pravila: [],
        poudarki: ["Delo rok, visok položaj bokov, kratek stik s tlemi."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Tehnika teka je osnova hitrosti v protinapadu.",
      },
      {
        st: 2,
        naslov: "Leteči šprinti 20–30 m (največja hitrost)",
        zacetek: "12'",
        konec: "26'",
        cilj: "Razvoj največje hitrosti (T5): leteči šprint po zaletu, popoln odmor.",
        prostor: "6 prog: 15 m pospeška + 20 m največje hitrosti + 10 m izteka.",
        igralci: "6 skupin po 6.",
        oprema: ["48 stožcev"],
        potek: ["5 ponovitev: 2 × 20 m leteče cone, 3 × 30 m leteče cone.", "Odmor 2–3 min (hoja nazaj + čakanje v vrsti)."],
        pravila: ["Nihče ne začne, dokler ni prejšnji v coni zaviranja.", "Ko hitrost pade (trener oceni), igralec konča."],
        poudarki: ["V leteči coni: sproščen obraz in ramena, aktiven odriv pod telesom.", "Zalet postopen – največja hitrost šele v coni."],
        principi: [],
        progresija: ["T7–T8: leteči šprinti v igralnih situacijah (protinapad)."],
        regresija: ["Hitra rast: 3 ponovitve po 20 m."],
        povezavaSTekmo: "Najdaljši šprinti na tekmi – protinapad in vračanje.",
        diagram: diagramLeteci,
      },
      {
        st: 3,
        naslov: "Osvoji in zaključi: presing 4v4 → protinapad 4v3 na velik gol",
        zacetek: "26'",
        konec: "44'",
        cilj: "Po osvojitvi: prvi pogled naprej, izhod iz cone pritiska in protinapad 4v3 z zaključkom v 10 s (PN1–PN4); rdeči po izgubi protipritisk 5 s (PO2).",
        prostor: "Cona presinga 25 × 30 m na sredini VU1/2; pred njo napadalni prostor 30 m z velikim golom in vratarjem; za cono mali gol.",
        igralci: "3 skupine po 12: postaja A (velik gol) 4v4 + 3 rdeči branilci, ki se vračajo, + vrsta; postaja B enako na mali gol; 3. skupina zaključek s 3. trenerjem; rotacija vsakih 6 min.",
        oprema: ["Prenosni velik gol", "2 mala gola", "Stožci", "Žoge pri trenerju", "Majice"],
        potek: [
          "Trener poda žogo rdečim v coni presinga; modri presingajo.",
          "Ko modri osvojijo žogo, napadejo 4v3: dva rdeča branilca čakata pred golom, tretji se vrača iz cone.",
          "3 serije × 6 min (vsaka skupina enkrat na vsaki postaji).",
        ],
        pravila: ["Zaključek v 10 s po osvojitvi, sicer akcija konča.", "Rdeči po osvojitvi točka z vodenjem čez zadnjo črto cone."],
        poudarki: [
          "Prvi pogled naprej – je napadalec prost za hrbtom?",
          "Vključevanje v protinapad: 2 tekača v globino, 1 podpora za žogo (PN4).",
          "Protinapad ali varovanje posesti: če ni prednosti, žogo zadrži (PN2).",
        ],
        principi: ["O1", "PN1", "PN2", "PN3", "PN4", "PO2"],
        progresija: ["T7: protinapad 5v4 na celo polovico."],
        regresija: ["4v2 (brez vračajočega branilca)."],
        povezavaSTekmo: "Gol po visokem presingu – najkrajša pot do zadetka na tekmi 13./14. 2.",
      },
      {
        st: 4,
        naslov: "Zaključek: predložek in napad 3 con v kazenskem prostoru",
        zacetek: "44'",
        konec: "55'",
        cilj: "Kakovost zaključka po predložku (N8): napad bližnje vratnice, druge vratnice in roba kazenskega prostora.",
        prostor: "Pol VU1/2 z velikim golom; predložek s strani iz višine kazenskega prostora.",
        igralci: "3 skupine po 12 na rotaciji: krila podajajo, 9 + 8 + 8 napadajo 3 cone, vratar.",
        oprema: ["Žoge", "Stožci za 3 cone"],
        potek: ["2 × 5 min: predložek z leve in desne; po 3 izvedbah menjava vlog.", "Zadnje 3 min: + 2 branilca (3v2 v kazenskem prostoru)."],
        pravila: ["Vsaka cona mora biti zasedena v trenutku predložka."],
        poudarki: ["Bližnja vratnica – prvi, druga vratnica – za hrbtom branilca, rob – odbita žoga.", "Tek v cono v zadnjem trenutku, ne prezgodaj."],
        principi: ["N7", "N8"],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Izkoristek akcij po krilu na tekmi.",
      },
      {
        st: 5,
        naslov: "Ohlajanje",
        zacetek: "55'",
        konec: "60'",
        cilj: "Umiritev.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["—"],
        potek: ["Lahek tek 2 min, raztezanje.", "RPE v Obremenitev."],
        pravila: [],
        poudarki: ["Vprašanje: »Kdaj smo po osvojitvi napadli takoj in kdaj zadržali žogo?«"],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Odločitev protinapad ali posest (PN2).",
      },
    ],
    vratarji: [
      "0'–12': ogrevanje z ekipo + lovljenje.",
      "12'–24': reakcija in odrivi: 5 × kratki šprint 5 m + skok v stran (vratarska hitrost).",
      "26'–44': vratarja na velikem golu – zaustavljanje protinapada 4v3, izhod 1v1.",
      "44'–55': predložki – izhod in lovljenje v gneči, komunikacija z branilci.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Največja hitrost + protinapad po osvojitvi." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaja 3 z aktivnim nasprotnikom." },
      { kriterij: "Intenzivnost", cilj: "Visoka kakovost, nizek volumen (RPE 5–6)." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 40 od 60 min (popolni odmori pri šprintih)." },
      { kriterij: "Število ponovitev", cilj: "5 letečih šprintov; ≥ 6 protinapadov na igralca." },
      { kriterij: "Kakovost odločanja", cilj: "Protinapad, ko je prednost; sicer varovanje posesti." },
      { kriterij: "Individualna vključenost", cilj: "Prilagoditve za hitro rast." },
      { kriterij: "Prenos v tekmo", cilj: "Goli po visokem presingu na tekmi 13./14. 2." },
    ],
  },
  {
    id: "rezerva-2027-02-12",
    sklop: "Priprave · T5",
    datum: "Petek, 12. 2. 2027 (T5-4 · MD-1)",
    ura: "po urniku",
    trajanje: 60,
    lokacija: "MU ali ODBOJ",
    vreme: "Zima – predvidoma hladno",
    igralci: "36 igralcev + 3 vratarji (A, B, C skupaj)",
    prioriteta: 2,
    tema: "Aktivacija pred tekmo, sprožilci presinga v ekipah za tekmo, standardne situacije, plan minut (največ 70 min)",
    ciljTreninga: "Svežina za tekmo 13./14. 2., ponovljeni sprožilci presinga v ekipah, ki bodo igrale, in jasen plan minut (največ 70 min na igralca).",
    predpostavke: [
      "Zimska liga: Modri (A ekipa) in Beli (B + C) igrata vsak svojo tekmo 2 × 40 min z letečimi menjavami.",
      "Omejitev 70 min na igralca je predlog (T1 45 → T3 60 → T5 70 → T7 brez omejitve). Če želiš drugače, jo spremeni pred tekmo.",
    ],
    posebnosti: [
      "Nizek volumen – nobena vaja ne sme biti utrujajoča.",
      "Plan minut igralcem povej na tem treningu, ne šele na tekmi.",
      "Po tekmi sledi razbremenilni teden T6 (3 treningi in prost vikend).",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Rondo 5v2 in reakcijski šprinti",
        zacetek: "0'",
        konec: "15'",
        cilj: "Aktivacija z žogo in kratke hitre akcije.",
        prostor: "5 mrež 12 × 12 m.",
        igralci: "4 skupine po 7 (5v2) in 1 skupina po 8 (6v2).",
        oprema: ["20 stožcev", "10 žog"],
        potek: ["2 serije × 4 min rondo.", "Reakcijski šprinti 5 m na znak trenerja: 4 ponovitve (iz sedečega, ležečega, bočnega položaja)."],
        pravila: ["2 dotika."],
        poudarki: ["Hitro, sproščeno, brez dolgih serij."],
        principi: ["N3"],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Svež prvi korak na tekmi.",
        diagram: diagramRondo,
      },
      {
        st: 2,
        naslov: "Igra 6v6 nizke intenzivnosti: sprožilci presinga v ekipah za tekmo",
        zacetek: "15'",
        konec: "32'",
        cilj: "Ponoviti, kdo pritiska na kateri sprožilec, v ekipah in na pozicijah, kot bodo igrali na tekmi.",
        prostor: "2 igrišči 40 × 30 m z malima goloma (MU ali ODBOJ).",
        igralci: "Modri in Beli ločeno: na vsakem igrišču začetna postava proti rezervam (6v6 + vratar, rotacija po 4 min).",
        oprema: ["4 mali goli", "Majice", "Žoge"],
        potek: [
          "4 min hoja/lahek tek skozi postavitev: sprožilec → kdo gre, kdo zapre, kam se pomakne linija.",
          "3 serije × 4 min igre na 60 % – trener kliče sprožilce, ekipa reagira skupaj.",
        ],
        pravila: ["Brez duelov do konca – cilj je položaj, ne boj."],
        poudarki: ["Sprožilci: podaja nazaj, podaja na bočnega, slab sprejem, nasprotnik obrnjen proti svojemu golu.", "»BLOK!« – kdaj se umaknemo."],
        principi: ["O1", "O2", "O5"],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Ekipi gresta na tekmo z enakimi sprožilci.",
      },
      {
        st: 3,
        naslov: "Standardne situacije – ponovitev in prosti udarci v obrambi",
        zacetek: "32'",
        konec: "50'",
        cilj: "Utrditi kote (obe različici iz T3) in dodati prosti udarec v obrambi (zid, pokrivanje).",
        prostor: "Kazenski prostor MU (ali ODBOJ s stožci).",
        igralci: "Ekipe po vrsti, kot bodo igrale na tekmi.",
        oprema: ["Žoge", "Stožci", "Lutke za zid (če so)"],
        potek: [
          "Kot v obrambi in napadu: ponovitev 1. in 2. različice (po 2 izvedbi).",
          "Prosti udarec v obrambi: postavitev zidu (vratar določi število), pokrivanje v kazenskem prostoru, zavarovanje roba.",
          "Največ ~5 udarcev z glavo na igralca.",
        ],
        pravila: ["Hoja skozi pozicije, nato 2–3 izvedbe."],
        poudarki: ["Vsak igralec ve, koga pokriva in kje stoji ob vsaki situaciji (O6, PO1)."],
        principi: ["O6", "N8", "PO1"],
        progresija: ["T7–T8: celoten sistem standardnih situacij."],
        regresija: [],
        povezavaSTekmo: "Standardne situacije odločajo izenačene tekme.",
      },
      {
        st: 4,
        naslov: "Plan minut in zaključek",
        zacetek: "50'",
        konec: "60'",
        cilj: "Igralci vedo, kdaj igrajo in koliko.",
        prostor: "Ob igrišču.",
        igralci: "Vsi.",
        oprema: ["Seznam ekip"],
        potek: [
          "Modri (16 igralcev v polju): povprečno 50 min; najbolje pripravljeni do 70 min, ostali 40–55 min. Leteče menjave v blokih po ~10–15 min.",
          "Beli (20 igralcev v polju): povprečno 40 min; vsak 30–55 min. Kdor je v T3 igral manj, začne.",
          "Vratarji: modra vratarja vsak en polčas, vratar Belih celo tekmo. Če Modri potrebujejo rezervo, vratar Belih preide k Modrim – takrat Beli potrebujejo nadomestnega vratarja (dogovori vnaprej).",
          "Minute vpiši na strani Tekme – Obremenitev opozori, če kdo preseže 70 min.",
        ],
        pravila: ["Omejitev 70 min velja brez izjem (tudi ob rezultatu)."],
        poudarki: ["Na tekmi merimo prioriteto 2 (prva tekma z visokim presingom) in prioriteto 1 (tretja meritev)."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Postopno povečevanje minut (T1 45 → T3 60 → T5 70).",
      },
    ],
    vratarji: [
      "0'–15': aktivacija, kratke reakcijske naloge, lovljenje.",
      "15'–32': vratarji v igri 6v6 – položaj za linijo ob presingu, kratka gradnja.",
      "32'–50': standardne situacije: zid, komunikacija pri kotih, izhod na predložek.",
      "50': plan minut – kdo brani na tekmi.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Svežina + sprožilci + minute." },
      { kriterij: "Reprezentativnost igre", cilj: "6v6 v ekipah, ki bodo igrale." },
      { kriterij: "Intenzivnost", cilj: "Nizka (RPE ekipe 3–4)." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 40 od 60 min." },
      { kriterij: "Število ponovitev", cilj: "Vsak igralec vsaj enkrat na svoji poziciji pri vsaki standardni situaciji." },
      { kriterij: "Kakovost odločanja", cilj: "Ekipa reagira skupaj na sprožilec." },
      { kriterij: "Individualna vključenost", cilj: "Vsak igralec pozna svoje minute." },
      { kriterij: "Prenos v tekmo", cilj: "Prva meritev prioritete 2 na tekmi; tretja meritev prioritete 1." },
    ],
  },
  // Predloge treningov brez datuma – termin določimo po tedenskem urniku.
  treningTretjiIgralec,
  treningPozicijskaIgra,
  treningVisokPritisk,
  treningHitrost,
  ...treningiProgram,
  treningCentralOverload,
  ...treningiCO,
];

// Razbremenilni teden T6 in treningi iz modela igre (T7–T8).
treningi.push(...treningiRazbremenitev, ...treningiModelIgre, ...treningiT9);
// Pro program pomladi (P1–P13) – vsak trening v celoti.
treningi.push(...treningiPomlad);

// MASTER PROMPT 8.2 za starejše treninge: učni izidi, deli, položaji, vloge, napake, A/B/C, prehodi.
for (const t of treningi) {
  const d = dopolnitve82[t.id];
  if (d) {
    t.ucniIzidi ??= d.ucniIzidi;
    for (const v of t.vaje) {
      const dv = d.vaje[v.st];
      if (!dv) continue;
      for (const [k, val] of Object.entries(dv) as [keyof Dopolnitev, never][]) {
        if (v[k] === undefined) v[k] = val;
      }
    }
  }
  for (const [st, min] of Object.entries(prehodi82[t.id] ?? {})) {
    const v = t.vaje.find((x) => x.st === Number(st));
    if (v && !v.intervali?.includes("prehod")) v.intervali = `${v.intervali ? v.intervali + " · " : ""}vključno z ${min} min prehoda (voda, menjava organizacije)`;
  }
}

// Program hitrosti priprav (lib/hitrost-priprave.ts): uskladitev vaj hitrosti v datiranih treningih.
for (const t of treningi) {
  for (const [st, sprememba] of Object.entries(uskladitevHitrosti[t.id] ?? {})) {
    const v = t.vaje.find((x) => x.st === Number(st));
    if (v) Object.assign(v, sprememba);
  }
}

// Razvojna poudarka (zadnja linija, vezna trojka) v pripravah – lib/poudarki-priprave.ts.
uporabiPoudarke(treningi);
// Sistem ogrevanja A/B/C v uvodni vaji treningov priprav – lib/ogrevanje.ts.
uporabiOgrevanje(treningi);

// Center kakovosti: manjkajoči diagrami ter progresije/regresije (lib/diagrami-kakovost.ts) – doda se le, kar manjka.
for (const t of treningi) {
  for (const [st, d] of Object.entries(DOPOLNITVE_KAKOVOST[t.id] ?? {})) {
    const v = t.vaje.find((x) => x.st === Number(st));
    if (!v) continue;
    if (d.diagram && !v.diagram) v.diagram = d.diagram;
    if (d.progresija && !v.progresija?.length) v.progresija = d.progresija;
    if (d.regresija && !v.regresija?.length) v.regresija = d.regresija;
    if (d.principi && !v.principi?.length) v.principi = d.principi;
  }
}

// Priprave za 31 igralcev na 65 × 30 m (T1: lib/teden-t1.ts, T2–T9: lib/priprave-31.ts) – zamenjajo starejše različice v celoti.
for (const nov of [...treningiT1, ...treningiT1B, ...treningiT2B, ...treningiPriprave31]) {
  // Po vsakem treningu priprav: ocena treh učnih izidov (1 = ne, 2 = delno, 3 = da).
  if (!nov.ocenjevanje && nov.ucniIzidi) nov.ocenjevanje = [`Naučeno: ${nov.ucniIzidi.kaj}`, `Odločitev: ${nov.ucniIzidi.odlocitev}`, `Prenos: ${nov.ucniIzidi.prenos}`];
  const i = treningi.findIndex((t) => t.id === nov.id);
  if (i >= 0) treningi[i] = nov;
  else treningi.push(nov);
}

// Učni cikel 6 treningov (modul 11): glavne vaje v 6 treningih pred 13. 3.
vstaviUcniCikel(treningi);
vstaviProtiGolu(treningi);
// Nove vaje modulov 17–19 v program priprav (lib/vstavki-nove.ts).
vstaviNoveVaje(treningi);
// Vaje metodične lestvice za napad in obrambo (lib/vstavki-lestvica.ts).
vstaviLestvico(treningi);

// Od 11. 1. 2027 ima vsaka podporna vaja (ogrevanje, moč, ohlajanje …) skico, izvedbo in napake.
for (const t of treningi) if (/^(rezerva-)?2027-/.test(t.id)) t.vaje.forEach(dopolniStandard);
// Center kakovosti: dopolni le prazna polja glavnih vaj (A/B/C, napake, progresija, odmerek, rotacije, principi).
dopolniKakovost(treningi);
// Revidiran koledar 2027: nov zapis datuma in enote, rezervni treningi brez termina (lib/revidirani-datumi.ts).
revidirajDatume(treningi);
// 1. del priprav (T1–T5): kondicijska vaja z žogo po načrtu 1. faze (lib/kondicija-faza1.ts).
vstaviKondicijoFaza1(treningi);
vstaviVajeKvadrat(treningi);
vstaviIgreSituacijske(treningi);
vstaviIgrePaket2(treningi);
vstaviVajePaket3(treningi); vstaviVajePaket4(treningi);
urediPriprave(treningi);
uskladiOgrevanja(treningi);

export function najdiTrening(id: string) {
  return treningi.find((t) => t.id === id);
}
