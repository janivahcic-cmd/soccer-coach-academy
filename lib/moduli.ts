// Razvojni moduli: samostojne teme za razvoj posameznih položajev (ne vezane na datum).
// Trije povezani moduli istega igralnega modela: 1 sprejem med linijami, 2 pozicijska igra in vertikalno, 3 gegenpressing in obramba.
// Prvi modul: Sprejem med linijami (trenerjev predlog po gradivu »Receiving between the lines«).
// Vaje so po MASTER PROMPT 8.2; čas je relativen (minute od začetka modula). Brez imen igralcev.
import type { Diagram, Vaja } from "./treningi.ts";
import type { KodaPodrocja } from "./razvoj.ts";
import { modulObramba } from "./modul-obramba.ts";
import { modulVertikalno } from "./modul-vertikalno.ts";
import { modulPremik } from "./modul-premik.ts";
import { modulLazna9 } from "./modul-lazna-9.ts";
import { modulZadnjaLinija } from "./modul-zadnja-linija.ts";
import { modulVeznaTrojka } from "./modul-vezna-trojka.ts";
import { modulZakljucek } from "./modul-zakljucek.ts";
import { modulVisokPritisk } from "./modul-visok-pritisk.ts";
import { modulGradnja } from "./modul-gradnja.ts";
import { modulUcniCikel } from "./modul-ucni-cikel.ts";
import { modulProtiGolu } from "./modul-proti-golu.ts";
import { modulObramba1v1 } from "./modul-obramba-1v1.ts";
import { modulStandardne } from "./modul-standardne.ts";
import { modulVratarji } from "./modul-vratarji.ts";
import { modulKrogi } from "./modul-krogi.ts";
import { modulRondi } from "./modul-rondi.ts";
import { modulSkeniranje } from "./modul-skeniranje.ts";
import { modulBlok } from "./modul-blok.ts";

export type Modul = {
  id: string;
  naslov: string;
  /** Oznaka v glavi modula, npr. »vezisti 6 / 8 / 10«. */
  za: string;
  /** Ena vrstica za pregled povezanih modulov. */
  kratko: string;
  izvirnik: string;
  cilj: string;
  bistvo: string;
  faze: { kdaj: string; kaj: string }[];
  /** Naslov razdelka s ključnimi principi. */
  principiNaslov: string;
  principi: { kljuc: string; naslov: string; tocke: string[] }[];
  pozicije: { poz: string; naloga: string }[];
  napake: { napaka: string; popravek: string; kriterij: string }[];
  opazovanje: { kriterij: string; vprasanje: string; koda: string }[];
  opazovanjeNavodilo: string;
  /** Vrstice opazovalnega lista (položaji). */
  opazovanjeVrstice: string[];
  /** Interaktivni kontrolni seznam izvedbe (odkljukaš med treningom). */
  kontrolniSeznam?: string[];
  podrocja: { naslov: string; izvirnik: string; kode: KodaPodrocja[]; opis: string }[];
  principiGM: string[];
  kazalniki: string[];
  opombe: string[];
  organizacija: string[];
  /** Treningi v sistemu, ki vsebino modula že uporabljajo. */
  povezaniTreningi?: { id: string; opis: string }[];
  /** Povezan učni cikel več treningov (problem, časovnica, preverba v naslednjem). */
  cikel?: { st: number; naslov: string; problem: string; vsebina: string[]; casovnica: [string, string, string][]; manjsa: string; prenos: string[]; cilj: string; preverba: string; vaje: number[]; datum?: string }[];
  /** Utežena ocena igralca (1–5 na kazalnik). */
  ocena?: { kazalnik: string; utez: number; ena: string; pet: string }[];
  /** Štetje na tekmi (raven ekipe): kazalnik, ciljna vrednost, trening cikla, ki ga razvija. */
  tekma?: { kazalnik: string; cilj: string; trening: number }[];
  vaje: Vaja[];
};

// --- Diagrami -------------------------------------------------------------------

