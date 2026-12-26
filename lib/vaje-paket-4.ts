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

const VSTAVKI: { id: string; st: number; prej: string; vaja: Nova }[] = [
  { id: "2027-04-20", st: 5, prej: "Prehodi v valovih 4v3", vaja: DVOBOJ_ZAOSTANEK },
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
