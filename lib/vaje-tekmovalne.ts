// Tekmovalne vaje za spomladanski del 2027 (P1–P12) – izbor iz 22 tem igre 1-4-3-3 proti tri-zadaj,
// posplošen na vsakega nasprotnika (načela: prosti igralec, menjava strani, tretji igralec, 2 proti 1, pritisk, prehod).
// Lastne vaje in diagrami za U-15; racionalnost po naši opredelitvi; brez imen igralcev.
import type { Diagram, Vaja } from "./treningi.ts";
import { P343_VAJE } from "./proti-343.ts";

export const TV_UVOD =
  "Izbor vaj za tekmovalni del: vsaka je vezana na temo tedna v spomladanskem programu (P1–P12) in na dan mikrocikla. Vaje delujejo proti vsakemu sistemu nasprotnika – učijo načela (prosti igralec, menjava strani, tretji igralec, 2 proti 1, pritisk, prehod). Proti nasprotniku s tremi zadaj jih uporabiš v celoti, proti štirim zadaj zamenjaš le položaj rdečih.";

export const TV_PRAVILA: string[] = [
  "Ena vaja = glavni problem treninga; pred njo aktivacija s pogledom pred sprejemom (8–10′), po njej igra s točkovanjem teme.",
  "MD-4 in MD-3: vaja v polni dozi. MD-1: le kratka različica (2 × 3′) ali nič – svežina pred tekmo.",
  "Pri 36 igralcih na treningu vaje tečejo v 2 skupinah vzporedno (vsaka na polovici igrišča) ali na 3 postajah po 12.",
  "Številke igralcev so za 14–18 igralcev + vratarja; pri manj igralcih zmanjšaj prostor za ~10 % na igralca manj ali odvzemi enega rdečega.",
  "Merilo iz vaje šteješ tudi na tekmi tistega tedna – tako vidiš prenos.",
  "Racionalnost: pogled pred sprejemom, 2 dotika, pod pritiskom povratna, širina, globina ali dvojna. Izjemi: 1 proti 1 krila v zadnji tretjini in vodenje prostega branilca v prazen prostor.",
];

// ---------- P2 · Gor–nazaj–skozi ----------
const dGNS: Diagram = {
  naslov: "Polje 40 × 42 m · 6, 2 × 8, 9, 2 krili proti 2 veznima in 3 branilcem · 2 vrata za prodor desno",
  sirina: 44,
  visina: 46,
  cone: [{ x: 2, y: 2, s: 40, v: 42 }],
  goli: [
    { x: 42, y: 13, navpicen: true, velikost: 3 },
    { x: 42, y: 33, navpicen: true, velikost: 3 },
    { x: 2, y: 14, navpicen: true, velikost: 2 },
    { x: 2, y: 32, navpicen: true, velikost: 2 },
  ],
  zoge: [{ x: 10.9, y: 23.7 }],
  igralci: [
    { x: 10, y: 23, ekipa: "A", oznaka: "6" },
    { x: 24, y: 11, ekipa: "A", oznaka: "8" },
    { x: 24, y: 35, ekipa: "A", oznaka: "8" },
    { x: 32, y: 23, ekipa: "A", oznaka: "9" },
    { x: 35, y: 4.5, ekipa: "A", oznaka: "7" },
    { x: 35, y: 41.5, ekipa: "A", oznaka: "11" },
    { x: 18, y: 18, ekipa: "B" },
    { x: 18, y: 28, ekipa: "B" },
    { x: 38, y: 14, ekipa: "B" },
    { x: 38, y: 23, ekipa: "B" },
    { x: 38, y: 32, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 10.8, y: 23 }, do: { x: 31, y: 23 }, vrsta: "podaja", oznaka: "gor" },
    { od: { x: 31.4, y: 22.2 }, do: { x: 24.8, y: 12 }, vrsta: "podaja", oznaka: "nazaj" },
    { od: { x: 24.8, y: 10.6 }, do: { x: 39.5, y: 8 }, vrsta: "podaja", oznaka: "skozi" },
    { od: { x: 35.6, y: 5 }, do: { x: 39.5, y: 7.4 }, vrsta: "tek" },
  ],
  legenda: [
    "6 poda v 9 (gor), 9 odloži osmici z 1–2 dotikoma (nazaj), osmica poda skozi za krilo (skozi)",
    "Točka: prodor skozi vrata desno; rdeči po osvojitvi napadajo dvoje mala vrata levo",
    "Tretji igralec (krilo ali druga osmica) steče, ko 9 sprejme – ne šele po odlaganju",
  ],
};

const VAJA_GNS: Vaja = {
  st: 1,
  naslov: "Gor–nazaj–skozi prek devetke in osmice",
  del: "glavni",
  zacetek: "0′",
  konec: "16′",
  cilj: "S podajo v 9 izvleči branilca ali veznega, z odlaganjem igrati osmico in s tretjim igralcem prodreti skozi nastali prostor.",
  kognitivniCilj: "9 pred sprejemom vidi, kje je podpora; osmica pred odlaganjem že ve, kam bo šla podaja skozi; tretji igralec prepozna trenutek teka.",
  zacetniPolozaji: "6 z žogo pri levih vratih; osmici v polprostorih, 9 pred srednjim rdečim branilcem, krili široko.",
  vloge: "6: podaja gor. 9: zaščiti in odloži. Osmica: igra skozi. Krilo ali druga osmica: tek v globino.",
  prostor: "40 × 42 m; dvoje vrat (3 m) na desni za prodor, dvoje malih vrat (2 m) na levi za rdeče.",
  igralci: "6 modrih (6, 8, 8, 9, 7, 11) proti 5 rdečim (2 vezna, 3 branilci); rezerve menjajo po seriji.",
  oprema: ["4 vrata ali stožci", "Žoge pri 6", "Majice 2 barv"],
  intervali: "4 × 3′ / 1′ odmor.",
  rotacije: "Osmici zamenjata stran po seriji; 9 se menja vsako drugo serijo.",
  potek: [
    "6 začne s podajo v 9 ali osmico.",
    "9 sprejme s podporo in odloži; osmica z 1–2 dotikoma poda skozi.",
    "Krilo ali druga osmica steče v prostor, ki ga je izpraznil izvlečeni branilec.",
    "Prodor skozi vrata = 1 točka; po vzorcu gor–nazaj–skozi = 2 točki.",
    "Ob izgubi rdeči napadajo mala vrata levo (6 se vrne).",
  ],
  pravila: [
    "9 sprejema samo s podporo pod seboj – sicer povratna na 6.",
    "Odlaganje največ 2 dotika.",
    "Tretji igralec steče ob sprejemu 9, ne po odlaganju.",
  ],
  poudarki: ["»Podpora pod žogo!«", "»Poglej, preden pride!« – 9 in osmica.", "»Teci v prostor, ne k žogi.«"],
  principi: ["N3", "N4", "N6"],
  progresija: ["Rdeči vezna smeta prestrezati odlaganje.", "En dotik za odlaganje 9."],
  regresija: ["Rdeča vezna pasivna (samo zapirata koridor).", "Brez enega rdečega branilca."],
  napake: [
    { napaka: "Osmica čaka ob žogi in steče šele po podaji v 9.", popravek: "Začni gibanje ob podaji v 9 – ko 9 sprejme, si že pod njim." },
    { napaka: "Podaja skozi v noge namesto v prostor.", popravek: "Podaj v prostor pred tekača, 2 m pred njim." },
  ],
  abc: { A: "1 dotik za 9, aktivna rdeča vezna.", B: "Osnovna oblika.", C: "Pasivna vezna, 3 dotiki." },
  merila: ["Izvedeni vzorci gor–nazaj–skozi / poskusi (cilj ≥ 40 %).", "Izgube po podaji v 9 (cilj ≤ 2 na serijo)."],
  povezavaSTekmo: "P2: sprejemi med linijami z obratom naprej – vzorec gor–nazaj–skozi je najhitrejša pot skozi sredino.",
  diagram: dGNS,
};