const dIskanje: Diagram = {
  naslov: "Iskanje prostora med linijami – eden od 4 prostorov (20 × 15 m)",
  sirina: 20,
  visina: 15,
  cone: [{ x: 6, y: 0, s: 8, v: 15, oznaka: "med linijami", poudarjena: true }],
  stozci: [{ x: 0, y: 0 }, { x: 20, y: 0 }, { x: 0, y: 15 }, { x: 20, y: 15 }, { x: 6, y: 0 }, { x: 6, y: 15 }, { x: 14, y: 0 }, { x: 14, y: 15 }],
  zoge: [{ x: 1.6, y: 7.9 }],
  igralci: [
    { x: 1, y: 7.5, ekipa: "A", oznaka: "P" },
    { x: 6, y: 4, ekipa: "B" },
    { x: 6, y: 11, ekipa: "B" },
    { x: 14, y: 3.5, ekipa: "B" },
    { x: 14, y: 11.5, ekipa: "B" },
    { x: 10, y: 12.5, ekipa: "A", oznaka: "10" },
    { x: 19, y: 7.5, ekipa: "A", oznaka: "C" },
  ],
  puscice: [
    { od: { x: 10, y: 12 }, do: { x: 10, y: 8.2 }, vrsta: "tek" },
    { od: { x: 1.8, y: 7.6 }, do: { x: 9.3, y: 7.6 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 10.7, y: 7.5 }, do: { x: 18.3, y: 7.5 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 14, y: 3.9 }, do: { x: 14, y: 6.8 }, vrsta: "tek", oznaka: "zapre" },
    { od: { x: 18.4, y: 7.2 }, do: { x: 1.8, y: 7.2 }, vrsta: "podaja", oznaka: "3 nazaj" },
    { od: { x: 6, y: 4.4 }, do: { x: 6, y: 6.4 }, vrsta: "tek", oznaka: "zapre" },
    { od: { x: 10, y: 8.2 }, do: { x: 10, y: 3.4 }, vrsta: "tek", oznaka: "nova vrzel" },
    { od: { x: 1.8, y: 7.4 }, do: { x: 9.4, y: 3.6 }, vrsta: "podaja", oznaka: "4" },
    { od: { x: 10.6, y: 3.6 }, do: { x: 18.4, y: 7 }, vrsta: "podaja", oznaka: "5" },
  ],
  legenda: [
    "Branilci (rdeči) se premikajo samo bočno po svoji črti; 10 se odkrije v vrzel prve linije, ko P dvigne glavo – iz vidnega polja branilca",
    "Sprejem z odprto držo in podaja skozi drugo linijo do C; če je vrzel zaprta, odloži nazaj P (tudi pravilna odločitev)",
  ],
};

const dRondo: Diagram = {
  naslov: "Rondo 4v2 + 1 med linijami – ena od 3 mrež (20 × 20 m)",
  sirina: 20,
  visina: 20,
  stozci: [{ x: 0, y: 0 }, { x: 20, y: 0 }, { x: 0, y: 20 }, { x: 20, y: 20 }],
  zoge: [{ x: 0.8, y: 10.6 }],
  igralci: [
    { x: 0, y: 10, ekipa: "A" },
    { x: 20, y: 10, ekipa: "A" },
    { x: 10, y: 0, ekipa: "A" },
    { x: 10, y: 20, ekipa: "A" },
    { x: 7.5, y: 5.5, ekipa: "B" },
    { x: 12.5, y: 15, ekipa: "B" },
    { x: 10.5, y: 11, ekipa: "A", oznaka: "10" },
  ],
  puscice: [
    { od: { x: 0.8, y: 10.4 }, do: { x: 9.8, y: 10.9 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 11.2, y: 10.9 }, do: { x: 19.2, y: 10.2 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 19.2, y: 9.6 }, do: { x: 10.6, y: 0.8 }, vrsta: "podaja", oznaka: "3" },
    { od: { x: 7.5, y: 5.5 }, do: { x: 9, y: 3 }, vrsta: "tek", oznaka: "pritisk" },
    { od: { x: 10.5, y: 11 }, do: { x: 11, y: 7.5 }, vrsta: "tek", oznaka: "vrzel" },
    { od: { x: 10.6, y: 0.8 }, do: { x: 10.8, y: 6.9 }, vrsta: "podaja", oznaka: "4" },
    { od: { x: 11, y: 8.1 }, do: { x: 10, y: 19.2 }, vrsta: "podaja", oznaka: "5 na drugo stran" },
  ],
  legenda: [
    "Igralec v sredini (10) se postavi v vrzel med branilcema; točka: podaja do 10 in njegovo nadaljevanje na drugo stran",
    "Ko branilec pritisne od zadaj: odložitev soigralcu, ki igra na drugo stran, prav tako šteje (odločitev pred obratom)",
  ],
};

