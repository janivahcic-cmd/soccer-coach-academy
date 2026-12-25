// T1 – različica B (11.–17. 1. 2027): prvi teden brez maksimalnih testov.
// Pon / Tor / Čet / Sob, 4 enote po 90 min, nizka do zmerna obremenitev, 31 igralcev (28 + 3 vratarji), igrišče 65 × 30 m.
// Vsaka enota ima glavni problem in tri učne izide; po treningu ocena 1–3.
// Različica A (z IFT in testi hitrosti) ostane v lib/teden-t1.ts – trener izbere eno.
// Brez imen igralcev.
import type { Diagram, Trening, Vaja } from "./treningi.ts";
import { V_OGREVANJE_TEST, V_IFT, D_RONDO4 } from "./teden-t1.ts";

export const T1B_POGOJI = {
  igralci: "31 igralcev: 28 v polju + 3 vratarji · skupine 8 / 8 / 8 / 7 (prve tri z vratarjem)",
  igrisce: "65 × 30 m (ena ploskev; 2 prenosna gola 5 × 2 m, 4 mala vrata, stožci, ovratnice v 4 barvah)",
  obremenitev: "nizka do zmerna (RPE 4–5); brez maksimalnih šprintov, brez maksimalnega testa",
};

/** [dan, id, tema, glavni problem, ciljni RPE, sRPE] */
export const T1B_TEDEN: [string, string, string, string, number, number][] = [
  ["Pon 11. 1.", "2027-01-12", "Kontrola in skeniranje", "Igralci sprejemajo žogo, ne da bi prej pogledali okoli sebe.", 4, 360],
  ["Tor 12. 1.", "rezerva-2027-01-12-b", "Obrambna razdalja in zapiranje sredine", "Igralci pritiskajo vsak zase; za prvim branilcem ni kritja.", 5, 450],
  ["Sre 13. 1.", "", "prosto", "—", 0, 0],
  ["Čet 14. 1.", "rezerva-2027-01-14-b", "Podaje in podpora po podaji", "Po podaji igralec obstane in ne ponudi nove rešitve.", 5, 450],
  ["Pet 15. 1.", "", "prosto (ali lahka individualna mobilnost)", "—", 0, 0],
  ["Sob 16. 1.", "2027-01-16-b", "Test 30-15 IFT + igra in izhodiščno opazovanje", "Ne poznamo VIFT in ne vemo, kako ekipa igra po odmoru (širina, podpora, reakcija po izgubi).", 7, 630],
];

export const T1B_OPOMBE = [
  "Prvi teden ni namenjen maksimalnemu testiranju: telo se po odmoru najprej privadi na žogo, smer in kontakt.",
  "Ocena tedna ≈ 1710 AU (A: ≈ 2200 AU s testom in tekmo). Če je v soboto potrjena tekma, nadomesti enoto 16. 1. (največ 45 min na igralca).",
  "30-15 IFT je v soboto 16. 1. (po petih dneh osnovne priprave), zato je VIFT za intervale znan od T2 naprej. Šprint 30 m in CMJ ostaneta v T3 (četrtek 28. 1.).",
  "Meritve rasti (višina, sedna višina, masa) opravi v ponedeljek 11. 1. pred treningom v garderobi (10 min, 2 pomočnika) – niso napor.",
];

/** Primerjava različic A in B: [vidik, A, B] */
export const T1_AB: [string, string, string][] = [
  ["Dnevi", "Pon, Sre, Čet, Pet (+ tekma)", "Pon, Tor, Čet, Sob (sobota lahko tekma)"],
  ["Testi", "30-15 IFT (16. 1.), šprint, vodenje, CMJ (14. 1.)", "30-15 IFT 16. 1.; šprint/CMJ 28. 1."],
  ["Obremenitev", "≈ 2200 AU, en dan RPE 7", "≈ 1710 AU, RPE 4–5"],
  ["Poudarek", "izhodiščna ocena + aerobna osnova", "pogled pred sprejemom, obrambna razdalja, podpora po podaji, opazovanje igre"],
  ["Prednost", "VIFT takoj na voljo za intervale v T2", "manj tveganja za mišične poškodbe po odmoru, več dela z žogo"],
  ["Slabost", "test hitrosti že v prvem tednu", "manj dela s hitrostjo v T1"],
];

// ─── Diagrami (enote = metri; igrišče 65 × 30) ───
const A = (x: number, y: number, oznaka?: string) => ({ x, y, ekipa: "A" as const, oznaka });
const B = (x: number, y: number, oznaka?: string) => ({ x, y, ekipa: "B" as const, oznaka });
const N = (x: number, y: number, oznaka?: string) => ({ x, y, ekipa: "N" as const, oznaka });
const GK = (x: number, y: number) => ({ x, y, ekipa: "GK" as const });

const D_SKENIRANJE: Diagram = {
  naslov: "Skeniranje v paru – 14 parov na 65 × 30 m, trener v sredini z barvnimi kartami",
  sirina: 65, visina: 30,
  cone: [{ x: 0, y: 0, s: 65, v: 30, oznaka: "14 parov, razdalja 10–12 m" }],
  igralci: [
    A(4, 5), A(4, 15), A(4, 25), A(20, 5), A(20, 25), A(36, 5), A(36, 25), A(52, 5), A(52, 25), A(61, 10), A(61, 20), A(28, 10), A(44, 20), A(12, 20),
    B(14, 5), B(14, 15), B(14, 25), B(30, 5), B(30, 25), B(46, 5), B(46, 25), B(60, 1.5), B(60, 28.5), B(51, 10), B(51, 20), B(28, 20), B(44, 10), B(12, 10),
    N(32.5, 15, "T"),
  ],
  zoge: [{ x: 4, y: 5 }, { x: 20, y: 5 }, { x: 36, y: 5 }],
  puscice: [
    { od: { x: 4, y: 5 }, do: { x: 13.4, y: 5 }, vrsta: "podaja" },
    { od: { x: 14, y: 15 }, do: { x: 16, y: 13 }, vrsta: "tek", oznaka: "pogled čez ramo" },
    { od: { x: 20, y: 5 }, do: { x: 29.4, y: 5 }, vrsta: "podaja" },
  ],
  legenda: ["Modri poda, rdeči pred sprejemom pogleda proti trenerju (T) in glasno pove barvo karte", "Sprejem z zadnjo nogo v smer, ki jo pokaže karta (rdeča = levo, rumena = desno)", "Vratarji (niso narisani): s trenerjem vratarjev za golom na koncu igrišča"],
};

const D_VRATCA: Diagram = {
  naslov: "Sprejem skozi vratca – 4 kvadrati 14 × 14 m (skupine 8 / 8 / 8 / 7, vratarji na zunanjem položaju)",
  sirina: 65, visina: 30,
  cone: [
    { x: 1, y: 0.5, s: 14, v: 14, oznaka: "S1" }, { x: 17.5, y: 0.5, s: 14, v: 14, oznaka: "S2" }, { x: 34, y: 0.5, s: 14, v: 14, oznaka: "S3" }, { x: 50, y: 0.5, s: 14, v: 14, oznaka: "S4" },
  ],
  stozci: [
    { x: 7, y: 6.5 }, { x: 9, y: 6.5 }, { x: 7, y: 8.5 }, { x: 9, y: 8.5 },
    { x: 23.5, y: 6.5 }, { x: 25.5, y: 6.5 }, { x: 23.5, y: 8.5 }, { x: 25.5, y: 8.5 },
    { x: 40, y: 6.5 }, { x: 42, y: 6.5 }, { x: 40, y: 8.5 }, { x: 42, y: 8.5 },
    { x: 56, y: 6.5 }, { x: 58, y: 6.5 }, { x: 56, y: 8.5 }, { x: 58, y: 8.5 },
  ],
  igralci: [
    // S1 (7 + vratar)
    GK(1.5, 7.5), A(8, 1), A(14.5, 7.5), A(8, 14), A(1.5, 1.5), N(8, 4.5), N(5, 7.5), N(11, 7.5),
    // S2 (7 + vratar)
    GK(18, 7.5), A(24.5, 1), A(31, 7.5), A(24.5, 14), A(18, 1.5), N(24.5, 4.5), N(21.5, 7.5), N(27.5, 7.5),
    // S3 (7 + vratar)
    GK(34.5, 7.5), A(41, 1), A(47.5, 7.5), A(41, 14), A(34.5, 1.5), N(41, 4.5), N(38, 7.5), N(44, 7.5),
    // S4 (7)
    A(57, 1), A(63.5, 7.5), A(57, 14), A(50.5, 7.5), N(57, 4.5), N(54, 10.5), N(60, 10.5),
  ],
  zoge: [{ x: 8, y: 1 }, { x: 24.5, y: 1 }, { x: 41, y: 1 }, { x: 57, y: 1 }],
  puscice: [
    { od: { x: 8, y: 1 }, do: { x: 8, y: 4.2 }, vrsta: "podaja" },
    { od: { x: 8, y: 4.5 }, do: { x: 13.5, y: 7.5 }, vrsta: "vodenje", oznaka: "skozi vratca" },
    { od: { x: 24.5, y: 1 }, do: { x: 24.5, y: 4.2 }, vrsta: "podaja" },
    { od: { x: 24.5, y: 4.5 }, do: { x: 19, y: 7.5 }, vrsta: "vodenje" },
  ],
  legenda: ["Zunanji (modri) poda notranjemu (rumeni); ta pred sprejemom pogleda, na katero stran je prost zunanji, in se obrne skozi sredinska vratca 2 × 2 m k njemu", "Spodnja polovica igrišča (65 × 15 m): prostor za počitek in vodo, vratarji med serijami z trenerjem vratarjev"],
};

