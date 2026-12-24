// Zimski odmor in priprave NK Ljubljana U-15 (sezona 2026/27, spomladanski del).
// Odmor: 19. 12. 2026 – 10. 1. 2027 · Priprave: 11. 1. – 13. 3. 2027 (9 tednov)
// Zimska liga od 16./17. 1. 2027 · Prva prvenstvena tekma: 13. 3. 2027.

export const PRIPRAVE = {
  ritemTekem: "vsakih 14 dni",
  zacetek: "11. 1. 2027",
  prvaTekmaZimskaLiga: "16./17. 1. 2027",
  prvaPrvenstvena: "13. 3. 2027",
  tednov: 9,
  treningovNaTeden: 4,
};

export const predpostavke = [
  "Tekmovalni ritem: zimska liga vsakih 14 dni (16./17. 1., 30./31. 1., 13./14. 2., 27./28. 2.); prva prvenstvena tekma 13. 3. – 14 dni po zadnji tekmi zimske lige.",
  "Dva tipa mikrocikla: teden s tekmo (T1, T3, T5, T7, T9) in teden brez tekme z interno igro (T2, T4, T6, T8).",
  "Obseg: 4 × 90 min na teden (T1–T5, T7–T8); T6 razbremenitev 3 × 75 min; T9 brušenje forme 75 / 75 / 60 / 60 min. Dnevi in igrišča sledijo tedenskemu urniku, vsebine se razporedijo po pravilih razporeda.",
  "Oprema: stožci, žoge, markirne majice, telefon (meritve s počasnim posnetkom). Moč z lastno težo in v paru.",
  "Prostori: VU (veliko UT), VU1/2, MU (malo UT), ODBOJ (dvorana), tekaška steza Trikotnik.",
  "Kader: 28 igralcev v polju + 3 vratarji. V zimski ligi igrata dve ekipi, zato vsak igralec dobi tekmovalne minute.",
];

// --- Zimski odmor -----------------------------------------------------------

export type OdmorTrening = {
  oznaka: string;
  trajanje: string;
  vsebina: string[];
};

export type OdmorTeden = {
  teden: string;
  datumi: string;
  cilj: string;
  treningi: OdmorTrening[];
};

export const krogMoci = {
  naslov: "Krog moči (brez opreme)",
  vaje: [
    "10 počepov (počasi dol, hitro gor)",
    "8 izpadnih korakov na nogo",
    "12 dvigov medenice (glute bridge)",
    "8 sklec (po potrebi na kolenih)",
    "30 s opora na podlahteh (plank)",
    "20 s stranska opora na vsako stran",
    "10 počasnih dvigov na prste na eni nogi (vsaka noga)",
  ],
  opomba: "Med vajami 15 s, med krogi 1–2 min odmora. Kakovost gibanja je pomembnejša od hitrosti.",
};

export const odmor: OdmorTeden[] = [
  {
    teden: "Teden 1",
    datumi: "19. – 27. 12. 2026",
    cilj: "Popoln telesni in mentalni počitek.",
    treningi: [
      {
        oznaka: "Aktivni počitek",
        trajanje: "po želji",
        vsebina: [
          "Brez strukturiranih treningov.",
          "Gibanje za zabavo: sprehodi, sankanje, drsanje, kolo, igra z žogo s prijatelji.",
          "Dovolj spanja (9–10 ur) in redni obroki.",
        ],
      },
    ],
  },
  {
    teden: "Teden 2",
    datumi: "28. 12. 2026 – 3. 1. 2027",
    cilj: "Ohraniti aerobno osnovo in pripraviti mišice na obremenitev.",
    treningi: [
      {
        oznaka: "Trening A",
        trajanje: "40 min",
        vsebina: [
          "5 min ogrevanje (lahek tek, kroženja, poskoki).",
          "20 min neprekinjen tek v tempu, pri katerem lahko govoriš.",
          "Krog moči – 2 kroga.",
          "5 min raztezanje doma.",
        ],
      },
      {
        oznaka: "Trening B",
        trajanje: "35 min",
        vsebina: [
          "5 min ogrevanje.",
          "15 min žoga: žongliranje (obe nogi), vodenje z menjavami smeri, podplat, igra ob steno (če je možno).",
          "Intervali: 2 seriji × (6 × 15 s hiter tek / 15 s hoja), med serijama 3 min hoje.",
        ],
      },
      {
        oznaka: "Trening C",
        trajanje: "40 min",
        vsebina: [
          "5 min ogrevanje.",
          "25 min tek v pogovornem tempu, na koncu 4 × 20 s pospešek (ne šprint).",
          "Krog moči – 2 kroga.",
        ],
      },
    ],
  },
  {
    teden: "Teden 3",
    datumi: "4. – 10. 1. 2027",
    cilj: "Pripraviti se na začetek priprav in prvo tekmo zimske lige.",
    treningi: [
      {
        oznaka: "Trening A",
        trajanje: "45 min",
        vsebina: [
          "5 min ogrevanje.",
          "25 min neprekinjen tek v pogovornem tempu.",
          "Krog moči – 3 krogi.",
        ],
      },
      {
        oznaka: "Trening B",
        trajanje: "40 min",
        vsebina: [
          "10 min ogrevanje z dinamičnim raztezanjem.",
          "Intervali: 2 seriji × (8 × 15 s hiter tek / 15 s hoja), med serijama 3 min hoje.",
          "6 × 20 m pospešek (hoja nazaj kot odmor).",
          "10 min žoga.",
        ],
      },
      {
        oznaka: "Trening C",
        trajanje: "40 min",
        vsebina: [
          "5 min ogrevanje.",
          "20 min tek, nato 4 × (30 s hitro / 30 s lahek tek).",
          "Krog moči – 2 kroga.",
        ],
      },
    ],
  },
];

