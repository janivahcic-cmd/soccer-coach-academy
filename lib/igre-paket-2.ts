// Igre in vaje za tekmovalno sezono (pomlad 2027): lastna zasnova po naslovih tem
// (9 : 6 reakcija na prebit pritisk, 10 : 8 branjenje, 6 : 4 + 6 : 5 po odvzemu, 3 + 3 : 3, 6 : 0 v drugi coni,
// situacijska tehnika po linijah, odvzemanje po tleh, igralne situacije za zaključek napada).
// Prilagojeno na 28 + 3 in igrišče 65 × 30 m. Minute in del treninga ostanejo.
import type { Diagram, Trening, Vaja } from "./treningi.ts";

type Nova = Omit<Vaja, "st" | "zacetek" | "konec">;
const ig = (x: number, y: number, ekipa: "A" | "B" | "N" | "GK", oznaka?: string) => ({ x, y, ekipa, ...(oznaka ? { oznaka } : {}) });

// ── 1. 9 : 6 – visok pritisk in reakcija, ko je pritisk prebit ──
const IGRA_9V6: Nova = {
  del: "glavni",
  naslov: "9 : 6 + vratar – visok pritisk in reakcija, ko je pritisk prebit (zaustavitev in vračanje)",
  cilj: "Ko nasprotnik prebije naš pritisk, ekipa v 3 s reagira: najbližji zaustavi žogo (ne gre v odvzem), ostali sprintajo za linijo žoge in zaprejo sredino, dokler se ne vzpostavi blok.",
  kognitivniCilj: "Igralec, ki je prebit, ve: ne obstati, ampak teči za linijo žoge po najkrajši poti proti sredini.",
  prostor: "Polovica igrišča 65 × 30 m razdeljena na 2 coni: cona pritiska 25 m (pri golu šesterice) in cona vračanja 40 m z golom 5 × 2 m in vratarjem.",
  igralci: "9 v pritisku (napad 3 + vezna 3 + 3 iz obrambe na črti) proti 6 + vratar v gradnji; 13 čaka v dveh skupinah in menja po seriji. Vratarji: eden v golu za vračanje, drugi gradi s šesterico.",
  zacetniPolozaji: "Šesterica gradi iz vratarja (2 + 2 + 2), deveterica v 1-4-3-3 brez zadnje linije – 3 branilci čakajo na sredinski črti.",
  oprema: ["Gol 5 × 2 m", "2 mala vrata 2 m na koncu cone pritiska", "Ovratnice", "20 žog"],
  intervali: "3 × 5 min, 2 min odmora; menjava skupin po vsaki seriji",
  rotacije: "Po seriji skupina, ki je čakala, postane šesterica; deveterica se zamenja polovično.",
  potek: [
    "Šesterica gradi iz vratarja in poskuša podajo skozi cono pritiska do napadalca na sredinski črti.",
    "Deveterica pritiska; osvojitev v coni pritiska in zaključek v 8 s = 2 točki.",
    "Ko je pritisk prebit (žoga čez cono pritiska), šesterica napada gol z vratarjem, deveterica se vrača.",
    "Zaustavitev napada v 6 s brez prekrška ali osvojitev v coni vračanja = 1 točka za deveterico.",
  ],
  izvedba: [
    "Trener pokaže obe coni in kdaj je pritisk »prebit« (žoga čez črto 25 m).",
    "1. serija 5 min z 2 dotikoma za šesterico, da pritisk sprva uspeva.",
    "Odmor 2 min: en popravek – kdo zaustavi in kdo zapre sredino.",
    "2. in 3. serija brez omejitve dotikov; trener šteje čas vračanja na glas (»3 – 2 – 1«).",
    "Ob koncu vsaka skupina pove, kolikokrat je bila prebita in kolikokrat je vračanje uspelo.",
  ],
  pravila: ["Najbližji igralec ne gre v drsni start, ampak zaustavi in usmeri na bok.", "Vračanje po najkrajši poti proti sredini, ne za žogo.", "Brez drsnih startov od spredaj ali zadaj."],
  poudarki: ["Prvi zaustavi, drugi pokrije, ostali za linijo žoge.", "Bočna branilca hitro nazaj v širino kazenskega prostora.", "Klic »zapri sredino« vodi šestica."],
  napake: [
    { napaka: "Prebiti igralec obstane ali teče za žogo po strani.", popravek: "Trener ustavi: najkrajša pot je proti sredini pred golom, ne za žogo." },
    { napaka: "Najbližji gre v odvzem in je preigran drugič.", popravek: "Zaustavi in počakaj pomoč – prvi cilj je čas, ne žoga." },
  ],
  merila: ["≥ 60 % napadov po prebitem pritisku zaustavljenih v 6 s", "≥ 2 osvojitvi v coni pritiska na serijo"],
  principi: ["O1", "O2", "PO2"],
  progresija: ["Šesterica dobi 7. igralca (prosti) v coni vračanja."],
  regresija: ["8 s za zaustavitev namesto 6 s."],
  abc: { A: "Šesterica 2 dotika.", B: "Kot zapisano.", C: "Šesterica + prosti igralec." },
  povezavaSTekmo: "Visok pritisk 1-4-3-3: kaj naredimo, ko je pritisk prebit – zaustavitev in vračanje za linijo žoge, preden nasprotnik doseže naš kazenski prostor.",
  diagram: {
    naslov: "9 : 6 + vratar – cona pritiska (25 m) in cona vračanja (40 m)",
    sirina: 65, visina: 30,
    cone: [{ x: 1, y: 1, s: 24, v: 28, oznaka: "Cona pritiska" }, { x: 25, y: 1, s: 39, v: 28, oznaka: "Cona vračanja" }],
    goli: [{ x: 1, y: 15, navpicen: true, velikost: 2 }, { x: 64, y: 15, navpicen: true, velikost: 5 }],
    igralci: [
      ig(3, 15, "GK"), ig(8, 6, "B"), ig(8, 24, "B"), ig(14, 11, "B"), ig(14, 19, "B"), ig(21, 8, "B"), ig(26, 22, "B"),
      ig(11, 9, "A", "9"), ig(11, 21, "A"), ig(16, 15, "A"), ig(18, 6, "A"), ig(18, 24, "A"), ig(22, 15, "A", "6"),
      ig(30, 8, "A"), ig(30, 15, "A"), ig(30, 22, "A"), ig(63, 15, "GK"),
    ],
    zoge: [{ x: 26.6, y: 22.6 }],
    puscice: [
      { od: { x: 14, y: 19 }, do: { x: 26, y: 22 }, vrsta: "podaja", oznaka: "prebit" },
      { od: { x: 22, y: 15 }, do: { x: 34, y: 18 }, vrsta: "tek", oznaka: "zapri sredino" },
      { od: { x: 18, y: 24 }, do: { x: 30, y: 25 }, vrsta: "tek", oznaka: "zaustavi" },
      { od: { x: 26, y: 22 }, do: { x: 44, y: 18 }, vrsta: "vodenje" },
    ],
    legenda: ["A = deveterica v pritisku, B = šesterica z vratarjem", "Žoga čez cono pritiska = pritisk prebit → 6 s za zaustavitev", "Najbližji zaustavi, ostali za linijo žoge proti sredini"],
  },
};

