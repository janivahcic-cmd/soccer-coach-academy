// Elite Tactical Development – štiritedenski program: treningi 4, 6 in 7 (po urniku 70/75 min – lib/program-urnik.ts).
// Treningi 1, 2, 5, 8 = program Third Man & Triangle Play; trening 3 = predloga-central-overload.
// Vaje iz zbirke (lib/central-overload.ts) z dopolnjenimi polji 8.2. 31 igralcev (28 + 3 vratarji), 65 × 30 m. Brez imen igralcev.
import type { Diagram, Trening, Vaja } from "./treningi.ts";
import { poUrniku } from "./program-urnik.ts";
import { KAZALNIKI_CO, vajeCO } from "./central-overload.ts";
import { SKLOP_CO } from "./trening-central-overload.ts";
import { dIgra9, treningiProgram } from "./program-trikotniki.ts";

// --- Diagrami ---------------------------------------------------------------------

const dRondo63: Diagram = {
  naslov: "Rondo 6v3 – ena od 3 mrež (18 × 18 m)",
  sirina: 18,
  visina: 18,
  stozci: [{ x: 0, y: 0 }, { x: 18, y: 0 }, { x: 0, y: 18 }, { x: 18, y: 18 }],
  zoge: [{ x: 1.3, y: 13.6 }],
  igralci: [
    { x: 0.6, y: 5, ekipa: "A" },
    { x: 0.6, y: 13, ekipa: "A" },
    { x: 9, y: 0.6, ekipa: "A" },
    { x: 9, y: 17.4, ekipa: "A" },
    { x: 17.4, y: 9, ekipa: "A" },
    { x: 11, y: 10, ekipa: "A" },
    { x: 5, y: 7, ekipa: "B" },
    { x: 8.5, y: 13.8, ekipa: "B" },
    { x: 12.5, y: 5.5, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 1.4, y: 12.9 }, do: { x: 10.3, y: 10.2 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 11.2, y: 10.8 }, do: { x: 9.4, y: 16.6 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 9.8, y: 16.8 }, do: { x: 16.8, y: 9.6 }, vrsta: "podaja", oznaka: "3" },
  ],
  legenda: ["Točka: 8 podaj ali kombinacija tretjega igralca čez linijo branilcev (prikazano: podaja v sredino, odložitev, tretji)", "Trije branilci pritiskajo skupaj in zapirajo sredino"],
};

