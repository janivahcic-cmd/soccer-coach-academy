// Igre za situacijsko pripravo (22. 2. – 13. 3.): lastna zasnova po naslovih tem
// (cirkulacija 7 : 7 + 4 + 2 vratarja, 6 : 4 na 4 mala vrata, 8 : 10 v srednjem bloku, 9 : 9 v štirih prostorih).
// Prilagojeno na 28 + 3 in igrišče 65 × 30 m. Minute in del treninga ostanejo.
import type { Diagram, Trening, Vaja } from "./treningi.ts";

type Nova = Omit<Vaja, "st" | "zacetek" | "konec">;
const ig = (x: number, y: number, ekipa: "A" | "B" | "N" | "GK", oznaka?: string) => ({ x, y, ekipa, ...(oznaka ? { oznaka } : {}) });

// ── 1. Cirkulacija 7 : 7 + 4 prosti + 2 vratarja ──
const D_CIRKULACIJA: Diagram = {
  naslov: "Cirkulacija 7 : 7 + 4 prosti igralci + 2 vratarja (polje 48 × 30 m) · ob strani vaja v kvadratu",
  sirina: 65, visina: 30,
  cone: [{ x: 1, y: 1, s: 48, v: 28, oznaka: "Igra 48 × 30 m" }, { x: 51, y: 1, s: 13, v: 28, oznaka: "Čakajoči: vaja v kvadratu" }],
  goli: [{ x: 1.5, y: 15, navpicen: true, velikost: 5 }, { x: 48.5, y: 15, navpicen: true, velikost: 5 }],
  igralci: [
    ig(2, 15, "GK"), ig(48, 15, "GK"),
    ig(10, 6, "A"), ig(10, 24, "A"), ig(17, 15, "A", "6"), ig(23, 8, "A"), ig(23, 22, "A"), ig(32, 4, "A"), ig(34, 18, "A"),
    ig(14, 10, "B"), ig(14, 20, "B"), ig(21, 15, "B"), ig(28, 10, "B"), ig(28, 20, "B"), ig(38, 12, "B"), ig(38, 22, "B"),
    ig(25, 1.5, "N", "P"), ig(25, 28.5, "N", "P"), ig(8, 15, "N", "P"), ig(42, 15, "N", "P"),
    ig(54, 5, "A"), ig(61, 5, "A"), ig(54, 26, "A"), ig(61, 26, "A"), ig(57, 13, "B"), ig(58, 18, "B"),
  ],
  zoge: [{ x: 17.6, y: 15.6 }],
  puscice: [
    { od: { x: 17, y: 15 }, do: { x: 25, y: 2 }, vrsta: "podaja", oznaka: "1" }, { od: { x: 25, y: 2 }, do: { x: 32, y: 4 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 32, y: 4 }, do: { x: 42, y: 15 }, vrsta: "podaja", oznaka: "3" }, { od: { x: 42, y: 15 }, do: { x: 34, y: 18 }, vrsta: "podaja", oznaka: "4 tretji" },
  ],
  legenda: ["4 prosti (P) na robovih igrajo z ekipo v posesti: 2 ob bočnih črtah, 2 za vrati pri vratarjih", "Zadetek šteje po menjavi strani ali po podaji prek prostega igralca (cirkulacija)", "Ekipa, ki čaka, izvaja vajo v kvadratu ob strani; menjava po 6 min"],
};