// ---------- P3 · Hiter izhod po osvojitvi ----------
const dIzhodOsv: Diagram = {
  naslov: "Polje 55 × 52 m · modri po osvojitvi globoko → 10 s za prodor skozi vrata na sredini desno",
  sirina: 59,
  visina: 56,
  cone: [
    { x: 2, y: 2, s: 55, v: 52 },
    { x: 30, y: 2, s: 0.4, v: 52 },
  ],
  goli: [
    { x: 2, y: 28, navpicen: true, velikost: 6 },
    { x: 57, y: 17, navpicen: true, velikost: 4 },
    { x: 57, y: 39, navpicen: true, velikost: 4 },
  ],
  zoge: [{ x: 19.9, y: 28.7 }],
  igralci: [
    { x: 4, y: 28, ekipa: "GK", oznaka: "1" },
    { x: 12, y: 8, ekipa: "A", oznaka: "3" },
    { x: 11, y: 20, ekipa: "A", oznaka: "4" },
    { x: 11, y: 36, ekipa: "A", oznaka: "5" },
    { x: 12, y: 48, ekipa: "A", oznaka: "2" },
    { x: 19, y: 28, ekipa: "A", oznaka: "6" },
    { x: 27, y: 15, ekipa: "A", oznaka: "8" },
    { x: 27, y: 41, ekipa: "A", oznaka: "8" },
    { x: 41, y: 28, ekipa: "A", oznaka: "9" },
    { x: 17, y: 13, ekipa: "B" },
    { x: 15, y: 31, ekipa: "B" },
    { x: 17, y: 44, ekipa: "B" },
    { x: 23, y: 24, ekipa: "B" },
    { x: 39, y: 41, ekipa: "B" },
    { x: 33, y: 6, ekipa: "B" },
    { x: 33, y: 50, ekipa: "B" },
    { x: 48, y: 28, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 19.8, y: 28.8 }, do: { x: 26.4, y: 40.2 }, vrsta: "podaja", oznaka: "stran od pritiska" },
    { od: { x: 27.6, y: 40.4 }, do: { x: 40.4, y: 28.8 }, vrsta: "podaja" },
    { od: { x: 27.6, y: 15 }, do: { x: 38, y: 16 }, vrsta: "tek" },
  ],
  legenda: [
    "Rdeči napadajo naš gol; ko modri osvojijo žogo, imajo 10 s za prodor skozi vrata desno ali čez srednjo črto s podajo",
    "Prva podaja stran od pritiska (povratna, širina, globina ali dvojna) – brez driblinga v gneči",
    "Osmica pod žogo za varno prvo podajo; 9 in druga osmica ponudita globino",
  ],
};

const VAJA_IZHOD_OSV: Vaja = {
  st: 2,
  naslov: "Hiter izhod po osvojeni žogi globoko",
  del: "glavni",
  zacetek: "0′",
  konec: "16′",
  cilj: "Po osvojitvi v lastni tretjini prva podaja stran od pritiska in hiter prenos čez sredino – ali varovanje posesti, ko izhoda ni.",
  kognitivniCilj: "Pogled pred osvojitvijo: kje je pritisk in kje prost soigralec. Odločitev: hitro naprej ali zavaruj.",
  zacetniPolozaji: "Rdeči začnejo napad s sredine proti našemu golu; modri branijo v bloku.",
  vloge: "Osvajalec: prva podaja stran od pritiska. 6 in osmica: pod žogo za varno podajo. 9 in druga osmica: globina.",
  prostor: "55 × 52 m; velik gol z vratarjem levo, dvoje vrat (4 m) desno.",
  igralci: "Vratar + 8 modrih (4 branilci, 6, 8, 8, 9) proti 8 rdečim (3 spredaj, 2 vezna, 2 wingbacka, 1 branilec).",
  oprema: ["Velik gol", "2 vrata (stožci)", "Žoge pri trenerju na sredini", "Majice"],
  intervali: "4 × 4′ / 1,5′ odmor.",
  rotacije: "Branilci se menjajo s 6 po dveh serijah; rdeči 3 spredaj vsako serijo.",
  potek: [
    "Trener poda rdečim, ki napadajo naš gol.",
    "Ko modri osvojijo žogo, glasno »Gremo!« – začne teči 10 s.",
    "Prodor skozi desna vrata v 10 s = 2 točki; če ni mogoče, 5 podaj in ohranjena posest = 1 točka.",
    "Rdeči po izgubi takoj protipritisk 5 s.",
  ],
  pravila: [
    "Prva podaja ne sme iti nazaj v isti koridor, kjer je pritisk.",
    "Dribling v gneči po osvojitvi – žoga rdečim.",
    "Gol rdečih = 1 točka.",
  ],
  poudarki: ["»Poglej, preden osvojiš!«", "»Prva podaja stran od pritiska.«", "»Naprej, če je prostor; sicer zavaruj.«"],
  principi: ["PN1", "PN2", "N6"],
  progresija: ["Rdeči protipritisk 8 s.", "Prodor v 8 s namesto 10."],
  regresija: ["Rdeči brez protipritiska.", "Omejitev 3 dotikov namesto 2."],
  napake: [
    { napaka: "Osvajalec vodi v protipritisk.", popravek: "Pred osvojitvijo poglej – prva podaja povratna ali v širino." },
    { napaka: "Vsi tečejo naprej, nihče ni pod žogo.", popravek: "Ena osmica ali 6 vedno ostane pod žogo kot varna podaja." },
  ],
  abc: { A: "Prodor v 8 s, rdeči protipritisk 8 s.", B: "Osnovna oblika.", C: "Brez protipritiska, 3 dotiki." },
  merila: ["Izhodi čez sredino v 10 s / osvojitve (cilj ≥ 50 %).", "Izgube v prvih 2 podajah po osvojitvi (cilj ≤ 1 na serijo)."],
  povezavaSTekmo: "P3: protinapadi z zaključkom v 10 s – vse se začne s pravo prvo podajo po osvojitvi.",
  diagram: dIzhodOsv,
};

// ---------- P4 · 2 proti 1 v širini ----------
const dSirina: Diagram = {
  naslov: "Bočni koridor 35 × 28 m + kazenski prostor · 8, bočni, krilo, 9 proti wingbacku, branilcu in veznemu",
  sirina: 39,
  visina: 32,
  cone: [
    { x: 2, y: 2, s: 35, v: 28 },
    { x: 2, y: 2, s: 35, v: 11, oznaka: "koridor" },
  ],
  goli: [{ x: 37, y: 23, navpicen: true, velikost: 6 }],
  zoge: [{ x: 8.9, y: 20.7 }],
  igralci: [
    { x: 8, y: 20, ekipa: "A", oznaka: "8" },
    { x: 11, y: 12, ekipa: "A", oznaka: "2" },
    { x: 21, y: 4, ekipa: "A", oznaka: "7" },
    { x: 29, y: 25, ekipa: "A", oznaka: "9" },
    { x: 25, y: 4.5, ekipa: "B", oznaka: "WB" },
    { x: 32, y: 19, ekipa: "B" },
    { x: 17, y: 16, ekipa: "B" },
    { x: 35.5, y: 23, ekipa: "GK" },
  ],
  puscice: [
    { od: { x: 8.6, y: 19.5 }, do: { x: 20.4, y: 4.8 }, vrsta: "podaja" },
    { od: { x: 11.8, y: 12 }, do: { x: 29.4, y: 12 }, vrsta: "tek", oznaka: "v polprostor" },
    { od: { x: 21.6, y: 4.6 }, do: { x: 29.2, y: 11.2 }, vrsta: "podaja" },
    { od: { x: 29.8, y: 12.8 }, do: { x: 29.2, y: 23.8 }, vrsta: "podaja", oznaka: "nazaj" },
  ],
  legenda: [
    "8 poda krilu; če wingback stopi na krilo, bočni steče v polprostor za njegov hrbet",
    "Če wingback ostane, krilo sprejme naprej in napade 1 proti 1",
    "Zaključek: podaja nazaj ali predložek po tleh na 9 (in drugo osmico, ko je v igri)",
  ],
};