export const odmorPravila = [
  "Med treningi vsaj en dan premora; zamujenega treninga ne nadoknaduj z dvojnim.",
  "Ob ostri bolečini, bolečini v kolenu/peti ali bolezni trening izpusti in obvesti trenerja.",
  "V mrazu se obleci v sloje, ogrevanje naj bo daljše; ne teci po poledenelih poteh.",
  "Po vsakem treningu zapiši: datum, trajanje (min), napor 1–10 (RPE). Dnevnik prinesi/pošlji trenerju 11. 1.",
];

// --- Testiranje -------------------------------------------------------------

export type Test = { test: string; kaj: string; kdaj: string; opomba?: string; cilj?: string };

export const testi: Test[] = [
  {
    test: "Telesna višina, sedna višina, telesna masa",
    kaj: "Biološka zrelost (ocena odmika od PHV) in hitrost rasti",
    kdaj: "T1 (11. 1.), nato vsake 4 tedne",
    opomba: "Merilni trak in tehtnica. Hitrost rasti > ~7 cm/leto = obdobje hitre rasti: −10 % volumna skokov in šprintov.",
    cilj: "Seznam igralcev v hitri rasti posodobljen vsake 4 tedne",
  },
  {
    test: "30-15 IFT (intermitentni test vzdržljivosti)",
    kaj: "Intermitentna vzdržljivost; VIFT določa osebne razdalje intervalov",
    kdaj: "T1 (pon 11. 1.) in T8 (pon 1. 3.)",
    opomba: "Zvočni posnetek s telefona prek prenosnega zvočnika; skupine po 8–10; proga 40 m s črtami na 3 m.",
    cilj: "VIFT +0,5–1,0 km/h (povprečje ekipe); nihče slabši od T1",
  },
  {
    test: "Skok iz polčepa z zamahom (CMJ)",
    kaj: "Eksplozivna moč nog",
    kdaj: "T1 (čet 14. 1.) in T8 (čet 4. 3.)",
    opomba: "Aplikacija za merjenje skoka (počasni posnetek); 3 skoki, šteje najboljši.",
    cilj: "≥ izhodišče T1; padec > 5 % = znak utrujenosti",
  },
  {
    test: "Šprint 30 m z vmesnim časom na 10 m",
    kaj: "Pospešek (0–10 m) in največja hitrost (10–30 m)",
    kdaj: "T1 (čet 14. 1., po popolnem ogrevanju) in T8 (čet 4. 3.)",
    opomba: "Dva telefona s počasnim posnetkom (10 m in 30 m); start iz mirovanja 0,5 m za črto. Ročna štoparica za primerjavo ni dovolj natančna.",
    cilj: "10 m in 30 m enako ali hitreje kot v T1",
  },
  {
    test: "Šprint 20 m z vodenjem + proga s 3 rezi",
    kaj: "Hitrost z žogo in primanjkljaj žoge (čas z žogo − čas brez žoge na 20 m)",
    kdaj: "T1 (takoj za šprintom 30 m) in T8",
    opomba: "Isti start in posnetek; žoga mora prečkati cilj pod nadzorom (≤ 2 m od igralca). Proga s 3 rezi: 4 × 5 m, levo–desno; zapiši čas in napake.",
    cilj: "Primanjkljaj žoge manjši kot v T1",
  },
];

// --- Periodizacija ----------------------------------------------------------

export type Teden = {
  st: number;
  datumi: string;
  mezocikel: 1 | 2 | 3;
  obremenitev: number; // % ciljne tekmovalne tedenske obremenitve
  fokusTelesni: string;
  fokusNogomet: string;
  tekma: string;
  minute?: string;
};