const CIRKULACIJA: Nova = {
  del: "glavni",
  naslov: "Cirkulacija 7 : 7 + 4 prosti igralci + 2 vratarja – menjava strani in igra na tretjega",
  cilj: "Organiziran napad z menjavo strani: ekipa v posesti s pomočjo 4 prostih igralcev kroži žogo, raztegne nasprotnika in najde prost prostor za vezno trojko (širina, globina, koridorji).",
  kognitivniCilj: "Igralec pred sprejemom ve, ali je stran zaprta – če je, žoga gre prek šestice ali prostega na drugo stran.",
  prostor: "Polje 48 × 30 m z dvema goloma 5 × 2 m; ob strani 13 × 28 m za čakajočo ekipo.",
  igralci: "4 ekipe po 7 = 28: ekipi A in B igrata 7 : 7, ekipa C da 4 proste igralce na robove (3 iz C delajo vajo v kvadratu z D ob strani). 2 vratarja v golih, tretji menja po seriji.",
  zacetniPolozaji: "Ekipi v 1-4-3-3 prilagojeno na 7 (2 + 3 + 2 ali 3 + 3 + 1); prosti na sredini bočnih črt in za vrati.",
  oprema: ["2 gola 5 × 2 m", "Ovratnice v 4 barvah", "16 stožcev", "20 žog"],
  intervali: "3 × 6 min, 1:30 odmora (ekipe se menjajo: A–B, C–D, zmagovalca)",
  rotacije: "Po vsaki seriji se ekipe zamenjajo; prosti igralci so vedno iz ekipe, ki ne igra.",
  potek: [
    "Ekipa v posesti igra s 4 prostimi igralci (vsak 2 dotika, ne zaključuje).",
    "Zadetek šteje dvojno, če je bila pred njim menjava strani (žoga je prešla obe bočni tretjini).",
    "Zadetek po podaji prostega igralca in podaji na tretjega šteje trojno.",
    "Ob izgubi žoge 5 s pritiska; ko ekipa osvoji žogo, prvo podajo išče v globino ali na prostega.",
  ],
  izvedba: [
    "Trener razdeli 4 ekipe in pokaže, kje stojijo prosti igralci.",
    "1. serija 6 min: A proti B, C prosti in vaja v kvadratu s D ob strani.",
    "1:30 odmora: en popravek na ekipo (širina, globina, šestica).",
    "2. serija: C proti D, A prosti; 3. serija: zmagovalca prvih dveh serij.",
    "Trener šteje točke na glas; po koncu vsaka ekipa pove, kolikokrat je zamenjala stran.",
  ],
  pravila: ["Prosti igralci 2 dotika, ne zaključujejo in ne branijo.", "Gol iz igre brez menjave strani 1 točka, po menjavi strani 2, po prostem + tretjem 3.", "Brez drsnih startov od spredaj ali zadaj."],
  poudarki: ["Širina na obeh straneh – krilo na črti.", "Šestica vedno za žogo – kot za menjavo strani.", "Tretji igralec teče, ko žoga gre na prostega."],
  napake: [
    { napaka: "Ekipa igra samo na eni strani in izgubi žogo v gneči.", popravek: "Trener ustavi: kje je prosta stran? Žoga nazaj na šestico ali prostega in čez." },
    { napaka: "Prosti igralec postane zadnji, ki rešuje – igra počasi.", popravek: "Prosti igra takoj (2 dotika) na tretjega, ne nazaj tistemu, ki mu je podal." },
  ],
  merila: ["≥ 3 menjave strani na ekipo v seriji", "≥ 1 zadetek po prostem in tretjem na seriji"],
  principi: ["N2", "N3", "N4"],
  progresija: ["Prosti 1 dotik; zadetek le po menjavi strani."],
  regresija: ["Prosti 3 dotiki, polje 52 × 30 m."],
  abc: { A: "Ekipa v posesti največ 2 dotika.", B: "Kot zapisano.", C: "Brez omejitve dotikov, 5 prostih." },
  povezavaSTekmo: "Situacijska priprava – metoda igre: menjava strani in igra na tretjega v organiziranem napadu 1-4-3-3 (širina kril, šestica za žogo, osmici v koridorjih).",
  diagram: D_CIRKULACIJA,
};

// ── 2. 6 : 4 na 4 mala vrata ──
const D_6V4: Diagram = {
  naslov: "6 : 4 na 4 mala vrata – 2 polji 32 × 30 m (napad na 2 vrata, po osvojitvi protinapad na 2 vrata)",
  sirina: 65, visina: 30,
  cone: [{ x: 0.5, y: 0.5, s: 31.5, v: 29, oznaka: "Polje 1" }, { x: 33, y: 0.5, s: 31.5, v: 29, oznaka: "Polje 2" }],
  goli: [
    { x: 31.5, y: 8, navpicen: true, velikost: 2 }, { x: 31.5, y: 22, navpicen: true, velikost: 2 }, { x: 1, y: 8, navpicen: true, velikost: 2 }, { x: 1, y: 22, navpicen: true, velikost: 2 },
    { x: 64, y: 8, navpicen: true, velikost: 2 }, { x: 64, y: 22, navpicen: true, velikost: 2 }, { x: 33.5, y: 8, navpicen: true, velikost: 2 }, { x: 33.5, y: 22, navpicen: true, velikost: 2 },
  ],
  igralci: [
    ig(8, 5, "A"), ig(8, 25, "A"), ig(13, 15, "A", "6"), ig(19, 7, "A"), ig(19, 23, "A"), ig(24, 15, "A", "9"),
    ig(22, 10, "B"), ig(22, 20, "B"), ig(27, 6, "B"), ig(27, 24, "B"),
    ig(41, 5, "A"), ig(41, 25, "A"), ig(46, 15, "A"), ig(52, 7, "A"), ig(52, 23, "A"), ig(57, 15, "A"),
    ig(55, 10, "B"), ig(55, 20, "B"), ig(60, 6, "B"), ig(60, 24, "B"),
  ],
  zoge: [{ x: 13.6, y: 15.6 }],
  puscice: [
    { od: { x: 13, y: 15 }, do: { x: 19, y: 7 }, vrsta: "podaja" }, { od: { x: 19, y: 7 }, do: { x: 24, y: 15 }, vrsta: "podaja" },
    { od: { x: 24, y: 15 }, do: { x: 31, y: 22 }, vrsta: "podaja", oznaka: "zaključek" },
    { od: { x: 22, y: 20 }, do: { x: 2, y: 22 }, vrsta: "vodenje", oznaka: "po osvojitvi 6 s" },
  ],
  legenda: ["Šesterica napada 2 mala vrata, četverica brani in po osvojitvi v 6 s napade nasprotna 2 vrata", "Zavarovanje: 2 napadalca ostaneta za žogo (3 + 1 → 2 + 0 ni dovoljeno)", "Branilci se menjajo po 90 s (4 skupine po 4)"],
};

