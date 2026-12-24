// T2 – različica B (18.–24. 1. 2027): nadaljevanje poti B (brez maksimalnih testov v prvih dveh tednih).
// Pon / Tor / Čet / Sob, 4 enote po 90 min, 31 igralcev (28 + 3 vratarji), igrišče 65 × 30 m, skupine 8 / 8 / 8 / 7.
// Tema tedna: podporni koti, posest, vzdržljivost skozi posest, izgradnja napada iz prve linije (1-4-3-3), prenos v igro.
// Pot A (z intervali po VIFT) ostane v lib/priprave-31.ts (T2: 18., 20., 22., 23. 1.). Brez imen igralcev.
import type { Diagram, Trening } from "./treningi.ts";
import { D_DVE_CONI, D_TRI_KORIDORJI, D_KORIDOR, umirjanje, st } from "./teden-t1b.ts";

/** [dan, id, tema, glavni problem, ciljni RPE, sRPE] */
export const T2B_TEDEN: [string, string, string, string, number, number][] = [
  ["Pon 18. 1.", "rezerva-2027-01-18-b", "Podporni koti in ohranjanje posesti", "Igralec z žogo nima dveh uporabnih rešitev; igralci brez žoge se skrivajo za nasprotnikom.", 5, 450],
  ["Tor 19. 1.", "rezerva-2027-01-19-b", "Aerobna vzdržljivost skozi posest", "Ob utrujenosti razpade oblika ekipe in pade kakovost podaj.", 6, 540],
  ["Sre 20. 1.", "", "prosto", "—", 0, 0],
  ["Čet 21. 1.", "rezerva-2027-01-21-b", "Izgradnja napada iz prve linije (1-4-3-3)", "Prva linija igra na silo skozi zaprto sredino; vezisti stojijo v isti podajni liniji.", 6, 540],
  ["Pet 22. 1.", "", "prosto", "—", 0, 0],
  ["Sob 23. 1.", "rezerva-2027-01-23-b", "Prenos v igro in opazovanje", "Ali se podporni koti, posest in izgradnja prenesejo v igro brez trenerjevih posegov?", 6, 540],
];

export const T2B_OPOMBE = [
  "Ocena tedna ≈ 2070 AU (T1-B ≈ 1710 AU, +21 %). Pot A ima v T2 intervale pri 90 % VIFT; pot B jih nima – vzdržljivost gradimo skozi posest.",
  "Sobota je lahko prijateljska tekma: tekma nadomesti enoto 23. 1. in se ne doda kot peta obremenitev. Igralci z malo minutami dobijo individualno, zmerno dopolnitev – ne samodejno.",
  "Na 65 × 30 m nikoli 4 velike postaje hkrati: največ 2 igralni polji, ostali v tehnični nalogi ali v valu – nikoli v vrsti brez naloge.",
  "Na poti B testi (30-15 IFT, šprint 30 m, CMJ) pridejo v T3: IFT v ponedeljek 25. 1., šprint in CMJ v četrtek 28. 1. Intervali po VIFT začnejo v T3.",
  "Brez vratarja ali gola: začetek pri centralnem branilcu in označena ciljna vrata (stožca 3 m).",
];

// ─── Diagrami (65 × 30) ───
const A = (x: number, y: number, oznaka?: string) => ({ x, y, ekipa: "A" as const, oznaka });
const B = (x: number, y: number, oznaka?: string) => ({ x, y, ekipa: "B" as const, oznaka });
const N = (x: number, y: number, oznaka?: string) => ({ x, y, ekipa: "N" as const, oznaka });
const GK = (x: number, y: number) => ({ x, y, ekipa: "GK" as const });

// 8 trikotnikov s stranico 9 m: 4 skupine × 2 trikotnika (4 + 3 igralci) = 28.
const TRI8: [number, number][] = [[3, 2], [19, 2], [35, 2], [51, 2], [3, 18], [19, 18], [35, 18], [51, 18]];
const D_TRIKOTNIKI8: Diagram = {
  naslov: "Tehnični trikotniki – 4 skupine × 2 trikotnika (stranica 9 m), podaj in se premakni v novo linijo",
  sirina: 65, visina: 30,
  stozci: TRI8.flatMap(([x, y]) => [{ x, y }, { x: x + 9, y }, { x: x + 4.5, y: y + 8 }]),
  igralci: TRI8.flatMap(([x, y], i) => [A(x, y), A(x + 9, y), A(x + 4.5, y + 8), ...(i % 2 === 0 ? [A(x - 1, y + 1.5)] : [])]),
  zoge: [{ x: 3, y: 2 }, { x: 19, y: 2 }],
  puscice: [
    { od: { x: 3, y: 2 }, do: { x: 11.5, y: 2 }, vrsta: "podaja" },
    { od: { x: 3, y: 2 }, do: { x: 6.5, y: 8 }, vrsta: "tek", oznaka: "nova linija" },
  ],
  legenda: ["Skupina = 2 sosednja trikotnika (4 + 3); vratarji s trenerjem vratarjev", "Po podaji teci na naslednji prosti stožec – ne za žogo; po 3 min menjava smeri"],
};

// 4v2 + menjalec v 4 mrežah 12 × 12.
const MR: number[] = [2, 18, 34, 50];
const D_4V2: Diagram = {
  naslov: "Posest 4v2 + menjalec – 4 mreže 12 × 12 m (7 igralcev na mrežo), vratarji na spodnji polovici",
  sirina: 65, visina: 30,
  cone: [...MR.map((x) => ({ x, y: 1, s: 12, v: 12 })), { x: 2, y: 16, s: 61, v: 13, oznaka: "vratarji + gol" }],
  goli: [{ x: 32.5, y: 29.5, navpicen: false, velikost: 5 }],
  igralci: [
    ...MR.flatMap((x) => [A(x + 0.5, 7), A(x + 6, 1.5), A(x + 11.5, 7), A(x + 6, 12.5), B(x + 5, 5.5), B(x + 7.5, 8), N(x + 12.6, 13.4, "M")]),
    GK(32.5, 28.5), GK(20, 22), GK(45, 22),
  ],
  zoge: [{ x: 2.5, y: 7 }],
  puscice: [
    { od: { x: 2.5, y: 7 }, do: { x: 13.2, y: 7 }, vrsta: "podaja", oznaka: "mimo sence" },
    { od: { x: 8, y: 12.5 }, do: { x: 11, y: 11 }, vrsta: "tek" },
  ],
  legenda: ["4 na obodu proti 2; menjalec (M) vsakih 40 s zamenja branilca, ki je dlje v sredini", "Točka: podaja mimo branilčeve sence med branilcema", "Obodni igralec se po podaji soigralcu premakne po stranici, da ponudi kot"],
};

function dvaPolja(naslov: string, v: number, legenda: string[]): Diagram {
  const y0 = (30 - v) / 2;
  const ekipa = (x0: number) => [
    A(x0 + 5, y0 + 3), A(x0 + 5, y0 + v - 3), A(x0 + 12, y0 + v / 2), A(x0 + 18, y0 + 2), A(x0 + 18, y0 + v - 2), A(x0 + 25, y0 + v / 2),
    B(x0 + 9, y0 + v / 2 - 4), B(x0 + 9, y0 + v / 2 + 4), B(x0 + 15, y0 + 4), B(x0 + 15, y0 + v - 4), B(x0 + 21, y0 + v / 2), B(x0 + 27, y0 + 4),
    N(x0 + 0.5, y0 + v / 2, "N"), N(x0 + 30.5, y0 + v / 2, "N"),
  ];
  return {
    naslov, sirina: 65, visina: 30,
    cone: [{ x: 0, y: y0, s: 31, v, oznaka: "polje 1" }, { x: 34, y: y0, s: 31, v, oznaka: "polje 2" }],
    igralci: [...ekipa(0), ...ekipa(34), GK(32.5, 1.5), GK(32.5, 15), GK(32.5, 28.5)],
    zoge: [{ x: 5, y: y0 + 3 }],
    puscice: [
      { od: { x: 5, y: y0 + 3 }, do: { x: 11.6, y: y0 + v / 2 }, vrsta: "podaja" },
      { od: { x: 5, y: y0 + 3 }, do: { x: 8, y: y0 + 1 }, vrsta: "tek", oznaka: "nov kot" },
      { od: { x: 12, y: y0 + v / 2 }, do: { x: 30.2, y: y0 + v / 2 }, vrsta: "podaja", oznaka: "sprememba strani" },
    ],
    legenda,
  };
}

