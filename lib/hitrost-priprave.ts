// Program hitrosti za zimske priprave U-15 (T1–T9, 11. 1. – 13. 3. 2027) in predloga treninga hitrosti (MD-2, 60 min).
// Izhodišče: trenerjevo gradivo o hitrosti v sodobnem nogometu (pospešek, sprememba smeri, krivuljni šprint,
// največja hitrost, ponavljajoči šprinti, šprint z uporom) – povzeto s svojimi besedami in prilagojeno U-15
// (biološka zrelost, brez sani in fotocelic, tekma vsakih 14 dni). Brez imen igralcev.
import type { Diagram, Trening, Vaja } from "./treningi.ts";
import { HZ_VAJE } from "./hitrost-z-zogo.ts";

// --- Načela -------------------------------------------------------------------

export const hitrostNacela: { naslov: string; besedilo: string; u15: string }[] = [
  {
    naslov: "Hitrost je situacijska, večsmerna in pozicijska",
    besedilo: "Šteje hitrost, ki jo igralec pokaže takrat, ko jo tekma zahteva: start na signal iz igre, v različnih smereh, iz položaja, značilnega za njegovo mesto.",
    u15: "Starti v vajah izhajajo iz pozicij (centralni branilec nazaj in bočno, krilo in bočni branilec dolgo po strani, vezni večsmerno, napadalec iz mirovanja in v loku).",
  },
  {
    naslov: "Prednostno območje je 0–20 m",
    besedilo: "Pospešek odloča pri golih, duelih in vračanju v obrambo. Omejujejo ga vodoravna sila odriva, smer delovanja sile, nagib telesa in reakcijski čas.",
    u15: "Vsak trening hitrosti začnemo s prvimi koraki (5 m) in pospeškom do 20 m; tehnika nagiba in odriva pred številom ponovitev.",
  },
  {
    naslov: "Sprememba smeri obremeni kot več telesnih tež",
    besedilo: "Ostrejši kot pomeni večje zaviralne sile: do ~45° prekoračni korak in ohranjena hitrost, 45–90° stranski korak, nad 90° zaustavitev z ključnim predzadnjim korakom.",
    u15: "Najprej tehnika zaviranja (nizko težišče, predzadnji korak), šele nato hitrost; ostri obrati (> 120°) z majhnim številom ponovitev.",
  },
  {
    naslov: "Večina tekmovalnih šprintov je ukrivljenih",
    besedilo: "Šprinti na tekmi le redko potekajo v ravni črti – tečemo v loku okoli nasprotnika, za hrbtom branilcev, pri vračanju.",
    u15: "Krivuljni šprint vadimo v obe smeri (levo in desno enako ponovitev).",
  },
  {
    naslov: "Največja hitrost (Vmax) ščiti, izogibanje ne",
    besedilo: "Šprint z največjo hitrostjo močneje aktivira zadnje stegenske mišice kot vaje za moč; igralec, ki hitrosti dolgo ne doseže, je bolj ogrožen za poškodbo.",
    u15: "Leteči šprint redno, postopno (osnovni protokol), vedno spočiti in po popolnem ogrevanju.",
  },
  {
    naslov: "Ponavljajoči šprinti gradijo toleranco na utrujenost, ne hitrosti",
    besedilo: "Kratki odmori (15–25 s) sprejmejo padec zmogljivosti; namen je vzdržljivost v hitrosti, ne osnovna hitrost. Test (daljši odmori) in trening (krajši odmori) sta različna.",
    u15: "Največ 1 × na teden, nikoli v tednu razbremenitve ali pred testom; brez igralcev z nedavno poškodbo zadnje lože ali primikalk in brez tistih, ki še nimajo osnove ekscentrične moči (nordijski upogib).",
  },
  {
    naslov: "Upor nadziramo z izgubo hitrosti, ne s težo",
    besedilo: "Šprint z uporom razvija hitrost, moč ali silo glede na to, za koliko upor upočasni igralca v primerjavi s prostim šprintom.",
    u15: "Le cona hitrosti (~10–15 % počasneje kot prosto, 15–20 m): partner z elastiko ali brisačo okoli bokov popušča. Težkega upora pri U-15 ne uporabljamo.",
  },
  {
    naslov: "Specifična hitrost prenaša, ne gradi",
    besedilo: "Hitrost v igralnih situacijah prenese v tekmo lastnosti, ki jih igralec že ima; zgradimo jih s čistim šprintom, močjo in tehniko.",
    u15: "Na treningu hitrosti najprej čisti šprinti (spočiti), nato prenos v igro (protinapad, vračanje).",
  },
];

// --- Bloki in odmerki (U-15) --------------------------------------------------

export type BlokHitrosti = {
  blok: string;
  izvedba: string;
  odmerek: string;
  odmor: string;
  tedni: string;
};

