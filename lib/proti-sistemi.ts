// Naš 1-4-3-3 proti trem sistemom, ki jih še nismo obdelali: 1-5-3-2 (nizek blok), 1-4-1-2-1-2 (romb), 1-3-4-2-1 (dve desetki).
// Lastno besedilo in lastni diagrami za 28 igralcev + 3 vratarje na zimskem igrišču 65 × 30 m. Brez imen igralcev in virov.
// Smer napada: levo → desno (pri rombu navzdol po skici je širina 50 m); desna stran igrišča je spodaj (2 in 7 spodaj).
import type { Diagram, Vaja } from "./treningi.ts";

export type ProtiSistemu = {
  id: string;
  sistem: string;
  naslov: string;
  ideja: string;
  tocke: { njihovo: string; posledica: string; nas: string }[];
  u15: string[];
  vaja: Vaja;
};

// ---------- 1-5-3-2: nizek blok ----------
const d532: Diagram = {
  naslov: "65 × 30 m · polje 45 × 30 m: 8 modrih proti bloku 5 + 3 z vratarjem, 2 rdeča napadalca čakata na protinapad · ob strani rondo 20 × 30 m",
  sirina: 69,
  visina: 34,
  cone: [
    { x: 2, y: 2, s: 20, v: 30, oznaka: "rondo 7 proti 3 (menjava)" },
    { x: 22, y: 2, s: 45, v: 30 },
    { x: 50, y: 7, s: 8, v: 6, oznaka: "polprostor", poudarjena: true },
    { x: 50, y: 21, s: 8, v: 6, oznaka: "polprostor", poudarjena: true },
  ],
  goli: [
    { x: 67, y: 17, navpicen: true, velikost: 7.32 },
    { x: 22, y: 10, navpicen: true, velikost: 2 },
    { x: 22, y: 24, navpicen: true, velikost: 2 },
  ],
  zoge: [{ x: 34.8, y: 17.6 }],
  igralci: [
    { x: 65.5, y: 17, ekipa: "GK" },
    { x: 59, y: 5, ekipa: "B" },
    { x: 59, y: 11, ekipa: "B" },
    { x: 59, y: 17, ekipa: "B" },
    { x: 59, y: 23, ekipa: "B" },
    { x: 59, y: 29, ekipa: "B" },
    { x: 51, y: 10, ekipa: "B" },
    { x: 51, y: 17, ekipa: "B" },
    { x: 51, y: 24, ekipa: "B" },
    { x: 40, y: 12, ekipa: "B" },
    { x: 40, y: 22, ekipa: "B" },
    { x: 29, y: 9, ekipa: "A", oznaka: "4" },
    { x: 29, y: 25, ekipa: "A", oznaka: "5" },
    { x: 34, y: 17, ekipa: "A", oznaka: "6" },
    { x: 54, y: 3.5, ekipa: "A", oznaka: "11" },
    { x: 54, y: 30.5, ekipa: "A", oznaka: "7" },
    { x: 46, y: 11, ekipa: "A", oznaka: "8" },
    { x: 46, y: 23, ekipa: "A", oznaka: "10" },
    { x: 56, y: 15, ekipa: "A", oznaka: "9" },
  ],
  puscice: [
    { od: { x: 34.8, y: 17.6 }, do: { x: 29.8, y: 24.4 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 29.8, y: 24.4 }, do: { x: 53.2, y: 29.8 }, vrsta: "podaja", oznaka: "2 na krilo" },
    { od: { x: 46, y: 23 }, do: { x: 54.5, y: 25.5 }, vrsta: "tek", oznaka: "vtek v polprostor" },
    { od: { x: 53.2, y: 29.8 }, do: { x: 54.5, y: 25.5 }, vrsta: "podaja", oznaka: "3" },
    { od: { x: 46, y: 11 }, do: { x: 55, y: 19.5 }, vrsta: "tek", oznaka: "kasni prihod" },
    { od: { x: 54.5, y: 25.5 }, do: { x: 55, y: 19.5 }, vrsta: "podaja", oznaka: "4 povratna" },
    { od: { x: 55, y: 19.5 }, do: { x: 66.5, y: 18.2 }, vrsta: "podaja", oznaka: "strel" },
  ],
  legenda: [
    "Krili (7, 11) stojita na stranski črti in pribijeta bočna branilca rdečih v zadnjo linijo.",
    "Osmica ali desetka vteče v polprostor med zunanjega centralnega in bočnega; druga osmica pride iz drugega plana na povratno podajo.",
    "4, 5 in 6 vedno 3 proti 2 proti rdečima napadalcema – po osvojitvi imajo rdeči 3 podaje do malih golov.",
  ],
};