const D_PODPORA = dvaPolja("Posest 6v6 + 2 nevtralna – 2 polji 31 × 20 m (6 podaj z eno naprej in eno spremembo strani)", 20, [
  "Nevtralna (N) na čelnih črtah igrata z ekipo v posesti, 2 dotika",
  "Točka: 6 zaporednih podaj, med njimi vsaj ena naprej in ena sprememba strani",
  "Vratarji (3) na pasu med poljema s trenerjem vratarjev",
]);

const D_POSEST22 = dvaPolja("Posest 6v6 + 2 nevtralna – 2 polji 31 × 22 m, serije po 3 min", 22, [
  "Ekipi držita razdalje 8–12 m; po izgubi 5 s pritiska najbližjih treh, ostali zapirajo",
  "Nevtralna se zamenjata po vsaki seriji",
  "Vratarji na pasu med poljema",
]);

const ROMB: [number, number][] = [[8, 7.5], [24, 7.5], [40, 7.5], [56, 7.5], [16, 22.5], [32, 22.5], [48, 22.5]];
const D_ROMB: Diagram = {
  naslov: "Romb s premikom – 7 rombov (diagonala 12 m), 4 igralci na romb",
  sirina: 65, visina: 30,
  stozci: ROMB.flatMap(([x, y]) => [{ x: x - 6, y }, { x, y: y - 6 }, { x: x + 6, y }, { x, y: y + 6 }]),
  igralci: [...ROMB.flatMap(([x, y]) => [A(x - 6, y), A(x, y - 6), A(x + 6, y), A(x, y + 6)]), GK(60, 21), GK(62.5, 26), GK(58, 28)],
  zoge: [{ x: 2, y: 7.5 }],
  puscice: [
    { od: { x: 2, y: 7.5 }, do: { x: 7.6, y: 1.8 }, vrsta: "podaja" },
    { od: { x: 2, y: 7.5 }, do: { x: 7, y: 13 }, vrsta: "tek", oznaka: "naslednji vogal" },
    { od: { x: 8, y: 1.5 }, do: { x: 13.6, y: 7.2 }, vrsta: "podaja" },
  ],
  legenda: ["Sprejem stran od namišljenega pritiska, podaja z drugim dotikom", "Po podaji igralec teče v vogal, ki ga je zapustil prejemnik", "3 × 3 min / 1 min; vratarji desno spodaj"],
};

const VZOREC: [number, number, string][] = [[6, 10, "4"], [6, 20, "5"], [9, 3, "2"], [9, 27, "3"], [12, 15, "6"], [17, 9, "8"], [19, 21, "10"], [25, 3, "7"], [25, 27, "11"], [28, 15, "9"]];
export const D_VZOREC: Diagram = {
  naslov: "Vzorec izgradnje 1-4-3-3 – dve polovici 32 × 30 m (11 + 11), po 5 min 4 pasivni presingarji na polovico",
  sirina: 65, visina: 30,
  cone: [{ x: 0, y: 0, s: 32, v: 30, oznaka: "polovica 1" }, { x: 33, y: 0, s: 32, v: 30, oznaka: "polovica 2" }],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 65, y: 15, navpicen: true, velikost: 5 }],
  igralci: [
    GK(1, 15), ...VZOREC.map(([x, y, o]) => A(x, y, o)),
    GK(64, 15), ...VZOREC.map(([x, y, o]) => A(65 - x, y, o)),
    B(14, 11), B(14, 19), B(21, 15), B(22, 6),
    B(51, 11), B(51, 19), B(44, 15), B(43, 24),
    GK(32.5, 28.5),
  ],
  zoge: [{ x: 1, y: 15 }],
  puscice: [
    { od: { x: 1, y: 15 }, do: { x: 5.6, y: 10.4 }, vrsta: "podaja" },
    { od: { x: 6, y: 10 }, do: { x: 8.6, y: 3.6 }, vrsta: "podaja" },
    { od: { x: 9, y: 3 }, do: { x: 24.4, y: 3 }, vrsta: "podaja", oznaka: "krilo" },
    { od: { x: 17, y: 9 }, do: { x: 15, y: 6 }, vrsta: "tek", oznaka: "druga višina" },
  ],
  legenda: ["Zaporedje: vratar – centralni branilec – vezist ali zunanji branilec – krilo; vsak sprejem po pogledu", "Rdeči: pasivni pritisk od 5. min (usmerjajo na eno stran); tretji vratar s trenerjem vratarjev"],
};

const D_6V4: Diagram = {
  naslov: "Izhod 6v4 iz prve cone (20 × 30 m) do ciljnih igralcev v ciljni coni (12 m) – 2 polji",
  sirina: 65, visina: 30,
  cone: [
    { x: 0, y: 0, s: 20, v: 30, oznaka: "prva cona" }, { x: 20, y: 0, s: 12, v: 30, oznaka: "ciljna cona", poudarjena: true },
    { x: 45, y: 0, s: 20, v: 30, oznaka: "prva cona" }, { x: 33, y: 0, s: 12, v: 30, oznaka: "ciljna cona", poudarjena: true },
  ],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 65, y: 15, navpicen: true, velikost: 5 }],
  igralci: [
    GK(1, 15), A(5, 8), A(5, 22), A(9, 2), A(9, 28), A(12, 15),
    B(10, 10), B(10, 20), B(15, 6), B(16, 16),
    A(24, 7, "C"), A(27, 15, "C"), A(24, 23, "C"),
    GK(64, 15), A(60, 8), A(60, 22), A(56, 2), A(56, 28), A(53, 15),
    B(55, 10), B(55, 20), B(50, 24), B(49, 14),
    A(41, 7, "C"), A(38, 15, "C"), A(41, 23, "C"),
  ],
  zoge: [{ x: 1, y: 15 }],
  puscice: [
    { od: { x: 1, y: 15 }, do: { x: 4.6, y: 21.6 }, vrsta: "podaja" },
    { od: { x: 5, y: 22 }, do: { x: 8.7, y: 27.6 }, vrsta: "podaja" },
    { od: { x: 9, y: 28 }, do: { x: 23.6, y: 23.2 }, vrsta: "podaja", oznaka: "v ciljno cono" },
    { od: { x: 16, y: 16 }, do: { x: 12, y: 20 }, vrsta: "tek", oznaka: "usmeri" },
  ],
  legenda: ["Vratar + 5 v posesti proti 4; točka = kontroliran sprejem ciljnega igralca (C) z obratom", "Branilci osvojijo žogo = napad na gol v 6 s", "Ob strani: 4 igralci + tretji vratar (dolge podaje); po vsaki seriji zamenjajo 4 branilce"],
};

