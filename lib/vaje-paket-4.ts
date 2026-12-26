// Dodatna vaja po izboru (lastna zasnova): dvoboj iz zaostanka na boku – vračanje branilca in vključevanje napadalca od zadaj.
// Vstavljena v torek P6 (MD-4, dvoboji; tema tedna PO3 preklop na umik · PN4 vključevanje v protinapad). Minute ostanejo.
import type { Trening, Vaja } from "./treningi.ts";

type Nova = Omit<Vaja, "st" | "zacetek" | "konec">;
const ig = (x: number, y: number, ekipa: "A" | "B" | "N" | "GK", oznaka?: string) => ({ x, y, ekipa, ...(oznaka ? { oznaka } : {}) });

const DVOBOJ_ZAOSTANEK: Nova = {
  del: "glavni",
  naslov: "Dvoboj iz zaostanka na boku: vračanje na notranjo stran 1v1 → 2v2 z vključevanjem od zadaj",
  cilj: "Branilec, ki zaostaja za napadalcem, se vrne na notranjo stran (med napadalca in gol) in dobi dvoboj rama ob rami; napadalec izkoristi prednost in zaključi, preden se obramba postavi. V 2v2 se od zadaj vključita še drugi napadalec in drugi branilec.",
  kognitivniCilj: "Branilec prvo misel nameni poti do gola (notranja stran), ne žogi; napadalec prepozna, ali ima čas za strel ali mora čakati na soigralca, ki se vključuje.",
  prostor: "2 polji 32 × 20 m (po eno na vsaki polovici igrišča), prenosni gol 5 × 2 m z vratarjem na čelni črti; ob avt črti bočni kanal širine 8 m.",
  igralci: "28 v 2 skupinah po 14: na vsakem polju vrsta napadalcev (7) in vrsta branilcev (7), trener ali čakajoči podaja; 2 vratarja v golih, tretji menja po 2 serijah.",
  zacetniPolozaji: "Napadalec na začetku kanala, branilec 1–2 m za njim na notranji strani; v 2v2 drugi par 5 m za prvim.",
  oprema: ["2 prenosna gola 5 × 2 m", "16 stožcev", "20 žog", "Majice"],
  intervali: "10 min: 4 × 2 min, 30 s odmora; dvoboj največ 6 s; vsak igralec 4–5 ponovitev",
  rotacije: "Napadalec → branilec → na konec vrste napadalcev; po 2 serijah skupini zamenjata stran (levi in desni bok).",
  potek: [
    "Trener poda žogo v kanal pred napadalca; napadalec steče na žogo in vodi proti golu, branilec starta hkrati iz zaostanka 1–2 m.",
    "Branilec teče po notranji strani, se izenači z napadalcem in ga z ramo usmeri ob avt črto; napadalec skuša zaključiti v 6 s.",
    "3. in 4. serija: 2v2 – 5 m za prvim parom startata drugi napadalec (vključevanje od zadaj za povratno podajo) in drugi branilec (zapre sredino pred golom).",
    "Točke: zadetek = 1 napadalcem, zadetek po povratni podaji vključenemu = 2; osvojitev ali žoga čez avt črto = 1 branilcem.",
  ],
  izvedba: [
    "Trener pokaže pot branilca: najprej proti golu na notranjo stran, šele nato proti žogi (1 min).",
    "1. serija: zaostanek 1 m, napadalec vodi samo naravnost.",
    "2. serija: zaostanek 2 m, napadalec sme spremeniti smer navznoter.",
    "3. in 4. serija: 2v2 z vključevanjem od zadaj; menjava strani po 2 serijah.",
    "Na koncu vsak branilec pove, kolikokrat je prišel na notranjo stran pred strelom.",
  ],
  pravila: [
    "Stik samo rama ob rami, roke ne potiskajo; drsni start samo od strani.",
    "Dvoboj največ 6 s, nato nova akcija.",
    "Igralci v hitri rasti (PHV): brez stika – branilec samo teče na notranjo stran in usmerja.",
  ],
  poudarki: [
    "Branilec: notranja stran pred žogo, pogled na žogo šele, ko je med napadalcem in golom.",
    "Stik ob pravem trenutku: ko je žoga od napadalčeve noge.",
    "Napadalec: zaščiti žogo s telesom, strel takoj, ko je branilec za ramo.",
  ],
  napake: [
    { napaka: "Branilec teče naravnost za žogo in pride za napadalcem.", popravek: "»Najprej na notranjo – med njega in gol.«" },
    { napaka: "Branilec zaostane in poskuša odvzem od zadaj.", popravek: "»Ne od zadaj – izenači se, nato rama.«" },
    { napaka: "Napadalec pri 2v2 čaka in izgubi prednost.", popravek: "»Prednost traja 2 s – strel ali takoj podaja vključenemu.«" },
  ],
  merila: ["Branilec pride na notranjo stran v ≥ 60 % akcij", "Napadalec zaključi v 6 s v ≥ 50 % akcij", "Brez prekrška od zadaj"],
  principi: ["PO3", "PN4", "O4"],
  progresija: ["Zaostanek 3 m ali start branilca iz sede."],
  regresija: ["Zaostanek 0,5 m, napadalec vodi samo naravnost."],
  abc: { A: "Zaostanek 3 m, napadalec sme spremeniti smer.", B: "Kot zapisano.", C: "Zaostanek 0,5 m, samo naravnost." },
  povezavaSTekmo: "Po izgubi žoge ali prebitem pritisku se bočni branilec in krilo vračata za nasprotnikom: kdo prvi pride na notranjo stran, odloči, ali bo strel.",
  diagram: {
    naslov: "Dvoboj iz zaostanka na boku – eno od 2 polj (32 × 20 m)",
    sirina: 32,
    visina: 20,
    cone: [{ x: 0, y: 0, s: 32, v: 8, oznaka: "Bočni kanal" }],
    goli: [{ x: 31.5, y: 12, navpicen: true, velikost: 5 }],
    igralci: [ig(31, 12, "GK"), ig(6, 3.5, "A", "N"), ig(4.5, 5.5, "B", "B"), ig(1.5, 3, "A", "N2"), ig(1, 7, "B", "B2"), ig(4, 16, "N", "T")],
    zoge: [{ x: 10, y: 3.5 }],
    puscice: [
      { od: { x: 4, y: 16 }, do: { x: 10, y: 3.8 }, vrsta: "podaja", oznaka: "1" },
      { od: { x: 6, y: 3.5 }, do: { x: 22, y: 6 }, vrsta: "vodenje", oznaka: "2" },
      { od: { x: 4.5, y: 5.5 }, do: { x: 21, y: 8.5 }, vrsta: "tek", oznaka: "notranja stran" },
      { od: { x: 1.5, y: 3 }, do: { x: 20, y: 14 }, vrsta: "tek", oznaka: "2v2: od zadaj" },
    ],
    legenda: ["T poda, N napadalec vodi, B branilec iz zaostanka teče na notranjo stran", "3. in 4. serija: N2 in B2 startata 5 m za prvim parom (2v2)", "Stik samo rama ob rami, drsni start le od strani"],
  },
};