const VAJA_SIRINA: Vaja = {
  st: 3,
  naslov: "2 proti 1 v širini – bočni in krilo proti wingbacku",
  del: "glavni",
  zacetek: "0′",
  konec: "16′",
  cilj: "Z različnima višinama bočnega in krila ustvariti dilemo branilcu ob črti in prodreti do podaje nazaj ali predložka.",
  kognitivniCilj: "Bočni in krilo bereta prvi korak branilca: stopi ven → tek za hrbet; ostane → 1 proti 1 ali podaja v polprostor.",
  zacetniPolozaji: "8 z žogo v sredini, bočni nižje, krilo visoko ob črti, 9 v kazenskem prostoru.",
  vloge: "8: podaja v širino in podpora. Krilo: drži širino. Bočni: tek v polprostor ali za hrbet. 9: napad prve vratnice.",
  prostor: "Bočni koridor 35 × 11 m in kazenski prostor (skupaj 35 × 28 m); velik gol z vratarjem. Postaja na obeh straneh igrišča.",
  igralci: "Na postajo 4 modri (8, bočni, krilo, 9) proti 3 rdečim (wingback/bočni, centralni branilec, vezni) + vratar; 2 postaji hkrati.",
  oprema: ["Velik gol", "Stožci za koridor", "Žoge pri 8", "Majice"],
  intervali: "3 × 4′ / 1′ odmor; ponovitve na 20–30 s.",
  rotacije: "Bočni ↔ krilo vsako serijo; postaji zamenjata stran (leva/desna).",
  potek: [
    "8 poda krilu ali bočnemu.",
    "Rdeči wingback se odloči: stopi na krilo ali ostane.",
    "Modri odgovorita: tek za hrbet / 1 proti 1 / podaja v polprostor.",
    "Zaključek s podajo nazaj ali predložkom po tleh – gol po prodoru 2 proti 1 šteje dvojno.",
  ],
  pravila: [
    "Bočni in krilo nikoli na isti višini.",
    "Pod pritiskom ob črti dvojna ali povratna podaja – ne dribling v dva nasprotnika.",
    "Predložek po tleh ali podaja nazaj, ko je kazenski prostor poln.",
  ],
  poudarki: ["»Različni višini!«", "»Odloči po prvem koraku branilca.«", "»Predložek glede na položaj 9.«"],
  principi: ["N5", "N7", "N8"],
  progresija: ["Vezni rdečih sme pomagati wingbacku (2 proti 2).", "Zaključek v 8 s od prve podaje."],
  regresija: ["Wingback pasiven (samo stoji).", "Brez centralnega branilca rdečih."],
  napake: [
    { napaka: "Bočni steče prezgodaj in zapre prostor krilu.", popravek: "Počakaj na sprejem krila; teci, ko branilec naredi prvi korak." },
    { napaka: "Predložek brez pogleda.", popravek: "Glava gor pred zadnjim dotikom – kje je 9?" },
  ],
  abc: { A: "2 proti 2 z veznim, zaključek v 8 s.", B: "Osnovna oblika.", C: "Pasiven wingback." },
  merila: ["Prodori do osnovne črte ali polprostora / poskusi (cilj ≥ 50 %).", "Predložki/podaje nazaj, ki dosežejo soigralca."],
  povezavaSTekmo: "P4: prodori do osnovne črte in vrnjene podaje (cilj ≥ 6 na tekmo).",
  diagram: dSirina,
};

// ---------- P5 · Menjava strani prek šestice ----------
const dMenjava: Diagram = {
  naslov: "Polje 48 × 55 m v 3 koridorjih · 8 modrih proti 6 rdečim · prodor skozi vrata na prosti strani",
  sirina: 52,
  visina: 59,
  cone: [
    { x: 2, y: 2, s: 48, v: 55 },
    { x: 2, y: 2, s: 48, v: 17, oznaka: "koridor" },
    { x: 2, y: 40, s: 48, v: 17, oznaka: "koridor" },
  ],
  goli: [
    { x: 50, y: 10, navpicen: true, velikost: 4 },
    { x: 50, y: 49, navpicen: true, velikost: 4 },
  ],
  zoge: [{ x: 14.9, y: 8.7 }],
  igralci: [
    { x: 14, y: 8, ekipa: "A", oznaka: "3" },
    { x: 8, y: 23, ekipa: "A", oznaka: "4" },
    { x: 8, y: 37, ekipa: "A", oznaka: "5" },
    { x: 14, y: 52, ekipa: "A", oznaka: "2" },
    { x: 18, y: 30, ekipa: "A", oznaka: "6" },
    { x: 29, y: 20, ekipa: "A", oznaka: "8" },
    { x: 29, y: 40, ekipa: "A", oznaka: "8" },
    { x: 41, y: 53, ekipa: "A", oznaka: "7" },
    { x: 21, y: 9, ekipa: "B" },
    { x: 14, y: 17, ekipa: "B" },
    { x: 24, y: 24, ekipa: "B" },
    { x: 33, y: 13, ekipa: "B" },
    { x: 36, y: 28, ekipa: "B" },
    { x: 40, y: 6, ekipa: "B", oznaka: "WB" },
  ],
  puscice: [
    { od: { x: 13.6, y: 8.8 }, do: { x: 8.6, y: 22.2 }, vrsta: "podaja" },
    { od: { x: 8.8, y: 23.4 }, do: { x: 17.2, y: 29.6 }, vrsta: "podaja" },
    { od: { x: 18.6, y: 30.6 }, do: { x: 28.2, y: 39.6 }, vrsta: "podaja" },
    { od: { x: 29.6, y: 40.6 }, do: { x: 40.4, y: 52.4 }, vrsta: "podaja", oznaka: "prosta stran" },
  ],
  legenda: [
    "Modri privabijo rdeče na eno stran, nato z največ 3 podajami prenesejo žogo na prosto stran",
    "Sprejemnik na prosti strani napade prostor: prodor skozi vrata (2 točki) ali podaja med linije (1 točka)",
    "Rdeči po osvojitvi napadajo kateri koli rob na levi strani (vodenje čez črto)",
  ],
};

const VAJA_MENJAVA: Vaja = {
  st: 4,
  naslov: "Menjava strani prek šestice – prenos na prosto stran",
  del: "glavni",
  zacetek: "0′",
  konec: "16′",
  cilj: "Privabiti blok na eno stran in z največ tremi podajami prenesti žogo na prosto stran, preden se blok premakne.",
  kognitivniCilj: "Sprejemnik na prosti strani pregleda prostor pred prenosom; 6 sprejme z odprtim telesom in že ve, kje je prosta stran.",
  zacetniPolozaji: "Žoga pri bočnem na eni strani; rdeči premaknjeni na stran žoge; krilo na prosti strani široko.",
  vloge: "6: os menjave. Centralna branilca: povezava. Osmica in krilo na prosti strani: sprejem naprej in napad.",
  prostor: "48 × 55 m, trije navpični koridorji (17 + 21 + 17 m); dvoje vrat (4 m) na desni v bočnih koridorjih.",
  igralci: "8 modrih (4 branilci, 6, 8, 8, krilo) proti 6 rdečim (3 spredaj, 2 vezna, wingback).",
  oprema: ["Stožci za koridorje", "2 vrata", "Žoge pri bočnih", "Majice"],
  intervali: "4 × 3,5′ / 1′ odmor.",
  rotacije: "Krilo zamenja stran po seriji; osmici menjata vlogi s 6.",
  potek: [
    "Igra se začne pri bočnem na strani rdečih.",
    "Modri s kratkimi podajami privabijo rdeče.",
    "Prenos na prosto stran v največ 3 podajah (prek 6 ali centralnih branilcev).",
    "Sprejemnik napade: prodor skozi vrata = 2 točki, podaja med linije = 1 točka.",
  ],
  pravila: [
    "Menjava velja le v največ 3 podajah od zadnjega sprejema na strani žoge.",
    "6 sprejema z odprtim telesom; če je zaprta – povratna ali druga osmica.",
    "Krilo na prosti strani ne sme v sredino pred prenosom (drži širino).",
  ],
  poudarki: ["»Privabi, da premakneš blok.«", "»Hitrost podaje je del taktike.«", "»Prosti sprejme naprej.«", "Klica za zamenjavo smeri: »Sredina!« – prek šestice; »Okrog!« – ko je šestica zaprta, prek centralnih branilcev."],
  principi: ["N5", "N6", "N2"],
  progresija: ["Rdeči dodajo drugega wingbacka.", "6 in osmici največ 2 dotika."],
  regresija: ["Rdeči brez wingbacka.", "Menjava v 4 podajah."],
  napake: [
    { napaka: "Menjava s počasnimi podajami vstran – blok se premakne.", popravek: "Ostre podaje po tleh, 6 ali osmica med linijami kot bližnjica." },
    { napaka: "Krilo pride navznoter prezgodaj.", popravek: "Drži širino do prenosa; v sredino šele z žogo." },
  ],
  abc: { A: "2 wingbacka, 2 dotika za 6 in osmici.", B: "Osnovna oblika.", C: "Brez wingbacka, 4 podaje." },
  merila: ["Menjave strani, po katerih sprejemnik v 5 s prodre ali poda med linije.", "Število podaj za menjavo (cilj ≤ 3)."],
  povezavaSTekmo: "P5: širina in globina – prosta stran obstaja vedno, če jo dosežemo, preden se blok premakne.",
  diagram: dMenjava,
};