const VAJA_532: Vaja = {
  st: 1,
  naslov: "Prebijanje nizkega bloka 1-5-3-2 – krili pribijeta bočna, osmica v polprostor",
  del: "glavni",
  zacetek: "0′",
  konec: "20′",
  cilj: "Proti petim zadaj obdržati širino, napasti polprostor s tekom iz drugega plana in pri tem s tremi zadaj ustaviti protinapad dveh napadalcev.",
  kognitivniCilj: "Osmica prepozna, kdaj je bočni rdečih vezan na krilo – takrat je polprostor prost; 6 vsakič preveri, ali sta oba napadalca pokrita.",
  zacetniPolozaji: "Modri: 4, 5, 6 pred sredino polja, krili na stranskih črtah, 8 in 10 pred linijo treh, 9 med centralnimi. Rdeči: vratar, 5 zadaj na robu kazenskega prostora, 3 vezni pred njimi, 2 napadalca na sredini polja.",
  vloge: "Modri – 7 in 11 širina, 8 in 10 polprostor in kasni prihod, 9 veže srednjega centralnega, 4 + 5 + 6 varujejo. Rdeči – blok 5 + 3 brani prostor med linijama; po osvojitvi 3 podaje do malih golov.",
  prostor: "Zimsko igrišče 65 × 30 m: polje 45 × 30 m z velikim golom na koncu in 2 malima goloma na drugem koncu; preostalih 20 × 30 m za rondo.",
  igralci: "Na polju 8 modrih + 10 rdečih + vratar = 19; 10 igralcev v rondu 7 proti 3, 2 vratarja s trenerjem vratarjev. Po vsaki seriji 5 igralcev iz ronda zamenja 5 s polja.",
  oprema: ["1 velik gol", "2 mala gola", "Stožci za polje, rondo in polprostora", "Majice 3 barv", "Žoge pri trenerju"],
  intervali: "4 × 4 min, 1 min odmora (menjava z rondom).",
  rotacije: "Po vsaki seriji 5 iz ronda vstopi na polje; po 2 serijah modri in rdeči zamenjajo vlogi.",
  potek: [
    "Vsaka akcija se začne s podajo trenerja na 6, 4 ali 5.",
    "Modri gradijo potrpežljivo: dve menjavi strani premakneta blok, šele nato vtek v polprostor.",
    "Ko krilo prejme ob črti, osmica na tej strani vteče med zunanjega centralnega in bočnega; druga osmica pride v kazenski prostor iz drugega plana.",
    "Če rdeči osvojijo žogo, imajo največ 3 podaje do malih golov; 4, 5 in 6 jih morajo ustaviti.",
    "Trener med odmorom vpraša: »Kje je bil bočni, ko si vtekel?«",
  ],
  pravila: [
    "Gol = 1 točka; gol po vteku v polprostor ali po povratni podaji z gol-avt črte = 2 točki.",
    "Krilo ne sme v sredino, dokler žoga ni v polprostoru (širina ostane).",
    "Rdeči: gol v mali gol v največ 3 podajah po osvojitvi = 1 točka.",
    "Modri ob vsaki podaji v zadnjo tretjino: 3 igralci za žogo (4, 5, 6).",
  ],
  poudarki: ["»Črta!« – krilo ostane široko.", "»Zdaj!« – osmica vteče, ko je bočni vezan.", "»Pozno!« – druga osmica pride v kazenski prostor iz drugega plana.", "6: »Imam ga!« – pokrit napadalec."],
  principi: ["N3", "N5", "N6"],
  progresija: ["Rdeči po vsakem zaključku modrih takoj začnejo protinapad s trenerjevo žogo.", "Modri največ 2 dotika v zadnji tretjini."],
  regresija: ["Rdeči samo 1 napadalec za protinapad.", "Blok 5 + 2 namesto 5 + 3."],
  napake: [
    { napaka: "Krilo pride v sredino – bočni rdečih je prost in zapre polprostor.", popravek: "Krilo na črti, dokler žoga ne pride v polprostor." },
    { napaka: "Vsi napadamo, za žogo ostane en sam – protinapad 2 proti 1.", popravek: "4, 5 in 6 ostanejo zadaj in kličejo: »Trije!«" },
  ],
  abc: {
    A: "Polni pritisk rdečih, 2 dotika v zadnji tretjini.",
    B: "Osnovna pravila.",
    C: "Blok 5 + 2, protinapad z 1 napadalcem.",
  },
  merila: ["Vteki v polprostor ≥ 4 na serijo.", "Protinapadi rdečih do malega gola ≤ 1 na serijo."],
  povezavaSTekmo: "Nasprotnik se brani s petimi: širina na črti, vtek osmice v polprostor in trije zadaj proti dvema napadalcema.",
  diagram: d532,
};

