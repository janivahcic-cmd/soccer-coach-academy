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
  "4 treningi na teden (90, 75 in 60 min). Dnevi in igrišča so odvisni od urnika – vsebino razporedi po pravilih spodaj.",
  "Skoraj brez rekvizitov: stožci, žoge, majice, telefon. Moč z lastno težo in v paru; testi s telefonom.",
  "Prostori: VU (veliko UT), VU1/2, MU (malo UT), ODBOJ (zelo malo UT), tekaška steza Trikotnik.",
  "Igralcev 36 + 3 vratarji (A, B, C trenirajo skupaj). V zimski ligi igrata dve ekipi: Modri (A ekipa) in Beli (B + C) – vsak igralec dobi minute.",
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
    naslov: "Ponovni vstop",
    tedni: "T1–T2 (11. 1. – 24. 1.)",
    cilj: "Varno povrniti toleranco na obremenitev, aerobna osnova, tehnika gibanja (doskok, počep, šprint), veliko stikov z žogo.",
  },
  {
    st: 2,
    naslov: "Razvoj",
    tedni: "T3–T6 (25. 1. – 21. 2.)",
    cilj: "Razvoj moči, eksplozivnosti in specialne vzdržljivosti; nadgradnja modela igre (prioriteti 1 in 2). T6 je razbremenilni teden.",
  },
  {
    st: 3,
    naslov: "Prenos v tekmovanje",
    tedni: "T7–T9 (22. 2. – 13. 3.)",
    cilj: "Visoka intenzivnost ob nižjem volumnu, največja hitrost, celoten model igre in standardne situacije; vrh forme za 13. 3.",
  },
];

export const tedni: Teden[] = [
  { st: 1, datumi: "11. – 17. 1.", mezocikel: 1, obremenitev: 60, fokusTelesni: "Testiranje, aerobna osnova, tehnika doskoka in počepa", fokusNogomet: "Rondo, pozicijska igra; prioriteta 1 (N3, N2)", tekma: "Zimska liga 16./17. 1.", minute: "Največ 45 min na igralca" },
  { st: 2, datumi: "18. – 24. 1.", mezocikel: 1, obremenitev: 75, fokusTelesni: "Aerobna moč (intervali 15/15), moč – osnovni program, tehnika šprinta", fokusNogomet: "Prioriteta 1 (N5, N6), osnove kompaktnosti (O3, O4)", tekma: "Brez tekme – interna igra 11v11 (2 × 20 min)" },
  { st: 3, datumi: "25. – 31. 1.", mezocikel: 2, obremenitev: 85, fokusTelesni: "Specialna vzdržljivost (SSG), enonožna moč, pliometrija nizka", fokusNogomet: "Prioriteta 1 – tretji igralec pod pritiskom; prehod v obrambo (PO2)", tekma: "Zimska liga 30./31. 1.", minute: "Največ 60 min na igralca" },
  { st: 4, datumi: "1. – 7. 2.", mezocikel: 2, obremenitev: 95, fokusTelesni: "Specialna vzdržljivost, ponavljajoči šprinti, pliometrija srednja", fokusNogomet: "Prioriteta 2 – usklajen presing (O1, O2); prehod v napad (PN1–PN3)", tekma: "Brez tekme – interna igra 11v11 (2 × 25 min)" },
  { st: 5, datumi: "8. – 14. 2.", mezocikel: 2, obremenitev: 100, fokusTelesni: "Največja tedenska obremenitev priprav; največja hitrost", fokusNogomet: "Prioriteti 1 + 2 v igri 11v11; vloge po pozicijah", tekma: "Zimska liga 13./14. 2.", minute: "Največ 70 min na igralca" },
  { st: 6, datumi: "15. – 21. 2.", mezocikel: 2, obremenitev: 70, fokusTelesni: "Razbremenitev: volumen −30–40 %, intenzivnost ostane", fokusNogomet: "Tehnika, finta, zaključek; individualni cilji (IDP)", tekma: "Brez tekme – razbremenitev (3 treningi + prost vikend)" },
  { st: 7, datumi: "22. – 28. 2.", mezocikel: 3, obremenitev: 100, fokusTelesni: "Moč-hitrost (kontrastne vaje), visoka intenzivnost", fokusNogomet: "Celoten model igre; standardne situacije v napadu", tekma: "Zimska liga 27./28. 2." },
  { st: 8, datumi: "1. – 7. 3.", mezocikel: 3, obremenitev: 90, fokusTelesni: "Ponovno testiranje; vzdrževanje moči, največja hitrost", fokusNogomet: "Standardne situacije v obrambi; generalka v strukturi prvenstvene tekme", tekma: "Brez tekme – priporočena prijateljska tekma 6./7. 3. (generalka)" },
  { st: 9, datumi: "8. – 13. 3.", mezocikel: 3, obremenitev: 60, fokusTelesni: "Zmanjševanje volumna za 40–50 %, intenzivnost ostane; svežina, brez testov", fokusNogomet: "Priprava na nasprotnika", tekma: "PRVENSTVO 13. 3." },
];

