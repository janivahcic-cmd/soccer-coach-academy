// Kondicijska priprava z žogo za zimske priprave U-15 (T1–T9, 11. 1. – 13. 3. 2027, kader 28 + 3, 65 × 30 m).
// 15 lastnih vaj: vsaka ima merljivo delo/odmor, ciljno cono (% VIFT in utrip), RPE, PHV prilagoditev in diagram.
import type { Diagram, DiagramPuscica } from "./treningi.ts";

export type KategorijaKond = "Aerobna moč" | "Aerobno-anaerobna" | "Ponavljajoči šprinti z žogo" | "Hitrostna vzdržljivost" | "Obnova in aktivacija";

export type KondVaja = {
  st: number;
  id: string;
  naslov: string;
  kategorija: KategorijaKond;
  tedni: string;
  namen: string;
  prostor: string;
  igralci: string;
  odmerek: string;
  cona: string;
  rpe: string;
  izvedba: string[];
  napake: { napaka: string; popravek: string }[];
  progresija: string;
  regresija: string;
  phv: string;
  diagram: Diagram;
  /** Koraki gibanja za 3D animacijo (izhodišče = trenutni položaj igralca ali žoge). */
  koraki3d: DiagramPuscica[];
};

const A = "A" as const, B = "B" as const, N = "N" as const, GK = "GK" as const;

export const KATEGORIJE_KOND: { k: KategorijaKond; barva: string; opis: string }[] = [
  { k: "Aerobna moč", barva: "sky", opis: "T1–T3 · 155–170 utripov/min · 85–90 % VIFT · obnova 12–24 h" },
  { k: "Aerobno-anaerobna", barva: "amber", opis: "T3–T6 · 160–180 utripov/min · 90–100 % VIFT · obnova 48–72 h" },
  { k: "Ponavljajoči šprinti z žogo", barva: "rose", opis: "T4–T5 · > 175 utripov/min · 20 s / 3 min · obnova 48–72 h" },
  { k: "Hitrostna vzdržljivost", barva: "emerald", opis: "T7–T9 · kratki napori > 175 · dolgi odmori · obnova 48–72 h" },
  { k: "Obnova in aktivacija", barva: "slate", opis: "T6, T9, dan po tekmi · < 140 utripov/min · RPE 2–3" },
];

