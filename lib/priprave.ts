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
  "Tekme zimske lige vsakih 14 dni: 16./17. 1., 30./31. 1., 13./14. 2., 27./28. 2.; prva prvenstvena 13. 3. (14 dni po zadnji tekmi zimske lige).",
  "Izmenjujeta se teden s tekmo in teden brez tekme – vsak ima svoj mikrocikel.",
  "4 treningi na teden po 90 min (T1–T5, T7–T8); T6 razbremenitev 3 × 75 min; T9 brušenje forme 75 / 75 / 60 / 60 min. Dnevi in igrišča so odvisni od urnika – vsebino razporedi po pravilih spodaj.",
  "Skoraj brez rekvizitov: stožci, žoge, majice, telefon. Moč z lastno težo in v paru; testi s telefonom.",
  "Prostori: VU (veliko UT), VU1/2, MU (malo UT), ODBOJ (zelo malo UT), tekaška steza Trikotnik.",
  "Kader: 28 igralcev v polju + 3 vratarji (31). V zimski ligi igrata dve ekipi – vsak igralec dobi minute.",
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

export type Test = { test: string; kaj: string; kdaj: string; opomba?: string };

export const testi: Test[] = [
  {
    test: "Telesna višina, sedna višina, telesna masa",
    kaj: "Biološka zrelost (ocena odmika od PHV) in spremljanje rasti",
    kdaj: "T1 (11. 1.) in nato mesečno",
    opomba: "Potrebna le merilni trak in tehtnica. Igralci v obdobju hitre rasti (> ~7 cm/leto) dobijo manjši volumen skokov in šprintov.",
  },
  {
    test: "30-15 Intermittent Fitness Test",
    kaj: "Intermitentna vzdržljivost; rezultat (VIFT) določa individualne razdalje pri intervalnem teku",
    kdaj: "T1 (11. 1.) in T8 (1.–5. 3.)",
    opomba: "Zvočni posnetek predvajaš s telefona prek kateregakoli prenosnega zvočnika; skupine po 8–10 igralcev. Stožci na 40 m + linije na 3 m.",
  },
  {
    test: "Skok iz polčepa z nihanjem (CMJ)",
    kaj: "Eksplozivna moč nog",
    kdaj: "T1 (drugi trening) in T8",
    opomba: "Aplikacija za merjenje skoka na telefonu (posnetek v počasnem posnetku). 3 skoki, šteje najboljši.",
  },
  {
    test: "Šprint 30 m (z vmesnim časom 10 m)",
    kaj: "Pospešek in hitrost",
    kdaj: "T1 (drugi trening, po popolnem ogrevanju) in T8",
    opomba: "Brez fotocelic: počasni posnetek z dveh telefonov – na 10 m (vmesni čas, pospešek 0–10 m je prednostno območje) in na cilju 30 m; start iz mirovanja 0,5 m za črto. Štoparica je prenenatančna za primerjavo med testiranji.",
  },
  {
    test: "Šprint 20 m z vodenjem žoge + proga s 3 rezi",
    kaj: "Hitrost z žogo in primanjkljaj žoge (čas z žogo − čas brez žoge na prvih 20 m)",
    kdaj: "T1 (drugi trening, takoj za šprintom 30 m) in T8",
    opomba: "Isti start in isti posnetek s telefona; žoga mora prečkati cilj pod nadzorom (do 2 m od igralca). Proga s 3 rezi: 4 × 5 m, levo in desno, zapiši čas in napake.",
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
};

export const mezocikli: Mezocikel[] = [
  {
    st: 1,
    naslov: "Osnovna faza",
    tedni: "T1–T3 (11. 1. – 31. 1.)",
    cilj: "Aerobna baza (140–160 → 155–170 utripov/min, 85–90 % VIFT), osnovna moč in tehnika gibanja, osnovna koordinacija; prva hitrost od T2 z dolgimi odmori (2–3 min).",
  },
  {
    st: 2,
    naslov: "Specialna faza",
    tedni: "T4–T6 (1. 2. – 21. 2.)",
    cilj: "Aerobno-anaerobna vzdržljivost (160–180 utripov/min) prek SSG, specialna moč + pliometrija (80–100 kontaktov), RSA; vrhunec 1 v T5 (100 %), razbremenitev v T6 (70 %, 3 × 75 min).",
  },
  {
    st: 3,
    naslov: "Situacijska faza in brušenje forme",
    tedni: "T7–T9 (22. 2. – 13. 3.)",
    cilj: "Hitrostna vzdržljivost (> 175 utripov/min), kontrast moč-hitrost v T7 (vrhunec 2), ponovni testi v T8, brušenje forme v T9 (−40–50 % volumna) pred prvo prvenstveno tekmo 13. 3.",
  },
];

export const tedni: Teden[] = [
  { st: 1, datumi: "11. – 17. 1.", mezocikel: 1, obremenitev: 60, fokusTelesni: "Osnovna faza: testiranje, aerobna osnova 85 % VIFT, osnovna moč (2 ×: moč + krog trupa), tehnika doskoka", fokusNogomet: "Rondo, pozicijska igra; prioriteta 1 (N3, N2)", tekma: "Zimska liga 16./17. 1.", minute: "Največ 45 min na igralca" },
  { st: 2, datumi: "18. – 24. 1.", mezocikel: 1, obremenitev: 75, fokusTelesni: "Osnovna faza: intervali 15/15 pri 90 % VIFT, moč stopnja 2 + moč B, prva hitrost (2–3 min odmora)", fokusNogomet: "Prioriteta 1 (N5, N6), osnove kompaktnosti (O3, O4)", tekma: "Brez tekme – interna igra (turnir 4 ekip po 7)" },
  { st: 3, datumi: "25. – 31. 1.", mezocikel: 1, obremenitev: 85, fokusTelesni: "Osnovna faza (prehod): SSG 3v3 + joker 160–175 utripov/min, enonožna moč + pliometrija 84 kontaktov", fokusNogomet: "Prioriteta 1 – tretji igralec pod pritiskom; prehod v obrambo (PO2)", tekma: "Zimska liga 30./31. 1.", minute: "Največ 60 min na igralca" },
  { st: 4, datumi: "1. – 7. 2.", mezocikel: 2, obremenitev: 95, fokusTelesni: "Specialna faza: SSG 160–180, RSA 2 × 6 × 15 m, moč stopnja 3 + pliometrija 90 kontaktov", fokusNogomet: "Prioriteta 2 – usklajen presing (O1, O2); prehod v napad (PN1–PN3)", tekma: "Brez tekme – interna igra (turnir 4 ekip z visokim pritiskom)" },
  { st: 5, datumi: "8. – 14. 2.", mezocikel: 2, obremenitev: 100, fokusTelesni: "Specialna faza – vrhunec 1: največji volumen moči (80 kontaktov), RSA 2 × 6 × 20 m, leteči šprinti", fokusNogomet: "Prioriteti 1 + 2 v igri 11v11; vloge po pozicijah", tekma: "Zimska liga 13./14. 2.", minute: "Največ 70 min na igralca" },
  { st: 6, datumi: "15. – 21. 2.", mezocikel: 2, obremenitev: 70, fokusTelesni: "Razbremenitev: 3 × 75 min, moč −40 % (2 kroga), hitrost 1 serija; intenzivnost ostane", fokusNogomet: "Tehnika, finta, zaključek; individualni cilji (IDP)", tekma: "Brez tekme – razbremenitev (3 treningi + prost vikend)" },
  { st: 7, datumi: "22. – 28. 2.", mezocikel: 3, obremenitev: 100, fokusTelesni: "Situacijska faza – vrhunec 2: kontrast moč-hitrost (60 kontaktov), hitrostna vzdržljivost > 175 utripov/min", fokusNogomet: "Celoten model igre; standardne situacije v napadu", tekma: "Zimska liga 27./28. 2.", minute: "Največ 80 min na igralca" },
  { st: 8, datumi: "1. – 7. 3.", mezocikel: 3, obremenitev: 90, fokusTelesni: "Ponovni testi: pon 30-15 IFT · tor prosto · čet šprint/CMJ po 72 h, nato moč (vzdrževanje)", fokusNogomet: "Standardne situacije v obrambi; generalka v strukturi prvenstvene tekme", tekma: "Brez tekme – priporočena prijateljska tekma 6./7. 3. (generalka, potrdi termin)" },
  { st: 9, datumi: "8. – 13. 3.", mezocikel: 3, obremenitev: 60, fokusTelesni: "Brušenje forme: pon 75 · sre 75 · čet 60 · pet 60 min; volumen −40–50 %, intenzivnost ostane, brez testov", fokusNogomet: "Priprava na nasprotnika", tekma: "PRVENSTVO 13. 3." },
];

// --- Tedenski mikrocikel (taktična periodizacija) ---------------------------
// Teden S TEKMO (T1, T3, T5, T7, T9): MD-5 … MD-1 (spodaj: mikrocikel).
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
    telesno: "1–2 prosta dneva po tekmi. Sledi teden brez tekme (B). Igralci z manj kot 45 min igre opravijo dopolnilni del na prvem treningu tedna B.",
    nogomet: [],
    primer: "—",
  },
  {
    dan: "MD-5 / MD-4 · moč in napetost",
    trajanje: 90,
    prostor: "MU ali VU1/2",
    telesno: "Majhni prostori, veliko pospeševanj, zaviranj in duelov + 20 min program moči A (lastna teža, v paru, tempo 3-1-1) in pliometrije (kontakti po fazi: 40–60 / 80–100 / 60–80).",
    nogomet: [
      "Individualno: tehnika pod pritiskom v ogrevanju (sprejem, prvi dotik – N3).",
      "Skupinsko: igre 3v3–5v5 z jokerji, 1v1/2v1.",
    ],
    primer: "Preventivno ogrevanje (15') · obrambna/taktična vaja (12–15') · moč A (20') · igra po pozicijah (24') · 1v1 ali predložek (10–12') · ohlajanje (6')",
  },
  {
    dan: "MD-3 · vzdržljivost in trajanje",
    trajanje: 90,
    prostor: "VU (v M1 občasno začetek na Trikotniku)",
    telesno: "Veliki prostori, daljši intervali igre; v M1 tudi intervalni tek po rezultatu 30-15 IFT.",
    nogomet: [
      "Skupno: igre 8v8–11v11, organizacija po fazah modela igre.",
      "Sektorsko: obrambna linija + 6, vezna vrsta + napad.",
    ],
    primer: "Ogrevanje z žogo (15') · pozicijska igra 8v8 + 3 (20') · sektorski trening (20') · igra 10v10, 3 × 8' (30') · ohlajanje (5')",
  },
  {
    dan: "MD-2 · hitrost in eksplozivnost",
    trajanje: 90,
    prostor: "VU1/2",
    telesno: "Šprinti 15–30 m (≥ 95 %, do ~6 s): 2 seriji × 3–4, med ponovitvami 2–3 min aktivnega odmora, med serijama 7 min (T1–T5: moč B – trup in preventiva); kratke igre visoke kakovosti.",
    nogomet: [
      "Individualno/pozicijsko: zaključek, 1v1 na krilu (N7), igra centralnih branilcev pri gradnji.",
      "Skupinsko: hitri prehodi 3v2, 4v3.",
    ],
    primer: "Ogrevanje C (15') · hitrost 2 seriji + moč B v odmoru (20') · prehodi 4v3 z zaključkom (18–20') · predložek (12') · zaključek (10') · rondo (9') · ohlajanje (6')",
  },
  {
    dan: "MD-1 · aktivacija",
    trajanje: 90,
    prostor: "MU ali ODBOJ",
    telesno: "Nizek volumen (RPE ≈ 3), kratke hitre akcije: 1 serija × 4 reakcijski šprinti z 2–3 min odmora, svežina. V T9 60 min.",
    nogomet: [
      "Rondo, reakcijske igre.",
      "Standardne situacije, kratka taktična priprava na tekmo.",
    ],
    primer: "Ogrevanje B + rondo 5v2 (15') · struktura gradnje nizke intenzivnosti (20') · standardne situacije (23') · reakcijski šprinti 1 serija (12') · zaključek (12') · plan za tekmo (8')",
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
    telesno: "Kot MD-4: majhni prostori, dueli, pospeševanja + 20 min moč in pliometrija. Igralci z malo minutami na zadnji tekmi dodatno 2 × 4 min SSG.",
    nogomet: ["Tehnika pod pritiskom (N3).", "SSG 3v3–5v5, 1v1/2v1."],
    primer: "Preventivno ogrevanje (15') · obrambna vaja (12') · moč A (18–20') · taktična vaja (25') · igra 7v7 (14') · ohlajanje (6')",
  },
  {
    trening: "Trening 2 · vzdržljivost (največji volumen tedna)",
    trajanje: "90 min",
    prostor: "VU",
    telesno: "Največji prostori in najdaljše serije v tednu; v M1 dodatno intervalni tek 15/15 po VIFT.",
    nogomet: ["Pozicijske igre 8v8 + 3.", "Igra 10v10 po fazah modela igre, sektorski trening."],
    primer: "Ogrevanje z žogo (15') · pozicijska igra (20') · sektorsko (20') · igra 10v10, 3 × 10' (35')",
  },
  {
    trening: "Trening 3 · hitrost in eksplozivnost",
    trajanje: "90 min (T6: 75)",
    prostor: "VU1/2",
    telesno: "Šprinti 15–30 m po ponavljalni metodi (≥ 95 %, 2–3 min med ponovitvami, 7 min med serijama – v T2/T4 moč B v odmoru); vedno spočiti.",
    nogomet: ["Prehodi 3v2, 4v3 z zaključkom.", "Pozicijski bloki: krila 1v1 (N7), zaključek (N8), centralni branilci pri gradnji."],
    primer: "Ogrevanje C (15') · hitrost 2 seriji + moč B (20–24') · prehodi ali osvoji in zaključi (20') · krila (12') · zaključek (8–10') · rondo (5') · ohlajanje (6')",
  },
  {
    trening: "Trening 4 · interna igra 11v11",
    trajanje: "90 min",
    prostor: "VU",
    telesno: "Nadomesti tekmo: turnir 4 ekip po 7, 3 krogi × 18 min (≈ 54 min igre na igralca) v T2 in T4; v T8 raje prijateljska tekma (generalka).",
    nogomet: ["Dve ekipi v 1-4-3-3, tretja skupina igra drugo polovico ali igro 7v7 ob strani.", "Opazovanje prioritet po kodah principov (kot pri analizi tekme)."],
    primer: "Ogrevanje B + rondo (15') · turnir 3 × 18' / 4' (66') · ohlajanje in kratka analiza (9')",
  },
];