// --- Tedenski mikrocikel (taktična periodizacija) ---------------------------
// Teden S TEKMO (T1, T3, T5, T7, T9): MD-4 … MD-1 (spodaj: mikrocikel).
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
    dan: "MD-4 · moč in napetost",
    trajanje: 75,
    prostor: "MU ali VU1/2",
    telesno: "Majhni prostori, veliko pospeševanj, zaviranj in duelov + 20 min program moči (lastna teža, v paru) in pliometrije.",
    nogomet: [
      "Individualno: tehnika pod pritiskom v ogrevanju (sprejem, prvi dotik – N3).",
      "Skupinsko: igre 3v3–5v5 z jokerji, 1v1/2v1.",
    ],
    primer: "Preventivno ogrevanje (15') · tehnika (10') · moč (20') · SSG 4v4 + 2 jokerja, 4 × 3' / 2' (20') · ohlajanje (10')",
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
    trajanje: 60,
    prostor: "VU1/2",
    telesno: "Šprinti 10–30 m s popolnim odmorom, spremembe smeri, reakcija; kratke igre visoke kakovosti.",
    nogomet: [
      "Individualno/pozicijsko: zaključek, 1v1 na krilu (N7), igra centralnih branilcev pri gradnji.",
      "Skupinsko: hitri prehodi 3v2, 4v3.",
    ],
    primer: "Ogrevanje + tehnika šprinta (15') · šprinti in reakcija (10') · prehodi 4v3 z zaključkom (20') · zaključek (10') · ohlajanje (5')",
  },
  {
    dan: "MD-1 · aktivacija",
    trajanje: 60,
    prostor: "MU ali ODBOJ",
    telesno: "Nizek volumen, kratke hitre akcije, svežina.",
    nogomet: [
      "Rondo, reakcijske igre.",
      "Standardne situacije, kratka taktična priprava na tekmo.",
    ],
    primer: "Rondo 5v2 (15') · reakcijski šprinti 5 m (5') · igra 6v6 nizke intenzivnosti (15') · standardne situacije (20') · zaključek (5')",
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
    trajanje: "75 min",
    prostor: "MU ali VU1/2",
    telesno: "Kot MD-4: majhni prostori, dueli, pospeševanja + 20 min moč in pliometrija. Igralci z malo minutami na zadnji tekmi dodatno 2 × 4 min SSG.",
    nogomet: ["Tehnika pod pritiskom (N3).", "SSG 3v3–5v5, 1v1/2v1."],
    primer: "Preventivno ogrevanje (15') · tehnika (10') · moč (20') · SSG 4v4 + 2, 5 × 3' / 2' (25') · ohlajanje (5')",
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
    trajanje: "60 min",
    prostor: "VU1/2",
    telesno: "Šprinti 10–30 m s popolnim odmorom, spremembe smeri, šprinti z uporom partnerja; vedno spočiti.",
    nogomet: ["Prehodi 3v2, 4v3 z zaključkom.", "Pozicijski bloki: krila 1v1 (N7), zaključek (N8), centralni branilci pri gradnji."],
    primer: "Ogrevanje + tehnika šprinta (15') · šprinti (10') · prehodi 4v3 (20') · zaključek (15')",
  },
  {
    trening: "Trening 4 · interna igra 11v11",
    trajanje: "75–90 min",
    prostor: "VU",
    telesno: "Nadomesti tekmo: obremenitev v strukturi tekme. 2 × 20 min (T2) → 2 × 25 min (T4); v T8 raje prijateljska tekma.",
    nogomet: ["Dve ekipi v 1-4-3-3, tretja skupina igra drugo polovico ali igro 7v7 ob strani.", "Opazovanje prioritet po kodah principov (kot pri analizi tekme)."],
    primer: "Ogrevanje (20') · igra 2 × 25' z odmorom 5' (55') · ohlajanje in kratka analiza (10')",
  },
];