// ---------- 1-4-1-2-1-2: romb ----------
const dRomb: Diagram = {
  naslov: "65 × 30 m na prečno: polje 30 m globoko × 50 m široko z velikim golom · 10 modrih proti 4 + romb 4 z vratarjem · ob strani rondo 15 × 30 m",
  sirina: 34,
  visina: 69,
  cone: [
    { x: 2, y: 2, s: 30, v: 50 },
    { x: 2, y: 52, s: 30, v: 15, oznaka: "rondo (menjava)" },
    { x: 16, y: 40, s: 14, v: 12, oznaka: "šibka stran 2 proti 1", poudarjena: true },
  ],
  goli: [
    { x: 32, y: 27, navpicen: true, velikost: 7.32 },
    { x: 2, y: 16, navpicen: true, velikost: 2 },
    { x: 2, y: 38, navpicen: true, velikost: 2 },
  ],
  zoge: [{ x: 12.8, y: 5.6 }],
  igralci: [
    { x: 30.5, y: 27, ekipa: "GK" },
    { x: 26, y: 8, ekipa: "B" },
    { x: 26, y: 18, ekipa: "B" },
    { x: 26, y: 28, ekipa: "B" },
    { x: 26, y: 38, ekipa: "B" },
    { x: 21, y: 22, ekipa: "B" },
    { x: 17, y: 15, ekipa: "B" },
    { x: 17, y: 29, ekipa: "B" },
    { x: 13, y: 21, ekipa: "B" },
    { x: 5, y: 20, ekipa: "A", oznaka: "4" },
    { x: 5, y: 34, ekipa: "A", oznaka: "5" },
    { x: 9, y: 27, ekipa: "A", oznaka: "6" },
    { x: 12, y: 5, ekipa: "A", oznaka: "3" },
    { x: 22, y: 4, ekipa: "A", oznaka: "11" },
    { x: 15, y: 9, ekipa: "A", oznaka: "8" },
    { x: 18, y: 41, ekipa: "A", oznaka: "10" },
    { x: 24, y: 26, ekipa: "A", oznaka: "9" },
    { x: 12, y: 47, ekipa: "A", oznaka: "2" },
    { x: 22, y: 50, ekipa: "A", oznaka: "7" },
  ],
  puscice: [
    { od: { x: 12.8, y: 5.6 }, do: { x: 14.6, y: 9.6 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 14.6, y: 9.6 }, do: { x: 9.6, y: 26.4 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 9.6, y: 26.4 }, do: { x: 21.4, y: 49.4 }, vrsta: "podaja", oznaka: "3 menjava" },
    { od: { x: 12, y: 47 }, do: { x: 26, y: 48.5 }, vrsta: "tek", oznaka: "2 v sprintu" },
    { od: { x: 22, y: 50 }, do: { x: 23.5, y: 43 }, vrsta: "vodenje", oznaka: "7 vodi noter" },
    { od: { x: 23.5, y: 43 }, do: { x: 26.6, y: 48.4 }, vrsta: "podaja", oznaka: "4" },
    { od: { x: 24, y: 26 }, do: { x: 28, y: 31 }, vrsta: "tek", oznaka: "prva vratnica" },
    { od: { x: 26.6, y: 48.4 }, do: { x: 28, y: 31 }, vrsta: "podaja", oznaka: "5 nizek predložek" },
  ],
  legenda: [
    "Romb rdečih je potegnjen na stran žoge; 2–3 kratke podaje na močni strani, nato menjava prek 6 v največ 2 podajah.",
    "Na šibki strani sta 7 (na črti) in 2 (v sprintu za njim) 2 proti 1 proti bočnemu rdečih.",
    "Po osvojitvi rdeči napadajo mala gola na drugi strani; 4 in 5 ju branita.",
  ],
};

