// Metodika: razvoj hitrosti z žogo pri U-15 – sestavine, načela, merjenje in 6 vaj od tehnike do igre.
// Lastno besedilo in diagrami; povezano z modelom igre (PN1, PN4, N7) in programom hitrosti brez žoge (Priprave → Hitrost).
import type { Diagram, Vaja } from "./treningi.ts";

export const HZ_UVOD =
  "Hitrost z žogo ni samo hiter tek z žogo. Je hitrost, s katero igralec zazna priložnost, prvi dotik pošlje v prostor, vodi v polni hitrosti in akcijo zaključi, preden se obramba postavi. Na tekmi odloča v prehodih in v 1 proti 1 – zato jo treniramo sveže, kratko, z največjo namero in vedno z odločitvijo na koncu.";

export const HZ_SESTAVINE: { ime: string; kaj: string; merilo: string }[] = [
  { ime: "1. Zaznava in reakcija", kaj: "Kako hitro igralec prepozna prostor ali signal in začne.", merilo: "Čas od signala do prvega dotika." },
  { ime: "2. Prvi dotik v prostor", kaj: "Sprejem, ki žogo pošlje 3–5 m naprej v smer teka – brez ustavljanja.", merilo: "Drugi dotik že v teku (da/ne)." },
  { ime: "3. Vodenje v polni hitrosti", kaj: "Dolgi dotiki v prostoru (vsak 3.–4. korak), z vrhom stopala ali zunanjim delom.", merilo: "Čas 20 m z žogo in razlika do 20 m brez žoge." },
  { ime: "4. Sprememba smeri in ritma", kaj: "Zaviranje z žogo, rez, pospešek iz smeri – brez izgube nadzora.", merilo: "Čas na progi s 3 rezi, napake (žoga iz proge)." },
  { ime: "5. Hitrost pod pritiskom", kaj: "Telo med branilcem in žogo, pospešek mimo nasprotnika, zaključek.", merilo: "Uspešni preboji v 1 proti 1 iz zaostanka." },
  { ime: "6. Hitrost igre", kaj: "Kdaj voditi, kdaj podati: vodenje v prostor, ki ga nasprotnik še ni zaprl.", merilo: "Zaključki v 6–8 s po osvojitvi." },
];

export const HZ_NACELA: [string, string][] = [
  ["Sveži in na začetku.", "Hitrost z žogo takoj po ogrevanju, na MD-4 ali MD-3 – nikoli po utrujajoči vaji ali na MD-1 v velikem obsegu."],
  ["Kratko in z največjo namero.", "Ponovitev 3–6 s (10–30 m). Če ni največje hitrosti, ni hitrosti – samo kondicija."],
  ["Polni odmor.", "Odmor 45–90 s med ponovitvami (približno 1 : 12); serija se konča, ko čas pade za več kot 5 % ali tehnika razpade."],
  ["Tekmovanje in cilj.", "Vedno dvoboj, lov, čas ali gol na koncu – motivacija prinese največjo hitrost."],
  ["Odločitev na koncu.", "Vsaka vaja se konča z izbiro (vratca, podaja, strel), da hitrost ostane igralna, ne atletska."],
  ["Obe nogi in obe smeri.", "Enako ponovitev na levo in desno; šibkejša noga v vsaki seriji."],
];

export const HZ_U15: string[] = [
  "Igralci v hitri rasti (> 0,5 cm na mesec): pol obsega, več tehnike, manj zaviranj in rezov.",
  "Skupni obseg: 6–10 ponovitev na trening, največ 2 treninga s poudarkom hitrosti na teden.",
  "Pred hitrostjo z žogo vedno ogrevanje s spremembo smeri (Priprave → Ogrevanje A).",
  "Ne v mrazu brez dovolj ogrevanja; dolgi rokavi do prve serije.",
];

export const HZ_TEST: { test: string; izvedba: string; zapis: string }[] = [
  { test: "20 m brez žoge", izvedba: "Leteči ali stoječi start, 2 poskusa, boljši šteje.", zapis: "čas (s)" },
  { test: "20 m z vodenjem", izvedba: "Isti start, žoga mora prečkati črto pod nadzorom (v 2 m od igralca).", zapis: "čas (s)" },
  { test: "Primanjkljaj žoge", izvedba: "Razlika »z žogo – brez žoge«. Manjša razlika = boljša hitrost z žogo.", zapis: "s (cilj: zmanjšati)" },
  { test: "Proga s 3 rezi z žogo", izvedba: "5 m – rez – 5 m – rez – 5 m – rez – 5 m, L in D.", zapis: "čas + napake" },
];

export const HZ_TEST_OPOMBA =
  "Merimo na začetku priprav, po 6 tednih in na koncu sezone – vedno na isti podlagi, ob isti uri, z istim merilcem. Podatek vpiši v Razvoj igralca. Ciljnih vrednosti ne postavljamo, dokler ni izhodišča.";