const D_RONDO_CONI: Diagram = {
  naslov: "Rondo 5v2 v dveh conah – 2 polji 30 × 14 m (vsako 2 coni 15 × 14 m, 14 igralcev)",
  sirina: 65, visina: 30,
  cone: [
    { x: 1, y: 0.5, s: 15, v: 14, oznaka: "cona 1" }, { x: 16, y: 0.5, s: 15, v: 14, oznaka: "cona 2" },
    { x: 34, y: 0.5, s: 15, v: 14, oznaka: "cona 1" }, { x: 49, y: 0.5, s: 15, v: 14, oznaka: "cona 2" },
    { x: 1, y: 16, s: 63, v: 13.5, oznaka: "vratarji s trenerjem vratarjev (gol na sredini)" },
  ],
  goli: [{ x: 32.5, y: 29.5, navpicen: false, velikost: 5 }],
  igralci: [
    A(1.5, 4), A(8.5, 1), A(15.5, 5), A(8.5, 14), A(3, 12), B(7, 6), B(10, 9),
    A(16.5, 4), A(23.5, 1), A(30.5, 7.5), A(23.5, 14), A(18, 12), B(22, 6), B(25, 9),
    A(34.5, 4), A(41.5, 1), A(48.5, 5), A(41.5, 14), A(36, 12), B(40, 6), B(43, 9),
    A(49.5, 4), A(56.5, 1), A(63.5, 7.5), A(56.5, 14), A(51, 12), B(55, 6), B(58, 9),
    GK(32.5, 28.5), GK(20, 22), GK(45, 22),
  ],
  zoge: [{ x: 8.5, y: 14 }, { x: 41.5, y: 14 }],
  puscice: [
    { od: { x: 8.5, y: 14 }, do: { x: 15.5, y: 5 }, vrsta: "podaja" },
    { od: { x: 15.5, y: 5 }, do: { x: 23.5, y: 14 }, vrsta: "podaja", oznaka: "prenos v cono 2" },
    { od: { x: 10, y: 9 }, do: { x: 19, y: 9 }, vrsta: "tek", oznaka: "1 branilec sledi" },
  ],
  legenda: ["Po 4 podajah v coni 1 podaja v cono 2 = 1 točka; en branilec gre za žogo, drugi ostane", "Kdor izgubi žogo, zamenja branilca; branilca, ki osvojita žogo, jo podata v drugo cono"],
};

export const D_POSEST6: Diagram = {
  naslov: "Posest 6v6 + 2 jokerja – 2 polji 31 × 30 m (5 podaj ali prenos na drugo stran = točka)",
  sirina: 65, visina: 30,
  cone: [{ x: 0, y: 0, s: 31, v: 30, oznaka: "polje 1" }, { x: 34, y: 0, s: 31, v: 30, oznaka: "polje 2" }],
  igralci: [
    A(5, 6), A(5, 24), A(12, 15), A(18, 4), A(18, 26), A(25, 15),
    B(9, 11), B(9, 20), B(15, 8), B(15, 22), B(21, 15), B(27, 9),
    N(0.5, 15, "J"), N(30.5, 15, "J"),
    A(39, 6), A(39, 24), A(46, 15), A(52, 4), A(52, 26), A(59, 15),
    B(43, 11), B(43, 20), B(49, 8), B(49, 22), B(55, 15), B(61, 9),
    N(34.5, 15, "J"), N(64.5, 15, "J"),
  ],
  zoge: [{ x: 5, y: 6 }],
  puscice: [
    { od: { x: 5, y: 6 }, do: { x: 0.8, y: 14.5 }, vrsta: "podaja" },
    { od: { x: 0.8, y: 15 }, do: { x: 12, y: 15 }, vrsta: "podaja" },
    { od: { x: 12, y: 15 }, do: { x: 30.2, y: 15 }, vrsta: "podaja", oznaka: "prenos = točka" },
  ],
  legenda: ["Jokerja (J) na čelnih črtah igrata z ekipo v posesti, 2 dotika", "Točka: 5 zaporednih podaj ali podaja od enega jokerja do drugega", "Vratarji (3): z trenerjem vratarjev ob strani; zadnjih 6 min vstopijo kot jokerja na polju 1"],
};

const D_USMERJANJE: Diagram = {
  naslov: "1v1 usmerjanje – 4 cone 15 × 13 m (7 igralcev na cono), zunanja vratca = obramba uspešna",
  sirina: 15, visina: 13,
  cone: [{ x: 0, y: 0, s: 15, v: 13 }],
  stozci: [{ x: 15, y: 5 }, { x: 15, y: 8 }, { x: 15, y: 0 }, { x: 15, y: 2 }, { x: 15, y: 11 }, { x: 15, y: 13 }],
  igralci: [A(1, 6.5), A(0.5, 9), A(0.5, 4), B(9, 6.5), B(8.5, 1), B(8.5, 12), B(6, 0.3)],
  zoge: [{ x: 9, y: 6.5 }],
  puscice: [
    { od: { x: 9, y: 6.5 }, do: { x: 1.5, y: 6.5 }, vrsta: "podaja" },
    { od: { x: 9, y: 6.5 }, do: { x: 5, y: 7.5 }, vrsta: "tek", oznaka: "zapri sredino" },
    { od: { x: 1, y: 6.5 }, do: { x: 14.5, y: 12 }, vrsta: "vodenje" },
  ],
  legenda: ["Branilec (rdeči) poda in zapre sredinska vratca 3 m", "Napadalec skozi sredinska vratca = 2 točki, skozi stranska = 1 točka; branilec osvoji žogo = 2 točki", "Menjava: napadalec postane branilec"],
};

const D_ZAPIRANJE: Diagram = {
  naslov: "5v5 + 4 nevtralni – 2 polji 30 × 15 m (obramba zapira sredino)",
  sirina: 65, visina: 30,
  cone: [
    { x: 1, y: 7.5, s: 30, v: 15, oznaka: "polje 1" }, { x: 34, y: 7.5, s: 30, v: 15, oznaka: "polje 2" },
    { x: 11, y: 7.5, s: 10, v: 15, oznaka: "sredina" }, { x: 44, y: 7.5, s: 10, v: 15, oznaka: "sredina" },
  ],
  igralci: [
    A(4, 10), A(4, 20), A(15, 12), A(25, 10), A(25, 20),
    B(8, 15), B(13, 18), B(17, 15), B(13, 10), B(21, 14),
    N(1, 15, "N"), N(31, 15, "N"), N(16, 7.5, "N"), N(16, 22.5, "N"),
    A(37, 10), A(37, 20), A(48, 12), A(58, 10), A(58, 20),
    B(41, 15), B(46, 18), B(50, 15), B(46, 10), B(54, 14),
    N(34, 15, "N"), N(64, 15, "N"), N(49, 7.5, "N"), N(49, 22.5, "N"),
    GK(10, 2), GK(32.5, 2), GK(55, 2),
  ],
  zoge: [{ x: 4, y: 10 }],
  puscice: [
    { od: { x: 8, y: 15 }, do: { x: 5, y: 11.5 }, vrsta: "tek", oznaka: "usmeri" },
    { od: { x: 13, y: 10 }, do: { x: 13, y: 12.5 }, vrsta: "tek", oznaka: "varuj" },
    { od: { x: 21, y: 14 }, do: { x: 17.5, y: 13 }, vrsta: "tek", oznaka: "zoži" },
  ],
  legenda: ["Ekipa v posesti: 6 podaj = točka, podaja skozi sredino (10 m) do nasprotnega nevtralnega = 2 točki", "Obramba: osvojena žoga v sredini = 2 točki, drugje = 1 točka", "Vratarji v pasu ob strani s trenerjem vratarjev"],
};