const dPozicijska: Diagram = {
  naslov: "6v4 + 2 nevtralna – ena od 2 mrež (25 × 25 m, sredinska cona 9 × 9 m)",
  sirina: 25,
  visina: 25,
  cone: [{ x: 8, y: 8, s: 9, v: 9, oznaka: "med linijami", poudarjena: true }],
  stozci: [{ x: 0, y: 0 }, { x: 25, y: 0 }, { x: 0, y: 25 }, { x: 25, y: 25 }, { x: 8, y: 8 }, { x: 17, y: 8 }, { x: 8, y: 17 }, { x: 17, y: 17 }],
  zoge: [{ x: 0.8, y: 13.2 }],
  igralci: [
    { x: 0, y: 12.5, ekipa: "A" },
    { x: 25, y: 12.5, ekipa: "A" },
    { x: 12.5, y: 0, ekipa: "A" },
    { x: 12.5, y: 25, ekipa: "A" },
    { x: 10.5, y: 14, ekipa: "A", oznaka: "8" },
    { x: 14.5, y: 10, ekipa: "A", oznaka: "10" },
    { x: 5, y: 5, ekipa: "N" },
    { x: 20, y: 20, ekipa: "N" },
    { x: 7, y: 11, ekipa: "B" },
    { x: 12, y: 6.5, ekipa: "B" },
    { x: 18, y: 13, ekipa: "B" },
    { x: 13, y: 18.5, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 0.8, y: 13 }, do: { x: 9.8, y: 14 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 11, y: 13.4 }, do: { x: 14, y: 10.6 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 15.2, y: 10.4 }, do: { x: 24.2, y: 12.4 }, vrsta: "podaja", oznaka: "3" },
    { od: { x: 24.2, y: 13 }, do: { x: 20.4, y: 19.4 }, vrsta: "podaja", oznaka: "4" },
    { od: { x: 10.5, y: 14 }, do: { x: 14, y: 15 }, vrsta: "tek", oznaka: "v vrzel" },
    { od: { x: 19.6, y: 19.6 }, do: { x: 14.6, y: 15.4 }, vrsta: "podaja", oznaka: "5" },
    { od: { x: 13.4, y: 15 }, do: { x: 1, y: 12.8 }, vrsta: "podaja", oznaka: "6 na rob" },
  ],
  legenda: [
    "4 modri na robu, 2 modra v sredinski coni (med linijami), 2 nevtralna (sivi) igrata z ekipo v posesti; 4 rdeči branijo",
    "Točka: sprejem v sredinski coni z odprto držo in podaja na nasprotni rob (direktno ali prek tretjega igralca)",
  ],
};

const dIgra: Diagram = {
  naslov: "7v7 + 3 jokerji s tremi conami – igrišče A (30 × 25 m)",
  sirina: 30,
  visina: 25,
  cone: [
    { x: 10, y: 0, s: 10, v: 25, oznaka: "med linijami", poudarjena: true },
    { x: 0, y: 0, s: 3, v: 25 },
    { x: 27, y: 0, s: 3, v: 25 },
  ],
  stozci: [{ x: 0, y: 0 }, { x: 30, y: 0 }, { x: 0, y: 25 }, { x: 30, y: 25 }, { x: 10, y: 0 }, { x: 10, y: 25 }, { x: 20, y: 0 }, { x: 20, y: 25 }],
  zoge: [{ x: 4.6, y: 18.6 }],
  igralci: [
    { x: 1.5, y: 12.5, ekipa: "N", oznaka: "J" },
    { x: 28.5, y: 12.5, ekipa: "N", oznaka: "J" },
    { x: 15, y: 0.5, ekipa: "N", oznaka: "J" },
    { x: 4, y: 7, ekipa: "A" },
    { x: 4, y: 18, ekipa: "A" },
    { x: 8, y: 12.5, ekipa: "A", oznaka: "6" },
    { x: 14, y: 7.5, ekipa: "A", oznaka: "8" },
    { x: 15, y: 17.5, ekipa: "A", oznaka: "8" },
    { x: 23, y: 3, ekipa: "A" },
    { x: 23, y: 22, ekipa: "A" },
    { x: 9, y: 8, ekipa: "B" },
    { x: 9, y: 17, ekipa: "B" },
    { x: 12, y: 12.5, ekipa: "B" },
    { x: 20, y: 6, ekipa: "B" },
    { x: 20, y: 12.5, ekipa: "B" },
    { x: 20, y: 19, ekipa: "B" },
    { x: 25, y: 12.5, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 4.6, y: 18.4 }, do: { x: 14.4, y: 17.6 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 15.6, y: 17.2 }, do: { x: 27.8, y: 13 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 23, y: 21.4 }, do: { x: 26, y: 17 }, vrsta: "tek" },
    { od: { x: 28, y: 13.4 }, do: { x: 26.2, y: 16.4 }, vrsta: "podaja", oznaka: "3" },
    { od: { x: 9, y: 8.4 }, do: { x: 12, y: 7.6 }, vrsta: "tek", oznaka: "pritisk" },
    { od: { x: 25.6, y: 16.6 }, do: { x: 14.6, y: 8 }, vrsta: "podaja", oznaka: "4" },
    { od: { x: 14.6, y: 7.2 }, do: { x: 22.6, y: 3.4 }, vrsta: "podaja", oznaka: "5" },
    { od: { x: 23.6, y: 3.4 }, do: { x: 28, y: 12 }, vrsta: "podaja", oznaka: "6" },
  ],
  legenda: [
    "Modri napadajo desno: točka, ko žoga prek igralca, ki je sprejel v coni »med linijami«, pride do jokerja v končni coni",
    "Rdeči napadajo levo po istem pravilu; jokerja v končnih conah in stranski joker igrajo z ekipo v posesti",
    "Na igrišču B vzporedno 6v6 + 2 (jokerja v končnih conah)",
  ],
};

// --- Vaje (čas relativno od začetka modula, 75 min) --------------------------------