// ---------- 1. Vodenje na signal (reakcija + vodenje) ----------
const dSignal: Diagram = {
  naslov: "Proga 25 × 12 m · dva igralca z žogo, trener za njima pokaže barvo vratc",
  sirina: 29,
  visina: 16,
  cone: [{ x: 2, y: 2, s: 25, v: 12 }],
  goli: [
    { x: 27, y: 4, navpicen: true, velikost: 2 },
    { x: 27, y: 8, navpicen: true, velikost: 2 },
    { x: 27, y: 12, navpicen: true, velikost: 2 },
  ],
  zoge: [
    { x: 4.6, y: 6.6 },
    { x: 4.6, y: 9.6 },
  ],
  igralci: [
    { x: 4, y: 6, ekipa: "A" },
    { x: 4, y: 9, ekipa: "B" },
    { x: 2, y: 13.5, ekipa: "N", oznaka: "T" },
  ],
  puscice: [
    { od: { x: 5, y: 6.2 }, do: { x: 26.2, y: 4 }, vrsta: "vodenje", oznaka: "zelena" },
    { od: { x: 5, y: 9.2 }, do: { x: 26.2, y: 12 }, vrsta: "vodenje" },
  ],
  legenda: [
    "Igralca ležita/sedita ob žogi ali vodita na mestu; trener (T) zakliče barvo ali dvigne kartonček",
    "Kdo prvi preči izbrana vratca z žogo pod nadzorom, dobi točko",
    "Napredno: trener pokaže dve vratci – igralca morata vsak v drugo (branje)",
  ],
};

const VAJA_HZ_SIGNAL: Vaja = {
  st: 1,
  naslov: "Vodenje na signal – dvoboj do izbranih vratc",
  del: "uvodni",
  zacetek: "0′",
  konec: "10′",
  cilj: "Hitra reakcija in pospešek z žogo; prvi dotik takoj v smer cilja.",
  kognitivniCilj: "Igralec zazna signal, izbere vratca in prvi dotik usmeri, preden se zažene (sestavini 1 in 3).",
  zacetniPolozaji: "Pari na startni črti, vsak z žogo; trener za njima, da igralca signala ne vidita vnaprej.",
  vloge: "Igralca tekmujeta; trener daje signal in šteje točke.",
  prostor: "Proga 25 × 12 m, 3 vratca (2 m) na koncu v treh barvah.",
  igralci: "Pari; 28 igralcev = 4 proge po 7 (3 pari + 1 čaka).",
  oprema: ["Stožci v 3 barvah", "Žoga na igralca", "Kartončki ali majice v 3 barvah"],
  intervali: "2 seriji × 4 ponovitve, odmor 45–60 s med ponovitvami, 2 min med serijama.",
  rotacije: "Zmagovalec ostane, poraženec gre na konec vrste (»kralj proge«).",
  potek: [
    "Igralca v startnem položaju z žogo (stoje, sede ali leže – menjaj).",
    "Trener zakliče ali pokaže barvo.",
    "Igralca vodita v polni hitrosti skozi izbrana vratca.",
  ],
  pravila: ["Točka, kdor prvi preči vratca z žogo pod nadzorom.", "Žoga več kot 2 m pred igralcem = ponovitev ne šteje."],
  poudarki: ["Prvi dotik v smer vratc, ne pod noge.", "Dolgi dotiki, vsak 3.–4. korak.", "Glava gor med vodenjem."],
  principi: ["PN1", "PN4"],
  progresija: ["Start sede ali leže.", "Dve vratci, vsak igralec v druga.", "Vodenje s šibkejšo nogo."],
  regresija: ["Signal z glasom in roko hkrati.", "Krajša proga (15 m)."],
  napake: [
    { napaka: "Kratki dotiki, igralec teče počasneje kot brez žoge.", popravek: "»Potisni žogo naprej in teci za njo – 3 koraki, dotik.«" },
    { napaka: "Pogled ves čas na žogo.", popravek: "»Poglej vratca vsak drugi dotik.«" },
  ],
  abc: {
    A: "Dve vratci, šibkejša noga, start leže.",
    B: "Osnovna oblika.",
    C: "Krajša proga, signal z glasom in roko.",
  },
  merila: ["Prvi dotik v smer cilja pri ≥ 4 od 5 startov.", "Vodenje brez izgube nadzora pri vseh ponovitvah."],
  povezavaSTekmo: "Osvojitev in takojšen odhod z žogo v prostor (PN1 prvi pogled naprej).",
  diagram: dSignal,
};