export const hitrostBloki: BlokHitrosti[] = [
  { blok: "Prvi koraki 5 m", izvedba: "Start naprej, bočno, nazaj (obrat) – po pozicijah", odmerek: "3–5 ponovitev × 2 seriji", odmor: "2–3 min aktivnega odmora; med serijama 7–10 min", tedni: "T1–T9" },
  { blok: "Začetni pospešek 10 m", izvedba: "Start iz sede, leže, kleče", odmerek: "3–4 × 2", odmor: "2–3 min aktivnega odmora; med serijama 7–10 min", tedni: "T1–T5" },
  { blok: "Pospešek 15 m na signal", izvedba: "Vidni (barva stožca, roka) ali zvočni signal", odmerek: "3–4 × 2", odmor: "2–3 min aktivnega odmora; med serijama 7–10 min", tedni: "T3–T9" },
  { blok: "Polni pospešek 20 m", izvedba: "Start iz stoje naprej", odmerek: "2–4 × 2", odmor: "2–3 min aktivnega odmora; med serijama 7–10 min", tedni: "T2–T8" },
  { blok: "Sprememba smeri 45–90°", izvedba: "10–20 m z enim obratom, levo in desno", odmerek: "3–4 ponovitve", odmor: "2–3 min aktivnega odmora", tedni: "T2–T8" },
  { blok: "5-10-5 (dva obrata 180°)", izvedba: "20 m skupaj; dotik črte z roko", odmerek: "2–3 ponovitve", odmor: "2–3 min aktivnega odmora", tedni: "T4–T5" },
  { blok: "Krivuljni šprint 20 m", izvedba: "Lok okoli stožcev, polovica levo, polovica desno", odmerek: "2 × 2 v vsako smer", odmor: "2–3 min aktivnega odmora", tedni: "T2–T8" },
  { blok: "Leteči šprint (Vmax) – osnovni", izvedba: "15 m postopen pospešek + 20 m največja hitrost", odmerek: "3–4 ponovitve × 1–2 seriji", odmor: "3 min; med serijama 7–10 min", tedni: "T3–T8" },
  { blok: "Leteči šprint – standardni", izvedba: "20 m + 25 m; le igralci po obdobju hitre rasti", odmerek: "3 ponovitve × 1 serija", odmor: "3–4 min", tedni: "T7–T8" },
  { blok: "Šprint z uporom partnerja", izvedba: "15 m, elastika/brisača okoli bokov, ~10–15 % počasneje", odmerek: "4 ponovitve", odmor: "2 min", tedni: "T3–T5" },
  { blok: "Ponavljajoči šprinti (RST)", izvedba: "15–20 m naravnost ali 15 + 15 m z obratom", odmerek: "6 ponovitev × 2 seriji", odmor: "20 s; med serijama 3 min (RSA – specialna vzdržljivost)", tedni: "T4, T5 (1 × na teden)" },
];

// --- Razpored po tednih -------------------------------------------------------

export type HitrostTeden = { teden: string; kdaj: string; vsebina: string; volumen: string };

export const hitrostTedni: HitrostTeden[] = [
  { teden: "T1", kdaj: "MD-2 + test 30 m", vsebina: "Šprinterska abeceda, prvi koraki 5 m (3 smeri), pospešek 10 m iz sede/leže. Test 30 m na drugem treningu.", volumen: "~80 m" },
  { teden: "T2", kdaj: "Trening 3 (hitrost)", vsebina: "+ polni pospešek 20 m, tehnika zaviranja in sprememba smeri 45°, krivuljni šprint (uvod).", volumen: "~120 m" },
  { teden: "T3", kdaj: "MD-2", vsebina: "Pospešek 15 m na signal, sprememba smeri 45–90°, šprint z uporom partnerja, prvi leteči šprinti (1 serija).", volumen: "~180 m" },
  { teden: "T4", kdaj: "Trening 3 + RST na treningu 2", vsebina: "+ 5-10-5, 3 leteči 15 + 20 m, krivuljni šprint v obe smeri. RST 2 × 6 × 15 m na treningu vzdržljivosti (3. 2.).", volumen: "~200 m + RST" },
  { teden: "T5", kdaj: "MD-2 + RST na MD-3", vsebina: "Največja izpostavljenost hitrosti: leteči 2 × 3, krivuljni v obe smeri; prenos v protinapad po predlogi (vaja 5). RST 2 × 6 × 20 m na MD-3 (10. 2.).", volumen: "~220 m + RST" },
  { teden: "T6", kdaj: "En trening (razbremenitev)", vsebina: "Intenzivnost ostane, volumen −40 %: prvi koraki + 1 serija letečih. Brez RST in brez upora.", volumen: "~100 m" },
  { teden: "T7", kdaj: "MD-4 (kontrast) + MD-2", vsebina: "Kontrast skok + šprint 10 m (22. 2.); na MD-2 2 leteča (standardni za igralce po hitri rasti) in teki za hrbet ob vrnitvi žoge (krila). Brez RST – vzdržljivost v hitrosti prek igre.", volumen: "~150 m" },
  { teden: "T8", kdaj: "Trening 3 + ponovni test", vsebina: "Ponovni test 30 m in CMJ, nato 1 serija letečih; brez RST (test).", volumen: "~120 m" },
  { teden: "T9", kdaj: "MD-2 pred prvenstvom", vsebina: "Svežina: prvi koraki 5 m, reakcijski šprinti 5–10 m, 2 leteča šprinta.", volumen: "~60–80 m" },
];

export const hitrostVarnost = [
  "Hitrost vedno na začetku treninga, po popolnem ogrevanju (preventivni del + šprinterska abeceda) in na spočite noge – nikoli dan po tekmi, moči ali vzdržljivosti.",
  "Vsaka ponovitev je maksimalna. Ko čas ali tehnika opazno padeta (počasni posnetek, opazovanje), serijo prekini – razen pri RST, kjer padec sprejmemo.",
  "Igralci v obdobju hitre rasti (merjenje višine T1 in mesečno): polovica letečih šprintov in obratov nad 90°, brez RST in brez upora; ob bolečini v kolenu ali peti brez skokov in šprintov.",
  "Pogoj za RST in leteče šprinte je nordijski upogib v programu moči (od T1) – brez ekscentrične osnove ni ponavljajočih šprintov.",
  "Igralci z nedavno poškodbo zadnje lože ali primikalk: le prvi koraki in pospešek do 15 m, dokler jih ne sprosti fizioterapevt.",
  "Ob snegu ali poledici: le prvi koraki in reakcija v dvorani (ODBOJ); letečih šprintov in RST na spolzki podlagi ne izvajamo.",
  "Številke o hitrostih in številu šprintov po pozicijah iz gradiva veljajo za člane – pri U-15 uporabljamo kontekst (kako in kje šprintajo), ne absolutnih km/h.",
];

/** Pozicijski poudarki pri startih (kontekst, ne številke). */
export const hitrostPozicije: { pozicija: string; poudarek: string }[] = [
  { pozicija: "Vratar", poudarek: "Reakcijski starti in sprememba smeri na 2–5 m." },
  { pozicija: "Centralni branilec", poudarek: "Start nazaj z obratom, dolgo vračanje v loku, reakcija na podajo za linijo." },
  { pozicija: "Bočni branilec", poudarek: "Dolgi šprinti ob strani, sprememba smeri, ponavljajoči šprinti." },
  { pozicija: "Vezni (6, 8)", poudarek: "Večsmerni pospeški 5–15 m, obrat in pospešek po osvojitvi." },
  { pozicija: "Krilo", poudarek: "Dolgi šprinti brez žoge za hrbet branilcev, največja hitrost." },
  { pozicija: "Napadalec", poudarek: "Start iz mirovanja in krivuljni tek med branilci." },
];

