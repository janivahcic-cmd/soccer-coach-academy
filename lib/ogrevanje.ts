// Sistem ogrevanja za U-15 (priprave in sezona): 4 deli – SEGREVANJE, MOBILNOST, AKTIVACIJA, PRIPRAVA (prime).
// Izhodišče: trenerjevo gradivo »sistematično načrtovanje ogrevanja« (tri zaporedja A/B/C, vsako od vrha navzdol) –
// povzeto s svojimi besedami, skrajšano na ~15 min in prilagojeno U-15 (metri, brez elastik, FIFA 11+ ostane).
// Brez imen igralcev.

export type DelOgrevanja = {
  del: string;
  cas: string;
  namen: string;
  odmerek: string;
  /** Vrstice: [gibanje, A, B, C] */
  vrstice: [string, string, string, string][];
};

export const ogrevanjeDeli: DelOgrevanja[] = [
  {
    del: "1 · Segrevanje",
    cas: "3 min",
    namen: "Dvig telesne temperature in koordinacija v vseh smereh (naprej, nazaj, bočno, prekoračno).",
    odmerek: "15–20 m na gibanje; tja eno, nazaj drugo gibanje (hoja nazaj ni potrebna).",
    vrstice: [
      ["Naprej / nazaj", "Poskoki naprej in nazaj s kroženjem rok", "Lahek tek naprej, tek nazaj", "Poskoki naprej z izmeničnim zamahom rok, nazaj z bočnim zamahom"],
      ["Bočno", "Bočni koraki v nizki drži, levo in desno", "Visok bočni drsni korak z zamahom rok nad glavo, L in D", "Prekoračni korak (carioca), L in D"],
      ["Odrivi", "Lahki odrivi v daljino, nazaj tek vznak", "Poskoki za višino, nato poskoki za daljino", "Odrivi v cik-caku, nazaj bočni koraki"],
      ["Prekoračno", "Prekoračni korak z iztegnjeno nogo, L in D", "Prekoračni tek, L in D", "Bočni korak s spustom in zamahom rok, L in D"],
    ],
  },
  {
    del: "2 · Mobilnost",
    cas: "3 min",
    namen: "Gibljivost kolkov, zadnje lože, primikalk, gležnja in prsnega dela hrbtenice – brez statičnega zadrževanja.",
    odmerek: "3–5 ponovitev na vajo in stran; izberi 5 vrstic (vsak dan druga kombinacija).",
    vrstice: [
      ["Upogibalke kolka", "Izpad z dvigom roke nad glavo", "Kroženje kolka naprej in nazaj (stoje)", "Izpad z dosegom roke diagonalno"],
      ["Zadnja loža", "Zajem z iztegnjeno nogo (»zajemalka«)", "Izmenično iztegovanje kolena v predklonu", "Kroženje gležnja z iztegnjeno nogo"],
      ["Sprednja stegenska", "Kvadriceps v izpadu + dvig na prste", "Raztezanje kvadricepsa v hoji + dvig na prste", "Obratni nordijski upogib (kleče, majhen obseg)"],
      ["Enonožno", "Predklon iz kolka na eni nogi", "»Letalo« na eni nogi (odpiranje kolka)", "Enonožni mrtvi dvig s spustom zadnje noge"],
      ["Bočni kolk", "Prehod 90/90 sede", "Objem kolena k nasprotni rami", "Zamah 90/90 sede"],
      ["Primikalke", "Zibanje v 3 smeri (kleče, noga ob strani)", "Zibanje v 4 smeri", "Zibanje pri 0°, 45°, 90°"],
      ["Dinamična zadnja loža", "Zamahi nog z ravnotežjem", "Zamahi nog leže na hrbtu", "Zamahi nog v paru (opora na partnerja)"],
      ["Gleženj", "Kroženje kolen", "Koleno proti steni / stožcu", "Ovali s koleni"],
      ["Prsni del hrbtenice", "Otroški položaj z odpiranjem roke", "Četveronožno »vdevanje« in doseg", "Četveronožno odpiranje"],
    ],
  },
  {
    del: "3 · Aktivacija",
    cas: "4–5 min",
    namen: "Tetive in mišice pripraviti na odrive, doskoke, duele in padce; preventiva (doskok, enonožna stabilnost).",
    odmerek: "Hitri poskoki 20–30 dotikov · skoki 3–5 · enonožno 3–5 na stran · plazenje 5–10 m v vsako smer. Izberi 4–5 vrstic.",
    vrstice: [
      ["Hitri poskoki (nizki)", "Navpično iz gležnja", "Levo–desno", "Naprej–nazaj"],
      ["Obenožni skok", "Doskok v polčep (zaustavitev)", "Posamičen skok iz polčepa", "Zaporedni skoki z dotikom prstov"],
      ["Poskoki v višino", "Naprej–nazaj, višje", "Navpično, višje", "Levo–desno, višje"],
      ["Enonožno", "Enonožni doskok", "Doskok v izpad", "Enonožni doskok + rahel potisk partnerja"],
      ["Padci in dueli", "Iz počepa pol prevala nazaj (5–10)", "Preval čez ramo (5–8 na stran)", "Bočni korak z uporom partnerja (5–10 m v vsako smer)"],
      ["Zgornji del", "Skleca + »pes« (joga)", "Skleca z dodatnim potiskom lopatic", "Skleca z udarcem roke naprej"],
      ["Enonožni skoki", "Menjava izpadnih korakov v skoku", "Bočni skok z noge na nogo", "Škarje v skoku"],
      ["Plazenje", "Medved naprej in bočno", "Rak naprej in bočno", "Račja hoja naprej in bočno"],
    ],
  },
];