// ---------- 2. Prvi dotik v prostor in lov ----------
const dDotik: Diagram = {
  naslov: "Polje 30 × 16 m · podajalec, napadalec, lovec 2 m zadaj, 2 vratca na koncu",
  sirina: 34,
  visina: 20,
  cone: [{ x: 2, y: 2, s: 30, v: 16 }],
  goli: [
    { x: 32, y: 6, navpicen: true, velikost: 3 },
    { x: 32, y: 14, navpicen: true, velikost: 3 },
  ],
  zoge: [{ x: 2.6, y: 10.6 }],
  igralci: [
    { x: 2, y: 10, ekipa: "N", oznaka: "P" },
    { x: 9, y: 7.5, ekipa: "A" },
    { x: 6.5, y: 14, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 2.6, y: 10 }, do: { x: 8.4, y: 8 }, vrsta: "podaja" },
    { od: { x: 9.6, y: 7.6 }, do: { x: 15, y: 8.6 }, vrsta: "vodenje", oznaka: "1. dotik" },
    { od: { x: 15.6, y: 8.8 }, do: { x: 31, y: 13.6 }, vrsta: "vodenje" },
    { od: { x: 7.1, y: 13.8 }, do: { x: 14, y: 12.4 }, vrsta: "tek", oznaka: "lov" },
  ],
  legenda: [
    "P poda napadalcu (modri); lovec (rdeči) starta ob podaji, 2 m za njim",
    "Napadalec s prvim dotikom pošlje žogo 3–5 m naprej in vodi do vratc, ki jih izbere",
    "Lovec ujame ali izbije žogo = točka zanj",
  ],
};

const VAJA_HZ_DOTIK: Vaja = {
  st: 2,
  naslov: "Prvi dotik v prostor – pobeg pred lovcem",
  del: "glavni",
  zacetek: "0′",
  konec: "12′",
  cilj: "Sprejem z gibanjem: prvi dotik naprej v prostor in pospešek z žogo pod pritiskom od zadaj.",
  kognitivniCilj: "Igralec pred sprejemom preveri, kje je lovec, in izbere stran ter vratca, ki sta dlje od njega.",
  zacetniPolozaji: "Podajalec na začetni črti; napadalec 7 m pred njim s hrbtom ali bokom proti cilju, lovec 2 m za napadalcem.",
  vloge: "Napadalec pobegne in zaključi; lovec lovi; podajalec poda in nato postane lovec.",
  prostor: "30 × 16 m, 2 vratca 3 m na koncu.",
  igralci: "Trojke; 28 igralcev = 4 polja po 7.",
  oprema: ["Stožci", "Žoge pri podajalcu", "Majice"],
  intervali: "3 serije × 4 ponovitve na igralca, odmor 60 s, 2 min med serijami.",
  rotacije: "Podajalec → lovec → napadalec → podajalec.",
  potek: [
    "P poda po tleh; lovec starta ob podaji.",
    "Napadalec s prvim dotikom pošlje žogo naprej (stran od lovca).",
    "Vodi v polni hitrosti do vratc, ki so dlje od lovca.",
  ],
  pravila: [
    "Vodenje skozi vratca = 1 točka; skozi vratca na strani, ki je dlje od lovca = 2.",
    "Lovec ujame ali izbije žogo = 1 točka zanj.",
    "Brez drsečih startov; lovec samo od strani.",
  ],
  poudarki: ["Pogled čez ramo pred sprejemom.", "Prvi dotik 3–5 m, drugi že v teku.", "Telo med lovcem in žogo."],
  principi: ["N3", "PN1", "PN3"],
  progresija: ["Lovec bliže (1 m).", "Podaja iz zraka ali z boka.", "Napadalec sprejme s hrbtom proti cilju."],
  regresija: ["Lovec 4 m zadaj.", "Brez lovca – samo prvi dotik in čas."],
  napake: [
    { napaka: "Sprejem pod noge, nato šele odhod.", popravek: "»Prvi dotik je že korak naprej.«" },
    { napaka: "Napadalec vodi proti lovcu.", popravek: "»Poglej prej – pojdi na drugo stran.«" },
  ],
  abc: {
    A: "Lovec 1 m, podaja iz zraka.",
    B: "Lovec 2 m, podaja po tleh.",
    C: "Lovec 4 m ali brez lovca.",
  },
  merila: ["Drugi dotik v teku pri ≥ 4 od 5 ponovitev.", "Izbira vratc stran od lovca pri ≥ 4 od 5."],
  povezavaSTekmo: "Sprejem v prehodu s pritiskom od zadaj – prvi dotik odloči, ali pobegnemo (PN3 izhod iz cone pritiska).",
  diagram: dDotik,
};