/** Pravila razporeda, ko so dnevi in igrišča odvisni od urnika. */
export const pravilaRazporeda = [
  "Najdaljši trening (90 min) in VU → vzdržljivost ali interna igra 11v11.",
  "Moč in SSG lahko na manjšem igrišču (MU, VU1/2); aktivacija pred tekmo tudi na ODBOJU.",
  "Hitrost vedno na spočite noge: ne dan po tekmi, vzdržljivosti ali moči brez vmesnega prostega dne.",
  "Med dvema napornima dnevoma (tekma, moč, vzdržljivost, interna igra) vsaj 48 ur ali vmes lažji trening.",
  "Dan pred tekmo vedno aktivacija (nizek volumen, RPE ≈ 3; v T9 60 min).",
  "Obnova (regeneracija): aerobno 12–24 h · anaerobno (RSA, SSG) 48–72 h · moč in hitrost 72–84 h. Zato je moč A na prvem treningu tedna, hitrost 72–96 h pozneje, maksimalni testi pa nikoli dan po moči.",
  "Moč: 2 × na teden v T1–T5 (moč A + moč B – trup in preventiva v odmoru med serijama šprintov), 1 × na teden v T6–T9.",
  "Če je trening krajši od načrtovanega, skrajšaj igralni del – ogrevanja s preventivo ne izpusti.",
];