const VAJA_ROMB: Vaja = {
  st: 1,
  naslov: "Menjava strani proti rombu 1-4-1-2-1-2 – 2 proti 1 na šibki strani",
  del: "glavni",
  zacetek: "0′",
  konec: "20′",
  cilj: "Ozek romb privabiti na močno stran in v največ dveh podajah zamenjati stran, kjer krilo in bočni napadeta osamljenega bočnega 2 proti 1.",
  kognitivniCilj: "6 prepozna, kdaj je romb na strani žoge (desetka in osmica rdečih blizu); krilo šibke strani ve, da je njegova naloga širina do trenutka menjave.",
  zacetniPolozaji: "Modri: 4 in 5 pri malih golih, 6 pred njima, 3, 8 in 11 na močni strani, 2, 7 in 10 na šibki, 9 pred centralnimi rdečih. Rdeči: vratar, 4 zadaj, romb (6, dve osmici, 10).",
  vloge: "Modri – 3, 8, 11 vabijo, 6 menja stran, 7 širina, 2 sprint v obhod, 9 prva vratnica. Rdeči – romb zapira sredino in potiska na bok; po osvojitvi napad na mala gola.",
  prostor: "Zimsko igrišče 65 × 30 m na prečno: polje 30 m globoko in 50 m široko z velikim golom na sredini dolge stranice in 2 malima goloma na nasprotni; preostalih 15 × 30 m za rondo.",
  igralci: "Na polju 10 modrih + 8 rdečih + vratar = 19; 10 igralcev v rondu, 2 vratarja s trenerjem vratarjev. Po vsaki seriji 5 iz ronda zamenja 5 s polja.",
  oprema: ["1 velik gol", "2 mala gola", "Stožci za polje in cono šibke strani", "Majice 3 barv", "Žoge pri 4 in 5"],
  intervali: "4 × 4 min, 1 min odmora (menjava z rondom).",
  rotacije: "Po vsaki seriji 5 iz ronda vstopi; po 2 serijah modri in rdeči zamenjajo vlogi.",
  potek: [
    "Akcija se začne pri 4 ali 5; modri 2–3 podaje na močni strani, da se romb premakne k žogi.",
    "Menjava strani prek 6 ali centralnega v največ 2 podajah po tleh.",
    "7 sprejme na črti in z vodenjem noter veže bočnega; 2 v sprintu obide po zunanji strani.",
    "Nizek predložek ali povratna podaja; 9 napade prvo vratnico, 10 pride na drugo.",
    "Če rdeči osvojijo žogo, napadajo mala gola; 4 in 5 branita, 6 se vrne.",
  ],
  pravila: [
    "Gol = 1 točka; gol po menjavi strani in 2 proti 1 = 2 točki.",
    "Menjava strani samo po tleh, v največ 3 dotikih prek 6 ali centralnega.",
    "Rdeči: če 10 rdečih prejme med linijama in se obrne, 1 točka; gol v mali gol 1 točka.",
    "7 ne sme zapustiti cone šibke strani, dokler žoga ni na njegovi strani.",
  ],
  poudarki: ["»Vabi, vabi – okrog!«", "»Črta!« – krilo šibke strani prilepljeno na črto.", "»Grem!« – bočni že v sprintu ob menjavi.", "6 v obrambi: »Desetka je moja!« – stoji v senci podaje proti 10 rdečih."],
  principi: ["N2", "N4", "N6"],
  progresija: ["Menjava strani v največ 2 dotikih.", "Rdeči dobijo 2 napadalca, ki pritiskata 4 in 5."],
  regresija: ["Romb samo s 3 igralci (brez 10).", "Brez omejitve dotikov pri menjavi."],
  napake: [
    { napaka: "Menjava pride prepozno – bočni rdečih je že na mestu.", popravek: "Na močni strani največ 3 podaje, potem okrog; 2 začne sprint ob podaji na 6." },
    { napaka: "Krilo šibke strani pride po žogo v sredino in odpre bok.", popravek: "Ostani na črti, žoga pride k tebi." },
  ],
  abc: {
    A: "Menjava v 2 dotikih, rdeči 2 napadalca.",
    B: "Osnovna pravila.",
    C: "Romb s 3 igralci, menjava brez omejitve.",
  },
  merila: ["Menjave strani v ≤ 3 dotikih ≥ 4 na serijo.", "Situacije 2 proti 1 na šibki strani ≥ 3 na serijo."],
  povezavaSTekmo: "Nasprotnik z ozkim rombom: vabimo na močni strani in napademo šibko stran 2 proti 1; 6 zapre njihovo desetko.",
  diagram: dRomb,
};