// ---------- 3. Proga s spremembo smeri ----------
const dRezi: Diagram = {
  naslov: "Dve vzporedni progi 20 × 6 m · 3 rezi z žogo, tekmovanje parov",
  sirina: 24,
  visina: 16,
  cone: [
    { x: 2, y: 2, s: 20, v: 5 },
    { x: 2, y: 9, s: 20, v: 5 },
  ],
  stozci: [
    { x: 7, y: 3 }, { x: 12, y: 6 }, { x: 17, y: 3 },
    { x: 7, y: 10 }, { x: 12, y: 13 }, { x: 17, y: 10 },
  ],
  goli: [
    { x: 22, y: 4.5, navpicen: true, velikost: 2 },
    { x: 22, y: 11.5, navpicen: true, velikost: 2 },
  ],
  zoge: [
    { x: 2.6, y: 5 },
    { x: 2.6, y: 12 },
  ],
  igralci: [
    { x: 2, y: 4.4, ekipa: "A" },
    { x: 2, y: 11.4, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 3, y: 4.6 }, do: { x: 6.6, y: 3.6 }, vrsta: "vodenje" },
    { od: { x: 7.4, y: 3.6 }, do: { x: 11.6, y: 5.4 }, vrsta: "vodenje", oznaka: "rez" },
    { od: { x: 12.4, y: 5.4 }, do: { x: 16.6, y: 3.6 }, vrsta: "vodenje" },
    { od: { x: 17.4, y: 3.6 }, do: { x: 21.4, y: 4.4 }, vrsta: "vodenje" },
  ],
  legenda: [
    "Pri vsakem stožcu rez z žogo (notranji/zunanji del, povlek nazaj, prestop) in pospešek",
    "Para tekmujeta drug proti drugemu; zadnji del = sprint do vratc",
    "Menjaj stran rezov: ena serija levo, ena desno",
  ],
};

const VAJA_HZ_REZI: Vaja = {
  st: 3,
  naslov: "Rezi in pospeški z žogo – proga s tremi spremembami smeri",
  del: "glavni",
  zacetek: "0′",
  konec: "10′",
  cilj: "Zaviranje z žogo, sprememba smeri in pospešek iz smeri brez izgube nadzora.",
  kognitivniCilj: "Igralec si pred startom izbere rez in ga pri zadnjem stožcu spremeni na trenerjev klic.",
  zacetniPolozaji: "Pari na dveh vzporednih progah, vsak z žogo.",
  vloge: "Tekmovalca; trener ob strani kliče spremembo pri zadnjem stožcu.",
  prostor: "2 progi 20 × 6 m, stožci na 5, 10 in 15 m v cik-cak, vratca na koncu.",
  igralci: "Pari; 28 igralcev = 4 postaje s po 2 progama.",
  oprema: ["Stožci", "4 mala vratca ali stožci za vratca", "Žoga na igralca"],
  intervali: "2 seriji × 4 ponovitve, odmor 45–60 s, 2 min med serijami.",
  rotacije: "Po vsaki ponovitvi zamenjava proge; serija 2 rezi v drugo smer.",
  potek: [
    "Start na znak; vodenje do prvega stožca.",
    "Rez in pospešek do naslednjega stožca – trikrat.",
    "Zadnjih 5 m sprint z žogo skozi vratca.",
  ],
  pravila: ["Zmaga, kdor prvi preči vratca z žogo pod nadzorom.", "Žoga zunaj proge = poraz v ponovitvi.", "Vsaka serija vsaj en rez s šibkejšo nogo."],
  poudarki: ["Pred rezom krajši koraki in nizek položaj.", "Po rezu prvi dotik daleč naprej.", "Pospešek iz reza je pomembnejši od samega reza."],
  principi: ["N7"],
  progresija: ["Trener pri zadnjem stožcu zakliče smer (levo/desno).", "Pasiven branilec pri zadnjem stožcu.", "Proga 15 m (več zaviranja)."],
  regresija: ["Stožci na 6 m.", "Brez tekmovanja – samo tehnika v srednjem tempu."],
  napake: [
    { napaka: "Rez v polni hitrosti brez zaviranja – žoga uide.", popravek: "»Zaviraj z dvema kratkima korakoma, nato rez.«" },
    { napaka: "Po rezu kratki dotiki, ni pospeška.", popravek: "»Rez – in žogo daleč naprej.«" },
  ],
  abc: {
    A: "Klic smeri pri zadnjem stožcu, šibkejša noga.",
    B: "Osnovna oblika.",
    C: "Stožci na 6 m, srednji tempo prva serija.",
  },
  merila: ["Brez izgube žoge pri ≥ 3 od 4 ponovitev.", "Čas proge se v seriji ne poslabša za več kot 5 %."],
  povezavaSTekmo: "Krilo v 1 proti 1: zaviranje, rez in pospešek mimo branilca (N7 ustvarjanje 1v1 na krilu).",
  diagram: dRezi,
};