// --- Telesna priprava: progresije --------------------------------------------

export type Progresija = { faza: string; tedni: string; vsebina: string[]; volumen: string };

export const progresijaMoci: Progresija[] = [
  {
    faza: "Tehnika in osnova",
    tedni: "T1–T2",
    vsebina: [
      "Počep, razkoračni počep, dvig medenice, sklece, opore.",
      "Nordijski upogib (asistiran) 2 × 3.",
      "Kopenhagenska opora (kratka ročica) 2 × 15 s.",
      "Tehnika doskoka obenožno in enonožno.",
    ],
    volumen: "2 × 8–10, tempo 3-1-1 · pliometrija 40–60 kontaktov (T1 48, T2 48) · moč 2 × na teden (A + B)",
  },
  {
    faza: "Razvoj",
    tedni: "T3–T5",
    vsebina: [
      "Bolgarski počep, enonožni mrtvi dvig, izpadni koraki v več smeri.",
      "Nordijski upogib 2 × 5, Kopenhagenska opora 2 × 20 s.",
      "Zgornji del telesa: sklece v različnih variantah, vlečenje v paru (partner drži brisačo/majico).",
      "Pliometrija: skoki v višino in daljino, enonožni poskoki, nizke ovire.",
    ],
    volumen: "3–4 krogi × 6–8 · pliometrija 80–100 kontaktov (T3 84, T4 90, T5 80) · moč 2 × na teden (A + B)",
  },
  {
    faza: "Razbremenitev",
    tedni: "T6",
    vsebina: ["Iste vaje kot v T5: 2 kroga namesto 4, brez utrujanja (RPE vaje ≤ 5)."],
    volumen: "Volumen −40 % · pliometrija ≈ 20 kontaktov · moč 1 × na teden",
  },
  {
    faza: "Moč-hitrost",
    tedni: "T7–T9",
    vsebina: [
      "Eksplozivna izvedba: skok iz polčepa, skok v daljino, enonožni odrivi.",
      "Kontrastne vaje: skok + šprint 10 m; šprint z uporom partnerja (drži za boke) 2 × 4 × 10 m.",
      "Nordijski upogib 1–2 × 5 (vzdrževanje).",
      "T8: moč šele v četrtek po testih hitrosti (≥ 72 h po testu 30-15 IFT).",
    ],
    volumen: "2–4 serije × 4–5 · pliometrija 60–80 kontaktov (T7 60, T8 60); v T9 polovica (34) · moč 1 × na teden",
  },
];