// ---------- P6 · Protinapad prek devetke ----------
const dProtinapad: Diagram = {
  naslov: "Polje 60 × 52 m · osvojitev v sredini → podaja v 9 → odlaganje → krili v globino · zaključek v 12 s",
  sirina: 64,
  visina: 56,
  cone: [{ x: 2, y: 2, s: 60, v: 52 }],
  goli: [{ x: 62, y: 28, navpicen: true, velikost: 6 }],
  zoge: [{ x: 22.9, y: 28.7 }],
  igralci: [
    { x: 22, y: 28, ekipa: "A", oznaka: "6" },
    { x: 31, y: 33, ekipa: "A", oznaka: "8" },
    { x: 40, y: 26, ekipa: "A", oznaka: "9" },
    { x: 38, y: 10, ekipa: "A", oznaka: "11" },
    { x: 38, y: 46, ekipa: "A", oznaka: "7" },
    { x: 26, y: 18, ekipa: "B" },
    { x: 25, y: 39, ekipa: "B" },
    { x: 46, y: 15, ekipa: "B" },
    { x: 47, y: 28, ekipa: "B" },
    { x: 46, y: 41, ekipa: "B" },
    { x: 60.5, y: 28, ekipa: "GK" },
  ],
  puscice: [
    { od: { x: 23, y: 27.8 }, do: { x: 38.8, y: 26.2 }, vrsta: "podaja", oznaka: "v 9" },
    { od: { x: 39.6, y: 27 }, do: { x: 31.8, y: 32 }, vrsta: "podaja", oznaka: "odloži" },
    { od: { x: 38.8, y: 9.6 }, do: { x: 54, y: 7.5 }, vrsta: "tek" },
    { od: { x: 38.8, y: 46.4 }, do: { x: 54, y: 48.5 }, vrsta: "tek" },
  ],
  legenda: [
    "Trener poda rdečim v sredini; ob osvojitvi modri v 12 s zaključijo",
    "9 sprejme ali veže branilca in odloži osmici; krili tečeta v globino ob zunanjih branilcih",
    "Gol po podaji v 9 in odlaganju šteje dvojno",
  ],
};

const VAJA_PROTINAPAD: Vaja = {
  st: 5,
  naslov: "Protinapad prek devetke – odlaganje in globina kril",
  del: "glavni",
  zacetek: "0′",
  konec: "16′",
  cilj: "Po osvojitvi v sredini s podajo v 9 vezati branilca, z odlaganjem odpreti igro in s kriloma napasti prostor ob zunanjih branilcih.",
  kognitivniCilj: "9 pred sprejemom pregleda podporo in branilca; krili prepoznata, kdaj teči (ob odlaganju, ne ob podaji v 9).",
  zacetniPolozaji: "Modri v sredini po osvojitvi; rdeča zadnja linija (3) ostane, njena vezna sta premagana za žogo.",
  vloge: "6: prva podaja v 9. 9: veže in odloži. 8: podpora pod 9 in podaja v globino. Krili: teki v globino.",
  prostor: "60 × 52 m; velik gol z vratarjem desno.",
  igralci: "5 modrih (6, 8, 9, 2 krili) proti 5 rdečim (2 vezna, 3 branilci) + vratar; čakajoče skupine ob strani (3 skupine).",
  oprema: ["Velik gol", "Žoge pri trenerju", "Stožci za začetek", "Majice"],
  intervali: "3 serije × 6 ponovitev / 2′ odmor; ponovitev ~12 s, odmor 40–60 s.",
  rotacije: "Skupine se menjajo po vsaki ponovitvi; 9 vsako serijo.",
  potek: [
    "Trener poda rdečemu veznemu; modri ga takoj odvzamejo (ali trener poda neposredno 6).",
    "6 poda v 9 ali v prostor za krilo glede na položaj branilcev.",
    "9 odloži osmici; krili tečeta v globino; zaključek v 12 s.",
  ],
  pravila: [
    "9 ne dribla s hrbtom proti golu pod pritiskom.",
    "Podpora pride pod žogo; krili tečeta v globino na obeh straneh.",
    "Gol po 9 + odlaganju = 2 točki.",
  ],
  poudarki: ["»9 veže branilca!«", "»Odlaganje sproži tek kril.«", "»Tretji igralec prodre, ne čaka.«"],
  principi: ["PN1", "PN2", "PN4"],
  progresija: ["Rdeči vezna se vračata (protinapad 5 proti 5).", "Zaključek v 10 s."],
  regresija: ["Rdeči branilci pasivni do prve podaje.", "Krilo sme dobiti podajo v prostor brez 9."],
  napake: [
    { napaka: "Krili stečeta prepozno.", popravek: "Tek ob podaji v 9 – ne čakaj odlaganja." },
    { napaka: "Osmica predaleč za odlaganje.", popravek: "Podpora 6–10 m pod 9, pred izvedbo podaje." },
  ],
  abc: { A: "Vračajoča se rdeča vezna, 10 s.", B: "Osnovna oblika.", C: "Pasivni branilci." },
  merila: ["Protinapadi s strelom / ponovitve (cilj ≥ 50 %).", "Uspešna odlaganja 9 pod pritiskom."],
  povezavaSTekmo: "P6: vključevanje v protinapad – 9 je opornica, krili sta hitrost.",
  diagram: dProtinapad,
};

// ---------- P8 · Hiter napad, preden se obramba postavi ----------
const dHiterNapad: Diagram = {
  naslov: "Polje 65 × 55 m · osvojitev, ko sta bočna rdečih visoko → podaja v prostor za njuna hrbta · 10 s",
  sirina: 69,
  visina: 59,
  cone: [{ x: 2, y: 2, s: 65, v: 55 }],
  goli: [
    { x: 67, y: 30, navpicen: true, velikost: 6 },
    { x: 2, y: 30, navpicen: true, velikost: 6 },
  ],
  zoge: [{ x: 26.9, y: 15.7 }],
  igralci: [
    { x: 4, y: 30, ekipa: "GK" },
    { x: 26, y: 15, ekipa: "A", oznaka: "8" },
    { x: 18, y: 34, ekipa: "A", oznaka: "6" },
    { x: 32, y: 40, ekipa: "A", oznaka: "8" },
    { x: 40, y: 29, ekipa: "A", oznaka: "9" },
    { x: 34, y: 5, ekipa: "A", oznaka: "11" },
    { x: 37, y: 52, ekipa: "A", oznaka: "7" },
    { x: 22, y: 7, ekipa: "B", oznaka: "WB" },
    { x: 24, y: 52, ekipa: "B", oznaka: "WB" },
    { x: 26, y: 25, ekipa: "B" },
    { x: 24, y: 40, ekipa: "B" },
    { x: 51, y: 18, ekipa: "B" },
    { x: 52, y: 30, ekipa: "B" },
    { x: 51, y: 42, ekipa: "B" },
    { x: 65.5, y: 30, ekipa: "GK" },
  ],
  puscice: [
    { od: { x: 26.8, y: 14.6 }, do: { x: 47, y: 7 }, vrsta: "podaja", oznaka: "v prostor" },
    { od: { x: 34.8, y: 5 }, do: { x: 45.5, y: 5.8 }, vrsta: "tek" },
    { od: { x: 40.8, y: 28.6 }, do: { x: 51, y: 24 }, vrsta: "tek", oznaka: "prva cona" },
  ],
  legenda: [
    "Rdeči napadajo z visokima bočnima; ob osvojitvi imajo modri 10 s za strel",
    "Prvi pogled za bočnega rdečih: podaja v prostor za njegov hrbet ali med branilca",
    "Po 10 s velja običajen gol – ekipa mora prepoznati trenutek za zavarovanje",
  ],
};