/** Pravila razporeda, ko so dnevi in igrišča odvisni od urnika. */
export const pravilaRazporeda = [
  "Najdaljši trening (90 min) in VU → vzdržljivost ali interna igra 11v11.",
  "Moč in SSG lahko na manjšem igrišču (MU, VU1/2); aktivacija pred tekmo tudi na ODBOJU.",
  "Hitrost vedno na spočite noge: ne dan po tekmi, vzdržljivosti ali moči brez vmesnega prostega dne.",
  "Med dvema napornima dnevoma (tekma, moč, vzdržljivost, interna igra) vsaj 48 ur ali vmes lažji trening.",
  "Dan pred tekmo vedno aktivacija (60 min, nizek volumen).",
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
    volumen: "2 × 8–10, kontroliran tempo · pliometrija 40–60 doskokov na trening",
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
    volumen: "3 × 6–8 · pliometrija 80–100 dotikov na trening",
  },
  {
    faza: "Razbremenitev",
    tedni: "T6",
    vsebina: ["Iste vaje kot v razvoju."],
    volumen: "Volumen −40 %",
  },
  {
    faza: "Moč-hitrost",
    tedni: "T7–T9",
    vsebina: [
      "Eksplozivna izvedba: skok iz polčepa, skok v daljino, enonožni odrivi.",
      "Kontrastne vaje: skok + šprint 10 m; šprint z uporom partnerja (drži za boke) 2 × 4 × 10 m.",
      "Nordijski upogib 1–2 × 5 (vzdrževanje).",
    ],
    volumen: "2–3 × 4–5 · pliometrija 60–80 kakovostnih dotikov; v T9 polovica",
  },
];

export const progresijaHitrosti: Progresija[] = [
  { faza: "Tehnika in prvi koraki", tedni: "T1–T2", vsebina: ["Šprinterska abeceda, prvi koraki 5 m (naprej, bočno, nazaj), pospešek 10–20 m, uvod v zaviranje in krivuljni šprint."], volumen: "~80–120 m" },
  { faza: "Pospešek, smer, prvi leteči", tedni: "T3–T5", vsebina: ["Pospešek 15 m na signal, sprememba smeri 90° in 5-10-5, krivuljni šprint v obe smeri, upor partnerja, leteči 15 + 20 m; RST 1 × na teden (T4, T5)."], volumen: "~180–220 m + RST" },
  { faza: "Razbremenitev", tedni: "T6", vsebina: ["Prvi koraki + 1 serija letečih; brez RST in upora."], volumen: "~100 m" },
  { faza: "Največja hitrost in prenos", tedni: "T7–T8", vsebina: ["Kontrast skok + šprint, leteči (standardni za igralce po hitri rasti), šprinti v prostor na znak; ponovni test 30 m v T8."], volumen: "~120–150 m" },
  { faza: "Svežina", tedni: "T9", vsebina: ["Prvi koraki, reakcijski šprinti 5–10 m, 2 leteča."], volumen: "~60–80 m" },
];

export const progresijaVzdrzljivosti: Progresija[] = [
  { faza: "Aerobna osnova", tedni: "T1–T2", vsebina: ["Intervalni tek 15 s / 15 s pri 90 % VIFT (2 × 6–8 min).", "Pozicijske igre na večjem prostoru, daljše serije.", "Možnost: neprekinjen tek na Trikotniku (15–20 min) v T1."], volumen: "2 × na teden (MD-4 in MD-3)" },
  { faza: "Specialna vzdržljivost", tedni: "T3–T5", vsebina: ["SSG 3v3/4v4: 4–6 × 2–3 min / 1,5–2 min (visoka intenzivnost).", "Ponavljajoči šprinti (RST) 1 × na teden na treningu vzdržljivosti: T4 2 × 6 × 15 m, T5 2 × 6 × 20 m; odmor 20 s, med serijama 4 min.", "Igre 8v8–10v10, 3–4 × 8 min."], volumen: "MD-4 (SSG) + MD-3 (večje igre)" },
  { faza: "Razbremenitev", tedni: "T6", vsebina: ["Le igralne oblike, krajše serije."], volumen: "−30–40 %" },
  { faza: "Tekmovalna", tedni: "T7–T9", vsebina: ["Vzdržljivost prek iger v strukturi tekme (11v11, 10v10); od T6 brez RST.", "Kratke SSG serije visoke intenzivnosti."], volumen: "Vzdrževanje; v T9 zmanjšanje" },
];

// --- Spremljanje obremenitve -------------------------------------------------

export const spremljanje = [
  "Po vsakem treningu in tekmi: napor RPE 1–10 × minute = obremenitev (sRPE) za vsakega igralca.",
  "Tedenski porast skupne obremenitve največ ~10–15 %; izjema je prehod iz odmora (T1 je namenoma nizek). Teden brez tekme mora vsebovati interno igro, da obremenitev ne pade.",
  "Kratek vprašalnik pred treningom (1–5): spanje, utrujenost, bolečine v mišicah, počutje.",
  "Mesečno merjenje višine: igralci v obdobju hitre rasti → manj skokov in šprintov, pozornost na bolečine v kolenu in peti.",
  "Minute na tekmah zimske lige: v T1 največ 45 min, v T3 največ 60 min na igralca.",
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