export const progresijaHitrosti: Progresija[] = [
  { faza: "Tehnika in prvi koraki", tedni: "T1–T2", vsebina: ["Ponavljalna metoda: ≥ 95 %, šprint do ~6 s (15–30 m), 2–3 min aktivnega odmora med ponovitvami, 7–10 min med serijama.", "T1: reakcijski šprinti 1 serija × 4 (MD-1) + testi; T2: 2 seriji × 3 (pospešek, vodenje)."], volumen: "~40 m + testi (T1) · ~90 m (T2)" },
  { faza: "Pospešek, smer, prvi leteči", tedni: "T3–T5", vsebina: ["2 seriji × 3–4: 5-10-5, rez 90°, leteči 15–20 m; MD-1 1 serija × 4 reakcijskih.", "RSA 1 × na teden (T4 2 × 6 × 15 m, T5 2 × 6 × 20 m; 20 s / 3 min) – šteje kot specialna vzdržljivost."], volumen: "~180–220 m največje hitrosti (+ RSA 180–240 m)" },
  { faza: "Razbremenitev", tedni: "T6", vsebina: ["1 serija: prvi koraki + 3 leteči, 2–3 min odmora; brez RSA in upora."], volumen: "~100 m" },
  { faza: "Največja hitrost in prenos", tedni: "T7–T8", vsebina: ["Kontrast skok + šprint 10 m, leteči in tek za hrbet (2 seriji × 3), MD-1 reakcija 1 serija; ponovni test 30 m v T8 (čet, 72 h po testu 30-15)."], volumen: "~120–200 m" },
  { faza: "Svežina", tedni: "T9", vsebina: ["Čet 11. 3.: 2 × reakcija 5–10 m + 2 leteča (7 min med serijama); pet 12. 3.: 2 reakcijska šprinta."], volumen: "~60–100 m" },
];