// ── 2. 10 : 8 – faza branjenja (manjko v srednjem in nizkem bloku) ──
const IGRA_10V8: Nova = {
  del: "glavni",
  naslov: "10 : 8 + vratar – faza branjenja v manjku (srednji blok 4-4 → nizek blok), po osvojitvi protinapad na 2 mala vrata",
  cilj: "Osmerica brani v manjku: kompaktnost med linijama ≤ 12 m, premik po strani žoge, pritisk na nosilca žoge samo ob sprožilcu; po osvojitvi protinapad v 8 s.",
  kognitivniCilj: "Branilec ve, kdaj ostane v liniji in kdaj izstopi – izstopi le, ko je žoga obrnjena nazaj ali je podaja slaba.",
  prostor: "¾ igrišča 50 × 30 m: gol 5 × 2 m z vratarjem na eni strani, 2 mala vrata na sredinski črti za protinapad.",
  igralci: "10 v napadu (vezni red in napad + 2 bočna), 8 + vratar v obrambi (4 + 4), 10 čaka: 4 kot zamenjava osmerice, 6 dela vajo za stopala ob strani.",
  zacetniPolozaji: "Osmerica v dveh linijah 4-4 na 25 m pred golom, desetica v 2-3-5 na sredinski črti.",
  oprema: ["Gol 5 × 2 m", "2 mala vrata 2 m", "Ovratnice", "16 stožcev", "20 žog"],
  intervali: "3 × 6 min, 2 min odmora; osmerica se polovično zamenja po vsaki seriji",
  rotacije: "Po seriji 4 branilci zamenjajo 4 čakajoče; desetica ostane, v zadnji seriji se zamenja z osmerico.",
  potek: [
    "Trener poda žogo desetici; ta napada gol z vratarjem.",
    "Osmerica brani v 4-4 in ob vstopu žoge v zadnjih 20 m preide v nizek blok.",
    "Po osvojitvi osmerica protinapada na 2 mala vrata v 8 s.",
    "Zadetek desetice 1 točka, osvojitev in protinapad v 8 s 2 točki za osmerico.",
  ],
  izvedba: [
    "Trener postavi linije 4-4 s stožci in pokaže razdaljo med linijama (≤ 12 m).",
    "1. serija: desetica 3 dotiki, trener ustavi enkrat za popravek premika.",
    "2. serija: prosta igra; trener na glas kliče sprožilce (»nazaj«, »bok«, »slab dotik«).",
    "3. serija: točke štejejo dvojno – tekmovanje.",
    "Po koncu kratek pogovor: kdaj smo izstopili prezgodaj?",
  ],
  pravila: ["Osmerica ne sme imeti več kot 12 m med linijama (trener opozori in ustavi).", "Izstop iz linije le ob sprožilcu.", "Brez drsnih startov od spredaj ali zadaj."],
  poudarki: ["Linija se premika skupaj – po strani žoge.", "Bližnji krilni vezist pomaga bočnemu branilcu 2 : 1.", "Po osvojitvi prva podaja naprej ali na bok."],
  napake: [
    { napaka: "Branilec izstopi brez sprožilca in odpre prostor za seboj.", popravek: "Ostani v liniji; izstopi, ko je nasprotnik obrnjen stran od gola." },
    { napaka: "Linija se ne premakne po strani žoge – daljna stran preveč široko.", popravek: "Daljni bočni branilec v višino zadnje vratnice, ne na bočno črto." },
  ],
  merila: ["Razdalja med linijama ≤ 12 m v ≥ 80 % zaustavitev trenerja", "≥ 2 protinapada v 8 s na serijo"],
  principi: ["O3", "O4", "PN1"],
  progresija: ["Osmerica brez enega igralca (7 : 10)."],
  regresija: ["Desetica 2 dotika v zadnji tretjini."],
  abc: { A: "Desetica 3 dotiki.", B: "Kot zapisano.", C: "11 : 8 z dodatnim prostim." },
  povezavaSTekmo: "Faza branjenja 1-4-3-3 → 1-4-5-1: kompakten srednji blok in prehod v nizek blok proti boljšim ekipam lige.",
  diagram: {
    naslov: "10 : 8 + vratar – linije 4-4, razdalja ≤ 12 m, protinapad na 2 mala vrata",
    sirina: 65, visina: 30,
    cone: [{ x: 15, y: 1, s: 49, v: 28, oznaka: "Igra 50 × 30 m" }],
    goli: [{ x: 64, y: 15, navpicen: true, velikost: 5 }, { x: 15, y: 8, navpicen: true, velikost: 2 }, { x: 15, y: 22, navpicen: true, velikost: 2 }],
    igralci: [
      ig(63, 15, "GK"),
      ig(54, 5, "B"), ig(54, 12, "B"), ig(54, 18, "B"), ig(54, 25, "B"), ig(44, 6, "B"), ig(44, 12, "B"), ig(44, 18, "B"), ig(44, 24, "B"),
      ig(24, 10, "A"), ig(24, 20, "A"), ig(32, 15, "A", "6"), ig(36, 3, "A"), ig(36, 27, "A"), ig(40, 9, "A"), ig(40, 21, "A"), ig(48, 3, "A"), ig(48, 27, "A"), ig(50, 15, "A", "9"),
    ],
    zoge: [{ x: 36.6, y: 3.6 }],
    puscice: [
      { od: { x: 32, y: 15 }, do: { x: 36, y: 3 }, vrsta: "podaja" },
      { od: { x: 44, y: 6 }, do: { x: 39, y: 4 }, vrsta: "tek", oznaka: "sprožilec" },
      { od: { x: 54, y: 25 }, do: { x: 54, y: 21 }, vrsta: "tek", oznaka: "premik" },
    ],
    legenda: ["B = osmerica 4-4 z vratarjem, A = desetica", "Med linijama ≤ 12 m, premik po strani žoge", "Po osvojitvi protinapad na 2 mala vrata v 8 s"],
  },
};