// ---------- 4. 1 proti 1 iz zaostanka ----------
const dEnaNaEna: Diagram = {
  naslov: "Polje 30 × 20 m z golom in vratarjem · napadalec z žogo, branilec štarta s strani",
  sirina: 34,
  visina: 24,
  cone: [{ x: 2, y: 2, s: 30, v: 20 }],
  goli: [{ x: 32, y: 12, navpicen: true, velikost: 5 }],
  zoge: [{ x: 4.6, y: 12.6 }],
  igralci: [
    { x: 30.5, y: 12, ekipa: "GK" },
    { x: 4, y: 12, ekipa: "A" },
    { x: 10, y: 3, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 5, y: 12.4 }, do: { x: 24, y: 13.2 }, vrsta: "vodenje" },
    { od: { x: 10.4, y: 3.6 }, do: { x: 18, y: 11 }, vrsta: "tek", oznaka: "branilec" },
  ],
  legenda: [
    "Napadalec starta z žogo; branilec ob istem znaku s strani (8 m prednosti za napadalca)",
    "Napadalec mora pred branilcem zasesti linijo do gola in zaključiti v 6 s",
    "Branilec: osvojitev in vodenje čez začetno črto = točka",
  ],
};

const VAJA_HZ_ENA: Vaja = {
  st: 4,
  naslov: "1 proti 1 iz zaostanka – hitrost pod pritiskom in zaključek",
  del: "glavni",
  zacetek: "0′",
  konec: "14′",
  cilj: "Pospešek z žogo, zaščita žoge s telesom pred branilcem s strani in zaključek v polni hitrosti.",
  kognitivniCilj: "Igralec izbere pot: ravno v gol ali prečno pred branilca, da mu zapre pot do žoge.",
  zacetniPolozaji: "Napadalci z žogami na začetni črti, branilci na stranski črti 8 m naprej; vratar v golu.",
  vloge: "Napadalec preboj in zaključek; branilec lovi s strani; vratar brani.",
  prostor: "30 × 20 m, velik gol z vratarjem.",
  igralci: "2 vrsti + vratar; 28 igralcev = 2 polji po 14 (vsako z vratarjem).",
  oprema: ["2 velika gola", "Stožci", "Žoge pri napadalcih", "Majice"],
  intervali: "3 serije × 3 ponovitve na igralca, 2–3 min aktivnega odmora (podaje v paru), 7 min med serijami.",
  rotacije: "Napadalec → branilec → napadalec; strani branilcev menjaj po vsaki seriji.",
  potek: [
    "Na znak oba štartata.",
    "Napadalec vodi proti golu in s telesom zapre pot branilcu.",
    "Zaključek v 6 s od znaka.",
  ],
  pravila: ["Gol = 2, strel v okvir = 1 (v 6 s).", "Branilec: odvzem in vodenje čez začetno črto = 1.", "Odvzem samo s strani ali spredaj – drsni štart samo od strani."],
  poudarki: ["Prvih 5 m največji pospešek.", "Prečno pred branilca – telo med njim in žogo.", "Zaključek brez ustavljanja."],
  principi: ["PN4", "N7", "N8"],
  progresija: ["Branilec bliže (6 m).", "Branilec s hrbta.", "Zaključek samo s šibkejšo nogo za 2 točki."],
  regresija: ["Branilec 10 m.", "Brez vratarja – vodenje skozi vratca."],
  napake: [
    { napaka: "Napadalec vodi naravnost in branilec ga dohiti od strani.", popravek: "»Prečkaj pred njim – vzemi mu linijo.«" },
    { napaka: "Pred strelom upočasni in uredi žogo.", popravek: "»Zadnji dotik že pripravi strel.«" },
  ],
  abc: {
    A: "Branilec 6 m ali s hrbta.",
    B: "Branilec 8 m s strani.",
    C: "Branilec 10 m, vratca namesto gola.",
  },
  merila: ["Zaključek v 6 s pri ≥ 60 % ponovitev.", "Prečkanje pred branilca pri ≥ 3 od 5 ponovitev, ko je branilec blizu."],
  povezavaSTekmo: "Protinapad, ko branilec teče s strani: kdo prej zasede linijo, ta zaključi (PN4).",
  diagram: dEnaNaEna,
};