export type Mezocikel = {
  st: 1 | 2 | 3;
  naslov: string;
  tedni: string;
  cilj: string;
  merila?: string[];
};

export const mezocikli: Mezocikel[] = [
  {
    st: 1,
    naslov: "Osnovna faza",
    tedni: "T1–T3 (11. 1. – 31. 1.)",
    cilj: "Aerobna moč (85 → 90 % VIFT, 155–170 / min), osnovna moč in tehnika gibanja, koordinacija; pospešek od T2 z dolgimi odmori (2–3 min).",
    merila: ["Testiranih 100 % igralcev v T1", "≥ 80 % igralcev opravi 15/15 pri 90 % VIFT brez izpada", "Tedenska obremenitev 60 → 85 % ciljne"],
  },
  {
    st: 2,
    naslov: "Specialna faza",
    tedni: "T4–T6 (1. 2. – 21. 2.)",
    cilj: "Specialna vzdržljivost (160–180 / min) z malimi igrami, specialna moč in pliometrija (80–100 kontaktov), ponavljajoči šprinti; vrhunec 1 v T5 (100 %), razbremenitev v T6 (70 %, 3 × 75 min).",
    merila: ["Padec hitrosti v ponavljajočih šprintih ≤ 8 %", "Osvojitev žoge v 6 s po izgubi ≥ 40 %", "Počutje ≥ 4 ob koncu T6"],
  },
  {
    st: 3,
    naslov: "Situacijska faza in brušenje forme",
    tedni: "T7–T9 (22. 2. – 13. 3.)",
    cilj: "Hitrostna vzdržljivost (> 175 / min), kontrast moč–hitrost v T7 (vrhunec 2), ponovni testi v T8, brušenje forme v T9 (−40–50 % volumna) pred prvenstveno tekmo 13. 3.",
    merila: ["VIFT +0,5–1,0 km/h proti T1", "Šprint 30 m in CMJ ≥ T1", "Počutje ≥ 4 pri ≥ 90 % igralcev na MD-1"],
  },
];

export const tedni: Teden[] = [
  { st: 1, datumi: "11. – 17. 1.", mezocikel: 1, obremenitev: 60, fokusTelesni: "Osnovna faza: testiranje, aerobna osnova 85 % VIFT, osnovna moč (2 ×: moč + krog trupa), tehnika doskoka", fokusNogomet: "Rondo, pozicijska igra; prioriteta 1 (N3, N2)", tekma: "Zimska liga 16./17. 1.", minute: "Največ 45 min na igralca" },
  { st: 2, datumi: "18. – 24. 1.", mezocikel: 1, obremenitev: 75, fokusTelesni: "Osnovna faza: intervali 15/15 pri 90 % VIFT, moč stopnja 2 + moč B, prva hitrost (2–3 min odmora)", fokusNogomet: "Prioriteta 1 (N5, N6), osnove kompaktnosti (O3, O4)", tekma: "Brez tekme – interna igra (turnir 4 ekip po 7)" },
  { st: 3, datumi: "25. – 31. 1.", mezocikel: 1, obremenitev: 85, fokusTelesni: "Osnovna faza (prehod): male igre 3v3 + joker 160–175 / min, enonožna moč + pliometrija 84 kontaktov", fokusNogomet: "Prioriteta 1 – tretji igralec pod pritiskom; prehod v obrambo (PO2)", tekma: "Zimska liga 30./31. 1.", minute: "Največ 60 min na igralca" },
  { st: 4, datumi: "1. – 7. 2.", mezocikel: 2, obremenitev: 95, fokusTelesni: "Specialna faza: male igre 160–180 / min, ponavljajoči šprinti 2 × 6 × 15 m, moč stopnja 3 + pliometrija 90 kontaktov", fokusNogomet: "Prioriteta 2 – usklajen presing (O1, O2); prehod v napad (PN1–PN3)", tekma: "Brez tekme – interna igra (turnir 4 ekip z visokim pritiskom)" },
  { st: 5, datumi: "8. – 14. 2.", mezocikel: 2, obremenitev: 100, fokusTelesni: "Specialna faza – vrhunec 1: največji volumen moči (80 kontaktov), ponavljajoči šprinti 2 × 6 × 20 m, leteči šprinti", fokusNogomet: "Prioriteti 1 + 2 v igri 11v11; vloge po pozicijah", tekma: "Zimska liga 13./14. 2.", minute: "Največ 70 min na igralca" },
  { st: 6, datumi: "15. – 21. 2.", mezocikel: 2, obremenitev: 70, fokusTelesni: "Razbremenitev: 3 × 75 min, moč −40 % (2 kroga), hitrost 1 serija; intenzivnost ostane", fokusNogomet: "Tehnika, finta, zaključek; individualni razvojni cilji", tekma: "Brez tekme – razbremenitev (3 treningi + prost vikend)" },
  { st: 7, datumi: "22. – 28. 2.", mezocikel: 3, obremenitev: 100, fokusTelesni: "Situacijska faza – vrhunec 2: kontrast moč-hitrost (60 kontaktov), hitrostna vzdržljivost > 175 utripov/min", fokusNogomet: "Celoten model igre; standardne situacije v napadu", tekma: "Zimska liga 27./28. 2.", minute: "Največ 80 min na igralca" },
  { st: 8, datumi: "1. – 7. 3.", mezocikel: 3, obremenitev: 90, fokusTelesni: "Ponovni testi: pon 30-15 IFT · tor prosto · čet šprint/CMJ po 72 h, nato moč (vzdrževanje)", fokusNogomet: "Standardne situacije v obrambi; generalka v strukturi prvenstvene tekme", tekma: "Brez tekme – priporočena prijateljska tekma 6./7. 3. (generalka, potrdi termin)" },
  { st: 9, datumi: "8. – 13. 3.", mezocikel: 3, obremenitev: 60, fokusTelesni: "Brušenje forme: pon 75 · sre 75 · čet 60 · pet 60 min; volumen −40–50 %, intenzivnost ostane, brez testov", fokusNogomet: "Priprava na nasprotnika", tekma: "PRVENSTVO 13. 3." },
];

