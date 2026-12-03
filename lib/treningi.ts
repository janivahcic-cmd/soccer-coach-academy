// Treningi NK Ljubljana U-15 (faza DESIGN).
// Vsaka vaja vsebuje 10 obveznih elementov iz MASTER PROMPTA 4.1, poglavje 3.
// Diagrami so podatki (enote = metri), izriše jih komponenta TaktičniDiagram.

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
  // 10 obveznih elementov (MASTER PROMPT 4.1, pogl. 3)
  cilj: string;
  prostor: string;
  igralci: string;
  oprema: string[];
  potek: string[];
  pravila: string[];
  poudarki: string[];
  principi: string[]; // kode Game Modela
  progresija: string[];
  regresija: string[];
  povezavaSTekmo: string;
  diagram?: Diagram;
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
};

// --- Diagrami -------------------------------------------------------------

const diagramRondo: Diagram = {
  naslov: "Rondo 5v2 – ena od 4 mrež (12 × 12 m)",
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

const diagramPozicijska: Diagram = {
  naslov: "Pozicijska igra 6v6 + 4 jokerji – eno od 2 igrišč (32 × 30 m)",
  sirina: 32,
  visina: 30,
  cone: [
    { x: 11, y: 0, s: 10, v: 30, poudarjena: true },
  ],
  stozci: [
    { x: 0, y: 0 }, { x: 32, y: 0 }, { x: 0, y: 30 }, { x: 32, y: 30 },
    { x: 11, y: 0 }, { x: 21, y: 0 }, { x: 11, y: 30 }, { x: 21, y: 30 },
  ],
  zoge: [{ x: 1.4, y: 15 }],
  igralci: [
    { x: 0.8, y: 15, ekipa: "GK", oznaka: "J" },
    { x: 31.2, y: 15, ekipa: "GK", oznaka: "J" },
    { x: 16, y: 0.8, ekipa: "N", oznaka: "J" },
    { x: 16, y: 29.2, ekipa: "N", oznaka: "J" },
    { x: 6, y: 10, ekipa: "A", oznaka: "1" },
    { x: 6, y: 21, ekipa: "A", oznaka: "2" },
    { x: 13, y: 15, ekipa: "A", oznaka: "3" },
    { x: 18, y: 8, ekipa: "A", oznaka: "4" },
    { x: 24, y: 19, ekipa: "A", oznaka: "5" },
    { x: 26, y: 6, ekipa: "A", oznaka: "6" },
    { x: 9, y: 14, ekipa: "B" },
    { x: 11, y: 22, ekipa: "B" },
    { x: 17.5, y: 13.5, ekipa: "B" },
    { x: 20, y: 16, ekipa: "B" },
    { x: 22, y: 5, ekipa: "B" },
    { x: 27, y: 17.5, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 1.4, y: 15 }, do: { x: 5.6, y: 10.6 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 6.4, y: 10.4 }, do: { x: 12.6, y: 14.6 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 13.4, y: 14.6 }, do: { x: 17.6, y: 8.6 }, vrsta: "podaja", oznaka: "3 – tretji igralec" },
    { od: { x: 18.4, y: 8.4 }, do: { x: 30.6, y: 14.6 }, vrsta: "podaja", oznaka: "4" },
    { od: { x: 24, y: 19 }, do: { x: 28, y: 22 }, vrsta: "tek" },
  ],
  legenda: [
    "Modri: posest (6) · Rdeči: brez posesti (6)",
    "J (rumeni) = vratarja kot globinska jokerja · J (sivi) = stranska jokerja (širina)",
    "Rumena črtkana cona = srednja cona (v njej ni preigravanja)",
    "Točka: žoga od enega globinskega jokerja do drugega",
    "Dvojna točka: če je pred tem vsaj ena kombinacija s tretjim igralcem",
  ],
};