const dIgra86: Diagram = {
  naslov: "Igra 8v8 + 2 vratarja (40 × 30 m) in 6v6 + nevtralni (25 × 30 m)",
  sirina: 65,
  visina: 30,
  cone: [
    { x: 0, y: 0, s: 39.5, v: 30, oznaka: "8v8 + 2 vratarja" },
    { x: 40.5, y: 0, s: 24.5, v: 30, oznaka: "6v6 + N" },
  ],
  goli: [
    { x: 0, y: 15, navpicen: true, velikost: 5 },
    { x: 39.5, y: 15, navpicen: true, velikost: 5 },
    { x: 41, y: 15, navpicen: true, velikost: 3 },
    { x: 65, y: 15, navpicen: true, velikost: 3 },
  ],
  zoge: [{ x: 15.4, y: 16.4 }],
  igralci: [
    { x: 1.2, y: 15, ekipa: "GK" },
    { x: 38.3, y: 15, ekipa: "GK" },
    { x: 8, y: 10, ekipa: "A", oznaka: "4" },
    { x: 8, y: 20, ekipa: "A", oznaka: "5" },
    { x: 14, y: 15, ekipa: "A", oznaka: "6" },
    { x: 20, y: 9, ekipa: "A", oznaka: "8" },
    { x: 22, y: 21, ekipa: "A", oznaka: "10" },
    { x: 31, y: 15, ekipa: "A", oznaka: "9" },
    { x: 28, y: 4, ekipa: "A", oznaka: "11" },
    { x: 28, y: 26, ekipa: "A", oznaka: "7" },
    { x: 16.5, y: 20.5, ekipa: "B" },
    { x: 21, y: 4, ekipa: "B" },
    { x: 25, y: 16, ekipa: "B" },
    { x: 30, y: 9, ekipa: "B" },
    { x: 30, y: 21, ekipa: "B" },
    { x: 34, y: 11.5, ekipa: "B" },
    { x: 12, y: 5, ekipa: "B" },
    { x: 12, y: 25, ekipa: "B" },
    { x: 45, y: 10, ekipa: "A" },
    { x: 45, y: 20, ekipa: "A" },
    { x: 52, y: 15, ekipa: "A" },
    { x: 56, y: 8, ekipa: "A" },
    { x: 57, y: 22, ekipa: "A" },
    { x: 61, y: 15, ekipa: "A" },
    { x: 47, y: 15, ekipa: "B" },
    { x: 51, y: 10, ekipa: "B" },
    { x: 52, y: 20, ekipa: "B" },
    { x: 59, y: 11, ekipa: "B" },
    { x: 60, y: 19.5, ekipa: "B" },
    { x: 62, y: 5, ekipa: "B" },
    { x: 52.5, y: 28.5, ekipa: "N", oznaka: "N" },
  ],
  puscice: [
    { od: { x: 14.6, y: 14.4 }, do: { x: 19.4, y: 9.6 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 20.8, y: 9.4 }, do: { x: 30.3, y: 14.4 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 30.4, y: 15.6 }, do: { x: 22.8, y: 20.4 }, vrsta: "podaja", oznaka: "3" },
  ],
  legenda: ["Levo 8v8 (v polju 4, 5, 6, 8, 10, 7, 9, 11): gol po kombinaciji tretjega igralca = 2 (prikazano: 6 → 8 → 9 → odložitev 10)", "Desno 6v6 na mala gola, vratar kot nevtralni (N) igra z ekipo v posesti; po 2 serijah menjava igrišč"],
};

const dIgra2D: Diagram = {
  ...dIgra86,
  naslov: "Igra na največ 2 dotika v sredini – 8v8 + 2 vratarja in 6v6 + nevtralni",
  legenda: ["Največ 2 dotika v srednjem delu igrišča; v zadnji tretjini in pri izhodu iz pritiska prosto (3. dotik dovoljen)", "Gol po menjavi strani ali tretjem igralcu = 2"],
};

const dIgra235: Diagram = {
  ...dIgra9,
  naslov: "9v9 + 5 s prehodom v 2-3-5 (50 × 30 m) + zaključna postaja (15 × 30 m)",
  legenda: ["Pred vstopom v zaključno cono ekipa zavzame 2-3-5: 2 CB, 3 v drugi liniji (6 + bočni v notranjem položaju), 5 v napadalni liniji", "Vstop v zaključno cono s kombinacijo tretjega igralca; v coni se akcija konča s strelom"],
};

// --- Skupne vaje -----------------------------------------------------------------------

function aktivacija(st: number, doo: string, poudarek: string): Vaja {
  return {
    st,
    naslov: `Aktivacija z žogo – ${poudarek}`,
    del: "uvodni",
    zacetniPolozaji: "4 kvadrati 15 × 15 m po 7 igralcev, 2 žogi na kvadrat; vratarji s trenerjem vratarjev.",
    vloge: "Vsi – podaja, pogled pred sprejemom, gibanje po podaji.",
    napake: [{ napaka: "Po podaji igralec stoji.", popravek: "»Podaj in se premakni!«" }],
    zacetek: "0′",
    konec: doo,
    cilj: `Dinamična aktivacija z žogo: ${poudarek}.`,
    kognitivniCilj: "Pogled pred sprejemom – igralec ve, kam bo igral, preden dobi žogo.",
    prostor: "4 kvadrati 15 × 15 m.",
    igralci: "28 v 4 skupinah po 7; vratarji s trenerjem vratarjev.",
    oprema: ["16 stožcev", "8 žog"],
    intervali: "Mobilnost z žogo, podajalni vzorci, 4 × 10 m pospešek.",
    rotacije: "Menjava smeri in noge vsake 2 min.",
    potek: ["Mobilnost, podaja in tek za podajo; sprejem v smer nadaljevanja; 4 kratki pospeški."],
    pravila: ["2 dotika."],
    poudarki: ["Odprto telo pred sprejemom.", "Prvi dotik v smer igre."],
    principi: ["N3"],
    progresija: ["En dotik."],
    regresija: ["3 dotiki."],
    abc: { A: "En dotik.", B: "2 dotika.", C: "2 dotika, poudarek na pogledu pred sprejemom." },
    merila: ["Podaje brez ustavljanja ≥ 8/10."],
    povezavaSTekmo: "Ostrina od prve minute in skupen jezik treninga.",
  };
}