// --- Tedenski mikrocikel ----------------------------------------------------
// Teden S TEKMO (T1, T3, T5, T7, T9): MD-5 … MD-1 (mikrocikel).
// Teden BREZ TEKME (T2, T4, T6, T8): mikrocikelBrezTekme.

export type DanMikrocikla = {
  dan: string;
  trajanje: number;
  prostor: string;
  telesno: string;
  nogomet: string[];
  primer: string;
};

export const mikrocikel: DanMikrocikla[] = [
  {
    dan: "MD+1 / MD+2 (po tekmi)",
    trajanje: 0,
    prostor: "—",
    telesno: "1–2 prosta dneva. Sledi teden brez tekme. Igralci z < 45 min igre opravijo dopolnilni del (2 × 4 min male igre) na prvem treningu.",
    nogomet: [],
    primer: "—",
  },
  {
    dan: "MD-4 · moč in napetost",
    trajanje: 90,
    prostor: "MU ali VU1/2",
    telesno: "Majhni prostori: veliko pospeškov, zaviranj in dvobojev. Moč A 20 min (lastna teža, v paru, tempo 3-1-1) in pliometrija po fazi (40–60 / 80–100 / 60–80 kontaktov). Cilj: RPE 7, obnova do MD-1.",
    nogomet: [
      "Individualno: sprejem in prvi dotik pod pritiskom (N3) v ogrevanju.",
      "Skupinsko: igre 3v3–5v5 z jokerji, 1v1 in 2v1.",
    ],
    primer: "Preventivno ogrevanje (15′) · taktična vaja v obrambi (12–15′) · moč A (20′) · igra po pozicijah (24′) · 1v1 ali predložek (10–12′) · ohlajanje (6′)",
  },
  {
    dan: "MD-3 · vzdržljivost in trajanje",
    trajanje: 90,
    prostor: "VU (v osnovni fazi občasno začetek na Trikotniku)",
    telesno: "Največji prostori in najdaljše serije tedna; v osnovni fazi tudi intervali 15/15 po VIFT. Zadnji visoki dražljaj pred tekmo. Cilj: RPE 7–8.",
    nogomet: [
      "Skupno: igre 8v8–11v11 po fazah modela igre.",
      "Sektorsko: obrambna linija + šestica, vezna vrsta + napad.",
    ],
    primer: "Ogrevanje z žogo (15′) · pozicijska igra 8v8 + 3 (20′) · sektorski del (20′) · igra 10v10, 3 × 8′ (30′) · ohlajanje (5′)",
  },
  {
    dan: "MD-2 · hitrost in eksplozivnost",
    trajanje: 90,
    prostor: "VU1/2",
    telesno: "Šprinti 15–30 m pri ≥ 95 % (≤ 6 s): 2 seriji × 3–4, 2–3 min aktivnega odmora, 7 min med serijama (T1–T5: moč B – trup in preventiva – v odmoru). Kratke igre visoke kakovosti. Cilj: RPE 6, brez padca hitrosti > 3 %.",
    nogomet: [
      "Pozicijsko: zaključek, 1v1 na krilu (N7), gradnja s centralnima branilcema.",
      "Skupinsko: hitri prehodi 3v2, 4v3.",
    ],
    primer: "Ogrevanje C (15′) · hitrost 2 seriji + moč B (20′) · prehodi 4v3 z zaključkom (18–20′) · predložek (12′) · zaključek (10′) · rondo (9′) · ohlajanje (6′)",
  },
  {
    dan: "MD-1 · aktivacija",
    trajanje: 90,
    prostor: "MU ali ODBOJ",
    telesno: "Nizek volumen (RPE ≈ 3): 1 serija × 4 reakcijski šprinti, 2–3 min odmora. Brez kondicije in moči. V T9 60 min.",
    nogomet: [
      "Rondo in reakcijske igre.",
      "Standardne situacije in kratka taktična priprava na nasprotnika.",
    ],
    primer: "Ogrevanje B + rondo 5v2 (15′) · struktura gradnje nizke intenzivnosti (20′) · standardne situacije (23′) · reakcijski šprinti 1 serija (12′) · zaključek (12′) · plan tekme (8′)",
  },
];

