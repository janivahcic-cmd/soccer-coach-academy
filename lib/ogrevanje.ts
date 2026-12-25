// Sistem ogrevanja za U-15 (priprave in sezona): 4 deli – SEGREVANJE, MOBILNOST, AKTIVACIJA, PRIPRAVA (prime).
// Izhodišče: trenerjevo gradivo »sistematično načrtovanje ogrevanja« (tri zaporedja A/B/C, vsako od vrha navzdol) –
// povzeto s svojimi besedami, skrajšano na ~15 min in prilagojeno U-15 (metri, brez elastik, preventivni del ostane).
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
    kdaj: "Moč in napetost (MD-4 / trening 1), dvoboji, male igre",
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
  { dan: "Trening 1 · moč in napetost (MD-4)", zaporedje: "A", priprava: "Sprememba smeri", opomba: "Aktivacija vsebuje 2. del preventivnega ogrevanja (nordijski upogib, kopenhagenska opora) – del programa moči." },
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
  "Preventivni del ostaja: na MD-4 sta nordijski upogib in kopenhagenska opora del aktivacije; preventivni učinek pri mladih je dokazan.",
  "Igralci v obdobju hitre rasti: hitri poskoki in skoki s polovičnim številom dotikov, brez prevalov čez ramo ob bolečini v ramenu ali hrbtu.",
  "V mrazu (pod 0 °C) segrevanje +2 min, mobilnost v gibanju, nihče ne stoji.",
];

// --- Ogrevanje v datiranih treningih priprav (samo artefakt; PDF-ji ostanejo nespremenjeni) -----------------

export type Zaporedje = "A" | "B" | "C";
export type TipPriprave = "Pospešek" | "Največja hitrost" | "Sprememba smeri" | "Vzdržljivost" | "Pred igro (praksa)";

/** id treninga → [zaporedje, priprava, skrajšano (MD-1 / pred igro)] */
export const ogrevanjeTreningov: Record<string, [Zaporedje, TipPriprave, boolean]> = {
  "rezerva-2027-01-13": ["B", "Vzdržljivost", false],
  "2027-01-14": ["C", "Pospešek", false],
  "rezerva-2027-01-15": ["B", "Pred igro (praksa)", true],
  "2027-01-18": ["A", "Sprememba smeri", false],
  "2027-01-19": ["B", "Vzdržljivost", false],
  "2027-01-21": ["C", "Pospešek", false],
  "2027-01-23": ["C", "Pred igro (praksa)", true],
  "2027-01-25": ["A", "Sprememba smeri", false],
  "2027-01-26": ["B", "Vzdržljivost", false],
  "2027-01-28": ["C", "Največja hitrost", false],
  "rezerva-2027-01-29": ["B", "Pred igro (praksa)", true],
  "2027-02-01": ["A", "Sprememba smeri", false],
  "2027-02-02": ["B", "Vzdržljivost", false],
  "2027-02-04": ["C", "Največja hitrost", false],
  "2027-02-06": ["C", "Pred igro (praksa)", true],
  "2027-02-08": ["A", "Sprememba smeri", false],
  "2027-02-09": ["B", "Vzdržljivost", false],
  "2027-02-11": ["C", "Največja hitrost", false],
  "rezerva-2027-02-12": ["B", "Pred igro (praksa)", true],
  "2027-02-15": ["A", "Sprememba smeri", false],
  "2027-02-16": ["B", "Vzdržljivost", false],
  "2027-02-18": ["C", "Pospešek", false],
  "2027-02-22": ["A", "Sprememba smeri", false],
  "2027-02-23": ["B", "Vzdržljivost", false],
  "2027-02-25": ["C", "Pospešek", false],
  "rezerva-2027-02-26": ["B", "Pred igro (praksa)", true],
  "2027-03-01": ["A", "Sprememba smeri", false],
  "2027-03-02": ["B", "Vzdržljivost", false],
  "2027-03-04": ["C", "Pospešek", false],
  "rezerva-2027-03-05": ["B", "Pred igro (praksa)", true],
  "2027-03-08": ["A", "Sprememba smeri", false],
  "2027-03-09": ["B", "Vzdržljivost", false],
  "2027-03-11": ["C", "Pospešek", false],
  "2027-03-12": ["B", "Pred igro (praksa)", true],
};