const IGRA_6V4: Nova = {
  del: "glavni",
  naslov: "6 : 4 na 4 mala vrata – napad v premoči z zavarovanjem in protinapad po osvojitvi",
  cilj: "V premoči hitro zaključiti in hkrati ostati zavarovan: šesterica napada z 2 igralcema za žogo (zavarovanje), četverica po osvojitvi v 6 s protinapade.",
  kognitivniCilj: "Napadalec ve, kdaj sme v napad in kdaj ostane za žogo; branilec po osvojitvi takoj išče prvo podajo naprej.",
  prostor: "2 polji 32 × 30 m, na vsakem 4 mala vrata (2 na vsaki končni črti, 2 m).",
  igralci: "28 = 2 šesterici (12) + 4 skupine branilcev po 4 (16): na vsakem polju 6 : 4, dve skupini branilcev čakata in vstopita po 90 s. Vratarji s trenerjem vratarjev.",
  zacetniPolozaji: "Šesterica pri svoji končni črti (2 + 2 + 2), četverica v liniji pred vrati, ki jih brani.",
  oprema: ["8 malih vrat 2 m", "Ovratnice", "20 žog", "Štoparica"],
  intervali: "2 × 6 min (branilci se menjajo po 90 s), 2 min odmora; po 1. seriji šesterici in branilci zamenjajo vloge (polovica); zadnje 4 min aktivni odmor s podajami v parih – 22. 2. je težek dan (kontrast in igra v pogojih tekme)",
  rotacije: "Branilci po 90 s; po 1. seriji 8 branilcev postane napad, napadalci postanejo branilci.",
  potek: [
    "Trener poda žogo šesterici; ta napada 2 mala vrata na nasprotni strani.",
    "Ves čas napada morata biti 2 napadalca za linijo žoge (zavarovanje).",
    "Ko četverica osvoji žogo, ima 6 s, da zaključi v vrata za šesterico.",
    "Po zadetku ali žogi ven nova žoga od trenerja šesterici.",
  ],
  izvedba: [
    "Trener pokaže pravilo zavarovanja: 2 za žogo, en na vsaki strani šestice.",
    "1. serija 8 min, branilci se menjajo po 90 s – trener šteje točke na glas.",
    "2 min odmora: pitje, zamenjava vlog.",
    "2. serija 8 min z novimi vlogami.",
    "Na koncu: točke šesterice minus točke protinapadov.",
  ],
  pravila: ["Zadetek šesterice 1 točka, zadetek protinapada 2 točki.", "Zavarovanje 2 igralcev za žogo – sicer zadetek ne šteje.", "Protinapad največ 6 s."],
  poudarki: ["Hitro zaključi, ko je premoč – ne podajaj v nedogled.", "Zavarovanje stoji pred napadalcem nasprotnika, ne za njim.", "Po izgubi 5 s pritiska vsi."],
  napake: [
    { napaka: "Vseh 6 gre v napad, protinapad konča v praznih vratih.", popravek: "Trener ustavi in pokaže: 2 za žogo, preden gre bočni naprej." },
    { napaka: "Šesterica ne izkoristi premoči in podaja prečno.", popravek: "Največ 6 podaj do zaključka – nato žoga branilcem." },
  ],
  merila: ["Šesterica ≥ 2 zadetka na 90 s", "Protinapad ≤ 1 zadetek na 90 s"],
  principi: ["N5", "PO1"],
  progresija: ["Protinapad 5 s; šesterica 2 dotika."],
  regresija: ["7 : 4, protinapad 8 s."],
  abc: { A: "Šesterica največ 2 dotika.", B: "Kot zapisano.", C: "Branilci brez protinapada (samo osvojitev)." },
  povezavaSTekmo: "Zavarovanje 3 + 1 in prehod v obrambo v napadu 1-4-3-3: premoč izkoristimo, a za žogo ostane preventivna obramba.",
  diagram: D_6V4,
};