// ---------- 5. Protinapad 3 proti 2 z vodenjem v prostor ----------
const dProtinapad: Diagram = {
  naslov: "Polje 40 × 30 m · 3 napadalci proti 2 branilcema + 1 lovec, zaključek v 8 s",
  sirina: 44,
  visina: 34,
  cone: [{ x: 2, y: 2, s: 40, v: 30 }],
  goli: [{ x: 42, y: 17, navpicen: true, velikost: 5 }],
  zoge: [{ x: 8.6, y: 17.6 }],
  igralci: [
    { x: 40.5, y: 17, ekipa: "GK" },
    { x: 8, y: 17, ekipa: "A" },
    { x: 8, y: 7, ekipa: "A" },
    { x: 8, y: 27, ekipa: "A" },
    { x: 30, y: 13, ekipa: "B" },
    { x: 30, y: 21, ekipa: "B" },
    { x: 3, y: 23.5, ekipa: "B", oznaka: "L" },
  ],
  puscice: [
    { od: { x: 9, y: 17.4 }, do: { x: 22, y: 17.4 }, vrsta: "vodenje", oznaka: "v prostor" },
    { od: { x: 8.6, y: 7.4 }, do: { x: 26, y: 6 }, vrsta: "tek" },
    { od: { x: 8.6, y: 27 }, do: { x: 26, y: 28 }, vrsta: "tek" },
    { od: { x: 3.6, y: 23.2 }, do: { x: 14, y: 21.6 }, vrsta: "tek", oznaka: "lovec" },
  ],
  legenda: [
    "Srednji napadalec vodi v prostor, dokler branilec ne pristopi; krili tečeta široko",
    "Lovec (L) starta 2 s za napadalci – čez 8 s nastane 3 proti 3",
    "Odločitev: vodi naprej ali podaj na prost bok, ko branilec pristopi",
  ],
};

const VAJA_HZ_PROTINAPAD: Vaja = {
  st: 5,
  naslov: "Protinapad 3 proti 2 + lovec – vodi, dokler ne pristopijo",
  del: "glavni",
  zacetek: "0′",
  konec: "16′",
  cilj: "Hitrost z žogo v prehodu: vodenje v prostor, ki veže branilca, in pravočasna podaja na prost bok.",
  kognitivniCilj: "Igralec z žogo bere branilca: dokler ne pristopi, vodi; ko pristopi, poda (sestavina 6 – hitrost igre).",
  zacetniPolozaji: "3 napadalci na lastni tretjini (sredina + dva boka), 2 branilca 20 m naprej, lovec za napadalci.",
  vloge: "Napadalci zaključijo v 8 s; branilca zavlačujeta; lovec se vrača in ustvari 3 proti 3.",
  prostor: "40 × 30 m, velik gol z vratarjem.",
  igralci: "6 + vratar na val, 2 vala izmenično; 28 igralcev = 2 polji.",
  oprema: ["2 velika gola", "Stožci", "Žoge pri trenerju", "Majice"],
  intervali: "4 serije × 2 vala na igralca, odmor 60–90 s, 2 min med serijami.",
  rotacije: "Napadalci → branilci → lovec → čakajo; vloga srednjega napadalca se menja.",
  potek: [
    "Trener poda srednjemu napadalcu = osvojitev.",
    "Srednji vodi v prostor, krili tečeta široko in v globino.",
    "Ko branilec pristopi, podaja na prost bok; zaključek v 8 s.",
  ],
  pravila: ["Gol v 8 s = 2, gol po 8 s = 1.", "Branilca: osvojitev in podaja trenerju = 1.", "Ofsajd velja od sredine polja."],
  poudarki: ["Vodi v prostor, ne v branilca.", "Podaja v trenutku, ko branilec pristopi – ne prej, ne pozneje.", "Krila: široko in pred žogo."],
  principi: ["PN1", "PN2", "PN4"],
  progresija: ["Lovec starta 1 s za napadalci.", "Zaključek v 6 s.", "3 proti 3 brez lovca."],
  regresija: ["Brez lovca (čisti 3 proti 2).", "10 s za zaključek."],
  napake: [
    { napaka: "Prezgodnja podaja – branilec ni vezan, prestreže.", popravek: "»Vodi, dokler ne pride k tebi.«" },
    { napaka: "Predolgo vodenje v dva branilca.", popravek: "»Ko pristopi, je bok prost – podaj.«" },
  ],
  abc: {
    A: "Lovec 1 s, zaključek v 6 s.",
    B: "Osnovna oblika.",
    C: "Brez lovca, 10 s.",
  },
  merila: ["Zaključek v 8 s pri ≥ 60 % valov.", "Podaja ob pristopu branilca pri ≥ 3 od 5 valov (opazovalec)."],
  povezavaSTekmo: "Po osvojitvi na sredini: hitrost z žogo veže branilca in odpre bok (PN1, PN4).",
  diagram: dProtinapad,
};