function umiritev(st: number, od: string, vprasanje: string): Vaja {
  return {
    st,
    naslov: "Umiritev in povratna informacija",
    del: "zakljucni",
    zacetniPolozaji: "Krog ob igrišču.",
    vloge: "Igralci odgovarjajo, trener vprašuje.",
    napake: [{ napaka: "Igralci opisujejo samo izid.", popravek: "»Kaj si videl, preden si se odločil?«" }],
    zacetek: od,
    konec: "90′",
    cilj: "Umiritev in ubeseditev ključnega principa treninga.",
    kognitivniCilj: vprasanje,
    prostor: "Ob igrišču.",
    igralci: "Vsi.",
    oprema: ["—"],
    intervali: "Lahek tek, nato kratek pogovor.",
    rotacije: "Brez rotacij.",
    potek: [`Lahek tek, nato vprašanje: »${vprasanje}«`],
    pravila: ["Dodatni sloji takoj."],
    poudarki: ["Poglej → prepoznaj → odloči se → izvedi."],
    principi: [],
    progresija: [],
    regresija: [],
    abc: { A: "»Kdaj si izbral 3. dotik in zakaj?«", B: "»Kdo je bil tretji igralec?«", C: "»Kam pogledaš pred sprejemom?«" },
    merila: ["Vsaj 3 igralci navedejo konkreten primer."],
    povezavaSTekmo: "Skupen jezik: »sredina«, »tretji«, »zamenjaj stran«, »zaključi«.",
  };
}

/** Vaja iz zbirke z novim časom in dopolnjenimi polji 8.2. */
const izZbirke = (n: number, st: number, od: string, doo: string, dodatno: Partial<Vaja>): Vaja => ({ ...vajeCO[n - 1], st, zacetek: od, konec: doo, ...dodatno });