export type TreningTedna = {
  trening: string;
  trajanje: string;
  prostor: string;
  telesno: string;
  nogomet: string[];
  primer: string;
};

/** Teden brez tekme (T2, T4, T8; T6 = razbremenitev s 3 treningi). */
export const mikrocikelBrezTekme: TreningTedna[] = [
  {
    trening: "Trening 1 · moč in napetost",
    trajanje: "90 min (T6: 75)",
    prostor: "MU ali VU1/2",
    telesno: "Kot MD-4: majhni prostori, dvoboji, pospeški + 20 min moči in pliometrije. Igralci z malo minutami na zadnji tekmi: dodatno 2 × 4 min male igre.",
    nogomet: ["Tehnika pod pritiskom (N3).", "Male igre 3v3–5v5, 1v1 in 2v1."],
    primer: "Preventivno ogrevanje (15′) · taktična vaja v obrambi (12′) · moč A (18–20′) · taktična vaja (25′) · igra 7v7 (14′) · ohlajanje (6′)",
  },
  {
    trening: "Trening 2 · vzdržljivost (največji volumen tedna)",
    trajanje: "90 min",
    prostor: "VU",
    telesno: "Največji prostori in najdaljše serije tedna; v osnovni fazi dodatno intervali 15/15 po VIFT. Cilj: RPE 7–8.",
    nogomet: ["Pozicijske igre 8v8 + 3.", "Igra 10v10 po fazah modela igre, sektorski del."],
    primer: "Ogrevanje z žogo (15′) · pozicijska igra (20′) · sektorski del (20′) · igra 10v10, 3 × 10′ (35′)",
  },
  {
    trening: "Trening 3 · hitrost in eksplozivnost",
    trajanje: "90 min (T6: 75)",
    prostor: "VU1/2",
    telesno: "Šprinti 15–30 m po ponavljalni metodi (≥ 95 %, 2–3 min med ponovitvami, 7 min med serijama; v T2 in T4 moč B v odmoru). Vedno spočiti igralci.",
    nogomet: ["Prehodi 3v2, 4v3 z zaključkom.", "Pozicijski bloki: krila 1v1 (N7), zaključek (N8), gradnja s centralnima branilcema."],
    primer: "Ogrevanje C (15′) · hitrost 2 seriji + moč B (20–24′) · prehodi ali osvoji in zaključi (20′) · krila (12′) · zaključek (8–10′) · rondo (5′) · ohlajanje (6′)",
  },
  {
    trening: "Trening 4 · interna igra",
    trajanje: "90 min",
    prostor: "VU",
    telesno: "Nadomesti tekmo, da tedenska obremenitev ne pade: turnir 4 ekip po 7, 3 krogi × 18 min (≈ 54 min igre na igralca) v T2 in T4. V T8 priporočena prijateljska tekma (generalka, potrdi termin).",
    nogomet: ["Dve ekipi v 1-4-3-3; tretja skupina igra drugo polovico ali 7v7 ob strani.", "Opazovanje prioritet po kodah principov (kot pri analizi tekme)."],
    primer: "Ogrevanje B + rondo (15′) · turnir 3 × 18′ / 4′ (66′) · ohlajanje in kratka analiza (9′)",
  },
];