const D_8V6: Diagram = {
  naslov: "Izgradnja 8v6 (vratar + 7 proti 6) na 2 mala vrata – 2 polji 32 × 30 m",
  sirina: 65, visina: 30,
  cone: [{ x: 0, y: 0, s: 32, v: 30 }, { x: 33, y: 0, s: 32, v: 30 }],
  goli: [
    { x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 32, y: 7, navpicen: true, velikost: 2 }, { x: 32, y: 23, navpicen: true, velikost: 2 },
    { x: 65, y: 15, navpicen: true, velikost: 5 }, { x: 33, y: 7, navpicen: true, velikost: 2 }, { x: 33, y: 23, navpicen: true, velikost: 2 },
  ],
  igralci: [
    GK(1, 15), A(6, 9), A(6, 21), A(10, 2), A(10, 28), A(13, 15), A(19, 9), A(21, 21),
    B(12, 9), B(12, 21), B(18, 15), B(24, 6), B(24, 24), B(27, 15),
    GK(64, 15), A(59, 9), A(59, 21), A(55, 2), A(55, 28), A(52, 15), A(46, 9), A(44, 21),
    B(53, 9), B(53, 21), B(47, 15), B(41, 6), B(41, 24), B(38, 15),
  ],
  zoge: [{ x: 1, y: 15 }],
  puscice: [
    { od: { x: 1, y: 15 }, do: { x: 5.6, y: 9.4 }, vrsta: "podaja" },
    { od: { x: 6, y: 9 }, do: { x: 12.6, y: 14.6 }, vrsta: "podaja", oznaka: "6 med linijama" },
    { od: { x: 13, y: 15 }, do: { x: 20.6, y: 20.6 }, vrsta: "podaja" },
    { od: { x: 21, y: 21 }, do: { x: 31.6, y: 23 }, vrsta: "vodenje" },
  ],
  legenda: ["Napad: gradnja od vratarja do malih vrat (gol samo z vodenjem); branilci osvojijo žogo = napad na velik gol v 8 s", "2 igralca + tretji vratar: podaje z nogo s trenerjem vratarjev, menjava z dvema branilcema po vsaki seriji"],
};

const D_TRETJINE: Diagram = {
  ...D_KORIDOR,
  naslov: "Usmerjena igra 7v7 – 2 igrišči 32 × 30 m, tretjine po 10,7 m (točka: kontroliran prehod v srednjo tretjino)",
  cone: [
    { x: 0, y: 0, s: 32, v: 30, oznaka: "igrišče 1" }, { x: 33, y: 0, s: 32, v: 30, oznaka: "igrišče 2" },
    { x: 10.7, y: 0, s: 10.7, v: 30, oznaka: "srednja tretjina" }, { x: 43.7, y: 0, s: 10.7, v: 30, oznaka: "srednja tretjina" },
  ],
  puscice: [
    { od: { x: 6, y: 8 }, do: { x: 10.6, y: 14.6 }, vrsta: "podaja" },
    { od: { x: 11, y: 15 }, do: { x: 14, y: 14 }, vrsta: "vodenje", oznaka: "obrnjen" },
  ],
  legenda: ["Točka: sprejem v srednji tretjini z igralcem, obrnjenim proti igri, + gol po tem = 2", "Prisiljena dolga žoga iz prve tretjine = 0; začetek vedno pri vratarju", "Igrišče 2: vratar + 2 mala vrata"],
};

const TRI7: [number, number][] = [[4, 3], [20, 3], [36, 3], [52, 3], [8, 18], [27, 18], [46, 18]];
const D_TRETJI: Diagram = {
  naslov: "Tretji igralec – 7 trikotnikov (A poda B, B odloži C, C igra naprej) + pasivni branilec",
  sirina: 65, visina: 30,
  stozci: TRI7.flatMap(([x, y]) => [{ x, y }, { x: x + 9, y }, { x: x + 4.5, y: y + 8 }]),
  igralci: [...TRI7.flatMap(([x, y]) => [A(x, y, "A"), A(x + 4.5, y + 8, "B"), A(x + 9, y, "C"), B(x + 4.5, y + 3)]), GK(62, 21), GK(63.5, 26), GK(59, 28)],
  zoge: [{ x: 4, y: 3 }],
  puscice: [
    { od: { x: 4, y: 3 }, do: { x: 8.2, y: 10.4 }, vrsta: "podaja" },
    { od: { x: 8.5, y: 11 }, do: { x: 12.6, y: 3.4 }, vrsta: "podaja", oznaka: "odloži" },
    { od: { x: 13, y: 3 }, do: { x: 17, y: 1 }, vrsta: "vodenje", oznaka: "naprej" },
  ],
  legenda: ["Pasivni branilec (rdeči) po 3 min zapira podajo A–C; C pred sprejemom preveri, kje je", "Menjava vlog po vsakih 5 ponovitvah; vratarji desno spodaj"],
};

const D_CILJNE: Diagram = {
  naslov: "Igralna oblika 7v7 s ciljnima conama (4 m) – 2 igrišči 32 × 30 m",
  sirina: 65, visina: 30,
  cone: [
    { x: 0, y: 0, s: 4, v: 30, oznaka: "cilj", poudarjena: true }, { x: 28, y: 0, s: 4, v: 30, oznaka: "cilj", poudarjena: true },
    { x: 33, y: 0, s: 4, v: 30, oznaka: "cilj", poudarjena: true }, { x: 61, y: 0, s: 4, v: 30, oznaka: "cilj", poudarjena: true },
    { x: 4, y: 0, s: 24, v: 30 }, { x: 37, y: 0, s: 24, v: 30 },
  ],
  igralci: [
    A(6, 8), A(6, 22), A(11, 15), A(15, 4), A(15, 26), A(20, 15), A(24, 10),
    B(25, 15), B(22, 6), B(22, 24), B(17, 12), B(17, 18), B(9, 6), B(9, 24),
    A(39, 8), A(39, 22), A(44, 15), A(48, 4), A(48, 26), A(53, 15), A(57, 10),
    B(58, 15), B(55, 6), B(55, 24), B(50, 12), B(50, 18), B(42, 6), B(42, 24),
  ],
  zoge: [{ x: 11, y: 15 }],
  puscice: [
    { od: { x: 11, y: 15 }, do: { x: 14.6, y: 4.4 }, vrsta: "podaja" },
    { od: { x: 15, y: 4 }, do: { x: 19.6, y: 14.6 }, vrsta: "podaja" },
    { od: { x: 24, y: 10 }, do: { x: 29.5, y: 12 }, vrsta: "tek", oznaka: "vtek v cono" },
  ],
  legenda: ["Točka: po vsaj 3 podajah kontroliran sprejem v ciljni coni (vtek, ne čakanje v coni)", "Vratarji (3) s trenerjem vratarjev; v zadnji seriji vratarja kot ciljna igralca na igrišču 1"],
};

const D_IGRA = {
  ...D_TRI_KORIDORJI,
  naslov: "Glavna igra 7v7 z vratarji – 2 igrišči 32 × 30 m (malo prekinitev, trener opazuje)",
  cone: [{ x: 0, y: 0, s: 32, v: 30, oznaka: "igrišče 1" }, { x: 33, y: 0, s: 32, v: 30, oznaka: "igrišče 2" }],
  legenda: ["Opazovalni list: pogled pred sprejemom, kot podpore po podaji, širina/globina, kontroliran izhod, odziv po izgubi", "Igrišče 2: vratar + 2 mala vrata; ekipe zamenjajo igrišči po vsaki seriji"],
} satisfies Diagram;

const brez = { principi: [] as string[], progresija: [] as string[], regresija: [] as string[] };
const skupno = {
  sklop: "Priprave · T2 – različica B",
  ura: "po urniku",
  trajanje: 90,
  lokacija: "Igrišče 65 × 30 m",
  vreme: "Zima – predvidoma hladno",
  igralci: "31 igralcev: 28 v polju + 3 vratarji (skupine 8 / 8 / 8 / 7)",
};