// --- Diagrami predloge ----------------------------------------------------------

const progaStozci = (y: number, od: number, dolzine: number[]) => dolzine.map((d) => ({ x: od + d, y }));

export const dPospesek: Diagram = {
  naslov: "Vaja 2: prvi koraki in pospešek – 6 prog po 20 m (stožci na 0, 5, 10, 15, 20 m)",
  sirina: 30,
  visina: 30,
  cone: [{ x: 3, y: 0, s: 5, v: 30, oznaka: "prvi koraki", poudarjena: true }],
  stozci: [2.5, 7.5, 12.5, 17.5, 22.5, 27.5].flatMap((y) => progaStozci(y, 3, [0, 5, 10, 15, 20])),
  igralci: [
    { x: 1.2, y: 2.5, ekipa: "A", oznaka: "N" },
    { x: 1.2, y: 7.5, ekipa: "A", oznaka: "B" },
    { x: 1.2, y: 12.5, ekipa: "A", oznaka: "Z" },
    { x: 1.2, y: 17.5, ekipa: "B", oznaka: "S" },
    { x: 1.2, y: 22.5, ekipa: "B", oznaka: "L" },
    { x: 1.2, y: 27.5, ekipa: "B", oznaka: "K" },
    { x: 27, y: 15, ekipa: "N", oznaka: "T" },
  ],
  puscice: [
    { od: { x: 3.4, y: 2.5 }, do: { x: 7.6, y: 2.5 }, vrsta: "tek", oznaka: "5" },
    { od: { x: 3.4, y: 7.5 }, do: { x: 7.6, y: 7.5 }, vrsta: "tek" },
    { od: { x: 3.4, y: 12.5 }, do: { x: 7.6, y: 12.5 }, vrsta: "tek" },
    { od: { x: 3.4, y: 17.5 }, do: { x: 12.6, y: 17.5 }, vrsta: "tek" },
    { od: { x: 3.4, y: 22.5 }, do: { x: 12.6, y: 22.5 }, vrsta: "tek" },
    { od: { x: 3.4, y: 27.5 }, do: { x: 22.6, y: 27.5 }, vrsta: "tek" },
  ],
  legenda: [
    "Starti: N – naprej, B – bočno, Z – nazaj z obratom (5 m); S – iz sede, L – leže (10 m); K – iz stoje polni pospešek (20 m)",
    "Trener (T) da signal (roka ali barva stožca); po šprintu hoja nazaj ob progi = odmor. Skupine po 6, proge se menjajo po seriji",
  ],
};

export const dSmer: Diagram = {
  naslov: "Vaja 3: krivuljni šprint (levo) in sprememba smeri 45–90° (desno) – 2 postaji na 40 × 30 m",
  sirina: 40,
  visina: 30,
  cone: [
    { x: 0, y: 0, s: 19, v: 30 },
    { x: 21, y: 0, s: 19, v: 30, oznaka: "45–90° / 5-10-5" },
  ],
  stozci: [
    { x: 2, y: 26 }, { x: 5, y: 19 }, { x: 9, y: 14 }, { x: 14, y: 12 }, { x: 17.5, y: 12 },
    { x: 2, y: 4 }, { x: 5, y: 9 },
    { x: 24, y: 24 }, { x: 31, y: 24 }, { x: 37, y: 17 },
    { x: 26, y: 5 }, { x: 31, y: 5 }, { x: 36, y: 5 },
  ],
  igralci: [
    { x: 1, y: 28, ekipa: "A" },
    { x: 1, y: 3.5, ekipa: "B" },
    { x: 23, y: 26, ekipa: "A" },
    { x: 31, y: 8, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 2.2, y: 25 }, do: { x: 4.8, y: 19.6 }, vrsta: "tek" },
    { od: { x: 5.4, y: 18.6 }, do: { x: 8.6, y: 14.6 }, vrsta: "tek", oznaka: "D" },
    { od: { x: 9.6, y: 13.6 }, do: { x: 17, y: 12.2 }, vrsta: "tek" },
    { od: { x: 2, y: 4.8 }, do: { x: 4.8, y: 8.4 }, vrsta: "tek", oznaka: "L" },
    { od: { x: 24.6, y: 24 }, do: { x: 30.4, y: 24 }, vrsta: "tek" },
    { od: { x: 31.4, y: 23.6 }, do: { x: 36.6, y: 17.6 }, vrsta: "tek", oznaka: "45°" },
    { od: { x: 31, y: 7.4 }, do: { x: 26.4, y: 5.6 }, vrsta: "tek", oznaka: "5" },
    { od: { x: 26.8, y: 4.6 }, do: { x: 35.6, y: 4.6 }, vrsta: "tek", oznaka: "10" },
  ],
  legenda: [
    "Levo: lok ob stožcih – ena skupina zavija desno (D), druga levo (L); po seriji zamenjata stran. Telo nagnjeno v lok, notranja roka bliže telesu",
    "Desno: 10 m naravnost + obrat 45° (T2) → 90° (T3–T8); od T4 še 5-10-5 (dotik črte z roko). Predzadnji korak zavira",
  ],
};