const VAJA_HITER_NAPAD: Vaja = {
  st: 6,
  naslov: "Hiter napad, preden se obramba postavi",
  del: "glavni",
  zacetek: "0′",
  konec: "18′",
  cilj: "V prvih sekundah po osvojitvi napasti prostor za visokima bočnima nasprotnika ali med branilci; če prostor izgine, zavarovati posest.",
  kognitivniCilj: "Prvi pogled za bočnega nasprotnika; odločitev v 2 s: napad v prostor ali zavarovanje (»Gremo!« / »Imamo!«).",
  zacetniPolozaji: "Rdeči v napadu z visokima bočnima; modri v srednjem bloku.",
  vloge: "Osvajalec: prvi pogled naprej. Krilo: tek za hrbet bočnega. 9: napad prve cone. 6 in druga osmica: zavarovanje.",
  prostor: "65 × 55 m; dva velika gola z vratarjema.",
  igralci: "Vratar + 6 modrih (6, 8, 8, 9, 2 krili) proti 7 rdečim (2 bočna, 2 vezna, 3 branilci) + vratar; pri več igralcih 8 proti 8 z bočnima.",
  oprema: ["2 velika gola", "Žoge pri obeh vratarjih", "Majice"],
  intervali: "3 × 5′ / 2′ odmor.",
  rotacije: "Krili zamenjata stran; skupini (napad/obramba) po seriji.",
  potek: [
    "Rdeči gradijo napad z visokima bočnima.",
    "Ob osvojitvi modri iščejo prostor za bočnim ali med branilcema.",
    "Strel v 10 s = gol šteje dvojno; po 10 s običajen gol.",
    "Rdeči po izgubi takoj protipritisk.",
  ],
  pravila: [
    "Največ 3 dotiki v prehodu.",
    "Pod pritiskom racionalna podaja – ne dribling v trojko.",
    "Če prednosti ni – povratna podaja in organiziran napad (brez kazni).",
  ],
  poudarki: ["»Prvi pogled za bočnega!«", "»Podaja v prostor, tek v prostor.«", "»Ni prednosti – zavaruj.«"],
  principi: ["PN1", "PN2", "PN3"],
  progresija: ["Bočna rdečih se smeta vrniti po 3 s.", "Strel v 8 s."],
  regresija: ["Bočna se ne vračata 5 s.", "Dodaten modri joker v sredini."],
  napake: [
    { napaka: "Ekipa sili naprej v zaprto trojko.", popravek: "Ko ni prostora – povratna in organiziran napad." },
    { napaka: "Krilo čaka ob črti.", popravek: "Tek za hrbet takoj ob osvojitvi." },
  ],
  abc: { A: "Vračanje bočnih po 3 s, 8 s.", B: "Osnovna oblika.", C: "Joker v sredini, vračanje po 5 s." },
  merila: ["Streli v 10 s po osvojitvi.", "Pravilne odločitve za zavarovanje, ko prednosti ni (ocena trenerja)."],
  povezavaSTekmo: "P8: povezava 4 trenutkov – osvojitev, prvi pogled, odločitev, napad ali zavarovanje.",
  diagram: dHiterNapad,
};

// ---------- P9 · Spust šestice ----------
const dSpust: Diagram = {
  naslov: "Polje 45 × 55 m · vratar + 4 + 6 + 2 × 8 + 9 proti 5 · ciljna cona 7 m",
  sirina: 49,
  visina: 59,
  cone: [
    { x: 2, y: 2, s: 45, v: 55 },
    { x: 40, y: 2, s: 7, v: 55, oznaka: "ciljna cona", poudarjena: true },
  ],
  goli: [{ x: 2, y: 30, navpicen: true, velikost: 6 }],
  zoge: [{ x: 4.9, y: 30.7 }],
  igralci: [
    { x: 4, y: 30, ekipa: "GK", oznaka: "1" },
    { x: 12, y: 19, ekipa: "A", oznaka: "4" },
    { x: 12, y: 41, ekipa: "A", oznaka: "5" },
    { x: 15, y: 30, ekipa: "A", oznaka: "6" },
    { x: 24, y: 6, ekipa: "A", oznaka: "3" },
    { x: 24, y: 54, ekipa: "A", oznaka: "2" },
    { x: 43, y: 17, ekipa: "A", oznaka: "8" },
    { x: 43, y: 43, ekipa: "A", oznaka: "8" },
    { x: 43, y: 30, ekipa: "A", oznaka: "9" },
    { x: 20, y: 20, ekipa: "B" },
    { x: 21, y: 30, ekipa: "B" },
    { x: 20, y: 39, ekipa: "B" },
    { x: 31, y: 25, ekipa: "B" },
    { x: 31, y: 36, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 14.4, y: 30 }, do: { x: 9.2, y: 30 }, vrsta: "tek", oznaka: "spust" },
    { od: { x: 4.8, y: 30.8 }, do: { x: 11.4, y: 40.2 }, vrsta: "podaja" },
    { od: { x: 12.8, y: 41.4 }, do: { x: 23, y: 47 }, vrsta: "vodenje", oznaka: "prost" },
  ],
  legenda: [
    "Ko pritiskata dva ali trije spredaj, se 6 spusti med branilca → 3 proti 2 (ali 4 proti 3 z vratarjem)",
    "Branilca se razmakneta, bočna se dvigneta; prosti branilec vodi v prazen prostor in poda naprej",
    "Točka: podaja v ciljno cono na 8 ali 9 po izhodu čez prvo linijo",
  ],
};