// ── 3. 6 : 4 + 6 : 5 po odvzemu ──
const IGRA_PO_ODVZEMU: Nova = {
  del: "glavni",
  naslov: "6 : 4 → 6 : 5 po odvzemu – osvojitev in izhod iz cone pritiska v 2 polji",
  cilj: "Po odvzemu žogo takoj spraviti iz cone pritiska: prva podaja ven k tretjemu ali v globino, nato napad v drugem polju, kjer brani 5 (eden se vrne).",
  kognitivniCilj: "Igralec, ki osvoji žogo, pred dotikom ve, kje je izhod – ne vodi v gnečo.",
  prostor: "2 polji 30 × 28 m drug ob drugem; v drugem polju gol 5 × 2 m z vratarjem.",
  igralci: "Na vsaki strani 6 + 4 + 5: v polju 1 šesterica brani posest četverice (6 : 4 v obratni vlogi – četverica ima žogo), po odvzemu šesterica napada v polju 2 proti 5. 28 = 2 skupini po 14 (izmenično); vratarji v golu.",
  zacetniPolozaji: "Četverica z žogo v polju 1, šesterica okoli nje; peterica v polju 2 pred golom.",
  oprema: ["2 gola 5 × 2 m", "Ovratnice v 3 barvah", "16 stožcev", "20 žog"],
  intervali: "4 × 4 min, 1:30 odmora; skupini se menjata",
  rotacije: "Po seriji šesterica postane peterica + eden iz četverice; vloge se zavrtijo v 3 serijah.",
  potek: [
    "Četverica drži posest v polju 1 proti šesterici.",
    "Ko šesterica odvzame žogo, ima 4 s za podajo v polje 2.",
    "V polju 2 šesterica napada gol proti 5 (en igralec četverice se vrne in brani – 6 : 5).",
    "Zadetek v 12 s od odvzema 2 točki; četverica dobi točko za 8 zaporednih podaj.",
  ],
  izvedba: [
    "Trener pokaže obe polji in pravilo 4 s za izhod.",
    "1. serija: četverica 2 dotika, da je odvzemov dovolj.",
    "2. serija: četverica prosto; trener na glas šteje 4 s po odvzemu.",
    "3. in 4. serija: tekmovanje dveh skupin, točke na tabli.",
    "Po koncu: koliko izhodov je uspelo v 4 s?",
  ],
  pravila: ["Izhod v polje 2 le s podajo, ne z vodenjem čez črto.", "Igralec četverice, ki se vrača, sme braniti šele v polju 2.", "Brez drsnih startov od spredaj ali zadaj."],
  poudarki: ["Prvi pogled po odvzemu naprej.", "Dva igralca takoj v širino polja 2.", "Podaja na tretjega, ki je obrnjen proti golu."],
  napake: [
    { napaka: "Igralec po odvzemu vodi v gnečo in izgubi žogo.", popravek: "Prvi dotik stran od pritiska, podaja ven v 2 dotikih." },
    { napaka: "Šesterica po izhodu napada le z 2 igralcema.", popravek: "Ob podaji v polje 2 vsaj 4 igralci tečejo naprej." },
  ],
  merila: ["≥ 50 % odvzemov z izhodom v 4 s", "≥ 1 zadetek v 12 s na serijo"],
  principi: ["PN3", "PN4", "PN1"],
  progresija: ["Izhod v 3 s; v polju 2 se vrneta 2 igralca (6 : 6)."],
  regresija: ["Izhod v 5 s; v polju 2 brani 4."],
  abc: { A: "Četverica 2 dotika.", B: "Kot zapisano.", C: "Vračata se 2 igralca." },
  povezavaSTekmo: "Prehod obramba → napad 1-4-3-3: osvojitev v sredini in izhod iz cone pritiska na tretjega, preden se nasprotnik reorganizira.",
  diagram: {
    naslov: "6 : 4 v polju 1 → po odvzemu napad 6 : 5 v polju 2",
    sirina: 65, visina: 30,
    cone: [{ x: 1, y: 1, s: 30, v: 28, oznaka: "Polje 1: odvzem" }, { x: 33, y: 1, s: 31, v: 28, oznaka: "Polje 2: napad" }],
    goli: [{ x: 64, y: 15, navpicen: true, velikost: 5 }],
    igralci: [
      ig(63, 15, "GK"),
      ig(8, 8, "B"), ig(8, 22, "B"), ig(22, 8, "B"), ig(22, 22, "B"),
      ig(11, 12, "A"), ig(11, 18, "A"), ig(18, 15, "A"), ig(15, 5, "A"), ig(15, 25, "A"), ig(25, 15, "A"),
      ig(50, 8, "N"), ig(50, 22, "N"), ig(55, 12, "N"), ig(55, 18, "N"), ig(44, 15, "N"),
    ],
    zoge: [{ x: 18.6, y: 15.6 }],
    puscice: [
      { od: { x: 18, y: 15 }, do: { x: 25, y: 15 }, vrsta: "podaja", oznaka: "1" },
      { od: { x: 25, y: 15 }, do: { x: 38, y: 7 }, vrsta: "podaja", oznaka: "izhod v 4 s" },
      { od: { x: 15, y: 5 }, do: { x: 36, y: 5 }, vrsta: "tek" },
      { od: { x: 22, y: 22 }, do: { x: 40, y: 22 }, vrsta: "tek", oznaka: "vrne se" },
    ],
    legenda: ["A = šesterica, B = četverica v posesti, N = peterica v polju 2", "Po odvzemu 4 s za podajo v polje 2", "Eden iz četverice se vrne → 6 : 5"],
  },
};