export const dLeteci: Diagram = {
  naslov: "Vaja 4: leteči šprint – 15 m postopnega pospeška + 20 m največje hitrosti (4 proge)",
  sirina: 45,
  visina: 24,
  cone: [
    { x: 3, y: 0, s: 15, v: 24, oznaka: "pospešek 15 m" },
    { x: 18, y: 0, s: 20, v: 24, oznaka: "največja hitrost 20 m", poudarjena: true },
  ],
  stozci: [6, 10.5, 15, 19.5].flatMap((y) => progaStozci(y, 3, [0, 15, 35])),
  igralci: [
    { x: 1.2, y: 6, ekipa: "A" },
    { x: 1.2, y: 10.5, ekipa: "A" },
    { x: 1.2, y: 15, ekipa: "B" },
    { x: 1.2, y: 19.5, ekipa: "B" },
    { x: 41.5, y: 12.75, ekipa: "N", oznaka: "T" },
  ],
  puscice: [
    { od: { x: 3.4, y: 6 }, do: { x: 17.6, y: 6 }, vrsta: "tek" },
    { od: { x: 18.4, y: 6 }, do: { x: 37.6, y: 6 }, vrsta: "tek" },
    { od: { x: 3.4, y: 15 }, do: { x: 17.6, y: 15 }, vrsta: "tek" },
    { od: { x: 18.4, y: 15 }, do: { x: 37.6, y: 15 }, vrsta: "tek" },
  ],
  legenda: [
    "Prvih 15 m postopno pospešuj, v označenem polju 20 m največja hitrost, nato 10 m izteka. Trener na cilju snema počasni posnetek (vsaka 2. ponovitev)",
    "Odmor 3 min (hoja nazaj + vmes podaje v paru). Standardni protokol 20 + 25 m le za igralce po obdobju hitre rasti (T7–T8)",
  ],
};

export const dProtinapad: Diagram = {
  naslov: "Vaja 5: prenos v igro – protinapad 4v3 z vračanjem branilcev in zaključek (40 × 30 m, 2 polji)",
  sirina: 40,
  visina: 30,
  cone: [{ x: 0, y: 0, s: 12, v: 30, oznaka: "start", poudarjena: true }],
  goli: [{ x: 40, y: 15, navpicen: true, velikost: 5 }],
  stozci: [{ x: 0, y: 0 }, { x: 40, y: 0 }, { x: 0, y: 30 }, { x: 40, y: 30 }, { x: 12, y: 0 }, { x: 12, y: 30 }],
  zoge: [{ x: 10.8, y: 15.6 }],
  igralci: [
    { x: 39, y: 15, ekipa: "GK" },
    { x: 10, y: 15, ekipa: "A", oznaka: "8" },
    { x: 7, y: 5, ekipa: "A", oznaka: "11" },
    { x: 7, y: 25, ekipa: "A", oznaka: "7" },
    { x: 6, y: 20, ekipa: "A", oznaka: "9" },
    { x: 14, y: 11, ekipa: "B", oznaka: "4" },
    { x: 14, y: 19, ekipa: "B", oznaka: "5" },
    { x: 26, y: 15, ekipa: "B", oznaka: "6" },
    { x: 2, y: 27, ekipa: "N", oznaka: "T" },
  ],
  puscice: [
    { od: { x: 10.8, y: 14.8 }, do: { x: 8, y: 6 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 7.8, y: 25 }, do: { x: 30, y: 26 }, vrsta: "tek", oznaka: "7" },
    { od: { x: 6.8, y: 19.4 }, do: { x: 30, y: 13 }, vrsta: "tek", oznaka: "9" },
    { od: { x: 14.6, y: 10.4 }, do: { x: 32, y: 10 }, vrsta: "tek", oznaka: "4" },
    { od: { x: 14.6, y: 19.6 }, do: { x: 32, y: 20.5 }, vrsta: "tek", oznaka: "5" },
  ],
  legenda: [
    "Trener poda žogo modremu 8 (osvojitev). Modri 4 napadajo gol v 8 s; rdeča centralna branilca začneta 2 m pred njimi in se vračata v loku proti golu, 6 čaka",
    "Prvi pogled naprej (PN1), krili in 9 v šprintu za hrbet (PN4); rdeči: vračanje v loku med žogo in gol, nato zaščita sredine. Menjava vlog po vsaki akciji",
  ],
};

// --- Vaje predloge (60 min) ------------------------------------------------------