const igra86 = (st: number, od: string, doo: string, dvaDotika: boolean): Vaja => ({
  st,
  naslov: dvaDotika ? "Igra na največ 2 dotika (8v8 + 6v6)" : "Prilagojena igra 8v8 + 6v6 – gol po tretjem igralcu = 2",
  del: "glavni",
  zacetniPolozaji: "40 × 30 m (8v8 + 2 vratarja, velika gola) in 25 × 30 m (6v6 + vratar kot nevtralni, mala gola).",
  vloge: "Ekipa v posesti – trikotnik, tretji igralec, širina in globina; ekipa brez žoge – pritisk in kompaktnost; nevtralni – z ekipo v posesti.",
  napake: dvaDotika
    ? [{ napaka: "Igralec izgubi žogo, ker na silo igra z 2 dotikoma.", popravek: "»3. dotik je dovoljen, ko ga potrebuješ za izhod – poglej pred sprejemom!«" }]
    : [{ napaka: "9 ne veže zadnje linije.", popravek: "»Zveži zadnjo linijo!«" }],
  zacetek: od,
  konec: doo,
  cilj: dvaDotika ? "Hitro kroženje žoge, kadar je prostor za to – hitrost odločanja in izvedbe." : "Tretji igralec in povezava sredine z napadom v igri z goli.",
  kognitivniCilj: dvaDotika ? "Kdaj zadoščata 2 dotika in kdaj je pravilen 3. dotik ali vodenje?" : "Ko 9 odloži, kdo napade prostor za linijo?",
  prostor: "40 × 30 m + 25 × 30 m.",
  igralci: "18 (8v8 + 2 vratarja) + 13 (6v6 + vratar kot nevtralni).",
  oprema: ["2 velika gola", "2 mala gola", "Majice v 3 barvah", "Žoge za goli"],
  intervali: "3 × 3,5 min, 1 min odmora.",
  rotacije: "Po 2 serijah menjava igrišč (3 igralci iz vsake ekipe).",
  potek: dvaDotika
    ? ["Serija 1: prosto.", "Serija 2–3: največ 2 dotika v srednjem delu, v zadnji tretjini prosto."]
    : ["Prosta igra; dvojna točka za gol po kombinaciji tretjega igralca."],
  pravila: dvaDotika
    ? ["Največ 2 dotika v srednjem delu; 3. dotik dovoljen za izhod iz pritiska ali prodor (trener presodi).", "Gol po menjavi strani ali tretjem igralcu = 2."]
    : ["Gol po kombinaciji tretjega igralca = 2.", "Po izgubi 5 s protipritiska."],
  poudarki: dvaDotika ? ["Poglej → prepoznaj → odloči se → izvedi.", "Hitrost z natančnostjo."] : ["Ena osmica podpira, druga napada globino.", "9 kot povezovalni igralec."],
  principi: dvaDotika ? ["N3", "N6", "PO2"] : ["N2", "N4", "N8"],
  progresija: dvaDotika ? ["2 dotika na celem igrišču (samo A-skupina)."] : ["Največ 2 dotika v sredini.", "Lažna 9 (modul 5): gol po vteku v prostor, ki ga je sprostila spuščena 9 = 2."],
  regresija: dvaDotika ? ["3 dotiki v sredini."] : ["Brez dvojne točke."],
  abc: dvaDotika ? { A: "2 dotika povsod razen zadnje tretjine.", B: "2 dotika v sredini.", C: "3 dotiki v sredini." } : { A: "2 dotika v sredini.", B: "Osnovna pravila.", C: "Nevtralni v ekipi s C." },
  merila: dvaDotika ? ["Izgube po 3+ dotikih v sredini ≤ 2 na serijo na ekipo."] : ["≥ 1 gol po tretjem igralcu na ekipo v 2 serijah."],
  povezavaSTekmo: dvaDotika ? "Hitro kroženje žoge proti organiziranemu presingu." : "Povezava sredine in napada v tekmi.",
  diagram: dvaDotika ? dIgra2D : dIgra86,
});

const KONTROLA = (fokus: string): Trening["kontrolaKakovosti"] => [
  { kriterij: "Povezanost s ciljem", cilj: fokus },
  { kriterij: "Obremenitev", cilj: "90 min, MD-4 ali MD-3; sRPE 6–7." },
  { kriterij: "Aktivni čas igralcev", cilj: "Vzporedne postaje, čakanje ≤ 1 min." },
  { kriterij: "Zaključki", cilj: "Načrtovano 4–5 zaključkov na igralca v zaključnem bloku." },
  { kriterij: "Prenos v tekmo", cilj: "Na tekmi štej kombinacije tretjega igralca, menjave strani in zaključke po kombinaciji." },
];

const PREDPOSTAVKE = [
  "Predloga brez datuma – termin po Urniku; MD-4 ali MD-3 (ne MD-1). 3 trenerji + trener vratarjev; 35 žog, ~80 stožcev, 2 velika + 2 prenosljiva gola, 4 mali goli.",
  "Poglej → prepoznaj → odloči se → izvedi: 2 dotika nista pravilo za vsako ceno.",
];

const VRATARJI = [
  "Uvodni del: s trenerjem vratarjev (igra z nogo, sprejem z odprtim telesom).",
  "Glavni del: v golih pri igrah in zaključevanju; kjer vaja nima gola, nevtralni ali joker (igra z nogo pod pritiskom).",
];