// ── 4. 3 + 3 : 3 ──
const IGRA_3P3V3: Nova = {
  del: "glavni",
  naslov: "3 + 3 : 3 – posest z zunanjimi in notranjimi igralci, podaja v noge igralcu med linijami in obrat",
  cilj: "Trojica v posesti z 3 zunanjimi igralci išče podajo skozi trojico branilcev do soigralca med linijami, ki se obrne ali odloži tretjemu; po izgubi 5 s protipritiska.",
  kognitivniCilj: "Notranji igralec pred sprejemom pogleda čez ramo: obrat, če je prosto, odložitev, če je pritisk.",
  prostor: "3 kvadrati 16 × 14 m na polovici igrišča 65 × 30 m.",
  igralci: "28 = 3 kvadrati po 9 (3 zunanji + 3 notranji + 3 branilci) + 1 igralec, ki po vsaki seriji zamenja enega v svojem kvadratu. Vratarji s trenerjem vratarjev.",
  zacetniPolozaji: "Zunanji na 3 stranicah kvadrata, notranji in branilci v kvadratu.",
  oprema: ["32 stožcev", "Ovratnice v 3 barvah", "16 žog"],
  intervali: "5 × 2:30 min, 45 s odmora; vloge se zavrtijo po vsaki seriji (zunanji → notranji → branilci)",
  rotacije: "Po vsaki seriji: branilci postanejo zunanji, zunanji notranji, notranji branilci.",
  potek: [
    "Zunanji igrajo med seboj in z notranjimi (zunanji 2 dotika).",
    "Točka: podaja zunanjega skozi branilce notranjemu, ki se obrne in poda zunanjemu na drugi strani.",
    "Branilci po osvojitvi podajo trenerju; trojica ima 5 s protipritiska.",
    "Zmaga trojica z več točkami v seriji.",
  ],
  izvedba: [
    "Trener pokaže točko: zunanji → notranji med linijo → obrat → zunanji na drugi strani.",
    "1. serija: branilci pasivno, da igralci ujamejo vzorec.",
    "2.–4. serija: polni pritisk branilcev; trener šteje točke na glas.",
    "5. serija: notranji največ 2 dotika.",
    "Po koncu: kdaj si se obrnil in kdaj odložil?",
  ],
  pravila: ["Zunanji 2 dotika, notranji prosto (5. serija 2 dotika).", "Branilci ne smejo zapustiti kvadrata.", "Po izgubi 5 s protipritiska."],
  poudarki: ["Odprto telo pri sprejemu med linijama.", "Podaja v sprednjo nogo notranjega.", "Tretji se ponudi takoj, ko notranji sprejme."],
  napake: [
    { napaka: "Notranji stoji v senci branilca in ne dobi žoge.", popravek: "Premakni se v prostor med dvema branilcema – trikotnik z žogo." },
    { napaka: "Obrat proti pritisku in izguba.", popravek: "Pogled čez ramo pred sprejemom; ob pritisku odložitev zunanjemu." },
  ],
  merila: ["≥ 4 točke na trojico v seriji", "≥ 50 % protipritiskov z osvojitvijo v 5 s"],
  principi: ["N4", "N6", "PO2"],
  progresija: ["Notranji 2 dotika; točka le z obratom."],
  regresija: ["Branilci 2 (3 + 3 : 2)."],
  abc: { A: "Branilci pasivno 1 serijo dlje.", B: "Kot zapisano.", C: "Notranji 2 dotika od začetka." },
  povezavaSTekmo: "Igra skozi linije v 1-4-3-3: osmici med linijama, podaja v noge, obrat ali odložitev tretjemu.",
  diagram: {
    naslov: "3 + 3 : 3 – kvadrat 16 × 14 m (prikaz enega od treh kvadratov)",
    sirina: 30, visina: 20,
    cone: [{ x: 7, y: 3, s: 16, v: 14, oznaka: "16 × 14 m" }],
    goli: [],
    igralci: [
      ig(15, 2.5, "N", "Z"), ig(6.5, 10, "N", "Z"), ig(23.5, 10, "N", "Z"),
      ig(12, 7, "A"), ig(18, 9, "A"), ig(15, 14, "A", "med"),
      ig(13, 10, "B"), ig(17, 6, "B"), ig(18, 13, "B"),
    ],
    zoge: [{ x: 7.1, y: 10.6 }],
    puscice: [
      { od: { x: 6.5, y: 10 }, do: { x: 15, y: 14 }, vrsta: "podaja", oznaka: "1 v noge" },
      { od: { x: 15, y: 14 }, do: { x: 23.5, y: 10 }, vrsta: "podaja", oznaka: "2 po obratu" },
    ],
    legenda: ["Z = zunanji (2 dotika), A = notranji, B = branilci", "Točka: zunanji → notranji med linijo → obrat → zunanji na drugi strani", "Po izgubi 5 s protipritiska"],
  },
};

