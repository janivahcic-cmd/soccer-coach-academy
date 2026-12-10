// Prehodi med dvema prostoroma: igra 6 proti 6 na 8 malih vrat.
// Opisano s svojimi besedami in preneseno na naš model igre (PN1–PN3, PO1–PO3, N3) in teden U-15.
import type { Diagram, Vaja } from "./treningi.ts";

const dDvaProstora: Diagram = {
  naslov: "Dva prostora 22 × 22 m, vmes 6 m · 4 mala vrata v kotih vsakega prostora",
  sirina: 50,
  visina: 22,
  cone: [
    { x: 0, y: 0, s: 22, v: 22, oznaka: "prostor A" },
    { x: 28, y: 0, s: 22, v: 22, oznaka: "prostor B" },
  ],
  goli: [
    { x: 0, y: 3, navpicen: true, velikost: 2 },
    { x: 0, y: 19, navpicen: true, velikost: 2 },
    { x: 22, y: 3, navpicen: true, velikost: 2 },
    { x: 22, y: 19, navpicen: true, velikost: 2 },
    { x: 28, y: 3, navpicen: true, velikost: 2 },
    { x: 28, y: 19, navpicen: true, velikost: 2 },
    { x: 50, y: 3, navpicen: true, velikost: 2 },
    { x: 50, y: 19, navpicen: true, velikost: 2 },
  ],
  zoge: [{ x: 11.6, y: 11.6 }],
  igralci: [
    { x: 11, y: 11, ekipa: "A" },
    { x: 5, y: 6, ekipa: "A" },
    { x: 17, y: 6, ekipa: "A" },
    { x: 6, y: 17, ekipa: "A" },
    { x: 17, y: 16, ekipa: "A" },
    { x: 9, y: 8, ekipa: "B" },
    { x: 14, y: 13, ekipa: "B" },
    { x: 13, y: 7, ekipa: "B" },
    { x: 33, y: 11, ekipa: "A" },
    { x: 38, y: 8, ekipa: "B" },
    { x: 41, y: 15, ekipa: "B" },
    { x: 37, y: 18, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 12, y: 11.4 }, do: { x: 32.4, y: 11 }, vrsta: "podaja", oznaka: "prenos v B" },
    { od: { x: 17, y: 16 }, do: { x: 31, y: 16 }, vrsta: "tek", oznaka: "prestop" },
    { od: { x: 14, y: 13 }, do: { x: 30, y: 14 }, vrsta: "tek" },
  ],
  legenda: [
    "V prostoru A modri (5) v premoči proti rdečim (3) – rdeči pritiskajo; v prostoru B čakajo 1 modri in 3 rdeči",
    "Po pravilu ali po osvojitvi se igra prenese v drugi prostor: igralci prestopijo in nastane novo razmerje",
    "Vsak prostor ima 4 mala vrata v kotih; trener ob vsakem prostoru takoj vrže novo žogo",
  ],
};