const VAJA_SPUST: Vaja = {
  st: 7,
  naslov: "Spust šestice med centralna branilca – premoč v izhodu",
  del: "glavni",
  zacetek: "0′",
  konec: "16′",
  cilj: "S spustom 6 med branilca ustvariti 3 proti 2 v prvi liniji, dvigniti bočna in s prostim branilcem ali 6 izstopiti čez prvo linijo.",
  kognitivniCilj: "6 se odloči po položaju nasprotnikovih napadalcev: spust samo, ko je sredina zaprta in prva linija pritiska z dvema ali tremi; sicer ostane višje.",
  zacetniPolozaji: "Igra se začne pri vratarju; 6 pred branilcema, rdeči spredaj v pritisku.",
  vloge: "6: odloči o spustu. Branilca: razmik na širino kazenskega prostora. Bočna: visoko. Osmici in 9: v ciljni coni, ponujata se med linijami.",
  prostor: "45 × 55 m s ciljno cono 7 m; velik gol z vratarjem.",
  igralci: "Vratar + 8 modrih (4 branilci, 6, 8, 8, 9) proti 5 rdečim (3 spredaj, 2 vezna).",
  oprema: ["Velik gol", "Stožci za ciljno cono", "Žoge pri vratarju", "Majice"],
  intervali: "4 × 3,5′ / 1,5′ odmor.",
  rotacije: "6 in osmici menjajo vloge vsako serijo; rdeči spredaj se menjajo.",
  potek: [
    "Vratar začne; 6 pregleda položaj rdečih napadalcev.",
    "Če pritiskata 2–3: spust med branilca, branilca se razmakneta, bočna se dvigneta.",
    "Prosti igralec (branilec ali 6) izstopi z vodenjem v prazen prostor ali podajo.",
    "Podaja v ciljno cono = točka; ob izgubi rdeči napadajo velik gol v 8 s.",
  ],
  pravila: [
    "Spust ni samodejen: če rdeča 9 sledi 6, ta ostane višje in odpre prostor branilcema.",
    "Vodenje samo v prazen prostor.",
    "Največ 2 dotika za 6.",
  ],
  poudarki: ["»Odloči po devetki nasprotnika.«", "»Branilca dovolj narazen.«", "»Bočna visoko šele, ko je žoga varna.«"],
  principi: ["N1", "N2", "N3"],
  progresija: ["Rdeči dodajo pritisk na 6 (4 spredaj).", "Ciljna cona ožja (5 m)."],
  regresija: ["Pritiskata le 2 rdeča.", "Prosti dotiki za vratarja."],
  napake: [
    { napaka: "6 se spusti v isto linijo brez kota podaje.", popravek: "Spust med branilca ali ob strani, odprt proti sredini." },
    { napaka: "Osmici ostaneta nizko – ena ponudba med linijami manj.", popravek: "Osmici visoko v ciljni coni, dokler žoga ni čez prvo linijo." },
  ],
  abc: { A: "4 rdeči spredaj, 1 dotik za vratarja.", B: "Osnovna oblika.", C: "2 rdeča spredaj, prosti dotiki." },
  merila: ["Izhodi s posestjo po spustu 6 / vsi začetki (cilj ≥ 60 %).", "Sprejemi bočnih v prostoru."],
  povezavaSTekmo: "P9: pogled pred sprejemom in hitrost igre – 6 odloča po tem, kar vidi pred sprejemom.",
  diagram: dSpust,
};

// ---------- P10 · Visok pritisk na tri zadaj ----------
const dPritisk: Diagram = {
  naslov: "Polje 40 × 55 m v zadnji tretjini · 7 modrih pritiska 7 rdečih, ki gradijo od vratarja",
  sirina: 44,
  visina: 59,
  cone: [{ x: 2, y: 2, s: 40, v: 55 }],
  goli: [
    { x: 42, y: 30, navpicen: true, velikost: 6 },
    { x: 2, y: 16, navpicen: true, velikost: 3 },
    { x: 2, y: 44, navpicen: true, velikost: 3 },
  ],
  zoge: [{ x: 35.1, y: 16.7 }],
  igralci: [
    { x: 40.5, y: 30, ekipa: "GK" },
    { x: 34, y: 16, ekipa: "B" },
    { x: 35, y: 30, ekipa: "B" },
    { x: 34, y: 44, ekipa: "B" },
    { x: 25, y: 6, ekipa: "B", oznaka: "WB" },
    { x: 25, y: 54, ekipa: "B", oznaka: "WB" },
    { x: 24, y: 31, ekipa: "B" },
    { x: 27, y: 24, ekipa: "A", oznaka: "9" },
    { x: 27, y: 13, ekipa: "A", oznaka: "11" },
    { x: 27, y: 47, ekipa: "A", oznaka: "7" },
    { x: 18, y: 25, ekipa: "A", oznaka: "8" },
    { x: 18, y: 38, ekipa: "A", oznaka: "8" },
    { x: 11, y: 31, ekipa: "A", oznaka: "6" },
    { x: 17, y: 8, ekipa: "A", oznaka: "2" },
  ],
  puscice: [
    { od: { x: 27.6, y: 23.6 }, do: { x: 32.5, y: 25.5 }, vrsta: "tek", oznaka: "zapri sredino" },
    { od: { x: 27.6, y: 13 }, do: { x: 32.8, y: 15.2 }, vrsta: "tek", oznaka: "pritisk" },
    { od: { x: 18.6, y: 25.6 }, do: { x: 22.8, y: 30 }, vrsta: "tek" },
    { od: { x: 17.6, y: 7.6 }, do: { x: 23.6, y: 6.4 }, vrsta: "tek" },
  ],
  legenda: [
    "Sprožilec: podaja na zunanjega branilca. Krilo pritisne od znotraj navzven, 9 z ukrivljenim tekom zapre povratno podajo",
    "Osmica stopi na veznega, bočni na bočnega rdečih – celotna ekipa se premakne skupaj",
    "Osvojitev → takoj napad na velik gol (8 s). Rdeči točkujejo z vodenjem/podajo skozi vrata levo",
  ],
};

const VAJA_PRITISK: Vaja = {
  st: 8,
  naslov: "Visok pritisk na sprožilec – zaklenjena sredina",
  del: "glavni",
  zacetek: "0′",
  konec: "16′",
  cilj: "S skupnim sprožilcem usmeriti gradnjo nasprotnika na stran, zakleniti sredino in osvojiti žogo ali izsiliti dolgo žogo.",
  kognitivniCilj: "Vsi prepoznajo isti sprožilec (podaja na zunanjega branilca, sprejem s hrbtom, slaba podaja) in reagirajo v istem trenutku.",
  zacetniPolozaji: "Rdeči gradijo od vratarja; modri v srednje visokem bloku, 9 med branilci.",
  vloge: "9: zapre sredino, ne lovi žoge. Krilo: pritisk od znotraj navzven. Osmica: na veznega. Bočni: na bočnega rdečih. 6: zavaruje globino.",
  prostor: "40 × 55 m (zadnja tretjina); velik gol z vratarjem desno, dvoje vrat (3 m) levo za rdeče.",
  igralci: "7 modrih (9, 2 krili, 2 osmici, 6, bočni) proti 7 rdečim (vratar, 3 branilci, 2 bočna, vezni). Proti štirim zadaj: 4 branilci + vezni.",
  oprema: ["Velik gol", "2 vrata", "Žoge pri rdečem vratarju", "Majice"],
  intervali: "4 × 3′ / 1,5′ odmor (visoka intenzivnost).",
  rotacije: "Krili in osmici zamenjajo strani; 9 se menja vsako serijo.",
  potek: [
    "Rdeči vratar začne igro.",
    "Modri čakajo na sprožilec in nato pritisnejo skupaj.",
    "Osvojitev → strel v 8 s = 2 točki; izsiljena dolga žoga = 1 točka.",
    "Rdeči: prodor skozi vrata levo = 1 točka.",
  ],
  pravila: [
    "Pritisk samo ob sprožilcu – brez lovljenja posameznika brez zavarovanja.",
    "Zadnja linija (6, bočni) drži višino in zavaruje globino.",
    "Osvojitev in strel v 8 s štejeta dvojno.",
  ],
  poudarki: ["»9 zapre sredino, ne lovi žoge.«", "»Krilo od znotraj navzven.«", "»Vsi skupaj!«"],
  principi: ["O1", "O2", "O4"],
  progresija: ["Rdeči smejo igrati dolgo na napadalca; modri branijo drugo žogo.", "Rdeči z dodatnim veznim."],
  regresija: ["Rdeči brez vratarja v gradnji.", "Trener z žvižgom pokaže sprožilec."],
  napake: [
    { napaka: "Krili ostaneta široko – branilec igra skozi sredino.", popravek: "Začetni položaj ožje, pritisk od znotraj." },
    { napaka: "Osmici zamudita – sprožilec brez učinka.", popravek: "Razdalja do veznega pred začetkom največ 8 m." },
  ],
  abc: { A: "Rdeči z dolgo žogo in dodatnim veznim.", B: "Osnovna oblika.", C: "Trener pokaže sprožilec, rdeči brez vratarja." },
  merila: ["Osvojitve in izsiljene dolge žoge / gradnje rdečih (cilj ≥ 40 %).", "Prodori rdečih skozi sredino (cilj 0)."],
  povezavaSTekmo: "P10: osvojene žoge na nasprotnikovi polovici (cilj ≥ 8) in prisiljene dolge žoge.",
  diagram: dPritisk,
};