/**
 * December (pred zimskim odmorom): uvodna vaja z žogo ostane (potek, diagram, pravila) kot segrevanje z žogo,
 * dodani so skrajšana mobilnost, aktivacija in priprava po sistemu. 4. 12. je že mimo, 18. 12. ostanejo
 * tehnični izzivi (zaključni trening pred odmorom).
 */
export const ogrevanjeDecembra: Record<string, [Zaporedje, TipPriprave]> = {
  "2026-12-08": ["A", "Sprememba smeri"],
  "2026-12-09": ["B", "Vzdržljivost"],
  "2026-12-11": ["B", "Pred igro (praksa)"],
  "2026-12-15": ["A", "Sprememba smeri"],
  "2026-12-17": ["B", "Vzdržljivost"],
  "2026-12-18": ["C", "Pred igro (praksa)"],
};

const STOLPEC: Record<Zaporedje, 1 | 2 | 3> = { A: 1, B: 2, C: 3 };
/** Katere vrstice mobilnosti / aktivacije (indeksi) po zaporedju; skrajšano vzame prve. */
export const IZBOR_MOB: Record<Zaporedje, number[]> = { A: [0, 2, 4, 5, 7], B: [0, 1, 3, 5, 6, 8], C: [0, 2, 3, 6, 7] };
export const IZBOR_AKT: Record<Zaporedje, number[]> = { A: [0, 1, 3, 4, 5], B: [0, 2, 6], C: [0, 2, 3, 6, 7] };

function del(i: number) {
  return ogrevanjeDeli[i];
}

/** Besedilo ogrevanja za zaporedje in tip priprave. */
export function sestaviOgrevanje(z: Zaporedje, tip: TipPriprave, skrajsano: boolean, zZogo?: string[]) {
  const k = STOLPEC[z];
  const mob = IZBOR_MOB[z].slice(0, skrajsano ? 3 : undefined).map((i) => del(1).vrstice[i][k]);
  const akt = IZBOR_AKT[z].slice(0, skrajsano ? 2 : undefined).map((i) => `${del(2).vrstice[i][0].toLowerCase()} – ${del(2).vrstice[i][k].replace(/^./, (c) => c.toLowerCase())}`);
  const pr = ogrevanjePriprava.find((p) => p.tip === tip)!;
  const segrevanje = zZogo?.length
    ? `Segrevanje z žogo: ${zZogo.join(" ")}`
    : `Segrevanje ${z} (15–20 m): ${del(0).vrstice.map((r) => r[k]).join("; ")}.`;
  return [
    segrevanje,
    `Mobilnost ${z} (3–5 na stran): ${mob.join("; ")}.`,
    `Aktivacija ${z}: ${akt.join("; ")}${z === "A" ? "; preventiva: nordijski upogib 1 × 3–5 in kopenhagenska opora 2 × 15–20 s" : ""}.`,
    `Priprava – ${tip.toLowerCase()}: ${pr.vsebina.join(" ")}`,
  ];
}

type VajaOgr = {
  naslov: string;
  zacetek: string;
  konec: string;
  potek: string[];
  intervali?: string;
  poudarki: string[];
  pravila: string[];
  napake?: { napaka: string; popravek: string }[];
};

const zMinute = (s: string) => Number(String(s).match(/\d+/)?.[0] ?? 0);