function trening(n: number, teden: string, tema: string, cilj: string, problem: string, ui: Trening["ucniIzidi"], posebnosti: string[], vaje: Vaja[], fokus: string): Trening {
  return {
    id: `program-co-${n}`,
    sklop: SKLOP_CO,
    datum: `Napredni taktični razvoj – trening ${n} od 8 (${teden})`,
    ura: "90 min (MD-4 ali MD-3)",
    trajanje: 90,
    lokacija: "65 × 30 m, umetna trava",
    vreme: "—",
    igralci: "31 igralcev: 28 v polju + 3 vratarji",
    prioriteta: 1,
    tema,
    problem,
    ciljTreninga: cilj,
    ucniIzidi: ui,
    predpostavke: PREDPOSTAVKE,
    posebnosti: [`Štiritedenski program, trening ${n}/8 (${teden}).`, ...posebnosti],
    vaje,
    vratarji: VRATARJI,
    kontrolaKakovosti: KONTROLA(fokus),
    ocenjevanje: KAZALNIKI_CO,
    ocenaDo: 5,
  };
}

// --- Trening 4: povezava sredine in napada --------------------------------------------

const t4 = trening(
  4,
  "2. teden – Centralna premoč",
  "Trening 4/8 – Povezava sredine in napada: 6, osmici in 9 kot povezovalni igralec",
  "Povezati 6, obe osmici in 9 tako, da ekipa s tretjim igralcem prebije linije in iz sredine pride do zaključka.",
  "Ekipa ima žogo v sredini, a jo težko prenese do napadalcev – 9 je izoliran, osmici prideta po žogo hkrati.",
  {
    kaj: "9 se spusti in odloži, ena osmica podpira, druga napade prostor za linijo.",
    odlocitev: "Igralec v sredini prepozna, kdaj igrati skozi linijo in kdaj odložiti tretjemu.",
    prenos: "Na tekmi štejemo napade, ki iz sredine s tretjim igralcem pridejo do strela.",
  },
  ["Vaje 10, 11, 8 in 12 iz zbirke; vaji 10 in 11 s popravljenimi prostori za 65 m (3 × 21 × 22 m, 2 × 30 × 25 m)."],
  [
    aktivacija(1, "10′", "odkrivanje in gibanje po podaji"),
    izZbirke(10, 2, "10′", "25′", {
      zacetniPolozaji: "3 prostori 21 × 22 m; 4 in 5 z žogo, 6 v sredini, osmici v medprostorih, 9 visoko; 3 branilci med linijami.",
      vloge: "CB – začetek; 6 – sprejem in podaja v medprostor; 8 – odpiranje; 9 – spust in odložitev; druga 8 – tek za linijo; branilci – zapirajo sredino.",
      rotacije: "Branilci po vsaki seriji; napadalci menjajo vlogi osmic in 9 po 2 serijah.",
      abc: { A: "4 branilci.", B: "3 branilci.", C: "2 branilca." },
      merila: ["Sprejemi druge osmice za linijo: A ≥ 3, B ≥ 2, C ≥ 1 na serijo."],
    }),
    izZbirke(11, 3, "25′", "40′", {
      zacetniPolozaji: "2 polji 30 × 25 m, 3 prečne cone; napadalci začnejo v coni 1, 3 branilci v coni 2, 2 v coni 3; vratar v golu.",
      vloge: "Napadalci – preboj linij s tretjim igralcem; branilci – dve liniji; vratar – zaključek in začetek nove akcije.",
      abc: { A: "Največ 2 dotika v coni 2.", B: "Osnovna pravila.", C: "6v4." },
      rotacije: "3 igralci na polje vstopijo po vsaki seriji; branilci in napadalci zamenjajo vlogi po 2 serijah.",
      merila: ["Točke na serijo: A ≥ 6, B ≥ 4, C ≥ 3."],
    }),
    izZbirke(8, 4, "40′", "58′", {
      zacetniPolozaji: "50 × 30 m, 3 cone po dolžini; 5 nevtralnih; ob strani postaja 15 × 30 m z golom (10 igralcev).",
      vloge: "Ekipa v posesti – napredovanje s tretjim igralcem; nevtralni – z ekipo v posesti; ekipa brez žoge – pritisk; postaja – kombinacija in zaključek.",
      rotacije: "Po 9 min ena ekipa (8) + 2 nevtralna zamenjata postajo.",
      intervali: "2 × 8 min (po 2 serije × 3,5 min), 2 min menjave.",
      abc: { A: "2 dotika od začetka.", B: "Prosto → 2 dotika.", C: "Prosto; 6 nevtralnih." },
      merila: ["Vsaj 2 kombinaciji tretjega igralca v seriji na ekipo."],
    }),
    izZbirke(12, 5, "58′", "73′", {
      zacetniPolozaji: "3 postaje pred goli; CB z žogo na sredini, 6, 8, 9, 10 po diagramu, 2 branilca.",
      vloge: "CB – začetek; 6 in 8 – povezava; 9 – odložitev; 10 – zaključek; po akciji vloga naprej.",
      rotacije: "Po vsaki akciji vloga naprej; menjava strani po polovici časa.",
      abc: { A: "Polaktivna branilca, 6 s do strela.", B: "Pasivna branilca.", C: "Brez branilcev." },
      merila: ["Streli v okvir ≥ 60 %.", "Načrtovano 4–5 zaključkov na igralca."],
    }),
    igra86(6, "73′", "87′", false),
    umiritev(7, "87′", "Kdaj si se kot 9 spustil in kdaj ostal visoko?"),
  ],
  "Od povezave 6–8–9 do zaključka – vsak blok uporablja isto povezavo.",
);