const ogrevanje = (naslov: string, cilj: string, potek: string[]) => ({
  st: 0, del: "uvodni" as const, naslov, zacetek: "0'", konec: "12'", cilj,
  prostor: "Dve polovici 31 × 30 m (skupini 1 + 2 levo, 3 + 4 desno).",
  igralci: "28 igralcev z žogami; 3 vratarji s trenerjem vratarjev.",
  oprema: ["28 žog", "Stožci"],
  potek: [...potek, "Preventivno ogrevanje: nordijski upogib 1 × 5, kopenhagenska opora 2 × 12 s, enonožni doskok 2 × 5."],
  pravila: ["Hitrost do 80 %."],
  poudarki: ["Glava gor pred vsakim sprejemom."],
  ...brez,
  povezavaSTekmo: "Orientacija pred sprejemom je rdeča nit tedna.",
});

export const treningiT2B: Trening[] = [
  // ───────────────────────────── PON 18. 1. ─────────────────────────────
  {
    ...skupno,
    id: "rezerva-2027-01-18-b",
    datum: "Ponedeljek, 18. 1. 2027 (T2-B1, predlog – različica B)",
    prioriteta: 2,
    tema: "Podporni koti in ohranjanje posesti: dve uporabni rešitvi za igralca z žogo",
    ciljTreninga: "Igralec z žogo ima vedno vsaj dve uporabni rešitvi; po podaji igralec spremeni kot podpore.",
    problem: "Igralec z žogo nima dveh uporabnih rešitev; igralci brez žoge se skrivajo za nasprotnikom in po podaji obstanejo.",
    predpostavke: ["Pot B: drugi teden brez maksimalnih testov.", "Če je ponedeljkova prisotnost nepopolna, zmanjšaj število serij – ne kakovosti."],
    posebnosti: ["Ciljni RPE 5 · sRPE ≈ 450 AU.", "Pri bolečini ali slabem počutju igralec ne nadaljuje intenzivne naloge."],
    ucniIzidi: {
      kaj: "Pred sprejemom preveriti prostor in položaj nasprotnika.",
      odlocitev: "Po podaji se vsaj enkrat premakniti v nov podporni kot – ne ostati za nasprotnikom.",
      prenos: "V igri 7v7 pravočasna podpora v ≥ 6 od 10 opazovanih situacij (interni učni cilj).",
    },
    vaje: st([
      ogrevanje("Dinamično ogrevanje z žogo in orientacija", "Segreti telo z vodenjem, spremembami smeri in orientacijo pred sprejemom.", ["Vodenje s spremembami smeri na znak (4 min).", "Pari: podaja, pogled čez ramo, sprejem v prostor (3 min)."]),
      {
        st: 0, del: "uvodni", naslov: "Tehnični trikotniki: podaj in se premakni v novo linijo", zacetek: "12'", konec: "27'",
        cilj: "Sprejem z odprto držo in premik na naslednjo prosto pozicijo po podaji.",
        prostor: "8 trikotnikov s stranico 9 m (4 zgoraj, 4 spodaj).",
        igralci: "4 skupine po 7 v polju (2 trikotnika: 4 + 3) = 28; vratarji s trenerjem vratarjev.",
        oprema: ["24 stožcev", "8 žog"],
        potek: ["Podaja po tleh, sprejem z zadnjo nogo, po podaji tek na naslednjo prosto pozicijo (2 × 3 min, menjava smeri).", "Dva dotika (2 × 3 min).", "Med serijami 40 s odmora."],
        pravila: ["Podaja po tleh.", "Nihče ne teče za žogo – vedno v prazno linijo."],
        poudarki: ["Odprta drža pred sprejemom.", "Premik takoj, ko žoga zapusti nogo."],
        principi: ["N3", "N6"],
        progresija: ["Dva dotika, nato en dotik za igralca, ki je ravnokar prišel."], regresija: ["Brez omejitve dotikov."],
        intervali: "4 × 3 min / 40 s",
        merila: ["Žoga kroži ≥ 60 s brez napake pri dveh dotikih"],
        povezavaSTekmo: "Premik po podaji ustvari nov podporni kot.",
        diagram: D_TRIKOTNIKI8,
      },
      {
        st: 0, del: "glavni", naslov: "Posest 4v2 + menjalec: podaja mimo sence", zacetek: "27'", konec: "47'",
        cilj: "Najti podajo mimo branilčeve sence in po podaji ponuditi nov kot.",
        prostor: "4 mreže 12 × 12 m na zgornji polovici; spodnja polovica za vratarje in gol.",
        igralci: "4 × 7 (4 obodni + 2 branilca + 1 menjalec) = 28; vratarji s trenerjem vratarjev.",
        oprema: ["16 stožcev", "8 žog", "Ovratnice"],
        potek: ["Postavitev (2 min).", "4 serije po 3 min, 1 min odmora z menjavo branilcev.", "Menjalec vsakih 40 s zamenja branilca, ki je dlje v sredini – brez vrste in brez čakanja."],
        pravila: ["2 dotika.", "Podaja med branilcema = točka.", "Obodni se premika po svoji stranici."],
        poudarki: ["Poglej, kje je senca, preden dobiš žogo.", "Po podaji pomik po stranici za kot."],
        principi: ["N3", "N6"],
        progresija: ["1 dotik za podajo med branilcema."], regresija: ["Mreža 14 × 14 m."],
        intervali: "4 × 3 min / 1 min",
        rotacije: "Branilca in menjalec se zamenjajo po vsaki seriji.",
        merila: ["≥ 4 podaje med branilcema na serijo", "Uspešen izhod iz pritiska ≥ 6 od 10 posesti"],
        povezavaSTekmo: "Podaja mimo sence je prva podaja skozi presing nasprotnika.",
        diagram: D_4V2,
      },
      {
        st: 0, del: "glavni", naslov: "Posest 6v6 + 2 nevtralna v dveh poljih: tretji igralec in podpora", zacetek: "47'", konec: "67'",
        cilj: "Podpora za žogo in tretji igralec: posest z vsaj eno podajo naprej in eno spremembo strani.",
        prostor: "2 polji 31 × 20 m; pas med poljema za vratarje.",
        igralci: "2 × (6v6 + 2 nevtralna) = 28; vratarji s trenerjem vratarjev.",
        oprema: ["Ovratnice", "12 žog", "Stožci"],
        potek: ["4 serije po 3 min, 1 min odmora (2 min za postavitev).", "Točka: 6 zaporednih podaj, med njimi vsaj ena naprej in ena sprememba strani.", "Nevtralna menjaj po 2 serijah."],
        pravila: ["Nevtralna 2 dotika.", "Brez drsečih startov."],
        poudarki: ["Ne skrivaj se za nasprotnikom – vidi žogo.", "Tretji igralec: ko vidiš, da bo podaja šla soigralcu, se ponudi za njim."],
        principi: ["N5", "N6", "N4"],
        progresija: ["Sprememba strani mora iti prek nevtralnega na nasprotni strani."], regresija: ["5 podaj, brez zahteve podaje naprej."],
        intervali: "4 × 3 min / 1 min",
        merila: ["≥ 2 točki na ekipo na serijo", "Igralec z žogo ima 2 rešitvi ≥ 6 od 10 opazovanih situacij"],
        povezavaSTekmo: "Posest s širino in globino v 1-4-3-3.",
        diagram: D_PODPORA,
      },
      {
        st: 0, del: "glavni", naslov: "Igra 7v7: podaja – premik – podpora", zacetek: "67'", konec: "83'",
        cilj: "Prenos v igro z goli: zaporedje podaja – premik – podpora.",
        prostor: "2 igrišči 32 × 30 m.",
        igralci: "Igrišče 1: 7v7 + 2 vratarja; igrišče 2: 7v7 + vratar + 2 mala vrata = 31.",
        oprema: ["2 gola 5 × 2 m", "2 mala vrata", "Ovratnice", "12 žog"],
        potek: ["3 serije po 4 min, 1 min 30 s odmora (+ 1 min postavitev).", "Dodatna točka, ko igralec po podaji dobi žogo nazaj v novem kotu.", "Trener ustavi igro le ob ponavljajočem se problemu."],
        pravila: ["Brez drsečih startov.", "Igrišče 2: na mala vrata samo z vodenjem."],
        poudarki: ["Razdalje med linijami 8–12 m.", "Krilo drži širino, vezisti ponujajo podporo."],
        principi: ["N5", "N6"],
        progresija: ["Gol šteje 2, če je bil pred njim tretji igralec."], regresija: ["Brez dodatne točke, le opazovanje."],
        intervali: "3 × 4 min / 1 min 30 s",
        merila: ["Pravočasna podpora ≥ 6 od 10 opazovanih situacij"],
        povezavaSTekmo: "Igralec, ki se po podaji ponovno ponudi, ohrani posest ekipe.",
        diagram: { ...D_IGRA, naslov: "Igra 7v7 – 2 igrišči 32 × 30 m (točka za podajo, premik in ponovni sprejem)", legenda: ["Dodatna točka: igralec po podaji dobi žogo nazaj v novem kotu", "Igrišče 2: vratar + 2 mala vrata"] },
      },
      { ...umirjanje("83'", "90'", "Koliko rešitev je imel soigralec z žogo, ko si mu podal?"), zacetek: "83'" },
    ]),
    vratarji: ["0'–27': s trenerjem vratarjev (lovljenje, padci na mehko, igra z nogo).", "27'–67': na spodnji polovici oziroma pasu med poljema – podaje z nogo pod pritiskom.", "67'–83': v golih igrišč 1 in 2."],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Vsaka glavna vaja nagrajuje dve rešitvi za igralca z žogo." },
      { kriterij: "Reprezentativnost igre", cilj: "7v7 z goli." },
      { kriterij: "Intenzivnost", cilj: "Zmerna (RPE ≈ 5)." },
      { kriterij: "Aktivni čas igralcev", cilj: "Menjalec v 4v2 – ni vrste." },
      { kriterij: "Število ponovitev", cilj: "Vsak ≥ 120 podaj." },
      { kriterij: "Kakovost odločanja", cilj: "Podaja mimo sence." },
      { kriterij: "Individualna vključenost", cilj: "Vsak je bil branilec v 4v2." },
      { kriterij: "Prenos v tekmo", cilj: "6 od 10 opazovanih situacij." },
    ],
  },

  // ───────────────────────────── TOR 19. 1. ─────────────────────────────
  {
    ...skupno,
    id: "rezerva-2027-01-19-b",
    datum: "Torek, 19. 1. 2027 (T2-B2, predlog – različica B)",
    prioriteta: 2,
    tema: "Aerobna vzdržljivost skozi posest: oblika ekipe in kakovost tudi ob utrujenosti",
    ciljTreninga: "Vzdrževati tehnično in taktično kakovost skozi daljše intervale – vzdržljivost skozi nogometno nalogo, ne nekontrolirano tekanje.",
    problem: "Ob utrujenosti razpade oblika ekipe: razdalje se povečajo, podaje in sprejemi postanejo nenatančni, reakcija po izgubi zamuja.",
    predpostavke: ["Dan po ponedeljku – odziv posameznikov na ponedeljek vpliva na torek.", "Trajanja intervalov ne podaljšuj samodejno; prilagodi po RPE."],
    posebnosti: ["Ciljni RPE 6 · sRPE ≈ 540 AU.", "RPE zbiraj ≈ 10 min po treningu skupaj s trajanjem.", "Če kakovost v zadnjih serijah močno pade, skrajšaj interval ali dodaj odmor."],
    ucniIzidi: {
      kaj: "Ohraniti uporabne razdalje med soigralci skozi celotno serijo.",
      odlocitev: "Po izgubi žoge: blizu žoge 5 s skupnega pritiska, daleč od žoge takojšnja reorganizacija.",
      prenos: "Število napačnih sprejemov v zadnji seriji ni večje od prve (trener šteje na enem polju).",
    },
    vaje: st([
      ogrevanje("Ogrevanje: mobilnost, koordinacija in žoga", "Pripraviti telo na daljše intervale.", ["Mobilnost kolkov in gležnjev v gibanju (4 min).", "Koordinacija z žogo: vodenje s spremembo ritma (3 min)."]),
      {
        st: 0, del: "uvodni", naslov: "Romb s premikom", zacetek: "12'", konec: "27'",
        cilj: "Podajanje po tleh in sprejem stran od namišljenega pritiska z nadzorovanim tempom.",
        prostor: "7 rombov z diagonalo 12 m (razdalje 10–14 m po kakovosti skupine).",
        igralci: "7 × 4 = 28; vratarji s trenerjem vratarjev.",
        oprema: ["28 stožcev", "7 žog"],
        potek: ["Razlaga (3 min).", "3 serije po 3 min, 1 min odmora.", "Po podaji igralec teče v vogal, ki ga je zapustil prejemnik; v vsaki seriji druga smer."],
        pravila: ["2 dotika.", "Sprejem z zadnjo nogo."],
        poudarki: ["Tempo nadzorovan – kakovost pred hitrostjo."],
        principi: ["N6"],
        progresija: ["Razdalja 14 m, podaja z zunanjim delom stopala."], regresija: ["Razdalja 10 m."],
        intervali: "3 × 3 min / 1 min",
        merila: ["≤ 2 napaki sprejema na serijo na romb"],
        povezavaSTekmo: "Sprejem stran od pritiska.",
        diagram: D_ROMB,
      },
      {
        st: 0, del: "glavni", naslov: "Posest 6v6 + 2 nevtralna – intervali po 3 min", zacetek: "27'", konec: "49'",
        cilj: "Aerobna obremenitev skozi posest z ohranjanjem razdalj.",
        prostor: "2 polji 31 × 22 m (namesto enega polja z vrsto – vsi igrajo).",
        igralci: "2 × (6v6 + 2 nevtralna) = 28; vratarji s trenerjem vratarjev na pasu med poljema.",
        oprema: ["Ovratnice", "12 žog"],
        potek: ["Postavitev (3 min).", "5 serij po 3 min, 1 min odmora.", "Točka: 8 zaporednih podaj; po izgubi 5 s pritiska najbližjih treh."],
        pravila: ["Nevtralna 2 dotika, menjava po vsaki seriji.", "Brez drsečih startov."],
        poudarki: ["Razdalje 8–12 m tudi v zadnji minuti.", "Utrujenost ni izgovor za podajo po zraku."],
        principi: ["N5", "N6", "PO2"],
        progresija: ["Zadnji 2 seriji 2 dotika za vse."], regresija: ["4 serije namesto 5."],
        intervali: "5 × 3 min / 1 min",
        merila: ["Napačni sprejemi v 5. seriji ≤ kot v 1. (šteje trener)", "Reakcija v 5 s ≥ 6 od 10 izgub"],
        povezavaSTekmo: "Kakovost v zadnjih minutah polčasa.",
        diagram: D_POSEST22,
      },
      {
        st: 0, del: "glavni", naslov: "Posest z dvema conama in prenosom", zacetek: "49'", konec: "69'",
        cilj: "Po 4–5 podajah prenesti žogo v drugo cono – kakovost odločitve, ne razdalja teka.",
        prostor: "2 polji 31 × 30 m, vsako razdeljeno na 2 coni.",
        igralci: "2 × (6v6 + 2 jokerja) = 28; vratarji na srednjem pasu.",
        oprema: ["Ovratnice", "Stožci", "12 žog"],
        potek: ["4 serije po 3 min, 1 min 30 s odmora (+ 2 min postavitev).", "Po 4–5 podajah v coni podaja v drugo cono = točka; ekipa sledi z največ 4 igralci.", "Branilci v drugi coni začnejo pritiskati šele po prenosu."],
        pravila: ["Jokerja 2 dotika.", "V coni brez žoge pred prenosom največ 2 igralca ekipe v posesti."],
        poudarki: ["Prenos, ko se cona zapre – ne prej in ne prepozno."],
        principi: ["N2", "N5", "N6"],
        progresija: ["Prenos po 3 podajah, ekipa sledi z vsemi."], regresija: ["Prenos po 6 podajah."],
        intervali: "4 × 3 min / 1 min 30 s",
        merila: ["≥ 3 prenosi na ekipo na serijo", "Prenos v zaprto cono ≤ 1 na serijo"],
        povezavaSTekmo: "Privabi na eno stran in prenesi igro (N2, N5).",
        diagram: { ...D_DVE_CONI, naslov: "Posest z dvema conama – 2 polji 31 × 30 m (prenos po 4–5 podajah)", legenda: ["Točka: po 4–5 podajah v coni A podaja v cono B; ekipa sledi z največ 4 igralci", "Jokerja na mejni črti con; vratarji na srednjem pasu s trenerjem vratarjev"] },
      },
      {
        st: 0, del: "glavni", naslov: "Igra 7v7: posest in prehod (5 s pritiska blizu žoge)", zacetek: "69'", konec: "83'",
        cilj: "Prenos v igro: po izgubi bližnji pritiskajo 5 s, oddaljeni se reorganizirajo – brez slepega šprinta vseh.",
        prostor: "2 igrišči 32 × 30 m.",
        igralci: "Igrišče 1: 7v7 + 2 vratarja; igrišče 2: 7v7 + vratar + 2 mala vrata = 31.",
        oprema: ["2 gola", "2 mala vrata", "Ovratnice", "12 žog"],
        potek: ["3 serije po 4 min, 1 min odmora.", "Osvojena žoga v 5 s po izgubi = 1 točka.", "Ekipe zamenjajo igrišči po vsaki seriji."],
        pravila: ["Brez drsečih startov."],
        poudarki: ["Kdo je blizu, pritiska; kdo je daleč, zapre sredino."],
        principi: ["PO2", "PO3", "N5"],
        progresija: ["Gol po osvojeni žogi v 5 s šteje 2."], regresija: ["Pritisk 4 s."],
        intervali: "3 × 4 min / 1 min",
        merila: ["Usklajen odziv po izgubi ≥ 6 od 10 izgub"],
        povezavaSTekmo: "Protipritisk 5 s ali umik (PO2/PO3).",
        diagram: { ...D_IGRA, naslov: "Igra 7v7 – 2 igrišči 32 × 30 m (po izgubi 5 s pritiska blizu žoge)", legenda: ["Osvojena žoga v 5 s po izgubi = 1 točka", "Oddaljeni ne šprintajo k žogi, zapirajo sredino", "Igrišče 2: vratar + 2 mala vrata"] },
      },
      { ...umirjanje("83'", "90'", "Kdaj si se po izgubi umaknil namesto pritiskal – in zakaj?"), zacetek: "83'" },
    ]),
    vratarji: ["0'–27': s trenerjem vratarjev.", "27'–69': pas med poljema – podaje z nogo na 20–30 m, sprejem pod pritiskom.", "69'–83': v golih igrišč 1 in 2."],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Vzdržljivost skozi posest, ne tek brez žoge." },
      { kriterij: "Reprezentativnost igre", cilj: "Vse glavne vaje z nasprotnikom." },
      { kriterij: "Intenzivnost", cilj: "Zmerna do višja (RPE ≈ 6)." },
      { kriterij: "Aktivni čas igralcev", cilj: "Dve polji – vsi igrajo." },
      { kriterij: "Število ponovitev", cilj: "≥ 40 min igre z žogo." },
      { kriterij: "Kakovost odločanja", cilj: "Prenos v pravem trenutku." },
      { kriterij: "Individualna vključenost", cilj: "RPE in trajanje za vsako številko." },
      { kriterij: "Prenos v tekmo", cilj: "Kakovost zadnje serije = prve." },
    ],
  },

  // ───────────────────────────── ČET 21. 1. ─────────────────────────────
  {
    ...skupno,
    id: "rezerva-2027-01-21-b",
    datum: "Četrtek, 21. 1. 2027 (T2-B3, predlog – različica B)",
    prioriteta: 1,
    tema: "Izgradnja napada iz prve linije (1-4-3-3): varna prva podaja in povezava z vezno linijo",
    ciljTreninga: "Prva linija ustvari varno prvo podajo in povezavo z vezno linijo; vratar in centralna branilca ne igrajo na silo skozi zaprto sredino.",
    problem: "Prva linija igra na silo skozi zaprto sredino; vezisti stojijo v isti podajni liniji, zato je edina rešitev dolga žoga.",
    predpostavke: ["Za vaje z vratarjem je potrebna njegova razpoložljivost; sicer začetek pri centralnem branilcu in označena ciljna vrata.", "Pritisk stopnjuj – najprej pasiven, nato usmerjen."],
    posebnosti: ["Ciljni RPE 6 · sRPE ≈ 540 AU (odločanje pod pritiskom, brez maksimalnih tekov).", "Upoštevaj obremenitev vratarjev in rotiraj vloge."],
    ucniIzidi: {
      kaj: "Centralna branilca ustvarita širino in kot za sprejem; vezisti v različnih višinah.",
      odlocitev: "Prepoznati, kdaj igrati skozi sredino in kdaj prek zunanjega branilca.",
      prenos: "Kontrolirani izhodi iz prve cone ≥ 5 od 8 začetkov; prisiljene dolge žoge zapisane.",
    },
    vaje: st([
      ogrevanje("Ogrevanje: sprejem v odprto držo in podaja v naslednjo linijo", "Pripraviti sprejem z odprto držo in podajo v naslednjo linijo.", ["Trojke v liniji (10 m): sredinski sprejme odprto in poda naprej (4 min).", "Pogled čez ramo pred vsakim sprejemom (3 min)."]),
      {
        st: 0, del: "uvodni", naslov: "Vzorec izgradnje 1-4-3-3 brez nasprotnika, nato pasivni pritisk", zacetek: "12'", konec: "27'",
        cilj: "Zaporedje vratar – centralni branilec – vezist ali zunanji branilec – krilo; vsak sprejem po pogledu.",
        prostor: "2 polovici 32 × 30 m, gol na čelni strani.",
        igralci: "2 × (vratar + 10) = 22; 8 presingarjev (4 na polovico) od 5. min; tretji vratar s trenerjem vratarjev = 31.",
        oprema: ["2 gola", "Stožci za začetne položaje", "12 žog"],
        potek: ["Brez nasprotnika: 3 različna zaporedja (prek 6, prek 2/3, prek 8/10), vsako 5-krat (5 min).", "Pasivni pritisk 4 igralcev, usmerjajo na eno stran (5 min).", "Pritisk 60 %, presingarji se zamenjajo z eno linijo (5 min)."],
        pravila: ["Žoga začne vedno pri vratarju.", "Brez dolge žoge."],
        poudarki: ["Centralna branilca široko, do roba kazenskega prostora.", "6, 8 in 10 v treh različnih višinah."],
        principi: ["N1", "N3", "N5"],
        progresija: ["Presingarji izberejo, katero stran zaprejo."], regresija: ["Samo 2 zaporedji."],
        intervali: "3 × 5 min",
        rotacije: "Po 10 min presingarji zamenjajo napadalno linijo.",
        merila: ["Vsak sprejem s pogledom ≥ 8 od 10 (opazovana dva igralca)"],
        povezavaSTekmo: "Izhod iz prve linije v modelu igre (gradnja napada).",
        diagram: D_VZOREC,
      },
      {
        st: 0, del: "glavni", naslov: "Izhod 6v4 iz prve cone do ciljnih igralcev", zacetek: "27'", konec: "47'",
        cilj: "Kontroliran prenos žoge iz prve cone do ciljnega igralca proti usmerjenemu pritisku.",
        prostor: "2 polji: prva cona 20 × 30 m + ciljna cona 12 × 30 m.",
        igralci: "2 × (vratar + 5 proti 4 + 3 ciljni) = 26; ob strani 4 igralci + tretji vratar (dolge podaje) = 31.",
        oprema: ["2 gola", "Stožci", "12 žog", "Ovratnice"],
        potek: ["4 serije po 3 min, 90 s odmora (+ 2 min postavitev).", "Točka: kontroliran sprejem ciljnega igralca z obratom.", "Branilci osvojijo žogo = napad na gol v 6 s.", "Po vsaki seriji 4 igralci od strani zamenjajo branilce."],
        pravila: ["Branilci pritiskajo z usmerjanjem na eno stran.", "Ciljni igralci ne zapustijo ciljne cone."],
        poudarki: ["Ko je sredina zaprta, igraj prek zunanjega branilca.", "Ciljni igralec se ponudi med branilcema."],
        principi: ["N1", "N4", "N5", "O2"],
        progresija: ["5 branilcev (6v5)."], regresija: ["3 branilci (6v3)."],
        intervali: "4 × 3 min / 90 s",
        rotacije: "Vloge se zamenjajo, da igralci razumejo pritisk in izhod.",
        merila: ["Kontroliran izhod ≥ 5 od 8 začetkov", "Prisiljene dolge žoge ≤ 2 na serijo"],
        povezavaSTekmo: "Izhod proti visokemu pritisku nasprotnika.",
        diagram: D_6V4,
      },
      {
        st: 0, del: "glavni", naslov: "Izgradnja 8v6 od vratarja na 2 mala vrata", zacetek: "47'", konec: "69'",
        cilj: "Graditi napad od vratarja proti organizirani obrambi in izbrati sredino ali krilo.",
        prostor: "2 polji 32 × 30 m: velik gol + 2 mala vrata na drugi strani.",
        igralci: "2 × (vratar + 7 proti 6) = 28; 2 igralca + tretji vratar ob strani, menjava po vsaki seriji = 31.",
        oprema: ["2 gola", "4 mala vrata", "Ovratnice", "12 žog"],
        potek: ["4 serije po 4 min, 90 s odmora.", "Napad: gol na mala vrata samo z vodenjem.", "Branilci osvojijo žogo = napad na velik gol v 8 s.", "Skupina ob strani: kratka tehnična naloga (podaje z nogo z vratarjem), ne kondicijski tek."],
        pravila: ["Vsak napad začne vratar.", "Brez drsečih startov."],
        poudarki: ["Ne igraj na silo skozi sredino – prenesi na drugo stran.", "6 se ponudi med prvo in drugo linijo nasprotnika."],
        principi: ["N1", "N2", "N4", "N5"],
        progresija: ["8v7."], regresija: ["8v5."],
        intervali: "4 × 4 min / 90 s",
        merila: ["Napad do malih vrat ≥ 4 na serijo", "Izgube v prvi tretjini ≤ 2 na serijo"],
        povezavaSTekmo: "Gradnja proti srednjemu bloku.",
        diagram: D_8V6,
      },
      {
        st: 0, del: "glavni", naslov: "Usmerjena igra 7v7: kontroliran prehod v srednjo tretjino", zacetek: "69'", konec: "83'",
        cilj: "Prenos v igro: kontroliran prehod iz prve v srednjo tretjino z igralcem, obrnjenim proti igri.",
        prostor: "2 igrišči 32 × 30 m, tretjine po 10,7 m.",
        igralci: "Igrišče 1: 7v7 + 2 vratarja; igrišče 2: 7v7 + vratar + 2 mala vrata = 31.",
        oprema: ["2 gola", "2 mala vrata", "Stožci za tretjine", "Ovratnice"],
        potek: ["3 serije po 4 min, 1 min odmora.", "Točka: sprejem v srednji tretjini z obratom; gol po tem = 2.", "Prisiljena dolga žoga iz prve tretjine = 0."],
        pravila: ["Začetek vedno pri vratarju (brez vratarja: pri branilcu, jasno označeno)."],
        poudarki: ["Varna rešitev pred kratko na vsako ceno."],
        principi: ["N1", "N4", "N5"],
        progresija: ["Nasprotnik sme pritiskati s 4 igralci v prvi tretjini."], regresija: ["Pritisk le 2 igralca."],
        intervali: "3 × 4 min / 1 min",
        merila: ["≥ 3 kontrolirani prehodi na ekipo na serijo"],
        povezavaSTekmo: "Kontroliran prehod v srednjo tretjino = začetek napada.",
        diagram: D_TRETJINE,
      },
      { ...umirjanje("83'", "90'", "Kdaj si izbral zunanjega branilca namesto sredine – kaj si videl?"), zacetek: "83'" },
    ]),
    vratarji: ["0'–12': s trenerjem vratarjev.", "12'–69': začetek vsakega napada; tretji vratar rotira (ob strani – dolge podaje).", "69'–83': v golih igrišč 1 in 2."],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Vse vaje začnejo v prvi liniji." },
      { kriterij: "Reprezentativnost igre", cilj: "6v4, 8v6 in 7v7 z vratarjem." },
      { kriterij: "Intenzivnost", cilj: "Zmerna do višja (RPE ≈ 6)." },
      { kriterij: "Aktivni čas igralcev", cilj: "Skupina ob strani ima tehnično nalogo." },
      { kriterij: "Število ponovitev", cilj: "≥ 30 začetkov izgradnje na ekipo." },
      { kriterij: "Kakovost odločanja", cilj: "Sredina ali krilo glede na pritisk." },
      { kriterij: "Individualna vključenost", cilj: "Vsak je bil branilec v 6v4." },
      { kriterij: "Prenos v tekmo", cilj: "Kontrolirani izhodi ≥ 5 od 8." },
    ],
  },

  // ───────────────────────────── SOB 23. 1. ─────────────────────────────
  {
    ...skupno,
    id: "rezerva-2027-01-23-b",
    datum: "Sobota, 23. 1. 2027 (T2-B4, predlog – različica B; potrjena tekma nadomesti enoto)",
    prioriteta: 1,
    tema: "Prenos v igro in opazovanje: širina, napredovanje ali posest, odziv po izgubi",
    ciljTreninga: "Prenesti podporne kote, posest in izgradnjo v odprto igro in opazovati, kaj se prenese brez trenerjevega posredovanja.",
    problem: "Ali se podporni koti, ohranjanje posesti in izgradnja prenesejo v igro, ko trener ne posega?",
    predpostavke: ["Če je potrjena prijateljska tekma, ta nadomesti enoto – ne izvajaj obeh.", "Opazovanje po številkah; primerjava s 1. tednom, brez javnega razvrščanja."],
    posebnosti: ["Ciljni RPE 6 · sRPE ≈ 540 AU.", "Pri tekmi upoštevaj dejanske minute; igralci z veliko minutami ne dobijo dodatne enote."],
    ucniIzidi: {
      kaj: "Po pridobljeni žogi vzpostaviti širino in globino.",
      odlocitev: "Prepoznati trenutek za napredovanje ali ohranitev posesti.",
      prenos: "Opazovalni list (5 točk) primerjan s 1. tednom – zapis napredka po ekipah.",
    },
    vaje: st([
      ogrevanje("Ogrevanje z žogo in dinamična priprava", "Pripraviti telo na igro.", ["Pari: podaje v gibanju (4 min).", "Kratki pospeški 10 m do 80 % (3 min)."]),
      {
        st: 0, del: "uvodni", naslov: "Tretji igralec v trikotniku", zacetek: "12'", konec: "25'",
        cilj: "Časovna usklajenost: A poda B, B odloži C, C igra naprej – z zaznavanjem, ne na pamet.",
        prostor: "7 trikotnikov s stranico 9 m.",
        igralci: "7 × (3 + pasivni branilec) = 28; vratarji s trenerjem vratarjev.",
        oprema: ["21 stožcev", "7 žog", "Ovratnice"],
        potek: ["Brez branilca (4 min).", "Pasivni branilec zapira podajo A–C – C izbere stran sprejema (6 min).", "Menjava vlog po 5 ponovitvah; 2 min za vodo in prehod."],
        pravila: ["2 dotika.", "C se odkrije šele, ko B sprejema."],
        poudarki: ["Tretji igralec se ponudi takrat, ko B dobi žogo – ne prej."],
        principi: ["N4", "N6"],
        progresija: ["Branilec na 70 %."], regresija: ["Brez branilca."],
        intervali: "4 + 6 min",
        merila: ["Pravočasen odkritje C ≥ 7 od 10"],
        povezavaSTekmo: "Kombinacija s tretjim igralcem preskoči linijo.",
        diagram: D_TRETJI,
      },
      {
        st: 0, del: "glavni", naslov: "Igralna oblika 7v7 s ciljnima conama", zacetek: "25'", konec: "45'",
        cilj: "Po vsaj treh podajah kontroliran sprejem v ciljni coni.",
        prostor: "2 igrišči 32 × 30 m s ciljnima conama po 4 m.",
        igralci: "2 × 7v7 = 28; vratarji s trenerjem vratarjev (v zadnji seriji ciljna igralca na igrišču 1).",
        oprema: ["Stožci", "Ovratnice", "12 žog"],
        potek: ["4 serije po 4 min, 1 min odmora.", "Točka: po vsaj 3 podajah kontroliran sprejem ob vteku v ciljno cono.", "Ekipe zamenjajo nasprotnika po 2 serijah."],
        pravila: ["V ciljni coni ne sme čakati nihče."],
        poudarki: ["Širina takoj po osvojeni žogi.", "Napreduj, ko je linija odprta, sicer drži posest."],
        principi: ["N5", "N6", "N8"],
        progresija: ["Točka velja le, če ciljni igralec poda nazaj soigralcu v podpori."], regresija: ["2 podaji."],
        intervali: "4 × 4 min / 1 min",
        merila: ["≥ 3 točke na ekipo na serijo"],
        povezavaSTekmo: "Napredovanje v prostor za linijo.",
        diagram: D_CILJNE,
      },
      {
        st: 0, del: "glavni", naslov: "Glavna igra 7v7 z vratarji (opazovanje)", zacetek: "45'", konec: "70'",
        cilj: "Igra s čim manj prekinitvami; trener opazuje, ne vodi vsake odločitve.",
        prostor: "2 igrišči 32 × 30 m.",
        igralci: "Igrišče 1: 7v7 + 2 vratarja; igrišče 2: 7v7 + vratar + 2 mala vrata = 31.",
        oprema: ["2 gola", "2 mala vrata", "Opazovalni listi (po številkah)", "Ovratnice"],
        potek: ["3 serije po 6 min, 2 min odmora (+ 3 min postavitev).", "Vsak trener opazuje eno ekipo po listu: pogled pred sprejemom, kot podpore, širina/globina, kontroliran izhod, odziv po izgubi."],
        pravila: ["Prosta igra.", "Brez drsečih startov."],
        poudarki: ["V odmoru ena pohvala in en popravek."],
        principi: ["N5", "N6", "PO2"],
        progresija: [], regresija: ["Serije po 5 min."],
        intervali: "3 × 6 min / 2 min",
        vloge: "Trener vratarjev opazuje začetek napada pri vratarjih.",
        merila: ["List izpolnjen za vse 4 ekipe", "Primerjava s 1. tednom zapisana"],
        povezavaSTekmo: "Kaj se prenese brez trenerja – izhodišče za T3.",
        diagram: D_IGRA,
      },
      {
        st: 0, del: "glavni", naslov: "Prosta igra z individualnim opazovalnim ciljem", zacetek: "70'", konec: "83'",
        cilj: "Brez dodatnih točk in omejitev; vsak igralec ima en svoj cilj.",
        prostor: "2 igrišči 32 × 30 m.",
        igralci: "Isti razpored kot glavna igra = 31.",
        oprema: ["Kartice s ciljem po številkah"],
        potek: ["Vsak igralec pred začetkom izve en cilj (npr. pogled pred sprejemom ali kot podpore po podaji).", "2 seriji po 6 min, 1 min odmora."],
        pravila: ["Brez dodatnih pravil."],
        poudarki: ["Po igri vsak sam oceni svoj cilj (da / delno / ne)."],
        ...brez,
        intervali: "2 × 6 min / 1 min",
        merila: ["Samoocena oddana od vseh"],
        povezavaSTekmo: "Igralec prevzame odgovornost za svoj napredek.",
      },
      { ...umirjanje("83'", "90'", "Kaj od tedna (podpora, posest, izgradnja) se je danes v igri pokazalo samo od sebe?"), zacetek: "83'" },
    ]),
    vratarji: ["0'–25': s trenerjem vratarjev.", "25'–45': s trenerjem vratarjev, v zadnji seriji ciljna igralca.", "45'–83': v golih; tretji vratar se menja po vsaki seriji."],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Opazovanje 5 točk iz tedna." },
      { kriterij: "Reprezentativnost igre", cilj: "Igra 7v7 z vratarji." },
      { kriterij: "Intenzivnost", cilj: "Zmerna do višja (RPE ≈ 6)." },
      { kriterij: "Aktivni čas igralcev", cilj: "Vsi igrajo ves čas." },
      { kriterij: "Število ponovitev", cilj: "≥ 50 min igre." },
      { kriterij: "Kakovost odločanja", cilj: "Napredovanje ali posest." },
      { kriterij: "Individualna vključenost", cilj: "Individualni cilj za vsako številko." },
      { kriterij: "Prenos v tekmo", cilj: "Primerjava s 1. tednom." },
    ],
  },
];