// ---------- 1-3-4-2-1: dve desetki v polprostorih ----------
const d3421: Diagram = {
  naslov: "65 × 30 m · polje 40 × 30 m: rdeči 1-3-4-2-1 brez dveh centralnih (8) napadajo naš gol (vratar + 4 + 3) · ob strani rondo 25 × 30 m",
  sirina: 69,
  visina: 34,
  cone: [
    { x: 2, y: 2, s: 40, v: 30 },
    { x: 42, y: 2, s: 25, v: 30, oznaka: "rondo (menjava)" },
    { x: 14, y: 7, s: 8, v: 6, oznaka: "polprostor 10", poudarjena: true },
    { x: 14, y: 21, s: 8, v: 6, oznaka: "polprostor 10", poudarjena: true },
    { x: 34, y: 2, s: 8, v: 6, oznaka: "za bočnim" },
    { x: 34, y: 26, s: 8, v: 6, oznaka: "za bočnim" },
  ],
  goli: [{ x: 2, y: 17, navpicen: true, velikost: 7.32 }],
  zoge: [{ x: 38.8, y: 17.6 }],
  igralci: [
    { x: 3.5, y: 17, ekipa: "GK" },
    { x: 11, y: 6, ekipa: "A", oznaka: "3" },
    { x: 11, y: 13, ekipa: "A", oznaka: "5" },
    { x: 11, y: 21, ekipa: "A", oznaka: "4" },
    { x: 11, y: 28, ekipa: "A", oznaka: "2" },
    { x: 20, y: 17, ekipa: "A", oznaka: "6" },
    { x: 23, y: 9, ekipa: "A", oznaka: "8" },
    { x: 23, y: 25, ekipa: "A", oznaka: "10" },
    { x: 36, y: 4.5, ekipa: "A", oznaka: "11" },
    { x: 36, y: 29.5, ekipa: "A", oznaka: "7" },
    { x: 38, y: 17, ekipa: "B" },
    { x: 29, y: 13, ekipa: "B" },
    { x: 29, y: 21, ekipa: "B" },
    { x: 26, y: 3.5, ekipa: "B" },
    { x: 26, y: 30.5, ekipa: "B" },
    { x: 17, y: 10.5, ekipa: "B" },
    { x: 17, y: 23.5, ekipa: "B" },
    { x: 14, y: 17, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 38.8, y: 17.6 }, do: { x: 29.6, y: 13.6 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 29.6, y: 13.6 }, do: { x: 17.6, y: 11.2 }, vrsta: "podaja", oznaka: "2 v polprostor" },
    { od: { x: 20, y: 17 }, do: { x: 18.4, y: 12.6 }, vrsta: "tek", oznaka: "6 prevzame" },
    { od: { x: 18.4, y: 12.6 }, do: { x: 21.5, y: 14.5 }, vrsta: "vodenje", oznaka: "osvojitev" },
    { od: { x: 21.5, y: 14.5 }, do: { x: 35.6, y: 5 }, vrsta: "podaja", oznaka: "3 za bočnega" },
    { od: { x: 36, y: 4.5 }, do: { x: 40.5, y: 7.5 }, vrsta: "vodenje", oznaka: "točka" },
  ],
  legenda: [
    "Desetko v polprostoru prevzame 6 (ali bližnji bočni), centralni 5 ostane v liniji – ne izstopi 15 m za njo.",
    "Centralni izstopi le, ko ima pokrit hrbet (eden napade, drugi pokriva).",
    "Po osvojitvi prva podaja v prostor za visokim bočnim rdečih – krilo, ki čaka na sredini.",
  ],
};