const USMERJANJE_NAVZVEN: Nova = {
  del: "glavni",
  naslov: "Usmerjanje navzven: 5v5 + 2 jokerja na 2 vratci ob robu končne črte, sredina zaprta",
  cilj: "Ekipa brez žoge s pritiskom, kritjem in ravnotežjem zapre sredino in nasprotnika usmeri proti robu, kjer ga osvoji; ekipa z žogo z jokerjema išče podajo skozi vratca.",
  kognitivniCilj: "Igralec, ki pritiska, s postavitvijo telesa odloči, kam bo šla naslednja podaja (navzven), soigralci pa vedo, kdo krije in kdo zapira sredino.",
  prostor: "2 polji 32 × 25 m (MU ali VU 1/2); na vsaki končni črti 2 vratca širine 3 m, 3 m od stranske črte; sredina končne črte (19 m) brez vratc.",
  igralci: "28 = 2 × 14: na vsakem polju 5v5 + 2 jokerja (igrata z ekipo v posesti), 2 igralca na menjavi.",
  zacetniPolozaji: "Ekipi v postavitvi 2-1-2 na svoji polovici, jokerja ob stranskih črtah na sredini polja; žoga pri trenerju na sredini.",
  oprema: ["16 stožcev za vratca", "16 klobučkov", "20 žog", "Majice 3 barv"],
  intervali: "10 min: 3 × 2 min 30 s / 45 s odmora (menjava 2 igralcev v vsakem odmoru)",
  rotacije: "V vsakem odmoru 2 z menjave zamenjata jokerja, jokerja gresta na menjavo, 2 igralca iz ekip postaneta jokerja.",
  potek: [
    "Trener poda žogo v polje; ekipa z žogo doseže točko s kontrolirano podajo skozi ena od 2 vratc na nasprotni končni črti.",
    "Ekipa brez žoge zapira sredino: najbližji pritiska z zunanje strani (telo obrne igro navzven), drugi krije diagonalno, ostali zapirajo sredino.",
    "Osvojitev v zunanji tretjini polja (ob stranski črti) = 1 točka branilcem, nato takoj napad na nasprotna vratca.",
    "Žoga čez stransko črto po pritisku = točka branilcem; nova žoga od trenerja.",
  ],
  izvedba: [
    "Trener 1 minuto pokaže položaj telesa pri pritisku: z zunanje strani, sprednja noga zapira podajo v sredino.",
    "1. serija: jokerja brez omejitve dotikov.",
    "2. serija: jokerja na 1 dotik (težje za napad, lažje za obrambo).",
    "3. serija: osvojitev ob robu velja 2 točki – ekipe tekmujejo, katera bolje usmerja.",
    "Na koncu vsaka ekipa pove, kolikokrat je nasprotnika usmerila navzven.",
  ],
  pravila: [
    "Gol samo s kontrolirano podajo skozi vratca (soigralec za vratci jo sprejme ali žoga zaustavljena 2 m za črto).",
    "Jokerja največ 2 dotika (2. serija 1 dotik), ne smeta zaključiti skozi vratca.",
    "Drsni start samo od strani; brez stika od zadaj.",
  ],
  poudarki: [
    "Pritisk z zunanje strani – sredina zaprta s telesom, ne samo z nogo.",
    "Kritje diagonalno za pritiskom (pritisk šele, ko ima kritje).",
    "Razdalja med igralci 6–10 m, sredina vedno zaprta.",
  ],
  napake: [
    { napaka: "Pritiska naravnost na žogo in odpre podajo v sredino.", popravek: "»Lok z zunanje strani – pokaži mu rob.«" },
    { napaka: "Za pritiskom ni kritja, igralec ga preigra navznoter.", popravek: "»Najprej kritje, potem pritisk – drugi za ramo.«" },
    { napaka: "Ostali gledajo žogo, sredina se odpre.", popravek: "»Strnjeni – kdor ne pritiska, zapira sredino.«" },
  ],
  merila: ["≥ 50 % napadov konča ob robu (osvojitev ali avt)", "≤ 1 podaja skozi sredino na serijo", "Brez prekrška od zadaj"],
  principi: ["O3", "O4", "O2"],
  progresija: ["Polje 32 × 20 m (manj prostora za obrambo) ali jokerja na 1 dotik že od začetka."],
  regresija: ["Brez jokerjev (5v5) ali polje 32 × 30 m."],
  abc: { A: "Jokerja na 1 dotik, polje 32 × 20 m.", B: "Kot zapisano.", C: "Brez jokerjev, polje 32 × 30 m, trener ustavi in pokaže položaj telesa." },
  povezavaSTekmo: "Tekma 3. 4.: v srednjem bloku nasprotnika usmerjamo na bok, kjer ga zapremo s stransko črto; sredina ostane zaprta.",
  diagram: {
    naslov: "Usmerjanje navzven – eno od 2 polj (32 × 25 m)",
    sirina: 32,
    visina: 25,
    cone: [{ x: 0, y: 0, s: 32, v: 7, oznaka: "Rob" }, { x: 0, y: 18, s: 32, v: 7, oznaka: "Rob" }],
    goli: [{ x: 31.5, y: 4.5, navpicen: true, velikost: 3 }, { x: 31.5, y: 20.5, navpicen: true, velikost: 3 }, { x: 0.5, y: 4.5, navpicen: true, velikost: 3 }, { x: 0.5, y: 20.5, navpicen: true, velikost: 3 }],
    igralci: [
      ig(8, 6, "A"), ig(8, 19, "A"), ig(12, 12.5, "A"), ig(16, 5, "A"), ig(17, 18, "A"),
      ig(14, 7, "B", "P"), ig(18, 10, "B", "K"), ig(20, 14, "B"), ig(24, 8, "B"), ig(24, 17, "B"),
      ig(16, 0.5, "N", "J"), ig(16, 24.5, "N", "J"),
    ],
    zoge: [{ x: 12.5, y: 12 }],
    puscice: [
      { od: { x: 12, y: 12.5 }, do: { x: 16, y: 5.5 }, vrsta: "podaja", oznaka: "1" },
      { od: { x: 18, y: 12 }, do: { x: 15, y: 7.5 }, vrsta: "tek", oznaka: "pritisk: zapre sredino" },
      { od: { x: 20, y: 14 }, do: { x: 18.5, y: 11 }, vrsta: "tek", oznaka: "kritje" },
    ],
    legenda: ["Modri (A) napadajo vratca desno, rdeči (B) branijo", "P pritiska tako, da zapre sredino in pokaže rob, K krije diagonalno", "J jokerja igrata z ekipo v posesti; vratca 3 m ob robu, sredina končne črte brez vratc"],
  },
};