// ── 3. 8 : 10 v srednjem bloku ──
const D_8V10: Diagram = {
  naslov: "8 + vratar : 10 – branjenje v manjku v srednjem bloku (polje 65 × 30 m)",
  sirina: 65, visina: 30,
  cone: [{ x: 22, y: 1, s: 26, v: 28, oznaka: "Srednji blok: tu branimo" }],
  goli: [{ x: 64.5, y: 15, navpicen: true, velikost: 5 }, { x: 1, y: 8, navpicen: true, velikost: 2 }, { x: 1, y: 22, navpicen: true, velikost: 2 }],
  igralci: [
    ig(64, 15, "GK"),
    ig(50, 5, "A"), ig(50, 12, "A"), ig(50, 18, "A"), ig(50, 25, "A"), ig(41, 10, "A"), ig(41, 20, "A"), ig(36, 15, "A", "6"), ig(30, 15, "A", "9"),
    ig(8, 6, "B"), ig(8, 15, "B"), ig(8, 24, "B"), ig(18, 3, "B"), ig(18, 27, "B"), ig(20, 12, "B"), ig(20, 18, "B"), ig(34, 6, "B"), ig(34, 24, "B"), ig(45, 15, "B", "9"),
  ],
  zoge: [{ x: 8.6, y: 15.6 }],
  puscice: [
    { od: { x: 8, y: 15 }, do: { x: 18, y: 3 }, vrsta: "podaja" },
    { od: { x: 41, y: 10 }, do: { x: 36, y: 6 }, vrsta: "tek", oznaka: "zamik" }, { od: { x: 30, y: 15 }, do: { x: 24, y: 8 }, vrsta: "tek", oznaka: "usmeri" },
  ],
  legenda: ["Desetica napada velik gol; osmica + vratar brani v srednjem bloku", "Po osvojitvi osmica zaključi v 2 mala vrata v 8 s (ali 3 podaje v vrsti)", "Desetica začne vsako akcijo s podajo od zadaj; menjava skupin po 6 min"],
};

const IGRA_8V10: Nova = {
  del: "glavni",
  naslov: "8 + vratar : 10 – branjenje v manjku v srednjem bloku (kompaktnost in usmerjanje na stran)",
  cilj: "Kompaktno braniti v manjku: razdalje med linijami, usmerjanje nasprotnika na stran in zaprta sredina; po osvojitvi hiter izhod v 2 mala vrata.",
  kognitivniCilj: "Branilec prepozna, kdaj žoga gre na stran (sprožilec) in kdaj blok ostane in zapira sredino.",
  prostor: "Polje 65 × 30 m: velik gol z vratarjem na eni strani, 2 mala vrata na drugi; srednji blok označen s stožci (26 m).",
  igralci: "18 + vratar v igri: 8 branilcev (4 + 3 + 1) proti 10 napadalcem; 10 igralcev čaka in igra v naslednji seriji (menjava obeh vlog po 6 min). Drugi vratar na velikih vratih menja po seriji.",
  zacetniPolozaji: "Osmica v obliki 4 + 3 + 1 na začetku srednjega bloka, desetica v gradnji 3 + 4 + 3.",
  oprema: ["Velik gol 5 × 2 m", "2 mala vrata", "Ovratnice", "12 stožcev", "20 žog"],
  intervali: "3 × 6 min, 2 min odmora – po testu 30-15 nizka do srednja intenzivnost: desetica podaja v ritmu, osmica se premika brez šprintov v prvi seriji",
  rotacije: "Po vsaki seriji nova osmica in desetica (vsak igralec 2 seriji: enkrat v obrambi, enkrat v napadu).",
  potek: [
    "Desetica začne pri svojih malih vratih s podajo od zadaj in napada velik gol.",
    "Osmica počaka na začetku srednjega bloka, napade šele na sprožilec (podaja na stran, slab prvi dotik, podaja nazaj).",
    "Ko osmica osvoji žogo, zaključi v mala vrata v 8 s ali naredi 3 podaje v vrsti (točka).",
    "Po zadetku ali žogi ven nova akcija od zadaj.",
  ],
  izvedba: [
    "Trener po testu na kratko pokaže obliko 4 + 3 + 1 in razdalje (10–12 m med linijami).",
    "1. serija 6 min pri nizki intenzivnosti: premik bloka, desetica podaja v ritmu, brez šprintov.",
    "2 min odmora: en popravek (razdalja med linijami ali zaprta sredina).",
    "2. in 3. serija pri srednji intenzivnosti z novimi skupinami.",
    "Na koncu: koliko zadetkov je desetica dosegla iz sredine (cilj 0).",
  ],
  pravila: ["Desetica: zadetek po prodoru skozi sredino šteje dvojno.", "Osmica: osvojitev + 8 s do malih vrat ali 3 podaje = točka.", "Brez drsnih startov od spredaj ali zadaj."],
  poudarki: ["Kompaktno: 10–12 m med linijami, 25 m od prve do zadnje.", "Sredina zaprta – nasprotnika usmeri na stran.", "Napad na sprožilec skupaj, ne posamezno."],
  napake: [
    { napaka: "Branilec sam steče na žogo, za njim nastane luknja.", popravek: "Napad samo na sprožilec in s pokrivanjem soigralca – »Skupaj!«" },
    { napaka: "Linije se razvlečejo, sredina se odpre.", popravek: "Trener ustavi in pokaže razdaljo: zadnja linija stopi naprej, napadalec nazaj." },
  ],
  merila: ["≤ 1 zadetek desetice iz sredine na serijo", "≥ 2 osvojitvi s točko na serijo"],
  principi: ["O3", "O4"],
  progresija: ["7 + vratar : 10."],
  regresija: ["9 + vratar : 10."],
  abc: { A: "Osmica brez vratarja na sredini (samo 3 v vezni).", B: "Kot zapisano.", C: "Desetica največ 2 dotika (počasnejša gradnja)." },
  povezavaSTekmo: "Srednji blok 1-4-3-3 v manjku: kompaktnost, usmerjanje na stran in skupni napad na sprožilec – kot proti močnejšemu nasprotniku.",
  diagram: D_8V10,
};