/** Trije skupni učni poudarki tedna (veljajo za vse 4 enote). */
export const T2B_POUDARKI = [
  "Pred sprejemom preveri prostor in nasprotnika.",
  "Po podaji spremeni kot podpore ali zapolni novo linijo.",
  "Ekipa ohranja širino in globino in ne zgošča vseh igralcev okoli žoge.",
];

/** Kontrolni seznam trenerja pred vsako enoto. */
export const T2B_KONTROLNI = [
  "Upoštevano je dejansko število prisotnih igralcev.",
  "Razporeditev 8 / 8 / 8 / 7 je prilagojena dejanski prisotnosti.",
  "Prostor in varnostni odmiki so preverjeni (največ 2 igralni polji hkrati).",
  "Če je na voljo le en polni gol, ni dveh sočasnih zaključnih postaj (drugo igrišče: mala vrata ali ciljna linija).",
  "Sobotna tekma nadomesti sobotni trening.",
  "Obremenitev je prilagojena odzivu posameznikov.",
  "Po enoti so zabeleženi prisotnost, trajanje, RPE in glavna ugotovitev.",
];

/** Vrstice evidenčnega lista: [ključ, dan]. */
export const T2B_EVIDENCA: [string, string][] = [
  ["pon", "Ponedeljek 18. 1."],
  ["tor", "Torek 19. 1."],
  ["cet", "Četrtek 21. 1."],
  ["sob", "Sobota 23. 1. / tekma"],
];

export const T2B_EVIDENCA_OPOMBA = "RPE × trajanje je preprost kazalnik notranje obremenitve enote – ni diagnoza, ne napoved poškodbe in ne nadomešča presoje trenerja ali zdravstvenega strokovnjaka.";