// ---------- P11 · Tek v polprostor ----------
const dPolprostor: Diagram = {
  naslov: "Polovica širine 40 × 45 m · 6 modrih proti 5 rdečim + vratar · vrzel med bočnim in zunanjim branilcem",
  sirina: 44,
  visina: 49,
  cone: [
    { x: 2, y: 2, s: 40, v: 45 },
    { x: 28, y: 6, s: 8, v: 9, oznaka: "vrzel", poudarjena: true },
  ],
  goli: [{ x: 42, y: 30, navpicen: true, velikost: 6 }],
  zoge: [{ x: 22.9, y: 4.2 }],
  igralci: [
    { x: 40.5, y: 30, ekipa: "GK" },
    { x: 22, y: 3.5, ekipa: "A", oznaka: "11" },
    { x: 13, y: 9, ekipa: "A", oznaka: "3" },
    { x: 20, y: 17, ekipa: "A", oznaka: "8" },
    { x: 20, y: 34, ekipa: "A", oznaka: "8" },
    { x: 10, y: 25, ekipa: "A", oznaka: "6" },
    { x: 29, y: 28, ekipa: "A", oznaka: "9" },
    { x: 25, y: 9, ekipa: "B", oznaka: "WB" },
    { x: 35, y: 19, ekipa: "B" },
    { x: 35, y: 30, ekipa: "B" },
    { x: 35, y: 40, ekipa: "B" },
    { x: 17, y: 25, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 22.8, y: 4 }, do: { x: 31.4, y: 10.4 }, vrsta: "podaja", oznaka: "v prostor" },
    { od: { x: 20.6, y: 16.4 }, do: { x: 31, y: 11.4 }, vrsta: "tek" },
    { od: { x: 32.4, y: 11.8 }, do: { x: 29.6, y: 26.8 }, vrsta: "podaja", oznaka: "nazaj" },
  ],
  legenda: [
    "Žoga gre v širino, da bočni rdečih stopi ven; osmica steče v vrzel med njim in zunanjim branilcem",
    "Podaja v prostor pred tekača, nato povratna podaja na 9 ali strel",
    "Gol po povratni podaji iz vrzeli šteje dvojno",
  ],
};

const VAJA_POLPROSTOR: Vaja = {
  st: 9,
  naslov: "Tek v polprostor – vrzel med bočnim in zunanjim branilcem",
  del: "glavni",
  zacetek: "0′",
  konec: "16′",
  cilj: "Premakniti bočnega nasprotnika z žogo v širini in s tekom brez žoge napasti vrzel do zunanjega branilca; zaključek s povratno podajo ali strelom.",
  kognitivniCilj: "Tekač prepozna trenutek: tek se začne ob podaji v širino, ne pred njo. 9 bere, ali naj veže branilca ali ponudi povratno.",
  zacetniPolozaji: "Krilo z žogo široko ob črti, bočni rdečih pred njim; osmica v polprostoru, 9 pred srednjim branilcem.",
  vloge: "Krilo: premakne bočnega in poda v prostor. Osmica: tek v vrzel. 9: veže centralnega branilca, ponudi povratno. 6 in bočni: zavarovanje.",
  prostor: "Polovica širine igrišča 40 × 45 m; velik gol z vratarjem. Postaja na obeh straneh (leva/desna).",
  igralci: "6 modrih (6, 8, 8, bočni, krilo, 9) proti 5 rdečim (bočni, 3 branilci, vezni) + vratar.",
  oprema: ["Velik gol", "Stožci za vrzel (orientacija)", "Žoge pri bočnem", "Majice"],
  intervali: "4 × 3′ / 1′ odmor; ponovitve na 25–30 s.",
  rotacije: "Osmici in krilo menjajo vloge; strani igrišča po dveh serijah.",
  potek: [
    "Bočni ali 6 poda krilu v širino.",
    "Ko bočni rdečih stopi ven, osmica (ali krilo) steče v vrzel.",
    "Podaja v prostor pred tekača; tekač s prvim dotikom proti golu ali povratna podaja.",
    "Gol iz povratne podaje = 2 točki; ob izgubi rdeči vodijo čez polovico.",
  ],
  pravila: [
    "Tek se začne ob podaji v širino, ne prej.",
    "9 ne teče v isti prostor kot osmica – veže branilca.",
    "Sprejemnik v vrzeli največ 2 dotika.",
  ],
  poudarki: ["»Najprej premakni bočnega.«", "»Tek z ukrivljeno potjo – ostani na strani.«", "»Prvi dotik proti golu ali nazaj za povratno.«"],
  principi: ["N4", "N7", "N8"],
  progresija: ["Bočni rdečih se sme vrniti.", "Sprejemnik največ 1 dotik pred povratno."],
  regresija: ["Branilci pasivni.", "Brez veznega rdečih."],
  napake: [
    { napaka: "Tekač čaka v vrzeli in je pokrit.", popravek: "Začni zunaj in vstopi pozno, ob podaji." },
    { napaka: "Podaja v noge namesto v prostor.", popravek: "Podaja 2–3 m pred tekača v smer gola." },
  ],
  abc: { A: "Vračajoči se bočni, 1 dotik.", B: "Osnovna oblika.", C: "Pasivni branilci." },
  merila: ["Sprejemi v vrzeli / poskusi.", "Priložnosti iz povratnih podaj; na tekmi štejemo teke, ne le uspešne podaje."],
  povezavaSTekmo: "P11: napad kazenskega prostora – povratna podaja iz vrzeli je najboljša priložnost U-15.",
  diagram: dPolprostor,
};

export type TekmovalnaVaja = { teden: string; md: string; koda: string; kdaj: string; vaja: Vaja; drugje?: string };

const [IZHOD, PROSTI, PRESKOK] = P343_VAJE;

export const TV_VAJE: TekmovalnaVaja[] = [
  { teden: "P1", md: "MD-4", koda: "N1 · N2", kdaj: "Številčna prednost pri gradnji; nasprotnik pritiska s tremi.", vaja: IZHOD, drugje: "/metodika#proti-343" },
  { teden: "P1", md: "MD-3", koda: "N2 · N6", kdaj: "Nasprotnik pritiska le z enim napadalcem.", vaja: PROSTI, drugje: "/metodika#proti-343" },
  { teden: "P2", md: "MD-3", koda: "N4 · N6", kdaj: "Nasprotnik zapira sredino z dvema veznima.", vaja: VAJA_GNS },
  { teden: "P3", md: "MD-4", koda: "PN1 · PN2", kdaj: "Po osvojitvi globoko – prvi pogled naprej.", vaja: VAJA_IZHOD_OSV },
  { teden: "P4", md: "MD-3", koda: "N7 · N8", kdaj: "Krila 1 proti 1 in 2 proti 1 v širini.", vaja: VAJA_SIRINA },
  { teden: "P5", md: "MD-3", koda: "N5 · N6", kdaj: "Nasprotnik se premika na stran žoge.", vaja: VAJA_MENJAVA },
  { teden: "P6", md: "MD-4", koda: "PN3 · PN4", kdaj: "Protinapad po osvojitvi v sredini.", vaja: VAJA_PROTINAPAD },
  { teden: "P8", md: "MD-3", koda: "PN1–PN3", kdaj: "Povezava trenutkov: osvojitev → napad ali zavarovanje.", vaja: VAJA_HITER_NAPAD },
  { teden: "P9", md: "MD-4", koda: "N1 · N3", kdaj: "Visok pritisk z dvema ali tremi spredaj.", vaja: VAJA_SPUST },
  { teden: "P10", md: "MD-4", koda: "O1 · O2", kdaj: "Nasprotnik gradi od vratarja.", vaja: VAJA_PRITISK },
  { teden: "P10", md: "MD-3", koda: "N2", kdaj: "Proti visokemu pritisku: preskok na 9.", vaja: PRESKOK, drugje: "/metodika#proti-343" },
  { teden: "P11", md: "MD-3", koda: "N4 · N8", kdaj: "Napad kazenskega prostora iz polprostora.", vaja: VAJA_POLPROSTOR },
];

export const TV_NOVE: Vaja[] = [VAJA_GNS, VAJA_IZHOD_OSV, VAJA_SIRINA, VAJA_MENJAVA, VAJA_PROTINAPAD, VAJA_HITER_NAPAD, VAJA_SPUST, VAJA_PRITISK, VAJA_POLPROSTOR];