const VAJA_3421: Vaja = {
  st: 1,
  naslov: "Obramba proti dvema desetkama v polprostorih (1-3-4-2-1) – predaja in hiter izhod za bočnega",
  del: "glavni",
  zacetek: "0′",
  konec: "20′",
  cilj: "Desetki v polprostorih predajati med 6, osmicama in bočnima tako, da centralna branilca ostaneta v liniji, in po osvojitvi takoj napasti prostor za visokim bočnim.",
  kognitivniCilj: "6 in osmici zaznata desetko v polprostoru, preden prejme; centralni ve, kdaj sme izstopiti (pokrit hrbet) in kdaj mora ostati.",
  zacetniPolozaji: "Modri: vratar, 3, 5, 4, 2 zadaj, 6 in osmici pred njimi, krili 7 in 11 ob sredini v conah »za bočnim«. Rdeči: centralni z žogo na sredini, 2 centralna vezna, 2 visoka bočna, 2 desetki v polprostorih, 9.",
  vloge: "Modri – 6, 8, 10 zožijo sredino in zapirajo podajo v polprostor; centralna v liniji, izstop samo s pokritim hrbtom; krili čakata na prvo podajo po osvojitvi. Rdeči – iščejo desetko v polprostoru, ki se obrne ali izvleče centralnega.",
  prostor: "Zimsko igrišče 65 × 30 m: polje 40 × 30 m z velikim golom, 2 coni polprostora 8 × 6 m in 2 coni »za bočnim« ob sredini; preostalih 25 × 30 m za rondo.",
  igralci: "Na polju 9 modrih + vratar in 8 rdečih = 18; 10 igralcev v rondu, 2 vratarja s trenerjem vratarjev. Po vsaki seriji 5 iz ronda zamenja 5 s polja.",
  oprema: ["1 velik gol", "Stožci za polje, polprostora in coni za bočnim", "Majice 3 barv", "Žoge pri trenerju na sredini"],
  intervali: "4 × 4 min, 1 min odmora (menjava z rondom).",
  rotacije: "Po vsaki seriji 5 iz ronda vstopi; po 2 serijah modri in rdeči zamenjajo vlogi.",
  potek: [
    "Akcija se začne pri centralnem rdečih na sredini polja.",
    "Rdeči iščejo desetko v polprostoru; modri zapirajo diagonalno podajo vanj.",
    "Ko desetka prejme, jo napade 6 ali bočni; centralni ostane, dokler nima pokritega hrbta.",
    "Po osvojitvi prva podaja na krilo v cono za bočnim rdečih = 1 točka in akcija se konča.",
    "Trener po seriji vpraša: »Kdo je prevzel desetko – in kje je bil centralni?«",
  ],
  pravila: [
    "Rdeči: desetka prejme v polprostoru in se obrne = 1 točka; gol = 2 točki.",
    "Rdeči dobijo dodatno točko, če centralni modrih izstopi brez pokritega hrbta in rdeči podajo za njim.",
    "Modri: osvojitev in podaja v cono za bočnim v 2 podajah = 1 točka.",
    "Krili modrih ne branita – čakata v conah za bočnim.",
  ],
  poudarki: ["»Moj!« – 6 ali bočni prevzame desetko.", "Centralni: »Ostanem!« ali »Grem – pokrij!«", "Osmici: senca podaje na diagonalo v polprostor.", "Po osvojitvi: »Za bočnega!« – prvi pogled na krilo."],
  principi: ["O2", "O3", "PN1"],
  progresija: ["Zunanji centralni rdečih sme z vodenjem čez sredino – blok se mora premakniti, polprostor ostane zaprt.", "Modri po osvojitvi zaključijo na 2 mala gola na sredini (2 proti 1 s krilom)."],
  regresija: ["Rdeči samo z eno desetko.", "Brez 9 rdečih."],
  napake: [
    { napaka: "Centralni gre za desetko do sredine – za njim je prazen prostor za 9.", popravek: "Desetko prevzame 6 ali bočni; centralni ostane v liniji." },
    { napaka: "Po osvojitvi kratka podaja nazaj – rdeči se vrnejo.", popravek: "Prvi pogled za bočnega, krilo že čaka." },
  ],
  abc: {
    A: "Rdeči z vodenjem zunanjega centralnega, modri zaključek na mala gola.",
    B: "Osnovna pravila.",
    C: "Ena desetka, brez 9.",
  },
  merila: ["Izstopi centralnega brez pokritega hrbta ≤ 1 na serijo.", "Podaje v cono za bočnim po osvojitvi ≥ 3 na serijo."],
  povezavaSTekmo: "Nasprotnik z dvema desetkama za napadalcem: predaja v polprostoru, centralna v liniji, prva podaja po osvojitvi za visokega bočnega.",
  diagram: d3421,
};