export const progresijaVzdrzljivosti: Progresija[] = [
  { faza: "Aerobna osnova", tedni: "T1–T2", vsebina: ["Intervalni tek 15 s / 15 s: T1 85 % VIFT (3 × 5 min, ponovni vstop), T2 90 % VIFT (3 × 4 min) – cona 155–170 utripov/min.", "Pozicijske igre na večjem prostoru, daljše serije.", "Možnost: neprekinjen tek na Trikotniku (15–20 min) v T1."], volumen: "2 × na teden (MD-4 in MD-3)" },
  { faza: "Specialna vzdržljivost", tedni: "T3–T5", vsebina: ["SSG: T3-2 3v3 + joker 3 × 2 min / 1,5 min (160–175 utripov/min); T4–T5 igre 7v7 in 4v4 v serijah 2–4 min (160–180 utripov/min, 90–100 % VIFT).", "RSA 1 × na teden na treningu MD-3: T4 2 × 6 × 15 m, T5 2 × 6 × 20 m; 20 s med šprinti, 3 min med serijama (> 175 utripov/min).", "Igre 8v8–10v10, 3–4 × 8 min."], volumen: "MD-4 (SSG) + MD-3 (večje igre)" },
  { faza: "Razbremenitev", tedni: "T6", vsebina: ["Le igralne oblike, krajše serije."], volumen: "−30–40 %" },
  { faza: "Situacijska", tedni: "T7–T9", vsebina: ["Hitrostna vzdržljivost prek iger 7v7 v strukturi tekme: kratki napori > 175 utripov/min (≥ 100 % VIFT), daljši odmori; od T6 brez RSA.", "T9: kratke serije, volumen −40–50 %."], volumen: "Vzdrževanje; v T9 zmanjšanje" },
];