export const D_KORIDOR: Diagram = {
  naslov: "Usmerjena igra 7v7 s srednjim koridorjem – 2 igrišči 32 × 30 m",
  sirina: 65, visina: 30,
  cone: [
    { x: 0, y: 0, s: 32, v: 30, oznaka: "igrišče 1" }, { x: 33, y: 0, s: 32, v: 30, oznaka: "igrišče 2" },
    { x: 0, y: 10, s: 32, v: 10, oznaka: "srednji koridor" }, { x: 33, y: 10, s: 32, v: 10, oznaka: "srednji koridor" },
  ],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 32, y: 15, navpicen: true, velikost: 5 }, { x: 65, y: 15, navpicen: true, velikost: 5 }, { x: 33, y: 5, navpicen: true, velikost: 2 }, { x: 33, y: 25, navpicen: true, velikost: 2 }],
  igralci: [
    GK(1, 15), A(6, 8), A(6, 22), A(11, 15), A(15, 4), A(15, 26), A(20, 15), A(25, 12),
    B(27, 15), B(23, 9), B(23, 21), B(17, 13), B(17, 18), B(10, 5), B(10, 25), GK(31, 15),
    A(38, 8), A(38, 22), A(43, 15), A(47, 4), A(47, 26), A(52, 15), A(57, 12),
    B(60, 15), B(56, 9), B(56, 21), B(50, 13), B(50, 18), B(42, 5), B(42, 25), GK(64, 15),
  ],
  zoge: [{ x: 6, y: 8 }],
  puscice: [
    { od: { x: 23, y: 9 }, do: { x: 20, y: 11 }, vrsta: "tek", oznaka: "zoži" },
    { od: { x: 6, y: 8 }, do: { x: 15, y: 4.5 }, vrsta: "podaja" },
  ],
  legenda: ["Gol po akciji skozi srednji koridor = 2, po krilu = 1", "Obramba osvoji žogo v koridorju in zaključi v 6 s = 2", "Igrišče 2: vratar + 2 mala vrata na drugi strani (napad na mala vrata samo z vodenjem)"],
};

const D_TRIKOTNIKI: Diagram = {
  naslov: "Podajni trikotniki – 7 trikotnikov s stranico 10 m (4 igralci, podaj in se premakni)",
  sirina: 65, visina: 30,
  stozci: [
    { x: 4, y: 3 }, { x: 14, y: 3 }, { x: 9, y: 12 },
    { x: 20, y: 3 }, { x: 30, y: 3 }, { x: 25, y: 12 },
    { x: 36, y: 3 }, { x: 46, y: 3 }, { x: 41, y: 12 },
    { x: 52, y: 3 }, { x: 62, y: 3 }, { x: 57, y: 12 },
    { x: 8, y: 17 }, { x: 18, y: 17 }, { x: 13, y: 26 },
    { x: 27, y: 17 }, { x: 37, y: 17 }, { x: 32, y: 26 },
    { x: 46, y: 17 }, { x: 56, y: 17 }, { x: 51, y: 26 },
  ],
  igralci: [
    A(4, 3), A(3, 4.5), A(14, 3), A(9, 12),
    A(20, 3), A(19, 4.5), A(30, 3), A(25, 12),
    A(36, 3), A(35, 4.5), A(46, 3), A(41, 12),
    A(52, 3), A(51, 4.5), A(62, 3), A(57, 12),
    A(8, 17), A(7, 18.5), A(18, 17), A(13, 26),
    A(27, 17), A(26, 18.5), A(37, 17), A(32, 26),
    A(46, 17), A(45, 18.5), A(56, 17), A(51, 26),
    GK(62, 22), GK(64, 26), GK(60, 28),
  ],
  zoge: [{ x: 4, y: 3 }, { x: 20, y: 3 }],
  puscice: [
    { od: { x: 4, y: 3 }, do: { x: 13.5, y: 3 }, vrsta: "podaja" },
    { od: { x: 4, y: 3 }, do: { x: 12, y: 5 }, vrsta: "tek", oznaka: "sledi" },
    { od: { x: 14, y: 3 }, do: { x: 9.3, y: 11.4 }, vrsta: "podaja" },
  ],
  legenda: ["Podaj in teci za žogo na naslednji stožec; sprejem z zadnjo nogo v smeri naslednje podaje", "Po 2 min menjava smeri; vratarji s trenerjem vratarjev desno spodaj"],
};

const D_TROJKE: Diagram = {
  naslov: "Trojke s kroženjem + senca – 7 kvadratov 12 × 12 m (3 + 1)",
  sirina: 65, visina: 30,
  cone: [
    { x: 1, y: 1, s: 12, v: 12 }, { x: 17, y: 1, s: 12, v: 12 }, { x: 33, y: 1, s: 12, v: 12 }, { x: 49, y: 1, s: 12, v: 12 },
    { x: 1, y: 17, s: 12, v: 12 }, { x: 17, y: 17, s: 12, v: 12 }, { x: 33, y: 17, s: 12, v: 12 },
  ],
  igralci: [
    A(2, 2), A(12, 3), A(6, 12), B(7, 6),
    A(18, 2), A(28, 3), A(22, 12), B(23, 6),
    A(34, 2), A(44, 3), A(38, 12), B(39, 6),
    A(50, 2), A(60, 3), A(54, 12), B(55, 6),
    A(2, 18), A(12, 19), A(6, 28), B(7, 22),
    A(18, 18), A(28, 19), A(22, 28), B(23, 22),
    A(34, 18), A(44, 19), A(38, 28), B(39, 22),
    GK(52, 23), GK(58, 23), GK(55, 28),
  ],
  zoge: [{ x: 2, y: 2 }],
  puscice: [
    { od: { x: 2, y: 2 }, do: { x: 11.5, y: 3 }, vrsta: "podaja" },
    { od: { x: 6, y: 12 }, do: { x: 10, y: 9 }, vrsta: "tek", oznaka: "nov kot" },
    { od: { x: 2, y: 2 }, do: { x: 2, y: 8 }, vrsta: "tek" },
  ],
  legenda: ["Trije v posesti, senca (rdeči) zapira podajne linije s 50 % intenzivnosti", "Po vsaki podaji podajalec in prost igralec poiščeta nov diagonalni kot – nihče ne stoji v liniji s senco", "Senca se menja vsakih 90 s; vratarji: igra z nogo v trikotniku s trenerjem vratarjev"],
};

export const D_DVE_CONI: Diagram = {
  naslov: "6v6 + 2 jokerja v dveh conah – 2 polji 31 × 30 m (cona 15,5 m)",
  sirina: 65, visina: 30,
  cone: [
    { x: 0, y: 0, s: 15.5, v: 30, oznaka: "A" }, { x: 15.5, y: 0, s: 15.5, v: 30, oznaka: "B" },
    { x: 34, y: 0, s: 15.5, v: 30, oznaka: "A" }, { x: 49.5, y: 0, s: 15.5, v: 30, oznaka: "B" },
  ],
  igralci: [
    A(3, 6), A(3, 24), A(10, 15), A(13, 6), A(20, 22), A(26, 12),
    B(7, 11), B(7, 19), B(12, 22), B(19, 12), B(23, 18), B(27, 22),
    N(15.5, 0.5, "J"), N(15.5, 29.5, "J"),
    A(37, 6), A(37, 24), A(44, 15), A(47, 6), A(54, 22), A(60, 12),
    B(41, 11), B(41, 19), B(46, 22), B(53, 12), B(57, 18), B(61, 22),
    N(49.5, 0.5, "J"), N(49.5, 29.5, "J"),
    GK(32.5, 3), GK(32.5, 15), GK(32.5, 27),
  ],
  zoge: [{ x: 10, y: 15 }],
  puscice: [
    { od: { x: 10, y: 15 }, do: { x: 20, y: 21.5 }, vrsta: "podaja" },
    { od: { x: 10, y: 15 }, do: { x: 17, y: 16 }, vrsta: "tek", oznaka: "sledi v cono B" },
  ],
  legenda: ["Točka: podaja v drugo cono + podajalec v 3 s prestopi v isto cono in ponudi podporo", "Jokerja na mejni črti con igrata z ekipo v posesti", "Vratarji na srednjem pasu s trenerjem vratarjev (igra z nogo, prenosi)"],
};

const D_MENJAVA: Diagram = {
  naslov: "Posest z menjavo strani – 65 × 30 m, 13v13 + 2 jokerja, stranska koridorja 6 m",
  sirina: 65, visina: 30,
  cone: [{ x: 0, y: 0, s: 65, v: 6, oznaka: "levi koridor" }, { x: 0, y: 24, s: 65, v: 6, oznaka: "desni koridor" }],
  igralci: [
    A(5, 3), A(18, 2), A(32, 3), A(46, 2), A(60, 4), A(8, 12), A(22, 15), A(36, 11), A(50, 16), A(58, 12), A(12, 27), A(30, 26), A(48, 27),
    B(10, 8), B(24, 7), B(38, 7), B(52, 8), B(15, 18), B(28, 20), B(42, 19), B(56, 20), B(6, 22), B(20, 23), B(40, 23), B(60, 25), B(32, 15),
    N(0.5, 15, "J"), N(64.5, 15, "J"),
  ],
  zoge: [{ x: 18, y: 2 }],
  puscice: [
    { od: { x: 18, y: 2 }, do: { x: 22, y: 14.5 }, vrsta: "podaja" },
    { od: { x: 22, y: 15 }, do: { x: 30, y: 25.5 }, vrsta: "podaja", oznaka: "menjava strani" },
  ],
  legenda: ["Točka: žoga iz enega stranskega koridorja v drugega v največ 4 podajah", "V koridorju je lahko le 1 igralec ekipe v posesti, branilec ne vstopa", "Vratarji (zunaj, ob daljši strani): s trenerjem vratarjev"],
};