const vaje: Vaja[] = [
  {
    st: 1,
    naslov: "Iskanje prostora med linijami",
    del: "uvodni",
    zacetniPolozaji: "Po diagramu: podajalec (P) na začetni črti, 2 branilca na prvi črti (6 m), 2 na drugi (14 m), igralec 10 med črtama, ciljni igralec (C) na koncu.",
    vloge: "P – poda, ko je linija odprta; 10 – odkrivanje in sprejem; branilci – samo bočno po črti (pasivno → polaktivno); C – sprejem in nova žoga.",
    napake: [
      { napaka: "10 se odkrije prezgodaj in branilec ga zapre.", popravek: "»Počakaj, da P dvigne glavo – šele nato korak v vrzel.«" },
      { napaka: "Sprejem z zaprto držo (s hrbtom proti C).", popravek: "»Odpri boke proti drugi liniji – sprejem s stopalom, ki je dlje od podajalca.«" },
    ],
    zacetek: "0′",
    konec: "10′",
    cilj: "Pravočasno najti prostor za sprejem med dvema linijama in sprejeti z odprto držo.",
    kognitivniCilj: "Kdaj se odpre podajna linija? Igralec se premakne šele, ko jo vidi tudi podajalec.",
    prostor: "4 prostori 20 × 15 m (v vrsti vzdolž igrišča); cona med linijami 8 m.",
    igralci: "4 skupine po 7 (P, 10, 4 branilci, C); vratarji s trenerjem vratarjev.",
    oprema: ["32 stožcev", "12 žog"],
    intervali: "3 min mobilnost in podaje; 7 min vzorec (ponovitev ≈ 15 s). Nizka do zmerna intenzivnost.",
    rotacije: "Po vsaki ponovitvi vsi eno vlogo naprej (P → 10 → C → branilec → P).",
    potek: [
      "3 min: mobilnost in podaje v parih v svojem prostoru.",
      "4 min: branilci pasivni – 10 išče vrzel, sprejme in poda C.",
      "3 min: branilci polaktivni (bočni premik za žogo) – 10 izbere: skozi do C ali odložitev nazaj P.",
    ],
    pravila: ["Branilci se premikajo samo bočno po svoji črti.", "10 ima največ 2 dotika."],
    poudarki: ["Pogled čez ramo pred sprejemom (vsaj 1×).", "Kot do podajalca: med branilcema, ne za njima.", "Prvi dotik v smer nadaljevanja igre."],
    principi: ["N3", "N4"],
    progresija: ["10 en dotik do C.", "Dodan drugi igralec med linijami (8) – odložitev na tretjega."],
    regresija: ["Branilci ves čas pasivni.", "Cona med linijami 10 m."],
    abc: {
      A: "Branilci polaktivni od začetka; 10 največ 1 dotik, kadar je obrnjen.",
      B: "Kot načrtovano.",
      C: "Branilci pasivni; trener pred podajo pove »zdaj« – igralec se uči časa odkrivanja.",
    },
    merila: ["Odkrivanje v pravem trenutku (ne prezgodaj) pri ≥ 7 od 10 ponovitev.", "Sprejem z odprto držo pri ≥ 8 od 10."],
    povezavaSTekmo: "8 ali 10 se odkrije v vrzel nasprotnikove vezne linije, ko ima centralni branilec čas za podajo (N4).",
    diagram: dIskanje,
  },
  {
    st: 2,
    naslov: "Rondo 4v2 z igralcem med linijami",
    del: "glavni",
    zacetniPolozaji: "Po diagramu: 4 igralci na sredinah stranic, 2 branilca v sredini, igralec 10 med njima; čakajoči branilski par ob mreži.",
    vloge: "Igralci na robu – posest in iskanje 10; 10 – sprejem med branilcema in nadaljevanje; branilca – zapirata 10 in podajno linijo.",
    napake: [
      { napaka: "10 stoji v senci branilca.", popravek: "»Korak iz sence – da te podajalec vidi mimo branilca.«" },
      { napaka: "10 se obrne v pritisk.", popravek: "»Ko je branilec za tabo – odloži. Obrat ni obvezen.«" },
    ],
    zacetek: "10′",
    konec: "22′",
    cilj: "Najti igralca med linijami in mu omogočiti nadaljevanje igre naprej.",
    kognitivniCilj: "10 pred sprejemom ve, kje je branilec: obrat (prost) ali odložitev (pritisk od zadaj).",
    prostor: "3 mreže 20 × 20 m v vrsti vzdolž igrišča.",
    igralci: "9 / 9 / 10: 4v2 + 1 in čakajoči branilski par (mreža z 10: 5v2 + 1 + 2 čakajoča).",
    oprema: ["12 stožcev", "12 žog", "Majice za branilce"],
    intervali: "1 min razlaga; 5 serij × 1,5 min, 45 s odmora; 2 min voda in prehod.",
    rotacije: "Branilski par se zamenja po vsaki seriji; 10 se zamenja vsako serijo (vsak igralec vsaj 1× v sredini).",
    potek: ["Serije po 1,5 min, trener šteje točke.", "Serija 4–5: točka samo, če 10 sprejme z enim dotikom v smer nadaljevanja."],
    pravila: [
      "Podaja do 10 in njegovo nadaljevanje na drugo stran = 1 točka.",
      "Odložitev 10 soigralcu, ki takoj igra na drugo stran = 1 točka.",
      "Igralci na robu 2 dotika.",
    ],
    poudarki: ["Podpora pod kotom, ne v isti liniji.", "Kakovostna odločitev je pomembnejša od obveznega obrata."],
    principi: ["N3", "N4", "N2"],
    progresija: ["10 en dotik.", "Branilca lahko eden pokriva 10 od zadaj."],
    regresija: ["Mreža 22 × 22 m.", "Igralci na robu brez omejitve dotikov."],
    abc: {
      A: "Mreža 18 × 18 m; 10 največ 2 dotika.",
      B: "Kot načrtovano.",
      C: "5v2 + 1 na 22 × 22 m; trener po seriji pokaže, kje je bila vrzel.",
    },
    merila: ["Točke na serijo: A ≥ 3, B ≥ 2, C ≥ 1.", "10 pravilno izbere obrat ali odložitev pri ≥ 4 od 5 sprejemov."],
    povezavaSTekmo: "Igra skozi nasprotnikovo prvo linijo do igralca med linijami (N2, N4).",
    diagram: dRondo,
  },
  {
    st: 3,
    naslov: "6v4 + 2 nevtralna – sprejem pod pritiskom",
    del: "glavni",
    zacetniPolozaji: "Po diagramu: 4 modri na robu, 2 modra v sredinski coni, 2 nevtralna v prostoru, 4 rdeči; 2 rdeča počivata ob mreži.",
    vloge: "Modri – posest, iskanje igralca v sredinski coni; nevtralna – z ekipo v posesti (2 dotika); rdeči – zapirata sredino in pritisk na sprejemalca.",
    napake: [
      { napaka: "Pred sprejemom ne preveri okolice.", popravek: "Ustavi igro (do 20 s): »Kje je bil branilec? Kaj si videl, preden je prišla žoga?«" },
      { napaka: "Prvi dotik nazaj ali v branilca.", popravek: "»Prvi dotik stran od pritiska in proti prostemu robu.«" },
    ],
    zacetek: "22′",
    konec: "37′",
    cilj: "Skeniranje, telesna orientacija in sprejem v sredinski coni pod pritiskom.",
    kognitivniCilj: "Kje je pritisk in od kod prihaja? Sprejem stran od pritiska, v smer nadaljevanja.",
    prostor: "2 mreži 25 × 25 m, sredinska cona 9 × 9 m.",
    igralci: "2 × 14: 6 modrih + 2 nevtralna + 4 rdeči + 2 rdeča v počitku.",
    oprema: ["20 stožcev", "12 žog", "Majice v 3 barvah"],
    intervali: "1 min razlaga; 4 serije × 2,5 min, 1 min odmora (voda, menjava); 1 min prehod.",
    rotacije: "Po vsaki seriji 2 rdeča iz počitka zamenjata 2 rdeča; po 2 serijah modri ↔ rdeči.",
    potek: ["Serije po 2,5 min; trener ustavi največ 1× na serijo.", "Zadnja serija: tekmovanje med mrežama."],
    pravila: [
      "Točka: sprejem v sredinski coni z odprto držo in podaja na nasprotni rob.",
      "Rdeči osvojijo žogo in jo zadržijo 5 s = točka zanje.",
      "Modri v sredinski coni 2 dotika.",
    ],
    poudarki: ["Pogled čez ramo tik pred podajo soigralca.", "Odprta drža: boki proti nasprotnemu robu.", "Sprejem stran od pritiska."],
    principi: ["N3", "N4", "N6"],
    progresija: ["Modri v coni 1 dotik, če je obrnjen.", "Brez nevtralnih (6v4)."],
    regresija: ["Cona 11 × 11 m.", "3 rdeči."],
    abc: {
      A: "Brez enega nevtralnega (6v4 + 1); cona 8 × 8 m.",
      B: "Kot načrtovano.",
      C: "Cona 11 × 11 m; rdeči v sredinski coni ne smejo pritiskati od zadaj (samo od strani).",
    },
    merila: ["Točke na serijo: ≥ 2.", "Pogled pred sprejemom v coni pri ≥ 70 % sprejemov (opazovalni list)."],
    povezavaSTekmo: "Sprejem 8/10 v polprostoru pod pritiskom vezista – kdaj obrat, kdaj odložitev (N3, N4).",
    diagram: dPozicijska,
  },
  {
    st: 4,
    naslov: "7v7 + 3 jokerji – najdi igralca med linijami in napreduj",
    del: "glavni",
    zacetniPolozaji: "Po diagramu: igrišče s tremi conami; vsaka ekipa v obliki 1-4-3-3 brez krila (2 CB, 6, 2 × 8, 2 krila); jokerji v končnih conah in ob strani.",
    vloge: "Ekipa v posesti – gradnja od jokerja in iskanje igralca v coni med linijami; ekipa brez žoge – zapira sredino; jokerji – z ekipo v posesti.",
    napake: [
      { napaka: "Vsi vezisti v isti liniji.", popravek: "»6 pred prvo linijo, 8-ka na različni višini – vsak svoj kot.«" },
      { napaka: "Po sprejemu ne prepozna, ali nadaljevati, obrniti ali odložiti.", popravek: "Vprašaj: »Kaj si videl pred sprejemom?« – odločitev mora biti pripravljena." },
    ],
    zacetek: "37′",
    konec: "55′",
    cilj: "Ekipa najde igralca med linijami in z njim napreduje do končne cone.",
    kognitivniCilj: "Ko je sredina zaprta – igraj okoli in čakaj, da se odpre; ne podajaj naprej samo zaradi pravila.",
    prostor: "2 igrišči 30 × 25 m: obrambna, srednja (10 m, »med linijami«) in končna cona 3 m.",
    igralci: "Igrišče A: 7v7 + 3 jokerji (2 vratarja v končnih conah + 1 stranski); igrišče B: 6v6 + 2 jokerja (vratar + igralec v končnih conah).",
    oprema: ["24 stožcev", "16 žog", "Majice v 3 barvah"],
    intervali: "1 min razlaga; 4 serije × 3,5 min, 3 × 1 min odmora; 0,5 min prehod.",
    rotacije: "Stranski joker in joker na igrišču B se menjata vsako serijo; po 2 serijah menjava nasprotnikov med igriščema.",
    potek: ["Akcija se začne pri jokerju v končni coni.", "Trener ustavi največ 1× na serijo (do 20 s).", "Serija 3–4: točka velja dvojno, če igralec med linijami sprejme z enim dotikom v smer napada."],
    pravila: [
      "Točka: žoga do jokerja v končni coni, potem ko je šla prek igralca, ki je sprejel v coni »med linijami«.",
      "Prodor v končno cono brez igralca med linijami = 0 točk.",
      "Jokerji 2 dotika.",
    ],
    poudarki: ["Različni koti vezistov (6, 8, 8).", "Odkrivanje iz vidnega polja branilca.", "Po sprejemu: obrat, vodenje, odložitev ali podaja v globino – po situaciji."],
    principi: ["N4", "N2", "N3", "N6"],
    progresija: ["Brez stranskega jokerja.", "Igralec med linijami ima 2 dotika."],
    regresija: ["Srednja cona 12 m.", "4 jokerji (dva stranska)."],
    abc: {
      A: "Igrišče A 7v7 + 3; igralec med linijami 2 dotika od 2. serije.",
      B: "Igrišče B 6v6 + 2 ali mešano na A.",
      C: "Igrišče B; srednja cona 12 m; trener pred akcijo pokaže, kje se bo odprla vrzel.",
    },
    merila: ["Točke prek igralca med linijami: ≥ 2 na serijo na ekipo.", "Izgube po sprejemu med linijami ≤ 1 na serijo."],
    povezavaSTekmo: "Napredovanje skozi sredino v 1-4-3-3: 8-ka med linijami v polprostoru, krila vežejo bočne branilce (N4, N5).",
    diagram: dIgra,
  },
  {
    st: 5,
    naslov: "Igra 8v8 – prenos v tekmovalno situacijo",
    del: "glavni",
    zacetniPolozaji: "Dve igrišči 32 × 30 m: 8v8 (7 + vratar) na velika vrata in 7v7 + 1 (tretji vratar joker) na mini vrata.",
    vloge: "Ekipe – igra v 1-4-3-3 (skrajšano); trener opazuje 6 kriterijev in ne prekinja.",
    napake: [{ napaka: "Igra mimo sredine po krilu, čeprav je igralec med linijami prost.", popravek: "Med odmorom: »Kdo je bil prost med linijami? Kdo ga je videl?«" }],
    zacetek: "55′",
    konec: "70′",
    cilj: "Prenos naučenih principov v tekmovalno igro.",
    kognitivniCilj: "Igralci sami prepoznajo trenutek, ko se odpre prostor med linijami.",
    prostor: "2 igrišči 32 × 30 m (prilagodi dejanskim dimenzijam).",
    igralci: "8v8 (14 + 2 vratarja), 7v7 + 1 (14 + tretji vratar kot joker).",
    oprema: ["2 velika vrata", "4 mini vrata", "Majice v 4 barvah"],
    intervali: "2 × 7 min, 1 min odmora (voda, 1 vprašanje).",
    rotacije: "V polčasu ekipe zamenjata igrišči.",
    potek: ["Igra brez prekinitev; trener izpolnjuje opazovalni list za 6, 8 in 10."],
    pravila: ["Gol = 1.", "Gol, v akciji katerega je igralec sprejel med linijami obrnjen naprej = 2."],
    poudarki: ["Opazuj, ne prekinjaj.", "Kakovost odločitve pred številom obratov."],
    principi: ["N4", "N3", "N2"],
    progresija: ["Dvojni gol samo po sprejemu z 1 dotikom."],
    regresija: ["7v7 na obeh igriščih."],
    abc: {
      A: "Igralci A v 8v8.",
      B: "Mešano.",
      C: "Igralci C v 7v7 + 1 (joker pomaga).",
    },
    merila: ["Sprejemi med linijami obrnjen naprej: ≥ 3 na polčas na ekipo."],
    povezavaSTekmo: "Isti kazalnik kot na tekmi: sprejemi med linijami in napredovanje po njih.",
  },
  {
    st: 6,
    naslov: "Ohlajanje in refleksija",
    del: "zakljucni",
    zacetniPolozaji: "Skupine po ravneh ob igrišču.",
    vloge: "Igralci – vsak pove en primer; trener vprašuje.",
    napake: [{ napaka: "Splošni odgovori.", popravek: "»Povej konkretno: kje si stal, kaj si videl, kaj si naredil po sprejemu.«" }],
    zacetek: "70′",
    konec: "75′",
    cilj: "Umiritev in ubeseditev odločitve po sprejemu.",
    kognitivniCilj: "Igralec opiše sprejem, pri katerem je izbral odložitev namesto obrata, in zakaj.",
    prostor: "Ob igrišču.",
    igralci: "Vsi, po ravneh.",
    oprema: ["—"],
    intervali: "2 min lahek tek in hoja, 3 min pogovor.",
    rotacije: "Brez rotacij.",
    potek: ["2 min lahek tek in hoja, 3 min pogovor po ravneh."],
    pravila: ["Takoj dodatni sloji."],
    poudarki: ["Ne vedno obrat – vedno odločitev."],
    principi: [],
    progresija: [],
    regresija: [],
    abc: {
      A: "»Kdaj si se odločil za podajo v globino in kaj si videl prej?«",
      B: "»Kdaj si odložil žogo namesto obrata – zakaj?«",
      C: "»Kam si pogledal, preden si dobil žogo?«",
    },
    merila: ["Vsak igralec navede en konkreten primer."],
    povezavaSTekmo: "Igralci sami ubesedijo, kaj naredijo pred, med in po sprejemu.",
  },
];