// ── 5. 6 : 0 v drugi coni ──
const GRADNJA_6V0: Nova = {
  del: "glavni",
  naslov: "6 : 0 → 6 : 2 v drugi coni – avtomatizmi podaj od branilcev do osmic in krila (polprostori)",
  cilj: "Šesterica (bočni, štoper, šestica, osmica, krilo, napadalec) brez nasprotnika ponavlja 3 vzorce napredovanja skozi drugo cono, nato proti 2 pasivnima branilcema.",
  kognitivniCilj: "Igralec pred sprejemom ve, katera je naslednja podaja vzorca, in prilagodi telo.",
  prostor: "Polovica igrišča 65 × 30 m razdeljena na 3 cone po 21 m; vzorci od prve do tretje cone, zaključek na gol 5 × 2 m z vratarjem.",
  igralci: "4 skupine po 7 (6 + 1 rezerva, ki menja) na 2 straneh igrišča – 2 skupini hkrati, izmenično. Vratarja v golih na obeh straneh.",
  zacetniPolozaji: "Štoper z žogo v prvi coni, bočni na črti, šestica pred štoperjem, osmica v polprostoru, krilo široko, napadalec v tretji coni.",
  oprema: ["2 gola 5 × 2 m", "12 stožcev za cone", "4 ovratnice", "20 žog"],
  intervali: "3 vzorci × 4 ponovitve brez nasprotnika (6 min) + 2 × 3 min proti 2 pasivnima branilcema",
  rotacije: "Po vsaki ponovitvi igralci zasedejo naslednjo vlogo vzorca (rotacija v smeri urinega kazalca).",
  potek: [
    "Vzorec 1: štoper → šestica → osmica v polprostoru → krilo v globino → predložek napadalcu.",
    "Vzorec 2: štoper → bočni → osmica (odložitev) → šestica → menjava strani.",
    "Vzorec 3: štoper → napadalec v noge → odložitev osmici → podaja za hrbet krilu.",
    "Proti 2 pasivnima branilcema igralci izberejo vzorec glede na postavitev branilcev.",
  ],
  izvedba: [
    "Trener pokaže vse 3 vzorce v hoji (2 min).",
    "Vsak vzorec 4 ponovitve pri polni hitrosti podaj, teki v srednjem tempu.",
    "Nato 2 × 3 min proti 2 pasivnima branilcema – igralci sami izberejo vzorec.",
    "Trener popravlja le kakovost prve podaje in orientacijo telesa.",
    "Zaključek: vsak igralec pove, kateri vzorec je najlažji proti zaprti sredini.",
  ],
  pravila: ["Vsak vzorec se konča z zaključkom ali predložkom.", "Pasivni branilci samo zapirajo linije, ne odvzemajo.", "Podaje po tleh, največ 2 dotika."],
  poudarki: ["Odprto telo proti naslednji podaji.", "Podaja v nogo, ki je dlje od branilca.", "Teki ob pravem času – ne prezgodaj."],
  napake: [
    { napaka: "Igralec sprejme z zaprtim telesom in mora nazaj.", popravek: "Pred sprejemom pogled in pol obrata proti naslednji podaji." },
    { napaka: "Krilo teče v globino, preden osmica sprejme žogo.", popravek: "Tek se začne, ko osmica dvigne glavo." },
  ],
  merila: ["≥ 10 od 12 vzorcev brez napake pri podaji", "Proti branilcem ≥ 3 različni vzorci v seriji"],
  principi: ["N1", "N5", "N2"],
  progresija: ["Branilca aktivna (6 : 2), nato 6 : 3."],
  regresija: ["Samo vzorca 1 in 2."],
  abc: { A: "Vzorca 1 in 2.", B: "Kot zapisano.", C: "Aktivni branilci 6 : 3." },
  povezavaSTekmo: "Gradnja 1-4-3-3 v drugi coni: avtomatizmi podaj skozi polprostor, ki jih na tekmi izberemo glede na nasprotnikovo postavitev.",
  diagram: {
    naslov: "6 : 0 v treh conah – vzorec 1 (štoper → šestica → osmica → krilo → napadalec)",
    sirina: 65, visina: 30,
    cone: [{ x: 1, y: 1, s: 21, v: 28, oznaka: "1. cona" }, { x: 22, y: 1, s: 21, v: 28, oznaka: "2. cona" }, { x: 43, y: 1, s: 21, v: 28, oznaka: "3. cona" }],
    goli: [{ x: 64, y: 15, navpicen: true, velikost: 5 }],
    igralci: [
      ig(63, 15, "GK"), ig(8, 18, "A", "4"), ig(14, 27, "A", "2"), ig(15, 15, "A", "6"), ig(26, 21, "A", "8"), ig(34, 27, "A", "7"), ig(50, 15, "A", "9"),
      ig(30, 14, "N"), ig(38, 20, "N"),
    ],
    zoge: [{ x: 8.6, y: 18.6 }],
    puscice: [
      { od: { x: 8, y: 18 }, do: { x: 15, y: 15 }, vrsta: "podaja", oznaka: "1" },
      { od: { x: 15, y: 15 }, do: { x: 26, y: 21 }, vrsta: "podaja", oznaka: "2" },
      { od: { x: 26, y: 21 }, do: { x: 52, y: 26 }, vrsta: "podaja", oznaka: "3" },
      { od: { x: 34, y: 27 }, do: { x: 52, y: 26 }, vrsta: "tek" },
      { od: { x: 52, y: 26 }, do: { x: 56, y: 15 }, vrsta: "podaja", oznaka: "4" },
    ],
    legenda: ["4 štoper, 2 bočni, 6 šestica, 8 osmica, 7 krilo, 9 napadalec", "N = pasivna branilca v 2. delu vaje", "Vzorca 2 in 3 po enakem zaporedju na drugi strani"],
  },
};