// ── 4. 9 : 9 v štirih prostorih ──
const D_9V9: Diagram = {
  naslov: "9 : 9 + vratarja v štirih prostorih (65 × 30 m, 4 prostori 32 × 15 m)",
  sirina: 65, visina: 30,
  cone: [
    { x: 1, y: 1, s: 31, v: 14, oznaka: "Prostor 1" }, { x: 33, y: 1, s: 31, v: 14, oznaka: "Prostor 2" },
    { x: 1, y: 15, s: 31, v: 14, oznaka: "Prostor 3" }, { x: 33, y: 15, s: 31, v: 14, oznaka: "Prostor 4" },
  ],
  goli: [{ x: 1, y: 15, navpicen: true, velikost: 5 }, { x: 64, y: 15, navpicen: true, velikost: 5 }],
  igralci: [
    ig(1.5, 15, "GK"), ig(63.5, 15, "GK"),
    ig(8, 6, "A"), ig(8, 24, "A"), ig(15, 10, "A"), ig(15, 20, "A"), ig(24, 4, "A"), ig(26, 15, "A", "6"), ig(24, 26, "A"), ig(40, 8, "A"), ig(44, 22, "A"),
    ig(12, 15, "B"), ig(20, 7, "B"), ig(20, 23, "B"), ig(31, 10, "B"), ig(31, 20, "B"), ig(38, 15, "B"), ig(48, 6, "B"), ig(48, 24, "B"), ig(55, 15, "B"),
  ],
  zoge: [{ x: 15.6, y: 10.6 }],
  puscice: [
    { od: { x: 15, y: 10 }, do: { x: 26, y: 15 }, vrsta: "podaja", oznaka: "1" }, { od: { x: 26, y: 15 }, do: { x: 24, y: 26 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 24, y: 26 }, do: { x: 44, y: 22 }, vrsta: "podaja", oznaka: "3" }, { od: { x: 44, y: 22 }, do: { x: 40, y: 8 }, vrsta: "podaja", oznaka: "4 → zaključek" },
  ],
  legenda: ["Pred zaključkom mora žoga obiskati vsaj 3 od 4 prostorov", "V enem prostoru največ 4 igralci iste ekipe (razporeditev)", "Tretja ekipa (9 + 1) čaka in vstopi po 5 min"],
};

const IGRA_9V9: Nova = {
  del: "glavni",
  naslov: "9 : 9 + vratarja v štirih prostorih – struktura gradnje in menjava prostora",
  cilj: "Pravilna razporeditev v prostoru med gradnjo: ekipa zasede vse 4 prostore, žoga potuje skozi vsaj 3 prostore pred zaključkom (širina, globina, menjava strani).",
  kognitivniCilj: "Igralec pred sprejemom ve, kateri prostor je prost, in igra tja, ne v gnečo.",
  prostor: "Igrišče 65 × 30 m razdeljeno na 4 prostore 32 × 15 m (stožci na sredini in po dolžini), 2 gola z vratarjema.",
  igralci: "28 = 3 ekipe po 9 + 1 prosti igralec (joker za ekipo v posesti); dve ekipi igrata, tretja čaka 5 min. 2 vratarja, tretji menja.",
  zacetniPolozaji: "Ekipi v 1-3-3-2 ali 1-4-3-1 (9 igralcev); vsak igralec ima svoj prostor na začetku.",
  oprema: ["2 gola 5 × 2 m", "Ovratnice v 3 barvah + 1 za prostega", "16 stožcev", "20 žog"],
  intervali: "3 × 6 min (srednja intenzivnost – dan pred testi), 1:30 odmora; ekipe se menjajo",
  rotacije: "Po vsaki seriji ekipa, ki je izgubila ali najdlje igra, gre ven; prosti igralec se menja po seriji.",
  potek: [
    "Ekipa v posesti mora pred zaključkom prenesti žogo skozi vsaj 3 od 4 prostorov.",
    "V vsakem prostoru sme biti največ 4 igralci iste ekipe – razporeditev po prostoru.",
    "Prosti igralec igra z ekipo v posesti (2 dotika).",
    "Zadetek po menjavi strani (prostor 1/3 → 2/4 ali obratno) šteje dvojno.",
  ],
  izvedba: [
    "Trener postavi 4 prostore in pokaže pravilo 3 prostorov.",
    "1. serija 6 min: brez pritiska na najvišji ravni – srednja intenzivnost, poudarek na razporeditvi.",
    "1:30 odmora; trener ustavi na sliki in pokaže dober primer zasedenosti.",
    "2. in 3. serija z menjavo ekip.",
    "Na koncu vsaka ekipa pove, koliko zadetkov je bilo po menjavi strani.",
  ],
  pravila: ["Žoga skozi 3 prostore pred zaključkom.", "Največ 4 igralci iste ekipe v enem prostoru.", "Prosti 2 dotika, ne zaključuje."],
  poudarki: ["Zasedi prazen prostor, ne teci k žogi.", "Pogled v prostor, kamor boš igral, pred sprejemom.", "Šestica povezuje prostore."],
  napake: [
    { napaka: "Vsi tečejo v prostor z žogo, drugi prostori ostanejo prazni.", popravek: "Trener ustavi: največ 4 v prostoru – kdo gre ven v prazen prostor?" },
    { napaka: "Ekipa izsili zaključek po 2 prostorih.", popravek: "Zadetek ne šteje; žoga gre na šestico in v tretji prostor." },
  ],
  merila: ["≥ 2 zadetka po menjavi strani na ekipo", "Vsi 4 prostori zasedeni ob gradnji ≥ 80 % časa"],
  principi: ["N1", "N2", "N4"],
  progresija: ["Žoga skozi vse 4 prostore."],
  regresija: ["Žoga skozi 2 prostora; 2 prosta igralca."],
  abc: { A: "Brez prostega igralca.", B: "Kot zapisano.", C: "2 prosta igralca, 3 dotiki." },
  povezavaSTekmo: "Struktura gradnje 1-4-3-3: razporeditev po širini in globini ter menjava strani prek šestice – situacijska priprava z metodo igre.",
  diagram: D_9V9,
};