export const moduli: Modul[] = [
  {
    id: "med-linijami",
    naslov: "Sprejem med linijami",
    za: "vezisti 6 / 8 / 10",
    kratko: "Sprejem, skeniranje, odprta telesna drža in odločanje.",
    izvirnik: "Sprejem med linijami (trenerjeva priredba)",
    cilj: "Razviti veziste, ki znajo prostor prepoznati, se pravočasno odkriti, kakovostno sprejeti žogo in z naslednjo odločitvijo napredovati v igri.",
    bistvo:
      "Ni dovolj, da se igralec postavi med nasprotnikovo obrambno in vezno linijo. Odloča, kaj naredi pred sprejemom, med njim in po njem. Ne želimo samo igralcev, ki znajo podajati – želimo igralce, ki že pred sprejemom vedo, kaj se dogaja okoli njih.",
    faze: [
      { kdaj: "Pred sprejemom", kaj: "Pregled okolice, prepoznavanje vrzeli, pravočasno odkrivanje iz vidnega polja branilca." },
      { kdaj: "Med sprejemom", kaj: "Odprta drža, prvi dotik v smer nadaljevanja, stran od pritiska." },
      { kdaj: "Po sprejemu", kaj: "Odločitev: obrat, odložitev, vodenje ali podaja v globino." },
    ],
    principiNaslov: "Štirje ključni principi",
    principi: [
      { kljuc: "RECOGNITION", naslov: "Prepoznavanje", tocke: ["Kdaj se odpre prostor?", "Kdaj se sprosti podajna linija?", "Kdaj se premakniti v prostor?"] },
      { kljuc: "MOVEMENT", naslov: "Gibanje", tocke: ["Pravilen čas odkrivanja.", "Ustvarjanje podajnega kota.", "Odkrivanje iz nasprotnikovega vidnega polja."] },
      { kljuc: "RECEIVING", naslov: "Sprejem", tocke: ["Odprta telesna drža.", "Kontrola prvega dotika.", "Sprejem v smeri nadaljevanja igre."] },
      { kljuc: "DECISION-MAKING", naslov: "Odločanje", tocke: ["Kdaj se obrniti?", "Kdaj odložiti žogo?", "Kdaj voditi žogo?", "Kdaj odigrati podajo v globino?"] },
    ],
    pozicije: [
      { poz: "6", naloga: "Sprejem pred nasprotnikovo prvo linijo in povezovanje igre; spust med branilca, menjava strani." },
      { poz: "8 (oba)", naloga: "Iskanje prostora med linijami v polprostorih in napredovanje; vezista nikoli v isti liniji." },
      { poz: "10", naloga: "Sprejem med vezno in obrambno linijo. V 1-4-3-3 to vlogo prevzame višji 8; stalni 10 je v sekundarnem sistemu 1-4-3-1-2." },
      { poz: "7 in 11", naloga: "Širina in diagonalno odkrivanje – raztegneta obrambo in odpreta vrzeli za 8." },
      { poz: "9", naloga: "Veže centralna branilca in ustvarja prostor med linijami (tek v globino ali spust)." },
    ],
    napake: [
      { napaka: "Igralec se premakne prezgodaj in nasprotnik ga pokrije.", popravek: "Odkrij se, ko ima podajalec čas in pogled za podajo.", kriterij: "Timing" },
      { napaka: "Pred sprejemom ne preveri okolice.", popravek: "Vsaj en pogled čez ramo tik pred podajo soigralca.", kriterij: "Scanning" },
      { napaka: "Žogo sprejme z zaprto telesno držo.", popravek: "Boki proti nadaljevanju, sprejem z nogo, ki je dlje od podajalca.", kriterij: "Body shape" },
      { napaka: "Prvi dotik mu odvzame možnost igre naprej.", popravek: "Prvi dotik stran od pritiska, v prostor pred sabo.", kriterij: "First touch" },
      { napaka: "Po sprejemu ne prepozna, ali mora nadaljevati, obrniti ali odložiti.", popravek: "Odločitev pripravi pred sprejemom; blizu pritisk → odloži.", kriterij: "Decision" },
    ],
    opazovanje: [
      { kriterij: "Scanning", vprasanje: "Ali preveri prostor pred sprejemom?", koda: "N3" },
      { kriterij: "Timing", vprasanje: "Ali se pravočasno odkrije?", koda: "N4" },
      { kriterij: "Body shape", vprasanje: "Ali sprejme z odprto držo?", koda: "N3" },
      { kriterij: "First touch", vprasanje: "Ali prvi dotik omogoči napredovanje?", koda: "N3" },
      { kriterij: "Decision", vprasanje: "Ali pravilno izbere nadaljevanje?", koda: "N2" },
      { kriterij: "Support", vprasanje: "Ali soigralci ustvarijo naslednjo možnost?", koda: "N6" },
    ],
    opazovanjeNavodilo: "Med vajama 4 in 5 opazuj 4 veziste; za vsak sprejem med linijami zapiši ✓ ali ✗.",
    opazovanjeVrstice: ["6", "8", "8", "10 / višji 8"],
    podrocja: [
      { naslov: "Kakovost posesti", izvirnik: "Possession Quality", kode: ["TECH", "TAC"], opis: "Kakovost sprejema in ohranjanje posesti." },
      { naslov: "Hitrost igre", izvirnik: "Playing Speed", kode: ["COG"], opis: "Hitrejše odločanje in igra z 1–3 dotiki, kadar situacija to omogoča." },
      { naslov: "Taktična zrelost", izvirnik: "Tactical Maturity", kode: ["TAC", "COG"], opis: "Prepoznavanje prostora, nasprotnika in naslednje igralne rešitve." },
    ],
    principiGM: ["N3", "N4", "N2", "N6"],
    kazalniki: [
      "Sprejemi med linijami (6, 8, 10) na polčas, obrnjen naprej ali z odložitvijo tretjemu (posnetek).",
      "Delež sprejemov med linijami, ki jim sledi napredovanje (obrat, podaja naprej, vodenje v prostor).",
      "Izgube žoge v 3 s po sprejemu med linijami.",
    ],
    opombe: [
      "Igralca ne učimo, da se mora vedno obrniti naprej. Če je nasprotnik blizu ali je prostor zaprt, je pravilna rešitev lahko odložitev žoge. Kakovostna odločitev je pomembnejša od obveznega obrata.",
    ],
    organizacija: [
      "Modul traja 75 min in je pripravljen za 31 igralcev (28 + 3 vratarji) na 65 × 30 m; vratarji so v vajah 1–3 s trenerjem vratarjev, v vajah 4–5 jokerji oz. v vratih.",
      "Igra je skrajšana z 20 na 15 min, da ostane 5 min za ohlajanje in refleksijo (75 min skupaj).",
      "Uporaben kot MD-3 ali MD-4 (zmerna do visoka intenzivnost); pred tekmo (MD-1) samo vaji 1 in 2.",
    ],
    povezaniTreningi: [{ id: "2026-12-09", opis: "Integrirani trening – vaja 3 Sprejem med linijami" }],
    vaje,
  },
  modulVertikalno,
  modulObramba,
  modulPremik,
  modulLazna9,
  modulZadnjaLinija,
  modulVeznaTrojka,
  modulZakljucek,
  modulVisokPritisk,
  modulGradnja,
  modulUcniCikel,
  modulProtiGolu,
  modulObramba1v1,
  modulStandardne,
  modulVratarji,
  modulKrogi,
  modulRondi,
  modulSkeniranje,
  modulBlok,
];

export function najdiModul(id: string) {
  return moduli.find((m) => m.id === id);
}