// ── 6. Situacijska tehnika po linijah ──
const TEHNIKA_PO_LINIJAH: Nova = {
  del: "glavni",
  naslov: "Situacijska tehnika po linijah – branilci, vezni, napadalci in veriga štoper–bočni–vezni–krilo–napadalec",
  cilj: "Vsaka linija ponovi tehniko, ki jo na tekmi najpogosteje rabi (branilci: izbijanje z glavo in prva podaja; vezni: sprejem z obratom; napadalci: zaključek po prvem dotiku), nato vse linije povežejo verigo do zaključka.",
  kognitivniCilj: "Igralec ve, katera tehnika je za njegovo vlogo ključna, in jo izvede v situaciji, ne iz mirovanja.",
  prostor: "3 postaje po 20 × 28 m na polovici igrišča 65 × 30 m; veriga čez vse 3 postaje z zaključkom na gol 5 × 2 m.",
  igralci: "Branilci (10) na postaji 1, vezni (9) na postaji 2, napadalci in krila (9) na postaji 3; vratarji v golu na postaji 3 (padci ≤ 10 na vajo).",
  zacetniPolozaji: "Vsaka linija v 2 kolonah na svoji postaji, trener ali pomočnik podaja.",
  oprema: ["Gol 5 × 2 m", "8 stožcev", "4 mala vrata", "24 žog"],
  intervali: "3 × 4 min po postajah (vsaka linija na svoji) + 2 × 3 min veriga čez vse linije",
  rotacije: "Na postajah ni menjave (tehnika vloge); v verigi igralci po vsakem prehodu tečejo na naslednjo vlogo.",
  potek: [
    "Postaja 1 (branilci): izbijanje visoke žoge z glavo v cono (≤ 6 udarcev z glavo na igralca), nato prva podaja po tleh skozi mala vrata.",
    "Postaja 2 (vezni): sprejem podaje od zadaj z obratom proti 2 malima vratoma ob pasivnem branilcu.",
    "Postaja 3 (napadalci): sprejem z boka in zaključek po prvem dotiku, povratna podaja iz osnovne črte.",
    "Veriga: štoper → bočni → vezni (obrat) → krilo → predložek ali podaja napadalcu → zaključek.",
  ],
  izvedba: [
    "Trener razporedi igralce po linijah in pokaže vse 3 postaje.",
    "3 serije po 4 min na postajah; trener in pomočnika popravljata vsak svojo linijo.",
    "2 min za postavitev verige čez vse tri postaje.",
    "2 × 3 min verige; vsak igralec opravi vsaj 4 ponovitve v svoji vlogi.",
    "Kratek pogovor: kaj je tvoja ključna tehnika na tekmi?",
  ],
  pravila: ["Udarci z glavo ≤ 6 na igralca na postaji 1.", "V verigi največ 2 dotika na igralca.", "Vratar ≤ 10 padcev na vajo."],
  poudarki: ["Branilci: izbijanje visoko in široko, nato podaja po tleh.", "Vezni: pogled čez ramo pred sprejemom.", "Napadalci: telo odprto proti golu pred prvim dotikom."],
  napake: [
    { napaka: "Branilec po izbijanju z glavo podaja na slepo.", popravek: "Po doskoku pogled, nato podaja skozi mala vrata." },
    { napaka: "Napadalec sprejme proti osnovni črti in zaključi pozno.", popravek: "Prvi dotik naprej proti golu, zaključek v 2 dotikih." },
  ],
  merila: ["Postaja 3: ≥ 50 % zaključkov v okvir", "Veriga: ≥ 70 % prehodov brez napake"],
  principi: ["N3", "N8", "O6"],
  progresija: ["Pasivni branilec na vsaki postaji postane aktiven."],
  regresija: ["Veriga brez predložka – podaja po tleh napadalcu."],
  abc: { A: "Postaje brez branilca.", B: "Kot zapisano.", C: "Aktiven branilec na vseh postajah." },
  povezavaSTekmo: "Tehnika po vlogah v 1-4-3-3: vsaka linija trenira tisto, kar na tekmi rabi največkrat, nato povezava od štoperja do zaključka.",
  diagram: {
    naslov: "Situacijska tehnika po linijah – 3 postaje in veriga do zaključka",
    sirina: 65, visina: 30,
    cone: [{ x: 1, y: 1, s: 20, v: 28, oznaka: "Branilci" }, { x: 22, y: 1, s: 20, v: 28, oznaka: "Vezni" }, { x: 43, y: 1, s: 21, v: 28, oznaka: "Napadalci" }],
    goli: [{ x: 64, y: 15, navpicen: true, velikost: 5 }, { x: 21, y: 8, navpicen: true, velikost: 2 }, { x: 42, y: 22, navpicen: true, velikost: 2 }],
    igralci: [
      ig(63, 15, "GK"), ig(6, 20, "A", "4"), ig(12, 27, "A", "2"), ig(28, 18, "A", "8"), ig(32, 14, "N"), ig(48, 27, "A", "7"), ig(54, 13, "A", "9"),
      ig(6, 6, "A"), ig(10, 6, "A"), ig(26, 6, "A"), ig(30, 6, "A"),
    ],
    zoge: [{ x: 6.6, y: 20.6 }],
    puscice: [
      { od: { x: 6, y: 20 }, do: { x: 12, y: 27 }, vrsta: "podaja", oznaka: "1" },
      { od: { x: 12, y: 27 }, do: { x: 28, y: 18 }, vrsta: "podaja", oznaka: "2" },
      { od: { x: 28, y: 18 }, do: { x: 48, y: 27 }, vrsta: "podaja", oznaka: "3 po obratu" },
      { od: { x: 48, y: 27 }, do: { x: 56, y: 16 }, vrsta: "podaja", oznaka: "4" },
    ],
    legenda: ["Najprej vsaka linija na svoji postaji (3 × 4 min)", "Nato veriga: štoper → bočni → vezni → krilo → napadalec", "Udarci z glavo ≤ 6 na igralca, vratar ≤ 10 padcev"],
  },
};