/** Pravila razporeda, ko so dnevi in igrišča odvisni od urnika. */
export const pravilaRazporeda = [
  "Najdaljši trening (90 min) na VU → vzdržljivost ali interna igra.",
  "Moč in male igre lahko na manjšem prostoru (MU, VU1/2); aktivacija pred tekmo tudi v dvorani (ODBOJ).",
  "Hitrost samo na spočite noge: ne dan po tekmi, vzdržljivosti ali moči brez vmesnega prostega dne.",
  "Med dvema visokima obremenitvama (tekma, moč, vzdržljivost, interna igra) vsaj 48 h ali vmes trening nizke intenzivnosti.",
  "Dan pred tekmo vedno aktivacija (RPE ≈ 3; v T9 60 min). Dan pred testi RPE ≤ 5–6, brez anaerobnih iger.",
  "Čas obnove: aerobno 12–24 h · anaerobno (male igre, ponavljajoči šprinti, test 30-15) 48–72 h · moč in hitrost 72–84 h. Zato je moč A na prvem treningu tedna, hitrost 72–96 h pozneje, maksimalni testi nikoli dan po moči.",
  "Moč: 2 × na teden v T1–T5 (moč A + moč B v odmoru med serijama šprintov), 1 × na teden v T6–T9.",
  "Če je trening krajši od načrtovanega, skrajšaj igralni del – preventivnega ogrevanja ne izpusti.",
];

// --- Telesna priprava: progresije --------------------------------------------

export type Progresija = { faza: string; tedni: string; vsebina: string[]; volumen: string; merilo?: string };

export const progresijaMoci: Progresija[] = [
  {
    faza: "Tehnika in osnova",
    tedni: "T1–T2",
    vsebina: [
      "Počep, razkoračni počep, dvig medenice, sklece, opore.",
      "Nordijski upogib (asistiran) 2 × 3.",
      "Kopenhagenska opora (kratka ročica) 2 × 15 s.",
      "Tehnika doskoka sonožno in enonožno.",
    ],
    volumen: "2 × 8–10, tempo 3-1-1 · pliometrija 40–60 kontaktov (T1 48, T2 48) · 2 × na teden (A + B)",
    merilo: "Pravilen doskok (koleno nad stopalom, tih pristanek) pri ≥ 90 % igralcev pred prehodom v T3",
  },
  {
    faza: "Razvoj",
    tedni: "T3–T5",
    vsebina: [
      "Bolgarski počep, enonožni mrtvi dvig, izpadni koraki v več smeri.",
      "Nordijski upogib 2 × 5, kopenhagenska opora 2 × 20 s.",
      "Zgornji del telesa: različice sklec, vlečenje v paru (partner drži brisačo ali majico).",
      "Pliometrija: skoki v višino in daljino, enonožni poskoki, nizke ovire.",
    ],
    volumen: "3–4 krogi × 6–8 · pliometrija 80–100 kontaktov (T3 84, T4 90, T5 80) · 2 × na teden (A + B)",
    merilo: "Nordijski upogib: nadzorovan spust ≥ 3 s; enonožne vaje brez vpada kolena",
  },
  {
    faza: "Razbremenitev",
    tedni: "T6",
    vsebina: ["Iste vaje kot v T5: 2 kroga namesto 4, brez utrujanja (RPE vaje ≤ 5)."],
    volumen: "Volumen −40 % · pliometrija ≈ 20 kontaktov · 1 × na teden",
    merilo: "Brez mišične bolečine 24 h po treningu",
  },
  {
    faza: "Moč–hitrost",
    tedni: "T7–T9",
    vsebina: [
      "Eksplozivna izvedba: skok iz polčepa, skok v daljino, enonožni odrivi.",
      "Kontrastne vaje: skok + šprint 10 m; šprint z uporom partnerja (drži za boke) 2 × 4 × 10 m.",
      "Nordijski upogib 1–2 × 5 (vzdrževanje).",
      "T8: moč šele v četrtek po testih hitrosti (≥ 72 h po testu 30-15).",
    ],
    volumen: "2–4 serije × 4–5 · pliometrija 60–80 kontaktov (T7 60, T8 60), v T9 polovica (34) · 1 × na teden",
    merilo: "CMJ v T8 ≥ izhodišče T1",
  },
];