export const KOND_VAJE: KondVaja[] = [
  {
    st: 1, id: "k-vodenje-1515", naslov: "Intervali 15/15 z vodenjem po VIFT", kategorija: "Aerobna moč", tedni: "T1–T2",
    namen: "Aerobna moč z žogo na individualni razdalji – enak učinek kot tek 15/15, z dotiki žoge.",
    prostor: "7 prog po 4 m širine vzdolž 65 m; obrat na individualni razdalji (z žogo pri 90 % VIFT ≈ 30–34 m – kalkulator spodaj).", igralci: "28 v 2 valovih po 14 (2 na progo); vratarji s trenerjem vratarjev.",
    odmerek: "3 × 4–5 min (15 s delo / 15 s pasivni odmor), med serijami 2 min", cona: "85 % (T1) → 90 % VIFT (T2) · 155–170 utripov/min", rpe: "6–7",
    izvedba: [
      "Vsak igralec ima stožec za obrat na svoji razdalji: VIFT × % × 15 s ÷ 2 (tja–nazaj), z žogo −10 % (kalkulator spodaj).",
      "Val 1 vodi 15 s do svojega stožca in nazaj z obratom; val 2 počiva 15 s ob progi.",
      "Na pisk zamenjata vala; žoga ostane na črti za naslednjega.",
      "Po vsaki seriji 2 min hoje in vode; trener preveri, kdo ne doseže stožca.",
      "Kdor 2-krat zapored ne doseže stožca, ga premakne 2 m bližje.",
    ],
    napake: [
      { napaka: "Žoga daleč od noge – igralec teče za žogo, ne vodi.", popravek: "Dotik vsak 2. korak, žoga do 1 m pred nogo." },
      { napaka: "Prehiter začetek, v 3. ponovitvi pade razdalja.", popravek: "Enakomeren tempo: stožec točno ob pisku, ne prej." },
    ],
    progresija: "Obrat z notranjim/zunanjim delom stopala po klicu.", regresija: "Brez obrata (tek v eno smer, nazaj hoja).",
    phv: "−10 % razdalje in 1 serija manj; brez ostrih obratov.",
    koraki3d: [{ od: { x: 4, y: 2 }, do: { x: 27, y: 2 }, vrsta: "vodenje", oznaka: "vodenje do stožca (15 s)" }, { od: { x: 27, y: 2 }, do: { x: 6, y: 2 }, vrsta: "vodenje", oznaka: "obrat in nazaj" }, { od: { x: 4, y: 6.3 }, do: { x: 29, y: 6.3 }, vrsta: "tek", oznaka: "val 1 – naslednja proga" }, { od: { x: 29, y: 6.3 }, do: { x: 5, y: 6.3 }, vrsta: "tek", oznaka: "obrat in nazaj" }, { od: { x: 1, y: 2 }, do: { x: 3, y: 3.5 }, vrsta: "tek", oznaka: "val 2 se pripravi" }],
    diagram: {
      naslov: "Intervali 15/15 z vodenjem – 7 prog, stožec na individualni razdalji", sirina: 65, visina: 30,
      cone: [0, 4.3, 8.6, 12.9, 17.2, 21.5, 25.8].map((y, i) => ({ x: 2, y, s: 26 + (i % 3) * 2, v: 4, oznaka: i === 0 ? "proga po VIFT" : undefined })),
      stozci: [0, 4.3, 8.6, 12.9, 17.2, 21.5, 25.8].map((y, i) => ({ x: 28 + (i % 3) * 2, y: y + 2 })),
      igralci: [0, 4.3, 8.6, 12.9, 17.2, 21.5, 25.8].flatMap((y) => [{ x: 4, y: y + 2, ekipa: A }, { x: 1, y: y + 2, ekipa: B }]),
      zoge: [{ x: 5, y: 2 }, { x: 5, y: 10.6 }, { x: 5, y: 19.2 }],
      puscice: [{ od: { x: 4, y: 2 }, do: { x: 27, y: 2 }, vrsta: "vodenje", oznaka: "15 s" }, { od: { x: 4, y: 10.6 }, do: { x: 29, y: 10.6 }, vrsta: "vodenje" }],
      legenda: ["Modri = val 1 (delo), rdeči = val 2 (odmor)", "Razdalja = VIFT × % × 15 s − 10 % (z žogo)"],
    },
  },
  {
    st: 2, id: "k-krog-podaj", naslov: "Podajni krog s tekom na 4 postajah (neprekinjeno)", kategorija: "Aerobna moč", tedni: "T1–T3",
    namen: "Neprekinjena aerobna obremenitev s kakovostno podajo in sprejemom v gibanju.",
    prostor: "Kvadrat 30 × 25 m, 4 postaje v kotih (+ sredinska postaja).", igralci: "4 skupine po 7 (vsaka na svojem krogu), vratarji podajajo z roko na postaji 1.",
    odmerek: "2 × 8 min / 2 min (T1) → 3 × 7 min / 2 min (T3)", cona: "≈ 85 % VIFT · 150–165 utripov/min", rpe: "5–6",
    izvedba: [
      "Na vsaki postaji 1–2 igralca; igralec poda na naslednjo postajo in teče za žogo (po zunanji strani kvadrata).",
      "Sprejem z zunanjo nogo v smer naslednje podaje, največ 2 dotika.",
      "Vsake 2 min trener spremeni smer kroga (levo ↔ desno) – obe nogi enako.",
      "Tek med postajami v tempu »pogovora«: igralec mora lahko izgovoriti klic »obrni«.",
      "Po seriji 2 min aktivnega odmora: podaje v paru na mestu.",
    ],
    napake: [
      { napaka: "Igralec po podaji stoji in gleda.", popravek: "Podaj in steci – takoj za žogo, prvi korak ob dotiku." },
      { napaka: "Sprejem z obrnjenim hrbtom – žoga se ustavi.", popravek: "Telo odprto proti naslednji postaji, sprejem z daljšo nogo." },
    ],
    progresija: "Dvojna žoga v krogu (2 žogi hkrati).", regresija: "Krajše stranice (25 × 20 m).", phv: "Krajše stranice, 1 serija manj.",
    koraki3d: [{ od: { x: 3, y: 3 }, do: { x: 31, y: 3 }, vrsta: "podaja", oznaka: "podaja na postajo 2" }, { od: { x: 3, y: 3 }, do: { x: 29, y: 4.5 }, vrsta: "tek", oznaka: "teci za žogo" }, { od: { x: 31, y: 3 }, do: { x: 31, y: 26 }, vrsta: "podaja", oznaka: "podaja na postajo 3" }, { od: { x: 31, y: 3 }, do: { x: 29.5, y: 24 }, vrsta: "tek", oznaka: "teci za žogo" }, { od: { x: 31, y: 26 }, do: { x: 17, y: 14.5 }, vrsta: "podaja", oznaka: "podaja na sredino" }, { od: { x: 17, y: 14.5 }, do: { x: 3, y: 26 }, vrsta: "podaja", oznaka: "povratna na postajo 4" }, { od: { x: 31, y: 26 }, do: { x: 5, y: 24.5 }, vrsta: "tek", oznaka: "teci za žogo" }],
    diagram: {
      naslov: "Podajni krog 30 × 25 m – podaj in teci za žogo", sirina: 65, visina: 30,
      cone: [{ x: 2, y: 2, s: 30, v: 25, oznaka: "krog 1" }, { x: 34, y: 2, s: 30, v: 25, oznaka: "krog 2" }],
      stozci: [{ x: 2, y: 2 }, { x: 32, y: 2 }, { x: 32, y: 27 }, { x: 2, y: 27 }, { x: 34, y: 2 }, { x: 64, y: 2 }, { x: 64, y: 27 }, { x: 34, y: 27 }],
      igralci: [{ x: 3, y: 3, ekipa: A }, { x: 31, y: 3, ekipa: A }, { x: 31, y: 26, ekipa: A }, { x: 3, y: 26, ekipa: A }, { x: 17, y: 14.5, ekipa: A, oznaka: "S" },
        { x: 35, y: 3, ekipa: B }, { x: 63, y: 3, ekipa: B }, { x: 63, y: 26, ekipa: B }, { x: 35, y: 26, ekipa: B }, { x: 49, y: 14.5, ekipa: B, oznaka: "S" }],
      zoge: [{ x: 3, y: 3 }, { x: 35, y: 3 }],
      puscice: [{ od: { x: 3, y: 3 }, do: { x: 31, y: 3 }, vrsta: "podaja" }, { od: { x: 3, y: 4 }, do: { x: 29, y: 1 }, vrsta: "tek", oznaka: "za žogo" }, { od: { x: 31, y: 3 }, do: { x: 17, y: 14.5 }, vrsta: "podaja" }],
      legenda: ["S = sredinska postaja (stena)", "Smer kroga menjaj vsake 2 min"],
    },
  },
  {
    st: 3, id: "k-posest-77", naslov: "Posest 7v7 + 2 jokerja na širokem polju", kategorija: "Aerobna moč", tedni: "T2–T3",
    namen: "Aerobna moč v igri: veliko teka brez žoge za odpiranje in menjavo strani.",
    prostor: "2 polji 32 × 30 m.", igralci: "Na vsakem polju 7 proti 7 = 14, joker iz vsake ekipe se menja na 2 min; 28 + vratarja kot jokerja.",
    odmerek: "4 × 4 min / 2 min", cona: "≈ 85–90 % VIFT · 155–170 utripov/min", rpe: "6–7",
    izvedba: [
      "Ekipa v posesti ima jokerja (vratar z nogo ali igralec v rumenem) – 8 proti 7.",
      "Točka: 8 zaporednih podaj ali menjava strani s podajo čez sredino širine.",
      "Ob izgubi: 5 s protipritiska, nato vsi nazaj za žogo (kompaktnost).",
      "Trener ima žoge ob strani – takoj nova žoga, da igra ne stoji.",
      "Med serijami 2 min: voda, en popravek (kje je šibka stran).",
    ],
    napake: [
      { napaka: "Vsi tečejo k žogi, polje ostane ozko.", popravek: "Dva igralca vedno na bočnih črtah – »širina pred žogo«." },
      { napaka: "Joker drži žogo predolgo.", popravek: "Joker največ 2 dotika." },
    ],
    progresija: "Točka samo za menjavo strani.", regresija: "Jokerja dva za ekipo v posesti.", phv: "Krajša serija (3 min), več menjav z jokerjem.",
    koraki3d: [{ od: { x: 4, y: 3 }, do: { x: 12, y: 10 }, vrsta: "podaja", oznaka: "podaja" }, { od: { x: 12, y: 10 }, do: { x: 16, y: 15 }, vrsta: "podaja", oznaka: "podaja jokerju" }, { od: { x: 4, y: 27 }, do: { x: 9, y: 28.5 }, vrsta: "tek", oznaka: "širina na šibki strani" }, { od: { x: 16, y: 15 }, do: { x: 22, y: 25 }, vrsta: "podaja", oznaka: "menjava strani" }, { od: { x: 16, y: 24 }, do: { x: 20, y: 24 }, vrsta: "tek", oznaka: "pritisk" }, { od: { x: 22, y: 25 }, do: { x: 28, y: 15 }, vrsta: "podaja", oznaka: "točka – 8 podaj" }],
    diagram: {
      naslov: "Posest 7v7 + joker – dve polji 32 × 30", sirina: 65, visina: 30,
      cone: [{ x: 0, y: 0, s: 32, v: 30, oznaka: "polje 1" }, { x: 33, y: 0, s: 32, v: 30, oznaka: "polje 2" }],
      igralci: [{ x: 4, y: 3, ekipa: A }, { x: 4, y: 27, ekipa: A }, { x: 12, y: 10, ekipa: A }, { x: 12, y: 20, ekipa: A }, { x: 20, y: 5, ekipa: A }, { x: 22, y: 25, ekipa: A }, { x: 28, y: 15, ekipa: A },
        { x: 9, y: 15, ekipa: B }, { x: 15, y: 6, ekipa: B }, { x: 16, y: 24, ekipa: B }, { x: 22, y: 12, ekipa: B }, { x: 24, y: 19, ekipa: B }, { x: 7, y: 8, ekipa: B }, { x: 26, y: 8, ekipa: B }, { x: 16, y: 15, ekipa: N, oznaka: "J" }],
      zoge: [{ x: 4, y: 3 }],
      puscice: [{ od: { x: 4, y: 3 }, do: { x: 16, y: 15 }, vrsta: "podaja" }, { od: { x: 16, y: 15 }, do: { x: 22, y: 25 }, vrsta: "podaja", oznaka: "menjava" }, { od: { x: 4, y: 27 }, do: { x: 10, y: 29 }, vrsta: "tek" }],
      legenda: ["J = joker z ekipo v posesti", "Točka: 8 podaj ali menjava strani"],
    },
  },
  {
    st: 4, id: "k-44-zunanji", naslov: "4v4 + 4 zunanji: menjava notranji ↔ zunanji", kategorija: "Aerobna moč", tedni: "T2–T4",
    namen: "Intermitentna aerobna obremenitev: notranji delajo, zunanji aktivno počivajo s podajami.",
    prostor: "4 polja 20 × 20 m (2 × 2 na 65 × 30 – vsako polje 30 × 15 skrajšano na 20 × 15).", igralci: "4 polja × 7 = 28 (4v4 notranji, 3 zunanji + menjava); vratarji na bočnih črtah kot zunanji.",
    odmerek: "6 × 2 min / 1 min (notranji ↔ zunanji)", cona: "≈ 90 % VIFT · 160–170 utripov/min (notranji)", rpe: "6–7",
    izvedba: [
      "Notranja ekipa v posesti igra z zunanjimi (ti 1 dotik), cilj je 6 podaj.",
      "Po 2 min menjava: ena notranja ekipa gre ven, zunanji noter – odmor je aktiven, ne stoji.",
      "Ob izgubi takoj protipritisk 4 s – nato nova žoga od trenerja.",
      "Vsaka ekipa odigra 4 × 2 min notri in 2 × 2 min zunaj.",
      "Trener šteje točke na tabli; zmagovalec izbere naslednjo vlogo.",
    ],
    napake: [
      { napaka: "Zunanji igrajo po 3 dotike – tempo pade.", popravek: "Zunanji 1 dotik, notranji največ 2." },
      { napaka: "Notranji se skrijejo za branilca.", popravek: "Pokaži se v diagonalo, med dva branilca." },
    ],
    progresija: "Zunanji samo na dveh stranicah.", regresija: "Notranji 3 dotiki.", phv: "Serija 90 s namesto 2 min.",
    koraki3d: [{ od: { x: 8, y: 4 }, do: { x: 1, y: 7 }, vrsta: "podaja", oznaka: "podaja zunanjemu" }, { od: { x: 1, y: 7 }, do: { x: 14, y: 10 }, vrsta: "podaja", oznaka: "povratna v sredino" }, { od: { x: 11, y: 7 }, do: { x: 13, y: 9 }, vrsta: "tek", oznaka: "pritisk" }, { od: { x: 14, y: 10 }, do: { x: 16, y: 14 }, vrsta: "podaja", oznaka: "zunanji (1 dotik)" }, { od: { x: 22, y: 5 }, do: { x: 20, y: 11 }, vrsta: "tek", oznaka: "odpiranje v diagonalo" }, { od: { x: 16, y: 14 }, do: { x: 20, y: 11 }, vrsta: "podaja", oznaka: "podaja v diagonalo" }, { od: { x: 20, y: 11 }, do: { x: 32, y: 7 }, vrsta: "podaja", oznaka: "zunanji – točka" }],
    diagram: {
      naslov: "4v4 + zunanji – polje 20 × 15 (4 polja na 65 × 30)", sirina: 65, visina: 30,
      cone: [{ x: 1, y: 0, s: 31, v: 14.5, oznaka: "1" }, { x: 33, y: 0, s: 31, v: 14.5, oznaka: "2" }, { x: 1, y: 15.5, s: 31, v: 14.5, oznaka: "3" }, { x: 33, y: 15.5, s: 31, v: 14.5, oznaka: "4" }],
      igralci: [{ x: 8, y: 4, ekipa: A }, { x: 14, y: 10, ekipa: A }, { x: 22, y: 5, ekipa: A }, { x: 26, y: 10, ekipa: A }, { x: 11, y: 7, ekipa: B }, { x: 18, y: 7, ekipa: B }, { x: 23, y: 8, ekipa: B }, { x: 16, y: 3, ekipa: B },
        { x: 1, y: 7, ekipa: N }, { x: 32, y: 7, ekipa: N }, { x: 16, y: 0.5, ekipa: N }, { x: 16, y: 14, ekipa: N }],
      zoge: [{ x: 8, y: 4 }],
      puscice: [{ od: { x: 8, y: 4 }, do: { x: 1, y: 7 }, vrsta: "podaja" }, { od: { x: 1, y: 7 }, do: { x: 14, y: 10 }, vrsta: "podaja" }],
      legenda: ["Zeleni = zunanji (1 dotik)", "Po 2 min menjava notranji ↔ zunanji"],
    },
  },
  {
    st: 5, id: "k-rondo-tek", naslov: "Rondo 5v2 s tekom za menjavo", kategorija: "Aerobna moč", tedni: "T1–T9 (ogrevanje B)",
    namen: "Aerobna aktivacija s pogostimi dotiki; branilci delajo kratke intenzivne napore.",
    prostor: "5 mrež 12 × 12 m.", igralci: "5 mrež × 5–6 = 28 (5v2 ali 4v2); vratarji v mreži z nogo.",
    odmerek: "4 × 3 min / 45 s", cona: "≈ 75–85 % VIFT · 140–160 utripov/min", rpe: "4–5",
    izvedba: [
      "5 zunanjih na stranicah, 2 branilca v sredini.",
      "Ob odvzemu gre zunanji, ki je izgubil žogo, v sredino – menjava v 2 s s tekom okoli stožca (8 m).",
      "Branilec, ki je odvzel, teče okoli stožca na zunanjo pozicijo (aktivni prehod).",
      "Vsako 10. zaporedno podajo trener nagradi s točko za zunanje.",
      "Po vsaki seriji menjava mrež (premik v sosednjo).",
    ],
    napake: [
      { napaka: "Branilca pritiskata vsak zase.", popravek: "Prvi zapre podajo, drugi zapre sredino." },
      { napaka: "Zunanji stojijo na črti.", popravek: "Korak nazaj ali vstran pred podajo – kot za podajo." },
    ],
    progresija: "2 dotika → 1 dotik.", regresija: "Mreža 14 × 14 m.", phv: "Brez spremembe (nizka obremenitev).",
    koraki3d: [{ od: { x: 4, y: 6 }, do: { x: 10, y: 3 }, vrsta: "podaja", oznaka: "podaja" }, { od: { x: 9, y: 8 }, do: { x: 9.5, y: 5 }, vrsta: "tek", oznaka: "pritisk 1. branilca" }, { od: { x: 10, y: 3 }, do: { x: 16, y: 7 }, vrsta: "podaja", oznaka: "podaja" }, { od: { x: 16, y: 7 }, do: { x: 13, y: 15 }, vrsta: "podaja", oznaka: "podaja" }, { od: { x: 11, y: 11 }, do: { x: 12.5, y: 13 }, vrsta: "tek", oznaka: "pritisk 2. branilca" }, { od: { x: 13, y: 15 }, do: { x: 6, y: 15 }, vrsta: "podaja", oznaka: "podaja mimo" }, { od: { x: 12.5, y: 13 }, do: { x: 10, y: 17.5 }, vrsta: "tek", oznaka: "menjava – okoli stožca" }],
    diagram: {
      naslov: "Rondo 5v2 s tekom za menjavo – mreža 12 × 12", sirina: 30, visina: 20,
      cone: [{ x: 4, y: 3, s: 12, v: 12, oznaka: "mreža" }, { x: 18, y: 3, s: 12, v: 12 }],
      stozci: [{ x: 10, y: 18 }, { x: 24, y: 18 }],
      igralci: [{ x: 4, y: 6, ekipa: A }, { x: 10, y: 3, ekipa: A }, { x: 16, y: 7, ekipa: A }, { x: 13, y: 15, ekipa: A }, { x: 6, y: 15, ekipa: A }, { x: 9, y: 8, ekipa: B }, { x: 11, y: 11, ekipa: B }],
      zoge: [{ x: 4, y: 6 }],
      puscice: [{ od: { x: 4, y: 6 }, do: { x: 16, y: 7 }, vrsta: "podaja" }, { od: { x: 11, y: 11 }, do: { x: 10, y: 17.5 }, vrsta: "tek", oznaka: "menjava" }],
      legenda: ["Menjava s tekom okoli stožca (8 m)"],
    },
  },
  {
    st: 6, id: "k-ssg-33j", naslov: "Male igre 3v3 + joker na 4 mala vrata", kategorija: "Aerobno-anaerobna", tedni: "T3–T5",
    namen: "Specialna vzdržljivost: veliko pospeškov, zaviranj in duelov v kratkih serijah.",
    prostor: "4 polja 15 × 15 m.", igralci: "4 × 7 = 28 (3v3 + joker); vratarji s trenerjem vratarjev.",
    odmerek: "3 × 2 min / 1,5 min (T3) → 4 × 2 min / 1,5 min (T5)", cona: "160–175 utripov/min · ≥ 90 % VIFT", rpe: "7–8",
    izvedba: [
      "Na vsakem polju 2 mala vrata na čelnih črtah; joker igra z ekipo v posesti.",
      "Trener ima žoge ob vsakem polju – po golu ali autu nova žoga v 3 s.",
      "Gol velja samo iz zadnje tretjine polja (prisili na prodor).",
      "Odmor 1,5 min je pasiven (hoja, voda); trener spodbuja glasno, ne ustavlja igre.",
      "Po seriji rotacija nasprotnikov (zmagovalci gor, poraženci dol).",
    ],
    napake: [
      { napaka: "Igra stoji pri autu – utrip pade.", popravek: "Nova žoga v 3 s od trenerja, ne iščemo izgubljene." },
      { napaka: "Joker teče kot igralec obeh ekip – ni širine.", popravek: "Joker ostane na bočni strani, 1–2 dotika." },
    ],
    progresija: "Brez jokerja (3v3).", regresija: "Polje 18 × 15 m, 2 jokerja.", phv: "Serija 90 s, 1 serija manj; brez skokov v duelu.",
    koraki3d: [{ od: { x: 4, y: 4 }, do: { x: 7.5, y: 13.5 }, vrsta: "podaja", oznaka: "podaja jokerju" }, { od: { x: 7, y: 8 }, do: { x: 8.5, y: 12 }, vrsta: "tek", oznaka: "pritisk na jokerja" }, { od: { x: 7.5, y: 14 }, do: { x: 9, y: 7 }, vrsta: "podaja", oznaka: "joker – povratna" }, { od: { x: 9, y: 7 }, do: { x: 13.5, y: 7.5 }, vrsta: "vodenje", oznaka: "vodenje na gol" }, { od: { x: 11, y: 4 }, do: { x: 13, y: 6 }, vrsta: "tek", oznaka: "povratek branilca" }],
    diagram: {
      naslov: "Male igre 3v3 + joker: 4 polja 15 × 15 m, na vsakem 2 mala vrata", sirina: 65, visina: 30,
      cone: [0, 16.5, 33, 49.5].map((x, i) => ({ x, y: 0, s: 15, v: 15, oznaka: String(i + 1) })),
      goli: [0, 16.5, 33, 49.5].flatMap((x) => [{ x, y: 7.5, navpicen: true, velikost: 2 }, { x: x + 15, y: 7.5, navpicen: true, velikost: 2 }]),
      igralci: [{ x: 4, y: 4, ekipa: A }, { x: 5, y: 11, ekipa: A }, { x: 9, y: 7, ekipa: A }, { x: 11, y: 4, ekipa: B }, { x: 10, y: 11, ekipa: B }, { x: 7, y: 8, ekipa: B }, { x: 7.5, y: 14, ekipa: N, oznaka: "J" }],
      zoge: [{ x: 4, y: 4 }],
      puscice: [{ od: { x: 4, y: 4 }, do: { x: 7.5, y: 13.5 }, vrsta: "podaja" }, { od: { x: 9, y: 7 }, do: { x: 14, y: 7.5 }, vrsta: "vodenje", oznaka: "gol" }],
      legenda: ["J = joker z ekipo v posesti", "Spodnja polovica: vratarji s trenerjem vratarjev"],
    },
  },
  {
    st: 7, id: "k-44-mala-vrata", naslov: "4v4 na 4 mala vrata (2 + 2)", kategorija: "Aerobno-anaerobna", tedni: "T4–T5",
    namen: "Menjava smeri napada pod utrujenostjo – kdo prvi zazna prosta vrata.",
    prostor: "3 polja 20 × 25 m + 1 polje za počitek/menjavo.", igralci: "3 polja × 8 = 24 v igri + 4 v menjavi; vratarji ločeno.",
    odmerek: "4 × 3 min / 2 min", cona: "165–180 utripov/min · 95–100 % VIFT", rpe: "8",
    izvedba: [
      "Vsaka ekipa brani 2 mala vrata na svoji črti (v kotih) in napada 2.",
      "Po vsaki seriji 1 ekipa (4 igralci) počiva celo serijo – v menjavi se vrstijo vse ekipe.",
      "Gol v vrata na šibki strani (nasproti žoge) šteje 2.",
      "Trener podaja novo žogo v prazen prostor – sprint na žogo.",
      "Med serijama 2 min aktivnega odmora: lahek tek in voda.",
    ],
    napake: [
      { napaka: "Napad samo na ena vrata.", popravek: "Pogled na šibko stran pred sprejemom – kje je več prostora." },
      { napaka: "Branilci vsi na žogi.", popravek: "Eden na žogo, eden zapira šibka vrata." },
    ],
    progresija: "Polje 20 × 20 m.", regresija: "Serija 2 min.", phv: "Serija 2 min, 3 serije.",
    koraki3d: [{ od: { x: 14, y: 12 }, do: { x: 10, y: 18 }, vrsta: "podaja", oznaka: "podaja na šibko stran" }, { od: { x: 12, y: 9 }, do: { x: 11, y: 15.5 }, vrsta: "tek", oznaka: "pritisk" }, { od: { x: 10, y: 18 }, do: { x: 18, y: 21 }, vrsta: "vodenje", oznaka: "vodenje – prosta vrata" }, { od: { x: 20, y: 18 }, do: { x: 20, y: 20.5 }, vrsta: "tek", oznaka: "zapiranje" }, { od: { x: 18, y: 21 }, do: { x: 24.5, y: 22 }, vrsta: "podaja", oznaka: "gol na šibki strani = 2" }],
    diagram: {
      naslov: "4v4 na 4 mala vrata – polje 20 × 25", sirina: 30, visina: 25,
      cone: [{ x: 5, y: 0, s: 20, v: 25, oznaka: "polje 20 × 25" }],
      goli: [{ x: 5, y: 3, navpicen: true, velikost: 2 }, { x: 5, y: 22, navpicen: true, velikost: 2 }, { x: 25, y: 3, navpicen: true, velikost: 2 }, { x: 25, y: 22, navpicen: true, velikost: 2 }],
      igralci: [{ x: 9, y: 6, ekipa: A }, { x: 10, y: 18, ekipa: A }, { x: 14, y: 12, ekipa: A }, { x: 18, y: 7, ekipa: A }, { x: 20, y: 18, ekipa: B }, { x: 17, y: 13, ekipa: B }, { x: 21, y: 5, ekipa: B }, { x: 12, y: 9, ekipa: B }],
      zoge: [{ x: 14, y: 12 }],
      puscice: [{ od: { x: 14, y: 12 }, do: { x: 10, y: 18 }, vrsta: "podaja" }, { od: { x: 10, y: 18 }, do: { x: 24, y: 21 }, vrsta: "vodenje", oznaka: "šibka stran = 2" }],
      legenda: ["Vsaka ekipa brani 2 vrata, napada 2"],
    },
  },
  {
    st: 8, id: "k-22-podajalci", naslov: "2v2 + 2 podajalca (intenzivni dvoboji)", kategorija: "Aerobno-anaerobna", tedni: "T4–T5",
    namen: "Najvišja intenzivnost v malem prostoru: 1v1 in 2v2 s hitrim odločanjem.",
    prostor: "6 polj 15 × 12 m.", igralci: "6 polj × 4 + podajalci (vrstijo se) = 28; vratarji v golih na 2 poljih.",
    odmerek: "6 × 45 s / 1 min 30 s (podajalci ↔ igralci)", cona: "> 175 utripov/min · ≥ 100 % VIFT", rpe: "8–9",
    izvedba: [
      "2v2 v polju, podajalca na čelnih črtah igrata z ekipo v posesti (1 dotik).",
      "Točka: podaja od enega podajalca do drugega skozi polje.",
      "Po 45 s menjava: dvojica igralcev postane podajalca – odmor je 90 s (1 : 2).",
      "Trener šteje točke; zmagovalci se po 2 serijah premaknejo na sosednje polje.",
      "Pri 2v2 vedno: eden pritisne, drugi zavaruje.",
    ],
    napake: [
      { napaka: "Oba branilca na žogi – podaja gre skozi.", popravek: "Zavarovanje: drugi branilec diagonalno za prvim." },
      { napaka: "Napadalca stojita v liniji.", popravek: "Eden kratek, drugi globok – ustvari trikotnik s podajalcem." },
    ],
    progresija: "Brez podajalcev (2v2 na mala vrata).", regresija: "Delo 30 s.", phv: "Delo 30 s / odmor 90 s, 4 serije.",
    koraki3d: [{ od: { x: 1.5, y: 7.5 }, do: { x: 7, y: 5 }, vrsta: "podaja", oznaka: "podajalec v polje" }, { od: { x: 9, y: 7 }, do: { x: 8, y: 5.8 }, vrsta: "tek", oznaka: "pritisk" }, { od: { x: 12, y: 10 }, do: { x: 11, y: 11.5 }, vrsta: "tek", oznaka: "odpiranje" }, { od: { x: 7, y: 5 }, do: { x: 11, y: 11.5 }, vrsta: "podaja", oznaka: "podaja" }, { od: { x: 13, y: 6 }, do: { x: 12, y: 9.5 }, vrsta: "tek", oznaka: "zavarovanje" }, { od: { x: 11, y: 11.5 }, do: { x: 18.5, y: 7.5 }, vrsta: "podaja", oznaka: "točka – drugi podajalec" }],
    diagram: {
      naslov: "2v2 + 2 podajalca – polje 15 × 12", sirina: 20, visina: 15,
      cone: [{ x: 2.5, y: 1.5, s: 15, v: 12, oznaka: "15 × 12" }],
      igralci: [{ x: 1.5, y: 7.5, ekipa: N, oznaka: "P" }, { x: 18.5, y: 7.5, ekipa: N, oznaka: "P" }, { x: 7, y: 5, ekipa: A }, { x: 12, y: 10, ekipa: A }, { x: 9, y: 7, ekipa: B }, { x: 13, y: 6, ekipa: B }],
      zoge: [{ x: 1.5, y: 7.5 }],
      puscice: [{ od: { x: 1.5, y: 7.5 }, do: { x: 7, y: 5 }, vrsta: "podaja" }, { od: { x: 7, y: 5 }, do: { x: 12, y: 10 }, vrsta: "podaja" }, { od: { x: 12, y: 10 }, do: { x: 18.5, y: 7.5 }, vrsta: "podaja", oznaka: "točka" }],
      legenda: ["P = podajalec (1 dotik)", "Delo 45 s : odmor 90 s"],
    },
  },
  {
    st: 9, id: "k-55-vratarja", naslov: "5v5 + vratarja na dveh poljih", kategorija: "Aerobno-anaerobna", tedni: "T4–T6",
    namen: "Specialna vzdržljivost v strukturi z vratarjem: prehodi in zaključki pod utrujenostjo.",
    prostor: "2 polji 32 × 30 m (gol na čelnih črtah).", igralci: "2 × (5v5 + 2 vratarja) = 20 + 8 v menjavi (menjava vsako serijo); 3. vratar menja.",
    odmerek: "4 × 4 min / 2 min (T4–T5) · 3 × 3 min / 2 min (T6)", cona: "160–180 utripov/min · 90–100 % VIFT (T6: 150–170)", rpe: "7–8 (T6: 6)",
    izvedba: [
      "Igra 5v5 z vratarjema; vsak gol po prehodu (osvojitev → strel v 8 s) šteje 2.",
      "Menjava: 4 igralci vsake ekipe v menjavi vstopijo po vsaki seriji (vsak igra 3 od 4 serij).",
      "Vratar začne igro hitro z roko – brez čakanja.",
      "V odmoru menjave podajajo v paru ob polju.",
      "Na koncu: točke ekip v tabelo tedna.",
    ],
    napake: [
      { napaka: "Po izgubi vsi hodijo nazaj.", popravek: "Najbližji 5 s pritiska, ostali v blok." },
      { napaka: "Strel iz slabega položaja po prvi podaji.", popravek: "Strel, ko je kot odprt; drugače podaja v vtek." },
    ],
    progresija: "Prehod šteje 3.", regresija: "Polje 32 × 25 m (manj teka).", phv: "Igra 2 od 4 serij.",
    koraki3d: [{ od: { x: 18, y: 15 }, do: { x: 14.3, y: 15 }, vrsta: "podaja", oznaka: "prestrežena podaja – osvojitev" }, { od: { x: 14.3, y: 15 }, do: { x: 22, y: 22 }, vrsta: "podaja", oznaka: "prva podaja naprej" }, { od: { x: 20, y: 6 }, do: { x: 26, y: 10 }, vrsta: "tek", oznaka: "vtek" }, { od: { x: 22, y: 22 }, do: { x: 28, y: 18 }, vrsta: "vodenje", oznaka: "prehod v 8 s" }, { od: { x: 28, y: 18 }, do: { x: 31.5, y: 16 }, vrsta: "podaja", oznaka: "strel" }],
    diagram: {
      naslov: "5v5 + vratarja – polje 32 × 30", sirina: 32, visina: 30,
      goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 32, y: 15, navpicen: true, velikost: 5 }],
      igralci: [{ x: 1, y: 15, ekipa: GK }, { x: 31, y: 15, ekipa: GK }, { x: 8, y: 8, ekipa: A }, { x: 8, y: 22, ekipa: A }, { x: 14, y: 15, ekipa: A }, { x: 20, y: 6, ekipa: A }, { x: 22, y: 22, ekipa: A },
        { x: 11, y: 12, ekipa: B }, { x: 12, y: 20, ekipa: B }, { x: 18, y: 15, ekipa: B }, { x: 24, y: 10, ekipa: B }, { x: 25, y: 19, ekipa: B }],
      zoge: [{ x: 18, y: 15 }],
      puscice: [{ od: { x: 14, y: 15 }, do: { x: 18, y: 15 }, vrsta: "tek", oznaka: "osvojitev" }, { od: { x: 18, y: 15 }, do: { x: 22, y: 22 }, vrsta: "podaja" }, { od: { x: 22, y: 22 }, do: { x: 30, y: 17 }, vrsta: "vodenje", oznaka: "8 s" }],
      legenda: ["Gol po prehodu v 8 s = 2 točki"],
    },
  },
  {
    st: 10, id: "k-rsa-zakljucek", naslov: "Ponavljajoči šprinti z zaključkom", kategorija: "Ponavljajoči šprinti z žogo", tedni: "T4–T5",
    namen: "Toleranca na ponavljajoče šprinte z odločitvijo na koncu (strel ali podaja).",
    prostor: "2 polovici 32 × 30 m, gol na čelni črti, 4 proge po 15–20 m.", igralci: "4 skupine po 7 (na vsaki polovici 2 skupini izmenično) + 2 vratarja v golih.",
    odmerek: "2 × 6 × 15 m (T4) / 2 × 6 × 20 m (T5) · 20 s med šprinti · 3 min med serijama", cona: "> 175 utripov/min · padec hitrosti sprejemljiv", rpe: "8–9",
    izvedba: [
      "Igralec šprinta 15 (20) m na signal trenerja in na koncu dobi podajo od trenerja.",
      "Šprint 1, 3, 5: strel iz prve; šprint 2, 4, 6: podaja nazaj na mali gol (brez strela) – vratar ≤ 25 strelov.",
      "Vrnitev s hojo do štartne črte v 20 s.",
      "Med serijama 3 min: aktivni odmor, podaje v paru.",
      "Igralec po nedavni poškodbi zadnje lože ali primikalk ne teče (raje vaja 6 z manj ponovitvami).",
    ],
    napake: [
      { napaka: "Zadnji šprint počasen zaradi prehitrega prvega.", popravek: "Vsi šprinti »100 %« – utrujenost je namen, ne varčevanje." },
      { napaka: "Strel z ravno nogo v polnem teku.", popravek: "Zadnja 2 koraka krajša, stojna noga ob žogi." },
    ],
    progresija: "T5: 20 m.", regresija: "1 serija × 6.", phv: "1 serija × 6 × 15 m; brez strela iz prve.",
    koraki3d: [{ od: { x: 5, y: 12 }, do: { x: 21, y: 12 }, vrsta: "tek", oznaka: "šprint 15–20 m" }, { od: { x: 24, y: 2.5 }, do: { x: 22, y: 11 }, vrsta: "podaja", oznaka: "podaja trenerja" }, { od: { x: 22, y: 11 }, do: { x: 31.5, y: 14 }, vrsta: "podaja", oznaka: "strel iz prve" }, { od: { x: 21, y: 12 }, do: { x: 6, y: 12 }, vrsta: "tek", oznaka: "hoja nazaj (20 s)" }, { od: { x: 5, y: 18 }, do: { x: 21, y: 18 }, vrsta: "tek", oznaka: "naslednji šprint" }, { od: { x: 31.5, y: 14 }, do: { x: 22, y: 17 }, vrsta: "podaja", oznaka: "nova žoga" }, { od: { x: 22, y: 17 }, do: { x: 31.5, y: 16 }, vrsta: "podaja", oznaka: "zaključek" }],
    diagram: {
      naslov: "Ponavljajoči šprinti z zaključkom – polovica 32 × 30", sirina: 32, visina: 30,
      goli: [{ x: 32, y: 15, navpicen: true, velikost: 5 }],
      stozci: [{ x: 6, y: 6 }, { x: 6, y: 12 }, { x: 6, y: 18 }, { x: 6, y: 24 }, { x: 21, y: 6 }, { x: 21, y: 24 }],
      igralci: [{ x: 31, y: 15, ekipa: GK }, { x: 5, y: 6, ekipa: A }, { x: 5, y: 12, ekipa: A }, { x: 5, y: 18, ekipa: A }, { x: 5, y: 24, ekipa: A }, { x: 24, y: 2, ekipa: N, oznaka: "T" }],
      zoge: [{ x: 24, y: 2.5 }],
      puscice: [{ od: { x: 6, y: 12 }, do: { x: 21, y: 12 }, vrsta: "tek", oznaka: "15–20 m" }, { od: { x: 24, y: 2 }, do: { x: 22, y: 11 }, vrsta: "podaja" }, { od: { x: 22, y: 12 }, do: { x: 31, y: 14 }, vrsta: "podaja", oznaka: "strel" }],
      legenda: ["T = trener podaja na koncu šprinta", "20 s med šprinti, 3 min med serijama"],
    },
  },
  {
    st: 11, id: "k-protipritisk", naslov: "Ponavljajoči protipritisk 6 s", kategorija: "Ponavljajoči šprinti z žogo", tedni: "T4–T5",
    namen: "Ponavljajoči kratki napori po izgubi žoge – vzorec visokega pritiska.",
    prostor: "4 polja 20 × 15 m.", igralci: "4 × 7 = 28 (4 napadalci proti 3 branilcem v posesti).",
    odmerek: "2 × 6 akcij (6 s pritiska / 24 s odmora) · 3 min med serijama", cona: "> 175 utripov/min", rpe: "8",
    izvedba: [
      "3 rdeči imajo žogo in igrajo posest; trener zažvižga – 4 modri imajo 6 s, da žogo osvojijo ali izbijejo.",
      "Po 6 s ali osvojitvi: 24 s odmora (hoja na izhodišče), nova žoga rdečim.",
      "Modri pritiskajo v trikotniku: eden na žogo, dva zapirata podaji, četrti zadaj.",
      "Po 1. seriji menjava vlog (modri ↔ rdeči).",
      "Točka za modre: osvojitev v 6 s; za rdeče: 4 podaje.",
    ],
    napake: [
      { napaka: "Pritisk v ravni liniji – podaja gre mimo vseh.", popravek: "Zapri podajo s telesom, pristop v loku." },
      { napaka: "Po 6 s igralci še tečejo – odmor se skrajša.", popravek: "Pisk = stop, hoja na izhodišče." },
    ],
    progresija: "Pritisk 5 s.", regresija: "Pritisk 3 proti 3.", phv: "1 serija × 6.",
    koraki3d: [{ od: { x: 6, y: 5 }, do: { x: 14, y: 4 }, vrsta: "podaja", oznaka: "posest rdečih" }, { od: { x: 9, y: 2 }, do: { x: 12.5, y: 3.5 }, vrsta: "tek", oznaka: "pritisk na žogo (6 s)" }, { od: { x: 17, y: 9 }, do: { x: 15, y: 6 }, vrsta: "tek", oznaka: "zapiranje podaje" }, { od: { x: 14, y: 4 }, do: { x: 10, y: 12 }, vrsta: "podaja", oznaka: "podaja" }, { od: { x: 11, y: 15 }, do: { x: 10.5, y: 13.5 }, vrsta: "tek", oznaka: "pritisk" }, { od: { x: 3, y: 9 }, do: { x: 8, y: 10.5 }, vrsta: "tek", oznaka: "trikotnik zadaj" }, { od: { x: 10.5, y: 13.5 }, do: { x: 10, y: 12.4 }, vrsta: "tek", oznaka: "osvojitev v 6 s" }],
    diagram: {
      naslov: "Ponavljajoči protipritisk 4 proti 3 – polje 20 × 15", sirina: 22, visina: 17,
      cone: [{ x: 1, y: 1, s: 20, v: 15, oznaka: "20 × 15" }],
      igralci: [{ x: 6, y: 5, ekipa: B }, { x: 14, y: 4, ekipa: B }, { x: 10, y: 12, ekipa: B }, { x: 3, y: 9, ekipa: A }, { x: 9, y: 2, ekipa: A }, { x: 17, y: 9, ekipa: A }, { x: 11, y: 15, ekipa: A }],
      zoge: [{ x: 6, y: 5 }],
      puscice: [{ od: { x: 3, y: 9 }, do: { x: 5.5, y: 6 }, vrsta: "tek", oznaka: "6 s" }, { od: { x: 9, y: 2 }, do: { x: 10, y: 4.5 }, vrsta: "tek" }],
      legenda: ["Modri: 6 s za osvojitev, nato 24 s odmora"],
    },
  },
  {
    st: 12, id: "k-valovi-povratek", naslov: "Valovi 3v2 s povratkom 2v1", kategorija: "Hitrostna vzdržljivost", tedni: "T7–T8",
    namen: "Kratki maksimalni napori v obe smeri z zaključkom – hitrost pod utrujenostjo.",
    prostor: "2 polovici 32 × 30 m, gol in 2 mala vrata.", igralci: "Na vsaki polovici 14 (vrste po 3 napadalci in 2 branilca) + vratar.",
    odmerek: "2 × 6 valov (akcija ≤ 10 s, odmor ≈ 40 s) · 3 min med serijama", cona: "> 175 utripov/min v akciji, popoln padec v odmoru", rpe: "7–8",
    izvedba: [
      "3 napadalci napadajo 2 branilca na velik gol (največ 10 s).",
      "Po zaključku ali osvojitvi: 2 branilca + najbližji napadalec gredo 2v1 na mala vrata v drugo smer.",
      "Nov val vsakih 40–50 s – vsak igralec 6 akcij v seriji.",
      "Trener šteje gole in čas: akcija nad 10 s = brez točke.",
      "Med serijama 3 min aktivnega odmora.",
    ],
    napake: [
      { napaka: "Napadalci podajajo prečno, branilca se vrneta.", popravek: "Z žogo naravnost na branilca, podaja v tek." },
      { napaka: "Povratek 2v1 v hoji.", popravek: "Povratek je del vaje: šprint do sredine." },
    ],
    progresija: "Akcija ≤ 8 s.", regresija: "Odmor 60 s.", phv: "4 valovi v seriji.",
    koraki3d: [{ od: { x: 8, y: 15 }, do: { x: 16, y: 15 }, vrsta: "vodenje", oznaka: "vodenje na branilca" }, { od: { x: 16, y: 15 }, do: { x: 22, y: 6 }, vrsta: "podaja", oznaka: "podaja v tek" }, { od: { x: 8, y: 8 }, do: { x: 21.5, y: 6 }, vrsta: "tek", oznaka: "vtek" }, { od: { x: 22, y: 11 }, do: { x: 23, y: 8 }, vrsta: "tek", oznaka: "pritisk" }, { od: { x: 22, y: 6 }, do: { x: 31.5, y: 13 }, vrsta: "podaja", oznaka: "strel (≤ 10 s)" }, { od: { x: 31.5, y: 13 }, do: { x: 20, y: 20 }, vrsta: "podaja", oznaka: "vratar – povratek" }, { od: { x: 22, y: 19 }, do: { x: 20.5, y: 20.5 }, vrsta: "tek", oznaka: "branilec na žogo" }, { od: { x: 20.5, y: 20.5 }, do: { x: 3, y: 22 }, vrsta: "vodenje", oznaka: "povratek 2v1" }],
    diagram: {
      naslov: "Valovi 3v2 → povratek 2v1 na mala vrata (polovica 32 × 30)", sirina: 32, visina: 30,
      goli: [{ x: 32, y: 15, navpicen: true, velikost: 5 }, { x: 0, y: 8, navpicen: true, velikost: 2 }, { x: 0, y: 22, navpicen: true, velikost: 2 }],
      igralci: [{ x: 31, y: 15, ekipa: GK }, { x: 8, y: 8, ekipa: A }, { x: 8, y: 15, ekipa: A }, { x: 8, y: 22, ekipa: A }, { x: 22, y: 11, ekipa: B }, { x: 22, y: 19, ekipa: B }],
      zoge: [{ x: 8, y: 15 }],
      puscice: [{ od: { x: 8, y: 15 }, do: { x: 18, y: 15 }, vrsta: "vodenje", oznaka: "≤ 10 s" }, { od: { x: 8, y: 8 }, do: { x: 24, y: 6 }, vrsta: "tek" }, { od: { x: 22, y: 19 }, do: { x: 2, y: 22 }, vrsta: "tek", oznaka: "povratek 2v1" }],
      legenda: ["Nov val vsakih 40–50 s"],
    },
  },
  {
    st: 13, id: "k-tek-za-hrbet", naslov: "Tek za hrbet z dvobojem 1v1", kategorija: "Hitrostna vzdržljivost", tedni: "T7–T9",
    namen: "Ponovljeni dolgi teki v globino s sprejemom in dvobojem – vzorec protinapada.",
    prostor: "2 kanala 32 × 12 m na vsaki polovici, gol na čelni črti.", igralci: "4 kanali × 7 = 28 (napadalec, branilec, podajalec se vrstijo) + vratarji.",
    odmerek: "2 × 4 teki na igralca (≈ 8 s akcija / 50 s odmor) · 7 min med serijama", cona: "> 175 utripov/min v akciji", rpe: "7",
    izvedba: [
      "Podajalec poda v prostor za branilca, napadalec starta na podajo (ne prej – prepoved).",
      "Branilec starta 2 m za napadalcem in se bori za položaj (ramenski stik, brez drsenja).",
      "Akcija se konča s strelom ali osvojitvijo; vratar ≤ 25 strelov.",
      "Vloge se vrstijo: napadalec → branilec → podajalec.",
      "Med serijama 7 min: tehnični del (podaje v trikotniku).",
    ],
    napake: [
      { napaka: "Napadalec starta pred podajo – prepovedan položaj.", popravek: "Start ob dotiku podajalca, telo v polobratu." },
      { napaka: "Branilec teče za napadalcem, ne med njim in golom.", popravek: "Pot v loku proti golu – notranja pot." },
    ],
    progresija: "Napadalec mora prej zaobiti stožec (lok).", regresija: "Branilec 4 m za napadalcem.", phv: "3 teki v seriji, kanal 25 m.",
    koraki3d: [{ od: { x: 4, y: 4 }, do: { x: 22, y: 6 }, vrsta: "podaja", oznaka: "podaja v prostor" }, { od: { x: 10, y: 8 }, do: { x: 22, y: 6.5 }, vrsta: "tek", oznaka: "start ob podaji" }, { od: { x: 12, y: 9 }, do: { x: 22, y: 8 }, vrsta: "tek", oznaka: "branilec – notranja pot" }, { od: { x: 22, y: 6.5 }, do: { x: 27, y: 7 }, vrsta: "vodenje", oznaka: "dvoboj 1v1" }, { od: { x: 27, y: 7 }, do: { x: 31.5, y: 7.5 }, vrsta: "podaja", oznaka: "strel" }],
    diagram: {
      naslov: "Tek za hrbet z dvobojem – kanal 32 × 12", sirina: 32, visina: 14,
      cone: [{ x: 0, y: 1, s: 32, v: 12, oznaka: "kanal" }],
      goli: [{ x: 32, y: 7, navpicen: true, velikost: 5 }],
      igralci: [{ x: 31, y: 7, ekipa: GK }, { x: 4, y: 4, ekipa: N, oznaka: "P" }, { x: 10, y: 8, ekipa: A }, { x: 12, y: 9, ekipa: B }],
      zoge: [{ x: 4, y: 4 }],
      puscice: [{ od: { x: 4, y: 4 }, do: { x: 22, y: 6 }, vrsta: "podaja", oznaka: "v prostor" }, { od: { x: 10, y: 8 }, do: { x: 22, y: 6.5 }, vrsta: "tek" }, { od: { x: 12, y: 9 }, do: { x: 23, y: 8 }, vrsta: "tek" }],
      legenda: ["P = podajalec", "Start napadalca ob podaji"],
    },
  },
  {
    st: 14, id: "k-77-okna", naslov: "Igra 7v7 z »oknom pritiska« 20 s", kategorija: "Hitrostna vzdržljivost", tedni: "T7–T9",
    namen: "Prenos v tekmo: igra v strukturi, trener sproži 20-sekundna okna najvišje intenzivnosti.",
    prostor: "2 polji 32 × 30 m z goloma.", igralci: "2 × (7v7) = 28 + vratarji v golih.",
    odmerek: "3 × 5 min / 2 min (T7–T8) · 2 × 4 min / 2 min (T9)", cona: "igra 160–175, okno > 180 utripov/min", rpe: "7 (T9: 6)",
    izvedba: [
      "Normalna igra 7v7 z vratarjema.",
      "Trener zakliče »okno«: 20 s gol velja dvojno in vsi pritiskajo visoko.",
      "V vsaki seriji 2–3 okna, naključno; po oknu 40 s normalne igre.",
      "Ekipa, ki v oknu zadene, dobi 2 točki; ekipa, ki v oknu prejme, izgubi točko.",
      "Med serijama 2 min: en popravek iz okna (kdo je zaprl sredino).",
    ],
    napake: [
      { napaka: "V oknu pritiska samo napad – blok se razpotegne.", popravek: "Zadnja linija se dvigne skupaj z napadom (≤ 35 m)." },
      { napaka: "Po oknu igralci obstanejo.", popravek: "Po oknu takoj nazaj v strukturo." },
    ],
    progresija: "Okno 25 s.", regresija: "1 okno na serijo.", phv: "Okno 15 s, 2 seriji.",
    koraki3d: [{ od: { x: 6, y: 9 }, do: { x: 6, y: 21 }, vrsta: "podaja", oznaka: "gradnja" }, { od: { x: 9, y: 18 }, do: { x: 7.5, y: 19.5 }, vrsta: "tek", oznaka: "okno – pritisk" }, { od: { x: 14, y: 9 }, do: { x: 11, y: 15 }, vrsta: "tek", oznaka: "zapri sredino" }, { od: { x: 6, y: 21 }, do: { x: 13, y: 25 }, vrsta: "podaja", oznaka: "podaja na krilo" }, { od: { x: 15, y: 21 }, do: { x: 13.5, y: 23.5 }, vrsta: "tek", oznaka: "pritisk" }, { od: { x: 13, y: 25 }, do: { x: 17, y: 17 }, vrsta: "podaja", oznaka: "prestrežena podaja" }, { od: { x: 20, y: 11 }, do: { x: 17, y: 17 }, vrsta: "tek", oznaka: "osvojitev" }, { od: { x: 17, y: 17 }, do: { x: 27, y: 15 }, vrsta: "vodenje", oznaka: "okno: gol × 2" }, { od: { x: 27, y: 15 }, do: { x: 31.5, y: 15 }, vrsta: "podaja", oznaka: "strel" }],
    diagram: {
      naslov: "Igra 7v7 z oknom pritiska – polje 32 × 30", sirina: 32, visina: 30,
      goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 32, y: 15, navpicen: true, velikost: 5 }],
      igralci: [{ x: 1, y: 15, ekipa: GK }, { x: 31, y: 15, ekipa: GK }, { x: 6, y: 9, ekipa: B }, { x: 6, y: 21, ekipa: B }, { x: 11, y: 15, ekipa: B }, { x: 13, y: 5, ekipa: B }, { x: 13, y: 25, ekipa: B }, { x: 18, y: 15, ekipa: B },
        { x: 9, y: 12, ekipa: A }, { x: 9, y: 18, ekipa: A }, { x: 14, y: 9, ekipa: A }, { x: 15, y: 21, ekipa: A }, { x: 20, y: 11, ekipa: A }, { x: 21, y: 20, ekipa: A }, { x: 25, y: 15, ekipa: A }],
      zoge: [{ x: 6, y: 9 }],
      puscice: [{ od: { x: 9, y: 12 }, do: { x: 7, y: 10 }, vrsta: "tek", oznaka: "okno 20 s" }, { od: { x: 14, y: 9 }, do: { x: 12, y: 13 }, vrsta: "tek" }],
      legenda: ["Okno: 20 s gol × 2, visok pritisk vseh"],
    },
  },
  {
    st: 15, id: "k-obnova", naslov: "Obnovitveni krog z žogo", kategorija: "Obnova in aktivacija", tedni: "T6, T9, dan po tekmi",
    namen: "Aktivna obnova: pretok krvi, mobilnost in dotiki brez obremenitve.",
    prostor: "4 postaje na polovici 32 × 30 m.", igralci: "4 skupine po 7, 4 min na postaji.",
    odmerek: "4 postaje × 4 min (16 min), brez odmorov", cona: "< 140 utripov/min · RPE 2–3", rpe: "2–3",
    izvedba: [
      "Postaja 1: rondo 5v2 v hoji in lahkem kasu (2 dotika).",
      "Postaja 2: žongliranje in podaje z glavo v paru (≤ 10 dotikov z glavo).",
      "Postaja 3: lahek tek z vodenjem in mobilnost bokov (zamahi, izpadni korak).",
      "Postaja 4: podaje na 25 m po tleh in sprejem (tempo pogovora).",
      "Na koncu 2 min: počutje in bolečine na lestvici 1–5 (zapiše vodja skupine po številkah).",
    ],
    napake: [
      { napaka: "Rondo se spremeni v tekmovanje – intenzivnost raste.", popravek: "Brez točk in brez branilcev v šprintu." },
      { napaka: "Igralec z bolečino vseeno teče.", popravek: "Bolečina ≥ 3 → samo mobilnost, javi trenerju." },
    ],
    progresija: "—", regresija: "Samo postaji 3 in 4.", phv: "Enako (nizka obremenitev).",
    koraki3d: [{ od: { x: 4, y: 4 }, do: { x: 11, y: 4 }, vrsta: "podaja", oznaka: "rondo v hoji" }, { od: { x: 7, y: 7 }, do: { x: 9.5, y: 5.5 }, vrsta: "tek", oznaka: "branilec v kasu" }, { od: { x: 11, y: 4 }, do: { x: 8, y: 11 }, vrsta: "podaja", oznaka: "podaja" }, { od: { x: 8, y: 11 }, do: { x: 4, y: 4 }, vrsta: "podaja", oznaka: "podaja" }, { od: { x: 4, y: 20 }, do: { x: 12, y: 26 }, vrsta: "tek", oznaka: "lahek tek in mobilnost" }, { od: { x: 19, y: 26 }, do: { x: 25, y: 22 }, vrsta: "tek", oznaka: "tempo pogovora" }],
    diagram: {
      naslov: "Obnovitveni krog – 4 postaje na polovici 32 × 30", sirina: 32, visina: 30,
      cone: [{ x: 1, y: 1, s: 14, v: 13, oznaka: "1 rondo" }, { x: 17, y: 1, s: 14, v: 13, oznaka: "2 glava v paru" }, { x: 1, y: 16, s: 14, v: 13, oznaka: "3 vodenje + mobilnost" }, { x: 17, y: 16, s: 14, v: 13, oznaka: "4 dolge podaje" }],
      igralci: [{ x: 4, y: 4, ekipa: A }, { x: 11, y: 4, ekipa: A }, { x: 8, y: 11, ekipa: A }, { x: 7, y: 7, ekipa: B }, { x: 20, y: 6, ekipa: A }, { x: 26, y: 6, ekipa: A }, { x: 4, y: 20, ekipa: A }, { x: 19, y: 26, ekipa: A }, { x: 29, y: 19, ekipa: A }],
      zoge: [{ x: 4, y: 4 }, { x: 20, y: 6 }, { x: 4, y: 20 }, { x: 19, y: 26 }],
      puscice: [{ od: { x: 4, y: 20 }, do: { x: 12, y: 26 }, vrsta: "vodenje" }, { od: { x: 19, y: 26 }, do: { x: 29, y: 19 }, vrsta: "podaja" }],
      legenda: ["4 min na postaji, brez odmorov", "RPE 2–3"],
    },
  },
];