export const D_TRI_KORIDORJI: Diagram = {
  naslov: "Igra 7v7 v treh koridorjih – 2 igrišči 32 × 30 m (koridorji 10 m)",
  sirina: 65, visina: 30,
  cone: [
    { x: 0, y: 0, s: 32, v: 10, oznaka: "levo" }, { x: 0, y: 10, s: 32, v: 10, oznaka: "sredina" }, { x: 0, y: 20, s: 32, v: 10, oznaka: "desno" },
    { x: 33, y: 0, s: 32, v: 10, oznaka: "levo" }, { x: 33, y: 10, s: 32, v: 10, oznaka: "sredina" }, { x: 33, y: 20, s: 32, v: 10, oznaka: "desno" },
  ],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 32, y: 15, navpicen: true, velikost: 5 }, { x: 65, y: 15, navpicen: true, velikost: 5 }, { x: 33, y: 5, navpicen: true, velikost: 2 }, { x: 33, y: 25, navpicen: true, velikost: 2 }],
  igralci: [
    GK(1, 15), A(6, 5), A(6, 25), A(10, 15), A(16, 3), A(16, 27), A(20, 15), A(25, 13),
    B(27, 15), B(24, 5), B(24, 25), B(18, 12), B(18, 18), B(11, 4), B(11, 26), GK(31, 15),
    A(38, 5), A(38, 25), A(43, 15), A(48, 3), A(48, 27), A(53, 15), A(57, 13),
    B(60, 15), B(57, 5), B(57, 25), B(51, 12), B(51, 18), B(44, 4), B(44, 26), GK(64, 15),
  ],
  zoge: [{ x: 10, y: 15 }],
  puscice: [
    { od: { x: 10, y: 15 }, do: { x: 16, y: 26.5 }, vrsta: "podaja" },
    { od: { x: 6, y: 25 }, do: { x: 12, y: 23 }, vrsta: "tek", oznaka: "podpora" },
  ],
  legenda: ["V posesti mora biti v vsakem koridorju vsaj en igralec (širina)", "Po izgubi žoge 5 s protipritiska: osvojena žoga v 5 s = 1 dodatna točka", "Igrišče 2: vratar + 2 mala vrata"],
};

const brez = { principi: [] as string[], progresija: [] as string[], regresija: [] as string[] };

export const umirjanje = (zac: string, kon: string, vprasanje: string): Vaja => ({
  st: 0, del: "zakljucni", naslov: "Umirjanje, vprašanje dneva in RPE", zacetek: zac, konec: kon,
  cilj: "Spustiti obremenitev, preveriti razumevanje glavnega problema in zbrati RPE.",
  prostor: "Polovica igrišča.",
  igralci: "Vseh 31 v krogu.",
  oprema: ["Seznam RPE po številkah"],
  potek: ["Lahek tek in hoja (3 min).", "Mobilnost kolkov in mečnih mišic (3 min).", `Vprašanje dneva (2 min): ${vprasanje}`, "RPE 1–10 – vsak pove ali zapiše svojo številko."],
  pravila: ["RPE vsak sam, brez dogovarjanja."],
  poudarki: ["Pohvali konkretno dejanje, ki je rešilo glavni problem."],
  ...brez,
  merila: ["RPE oddan od vseh 31"],
  povezavaSTekmo: "Igralec zna povedati, kaj je danes reševal – to je pogoj za prenos.",
});

export const st = (vaje: Vaja[]) => vaje.map((v, i) => ({ ...v, st: i + 1 }));

const skupno = {
  sklop: "Priprave · T1 – različica B",
  ura: "po urniku",
  trajanje: 90,
  lokacija: "Igrišče 65 × 30 m",
  vreme: "Zima – predvidoma hladno",
  igralci: "31 igralcev: 28 v polju + 3 vratarji",
};