const diagramIgra: Diagram = {
  naslov: "Igra 1-4-3-3 na 2 gola + rondo čakajoče ekipe (polovica igrišča, 52 × 68 m)",
  sirina: 52,
  visina: 68,
  cone: [
    { x: 0, y: 12, s: 52, v: 44, oznaka: "igralno polje 52 × 44 m" },
    { x: 18, y: 18, s: 16, v: 32, oznaka: "cona med linijami", poudarjena: true },
    { x: 8, y: 57, s: 16, v: 11 },
  ],
  goli: [
    { x: 0, y: 34, navpicen: true, velikost: 7.32 },
    { x: 52, y: 34, navpicen: true, velikost: 7.32 },
  ],
  igralci: [
    { x: 1.5, y: 34, ekipa: "GK" },
    { x: 8, y: 27, ekipa: "A", oznaka: "4" },
    { x: 8, y: 41, ekipa: "A", oznaka: "5" },
    { x: 15, y: 19, ekipa: "A", oznaka: "2" },
    { x: 15, y: 49, ekipa: "A", oznaka: "3" },
    { x: 14, y: 34, ekipa: "A", oznaka: "6" },
    { x: 26, y: 26, ekipa: "A", oznaka: "8" },
    { x: 26, y: 42, ekipa: "A", oznaka: "8" },
    { x: 36, y: 14, ekipa: "A", oznaka: "7" },
    { x: 36, y: 54, ekipa: "A", oznaka: "11" },
    { x: 40, y: 34, ekipa: "A", oznaka: "9" },
    { x: 50.5, y: 34, ekipa: "GK" },
    { x: 22, y: 34, ekipa: "B" },
    { x: 20, y: 24, ekipa: "B" },
    { x: 20, y: 44, ekipa: "B" },
    { x: 30, y: 30, ekipa: "B" },
    { x: 30, y: 38, ekipa: "B" },
    { x: 42, y: 22, ekipa: "B" },
    { x: 42, y: 30, ekipa: "B" },
    { x: 42, y: 38, ekipa: "B" },
    { x: 42, y: 46, ekipa: "B" },
    { x: 10, y: 59, ekipa: "N" }, { x: 16, y: 58.5, ekipa: "N" }, { x: 22, y: 59, ekipa: "N" },
    { x: 22.5, y: 66, ekipa: "N" }, { x: 16, y: 66.8, ekipa: "N" }, { x: 9.5, y: 66, ekipa: "N" },
    { x: 14, y: 62.5, ekipa: "B" }, { x: 18, y: 62.5, ekipa: "B" },
  ],
  zoge: [{ x: 9.2, y: 28.8 }],
  puscice: [
    { od: { x: 9.6, y: 29.2 }, do: { x: 13.2, y: 33.2 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 14.4, y: 33.6 }, do: { x: 9, y: 40.4 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 9, y: 41 }, do: { x: 25.4, y: 41.6 }, vrsta: "podaja", oznaka: "3 – med linije" },
    { od: { x: 37, y: 53 }, do: { x: 47, y: 43 }, vrsta: "tek" },
  ],
  legenda: [
    "Modri 1-4-3-3 (ekipa z 9 igra brez 9) · Rdeči: nasprotnik",
    "Spodnja črtkana cona 16 × 11 m: čakajoča ekipa v rondu (sivi = posest, rdeča = branilca) – ne stoji!",
    "Primer: CB → 6 → CB (povratna) → 8 med linijami (tretji igralec)",
  ],
};