export const VAJA_DVA_PROSTORA: Vaja = {
  st: 1,
  naslov: "Prehodi med dvema prostoroma: 6 proti 6 na 8 malih vrat",
  del: "glavni",
  zacetek: "0′",
  konec: "22′",
  cilj: "Hitri prehodi (napad → obramba in obramba → napad) ob menjavi prostora; ustvariti premoč v novem prostoru ali jo preprečiti.",
  kognitivniCilj: "Igralec spremlja oba prostora hkrati in predvidi, kdaj in kam bo šla igra – pripravi se, preden žoga pride.",
  zacetniPolozaji: "Dva prostora 20 × 20 do 25 × 25 m, razmak 5–8 m; v vsakem 4 mala vrata v kotih. Igralci razporejeni po obeh prostorih (npr. 5 + 3 v A, 1 + 3 v B).",
  vloge: "Ekipa v posesti išče premoč in pravi trenutek za prenos; ekipa brez žoge pritiska, zapira podajne poti in brani najbolj ogrožena vrata v novem prostoru.",
  prostor: "2 × 22 × 22 m (ali 20–25 m), razmak 6 m.",
  igralci: "12 (6 proti 6); pri 28 igralcih 2 postaji + 4 v menjavi ali dve skupini po 14 (7 proti 7).",
  oprema: ["8 malih vrat", "Stožci", "Majice v 2 barvah", "Rezervne žoge pri obeh trenerjih"],
  intervali: "4 × 4 min, odmor 90–120 s.",
  rotacije: "Po vsaki seriji menjava začetnih razmerij (kdo začne v premoči).",
  potek: [
    "V enem prostoru ekipa v premoči napada mala vrata, nasprotnik organizirano pritiska.",
    "Ob pravilu (znak trenerja, število podaj) ali po osvojitvi se igra prenese v drugi prostor – prestopijo samo igralci, ki so potrebni.",
    "V novem prostoru nastane drugo razmerje; trener takoj vrže novo žogo, ko gre žoga iz igre.",
  ],
  pravila: [
    "Gol na katerakoli mala vrata v prostoru, kjer je žoga.",
    "Prenos v drugi prostor s podajo ali vodenjem; kdo prestopi, odloči igralec (od stopnje 6 naprej).",
    "Gol v 6 s po menjavi prostora = 2 (stopnja 5).",
  ],
  poudarki: [
    "Posest: pogled na oba prostora, koti podaj, po podaji v gibanje, ne zadržuj žoge brez potrebe.",
    "Obramba: najbližji pritisne žogo, ostali zaprejo podajne poti, usmeri nasprotnika k manj nevarnim vratom.",
    "Prehod v napad: dvigni glavo takoj – hiter napad ali umiritev, če ga ni.",
    "Prehod v obrambo: takoj reagiraj, prepreči prenos v drugi prostor, hitro nova organizacija.",
  ],
  principi: ["PN1", "PN2", "PO1", "PO2", "N3"],
  progresija: [
    "Stopnje 1–7 (spodaj): od menjave na znak do proste igre.",
    "Manjši prostor ali manj dotikov.",
    "Večji razmak med prostoroma (več pospeševanj).",
  ],
  regresija: ["Prostor 25 × 25 m.", "Prosti dotiki in menjava samo na znak trenerja (stopnja 1)."],
  napake: [
    { napaka: "Igralci v drugem prostoru stojijo in čakajo.", popravek: "»Pripravi se – kje bo premoč, ko pride žoga?«" },
    { napaka: "Vsi tečejo proti žogi ob menjavi prostora.", popravek: "Vprašanje: »Kaj se zgodi, če gredo vsi k žogi?« – prestopi samo, kdor je potreben." },
    { napaka: "Nekontrolirano zapuščanje obrambnega položaja, brez komunikacije.", popravek: "»Glas! Kdo gre, kdo ostane?«" },
    { napaka: "Silimo v hiter napad brez rešitve; tehnika pade z utrujenostjo.", popravek: "»Ni hitrega napada? Umiri in obdrži žogo.« Daljši odmor med serijami." },
  ],
  abc: {
    A: "2 dotika; prestop izberejo igralci sami.",
    B: "3 dotiki; prenos po 4 podajah.",
    C: "Prosti dotiki; prenos na znak trenerja.",
  },
  merila: [
    "Ponovna osvojitev v 5 s po izgubi ≥ 50 %.",
    "Gol ali strel v 6 s po menjavi prostora vsaj 1-krat na serijo.",
    "Igralci odgovorijo na vprašanja med serijami (»Kaj si videl, preden je žoga zamenjala prostor?«).",
  ],
  povezavaSTekmo: "Tekma se ves čas menja med organiziranimi in neorganiziranimi trenutki – kdor prej prepozna menjavo, ima prednost (PN1 prvi pogled naprej, PO1 takojšnji pritisk).",
  diagram: dDvaProstora,
};

export const STOPNJE_DVA_PROSTORA: [string, string][] = [
  ["1 · Osnovna", "Prosti dotiki, menjava prostora na znak trenerja."],
  ["2 · Tehnična", "2–3 dotiki."],
  ["3 · Pozicijska", "Menjava prostora po dogovorjenem številu uspešnih podaj."],
  ["4 · Prehodna", "Po osvojitvi žoge ekipa poskuša igro prenesti v drugi prostor."],
  ["5 · Časovni pritisk", "Gol v 6 s po menjavi prostora = dodatna točka."],
  ["6 · Kognitivna", "Igralci sami prepoznajo trenutek za menjavo prostora."],
  ["7 · Tekmovalna", "Prosta igra z visoko intenzivnostjo, trener skoraj ne posega."],
];

export const OBREMENITEV_DVA_PROSTORA: [string, string][] = [
  ["Manjši prostor", "več prostorskega in časovnega pritiska"],
  ["Večji prostor", "več pokrivanja prostora, daljši teki"],
  ["Večji razmak med prostoroma", "več intenzivnih pospeševanj"],
  ["Pogostejša menjava prostora", "večja zahteva prehodov in kondicije"],
  ["Manj dotikov", "več zaznavanja in tehnične natančnosti"],
  ["Manjša premoč", "večja taktična in tehnična zahtevnost"],
  ["Krajši odmor", "večji skupni telesni stres"],
  ["Hitro vračanje žog v igro", "več aktivnega časa, manj čakanja"],
];

export const TEDEN_DVA_PROSTORA: [string, string][] = [
  ["MD+1", "Lahko za igralce z malo minutami (nadomestni trening)."],
  ["MD-4", "Specialna vzdržljivost in prehodi – polna različica."],
  ["MD-3", "Taktični poudarek na prehodih, intenzivno gibanje."],
  ["MD-2", "Skrajšano, nadzorovana obremenitev."],
  ["MD-1", "Polne visoko intenzivne različice ne – največ kratek blok na stopnji 1–2."],
];

export const VPRASANJA_DVA_PROSTORA: string[] = [
  "Kaj si lahko videl, preden je žoga zamenjala prostor?",
  "Ali bi se lahko prej pripravil na naslednjo situacijo?",
  "Kdaj je najboljši trenutek za menjavo prostora?",
  "Kaj se zgodi, če gredo vsi hkrati proti žogi?",
  "Ali lahko ustvarimo prednost, še preden sprejmemo žogo?",
];
