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

// --- Treningi -------------------------------------------------------------

export const treningi: Trening[] = [
  {
    id: "2026-12-04",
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
];

export function najdiTrening(id: string) {
  return treningi.find((t) => t.id === id);
}