// ---------- 6. Igra z bonusom za hitrost ----------
const dIgra: Diagram = {
  naslov: "Igra 7 proti 7 + 2 vratarja · 50 × 35 m · srednja cona 10 m",
  sirina: 54,
  visina: 39,
  cone: [
    { x: 2, y: 2, s: 50, v: 35 },
    { x: 22, y: 2, s: 10, v: 35, oznaka: "srednja cona", poudarjena: true },
  ],
  goli: [
    { x: 2, y: 19.5, navpicen: true, velikost: 5 },
    { x: 52, y: 19.5, navpicen: true, velikost: 5 },
  ],
  zoge: [{ x: 16.6, y: 20.6 }],
  igralci: [
    { x: 3.5, y: 19.5, ekipa: "GK" },
    { x: 50.5, y: 19.5, ekipa: "GK" },
    { x: 16, y: 20, ekipa: "A" },
    { x: 10, y: 10, ekipa: "A" },
    { x: 10, y: 30, ekipa: "A" },
    { x: 20, y: 9, ekipa: "A" },
    { x: 34, y: 28, ekipa: "A" },
    { x: 38, y: 12, ekipa: "A" },
    { x: 44, y: 22, ekipa: "A" },
    { x: 18, y: 15, ekipa: "B" },
    { x: 24, y: 26, ekipa: "B" },
    { x: 30, y: 14, ekipa: "B" },
    { x: 36, y: 22, ekipa: "B" },
    { x: 42, y: 30, ekipa: "B" },
    { x: 44, y: 14, ekipa: "B" },
    { x: 12, y: 24, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 17, y: 20.6 }, do: { x: 33, y: 20.6 }, vrsta: "vodenje", oznaka: "čez cono" },
  ],
  legenda: [
    "Normalna igra; gol po vodenju čez srednjo cono v 6 s po osvojitvi = 2",
    "Srednjo cono z žogo lahko preči samo igralec z vodenjem (ne s podajo) – nagrada za hitrost z žogo",
    "Napredno: gol po preboju 1 proti 1 v napadalni tretjini = 2",
  ],
};

const VAJA_HZ_IGRA: Vaja = {
  st: 6,
  naslov: "Igra 7 proti 7 – bonus za vodenje čez srednjo cono",
  del: "glavni",
  zacetek: "0′",
  konec: "20′",
  cilj: "Prenos hitrosti z žogo v igro: prepoznati prostor za vodenje in ga izkoristiti v polni hitrosti.",
  kognitivniCilj: "Igralec po osvojitvi izbere: vodi v prazen prostor ali poda – vodenje samo, ko je prostor pred njim.",
  zacetniPolozaji: "Dve ekipi v formaciji 1-3-2-1 (skrajšano), srednja cona označena.",
  vloge: "Ekipa v posesti išče vodenje v prostor; ekipa brez žoge zapira srednjo cono.",
  prostor: "50 × 35 m, srednja cona 10 m, 2 velika gola.",
  igralci: "14 + 2 vratarja; 28 igralcev = 2 igrišči ali 3 ekipe z menjavo.",
  oprema: ["2 velika gola", "Stožci za cono", "Majice", "Žoge za goli"],
  intervali: "4 × 4 min, odmor 2 min.",
  rotacije: "Pri 3 ekipah zmagovalec ostane, odmor za ekipo zunaj.",
  potek: ["Vsak začetek pri vratarju.", "Igra po pravilih; trener šteje vodenja čez cono.", "Po seriji vprašanje: »Kdaj je bil prostor za vodenje?«"],
  pravila: ["Gol = 1; gol po vodenju čez srednjo cono v 6 s po osvojitvi = 2.", "Srednjo cono z žogo preči samo vodenje.", "Brez omejitve dotikov."],
  poudarki: ["Prostor pred tabo = vodi; zaprto = podaj.", "Dolgi dotiki v prostoru, kratki v gneči.", "Po vodenju takoj odločitev – podaja ali strel."],
  principi: ["PN1", "PN2", "N7"],
  progresija: ["Gol po preboju 1 proti 1 v napadalni tretjini = 2.", "6 proti 6 (več prostora)."],
  regresija: ["Srednjo cono lahko preči tudi podaja.", "Večje igrišče."],
  napake: [
    { napaka: "Vodenje v gnečo, izguba.", popravek: "»Je prostor pred tabo? Če ne – podaj.«" },
    { napaka: "Nihče ne vodi, vse podaje prečno.", popravek: "»Prazen prostor pred tabo je povabilo – pojdi.«" },
  ],
  abc: {
    A: "Bonus tudi za preboj 1 proti 1.",
    B: "Osnovna pravila.",
    C: "Cono lahko preči tudi podaja.",
  },
  merila: ["Vsaj 3 vodenja čez cono na ekipo na serijo.", "Izgube po vodenju v gneči ≤ 2 na ekipo na serijo."],
  povezavaSTekmo: "Po osvojitvi v sredini igrišča je prazen prostor pred igralcem najhitrejša pot do gola (PN1).",
  diagram: dIgra,
};