const vaje: Vaja[] = [
  {
    st: 1,
    naslov: "Ogrevanje po sistemu – zaporedje C + priprava na pospešek in največjo hitrost",
    del: "uvodni",
    zacetniPolozaji: "6 skupin po 6 igralcev na progah 20 m; vratarji s trenerjem vratarjev.",
    vloge: "Vsi enako; vodja skupine pokaže vajo, ostali sledijo.",
    napake: [
      { napaka: "Skipping brez dviga kolena in z ravnimi rokami.", popravek: "»Koleno do pasu, roke od žepa do brade.«" },
      { napaka: "Dotik tal s peto pri poskokih.", popravek: "»Na sprednjem delu stopala, tiho in hitro.«" },
    ],
    zacetek: "0′",
    konec: "12′",
    cilj: "Popolna priprava mišic in tetiv na največjo hitrost; tehnika rok, nagiba in odriva.",
    kognitivniCilj: "Igralec čuti razliko med nagibom pri pospešku in pokončno držo pri največji hitrosti.",
    prostor: "6 prog po 20 m.",
    igralci: "28 igralcev v 4 skupinah po 7; 3 vratarji ločeno.",
    oprema: ["30 stožcev"],
    intervali: "Segrevanje 3′ · mobilnost 2′ · aktivacija 4′ · priprava 3′ (Priprave → Ogrevanje, stolpec C).",
    rotacije: "—",
    potek: [
      "Segrevanje C (15–20 m): poskoki z zamahom rok, prekoračni korak L in D, odrivi v cik-caku, bočni korak s spustom.",
      "Mobilnost C (3–5 na stran): izpad z dosegom, obratni nordijski upogib, enonožni mrtvi dvig, zamahi nog v paru, ovali s koleni.",
      "Aktivacija C: hitri poskoki naprej–nazaj (20–30 dotikov), zaporedni skoki z dotikom prstov (3–5), enonožni doskok z rahlim potiskom partnerja (3–5 na stran), škarje v skoku, račja hoja.",
      "Priprava: drža (hoja z »zaklepom« kolka), ritmično dribljanje s stopali; stopnjevanja 70 % 30 m → 80 % 20 m → 90 % 10 m → 95 %.",
    ],
    pravila: ["Brez statičnega raztezanja.", "Vsa 4 stopnjevanja so pogoj za šprinte – nihče ne preskoči priprave."],
    poudarki: ["Roke vodijo noge.", "Nagib iz gležnja, ne iz pasu.", "Kratek stik s tlemi."],
    principi: [],
    progresija: ["Blok II (T5–T9): višji poskoki in enonožne variante; igralci izvedejo ogrevanje sami."],
    regresija: ["Ob mrazu segrevanje +2 min; igralci v hitri rasti polovica dotikov pri poskokih."],
    abc: { A: "Polno, zadnje stopnjevanje 95 %.", B: "Polno, do 90 %.", C: "Enonožno brez potiska, do 85 %; več časa za tehniko." },
    merila: ["Vsi igralci opravijo stopnjevanja do 90–95 % brez bolečine."],
    povezavaSTekmo: "Ogrevanje pred tekmo ima enako zaporedje – igralec pozna svojo pripravo na šprint.",
  },
  {
    st: 2,
    naslov: "Prvi koraki in pospešek 5–20 m iz pozicijskih startov",
    del: "glavni",
    zacetniPolozaji: "6 prog po 20 m, stožci na 0, 5, 10, 15 in 20 m; skupine po 6 igralcev po pozicijah.",
    vloge: "Centralni branilci: start nazaj z obratom in bočno; krila, bočni: naprej in bočno; vezni: večsmerno; napadalci: iz mirovanja.",
    napake: [
      { napaka: "Prvi korak predolg, telo pokončno.", popravek: "»Kratki močni koraki, nagni se kot letalo ob vzletu.«" },
      { napaka: "Pri obratu igralec najprej stoji, nato teče.", popravek: "»Obrat in odriv v enem – boki se obrnejo prvi.«" },
    ],
    zacetek: "12′",
    konec: "22′",
    cilj: "Pospešek 0–20 m – prednostno območje za dvoboje, gole in vračanje.",
    kognitivniCilj: "Reakcija na vidni ali zvočni signal brez predčasnega starta.",
    prostor: "6 prog po 20 m (ista kot pri ogrevanju).",
    igralci: "6 skupin po 6; vsak teče svojo ponovitev, ostali čakajo ob progi.",
    oprema: ["30 stožcev", "barvni stožci za signal"],
    intervali: "Ponavljalna metoda (≥ 95 %, šprint do ~6 s): prvi koraki 5 m 2 × 3 · pospešek 10 m 2 × 3 · polni 20 m 2 × 2; med ponovitvami 2–3 min aktivnega odmora (podaje v paru), med serijami 7–10 min.",
    rotacije: "Po vsaki seriji skupina zamenja progo in start.",
    potek: [
      "Prvi koraki 5 m: start naprej, bočno in nazaj z obratom na signal trenerja.",
      "Pospešek 10 m iz sede, leže ali kleče.",
      "Polni pospešek 20 m iz stoje (od T2); od T3 start na vidni signal (barva stožca določi progo).",
    ],
    pravila: ["Prezgodnji start = ponovitev.", "Po šprintu hoja nazaj ob progi."],
    poudarki: ["Prvi trije koraki.", "Odriv nazaj in navzdol.", "Pogled naprej."],
    principi: [],
    progresija: ["Signal z barvo (izbira proge) – reakcija z odločitvijo.", "Tekma v paru na 10 m."],
    regresija: ["Brez signala, start na lastno pobudo.", "Samo 5 in 10 m."],
    abc: { A: "Vsi bloki, tekma v paru.", B: "Vsi bloki brez tekme.", C: "Prvi koraki in 10 m; 20 m eno serijo." },
    merila: ["Ponovitev brez predčasnega starta v vsaj 4 od 5 poskusov.", "Čas 20 m (posnetek) se med serijama ne poslabša za več kot 3 %."],
    povezavaSTekmo: "Pospešek odloči, kdo prvi pride do žoge, v dvoboj ali na pozicijo pri vračanju.",
    diagram: dPospesek,
  },
  {
    st: 3,
    naslov: "Krivuljni šprint in sprememba smeri 45–90° (5-10-5 od T4)",
    del: "glavni",
    zacetniPolozaji: "Dve postaji na 40 × 30 m: krivuljni lok 20 m (levo in desno) in proga z obratom 45–90° oziroma 5-10-5.",
    vloge: "Polovica skupin na vsaki postaji; menjava po 4 min.",
    napake: [
      { napaka: "Pri loku igralec zmanjša hitrost in teče v ravnih odsekih.", popravek: "»Nagni celo telo v lok, zunanja roka širše.«" },
      { napaka: "Zaviranje v zadnjem koraku z iztegnjeno nogo.", popravek: "»Zaviraj že s predzadnjim korakom – nizko, kolena pokrčena.«" },
    ],
    zacetek: "22′",
    konec: "30′",
    cilj: "Ukrivljeni šprinti v obe smeri in varna tehnika zaviranja pri spremembi smeri.",
    kognitivniCilj: "Igralec izbere tehniko glede na kot: prekoračni korak (manjši kot) ali zaustavitev (večji kot).",
    prostor: "40 × 30 m, dve postaji.",
    igralci: "3 skupine na postaji po 6 igralcev.",
    oprema: ["14 stožcev"],
    intervali: "Krivuljni: 2 × levo + 2 × desno · sprememba smeri: 3–4 ponovitve; med ponovitvami 2–3 min aktivnega odmora.",
    rotacije: "Menjava postaj po 4 min.",
    potek: [
      "Krivuljni šprint ob stožcih v loku – pol ponovitev v levo, pol v desno.",
      "10 m naravnost + obrat 45° (T2) oziroma 90° (T3–T8) in 5–10 m pospeška.",
      "Od T4: 5-10-5 z dotikom črte z roko (2–3 ponovitve).",
    ],
    pravila: ["Enako število ponovitev v obe smeri.", "Obrat nad 90° le na 5-10-5 in z majhnim številom ponovitev."],
    poudarki: ["Nagib v lok.", "Predzadnji korak zavira.", "Izstop iz obrata nizko."],
    principi: [],
    progresija: ["Smer obrata pokaže trener v zadnjem trenutku (reakcija)."],
    regresija: ["Samo 45° in krivuljni lok na 15 m."],
    abc: { A: "Obrat na signal, 5-10-5.", B: "90° brez signala.", C: "45° in krivuljni lok." },
    merila: ["Brez izgube ravnotežja pri obratu (vsaj 3 od 4 ponovitev)."],
    povezavaSTekmo: "Šprint v loku za hrbet branilca, vračanje v obrambo okoli soigralca, sprememba smeri v dvoboju.",
    diagram: dSmer,
  },
  {
    st: 4,
    naslov: "Leteči šprint – največja hitrost (od T3)",
    del: "glavni",
    zacetniPolozaji: "4 proge: 15 m postopnega pospeška + 20 m največje hitrosti + 10 m izteka.",
    vloge: "Trener na cilju snema počasni posnetek; dva igralca v paru ob progi opazujeta držo soigralca.",
    napake: [
      { napaka: "Igralec teče v nagibu tudi v coni največje hitrosti.", popravek: "»Pokončno, visoka boki, koleno naprej.«" },
      { napaka: "Napet obraz in ramena.", popravek: "»Sprostijo se obraz in roke – hitrost pride z lahkoto.«" },
    ],
    zacetek: "30′",
    konec: "38′",
    cilj: "Redna, postopna izpostavljenost največji hitrosti – razvoj hitrosti in zaščita zadnjih stegenskih mišic.",
    kognitivniCilj: "Igralec loči fazo pospeška od faze največje hitrosti.",
    prostor: "4 proge po 45 m.",
    igralci: "4 skupine po 7; vsak teče z 2–3 min odmora.",
    oprema: ["12 stožcev", "telefon za počasni posnetek"],
    intervali: "Osnovni protokol: 2–3 ponovitve × 1 serija (T3, T6–T8) oziroma 2 seriji × 3 (T4, T5); odmor 3 min.",
    rotacije: "Med odmorom podaje v paru ob progi (nizka intenzivnost).",
    potek: [
      "15 m postopen pospešek, 20 m največja hitrost, 10 m izteka.",
      "Igralci po obdobju hitre rasti v T7–T8: 20 + 25 m, 3 ponovitve.",
    ],
    pravila: ["Odmor je obvezen – nihče ne teče prej.", "Ob bolečini v zadnji loži takoj prekini."],
    poudarki: ["Pokončna drža.", "Sproščenost.", "Aktivno grabljenje tal pod telesom."],
    principi: [],
    progresija: ["T7–T8: standardni protokol za zrelejše igralce."],
    regresija: ["Igralci v hitri rasti: 2 ponovitvi.", "Snežna ali spolzka podlaga: vajo izpusti."],
    abc: { A: "2 × 3 osnovni (T7–T8 standardni protokol).", B: "2 × 3 osnovni.", C: "2 × 2 osnovni; igralci v hitri rasti 1 × 3." },
    merila: ["Zadnja ponovitev ni več kot 3 % počasnejša od najboljše (posnetek)."],
    povezavaSTekmo: "Dolgi teki kril za hrbet branilcev, vračanje bočnih branilcev in protinapadi.",
    diagram: dLeteci,
  },
  {
    st: 5,
    naslov: "Prenos v igro: protinapad 4v3 z vračanjem branilcev in zaključek",
    del: "glavni",
    zacetniPolozaji: "2 polji 40 × 30 m z velikim golom; modri 4 (8, 7, 11, 9) v startni coni, rdeči 4 in 5 dva metra pred njimi, 6 pri golu, vratar v golu.",
    vloge: "Modri – protinapad v 8 s; rdeča centralna branilca – vračanje v loku med žogo in gol; rdeči 6 – zadržuje do vrnitve branilcev.",
    napake: [
      { napaka: "Modri po osvojitvi najprej podajo nazaj.", popravek: "»Prvi pogled naprej – kdo že teče za hrbet?«" },
      { napaka: "Branilca se vračata naravnost k žogi.", popravek: "»V loku proti golu – najprej zaščiti sredino, potem napadi žogo.«" },
    ],
    zacetek: "38′",
    konec: "55′",
    cilj: "Prenos hitrosti v igro: šprint brez žoge v protinapadu in hitro vračanje v obrambo.",
    kognitivniCilj: "Igralec po osvojitvi prepozna prostor za hrbtom branilcev; branilec izbere pot vračanja.",
    prostor: "2 polji 40 × 30 m (startna cona 12 m).",
    igralci: "Na polje 18 igralcev v skupinah po 4 + 3; vratarja v golih; čakajoči pobirajo žoge in se zamenjajo.",
    oprema: ["2 velika gola", "20 žog", "12 stožcev", "majice"],
    intervali: "2 × 6 min, akcija ~8 s, vsak igralec na vrsti vsake 2–3 min (4 skupine v rotaciji); med serijama 7 min.",
    rotacije: "Po vsaki akciji nova četverica; po seriji modri in rdeči zamenjajo vloge.",
    potek: [
      "Trener poda žogo modremu 8 = osvojitev; modri napadajo v 8 s.",
      "Rdeča branilca startata hkrati in se vračata; rdeči 6 zadržuje.",
      "Od T5: 4v4 (6 startni ob strani v 1. sekundi).",
    ],
    pravila: ["Gol v 8 s = 2 točki, kasneje 1.", "Osvojitev rdečih in podaja na trenerja = 1 točka rdečim."],
    poudarki: ["Prvi pogled naprej.", "Šprint za hrbet branilca.", "Vračanje v loku."],
    principi: ["PN1", "PN4", "PO3"],
    progresija: ["4v4 s startom šestega iz stranske lege.", "Trener poda v različne pozicije."],
    regresija: ["4v2, brez rdečega 6."],
    abc: { A: "4v4, 6 s za gol.", B: "4v3, 8 s.", C: "4v2, 10 s." },
    merila: ["Zaključek v 8 s v vsaj polovici akcij (A, B).", "Branilca se vrneta pred žogo v vsaj polovici akcij."],
    povezavaSTekmo: "Kazalnik protinapadov (Poudarek 1): štejemo zaključke v 8 s po osvojitvi in vračanja zadnje linije.",
    diagram: dProtinapad,
  },
  {
    st: 6,
    naslov: "Ohlajanje in zapis",
    del: "zakljucni",
    zacetniPolozaji: "Krog na polovici igrišča.",
    vloge: "Vsi.",
    napake: [{ napaka: "Igralci takoj odidejo brez zapisa.", popravek: "»RPE in minute najprej, potem domov.«" }],
    zacetek: "55′",
    konec: "60′",
    cilj: "Umiritev, zapis obremenitve in povratna informacija o hitrosti.",
    kognitivniCilj: "Igralec oceni svoj napor (RPE) in pove, kje je bil najhitrejši.",
    prostor: "Polovica igrišča.",
    igralci: "Vsi.",
    oprema: ["telefon (zapis RPE)"],
    intervali: "3 min lahek tek in hoja + 2 min zapis.",
    rotacije: "—",
    potek: ["Lahek tek in hoja.", "RPE 1–10, kratka povratna informacija z enim posnetkom (pozitiven primer)."],
    pravila: ["Brez statičnega raztezanja zadnje lože po letečih šprintih – le hoja in mobilnost."],
    poudarki: ["Sprostitev.", "Zapis."],
    principi: [],
    progresija: ["—"],
    regresija: ["—"],
    abc: { A: "Enako.", B: "Enako.", C: "Enako." },
    merila: ["Vsi igralci vpišejo RPE."],
    povezavaSTekmo: "Spremljanje obremenitve (sRPE) varuje pred preobremenitvijo pred tekmo.",
  },
];