const diagramIFT: Diagram = {
  naslov: "30-15 IFT – postavitev (2 vzporedni progi po 40 m na VU)",
  sirina: 46,
  visina: 34,
  cone: [
    { x: 3, y: 2, s: 3, v: 30, poudarjena: true },
    { x: 21.5, y: 2, s: 3, v: 30, poudarjena: true },
    { x: 40, y: 2, s: 3, v: 30, poudarjena: true },
    { x: 0, y: 17, s: 46, v: 0.01 },
  ],
  stozci: [
    { x: 3, y: 2 }, { x: 3, y: 32 }, { x: 6, y: 2 }, { x: 6, y: 32 },
    { x: 21.5, y: 2 }, { x: 21.5, y: 32 }, { x: 24.5, y: 2 }, { x: 24.5, y: 32 },
    { x: 40, y: 2 }, { x: 40, y: 32 }, { x: 43, y: 2 }, { x: 43, y: 32 },
  ],
  igralci: [
    { x: 4.5, y: 5, ekipa: "A" }, { x: 4.5, y: 9, ekipa: "A" }, { x: 4.5, y: 13, ekipa: "A" },
    { x: 4.5, y: 21, ekipa: "B" }, { x: 4.5, y: 25, ekipa: "B" }, { x: 4.5, y: 29, ekipa: "B" },
    { x: 1, y: 9, ekipa: "N", oznaka: "T" },
    { x: 1, y: 25, ekipa: "N", oznaka: "T" },
  ],
  puscice: [
    { od: { x: 6, y: 5 }, do: { x: 40, y: 5 }, vrsta: "tek", oznaka: "40 m" },
    { od: { x: 40, y: 7 }, do: { x: 6, y: 7 }, vrsta: "tek" },
  ],
  legenda: [
    "Rumene cone = 3-metrske tolerančne cone na začetku, sredini (20 m) in koncu (40 m)",
    "30 s teka (po zvočnih signalih) / 15 s pasivnega odmora; začetek 8 km/h, +0,5 km/h na stopnjo",
    "Proga A in proga B, vsaka do 14 igralcev (≈2 m prostora na igralca); T = trener, ki beleži stopnjo",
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
  naslov: "3v3 + 1 joker z vodenjem čez črto – eno od 4 igrišč (22 × 16 m)",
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
  naslov: "Testne postaje: šprint 30 m · CMJ · aktivna postaja (VU1/2)",
  sirina: 52,
  visina: 34,
  cone: [
    { x: 4, y: 3, s: 40, v: 6, poudarjena: true },
    { x: 4, y: 14, s: 12, v: 10, oznaka: "CMJ" },
    { x: 22, y: 14, s: 26, v: 18, oznaka: "aktivna postaja: podaje v trikotniku" },
  ],
  stozci: [
    { x: 5, y: 4 }, { x: 5, y: 8 }, { x: 35, y: 4 }, { x: 35, y: 8 }, { x: 40, y: 4 }, { x: 40, y: 8 },
  ],
  igralci: [
    { x: 4.5, y: 6, ekipa: "A" },
    { x: 37, y: 10.5, ekipa: "N", oznaka: "T" },
    { x: 10, y: 19, ekipa: "B" },
    { x: 7, y: 22, ekipa: "N", oznaka: "T" },
    { x: 27, y: 19, ekipa: "A" }, { x: 33, y: 26, ekipa: "A" }, { x: 39, y: 19, ekipa: "A" },
    { x: 30, y: 23, ekipa: "A" }, { x: 36, y: 23, ekipa: "A" },
  ],
  puscice: [
    { od: { x: 6.5, y: 6 }, do: { x: 34.5, y: 6 }, vrsta: "tek", oznaka: "šprint 30 m" },
    { od: { x: 27.8, y: 19.4 }, do: { x: 32.6, y: 25.4 }, vrsta: "podaja" },
    { od: { x: 33.6, y: 25.4 }, do: { x: 38.4, y: 19.6 }, vrsta: "podaja" },
  ],
  legenda: [
    "Rumena cona: šprint 30 m + 5 m za ustavljanje. T na cilju šprinta snema s telefonom v počasnem posnetku (pravokotno na ciljno črto)",
    "T pri CMJ snema skok z aplikacijo; roke na bokih ali z nihanjem – vedno enako kot v T8",
    "3 skupine po ~10, menjava postaj vsakih 7 min; nihče ne čaka pri miru",
  ],
};

// --- Treningi -------------------------------------------------------------

export const treningi: Trening[] = [
  {
    id: "2026-12-04",
    sklop: "December · prioriteta 1",
    datum: "Petek, 4. 12. 2026",
    ura: "18:00–19:00",
    trajanje: 60,
    lokacija: "VU, 1/2 igrišča",
    vreme: "Hladno",
    igralci: "27–28 igralcev + 3 vratarji",
    prioriteta: 1,
    tema: "Racionalnost igre v posesti: povratna podaja, dvojna podaja, tretji igralec, širina in globina",
    ciljTreninga:
      "Igralci prepoznajo, kdaj z dvojno podajo ali tretjim igralcem preigrati pritisk namesto duela, in to izvedejo z odprtim telesom in natančno podajo (prioriteta 3 vgrajena).",
    predpostavke: [
      "Trajanje 60 min (standard je 90) – manj vaj, brez ločenega tehničnega bloka.",
      "Polovica igrišča ≈ 52 × 68 m, umetna trava; 1 fiksni velik gol + 1 prenosni velik gol na sredinski črti.",
      "Trenerji: 2 trenerja + trener vratarjev (če ga ni, vratarji sledijo glavnemu delu kot jokerji).",
      "Oprema: 30 žog, ~40 stožcev, majice v 3 barvah (po 10).",
      "Tekma ta vikend ni znana: obremenitev je zmerna. Če je tekma v soboto (MD-1), igro (vaja 4) skrajšaj na 2 × 4 min in brez sprinterskih tekov.",
    ],
    posebnosti: [
      "Hladno vreme: igralci pridejo v dolgih rokavih, kapah in rokavicah; slojev ne slačijo pred koncem vaje 2.",
      "Vse vaje so pripravljene pred 18:00 (stožci, žoge, majice), da ni stanja med vajami.",
      "Prekinitve za korekcije max 20–30 s; raje individualna korekcija med igro kot ustavljanje vseh.",
      "Čakajoča ekipa nikoli ne stoji – ima svoj rondo.",
      "Pitje vode tudi v mrazu (odmora 18:18 in 18:36).",
    ],
    vaje: [
      {
        st: 1,
        naslov: "Aktivacija v parih z žogo",
        zacetek: "18:00",
        konec: "18:08",
        cilj: "Dvig telesne temperature v mrazu in priprava sprejema/podaje z odprtim telesom.",
        prostor: "Polovica igrišča, prosto gibanje v parih (14 parov).",
        igralci: "28 igralcev v parih; vratarji s trenerjem vratarjev.",
        oprema: ["14 žog"],
        potek: [
          "2 min: lahek tek s podajami v paru (razdalja 8–10 m), vmes mobilnost bokov in gležnjev v gibanju.",
          "3 min: podaja – sprejem z nogo, ki je dlje od soigralca – vodenje 3 m – podaja nazaj. Pred sprejemom pogled čez ramo.",
          "3 min: dvojna podaja v gibanju: A poda B, B vrne z enim dotikom v tek A (povratna podaja v prostor).",
        ],
        pravila: ["Nihče ne stoji: tudi igralec brez žoge se giblje.", "Zadnje 3 min: največ 2 dotika."],
        poudarki: [
          "Pogled čez ramo pred prihodom žoge.",
          "Sprejem v smeri igre, ne pod sabo.",
          "Povratna podaja v prostor pred soigralcem, ne v noge.",
        ],
        principi: ["N3"],
        progresija: ["En dotik pri povratni podaji.", "Pasivni tretji igralec, ki pritiska sprejemalca."],
        regresija: ["Večja razdalja in več dotikov."],
        povezavaSTekmo: "Sprejem z odprtim telesom je osnova za vsako kombinacijo v vajah 2–4 in na tekmi (N3).",
      },
      {
        st: 2,
        naslov: "Rondo 5v2 z razcepno podajo",
        zacetek: "18:08",
        konec: "18:18",
        cilj: "Hitra cirkulacija žoge in iskanje podaje med branilcema namesto duela.",
        prostor: "4 mreže 12 × 12 m.",
        igralci: "4 skupine po 7 (5v2). Pri 27 igralcih ena skupina 4v2.",
        oprema: ["16 stožcev", "8 žog (rezervne ob mrežah)", "Majice za branilce"],
        potek: [
          "5 napadalcev na robu, 2 branilca v sredini.",
          "Branilec, ki osvoji žogo ali povzroči napako, zamenja z napadalcem, ki je naredil napako.",
          "Serije po 2 min, po vsaki seriji obvezna menjava branilcev (mraz – nihče ne stoji dlje časa).",
        ],
        pravila: [
          "Največ 2 dotika.",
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
      },
      {
        st: 3,
        naslov: "Pozicijska igra 6v6 + 4 jokerji – tretji igralec",
        zacetek: "18:20",
        konec: "18:35",
        cilj: "Preigrati pritisk s povratno podajo in tretjim igralcem ter izkoristiti širino in globino.",
        prostor: "2 igrišči 32 × 30 m vzporedno; srednja cona 10 m označena.",
        igralci:
          "Na vsakem igrišču 6v6 + 2 stranska jokerja (širina) + 2 globinska jokerja. Globinski jokerji: 3 vratarji + 1 igralec (rotira).",
        oprema: ["16 stožcev", "12 žog", "Majice v 2 barvah", "Majice za jokerje"],
        potek: [
          "Ekipa v posesti igra od enega globinskega jokerja do drugega.",
          "Ob izgubi žoge druga ekipa takoj napada v isto smer (prehod).",
          "3 serije po 4 min, 1 min aktivni odmor (sprostilni tek, voda). Po vsaki seriji zamenjava stranskih jokerjev.",
        ],
        pravila: [
          "Točka: žoga od enega globinskega jokerja do drugega.",
          "Dvojna točka: če je bila v akciji vsaj ena kombinacija s tretjim igralcem.",
          "Jokerji: največ 2 dotika, ne smejo podati drug drugemu direktno.",
          "Igralci v polju: največ 3 dotiki.",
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
        diagram: diagramPozicijska,
      },
      {
        st: 4,
        naslov: "Igra 1-4-3-3 na 2 gola – kombinacije v igri",
        zacetek: "18:37",
        konec: "18:53",
        cilj: "Prenos kombinacij (povratna, dvojna podaja, tretji igralec) v igro z jasno strukturo 1-4-3-3.",
        prostor: "Igralno polje 52 × 44 m z velikima goloma; ob strani cona 16 × 11 m za rondo čakajoče ekipe.",
        igralci: "3 ekipe po 9–10 + vratar. 2 ekipi igrata, tretja igra rondo ob strani. Ekipa z 9 igra 1-4-3-3 brez 9.",
        oprema: ["2 velika gola (1 prenosni)", "Majice v 3 barvah", "10 žog za goloma", "4 stožci za cono ronda"],
        potek: [
          "4 tekme po 3,5 min, vmes 30 s za menjavo ekip.",
          "Zmagovalec ostane, pri izenačenju ostane ekipa, ki je dosegla več dvojnih točk.",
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
          "Varovanje: centralna branilca + 6 vedno za žogo (PO1).",
        ],
        principi: ["N1", "N4", "N5", "N6", "PO1"],
        progresija: ["Največ 3 dotiki za igralce v polju.", "Gol velja samo, če so vsi igralci ekipe čez sredinsko črto polja."],
        regresija: ["Brez omejitve dotikov in brez obveznega začetka pri vratarju."],
        povezavaSTekmo:
          "Igra v sistemu 1-4-3-3 z isto strukturo kot na tekmi; točkovanje nagrajuje racionalne kombinacije namesto duelov.",
        diagram: diagramIgra,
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
      },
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
  // ===================== PRIPRAVE · TEDEN 1 (11. – 17. 1. 2027) =====================
  {
    id: "2027-01-11",
    sklop: "Priprave · T1",
    datum: "Ponedeljek, 11. 1. 2027 (T1-1)",
    ura: "po urniku",
    trajanje: 90,
    lokacija: "VU",
    vreme: "Zima – predvidoma hladno",
    igralci: "27–28 igralcev + 3 vratarji",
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
      "Vratarji testa ne tečejo: specifično ogrevanje in tehnika s trenerjem vratarjev, nato rondo.",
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
        igralci: "3 skupine po ~10; vratarji s trenerjem vratarjev.",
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
          "FIFA 11+ 1. del (tekalne vaje, 8 min).",
          "Dinamično raztezanje in šprinterska abeceda (4 min).",
          "3 progresivni teki 40 m (60 %, 75 %, 85 %), med njimi hoja nazaj.",
        ],
        pravila: ["Vsak trener vodi ogrevanje po istem zapisu, da ga v T8 lahko ponovi."],
        poudarki: ["Brez maksimalnih šprintov pred testom."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "FIFA 11+ je preventivni program in osnova ogrevanja v celotnih pripravah.",
      },
      {
        st: 3,
        naslov: "30-15 Intermittent Fitness Test",
        zacetek: "35'",
        konec: "57'",
        cilj: "Izmeriti VIFT – osnova za individualne razdalje pri intervalnem teku (T1-2, T2).",
        prostor: "2 vzporedni progi po 40 m na VU (glej diagram).",
        igralci: "Proga A in B, vsaka 13–14 igralcev; na vsaki progi en trener beleži.",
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
        prostor: "4 mreže 12 × 12 m (kot 4. 12.).",
        igralci: "4 skupine po 7 (5v2) + vratarji vključeni kot napadalci.",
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
    id: "2027-01-13",
    sklop: "Priprave · T1",
    datum: "Sreda, 13. 1. 2027 (T1-2)",
    ura: "po urniku",
    trajanje: 90,
    lokacija: "VU",
    vreme: "Zima – predvidoma hladno",
    igralci: "27–28 igralcev + 3 vratarji",
    prioriteta: 1,
    tema: "Vzdržljivost: intervalni tek po VIFT in igra v posesti (prioriteta 1)",
    ciljTreninga:
      "Razvijati aerobno moč z individualno doziranim intervalnim tekom in z igro, ki nadaljuje racionalno igro v posesti (povratna podaja, tretji igralec).",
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
        prostor: "4 trikotniki 12 m na polovici VU.",
        igralci: "4 skupine po 7.",
        oprema: ["12 stožcev", "8 žog"],
        potek: [
          "FIFA 11+ 1. del (6 min).",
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
        konec: "32'",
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
        konec: "55'",
        cilj: "Nadaljevati prioriteto 1: preigrati pritisk s povratno podajo in tretjim igralcem.",
        prostor: "2 igrišči 32 × 30 m (kot 4. 12.).",
        igralci: "Na vsakem igrišču 6v6 + 2 stranska + 2 globinska jokerja (vratarji kot globinski jokerji).",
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
        diagram: diagramPozicijska,
      },
      {
        st: 4,
        naslov: "Igra 1-4-3-3 na 2 gola – 3 ekipe",
        zacetek: "57'",
        konec: "82'",
        cilj: "Prenos kombinacij v igro 1-4-3-3 ob zmerni obremenitvi.",
        prostor: "52 × 44 m z velikima goloma; rondo čakajoče ekipe ob strani.",
        igralci: "3 ekipe po 9–10 + vratar.",
        oprema: ["2 velika gola (1 prenosni)", "Majice v 3 barvah", "Žoge za goloma"],
        potek: ["6 tekem po 3,5 min, zmagovalec ostane; čakajoča ekipa rondo 6v3."],
        pravila: ["Gol po tretjem igralcu ali dvojni podaji = 2 točki.", "Začetek akcije pri vratarju."],
        poudarki: ["Struktura 1-4-3-3 pri gradnji (N1).", "Kdo je bil prost? – kratko vprašanje po akciji."],
        principi: ["N1", "N4", "N6", "PO1"],
        progresija: ["Največ 3 dotiki."],
        regresija: ["Brez obveznega začetka pri vratarju."],
        povezavaSTekmo: "Struktura in principi kot na tekmi 16. 1.",
        diagram: diagramIgra,
      },
      {
        st: 5,
        naslov: "Ohlajanje",
        zacetek: "82'",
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
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Intervali po VIFT + igra s prioriteto 1." },
      { kriterij: "Reprezentativnost igre", cilj: "Vaji 3 in 4 z nasprotnikom, smerjo in prehodom." },
      { kriterij: "Intenzivnost", cilj: "Zmerna (RPE ekipe 5–6)." },
      { kriterij: "Aktivni čas igralcev", cilj: "≥ 65 od 90 min." },
      { kriterij: "Število ponovitev", cilj: "24 intervalov na igralca; ≥ 15 kombinacij s tretjim igralcem." },
      { kriterij: "Kakovost odločanja", cilj: "Manj preigravanj v srednji coni kot 4. 12." },
      { kriterij: "Individualna vključenost", cilj: "Vsak igralec v pravi VIFT skupini." },
      { kriterij: "Prenos v tekmo", cilj: "Opazuj kombinacije s tretjim igralcem na tekmi 16. 1." },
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
    igralci: "27–28 igralcev + 3 vratarji",
    prioriteta: 1,
    tema: "Testi CMJ in šprint 30 m, osnovni program moči, igra 3v3 + 1",
    ciljTreninga:
      "Izmeriti eksplozivnost in hitrost, naučiti tehniko osnovnih vaj moči (lastna teža, v paru) in kratko visoko intenzivno igro (MD-2).",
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
        naslov: "Ogrevanje: FIFA 11+ in šprinterska abeceda",
        zacetek: "0'",
        konec: "15'",
        cilj: "Popolna priprava na maksimalne šprinte in skoke.",
        prostor: "Polovica VU1/2.",
        igralci: "Vsi.",
        oprema: ["Stožci"],
        potek: ["FIFA 11+ 1. in 2. del (10 min).", "Šprinterska abeceda + 3 pospeški 20 m (5 min)."],
        pravila: ["Enako ogrevanje bo pred testom v T8."],
        poudarki: ["Kakovost doskoka pri vajah 2. dela FIFA 11+ (kolena nad prsti)."],
        principi: [],
        progresija: [],
        regresija: [],
        povezavaSTekmo: "Preventiva poškodb kolena in gležnja.",
      },
      {
        st: 2,
        naslov: "Testne postaje: šprint 30 m · CMJ · aktivna postaja",
        zacetek: "15'",
        konec: "38'",
        cilj: "Izhodiščne vrednosti hitrosti in eksplozivne moči.",
        prostor: "VU1/2: proga 35 m, prostor za CMJ, trikotniki za podaje (glej diagram).",
        igralci: "3 skupine po ~10, menjava vsakih 7 min.",
        oprema: ["2 telefona", "6 stožcev", "10 žog", "Seznam igralcev"],
        potek: [
          "Šprint: 2 poskusa, start iz mirovanja 0,5 m za črto, vmes 2 min odmora (aktivna postaja).",
          "CMJ: 3 skoki, vmes 30 s; šteje najboljši.",
          "Aktivna postaja: podaje v trikotniku z dvojno podajo.",
        ],
        pravila: ["Vsak igralec vedno enako izvede start in skok (zapiši izvedbo za T8)."],
        poudarki: ["Snemanje pravokotno na ciljno črto, telefon na stativu ali trdni podlagi."],
        principi: [],
        progresija: [],
        regresija: ["Igralec z bolečino ne izvaja šprinta."],
        povezavaSTekmo: "Hitrost in eksplozivnost sta ključni v prehodih in duelih.",
        diagram: diagramTesti,
      },
      {
        st: 3,
        naslov: "Osnovni program moči (lastna teža, v paru)",
        zacetek: "40'",
        konec: "55'",
        cilj: "Naučiti tehniko vaj moči in preventivnih vaj, ki jih bomo stopnjevali do T5.",
        prostor: "Polovica VU1/2, pari.",
        igralci: "14 parov.",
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
        prostor: "4 igrišča 22 × 16 m s končnima conama 2,5 m.",
        igralci: "4 × (3v3 + 1 joker) = 28 igralcev.",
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
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: "Vsi testirani; tehnika moči naučena." },
      { kriterij: "Reprezentativnost igre", cilj: "3v3 + 1 z jasno smerjo in prehodi." },
      { kriterij: "Intenzivnost", cilj: "Visoka pri šprintih in 3v3, nizka pri moči." },
      { kriterij: "Aktivni čas igralcev", cilj: "Aktivna postaja pri testih – nihče ne stoji." },
      { kriterij: "Število ponovitev", cilj: "2 šprinta, 3 skoki, 2 kroga moči na igralca." },
      { kriterij: "Kakovost odločanja", cilj: "3v3: uporaba jokerja namesto duela." },
      { kriterij: "Individualna vključenost", cilj: "Prilagoditev za igralce v hitri rasti." },
      { kriterij: "Prenos v tekmo", cilj: "Svežina za soboto – brez utrujenosti v petek." },
    ],
  },
  {
    id: "2027-01-15",
    sklop: "Priprave · T1",
    datum: "Petek, 15. 1. 2027 (T1-4)",
    ura: "po urniku",
    trajanje: 60,
    lokacija: "MU ali ODBOJ",
    vreme: "Zima – predvidoma hladno",
    igralci: "27–28 igralcev + 3 vratarji",
    prioriteta: 1,
    tema: "Aktivacija pred tekmo, osnovna organizacija standardnih situacij, plan minut",
    ciljTreninga: "Svežina za tekmo 16. 1., jasna organizacija ekipe in razdelitev minut (največ 45 min na igralca).",
    predpostavke: [
      "Tekma traja 2 × 40 min. Če je na tekmo prijavljenih manj igralcev, razdeli preostale na naslednjo tekmo zimske lige (30./31. 1.).",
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
        prostor: "4 mreže 12 × 12 m.",
        igralci: "4 skupine po 7.",
        oprema: ["16 stožcev", "8 žog"],
        potek: [
          "FIFA 11+ 1. del skrajšano (5 min).",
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
        igralci: "Ekipa A (1. polčas) proti ekipi B (2. polčas) v skupinah po 7.",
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
          "Ekipa 1 igra 1. polčas, ekipa 2 igra 2. polčas (40 min na igralca).",
          "Vratarji: 2 vratarja po en polčas, tretji začne naslednjo tekmo.",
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
];

export function najdiTrening(id: string) {
  return treningi.find((t) => t.id === id);
}