export const progresijaHitrosti: Progresija[] = [
  { faza: "Tehnika in prvi koraki", tedni: "T1–T2", vsebina: ["Ponavljalna metoda: ≥ 95 %, šprint ≤ 6 s (15–30 m), 2–3 min aktivnega odmora med ponovitvami, 7–10 min med serijama.", "T1: reakcijski šprinti 1 serija × 4 (MD-1) + testi; T2: 2 seriji × 3 (pospešek, vodenje)."], volumen: "≈ 40 m + testi (T1) · ≈ 90 m (T2)", merilo: "Čas 10 m stabilen (± 2 %) v vseh ponovitvah" },
  { faza: "Pospešek, sprememba smeri, prvi leteči", tedni: "T3–T5", vsebina: ["2 seriji × 3–4: 5-10-5, rez 90°, leteči 15–20 m; MD-1 1 serija × 4 reakcijske.", "Ponavljajoči šprinti 1 × na teden (T4 2 × 6 × 15 m, T5 2 × 6 × 20 m; 20 s / 3 min) – štejejo kot specialna vzdržljivost."], volumen: "≈ 180–220 m največje hitrosti (+ ponavljajoči šprinti 180–240 m)", merilo: "Padec hitrosti v ponavljajočih šprintih ≤ 8 %" },
  { faza: "Razbremenitev", tedni: "T6", vsebina: ["1 serija: prvi koraki + 3 leteči, 2–3 min odmora; brez ponavljajočih šprintov in upora."], volumen: "≈ 100 m", merilo: "Hitrost ohranjena ob manjšem volumnu" },
  { faza: "Največja hitrost in prenos v igro", tedni: "T7–T8", vsebina: ["Kontrast skok + šprint 10 m, leteči in tek za hrbet (2 seriji × 3), MD-1 reakcija 1 serija; ponovni test 30 m v T8 (čet, 72 h po testu 30-15)."], volumen: "≈ 120–200 m", merilo: "Leteči šprint ≥ 95 % osebnega najboljšega; 30 m v T8 ≤ T1" },
  { faza: "Svežina", tedni: "T9", vsebina: ["Čet 11. 3.: 2 × reakcija 5–10 m + 2 leteča (7 min med serijama); pet 12. 3.: 2 reakcijska šprinta."], volumen: "≈ 60–100 m", merilo: "Brez utrujenosti na MD-1 (počutje ≥ 4)" },
];

export const progresijaVzdrzljivosti: Progresija[] = [
  { faza: "Aerobna moč", tedni: "T1–T2", vsebina: ["Intervali 15 s / 15 s: T1 85 % VIFT (3 × 5 min, ponovni vstop), T2 90 % VIFT (3 × 4 min) – 155–170 / min.", "Pozicijske igre na večjem prostoru, daljše serije.", "Možnost v T1: neprekinjen tek na Trikotniku (15–20 min)."], volumen: "2 × na teden (MD-4 in MD-3)", merilo: "≥ 80 % igralcev doseže črto v vseh ponovitvah" },
  { faza: "Specialna vzdržljivost", tedni: "T3–T5", vsebina: ["Male igre: T3 3v3 + joker 3 × 2 min / 1,5 min (160–175 / min); T4–T5 igre 7v7 in 4v4 v serijah 2–4 min (160–180 / min, 90–100 % VIFT).", "Ponavljajoči šprinti 1 × na teden (MD-3): T4 2 × 6 × 15 m, T5 2 × 6 × 20 m; 20 s med šprinti, 3 min med serijama (> 175 / min).", "Igre 8v8–10v10, 3–4 × 8 min."], volumen: "MD-4 (male igre) + MD-3 (večje igre)", merilo: "Utrip > 170 / min v ≥ 60 % časa serije" },
  { faza: "Razbremenitev", tedni: "T6", vsebina: ["Samo igralne oblike, krajše serije."], volumen: "−30–40 %", merilo: "Počutje ≥ 4 ob koncu tedna" },
  { faza: "Situacijska vzdržljivost", tedni: "T7–T9", vsebina: ["Hitrostna vzdržljivost v igrah 7v7 v strukturi tekme: kratki napori > 175 / min (≥ 100 % VIFT), dolgi odmori; od T6 brez ponavljajočih šprintov.", "T9: kratke serije, volumen −40–50 %."], volumen: "Vzdrževanje; v T9 zmanjšanje", merilo: "VIFT v T8 +0,5–1,0 km/h proti T1" },
];

// --- Spremljanje obremenitve -------------------------------------------------

export const spremljanje = [
  "Po vsakem treningu in tekmi: RPE (1–10) × minute = sRPE (AU) za vsakega igralca.",
  "Tedenska obremenitev naj se poveča največ za 10–15 %; izjema je T1 po odmoru (namenoma nizek). Teden brez tekme mora imeti interno igro, da obremenitev ne pade.",
  "Vprašalnik pred treningom (1–5): spanje, utrujenost, mišična bolečina, počutje. Povprečje ≤ 2,5 ali bolečina ≥ 3 → ta dan zmanjšan odmerek (brez hitrosti in pliometrije).",
  "Višina vsake 4 tedne: igralci v hitri rasti −10 % skokov in šprintov; pozornost na bolečino v kolenu in peti.",
  "Minute v zimski ligi: T1 ≤ 45, T3 ≤ 60, T5 ≤ 70, T7 ≤ 80 min na igralca.",
];