export const PROTI_SISTEMI: ProtiSistemu[] = [
  {
    id: "proti-532",
    sistem: "1-5-3-2",
    naslov: "Proti 1-5-3-2 v nizkem bloku",
    ideja:
      "Nasprotnik v 1-5-3-2 brez žoge stoji globoko: pet zadaj in trije v sredini zaprejo prostor med linijama, dva napadalca čakata na protinapad. Ko osvoji žogo, s tremi podajami pride do napadalcev, bočna branilca pa stečeta naprej. Če bočna pribijemo v zadnjo linijo, nasprotnik ostane brez širine in protinapada.",
    tocke: [
      { njihovo: "Pet zadaj in trije v sredini – ni prostora med linijama", posledica: "Podaja med linije je odvzeta; potrebujemo potrpežljivost.", nas: "Dve menjavi strani premakneta blok; šele nato vtek v polprostor." },
      { njihovo: "Bočna branilca brez žoge v zadnji liniji", posledica: "Če ostaneta tam, nasprotnik nima širine v protinapadu.", nas: "Krili na stranski črti ju pribijeta – ne gresta v sredino." },
      { njihovo: "Polprostor med zunanjim centralnim in bočnim", posledica: "Edini prostor, ki ga pet zadaj težko zapre.", nas: "Osmica vteče v polprostor; druga osmica pride iz drugega plana." },
      { njihovo: "Dva napadalca za protinapad", posledica: "Vsaka izguba v zadnji tretjini je nevarna.", nas: "4, 5 in 6 vedno 3 proti 2 za žogo." },
    ],
    u15: [
      "Pri U-15 je potrpežljivost najtežja: dovoli največ 2 menjavi strani pred vtekom, sicer igra zaspi.",
      "Proti nizkemu bloku več predložkov – največ ~16 skokov za glavo na igralca na trening; povratna podaja po tleh ima prednost.",
    ],
    vaja: VAJA_532,
  },
  {
    id: "proti-romb",
    sistem: "1-4-1-2-1-2",
    naslov: "Proti rombu 1-4-1-2-1-2",
    ideja:
      "Romb ima v sredini štiri igralce in desetko za dvema napadalcema – sredina je njegova. Širino mu dajeta le bočna branilca, zato po hitri menjavi strani bočni na šibki strani ostane sam proti dvema. Mi vabimo na močni strani, zamenjamo stran po tleh in brez žoge zapremo njihovo desetko.",
    tocke: [
      { njihovo: "Štirje v sredini, ozek blok", posledica: "Sredina je zaprta, igra nas potiska na bok.", nas: "2–3 podaje na močni strani, nato menjava prek 6 v največ 2 podajah." },
      { njihovo: "Širina samo z bočnima branilcema", posledica: "Na šibki strani je bočni sam.", nas: "Krilo na črti + bočni v sprintu = 2 proti 1." },
      { njihovo: "Desetka za dvema napadalcema", posledica: "Če se obrne med linijama, ima tri možnosti podaje.", nas: "6 stoji v senci podaje med njihovo šestico in desetko; centralna ne naseda napadalcema." },
    ],
    u15: [
      "Menjava strani samo po tleh – dolge zračne menjave pri U-15 pogosto ne pridejo; razvijamo ritem in tehniko podaje.",
      "Bočni začne sprint ob podaji na 6, ne šele ob menjavi.",
    ],
    vaja: VAJA_ROMB,
  },
  {
    id: "proti-3421",
    sistem: "1-3-4-2-1",
    naslov: "Proti 1-3-4-2-1 z dvema desetkama",
    ideja:
      "V 1-3-4-2-1 sta dve desetki v polprostorih in skupaj z napadalcem tvorita trikotnik, ki vleče naša centralna branilca iz linije. Visoka bočna nasprotnika veliko tečeta – za njima je prostor. Desetki predajamo med 6, osmicama in bočnima, centralna ostaneta v liniji, po osvojitvi pa takoj napademo prostor za bočnim.",
    tocke: [
      { njihovo: "Dve desetki v polprostorih", posledica: "Centralni je v skušnjavi, da izstopi – za njim je prazno.", nas: "Desetko prevzame 6 ali bočni; centralni izstopi le s pokritim hrbtom." },
      { njihovo: "Diagonalna podaja zunanjega centralnega v polprostor", posledica: "Najhitrejša pot do desetke.", nas: "Osmici zapirata to diagonalo s senco podaje." },
      { njihovo: "Visoka bočna", posledica: "Za njima je prostor ob vsaki izgubi.", nas: "Prva podaja po osvojitvi na krilo za bočnega." },
      { njihovo: "Dva centralna vezna", posledica: "V sredini smo trije proti dvema.", nas: "V napadu premoč 3 proti 2 in hitre menjave strani, ki utrudijo bočna." },
    ],
    u15: [
      "Pravilo »eden napade, drugi pokriva« velja za oba centralna – vadimo ga tudi v vajah zadnje linije.",
      "Krili ostaneta visoko za protinapad; obrambno delo opravijo 6, osmici in bočna.",
    ],
    vaja: VAJA_3421,
  },
];