// ── 5. 11 : 0 → 11 : 6 pasivno – avtomatizmi 1-4-3-3 brez nasprotnika ──
const D_11V0: Diagram = {
  naslov: "11 : 0 → 11 : 6 pasivno – avtomatizmi gradnje in napada 1-4-3-3 (65 × 30 m)",
  sirina: 65, visina: 30,
  cone: [{ x: 1, y: 1, s: 21, v: 28, oznaka: "1. cona" }, { x: 22, y: 1, s: 21, v: 28, oznaka: "2. cona" }, { x: 43, y: 1, s: 21, v: 28, oznaka: "3. cona" }],
  goli: [{ x: 1, y: 15, navpicen: true, velikost: 5 }, { x: 64, y: 15, navpicen: true, velikost: 5 }],
  igralci: [
    ig(2, 15, "GK"), ig(10, 9, "A", "4"), ig(10, 21, "A", "5"), ig(16, 3, "A", "2"), ig(16, 27, "A", "3"), ig(18, 15, "A", "6"),
    ig(27, 9, "A", "8"), ig(27, 21, "A", "10"), ig(40, 3, "A", "7"), ig(40, 27, "A", "11"), ig(47, 15, "A", "9"), ig(63, 15, "GK"),
    ig(24, 15, "B"), ig(33, 11, "B"), ig(33, 19, "B"), ig(50, 8, "B"), ig(50, 22, "B"), ig(56, 15, "B"),
  ],
  zoge: [{ x: 2.6, y: 15.6 }],
  puscice: [
    { od: { x: 2, y: 15 }, do: { x: 10, y: 21 }, vrsta: "podaja", oznaka: "1" }, { od: { x: 10, y: 21 }, do: { x: 18, y: 15 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 18, y: 15 }, do: { x: 27, y: 9 }, vrsta: "podaja", oznaka: "3" }, { od: { x: 27, y: 9 }, do: { x: 40, y: 3 }, vrsta: "podaja", oznaka: "4" },
    { od: { x: 40, y: 3 }, do: { x: 52, y: 13 }, vrsta: "podaja", oznaka: "5 predložek" }, { od: { x: 47, y: 15 }, do: { x: 52, y: 13 }, vrsta: "tek" },
  ],
  legenda: ["1. del 11 : 0: dogovorjeni vzorci gradnje in napada do zaključka (hoja → tek)", "2. del 11 : 6 pasivno: šest »senc« samo zapira poti, ne odvzema", "Druga enajsterica isto v drugo smer; 6 igralcev je sence, menjava po 3 min"],
};