export const nogometneVsebine = [
  { tip: "Individualno", vsebina: "Na vsakem treningu 10–15 min: sprejem in podaja pod pritiskom, prvi dotik, obvladovanje žoge, zaključek. Pozicijski bloki na MD-2 (centralni branilci, krila, napadalci, vratarji)." },
  { tip: "Skupinsko", vsebina: "Rondo, kombinacije (povratna, dvojna podaja, tretji igralec), 1v1–4v3, sektorski del obrambne linije in vezne vrste." },
  { tip: "Skupno", vsebina: "Pozicijske igre, male igre in igre 8v8–11v11 po fazah modela igre; standardne situacije v situacijski fazi." },
];

// --- Rezervni plan (vreme in igrišča) ----------------------------------------

export type RezervnaMoznost = { situacija: string; kje: string; namesto: string[] };

export const rezervniPlan: RezervnaMoznost[] = [
  {
    situacija: "Sneg ali poledica (igrišče ni varno)",
    kje: "ODBOJ (dvorana) ali očiščen del umetne trave",
    namesto: [
      "Intervali → 15/15 v dvorani na krajši progi (razdalja × 0,9 zaradi obratov) ali krog moči v intervalih.",
      "Pozicijske igre → rondo 4v2 / 5v2 in igre 4v4 na manjšem prostoru (futsal žoga).",
      "Moč in preventiva (nordijski upogib, kopenhagenska opora) → brez sprememb; dvorana je za to primerna.",
      "Taktični del → kratka video analiza (10–15 min) in postavitvena vaja v hoji.",
    ],
  },
  {
    situacija: "Na voljo le polovica prostora ali manj",
    kje: "VU1/2 ali MU, deljeno z drugo ekipo",
    namesto: [
      "Manjši format (5v5, 6v6 + jokerji) namesto 9v9 – več dotikov, manj teka.",
      "Vzdržljivost dopolni z intervali na stezi Trikotnik (če je prosta).",
      "Sektorski del z manj igralci, ostali na postaji moči (rotacija).",
    ],
  },
  {
    situacija: "Temperatura pod −5 °C ali močan veter",
    kje: "Kjerkoli",
    namesto: [
      "Ogrevanje +5 min, brez statičnega raztezanja na prostem.",
      "Krajše serije in odmori – nihče ne stoji; popravki med igro.",
      "Pri ledenem vetru raje skrajšaj trening za 15 min, kot da igralci stojijo.",
    ],
  },
  {
    situacija: "Trening odpade (igrišče zaprto)",
    kje: "Doma",
    namesto: [
      "Igralci opravijo trening A ali B iz programa med odmorom in vpišejo RPE.",
      "Naslednji trening ne podvoji obremenitve – nadaljuj po načrtu.",
    ],
  },
];

// --- Struktura moči in pravila obnove (priprave) -------------------------------

export const STRUKTURA_MOCI: { naslov: string; besedilo: string }[] = [
  { naslov: "Struktura moči v pripravah", besedilo: "Osnovna moč ≈ 50 % (celo telo, trup, počasno in statično) · repetitivna ≈ 30 % (več ponovitev, ista tehnika) · eksplozivna ≈ 20 % (skoki, kontrast moč-hitrost)." },
  { naslov: "Pogostost", besedilo: "T1–T5: 2 × na teden – moč A na prvem treningu tedna (20 min) + moč B (trup in preventiva) v 7-min odmoru med serijama šprintov. T6–T9: 1 × na teden (T6 razbremenitev, T7 kontrast, T8 vzdrževanje po testih, T9 kontrast pol volumna)." },
  { naslov: "Protokol", besedilo: "Lastna teža in partner, tempo 3-1-1, 30 s med vajami, 2 min med krogi; pliometrija T1–T2 40–60, T3–T5 80–100, T7–T9 60–80 kontaktov (T9 polovica). Vsak trening ima vaje, kroge in kontakte zapisane v vaji moči." },
  { naslov: "U-15 odločitev", besedilo: "Brez zunanjih bremen in brez dela do odpovedi – kakovost gibanja pred obremenitvijo. Igralci v hitri rasti (PHV): −10 % volumna in razdalj (en krog manj, −10 % pliometrije, krajši šprinti), brez skokov ob bolečini v kolenu ali peti." },
  { naslov: "Obnova", besedilo: "Aerobno 12–24 h · anaerobno (male igre, ponavljajoči šprinti, test 30-15) 48–72 h · moč in hitrost 72–84 h. T8: test 30-15 v ponedeljek → torek prosto → testi hitrosti in CMJ v četrtek (72 h) → moč šele po testih." },
];