export const treningiT1B: Trening[] = [
  // ───────────────────────────── PON 11. 1. ─────────────────────────────
  {
    ...skupno,
    id: "2027-01-12",
    datum: "Ponedeljek, 11. 1. 2027 (T1-B1, predlog – različica B)",
    prioriteta: 1,
    tema: "Kontrola in skeniranje: pogled pred sprejemom, odprta drža, prvi dotik v naslednjo akcijo",
    ciljTreninga: "Po odmoru vrniti občutek za žogo in navado pogleda pred sprejemom – brez maksimalnega napora.",
    problem: "Igralci sprejemajo žogo, ne da bi prej pogledali okoli sebe; prvi dotik je zato v smer pritiska ali na mestu.",
    predpostavke: [
      "Različica B: prvi teden brez maksimalnih testov (A ima 30-15 IFT na ta dan).",
      "Meritve rasti pred treningom v garderobi (10 min, 2 pomočnika).",
      "Skupine 8 / 8 / 8 / 7: v prvih treh po en vratar; ovratnice v 4 barvah.",
    ],
    posebnosti: [
      "Ciljni RPE 4 · sRPE ≈ 360 AU. Ni šprintov nad 80 %.",
      "Kdor ima bolečine po odmoru, dela le vaje 1–3 in nato z žogo ob strani.",
    ],
    ucniIzidi: {
      kaj: "Pogledati čez ramo pred sprejemom in sprejeti z odprto držo (zadnja noga).",
      odlocitev: "Že pred sprejemom vedeti, kam gre prvi dotik – stran od pritiska, v naslednjo akcijo.",
      prenos: "V posesti 6v6 + 2 trener prešteje sprejeme s pogledom: cilj ≥ 2 od 3 sprejemov s pogledom.",
    },
    vaje: st([
      {
        st: 0, del: "uvodni", naslov: "Ogrevanje z žogo: vodenje, pregled, menjava smeri", zacetek: "0'", konec: "12'",
        cilj: "Segreti telo in oči: ob vodenju dvigniti glavo in reagirati na znak.",
        prostor: "Dve polovici 31 × 30 m (skupini 1+2 levo, 3+4 desno).",
        igralci: "28 igralcev, vsak z žogo; 3 vratarji s trenerjem vratarjev za golom.",
        oprema: ["28 žog", "Stožci za mejo"],
        potek: ["Prosto vodenje z obema nogama (3 min).", "Na dvignjeno roko trenerja: menjava smeri in glasno število prstov (4 min).", "Mobilnost in preventivno ogrevanje v gibanju: nordijski upogib 1 × 4, kopenhagenska opora 2 × 10 s (5 min)."],
        pravila: ["Nihče se ne dotakne drugega.", "Število prstov pove vsak, ki ga vidi."],
        poudarki: ["Glava gor vsak drugi dotik.", "Majhni dotiki, telo nad žogo."],
        ...brez,
        povezavaSTekmo: "Pogled med vodenjem je predpogoj za pogled pred sprejemom.",
      },
      {
        st: 0, del: "uvodni", naslov: "Skeniranje v paru: pogled, barva, sprejem v smer", zacetek: "12'", konec: "22'",
        cilj: "Vezati pogled čez ramo na trenutek tik pred podajo in na smer prvega dotika.",
        prostor: "Celo igrišče 65 × 30 m, pari na razdalji 10–12 m.",
        igralci: "14 parov (28); vratarji s trenerjem vratarjev.",
        oprema: ["14 žog", "2 barvni karti (rdeča, rumena)"],
        potek: ["Podajalec poda, prejemnik tik pred sprejemom pogleda proti trenerju in glasno pove barvo (3 min).", "Barva določi smer sprejema: rdeča levo, rumena desno, brez karte naprej proti podajalcu (4 min).", "Menjava vlog in še 3 min, podaja tudi po tleh z ene in druge strani."],
        pravila: ["Barvo je treba povedati, preden se žoga dotakne noge.", "Sprejem z nogo, ki je dlje od podajalca."],
        poudarki: ["Pogled takrat, ko podajalec dvigne glavo, ne prej.", "Odprta drža: boki obrnjeni 45° od podajalca."],
        principi: ["N3"],
        progresija: ["Trener pokaže karto šele, ko je žoga na poti."], regresija: ["Karta je vidna že pred podajo."],
        intervali: "3 + 4 + 3 min",
        merila: ["Vsak par ≥ 8 od 10 pravilnih barv z ustrezno smerjo sprejema"],
        povezavaSTekmo: "Igralec, ki ve, kaj je za njim, sprejme stran od pritiska.",
        diagram: D_SKENIRANJE,
      },
      {
        st: 0, del: "glavni", naslov: "Sprejem skozi vratca v štirih kvadratih", zacetek: "22'", konec: "42'",
        cilj: "Obrat z odprto držo proti prostemu zunanjemu igralcu – prvi dotik že v naslednjo akcijo.",
        prostor: "4 kvadrati 14 × 14 m na zgornji polovici, v sredini vratca 2 × 2 m; spodnja polovica za vodo in vratarje med serijami.",
        igralci: "Skupine 8 / 8 / 8 / 7 (= 31): 4 zunanji (v treh skupinah eden od njih vratar) + 3 notranji (zadnja skupina 4 + 3).",
        oprema: ["16 stožcev za vratca", "16 stožcev za kvadrate", "12 žog"],
        potek: ["Zunanji poda notranjemu, ta pogleda, kateri zunanji je dvignil roko, in se skozi vratca obrne k njemu (5 min).", "Brez dvignjene roke: notranji sam izbere stranico, ki je prosta (zunanji se umakne iz stranice) (5 min).", "En notranji postane pasiven branilec za hrbtom prejemnika (5 min).", "Med serijami 1 min odmora, menjava notranjih in zunanjih."],
        pravila: ["Sprejem in obrat v 2 dotikih.", "Vratar na zunanji stranici igra z nogo, z rokami le pri visoki podaji."],
        poudarki: ["Pogled čez ramo pred podajo, ne med njo.", "Prvi dotik skozi vratca, ne mimo njih."],
        principi: ["N3", "N6"],
        progresija: ["1 dotik obrat + podaja z drugim."], regresija: ["Vratca 3 m, brez pasivnega branilca."],
        intervali: "3 × 5 min / 1 min",
        rotacije: "Notranji in zunanji se menjajo po vsaki seriji.",
        merila: ["Prvi dotik skozi vratca ≥ 7 od 10 poskusov", "Obrat v napačno stran (proti branilcu) ≤ 2 na serijo"],
        povezavaSTekmo: "Vezni igralec, ki se obrne s prvim dotikom, preskoči linijo pritiska.",
        diagram: D_VRATCA,
      },
      {
        st: 0, del: "glavni", naslov: "Rondo 5v2 v dveh conah", zacetek: "42'", konec: "62'",
        cilj: "Pogled pred sprejemom pod pritiskom in prenos žoge v drugo cono, ko se cona zapre.",
        prostor: "2 polji 30 × 14 m (vsako 2 coni 15 × 14 m) na zgornji polovici; spodnja polovica z golom za vratarje.",
        igralci: "2 × 14 (v vsaki coni 5v2) = 28 + 3 vratarji s trenerjem vratarjev = 31.",
        oprema: ["16 stožcev", "10 žog", "Ovratnice"],
        potek: ["Postavitev in voda (2 min).", "3 serije po 5 min, 1,5 min odmora (18 min).", "Po 4 podajah v svoji coni podaja v drugo cono = točka; v drugo cono sledi en branilec."],
        pravila: ["2 dotika.", "Razcepna podaja med branilcema šteje kot 2 podaji.", "Kdor izgubi žogo, gre branit."],
        poudarki: ["Pred sprejemom vedi, ali je prenos odprt.", "Podpora v kotu – nikoli dva v isti liniji."],
        principi: ["N3", "N6", "N5"],
        progresija: ["Prenos šele po 6 podajah."], regresija: ["3 dotiki ali 6v2."],
        intervali: "3 × 5 min / 1,5 min",
        vloge: "Vratarji: lovljenje nizkih in srednjih žog, podaje z nogo na 15–20 m – brez skokov na trdo.",
        merila: ["Vsaka cona ≥ 3 prenose na serijo", "Izgube po sprejemu brez pogleda – trener jih šteje in jih na koncu pove"],
        povezavaSTekmo: "Menjava strani igre, ko nasprotnik zgosti eno stran.",
        diagram: D_RONDO_CONI,
      },
      {
        st: 0, del: "glavni", naslov: "Posest 6v6 + 2 jokerja (5 podaj ali prenos)", zacetek: "62'", konec: "82'",
        cilj: "Prenos v igro: sprejem s pogledom in prvi dotik stran od pritiska v igri z nasprotnikom.",
        prostor: "2 polji 31 × 30 m.",
        igralci: "2 × (6v6 + 2 jokerja) = 28; vratarji s trenerjem vratarjev, zadnjih 6 min jokerja na polju 1.",
        oprema: ["Ovratnice", "12 žog ob poljih", "Stožci"],
        potek: ["4 serije po 4 min, 1 min 20 s odmora.", "Točka: 5 zaporednih podaj ali podaja od enega jokerja do drugega.", "Trener na vsakem polju šteje sprejeme s pogledom pri dveh izbranih številkah na serijo."],
        pravila: ["Jokerja 2 dotika.", "Brez drsečih startov.", "Žoga iz igre – trener takoj vrže novo."],
        poudarki: ["Pogled čez ramo, preden žoga pride.", "Prvi dotik v prostor, ne pod sebe."],
        principi: ["N3", "N5", "N6"],
        progresija: ["Točka šele za prenos od jokerja do jokerja."], regresija: ["Brez omejitve dotikov za jokerja, 4 podaje za točko."],
        intervali: "4 × 4 min / 1 min 20 s",
        merila: ["≥ 2 od 3 sprejemov s pogledom (opazovane številke)", "≥ 2 prenosa jokerja do jokerja na ekipo na serijo"],
        povezavaSTekmo: "Posest pod pritiskom brez izgube po prvem dotiku.",
        diagram: D_POSEST6,
      },
      umirjanje("82'", "90'", "Kdaj pogledam čez ramo – prej, med ali tik pred podajo?"),
    ]),
    vratarji: [
      "0'–22': ogrevanje s trenerjem vratarjev (lovljenje, padci na mehko, igra z nogo).",
      "22'–42': kot zunanji igralci v kvadratih S1–S3.",
      "42'–62': na spodnji polovici z golom – nizke in srednje žoge, podaje z nogo.",
      "62'–82': s trenerjem vratarjev, zadnjih 6 min jokerja na polju 1.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Vse glavne vaje zahtevajo pogled pred sprejemom." },
      { kriterij: "Reprezentativnost igre", cilj: "Posest 6v6 + 2 prenese pogled v igro z nasprotnikom." },
      { kriterij: "Intenzivnost", cilj: "Nizka do zmerna (RPE ≈ 4)." },
      { kriterij: "Aktivni čas igralcev", cilj: "Nihče ne čaka dlje od 1 min." },
      { kriterij: "Število ponovitev", cilj: "Vsak igralec ≥ 40 sprejemov s pogledom." },
      { kriterij: "Kakovost odločanja", cilj: "Prvi dotik stran od pritiska." },
      { kriterij: "Individualna vključenost", cilj: "Opazovane številke zapisane." },
      { kriterij: "Prenos v tekmo", cilj: "Merilo v posesti 6v6 + 2 doseženo." },
    ],
  },

  // ───────────────────────────── TOR 12. 1. ─────────────────────────────
  {
    ...skupno,
    id: "rezerva-2027-01-12-b",
    datum: "Torek, 12. 1. 2027 (T1-B2, predlog – različica B)",
    prioriteta: 3,
    tema: "Obrambna razdalja in zapiranje sredine: najbližji usmerja, drugi varuje, oddaljeni zožijo",
    ciljTreninga: "Postaviti osnovo skupinske obrambe: razdalja do napadalca, usmerjanje na stran in kritje za prvim branilcem.",
    problem: "Igralci pritiskajo vsak zase; ko prvi branilec napade, za njim ni kritja in sredina ostane odprta.",
    predpostavke: [
      "Dan po prvem treningu – zmerna obremenitev, kratke serije.",
      "Brez drsečih startov; odvzem le stoje.",
    ],
    posebnosti: [
      "Ciljni RPE 5 · sRPE ≈ 450 AU.",
      "Bočno gibanje je po odmoru nenavajeno – ogrevanje je daljše in postopno.",
    ],
    ucniIzidi: {
      kaj: "Obrambna drža (pol koraka, nizko težišče) in razdalja 1–2 m do napadalca z žogo.",
      odlocitev: "Najbližji usmerja na stran, drugi varuje podajo v sredino, oddaljeni zožijo prostor.",
      prenos: "V igri 7v7 s koridorjem obramba osvoji ≥ 3 žoge na serijo v srednjem koridorju.",
    },
    vaje: st([
      {
        st: 0, del: "uvodni", naslov: "Bočno ogrevanje in preventivni del", zacetek: "0'", konec: "12'",
        cilj: "Pripraviti kolke, gležnje in primike za bočno gibanje.",
        prostor: "4 proge po širini igrišča (30 m), ena na skupino.",
        igralci: "Skupine 8 / 8 / 8 / 7 (= 31, vratarji z igralci).",
        oprema: ["Stožci za proge"],
        potek: ["Lahek tek z odpiranjem in zapiranjem kolkov (3 min).", "Bočni prisunski korak, križni korak, obrat 180° (4 min).", "Nordijski upogib 1 × 5, kopenhagenska opora 2 × 10 s, enonožni doskok 2 × 5 (5 min)."],
        pravila: ["Hitrost 50–70 %."],
        poudarki: ["Stopala ne prekrižata pri prisunskem koraku.", "Kolena nad prsti, težišče nizko."],
        ...brez,
        povezavaSTekmo: "Branilec se premika bočno pred napadalcem.",
      },
      {
        st: 0, del: "uvodni", naslov: "Obrambna drža v parih (zrcalo)", zacetek: "12'", konec: "22'",
        cilj: "Ohranjati razdaljo 1–2 m in pol koraka postavitev ob spremembi smeri napadalca.",
        prostor: "7 prog 9 × 4 m na zgornji polovici (14 parov).",
        igralci: "14 parov (28); vratarji s trenerjem vratarjev na spodnji polovici.",
        oprema: ["28 stožcev", "7 žog"],
        potek: ["Zrcalo brez žoge: napadalec spreminja smer, branilec ostaja pred njim (2 × 1 min, vsak).", "Napadalec z žogo hodi/teče počasi, branilec drži razdaljo (2 × 1 min, vsak).", "Branilec usmeri napadalca na zunanjo črto in pri slabem dotiku zakorači do žoge (2 × 1 min, vsak)."],
        pravila: ["Brez odvzema v prvih dveh delih.", "Odmor 30 s med serijami."],
        poudarki: ["Notranja noga naprej – zapira sredino.", "Ne skoči v napadalca; počakaj na slab dotik."],
        principi: ["O4"],
        progresija: ["Napadalec sme v polni hitrosti zadnjih 20 s."], regresija: ["Proga 6 m dolga."],
        intervali: "6 × 1 min / 30 s",
        merila: ["Razdalja ostane ≤ 2 m ≥ 8 od 10 sprememb smeri"],
        povezavaSTekmo: "Branilec, ki ne skoči, ne dobi preigravanja.",
      },
      {
        st: 0, del: "glavni", naslov: "1v1 usmerjanje v štirih conah (sredinska in stranska vratca)", zacetek: "22'", konec: "42'",
        cilj: "Prvi branilec zapre sredino in usmeri napadalca na stran.",
        prostor: "4 cone 15 × 13 m (2 zgoraj, 2 spodaj po dolžini 65 m); na čelni strani sredinska vratca 3 m in dve stranski 2 m.",
        igralci: "4 cone po 7 = 28; vratarji v sredinskih vratcih coni 1 in 2 (lovijo strel iz 8 m), tretji s trenerjem vratarjev.",
        oprema: ["24 stožcev", "16 žog"],
        potek: ["Branilec poda napadalcu in zapre; napadalec poskuša skozi vratca (4 serije po 4 min).", "Sredinska vratca = 2 točki za napadalca, stranska = 1, osvojena žoga = 2 za branilca.", "Po vsaki akciji napadalec postane branilec, branilec gre na konec vrste z žogami."],
        pravila: ["Akcija največ 8 s.", "Odvzem samo stoje, brez drsečega starta."],
        poudarki: ["Hitro zapiranje, zadnja 2 m upočasni.", "Telo pod kotom, napadalec vidi le stransko vratco."],
        principi: ["O2", "O4"],
        progresija: ["Napadalec dobi pomočnika na strani (2v1 – branilec zavlačuje)."], regresija: ["Branilec začne bližje (8 m)."],
        intervali: "4 × 4 min / 1 min",
        rotacije: "Menjava vlog po vsaki akciji; vsakih 8 min menjava con.",
        merila: ["Napadalec skozi sredinska vratca ≤ 2 od 10 akcij", "Branilec usmeri na stran ≥ 6 od 10 akcij"],
        povezavaSTekmo: "Usmerjanje na stran pri pritisku na bočnega branilca nasprotnika.",
        diagram: D_USMERJANJE,
      },
      {
        st: 0, del: "glavni", naslov: "5v5 + 4 nevtralni: zapiranje sredine v skupini", zacetek: "42'", konec: "62'",
        cilj: "Trojica okoli žoge: najbližji usmerja, drugi varuje podajo v sredino, oddaljeni zožijo.",
        prostor: "2 polji 30 × 15 m na sredini širine, v vsakem označena sredina 10 m; pas ob strani za vratarje.",
        igralci: "2 × (5v5 + 4 nevtralni) = 28; vratarji s trenerjem vratarjev.",
        oprema: ["Ovratnice (4 barve)", "Stožci", "12 žog"],
        potek: ["4 serije po 4 min, 1 min odmora; nevtralni se zamenjajo z eno ekipo po 2 serijah.", "Ekipa v posesti: 6 podaj = točka, podaja skozi sredino do nevtralnega na nasprotni strani = 2.", "Obramba: osvojena žoga v sredini = 2, drugje = 1."],
        pravila: ["Nevtralni 2 dotika, ne smejo podati drug drugemu.", "Brez drsečih startov."],
        poudarki: ["Klic najbližjega: »Grem!« – drugi odgovori »Kritje!«.", "Oddaljeni ne lovi žoge, zoži prostor do sredine."],
        principi: ["O2", "O3", "O4"],
        progresija: ["Podaja skozi sredino šteje 3."], regresija: ["5v5 + 2 nevtralna, večje polje (32 × 18 m)."],
        intervali: "4 × 4 min / 1 min",
        merila: ["Obramba osvoji ≥ 2 žogi v sredini na serijo", "Podaj skozi sredino ≤ 2 na serijo"],
        povezavaSTekmo: "Kompaktna sredina prisili nasprotnika na krilo, kjer pritisk sproži bočna črta.",
        diagram: D_ZAPIRANJE,
      },
      {
        st: 0, del: "glavni", naslov: "Usmerjena igra 7v7 s srednjim koridorjem", zacetek: "62'", konec: "82'",
        cilj: "Prenos v igro z goli: ekipa brez žoge zapira srednji koridor in osvaja žogo v njem.",
        prostor: "2 igrišči 32 × 30 m, srednji koridor 10 m.",
        igralci: "Igrišče 1: 7v7 + 2 vratarja; igrišče 2: 7v7 + vratar + 2 mala vrata = 31.",
        oprema: ["2 gola 5 × 2 m", "2 mala vrata", "Ovratnice", "12 žog"],
        potek: ["3 serije po 5 min, 2 min odmora (ekipe zamenjajo igrišči po vsaki seriji).", "Gol po akciji skozi koridor = 2, po krilu = 1.", "Obramba: osvojena žoga v koridorju in zaključek v 6 s = 2."],
        pravila: ["Brez drsečih startov.", "Igrišče 2: na mala vrata samo z vodenjem."],
        poudarki: ["Ko je žoga na krilu, sredina se zoži.", "Ne pritiskaj sam – počakaj na kritje."],
        principi: ["O2", "O3", "O4", "PN1"],
        progresija: ["Gol po krilu šteje 0, če obramba ni prestopila v koridor."], regresija: ["Koridor 12 m, gol po krilu 2."],
        intervali: "3 × 5 min / 2 min",
        merila: ["Obramba osvoji ≥ 3 žoge v koridorju na serijo", "Napad skozi koridor ≤ 2 strela na serijo"],
        povezavaSTekmo: "Model igre: kompaktnost in usmerjanje (O2, O3) proti gradnji nasprotnika.",
        diagram: D_KORIDOR,
      },
      umirjanje("82'", "90'", "Kdo usmerja, kdo varuje in kdo zožuje, ko je žoga na krilu?"),
    ]),
    vratarji: [
      "0'–12': ogrevanje z igralci.",
      "12'–42': s trenerjem vratarjev; v 1v1 conah 1 in 2 lovita strel iz 8 m.",
      "42'–62': s trenerjem vratarjev (postavitev glede na žogo, kratka igra z nogo).",
      "62'–82': v golih igrišč 1 in 2.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Vsaka glavna vaja nagrajuje zapiranje sredine." },
      { kriterij: "Reprezentativnost igre", cilj: "7v7 s koridorjem ima smer in gole." },
      { kriterij: "Intenzivnost", cilj: "Zmerna (RPE ≈ 5)." },
      { kriterij: "Aktivni čas igralcev", cilj: "V 1v1 čaka največ 2 igralca na cono." },
      { kriterij: "Število ponovitev", cilj: "Vsak ≥ 12 akcij kot branilec 1v1." },
      { kriterij: "Kakovost odločanja", cilj: "Kdo gre, kdo varuje – slišen klic." },
      { kriterij: "Individualna vključenost", cilj: "Vsi v vseh vlogah (napad, obramba, nevtralni)." },
      { kriterij: "Prenos v tekmo", cilj: "Merilo v 7v7 s koridorjem doseženo." },
    ],
  },

  // ───────────────────────────── ČET 14. 1. ─────────────────────────────
  {
    ...skupno,
    id: "rezerva-2027-01-14-b",
    datum: "Četrtek, 14. 1. 2027 (T1-B3, predlog – različica B)",
    prioriteta: 2,
    tema: "Podaje in podpora po podaji: poda in se premakne, diagonalni kot, komunikacija",
    ciljTreninga: "Navaditi igralce, da po podaji takoj ponudijo novo rešitev in iščejo diagonalni kot.",
    problem: "Po podaji igralec obstane; prejemnik nima druge rešitve kot vrniti ali tvegati.",
    predpostavke: [
      "Dan prej prosto – zmerna obremenitev z več podajami kot tekom.",
      "Različica A ima na ta dan teste hitrosti; v B jih opravimo v T3 (22. 1.).",
    ],
    posebnosti: [
      "Ciljni RPE 5 · sRPE ≈ 450 AU.",
      "Vratarji igrajo z nogo v vajah 2 in 3 (podpora za hrbtom).",
    ],
    ucniIzidi: {
      kaj: "Podati in se v 2 s premakniti na nov kot (diagonalno, ne v linijo s podajo).",
      odlocitev: "Izbrati kot podpore glede na branilca: kjer prejemnika vidim, branilec pa podaje ne more prestreči.",
      prenos: "V igri 6v6 + 2 v dveh conah ≥ 3 točke na ekipo za podajo + prestop v podporo.",
    },
    vaje: st([
      {
        st: 0, del: "uvodni", naslov: "Ogrevanje s podajami v gibanju", zacetek: "0'", konec: "12'",
        cilj: "Segreti telo s podajami in dinamično mobilnostjo.",
        prostor: "Dve polovici 31 × 30 m.",
        igralci: "14 parov (28) + vratarji s trenerjem vratarjev.",
        oprema: ["14 žog"],
        potek: ["Pari se gibljejo po prostoru in si podajajo (4 min).", "Po podaji podajalec preteče 5 m mimo soigralca (3 min).", "Preventivno ogrevanje: nordijski upogib 1 × 5, kopenhagenska opora 2 × 10 s, 3 progresivni teki 30 m do 80 % (5 min)."],
        pravila: ["Podaja po tleh, z obema nogama."],
        poudarki: ["Po podaji ne stoj."],
        ...brez,
        povezavaSTekmo: "Gibanje po podaji je osnova kombinacij.",
      },
      {
        st: 0, del: "uvodni", naslov: "Podajni trikotniki: podaj in se premakni", zacetek: "12'", konec: "22'",
        cilj: "Avtomatizirati gibanje za žogo in sprejem z zadnjo nogo v smer naslednje podaje.",
        prostor: "7 trikotnikov s stranico 10 m po celem igrišču.",
        igralci: "7 × 4 = 28 (na začetnem stožcu 2 igralca); vratarji s trenerjem vratarjev.",
        oprema: ["21 stožcev", "7 žog"],
        potek: ["Podaj in teci za žogo na naslednji stožec (2 min v vsako smer).", "Sprejem z zadnjo nogo, podaja z drugim dotikom (2 min v vsako smer).", "Igra 1-2: podaja, vrnitev, podaja na tretjega (2 min)."],
        pravila: ["Največ 2 dotika.", "Kdor sprejme, pred tem pogleda naslednji stožec."],
        poudarki: ["Teci takoj, ko žoga zapusti nogo.", "Klic imena ali številke pred podajo."],
        principi: ["N6"],
        progresija: ["En dotik v zadnji minuti."], regresija: ["Stranica 8 m."],
        intervali: "5 × 2 min",
        merila: ["Žoga ne ustavi kroženja ≥ 90 s zapored"],
        povezavaSTekmo: "Sprejem v smer igre skrajša čas med dotikoma.",
        diagram: D_TRIKOTNIKI,
      },
      {
        st: 0, del: "glavni", naslov: "Trojke s kroženjem in senco (3 + 1)", zacetek: "22'", konec: "42'",
        cilj: "Po podaji poiskati nov diagonalni kot, ko senca zapre podajno linijo.",
        prostor: "7 kvadratov 12 × 12 m (4 zgoraj, 3 spodaj); osmi prostor za vratarje.",
        igralci: "7 × (3 + 1 senca) = 28; vratarji s trenerjem vratarjev v osmem prostoru.",
        oprema: ["28 stožcev", "10 žog", "Ovratnice za senco"],
        potek: ["Trojka drži žogo, senca zapira s 50 % (4 × 90 s, menjava sence).", "Pravilo kroženja: po podaji podajalec zamenja stranico kvadrata (4 × 90 s).", "Senca na 80 %, prestrežena žoga = senca zamenja tistega, ki je podal (2 × 2 min)."],
        pravila: ["2 dotika.", "Ne smeta stati dva na isti stranici."],
        poudarki: ["Trikotnik, ne linija.", "Kot podpore: vidim žogo in prostor za prejemnikom."],
        principi: ["N5", "N6"],
        progresija: ["1 dotik za igralca, ki je ravnokar prestopil."], regresija: ["Kvadrat 14 × 14 m, senca pasivna."],
        intervali: "8 × 90 s + 2 × 2 min, odmori 30 s",
        rotacije: "Senca se menja po vsaki seriji.",
        merila: ["≥ 10 zaporednih podaj pri senci na 50 %", "Prestrežene žoge ≤ 2 na minuto pri senci na 80 %"],
        povezavaSTekmo: "Vezna trojka, ki se po podaji premakne, nasprotniku ne dovoli zapreti vseh linij.",
        diagram: D_TROJKE,
      },
      {
        st: 0, del: "glavni", naslov: "6v6 + 2 jokerja v dveh conah: podaja in prestop", zacetek: "42'", konec: "62'",
        cilj: "Prenos v igro: podaja v drugo cono in takojšnja podpora podajalca.",
        prostor: "2 polji 31 × 30 m, vsako razdeljeno na coni A in B (15,5 m).",
        igralci: "2 × (6v6 + 2 jokerja) = 28; 3 vratarji s trenerjem vratarjev na pasu med poljema.",
        oprema: ["Ovratnice", "Stožci", "12 žog"],
        potek: ["4 serije po 4 min, 1 min odmora.", "Točka: podaja v drugo cono + podajalec v 3 s prestopi v isto cono in ponudi podporo.", "Ekipa sme imeti v drugi coni največ 3 igralce pred podajo."],
        pravila: ["Jokerja 2 dotika.", "Brez drsečih startov."],
        poudarki: ["Podaj in pojdi – ne obstani in ne glej za žogo.", "Komunikacija: »Za tabo!«, »Na sredi!«."],
        principi: ["N5", "N6", "N4"],
        progresija: ["Točka samo, če podajalec dobi žogo nazaj v drugi coni."], regresija: ["Prestop v 4 s, 4 igralci v drugi coni."],
        intervali: "4 × 4 min / 1 min",
        merila: ["≥ 3 točke na ekipo na serijo", "Podajalec v podpori v 3 s ≥ 7 od 10 prenosov"],
        povezavaSTekmo: "Tretji človek: podajalec, ki se premakne, postane naslednja rešitev.",
        diagram: D_DVE_CONI,
      },
      {
        st: 0, del: "glavni", naslov: "Posest z menjavo strani (13v13 + 2 jokerja)", zacetek: "62'", konec: "82'",
        cilj: "Uporabiti podporo po podaji za menjavo strani igre, ko se ena stran zapre.",
        prostor: "Celo igrišče 65 × 30 m, stranska koridorja po 6 m.",
        igralci: "13v13 + 2 jokerja = 28; vratarji s trenerjem vratarjev ob daljši strani.",
        oprema: ["Ovratnice", "Stožci", "15 žog"],
        potek: ["3 serije po 5 min, 2 min odmora (aktivni odmor: podaje v parih).", "Točka: žoga iz enega stranskega koridorja v drugega v največ 4 podajah.", "V koridorju je lahko le 1 igralec ekipe v posesti; branilec ne vstopa."],
        pravila: ["3 dotiki v sredini, 2 v koridorju.", "Jokerja na čelnih črtah 1 dotik."],
        poudarki: ["Kdor poda v koridor, takoj ponudi vrnitev diagonalno.", "Menjava strani v 2 podajah, če gre."],
        principi: ["N5", "N6", "N2"],
        progresija: ["Največ 3 podaje za menjavo strani."], regresija: ["Koridorja 8 m, 5 podaj."],
        intervali: "3 × 5 min / 2 min",
        merila: ["≥ 3 menjave strani na ekipo na serijo"],
        povezavaSTekmo: "Menjava strani po privabljanju (N2, N5) v gradnji napada.",
        diagram: D_MENJAVA,
      },
      umirjanje("82'", "90'", "Kam se premakneš po podaji in zakaj diagonalno?"),
    ]),
    vratarji: [
      "0'–22': ogrevanje s trenerjem vratarjev, nato igra z nogo v trikotniku.",
      "22'–62': s trenerjem vratarjev (podaje z nogo, prenosi na 25–30 m, sprejem pod pritiskom).",
      "62'–82': lovljenje predložkov z nizkim skokom (≤ 10 ponovitev), brez padcev na trdo.",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Vsaka vaja nagrajuje gibanje po podaji." },
      { kriterij: "Reprezentativnost igre", cilj: "Igra v dveh conah in menjava strani imata nasprotnika." },
      { kriterij: "Intenzivnost", cilj: "Zmerna (RPE ≈ 5)." },
      { kriterij: "Aktivni čas igralcev", cilj: "Nihče ne stoji, tudi v odmoru podaje." },
      { kriterij: "Število ponovitev", cilj: "Vsak ≥ 150 podaj." },
      { kriterij: "Kakovost odločanja", cilj: "Diagonalni kot namesto linije." },
      { kriterij: "Individualna vključenost", cilj: "Vsak je bil senca vsaj 2-krat." },
      { kriterij: "Prenos v tekmo", cilj: "Merilo v igri v dveh conah doseženo." },
    ],
  },

  // ───────────────────────────── SOB 16. 1. ─────────────────────────────
  {
    ...skupno,
    id: "2027-01-16-b",
    datum: "Sobota, 16. 1. 2027 (T1-B4, predlog – različica B; potrjena tekma nadomesti enoto)",
    prioriteta: 1,
    tema: "Test 30-15 IFT po prvem tednu osnovne priprave, sproščen rondo, igra 7v7 z vratarji – izhodiščno opazovanje",
    ciljTreninga: "Po petih dneh osnovne priprave izmeriti VIFT (osnova za intervale od 19. 1.) in zbrati izhodiščno oceno igre ekipe.",
    problem: "Ne vemo še, kako ekipa igra po odmoru: ali drži širino, ali ima podporo in kako reagira po izgubi.",
    predpostavke: [
      "Če je v soboto potrjena tekma, ta nadomesti enoto (največ 45 min na igralca), test 30-15 IFT pa se prestavi na ponedeljek 18. 1. (ogrevanje + test namesto prvih 40 min, moč tisti dan odpade); opazovalni list uporabi na tekmi.",
      "Opazovanje po številkah, brez imen; vsak trener opazuje eno ekipo.",
    ],
    posebnosti: [
      "Ciljni RPE 7 · sRPE ≈ 630 AU (test je maksimalen, nato nizka do zmerna obremenitev).",
      "Test je prestavljen z 11. 1.: prvi teden je osnovna priprava (145–160 utripov/min), test pride po privajanju – manj tveganja za mišične poškodbe; do torka 19. 1. je 72 ur.",
      "Malo prekinitev – trener popravlja le v odmorih.",
    ],
    ucniIzidi: {
      kaj: "Kako se pravilno izvaja test 30-15 (ritem, 3-m cona) ter igrati s širino in podporo za žogo.",
      odlocitev: "Po izgubi žoge v 5 s napasti žogo ali se umakniti za žogo – ne obstati.",
      prenos: "VIFT vsakega igralca določi razdalje intervalov 19. 1.; opazovalni list (širina, reakcija v 5 s) je izhodišče za T2.",
    },
    vaje: st([
      { ...V_OGREVANJE_TEST, zacetek: "0'", konec: "15'" },
      { ...V_IFT, zacetek: "15'", konec: "40'" },
      {
        st: 0, del: "glavni", naslov: "Rondo 5v2 – sproščeno po testu (+ vratarji z žogo)", zacetek: "40'", konec: "55'",
        cilj: "Ponovni stik z žogo po testu: nizka intenzivnost, veliko dotikov, pogled pred sprejemom.",
        prostor: "4 mreže 12 × 12 m v vrsti na eni polovici širine; druga polovica (65 × 13 m) z golom za vratarje.",
        igralci: "4 × 7 (5v2) = 28 igralcev v polju + 3 vratarji s trenerjem vratarjev = 31.",
        oprema: ["16 stožcev", "8 žog", "Majice", "Prenosni gol"],
        potek: ["Voda in postavitev (3 min).", "4 serije po 2 min, 1 min odmora z menjavo branilcev (11 min)."],
        pravila: ["2 dotika.", "Razcepna podaja (med branilcema) = točka.", "Kdor izgubi žogo, gre v sredino."],
        poudarki: ["Odprto telo in pogled pred sprejemom (N3).", "Gibanje, ki odpre podajno linijo (N6)."],
        principi: ["N3", "N6"],
        progresija: ["1 dotik v zadnji seriji."], regresija: ["3 dotiki."],
        intervali: "4 × 2 min / 1 min",
        vloge: "Vratarji: lovljenje nizkih in srednjih žog, podaje z nogo – brez skokov po testu.",
        merila: ["Vsaka skupina ≥ 2 razcepni podaji na serijo"],
        izvedba: ["Trener postavi 4 mreže 12 × 12 m in razdeli 4 skupine po 7 (5 zunaj, 2 v sredini).", "Na pisk 2 min igre z 2 dotikoma; razcepna podaja med branilcema = točka.", "Kdor izgubi žogo ali poda ven, zamenja branilca, ki je bil dlje v sredini.", "Po vsaki seriji 1 min hoje in pitja, nova para branilcev.", "Vratarji ob strani s trenerjem vratarjev: lovljenje nizkih in srednjih žog brez skokov."],
        napake: [{ napaka: "Po testu igralci stojijo in čakajo žogo.", popravek: "Po vsaki podaji korak v novo linijo – trener kliče »odpri«." }, { napaka: "Sprejem brez pogleda, žoga v branilca.", popravek: "Pogled čez ramo tik pred podajo; sprejem z nogo, ki je dlje od branilca." }],
        povezavaSTekmo: "Pogled in odprto telo pred sprejemom tudi v utrujenosti.",
        diagram: D_RONDO4,
      },
      {
        st: 0, del: "glavni", naslov: "Igra 7v7 z vratarji – izhodiščno opazovanje", zacetek: "55'", konec: "82'",
        cilj: "Opazovati igro brez navodil: širina, podpora, reakcija po izgubi – zapis za vsako ekipo (zmerna intenzivnost po testu).",
        prostor: "2 igrišči 32 × 30 m.",
        igralci: "Igrišče 1: 7v7 + 2 vratarja; igrišče 2: 7v7 + vratar + 2 mala vrata = 31.",
        oprema: ["Opazovalni listi (po številkah)", "Ovratnice", "12 žog", "2 gola 5 × 2 m", "2 mala vrata"],
        potek: ["2 seriji po 12 min, 3 min odmora (v odmoru en popravek na ekipo).", "Ekipe zamenjajo igrišči po 1. seriji.", "Vsak trener ima list: napad s širino da/ne, podpora za žogo da/ne, reakcija v 5 s po izgubi da/ne."],
        pravila: ["Prosta igra, prosti dotiki.", "Brez drsečih startov."],
        poudarki: ["Trener med serijo ne kriči navodil – opazuje in zapisuje.", "V odmoru: ena pohvala, en popravek."],
        principi: ["N5", "N6", "PO2"],
        progresija: [], regresija: ["Serije po 10 min."],
        intervali: "2 × 12 min / 3 min",
        vloge: "Glavni trener in pomočnika: vsak opazuje eno ekipo; trener vratarjev opazuje vratarje (začetek napada, igra z nogo).",
        merila: ["Opazovalni list izpolnjen za vse 4 ekipe", "Izhodišče zapisano: % napadov s širino, % reakcij v 5 s"],
        povezavaSTekmo: "Izhodiščna ocena določi poudarke v T2 in T3.",
        diagram: { ...D_TRI_KORIDORJI, naslov: "Igra 7v7 z vratarji – 2 igrišči 32 × 30 m (koridorji le za opazovanje, ne pravilo)", legenda: ["Prosta igra; trener na vsakem igrišču zapisuje širino, podporo in reakcijo v 5 s po izgubi", "Igrišče 2: vratar + 2 mala vrata"] },
      },
      umirjanje("82'", "90'", "Kaj smo ta teden reševali (pogled, kritje, podpora) in kaj je šlo danes najbolje?"),
    ]),
    vratarji: [
      "0'–40': standardizirano ogrevanje in 30-15 IFT kot igralci (en vratar na progo).",
      "40'–55': s trenerjem vratarjev – lovljenje nizkih/srednjih žog, podaje z nogo; brez skokov.",
      "55'–82': v golih obeh igrišč (tretji vratar vstopi v 2. seriji).",
    ],
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Izhodiščna ocena zbrana po številkah." },
      { kriterij: "Reprezentativnost igre", cilj: "7v7 z vratarji – blizu tekme." },
      { kriterij: "Intenzivnost", cilj: "Maksimalna v testu, nato nizka do zmerna (RPE dneva ≈ 7)." },
      { kriterij: "Aktivni čas igralcev", cilj: "Vsi igrajo ves čas (ni rezerv)." },
      { kriterij: "Število ponovitev", cilj: "VIFT za vsako številko; vsak ≥ 24 min igre." },
      { kriterij: "Kakovost odločanja", cilj: "Širina in reakcija po izgubi." },
      { kriterij: "Individualna vključenost", cilj: "Vsaka številka opažena vsaj enkrat." },
      { kriterij: "Prenos v tekmo", cilj: "Izhodišče za T2 zapisano." },
    ],
  },
];