export const treningHitrost: Trening = {
  id: "predloga-hitrost",
  sklop: "Predloge treningov · termin po urniku",
  datum: "Predloga – Hitrost v pripravah (MD-2)",
  ura: "Priprave: MD-2 v tednu s tekmo / trening 3 v tednu brez tekme",
  trajanje: 60,
  lokacija: "VU1/2, umetna trava (ob snegu ODBOJ – samo vaji 1 in 2)",
  vreme: "—",
  igralci: "31 igralcev: 28 v polju + 3 vratarji",
  prioriteta: 4,
  tema: "Hitrost v nogometu: pospešek 0–20 m, krivuljni šprint, sprememba smeri, največja hitrost in prenos v protinapad",
  problem: "Hitrost na tekmi je situacijska in večsmerna; brez redne izpostavljenosti največji hitrosti igralci ne napredujejo in so bolj ogroženi za poškodbo zadnje lože.",
  ciljTreninga: "Razvoj pospeška in največje hitrosti na spočite noge ter prenos v protinapad in vračanje zadnje linije.",
  ucniIzidi: {
    kaj: "Tehnika pospeška, krivuljnega šprinta, zaviranja in največje hitrosti.",
    odlocitev: "Po osvojitvi takoj pogledati naprej in šprintati za hrbet; pri vračanju izbrati pot v loku proti golu.",
    prenos: "Na tekmi štejemo zaključke v 8 s po osvojitvi in vračanja zadnje linije pred žogo.",
  },
  predpostavke: [
    "Termin: MD-2 v tednu s tekmo ali trening 3 v tednu brez tekme (60 min, VU1/2) – vedno spočiti, ne dan po moči, vzdržljivosti ali tekmi.",
    "Odmerki po tednih priprav so na strani Priprave → Hitrost (T1–T9); predloga prikazuje poln trening sredine priprav (T4–T5).",
    "Brez sani in fotocelic: upor partnerja z elastiko ali brisačo, čas s počasnim posnetkom telefona.",
  ],
  posebnosti: [
    "T1–T2: vaja 4 odpade (namesto nje več tehnike v vaji 2); T6: le vaji 2 in 4 z −40 % volumna; T9: vaje 1, 2 (prvi koraki) in 2 leteča šprinta.",
    "Ponavljajoči šprinti (RST) niso del tega treninga – so 1 × na teden na treningu vzdržljivosti (T4: 3. 2., T5: 10. 2.).",
    "Igralci v obdobju hitre rasti: polovica letečih šprintov in obratov nad 90°.",
  ],
  vaje,
  vratarji: [
    "Uvodni del in vaja 2: s trenerjem vratarjev – reakcijski starti in sprememba smeri na 2–5 m.",
    "Vaja 5: vratarja v golih (odločitev o izhodu proti protinapadu).",
  ],
  kontrolaKakovosti: [
    { kriterij: "Povezanost s ciljem", cilj: "Od čistega šprinta (vaje 2–4) do prenosa v igro (vaja 5)." },
    { kriterij: "Obremenitev", cilj: "60 min, MD-2; nizek volumen, največja intenzivnost; sRPE 5–6." },
    { kriterij: "Kakovost ponovitev", cilj: "2–3 min aktivnega odmora med ponovitvami, 7–10 min med serijami; padec več kot 3 % = konec serije." },
    { kriterij: "Varnost", cilj: "Igralci v hitri rasti in po poškodbi z zmanjšanim odmerkom." },
    { kriterij: "Prenos v tekmo", cilj: "Zaključki v 8 s po osvojitvi in vračanja zadnje linije." },
  ],
  ocenjevanje: [
    "Čas 20 m ali letečih 20 m s počasnim posnetkom (vsaka 2. ponovitev).",
    "Delež protinapadov z zaključkom v 8 s (vaja 5).",
  ],
};