const VSTAVKI: { id: string; st: number; prej: string; vaja: Nova }[] = [
  { id: "2027-04-20", st: 5, prej: "Prehodi v valovih 4v3", vaja: DVOBOJ_ZAOSTANEK },
  { id: "2027-03-30", st: 5, prej: "Valovi 3v2", vaja: USMERJANJE_NAVZVEN },
];

export function vstaviVajePaket4(treningi: Trening[]) {
  for (const x of VSTAVKI) {
    const t = treningi.find((k) => k.id === x.id);
    const i = t?.vaje.findIndex((v) => v.st === x.st) ?? -1;
    if (!t || i < 0) throw new Error(`Vaje paket 4: ni vaje ${x.st} v ${x.id}`);
    const stara = t.vaje[i];
    if (!stara.naslov.includes(x.prej)) throw new Error(`Vaje paket 4: ${x.id} vaja ${x.st} je »${stara.naslov}«, pričakovano »${x.prej}«`);
    const diagram = structuredClone(x.vaja.diagram!);
    diagram.naslov = `Vaja ${stara.st}: ${diagram.naslov}`;
    t.vaje[i] = { ...x.vaja, diagram, st: stara.st, zacetek: stara.zacetek, konec: stara.konec, del: stara.del ?? x.vaja.del } as Vaja;
  }
}