export const TV_IZBIRA: [string, string][] = [
  ["Nasprotnik pritiska visoko", "Izhod z vratarjem in 6 · prosti branilec · spust 6 · preskok na 9"],
  ["Nasprotnik brani nizko (5 ali 4 zadaj)", "Menjava strani · 2 proti 1 v širini · tek v polprostor"],
  ["Nasprotnik gradi od vratarja", "Visok pritisk na sprožilec"],
  ["Nasprotnik je nevaren v prehodu", "Hiter izhod po osvojitvi · protinapad prek 9 · hiter napad (in protipritisk 5 s iz programa)"],
  ["P7, P12, P13", "P7 razbremenitev, P12 načrt za tekmo (izberi po tej tabeli), P13 igra in testi – brez novih vaj."],
];

// ---------- Priprave T1–T9 (11. 1. – 13. 3. 2027): pot do igralne forme ----------
// Vsaka vaja se v pripravah najprej nauči (C), nato igra pod obremenitvijo (B), na koncu v tekmovalni obliki (A).
// Ista vaja nosi tudi kondicijski namen dneva: MD-4 / trening 1 = moč in napetost (majhen prostor, kratke serije),
// MD-3 / trening 2 = vzdržljivost (večji prostor, daljše serije), MD-2 / trening 3 = hitrost (kratko, poln odmor).

export const TV_FAZE: { faza: string; tedni: string; cilj: string; raven: string }[] = [
  { faza: "1 · Učenje in osnova", tedni: "T1–T2 (11.–24. 1.)", cilj: "Vzorec vaje, pogled pred sprejemom, aerobna osnova prek daljših serij z nižjo intenzivnostjo.", raven: "C → B" },
  { faza: "2 · Razvoj pod obremenitvijo", tedni: "T3–T5 (25. 1.–14. 2.)", cilj: "Iste odločitve pod večjim pritiskom in utrujenostjo; specialna vzdržljivost in ponavljajoči šprinti prek vaj.", raven: "B" },
  { faza: "3 · Razbremenitev", tedni: "T6 (15.–21. 2.)", cilj: "Tehnika in zaključek v nizkem volumnu; intenzivnost ostane.", raven: "B" },
  { faza: "4 · Prenos v tekmovanje", tedni: "T7–T8 (22. 2.–7. 3.)", cilj: "Tekmovalna oblika vaj, največja intenzivnost, krajše serije; povezava trenutkov v 11 proti 11.", raven: "A" },
  { faza: "5 · Vrh forme", tedni: "T9 (8.–13. 3.)", cilj: "Malo volumna, visoka kakovost; vaja izbrana po nasprotniku prve tekme 13. 3.", raven: "A, kratko" },
];

/** i = indeks v TV_VAJE (za povezavo na kartico). */
export const TV_PRIPRAVE: { teden: string; datumi: string; dan: string; i: number; raven: "A" | "B" | "C"; doza: string; kondicija: string }[] = [
  { teden: "T1", datumi: "11.–17. 1.", dan: "MD-3 · vzdržljivost", i: 0, raven: "C", doza: "3 × 5′ / 1,5′", kondicija: "Aerobna osnova: daljše serije, nižji pritisk (5 proti 2), veliko dotikov z žogo." },
  { teden: "T2", datumi: "18.–24. 1.", dan: "Trening 1 · moč", i: 1, raven: "C", doza: "4 × 3′ / 1,5′", kondicija: "Napetost: kratki dvoboji prostega branilca, zaviranje in vstop z vodenjem." },
  { teden: "T2", datumi: "18.–24. 1.", dan: "Trening 2 · vzdržljivost", i: 5, raven: "C", doza: "4 × 5′ / 1,5′", kondicija: "Aerobna moč v igri: veliko polje 48 × 55 m, stalno premikanje bloka (namesto dela teka 15/15)." },
  { teden: "T3", datumi: "25.–31. 1.", dan: "MD-4 · moč", i: 2, raven: "B", doza: "5 × 3′ / 2′", kondicija: "Specialna vzdržljivost (SSG): 40 × 42 m, tretji igralec pod pritiskom, visoka gostota akcij." },
  { teden: "T3", datumi: "25.–31. 1.", dan: "MD-3 · vzdržljivost", i: 3, raven: "B", doza: "4 × 4′ / 1,5′", kondicija: "Prehod iz obrambe v napad: ponavljajoči se teki naprej po osvojitvi (PO2 in PN1)." },
  { teden: "T4", datumi: "1.–7. 2.", dan: "Trening 1 · moč", i: 9, raven: "B", doza: "5 × 2,5′ / 1,5′", kondicija: "Ponavljajoči šprinti v pritisku: vsak sprožilec = šprint 5–15 m; nadomesti del RST brez žoge." },
  { teden: "T4", datumi: "1.–7. 2.", dan: "Trening 3 · hitrost", i: 6, raven: "B", doza: "3 × 5 ponovitev / 2′", kondicija: "Hitrost: protinapad ~12 s, poln odmor 40–60 s med ponovitvami." },
  { teden: "T5", datumi: "8.–14. 2.", dan: "MD-3 · vzdržljivost", i: 8, raven: "B", doza: "4 × 4′ / 1,5′", kondicija: "Največja obremenitev priprav: celotna linija + 6 v izhodu proti pritisku, nato igra 11 proti 11." },
  { teden: "T5", datumi: "8.–14. 2.", dan: "MD-2 · hitrost", i: 4, raven: "B", doza: "3 × 4′ (ponovitve 20–30 s)", kondicija: "Največja hitrost na krilu: 2 proti 1 in šprinti do osnovne črte s polnim odmorom." },
  { teden: "T6", datumi: "15.–21. 2.", dan: "Trening 3 (razbremenitev)", i: 11, raven: "B", doza: "2 × 4′ / 1,5′", kondicija: "Razbremenitev: zaključek in povratna podaja, volumen −40 %, intenzivnost ostane." },
  { teden: "T7", datumi: "22.–28. 2.", dan: "MD-4 · moč-hitrost", i: 9, raven: "A", doza: "4 × 2,5′ / 2′", kondicija: "Kontrast: visok pritisk v tekmovalni obliki (dolga žoga rdečih, druga žoga)." },
  { teden: "T7", datumi: "22.–28. 2.", dan: "MD-3 · vzdržljivost", i: 7, raven: "A", doza: "3 × 5′ / 2′", kondicija: "Povezava 4 trenutkov v 8 proti 8: osvojitev → napad v 10 s ali zavarovanje." },
  { teden: "T8", datumi: "1.–7. 3.", dan: "Trening 2 (generalka)", i: 10, raven: "A", doza: "3 × 4′ / 2′", kondicija: "Tekmovalna oblika proti visokemu pritisku; nato igra 11 proti 11 v strukturi prvenstvene tekme." },
  { teden: "T9", datumi: "8.–13. 3.", dan: "MD-3 (priprava na nasprotnika)", i: -1, raven: "A", doza: "2 × 3′ / 2′", kondicija: "Svežina: ena vaja po izbiri glede na nasprotnika prve tekme (tabela »Izbira po nasprotniku«). MD-1 brez vaj – le aktivacija." },
];

export const TV_PRIPRAVE_OPOMBE: string[] = [
  "Vaje ne dodajajo obremenitve: nadomestijo del kondicijskega dela istega dne (npr. del teka 15/15 v T2, del ponavljajočih šprintov v T4).",
  "Raven C/B/A je zapisana na kartici vsake vaje – v pripravah napreduješ od C proti A, ne preskakuj.",
  "Tekme zimske lige (T1, T3, T5, T7) so preverjanje: merilo vaje tistega tedna šteješ tudi na tekmi.",
  "Hitrost z žogo (6 vaj) teče vzporedno na dan hitrosti – glej Priprave → Hitrost.",
  "Od 13. 3. naprej iste vaje vzdržujejo formo po tednih P1–P11 (Metodika → Tekmovalne vaje).",
];