// --- Trening 6: hitrost igre --------------------------------------------------------------

const rondo63: Vaja = {
  ...treningiProgram[3].vaje[2],
  st: 2,
  zacetek: "10′",
  konec: "24′",
  intervali: "4 serije × 2,5 min, 45 s odmora.",
  diagram: dRondo63,
};

const t6 = trening(
  6,
  "3. teden – box midfield in hitrost igre",
  "Trening 6/8 – Hitrost igre: 2 dotika, tretji igralec pod pritiskom, menjava strani",
  "Povečati hitrost kroženja žoge in odločanja pod pritiskom, ne da bi izgubili kakovost: 2 dotika, kadar je prostor, 3. dotik, kadar je potreben.",
  "Igra je prepočasna – nasprotnik se pravočasno premakne, ker igralci potrebujejo preveč dotikov in ne pogledajo pred sprejemom.",
  {
    kaj: "Pogled pred sprejemom omogoča igro na 1–2 dotika in hitrejšo menjavo strani.",
    odlocitev: "Igralec presodi, kdaj zadoščata 2 dotika in kdaj je pravilen 3. dotik ali vodenje.",
    prenos: "Na tekmi štejemo menjave strani v ≤ 2 podajah in izgube po 3+ dotikih v sredini.",
  },
  [
    "Rondo 6v3 iz programa tretji igralec (3 mreže po 9 + 1 v rotaciji).",
    "»Igra na največ 2 dotika« velja v srednjem delu; v zadnji tretjini in pri izhodu iz pritiska je 3. dotik dovoljen (trenerjevo opozorilo X).",
    "Zaključevanje 3v2 s progresijo 4v3 na 3 postajah s 3 vratarji.",
  ],
  [
    aktivacija(1, "10′", "hitre kombinacije na 1–2 dotika"),
    rondo63,
    izZbirke(5, 3, "24′", "38′", {
      naslov: "Tretji igralec pod pritiskom – 4v3 + 2 na največ 2 dotika",
      zacetniPolozaji: "3 prostori 21 × 18 m, 3 cone; 2 napadalca v coni start, 1 v centralni coni, 1 v coni cilj; 3 branilci v centralni coni; nevtralna ob straneh.",
      vloge: "Napadalci – preboj centralne linije s tretjim igralcem; branilci – zapirajo centralno cono; nevtralni – z ekipo v posesti.",
      rotacije: "Branilci po vsaki seriji; igralec v rotaciji vstopi namesto nevtralnega.",
      potek: ["Serija 1: največ 3 dotiki.", "Serije 2–4: največ 2 dotika; serija 4 z zaključkom v mini gol."],
      abc: { A: "Največ 2 dotika od serije 1.", B: "3 → 2 dotika.", C: "3 dotiki." },
      merila: ["Prebojev centralne linije na serijo: A ≥ 3, B ≥ 2, C ≥ 1."],
    }),
    izZbirke(7, 4, "38′", "56′", {
      zacetniPolozaji: "40 × 30 m: 2 koridorja + centralna cona, 2 gola z vratarjema, 4 jokerji v koridorjih; vzporedno 25 × 30 m 5v4 + vratar.",
      vloge: "Ekipa v posesti – zadrži v sredini, privabi in zamenja stran; jokerji – prosti na šibki strani; ekipa brez žoge – premik proti žogi.",
      rotacije: "Po 8 min skupini zamenjata igrišči.",
      intervali: "2 × 8 min, 2 min menjave.",
      abc: { A: "Jokerji 1 dotik.", B: "2 dotika jokerji.", C: "Brez omejitve." },
      merila: ["Menjave strani v ≤ 2 podajah: ≥ 3 na serijo na ekipo."],
    }),
    igra86(5, "56′", "70′", true),
    izZbirke(14, 6, "70′", "87′", {
      naslov: "Zaključevanje 3v2 in 4v3",
      zacetniPolozaji: "3 postaje 20 × 25 m pred goli; napadalci na sredinski črti, branilca pred kazenskim prostorom.",
      vloge: "Napadalci – hiter zaključek v številčni premoči; branilci – zavlačevanje; vratar – obramba in začetek naslednjega vala.",
      rotacije: "Napadalci postanejo branilci naslednjega vala; po polovici časa 4v3.",
      intervali: "2 × 3,5 min 3v2 + 2 × 3,5 min 4v3, 45 s odmora.",
      potek: ["3v2 z vratarjem.", "Progresija: 4v3 (dodaten napadalec in branilec iz vrste)."],
      abc: { A: "Zaključek v 6 s.", B: "Zaključek v 8 s.", C: "3v1." },
      merila: ["Zaključki v okvir ≥ 60 %.", "Načrtovano 4–5 zaključkov na igralca."],
    }),
    umiritev(7, "87′", "Kdaj si izbral 3. dotik in zakaj?"),
  ],
  "Hitrost z natančnostjo v vsakem delu: rondo → tretji igralec → menjava strani → igra → zaključek.",
);