export type PripravaDneva = { tip: string; kdaj: string; vsebina: string[]; odmerek: string };

/** 4 · Priprava (prime) – po tipu treninga. */
export const ogrevanjePriprava: PripravaDneva[] = [
  {
    tip: "Pospešek",
    kdaj: "Trening hitrosti (MD-2 / trening 3), tekma",
    vsebina: [
      "Pospeški z uporom partnerja (majica ali elastika okoli bokov): korakanje, odrivi, tek – 10–15 m.",
      "Stopnjevanja: 70 % na 30 m → 80 % na 20 m → 90 % na 10 m → 95 % na razdalji prve vaje.",
    ],
    odmerek: "4 stopnjevanja + 3 vaje upora",
  },
  {
    tip: "Največja hitrost",
    kdaj: "Dan z letečimi šprinti (MD-2 v T3–T8)",
    vsebina: [
      "Drža: hoja z »zaklepom« kolka (koleno gor, stopalo pod kolkom), enako z rotacijo, menjava nog v skoku.",
      "Ritmično »dribljanje« s stopali: gleženj → meča → koleno, 10–20 m.",
      "Stopnjevanja 70 % 30 m → 80 % 20 m → 90 % 10 m → 95 %.",
    ],
    odmerek: "3 vaje drže + 3 ritmične + 4 stopnjevanja",
  },
  {
    tip: "Sprememba smeri",
    kdaj: "Moč in napetost (MD-4 / trening 1), dueli, SSG",
    vsebina: [
      "Odriv iz bočnega koraka (posamično), L in D.",
      "Skok-rez (doskok na zunanjo nogo in odriv v novo smer), L in D.",
      "Prekoračni korak iz mesta, L in D.",
    ],
    odmerek: "5–10 ponovitev na vajo in stran",
  },
  {
    tip: "Vzdržljivost",
    kdaj: "Trening vzdržljivosti (MD-3 / trening 2)",
    vsebina: ["Stopnjevanje 70 % na 40–50 m, nato 80 % na 40–50 m.", "Takoj prehod v prvo igralno vajo."],
    odmerek: "2 stopnjevanji",
  },
  {
    tip: "Pred igro (praksa)",
    kdaj: "Aktivacija MD-1, interna igra, tekma",
    vsebina: ["Bočni korak → prekoračni → tek (5 m – 5 m – 20 m), L in D.", "Tek → tek nazaj → tek."],
    odmerek: "2–3 na smer",
  },
];

/** Razpored v tednu: zaporedje A/B/C + priprava po tipu dneva. */
export const ogrevanjeTeden: { dan: string; zaporedje: string; priprava: string; opomba: string }[] = [
  { dan: "Trening 1 · moč in napetost (MD-4)", zaporedje: "A", priprava: "Sprememba smeri", opomba: "Aktivacija vsebuje FIFA 11+ 2. del (nordijski upogib, kopenhagenska opora) – del programa moči." },
  { dan: "Trening 2 · vzdržljivost (MD-3)", zaporedje: "B", priprava: "Vzdržljivost", opomba: "Mobilnost daljša (5–6 vrstic), aktivacija krajša (3 vrstice)." },
  { dan: "Trening 3 · hitrost (MD-2)", zaporedje: "C", priprava: "Pospešek ali največja hitrost", opomba: "Vedno polna aktivacija in vsa 4 stopnjevanja – pogoj za šprinte." },
  { dan: "Aktivacija pred tekmo (MD-1)", zaporedje: "B (skrajšano, 8–10 min)", priprava: "Pred igro", opomba: "Segrevanje lahko z žogo (rondo); aktivacija 2–3 vrstice." },
  { dan: "Tekma / interna igra", zaporedje: "C (skrajšano)", priprava: "Pospešek + pred igro", opomba: "Isto zaporedje pred vsako tekmo – igralci ga izvedejo sami pod vodstvom kapetana." },
];

export const ogrevanjePravila = [
  "Skupno ~15 min (segrevanje 3′, mobilnost 3′, aktivacija 4–5′, priprava 3–4′); pred tekmo 20 min z žogo.",
  "Zaporedja A, B in C se menjajo po dnevih – igralci po 2–3 tednih ogrevanje izvajajo sami, trener le popravlja.",
  "Blok I (T1–T4): poudarek na tehniki doskoka in drže, nižji poskoki. Blok II (T5–T9): višji poskoki, enonožne in zaporedne variante.",
  "Doskoki iz aktivacije štejejo v tedenski volumen pliometrije (Telesna priprava → Moč in pliometrija).",
  "FIFA 11+ ostaja: na MD-4 sta nordijski upogib in kopenhagenska opora del aktivacije; preventivni učinek pri mladih je dokazan.",
  "Igralci v obdobju hitre rasti: hitri poskoki in skoki s polovičnim številom dotikov, brez prevalov čez ramo ob bolečini v ramenu ali hrbtu.",
  "V mrazu (pod 0 °C) segrevanje +2 min, mobilnost v gibanju, nihče ne stoji.",
];