/** Zamenja uvodno vajo datiranih treningov priprav s sistemom ogrevanja (ohrani minute; rondo ostane kot segrevanje z žogo). */
export function uporabiOgrevanje(treningi: { id: string; vaje: VajaOgr[]; posebnosti: string[] }[]) {
  for (const t of treningi) {
    const dec = ogrevanjeDecembra[t.id];
    if (dec && t.vaje[0]) {
      const v = t.vaje[0];
      const [z, tip] = dec;
      const ura = (x: string) => { const [h, m] = x.split(":").map(Number); return m === undefined ? zMinute(x) : h * 60 + m; };
      const min = ura(v.konec) - ura(v.zacetek);
      const [mob, akt, pr] = min < 10 ? [2, 1, 1] : [2, 2, 2];
      const seg = min - mob - akt - pr;
      const sistem = sestaviOgrevanje(z, tip, true, ["-"]).slice(1);
      v.potek = [`Segrevanje z žogo (${seg} min) – ${v.naslov.replace(/^Aktivacija( in)?:?\s*/i, "").toLowerCase()}:`, ...v.potek.map((x) => `– ${x.replace(/^\d+ min:?\s*/, "").replace(/^./, (c) => c.toUpperCase())}`), ...sistem];
      v.intervali = `Skupaj ${min} min: segrevanje z žogo ${seg}′ · mobilnost ${mob}′ · aktivacija ${akt}′ · priprava ${pr}′.`;
      v.naslov = `Ogrevanje ${z} (skrajšano) + priprava: ${tip.toLowerCase()} – segrevanje z žogo: ${v.naslov.replace(/^Aktivacija( in)?:?\s*/i, "")}`;
      v.pravila = [...v.pravila, "Brez statičnega raztezanja; mobilnost in aktivacija takoj po segrevanju z žogo."];
      t.posebnosti = [...t.posebnosti, `Ogrevanje po sistemu ${z}/${tip.toLowerCase()} (Priprave → Ogrevanje), skrajšano; uvodna vaja z žogo ostane kot segrevanje.`];
      continue;
    }
    const nastavitev = ogrevanjeTreningov[t.id];
    const v = t.vaje[0];
    if (!nastavitev || !v) continue;
    const [z, tip, skrajsano] = nastavitev;
    const min = zMinute(v.konec) - zMinute(v.zacetek);
    const zZogo = /rondo|žogo|podajanje/i.test(v.naslov);
    const [mob, akt, pr] = skrajsano ? [2, 2, 3] : min < 14 ? [2, 4, 3] : [3, 4, 3];
    const seg = Math.max(2, min - mob - akt - pr);
    const zogaDel = zZogo ? [v.naslov.replace(/^Ogrevanje( z žogo)?(:| in)?\s*/i, "").replace(/^\w/, (c) => c.toUpperCase()) + ` (${seg} min).`] : undefined;
    const cas = `Skupaj ${min} min: segrevanje ${zZogo ? "z žogo " : ""}${seg}′ · mobilnost ${mob}′ · aktivacija ${akt}′ · priprava ${pr}′.`;
    v.naslov = `Ogrevanje ${z}${skrajsano ? " (skrajšano)" : ""} + priprava: ${tip.toLowerCase()}${zZogo ? " – segrevanje z žogo" : ""}`;
    v.potek = sestaviOgrevanje(z, tip, skrajsano, zogaDel);
    v.intervali = cas;
    v.poudarki = ["Nihče ne stoji – prehodi v teku.", "Doskok tiho, koleno nad stopalom.", tip === "Pospešek" || tip === "Največja hitrost" ? "Vsa 4 stopnjevanja – pogoj za šprinte." : "Priprava v smeri in hitrosti prve vaje."];
    v.pravila = ["Brez statičnega raztezanja.", "Zaporedje izvedejo igralci (vodja skupine), trener popravlja."];
    if (!zZogo) {
      v.napake = [
        { napaka: "Doskok s trdimi koleni in na petah.", popravek: "»Tiho na sprednji del stopala, kolena mehko nad prsti.«" },
        { napaka: "Mobilnost s sunki in prehitro.", popravek: "»Počasi do konca giba, 3–5 kakovostnih ponovitev.«" },
      ];
    }
    t.posebnosti = [...t.posebnosti, `Ogrevanje po sistemu ${z}/${tip.toLowerCase()} (Priprave → Ogrevanje).`];
  }
}