// ── 7. Odvzemanje po tleh ──
const ODVZEM_PO_TLEH: Nova = {
  del: "glavni",
  naslov: "Odvzem po tleh – 1v1 branjenje: približanje, bočni položaj, odvzem z nogo in drsni start samo od strani",
  cilj: "Branilec se nosilcu žoge približa hitro in upočasni zadnje 2 m, ga usmeri na šibkejšo nogo in odvzame žogo, ko se ta oddalji od noge; drsni start le od strani in le, ko je žoga dosegljiva.",
  kognitivniCilj: "Branilec ve, kdaj je trenutek za odvzem (žoga daleč od noge, slab dotik) in kdaj samo zapira.",
  prostor: "6 kanalov 10 × 20 m na polovici igrišča 65 × 30 m, na koncu vsakega kanala mala vrata 2 m.",
  igralci: "28 v 6 kanalih po 4–5 igralcev (izmenično napadalec in branilec); vratarji s trenerjem vratarjev.",
  zacetniPolozaji: "Branilec na začetni črti z žogo, napadalec 15 m stran; branilec poda in brani.",
  oprema: ["6 malih vrat 2 m", "24 stožcev", "Ovratnice", "18 žog"],
  intervali: "6 serij po 1:30 min, 1 min odmora; vsak igralec 6–8 dvobojev kot branilec",
  rotacije: "Po vsakem dvoboju menjava vlog; po 3 serijah menjava kanala (drug nasprotnik).",
  potek: [
    "Branilec poda napadalcu in se hitro približa; zadnja 2 m skrajša korak in se postavi bočno.",
    "Napadalec poskuša voditi skozi mala vrata na koncu kanala.",
    "Branilec odvzame žogo z nogo ali jo izbije čez bočno črto; drsni start le od strani.",
    "Osvojitev 2 točki, izbitje 1 točka, zadetek napadalca 1 točka zanj.",
  ],
  izvedba: [
    "Trener v počasnem tempu pokaže približanje, bočni položaj in odvzem.",
    "1. serija: napadalec v hoji z vodenjem, branilec vadi položaj in čas odvzema.",
    "2. serija: polovična hitrost; trener pokaže drsni start od strani na mehki podlagi.",
    "3.–6. serija: polni dvoboji; trener šteje točke in popravlja položaj.",
    "Po koncu: kdaj si odvzel in kdaj si samo zapiral?",
  ],
  pravila: ["Drsni start le od strani, nikoli od spredaj ali zadaj (prekršek = točka napadalcu).", "Branilec ne sme pasti na tla pred napadalcem.", "Dvoboj traja največ 8 s."],
  poudarki: ["Hitro približanje, počasna zadnja 2 m.", "Bočni položaj, usmeri na šibkejšo nogo.", "Odvzem, ko se žoga oddalji od napadalčeve noge."],
  napake: [
    { napaka: "Branilec prileti v polni hitrosti in je preigran z enim dotikom.", popravek: "Zadnja 2 m kratki koraki, težišče nizko." },
    { napaka: "Drsni start od spredaj ali prepozno.", popravek: "Drsni start le od strani, ko je žoga dosegljiva z nogo, sicer ostani na nogah." },
  ],
  merila: ["≥ 40 % dvobojev z osvojitvijo ali izbitjem", "0 drsnih startov od spredaj ali zadaj"],
  principi: ["O6", "O5", "O1"],
  progresija: ["Napadalec ima dva cilja (2 mala vrata) – branilec mora usmeriti."],
  regresija: ["Kanal 8 m širok."],
  abc: { A: "Kanal 8 m.", B: "Kot zapisano.", C: "Dva cilja za napadalca." },
  povezavaSTekmo: "Obramba 1v1 v 1-4-3-3: usmerjanje na bok in odvzem brez prekrška, drsni start samo od strani (varnost U-15).",
  diagram: {
    naslov: "Odvzem po tleh – kanal 10 × 20 m (prikaz 3 od 6 kanalov)",
    sirina: 65, visina: 30,
    cone: [{ x: 2, y: 1, s: 20, v: 9, oznaka: "Kanal 1" }, { x: 2, y: 11, s: 20, v: 9, oznaka: "Kanal 2" }, { x: 2, y: 21, s: 20, v: 8, oznaka: "Kanal 3" }, { x: 35, y: 1, s: 28, v: 28, oznaka: "Kanali 4–6 enako" }],
    goli: [{ x: 22, y: 5.5, navpicen: true, velikost: 2 }, { x: 22, y: 15.5, navpicen: true, velikost: 2 }, { x: 22, y: 25, navpicen: true, velikost: 2 }],
    igralci: [ig(3, 5, "B"), ig(17, 5, "A"), ig(5, 15, "B"), ig(15, 15, "A"), ig(10, 25, "B"), ig(13, 25, "A")],
    zoge: [{ x: 17.6, y: 5.6 }],
    puscice: [
      { od: { x: 3, y: 5 }, do: { x: 17, y: 5 }, vrsta: "podaja", oznaka: "1" },
      { od: { x: 5, y: 15 }, do: { x: 12, y: 14 }, vrsta: "tek", oznaka: "približaj se" },
      { od: { x: 15, y: 15 }, do: { x: 20, y: 17 }, vrsta: "vodenje" },
    ],
    legenda: ["B = branilec poda in brani, A = napadalec vodi na mala vrata", "Zadnja 2 m kratki koraki, bočni položaj", "Drsni start samo od strani"],
  },
};