const IGRA_11V0: Nova = {
  del: "glavni",
  naslov: "11 : 0 → 11 : 6 pasivno – avtomatizmi 1-4-3-3 za tekmo (gradnja, menjava strani, zaključek)",
  cilj: "Dan pred tekmo ponoviti dogovorjene vzorce gradnje in napada ekipe za tekmo: vsak igralec ve svoj prostor, tek in podajo – brez utrujenosti.",
  kognitivniCilj: "Igralec pred podajo pove ali pokaže, kam gre naslednja žoga (vzorec), in jo izvede v pravem trenutku.",
  prostor: "Igrišče 65 × 30 m v treh conah, 2 gola z vratarjema.",
  igralci: "Prva enajsterica (ekipa za tekmo) + vratar, druga enajsterica + vratar, 6 igralcev so »sence« (pasivni nasprotniki); menjava po 3 min.",
  zacetniPolozaji: "Enajsterica v 1-4-3-3 pri vratarju; sence v 1. in 2. coni v obliki nasprotnikovega pritiska.",
  oprema: ["2 gola 5 × 2 m", "Ovratnice", "15 žog", "Tabla z vzorci"],
  intervali: "10 min: 2 × 2 min 11 : 0 (vsaka enajsterica) + 2 × 3 min 11 : 6 pasivno; brez odmora (nizka intenzivnost)",
  rotacije: "Enajsterici se izmenjujeta; sence se menjajo po 3 min.",
  potek: [
    "Vzorec 1: vratar → štoper → šestica → osmica → krilo → predložek, napadalec in nasprotno krilo v kazenski prostor.",
    "Vzorec 2: gradnja na eni strani, menjava strani prek šestice, bočni z druge strani se vključi.",
    "Vzorec 3: podaja v globino napadalcu, odbitek osmici, podaja v prostor za krilo.",
    "11 : 6 pasivno: sence zapirajo eno pot – ekipa izbere drug vzorec.",
  ],
  izvedba: [
    "Trener na tabli pokaže 3 vzorce (1 min).",
    "11 : 0 v hoji, nato v lahkem teku – vsak vzorec 2-krat do zaključka.",
    "Druga enajsterica isto v drugo smer.",
    "11 : 6 pasivno: trener pove, katero pot zapirajo sence; ekipa izbere vzorec.",
    "Konec: kapetan ponovi vzorce na glas.",
  ],
  pravila: ["Sence ne odvzemajo – samo stojijo na poti.", "Vsak vzorec do zaključka.", "Nizka intenzivnost, brez šprintov."],
  poudarki: ["Pravi trenutek teka – ko soigralec dvigne glavo.", "Glasni klici (ime, »obrni«, »sam«).", "Širina kril ves čas."],
  napake: [
    { napaka: "Igralci tečejo prehitro in vzorec se podre.", popravek: "Najprej v hoji; tempo dvigni šele, ko vzorec teče brez napake." },
    { napaka: "Zaključek manjka – ekipa se ustavi pred golom.", popravek: "Vsak vzorec konča z udarcem; napadalec in nasprotno krilo vedno v kazenski prostor." },
  ],
  merila: ["Vsak vzorec 2-krat brez napake", "Vsi igralci znajo povedati svojo vlogo v vzorcu"],
  principi: ["N2", "N3"],
  progresija: ["Sence aktivne v zadnji minuti (polovica hitrosti)."],
  regresija: ["Samo vzorec 1 in 2."],
  abc: { A: "Vzorce kliče kapetan, ne trener.", B: "Kot zapisano.", C: "Samo 11 : 0." },
  povezavaSTekmo: "Dan pred prvenstvom: ekipa za tekmo ponovi avtomatizme 1-4-3-3 brez utrujenosti – situacijska priprava.",
  diagram: D_11V0,
};

// ── 6. 6 + 6 : 6 – velika posestna igra in pritisk po izgubi ──
const D_66V6: Diagram = {
  naslov: "6 + 6 : 6 – posest in pritisk po izgubi (polje 40 × 30 m, 3 ekipe po 6, + 2 ekipi ob strani)",
  sirina: 65, visina: 30,
  cone: [{ x: 1, y: 1, s: 40, v: 28, oznaka: "Igra 40 × 30 m" }, { x: 43, y: 1, s: 21, v: 28, oznaka: "Čakajoča skupina: rondo 4 : 2 / tehnika" }],
  igralci: [
    ig(6, 4, "A"), ig(20, 3, "A"), ig(35, 5, "A"), ig(6, 26, "A"), ig(20, 27, "A"), ig(35, 25, "A"),
    ig(10, 12, "N"), ig(18, 18, "N"), ig(26, 10, "N"), ig(30, 20, "N"), ig(14, 22, "N"), ig(24, 15, "N", "6"),
    ig(12, 16, "B"), ig(17, 9, "B"), ig(22, 21, "B"), ig(28, 14, "B"), ig(33, 9, "B"), ig(9, 20, "B"),
    ig(47, 6, "A"), ig(59, 6, "A"), ig(47, 24, "A"), ig(59, 24, "A"), ig(53, 13, "B"), ig(53, 18, "B"),
  ],
  zoge: [{ x: 24.6, y: 15.6 }],
  puscice: [
    { od: { x: 24, y: 15 }, do: { x: 20, y: 3 }, vrsta: "podaja" }, { od: { x: 20, y: 3 }, do: { x: 30, y: 20 }, vrsta: "podaja" },
    { od: { x: 28, y: 14 }, do: { x: 30, y: 19 }, vrsta: "tek", oznaka: "pritisk" },
  ],
  legenda: ["Dve ekipi skupaj (12) proti eni (6); ekipa, ki izgubi žogo, postane branilec", "Ekipa na robu (A) 2 dotika, ekipa v sredini (N) prosto", "Ob strani 4 + 2 igralca: rondo 4 : 2, menjava z igro po 4 min"],
};