// --- Spremljanje obremenitve -------------------------------------------------

export const spremljanje = [
  "Po vsakem treningu in tekmi: napor RPE 1–10 × minute = obremenitev (sRPE) za vsakega igralca.",
  "Tedenski porast skupne obremenitve največ ~10–15 %; izjema je prehod iz odmora (T1 je namenoma nizek). Teden brez tekme mora vsebovati interno igro, da obremenitev ne pade.",
  "Kratek vprašalnik pred treningom (1–5): spanje, utrujenost, bolečine v mišicah, počutje.",
  "Mesečno merjenje višine: igralci v obdobju hitre rasti → manj skokov in šprintov, pozornost na bolečine v kolenu in peti.",
  "Minute na tekmah zimske lige: T1 največ 45, T3 največ 60, T5 največ 70, T7 največ 80 min na igralca.",
];

export const nogometneVsebine = [
  { tip: "Individualno", vsebina: "Vsak trening 10–15 min: sprejem in podaja pod pritiskom, prvi dotik, ball mastery, zaključek; pozicijski bloki na MD-2 (centralni branilci, krila, napadalci, vratarji)." },
  { tip: "Skupinsko", vsebina: "Rondo, kombinacije (povratna, dvojna podaja, tretji igralec), 1v1–4v3, sektorski trening obrambne linije in vezne vrste." },
  { tip: "Skupno", vsebina: "Pozicijske igre, SSG in igre 8v8–11v11 po fazah modela igre; standardne situacije v M3." },
];

// --- Rezervni plan (vreme in igrišča) ----------------------------------------

export type RezervnaMoznost = { situacija: string; kje: string; namesto: string[] };

export const rezervniPlan: RezervnaMoznost[] = [
  {
    situacija: "Sneg ali poledica na VU/MU (igrišče ni varno)",
    kje: "ODBOJ (dvorana) ali očiščen del umetne trave",
    namesto: [
      "Intervalni tek → intervali 15/15 v dvorani na krajši progi (razdaljo pomnoži z 0,9 zaradi obratov) ali krog moči v intervalih.",
      "Pozicijske igre → rondo 4v2 / 5v2 in igre 4v4 na manjšem prostoru (futsal žoga).",
      "Moč in preventiva (preventivno ogrevanje, nordijski upogib, kopenhagenska opora) → brez sprememb; dvorana je za to idealna.",
      "Taktični del → kratka video analiza (10–15 min) + hodna taktika (walk-through) v dvorani.",
    ],
  },
  {
    situacija: "Na voljo samo 1/4 igrišča ali polovica manj prostora",
    kje: "VU1/2 ali MU, deljeno z drugo ekipo",
    namesto: [
      "Igre manjšega formata (5v5, 6v6 + jokerji) namesto 9v9 – več dotikov, manj tekaške razdalje.",
      "Vzdržljivost dopolni z intervali na tekaški stezi Trikotnik (če je prosta).",
      "Sektorski trening z manjšim številom igralcev, ostali na postaji moči (rotacija).",
    ],
  },
  {
    situacija: "Zelo nizka temperatura (pod −5 °C) ali močan veter",
    kje: "Kjerkoli",
    namesto: [
      "Daljše ogrevanje (+5 min), brez statičnega raztezanja na prostem.",
      "Krajše serije, krajši odmori – nihče ne stoji; korekcije samo med igro.",
      "Ob ledenem vetru skrajšaj trening za 15 min raje kot da igralci stojijo.",
    ],
  },
  {
    situacija: "Trening odpade (zaprto igrišče)",
    kje: "Doma",
    namesto: [
      "Igralci opravijo trening po programu med odmorom (Trening A ali B) in vpišejo RPE.",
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
  { naslov: "Obnova", besedilo: "Aerobno 12–24 h · anaerobno (SSG, RSA, test 30-15) 48–72 h · moč in hitrost 72–84 h. T8: test 30-15 v ponedeljek → torek prosto → testi hitrosti in CMJ v četrtek (72 h) → moč šele po testih." },
];