// ── 8. Igralne situacije za zaključek napada ──
const ZAKLJUCEK_SITUACIJE: Nova = {
  del: "glavni",
  naslov: "Igralne situacije za zaključek napada – 2 : 1, 3 : 2 in 4 : 3 v zadnji tretjini z vratarjem",
  cilj: "V premoči hitro priti do zaključka: odločitev med strelom, podajo prostemu in povratno podajo iz osnovne črte v 8 s.",
  kognitivniCilj: "Nosilec žoge ve: ko branilec pride name, je prost soigralec; ko ostane, streljam ali vodim.",
  prostor: "Zadnja tretjina 30 × 30 m z golom 5 × 2 m in vratarjem; 3 začetna mesta na 30 m (sredina, levo, desno).",
  igralci: "28 v 3 skupinah napadalcev in 1 skupini branilcev (menjava po seriji); 2 vratarja izmenično (≤ 10 padcev na vajo).",
  zacetniPolozaji: "Napadalci na črti 30 m v kolonah, branilci ob golu.",
  oprema: ["Gol 5 × 2 m", "12 stožcev", "24 žog"],
  intervali: "3 serije × 4 min (2 : 1, 3 : 2, 4 : 3), 1 min odmora; vsak igralec 4–6 napadov",
  rotacije: "Po seriji skupina branilcev postane napadalna; napadalci se po napadu vrnejo v drugo kolono.",
  potek: [
    "Trener poda žogo na eno od 3 mest; napadalci napadajo v premoči.",
    "Zaključek v 8 s; branilci po osvojitvi podajo na črto 30 m (1 točka).",
    "Zadetek po povratni podaji iz osnovne črte ali po podaji prostemu šteje 2.",
    "Napad se konča z zaključkom, osvojitvijo ali žogo ven.",
  ],
  izvedba: [
    "Trener pokaže tri rešitve: strel, podaja prostemu, povratna podaja iz osnovne črte.",
    "1. serija 2 : 1 – nosilec napade branilca, odloči se v zadnjih 2 m.",
    "2. serija 3 : 2 – tretji igralec teče na drugo vratnico.",
    "3. serija 4 : 3 – vsaj en tek za hrbet branilcev.",
    "Trener po vsaki seriji pove, katera rešitev je najpogosteje vodila do gola.",
  ],
  pravila: ["Zaključek v 8 s.", "Vratar ≤ 10 padcev na vajo.", "Branilci brez drsnih startov od spredaj ali zadaj."],
  poudarki: ["Napadi branilca, nato podaj.", "Tek na drugo vratnico ob vsakem predložku.", "Strel nizko v daljši kot."],
  napake: [
    { napaka: "Nosilec poda prezgodaj, branilec ostane na sredini.", popravek: "Vodi proti branilcu, dokler se ne odloči; šele nato podaja." },
    { napaka: "Vsi napadalci tečejo na prvo vratnico.", popravek: "En na prvo, en na drugo vratnico, en na rob kazenskega prostora." },
  ],
  merila: ["≥ 40 % napadov z zadetkom", "≥ 70 % napadov z zaključkom v okvir v 8 s"],
  principi: ["N8", "N7", "N3"],
  progresija: ["Branilec se vrača od zadaj (2 : 1 + 1)."],
  regresija: ["Zaključek v 10 s."],
  abc: { A: "Zaključek v 10 s.", B: "Kot zapisano.", C: "Branilec se vrača od zadaj." },
  povezavaSTekmo: "Napad kazenskega prostora 1-4-3-3: hitre odločitve v premoči po prehodu ali preigravanju krila.",
  diagram: {
    naslov: "Igralne situacije za zaključek – 3 : 2 v zadnji tretjini",
    sirina: 65, visina: 30,
    cone: [{ x: 34, y: 1, s: 30, v: 28, oznaka: "Zadnja tretjina 30 × 30 m" }],
    goli: [{ x: 64, y: 15, navpicen: true, velikost: 5 }],
    igralci: [ig(63, 15, "GK"), ig(36, 15, "A"), ig(37, 6, "A"), ig(37, 24, "A"), ig(52, 11, "B"), ig(52, 19, "B"), ig(30, 6, "A"), ig(30, 15, "A"), ig(30, 24, "A")],
    zoge: [{ x: 36.6, y: 15.6 }],
    puscice: [
      { od: { x: 36, y: 15 }, do: { x: 48, y: 15 }, vrsta: "vodenje", oznaka: "napadi" },
      { od: { x: 48, y: 15 }, do: { x: 50, y: 24 }, vrsta: "podaja" },
      { od: { x: 37, y: 24 }, do: { x: 50, y: 24 }, vrsta: "tek" },
      { od: { x: 37, y: 6 }, do: { x: 58, y: 12 }, vrsta: "tek", oznaka: "druga vratnica" },
    ],
    legenda: ["A = napadalci v kolonah na 30 m, B = branilca", "Zaključek v 8 s", "Serije: 2 : 1 → 3 : 2 → 4 : 3"],
  },
};

const VSTAVKI: { id: string; st: number; prej: string; vaja: Nova }[] = [
  { id: "2027-03-23", st: 4, prej: "Rondo 4v2 + 1 med linijama", vaja: IGRA_3P3V3 },
  { id: "2027-03-31", st: 3, prej: "8v8 na 2 velika gola: srednji blok", vaja: IGRA_10V8 },
  { id: "2027-04-13", st: 3, prej: "Pet koridorjev", vaja: GRADNJA_6V0 },
  { id: "2027-04-20", st: 4, prej: "5v5 + 1 s tremi conami", vaja: IGRA_PO_ODVZEMU },
  { id: "2027-04-28", st: 2, prej: "Tehnične postaje po individualnih ciljih", vaja: TEHNIKA_PO_LINIJAH },
  { id: "2027-05-18", st: 5, prej: "1v1 branjenje iz pritiska", vaja: ODVZEM_PO_TLEH },
  { id: "2027-05-19", st: 3, prej: "9v9: visok blok", vaja: IGRA_9V6 },
  { id: "2027-05-25", st: 5, prej: "2v2 + zaključek v kazenskem prostoru", vaja: ZAKLJUCEK_SITUACIJE },
];

export function vstaviIgrePaket2(treningi: Trening[]) {
  for (const x of VSTAVKI) {
    const t = treningi.find((k) => k.id === x.id);
    const i = t?.vaje.findIndex((v) => v.st === x.st) ?? -1;
    if (!t || i < 0) throw new Error(`Igre pomlad: ni vaje ${x.st} v ${x.id}`);
    const stara = t.vaje[i];
    if (!stara.naslov.includes(x.prej)) throw new Error(`Igre pomlad: ${x.id} vaja ${x.st} je »${stara.naslov}«, pričakovano »${x.prej}«`);
    const diagram = structuredClone(x.vaja.diagram!);
    diagram.naslov = `Vaja ${stara.st}: ${diagram.naslov}`;
    t.vaje[i] = { ...x.vaja, diagram, st: stara.st, zacetek: stara.zacetek, konec: stara.konec, del: stara.del ?? "glavni" } as Vaja;
  }
}