// --- Trening 7: centralna premoč in napad -----------------------------------------------

const t7 = trening(
  7,
  "4. teden – prenos v tekmovalno igro",
  "Trening 7/8 – Centralna premoč in napad: 6v4 + 4, prehod v 2-3-5, napadanje zadnje linije",
  "Iz centralne premoči s prehodom v strukturo 2-3-5 napasti zadnjo linijo in zaključiti po kombinaciji.",
  "Ekipa ima premoč v sredini, a se zadnja linija nasprotnika ne premakne – manjka pet igralcev v napadalni liniji in napadanje globine.",
  {
    kaj: "Ekipa iz gradnje preide v 2-3-5 in s petimi igralci veže zadnjo linijo.",
    odlocitev: "Po centralni kombinaciji igralec izbere med prodorom skozi sredino in napadom širine.",
    prenos: "Na tekmi štejemo napade s petimi igralci v napadalni liniji in zaključke po kombinaciji.",
  },
  [
    "Vaja 6 na 3 postajah (14 / 10 / 7) z rotacijo po 6 min namesto 8–10 min, da v 18 min vsi opravijo vse postaje.",
    "9v9 + 5 na 50 × 30 m + zaključna postaja (8) s pravilom prehoda v 2-3-5.",
    "Vaja 15 v valovih (2 polji po 14); zaključevanje: vaja 13 na 4 postajah.",
  ],
  [
    aktivacija(1, "10′", "podaja, odkrivanje in menjava strani"),
    izZbirke(6, 2, "10′", "30′", {
      zacetniPolozaji: "Postaja A 30 × 25 m (6v4 + 4 jokerji), B 20 × 25 m (5v3 + 2), C 15 × 25 m (4v2 + vratar); igralci v koridorjih in sredini po diagramu.",
      vloge: "Ekipa v posesti – centralna premoč in podaja v prosti koridor; jokerji – z ekipo v posesti; branilci – zapirajo sredino in po izgubi napadajo.",
      rotacije: "Postaje se zamenjajo po 6 min (A → B → C).",
      intervali: "3 × 6 min (po ena na postaji), 1 min menjave.",
      abc: { A: "Jokerji 1 dotik.", B: "2 dotika jokerji.", C: "Brez omejitve." },
      merila: ["Podaje v prosti koridor po centralni kombinaciji ≥ 3 na serijo."],
    }),
    {
      ...treningiProgram[3].vaje[3],
      st: 3,
      zacetek: "30′",
      konec: "50′",
      naslov: "9v9 + 5 s prehodom v 2-3-5",
      cilj: "Iz gradnje preiti v 2-3-5 in s tretjim igralcem vstopiti v zaključno cono.",
      kognitivniCilj: "Kdo je peti igralec v napadalni liniji – krilo, bočni ali osmica?",
      pravila: ["Pred vstopom v zaključno cono ekipa zavzame 2-3-5 (trener potrdi).", "Vstop v zaključno cono s kombinacijo tretjega igralca.", "V zaključni coni akcija konča s strelom."],
      poudarki: ["Pet v napadalni liniji veže zadnjo linijo.", "Rest defence: 2 CB + 6."],
      principi: ["N1", "N5", "N8", "PO1"],
      progresija: [...treningiProgram[3].vaje[3].progresija, "Lažna 9 (modul 5): 9 sme izstopiti v polprostor, peti v napadalni liniji vteče v sredino."],
      intervali: "2 × 9 min, 2 min menjave.",
      diagram: dIgra235,
    },
    izZbirke(15, 4, "50′", "67′", {
      zacetniPolozaji: "2 polji 30 × 25 m; 5 napadalcev pri sredinski črti, 4 branilci pred golom, naslednjih 5 napadalcev ob strani; 2 mini gola za protinapad.",
      vloge: "Napadalci – tretji igralec, širina, globina in zaključek; branilci – obramba in protinapad na mini gola; vratar – obramba.",
      rotacije: "Val napadalcev vsakih ~30 s; branilci se zamenjajo vsako serijo.",
      abc: { A: "Največ 2 dotika v pripravi.", B: "Osnovna pravila.", C: "5v3." },
      merila: ["Zaključki po kombinaciji tretjega igralca ≥ 3 na serijo."],
    }),
    izZbirke(13, 5, "67′", "87′", {
      naslov: "Zaključevanje po kombinaciji: tretji igralec + cutback",
      zacetniPolozaji: "4 postaje (2 velika + 2 prenosljiva gola); 6 z žogo na sredini, 8, 9, 10 in krilo po diagramu.",
      vloge: "6 – začetek; 8 – podaja 9 in tek na rob; 9 – odložitev; 10 – podaja na krilo; krilo – prodor in cutback; vratar – obramba.",
      rotacije: "Po vsaki akciji vloga naprej; menjava strani po polovici časa (leva / desna noga).",
      intervali: "2 × 9 min, 1 min menjave strani.",
      abc: { A: "Polaktiven branilec pri krilu.", B: "Pasiven branilec.", C: "Brez branilca, strel po odložitvi." },
      merila: ["Streli v okvir ≥ 60 %.", "Načrtovano 4–5 zaključkov na igralca."],
    }),
    umiritev(6, "87′", "Koliko igralcev je bilo v napadalni liniji, ko smo zaključili?"),
  ],
  "Od centralne premoči do napada zadnje linije in zaključka – prenos v tekmovalno igro.",
);

export const treningiCO: Trening[] = [t4, t6, t7].map(poUrniku);