// --- Uskladitev datiranih treningov priprav s programom hitrosti ---------------------
// Minute vaj ostanejo enake; spremenijo se vsebina, odmerki in A/B/C. Šprinti tečejo v valovih po skupinah,
// zato odmor nastane med teki drugih skupin.

export const uskladitevHitrosti: Record<string, Record<number, Partial<Vaja>>> = {
  "2027-01-21": {
    2: {
      naslov: "Pospešek, reakcija in hitrost z žogo (vodenje na signal, prvi dotik v prostor)",
      intervali: "3 × 5–10 m brez žoge, 2 × 4 vodenje na signal (15 m), 2 × 4 prvi dotik v prostor z lovcem, 1 × krivuljni 20 m na stran; odmor 45–60 s (valovi po skupinah).",
      potek: [
        "Prvi koraki: 3 × 5–10 m iz različnih položajev (naprej, bočno, nazaj z obratom).",
        "Hitrost z žogo, vaja 1 – vodenje na signal: 2 serije × 4 po 15 m; trener za igralcema pokaže barvo vratc (Metodika → Hitrost z žogo).",
        "Hitrost z žogo, vaja 2 – prvi dotik v prostor: 2 serije × 4; podaja od spredaj, lovec 3 m zadaj (T2), prvi dotik naprej v prostor in pospešek skozi vratca.",
        "1 × krivuljni šprint 20 m na stran (levo, desno) – tehnika nagiba.",
      ],
      cilj: "Tehnika pospeška in reakcija na vizualni signal – brez žoge in z njo (prvi dotik naprej v prostor, vodenje v polni hitrosti).",
      prostor: "6 prog po 20–25 m; na koncu vsake 3 vratca (2 m) v treh barvah.",
      oprema: ["24 stožcev", "Vratca v 3 barvah (ali obarvani stožci)", "18 žog"],
      diagram: HZ_VAJE[1].vaja.diagram,
      progresija: ["T3: sprememba smeri 90°, upor partnerja in prvi leteči šprinti (program Hitrost)."],
    },
  },
  "2027-01-28": {
    2: {
      naslov: "Pospešek, sprememba smeri 90°, upor partnerja in prvi leteči šprinti",
      intervali: "3 × 10 m na signal, 1 × obrat 90° na stran, 2 × 15 m z uporom, 2 × leteči 15 + 20 m; popoln odmor (valovi po skupinah).",
      potek: [
        "3 × 10–15 m na vidni signal (barva stožca določi progo).",
        "1 × na stran: 10 m + obrat 90° + 5 m (zaviranje s predzadnjim korakom).",
        "2 × 15 m z uporom partnerja (elastika ali brisača okoli bokov, ~10–15 % počasneje kot prosto).",
        "2 × leteči šprint: 15 m postopen pospešek + 20 m največja hitrost, odmor 3 min.",
      ],
      progresija: ["T4: 5-10-5, krivuljni šprint v obe smeri, leteči 2 seriji."],
      abc: { A: "Polno, obrat na signal.", B: "Polno.", C: "Obrat 45°, 1 leteči šprint." },
    },
  },
  "2027-02-02": {
    2: {
      intervali: "2 × 6 × 15 m, 20 s odmor, 3 min med serijama (RST – edini v tednu); vključno z 2 min prehoda.",
      potek: [
        "2 × 6 × 15 m, odmor 20 s med šprinti, 3 min med serijama – padec hitrosti je sprejemljiv (vzdržljivost v hitrosti).",
        "Šprint v loku proti stožcu (zapiranje sence), zaviranje v kratkih korakih in vrnitev s hojo.",
        "Med serijama: aktiven odmor (podaje v paru).",
        "Brez RST: igralci v obdobju hitre rasti in po poškodbi zadnje lože ali primikalk – ti podajajo.",
      ],
      progresija: ["T5: 2 × 6 × 20 m."],
      abc: { A: "2 × 6.", B: "2 × 6.", C: "2 × 5." },
    },
  },
  "2027-02-04": {
    2: {
      naslov: "Pospešek, 5-10-5, krivuljni in leteči šprinti",
      intervali: "3 × 10 m, 2 × 5-10-5, 2 × krivuljni 20 m (L, D), 3 × leteči 15 + 20 m; popoln odmor (valovi po skupinah).",
      potek: [
        "3 × 10 m iz različnih položajev (sed, leže, obrnjen).",
        "2 × 5-10-5 (dotik črte z roko) – odmor 6–8 × trajanje.",
        "2 × krivuljni šprint 20 m – 1 v levo, 1 v desno.",
        "3 × leteči šprint 15 + 20 m, odmor 3 min (vmes podaje v paru).",
      ],
      progresija: ["T5: leteči 2 seriji in prenos v protinapad."],
      abc: { A: "Vse, obrat na signal.", B: "Vse.", C: "5-10-5 na 80 %, 2 leteča." },
    },
  },
  "2027-02-09": {
    2: {
      naslov: "Ponavljajoči šprinti v obliki presinga (2 × 6 × 20 m)",
      intervali: "2 × 6 × 20 m, 20 s, 3 min med serijama (RST – edini v tednu); vključno z 2 min prehoda.",
      potek: [
        "2 × 6 × 20 m, odmor 20 s med šprinti, 3 min med serijama.",
        "Šprint v loku proti stožcu (zapiranje sence), zaviranje v kratkih korakih, vrnitev s hojo.",
        "Med serijama: aktiven odmor (podaje v paru).",
        "Brez RST: igralci v obdobju hitre rasti in po poškodbi zadnje lože ali primikalk.",
      ],
      progresija: ["T6–T9: brez RST (razbremenitev, tekmovalni del)."],
      abc: { A: "2 × 6.", B: "2 × 6.", C: "2 × 5." },
    },
  },
  "2027-02-11": {
    2: {
      naslov: "Leteči šprinti 15 + 20 m (največja hitrost) in krivuljni šprint",
      intervali: "2 seriji × 3 leteči šprinti, odmor 3 min; med serijama 2 × krivuljni 20 m (L, D); vključno z 2 min prehoda.",
      potek: [
        "Leteči šprint: 15 m postopen pospešek + 20 m največja hitrost + 10 m izteka; 2 seriji × 3.",
        "Odmor 3 min (hoja nazaj + podaje v paru); trener snema vsako 2. ponovitev.",
        "Med serijama 2 × krivuljni šprint 20 m (1 levo, 1 desno).",
      ],
      progresija: ["T7–T8: standardni protokol 20 + 25 m za igralce po obdobju hitre rasti; šprinti v igralnih situacijah."],
      abc: { A: "2 × 3.", B: "2 × 3.", C: "2 × 2; igralci v hitri rasti 1 × 3." },
    },
  },
  "2027-02-25": {
    2: {
      intervali: "2 leteča šprinta 15 + 20 m (standardni 20 + 25 m za igralce po hitri rasti), popoln odmor; nato 5 min sprejmi – vrni – za hrbet z eno žogo; vključno z 2 min prehoda.",
    },
  },
};