export const HZ_VAJE: { stopnja: string; vaja: Vaja }[] = [
  { stopnja: "Reakcija + vodenje", vaja: VAJA_HZ_SIGNAL },
  { stopnja: "Prvi dotik v prostor", vaja: VAJA_HZ_DOTIK },
  { stopnja: "Sprememba smeri", vaja: VAJA_HZ_REZI },
  { stopnja: "Pod pritiskom", vaja: VAJA_HZ_ENA },
  { stopnja: "Hitrost igre", vaja: VAJA_HZ_PROTINAPAD },
  { stopnja: "Igra", vaja: VAJA_HZ_IGRA },
];

export const HZ_TEDEN: [string, string][] = [
  ["MD-4", "Glavni dan: vaja 1 ali 3 (10′) po ogrevanju + vaja 4 ali 5 (14–16′). Skupaj 8–10 ponovitev v polni hitrosti."],
  ["MD-3", "Hitrost v igri: vaja 5 ali 6 – manj ponovitev, več odločanja."],
  ["MD-1", "Samo aktivacija: 3–4 kratki starti z žogo (vaja 1, 10–15 m), polni odmor."],
  ["Blok 6 tednov", "T1–2 tehnika in vodenje (vaje 1–3) · T3–4 pod pritiskom (vaja 4) · T5–6 igra (vaji 5–6) · test na začetku in koncu."],
];

// ---------- Zimske priprave T1–T9 (11. 1. – 13. 3. 2027) ----------
// Hitrost z žogo je del dneva hitrosti (MD-2 oz. trening 3), takoj po ogrevanju in prvih korakih brez žoge.
export const HZ_PRIPRAVE_UVOD =
  "V pripravah hitrost z žogo sledi programu hitrosti brez žoge: najprej tehnika in reakcija, nato pod pritiskom, na koncu v igri. Izvaja se na dan hitrosti takoj po prvih korakih brez žoge, ko so igralci še sveži.";

export const HZ_PRIPRAVE_PRAVILA: string[] = [
  "Šteje v volumen hitrosti tedna: za vsako ponovitev z žogo ena ponovitev brez žoge manj, skupni metri ostanejo kot v razporedu zgoraj.",
  "Igralci v obdobju hitre rasti: polovica ponovitev pri vajah 3 in 4 (rezi, zaviranje), brez omejitev pri vajah 1, 2 in 6.",
  "Serija se konča, ko čas pade ali žoga uide iz nadzora – takrat je vaja postala kondicija.",
  "Na MD-1 v pripravah samo vaja 1 kot aktivacija (3–4 starti 10–15 m).",
];

export const HZ_PRIPRAVE: { teden: string; kdaj: string; vaje: string; odmerek: string }[] = [
  { teden: "T1", kdaj: "MD-2 + test", vaje: "Vaja 1 (vodenje na signal). Test 20 m z vodenjem takoj za testom 30 m na drugem treningu.", odmerek: "2 × 4 po 15 m, odmor 45 s" },
  { teden: "T2", kdaj: "Trening 3 (hitrost)", vaje: "Vaja 1 + vaja 2 (prvi dotik v prostor, lovec 3 m zadaj).", odmerek: "2 × 4 + 2 × 4" },
  { teden: "T3", kdaj: "MD-2", vaje: "Vaja 2 + vaja 3 (proga s tremi rezi, rez 45°).", odmerek: "2 × 4 + 2 × 3 v vsako smer" },
  { teden: "T4", kdaj: "Trening 3", vaje: "Vaja 3 (rez 90°) + vaja 4 (1 proti 1 iz zaostanka).", odmerek: "2 × 3 v vsako smer + 2 × 4" },
  { teden: "T5", kdaj: "MD-2", vaje: "Vaja 4 + vaja 5 (protinapad 3 proti 2 + lovec) – prenos hitrosti v protinapad.", odmerek: "1 × 4 + 3 serije × 3′" },
  { teden: "T6", kdaj: "Razbremenitev", vaje: "Samo vaja 1; intenzivnost ostane, volumen −40 %.", odmerek: "1 × 4" },
  { teden: "T7", kdaj: "MD-2 + MD-3", vaje: "MD-2: vaja 5. MD-3: vaja 6 (7 proti 7, bonus za vodenje čez srednjo cono) kot ena od igralnih oblik.", odmerek: "3 × 3′ · 3 × 5′" },
  { teden: "T8", kdaj: "Trening 3 + ponovni test", vaje: "Ponovni test 20 m z vodenjem in proga s 3 rezi, nato kratko vaja 2.", odmerek: "test + 1 × 4" },
  { teden: "T9", kdaj: "MD-2 pred prvenstvom", vaje: "Vaja 1 (reakcija) + vaja 6 v kratkih serijah – svežina in hitrost igre.", odmerek: "1 × 4 + 2 × 4′" },
];