const IGRA_66V6: Nova = {
  del: "glavni",
  naslov: "6 + 6 : 6 – velika posestna igra in takojšen pritisk po izgubi",
  cilj: "Ohraniti posest v premoči z zasedenostjo širine in globine; ekipa, ki izgubi žogo, takoj preide v pritisk (5 s), sicer ostane v obrambi.",
  kognitivniCilj: "Igralec ob izgubi v trenutku ve, da je branilec, in napade najbližjega z žogo.",
  prostor: "Polje 40 × 30 m; ob strani 21 × 28 m za čakajočo skupino (rondo 4 : 2).",
  igralci: "18 v igri (3 ekipe po 6) + 6 ob strani v rondu 4 : 2 + 4 menjava; vsakih 4 min ena ekipa iz ronda zamenja ekipo iz igre. Vratarji s trenerjem vratarjev.",
  zacetniPolozaji: "Ena ekipa na robu (širina), ena v sredini, branilci v sredini med njimi.",
  oprema: ["Ovratnice v 3 barvah", "16 stožcev", "20 žog"],
  intervali: "3 × 4 min, 1 min odmora (razbremenitveni teden – srednja intenzivnost)",
  rotacije: "Kdor izgubi žogo, brani; po 4 min menjava z ekipo iz ronda.",
  potek: [
    "Dve ekipi skupaj (12) igrata posest proti šesterici.",
    "Ko branilci osvojijo žogo, ekipa, ki jo je izgubila, postane branilec.",
    "Ekipa na robu igra z 2 dotikoma, ekipa v sredini prosto.",
    "Točka za 10 podaj ali podajo skozi dva branilca.",
  ],
  izvedba: [
    "Trener razdeli 3 ekipe v igro in 6 igralcev v rondo ob strani.",
    "1. serija 4 min – trener šteje točke na glas.",
    "1 min odmora, menjava z ekipo iz ronda.",
    "2. in 3. serija z drugimi ekipami.",
    "Na koncu: katera ekipa je najmanj časa branila.",
  ],
  pravila: ["Kdor izgubi žogo, brani.", "Rob 2 dotika, sredina prosto.", "Brez drsnih startov."],
  poudarki: ["Po izgubi 5 s pritiska – takoj.", "Širina in globina: rob ostane na robu.", "Podaja skozi linijo, ne okrog."],
  napake: [
    { napaka: "Ekipa po izgubi obstane in se jezi.", popravek: "Odštevaj na glas 5 s; brez pritiska točka nasprotniku." },
    { napaka: "Vsi v sredini, rob prazen.", popravek: "Rob drži 6 igralcev – trener ustavi in pokaže prazen rob." },
  ],
  merila: ["≥ 2 točki na ekipo v seriji", "Osvojitev v 5 s po izgubi ≥ 40 %"],
  principi: ["N1", "PO1"],
  progresija: ["Sredina 2 dotika."],
  regresija: ["Polje 44 × 30 m."],
  abc: { A: "Vsi 2 dotika.", B: "Kot zapisano.", C: "Rob 3 dotiki." },
  povezavaSTekmo: "Posest v premoči in pritisk po izgubi – osnova 1-4-3-3 v napadu in prehodu v obrambo.",
  diagram: D_66V6,
};

const VSTAVKI: { id: string; st: number; prej: string; vaja: Nova }[] = [
  { id: "2027-02-22", st: 4, prej: "Zavarovanje 3 + 1", vaja: IGRA_6V4 },
  { id: "2027-02-23", st: 2, prej: "Vezna trojka v strukturi", vaja: CIRKULACIJA },
  { id: "2027-03-01", st: 4, prej: "Srednji blok", vaja: IGRA_8V10 },
  { id: "2027-03-02", st: 3, prej: "Struktura gradnje", vaja: IGRA_9V9 },
  { id: "2027-02-18", st: 4, prej: "Igra 7v7 s pravili", vaja: IGRA_66V6 },
  { id: "2027-03-12", st: 4, prej: "Igra 7v7 nizke intenzivnosti", vaja: IGRA_11V0 },
];

export function vstaviIgreSituacijske(treningi: Trening[]) {
  for (const x of VSTAVKI) {
    const t = treningi.find((k) => k.id === x.id);
    const i = t?.vaje.findIndex((v) => v.st === x.st) ?? -1;
    if (!t || i < 0) throw new Error(`Situacijske igre: ni vaje ${x.st} v ${x.id}`);
    const stara = t.vaje[i];
    if (!stara.naslov.includes(x.prej)) throw new Error(`Situacijske igre: ${x.id} vaja ${x.st} je »${stara.naslov}«, pričakovano »${x.prej}«`);
    const diagram = structuredClone(x.vaja.diagram!);
    diagram.naslov = `Vaja ${stara.st}: ${diagram.naslov}`;
    t.vaje[i] = { ...x.vaja, diagram, st: stara.st, zacetek: stara.zacetek, konec: stara.konec, del: stara.del ?? "glavni" } as Vaja;
    t.posebnosti = [...(t.posebnosti ?? []), `Situacijska priprava – vaja ${stara.st} je igra »${x.vaja.naslov.split(" – ")[0]}« (prej »${stara.naslov}«).`];
  }
}