/** Tedenski načrt kondicije z žogo: katere vaje, odmerek in na kateri trening sodijo (dnevi = predlog). */
export const KOND_TEDNI: { t: string; faza: string; vaje: { id: string; kdaj: string; trening?: string }[]; opomba: string }[] = [
  { t: "T1", faza: "Osnovna", vaje: [{ id: "k-vodenje-1515", kdaj: "sre 13. 1. (85 %)", trening: "rezerva-2027-01-13" }, { id: "k-krog-podaj", kdaj: "čet 14. 1. po testih (2 × 6 min, nizko)" }, { id: "k-rondo-tek", kdaj: "ogrevanje B" }], opomba: "Dan pred testi (sre) samo aerobno 85 % – brez anaerobnih iger; obnova 12–24 h." },
  { t: "T2", faza: "Osnovna", vaje: [{ id: "k-vodenje-1515", kdaj: "sre 20. 1. (90 %)", trening: "2027-01-19" }, { id: "k-posest-77", kdaj: "pon 18. 1.", trening: "2027-01-18" }, { id: "k-44-zunanji", kdaj: "pet 22. 1." }], opomba: "Korak 85 → 90 % VIFT; sobota interna igra kot tekma." },
  { t: "T3", faza: "Osnovna (prehod)", vaje: [{ id: "k-ssg-33j", kdaj: "sre 27. 1. (3 × 2 / 1,5)", trening: "2027-01-26" }, { id: "k-posest-77", kdaj: "pon 25. 1." }, { id: "k-krog-podaj", kdaj: "čet 28. 1. ogrevanje" }], opomba: "Prvi SSG; 72 h pred tekmo 30./31. 1." },
  { t: "T4", faza: "Specialna", vaje: [{ id: "k-rsa-zakljucek", kdaj: "sre 3. 2. (2 × 6 × 15 m)", trening: "2027-02-02" }, { id: "k-ssg-33j", kdaj: "pon 1. 2." }, { id: "k-22-podajalci", kdaj: "pet 5. 2." }, { id: "k-protipritisk", kdaj: "sre 3. 2. (namesto 2. serije RSA za igralce B)" }], opomba: "RSA 1 × na teden, nikoli dan pred hitrostjo." },
  { t: "T5", faza: "Specialna – vrhunec 1", vaje: [{ id: "k-rsa-zakljucek", kdaj: "sre 10. 2. (2 × 6 × 20 m)", trening: "2027-02-09" }, { id: "k-44-mala-vrata", kdaj: "pon 8. 2." }, { id: "k-55-vratarja", kdaj: "sre 10. 2." }], opomba: "Največji volumen; tekma 13./14. 2. do 70 min." },
  { t: "T6", faza: "Razbremenitev", vaje: [{ id: "k-55-vratarja", kdaj: "sre 17. 2. (3 × 3 / 2)", trening: "2027-02-16" }, { id: "k-obnova", kdaj: "pon 15. 2.", trening: "2027-02-15" }], opomba: "−30 % volumna, intenzivnost ostane v kratkih serijah; brez RSA." },
  { t: "T7", faza: "Situacijska – vrhunec 2", vaje: [{ id: "k-valovi-povratek", kdaj: "sre 24. 2.", trening: "2027-02-23" }, { id: "k-77-okna", kdaj: "pon 22. 2." }, { id: "k-tek-za-hrbet", kdaj: "čet 25. 2." }], opomba: "Kratki maksimalni napori z dolgimi odmori; tekma 27./28. 2. do 80 min." },
  { t: "T8", faza: "Situacijska + testi", vaje: [{ id: "k-krog-podaj", kdaj: "sre 3. 3. – dan pred testi, nizko", trening: "2027-03-02" }, { id: "k-77-okna", kdaj: "pet 5. 3. (1 serija, generalka 6./7. 3.)" }], opomba: "Pon 30-15 IFT → tor prosto → sre RPE ≤ 5 → čet šprint/CMJ po 72 h → moč po testih." },
  { t: "T9", faza: "Brušenje forme", vaje: [{ id: "k-77-okna", kdaj: "sre 10. 3. (2 × 4 / 2)", trening: "2027-03-09" }, { id: "k-tek-za-hrbet", kdaj: "čet 11. 3. (1 serija)" }, { id: "k-obnova", kdaj: "pon 8. 3. ogrevanje" }], opomba: "Volumen −40–50 %, intenzivnost ostane; pet 12. 3. brez kondicije." },
];

/** Cone za kalkulator (odstotek VIFT in utrip po fazah). */
export const CONE_KALK: { faza: string; pct: number[]; utrip: string }[] = [
  { faza: "Osnovna (T1–T3)", pct: [85, 90], utrip: "155–170" },
  { faza: "Specialna (T4–T6)", pct: [90, 95, 100], utrip: "160–180" },
  { faza: "Situacijska (T7–T9)", pct: [100, 105], utrip: "> 175" },
];
