// Baza vaj po pozicijah (U-15) + trening »Skeniranje in odločanje« + 4-tedenski blok.
// Lastna vsebina in lastni diagrami; pogoji: 31 igralcev, igrišče 65 × 30 m, 90 min, 4 skupine na 4 površinah.
// Brez imen igralcev, brez imen klubov.
import type { Diagram, Vaja } from "./treningi.ts";

type P = [number, number, string?];
type Sp = {
  n: string; s: number; v: number;
  A?: P[]; B?: P[]; N?: P[]; G?: P[];
  st?: [number, number][]; z?: [number, number][];
  go?: [number, number, boolean, number][];
  c?: [number, number, number, number, string?, boolean?][];
  p?: [number, number, number, number, "p" | "t" | "v", string?][];
  l?: string[];
};
const VRSTA = { p: "podaja", t: "tek", v: "vodenje" } as const;
function dg(o: Sp): Diagram {
  const ig = (e: "A" | "B" | "N" | "GK", a?: P[]) => (a ?? []).map(([x, y, oznaka]) => ({ x, y, ekipa: e, ...(oznaka ? { oznaka } : {}) }));
  return {
    naslov: o.n, sirina: o.s, visina: o.v,
    igralci: [...ig("A", o.A), ...ig("B", o.B), ...ig("N", o.N), ...ig("GK", o.G)],
    ...(o.st ? { stozci: o.st.map(([x, y]) => ({ x, y })) } : {}),
    ...(o.z ? { zoge: o.z.map(([x, y]) => ({ x, y })) } : {}),
    ...(o.go ? { goli: o.go.map(([x, y, navpicen, velikost]) => ({ x, y, navpicen, velikost })) } : {}),
    ...(o.c ? { cone: o.c.map(([x, y, s, v, oznaka, poudarjena]) => ({ x, y, s, v, ...(oznaka ? { oznaka } : {}), ...(poudarjena ? { poudarjena } : {}) })) } : {}),
    ...(o.p ? { puscice: o.p.map(([x1, y1, x2, y2, v, oznaka]) => ({ od: { x: x1, y: y1 }, do: { x: x2, y: y2 }, vrsta: VRSTA[v], ...(oznaka ? { oznaka } : {}) })) } : {}),
    ...(o.l ? { legenda: o.l } : {}),
  };
}

// ─── Pogoji ───
export const RB_POGOJI = {
  igralci: 31,
  igrisce: "65 × 30 m",
  trajanje: "90 min",
  skupine: [
    { ime: "A", st: 8 },
    { ime: "B", st: 8 },
    { ime: "C", st: 8 },
    { ime: "D", st: 7 },
  ],
  povrsina: "4 površine po približno 29 × 14 m (2 × 2, vmes 3 m hodnika); vsaka skupina dela na svoji površini, menjava postaj na znak.",
  nacelo: "Manj čakanja, več ponovitev: vsak igralec ima žogo ali je v igri; nobena vrsta ni daljša od 3 igralcev.",
};

export const RB_VPRASANJE = "Ali igralec samo izvaja vajo ali rešuje problem, ki ga bo srečal na tekmi? Če vaja nima nasprotnika, odločitve ali smeri, jo dopolni.";

export const RB_NACELA: { naslov: string; opis: string }[] = [
  { naslov: "Individualna kakovost", opis: "Tehnika, pogled pred sprejemom, odločitev in ustvarjalnost – merimo, kaj igralec zazna in izbere, ne samo, kako izvede." },
  { naslov: "Razumevanje prostora", opis: "Trikotniki, medprostori, tretji igralec: igralec ve, kje je prost prostor, preden dobi žogo." },
  { naslov: "En igralec – en cilj", opis: "Skupna igra, a vsak igralec ima svojo razvojno nalogo za 4–6 tednov; trener opazuje samo njo." },
  { naslov: "Od male situacije do igre", opis: "Problem najprej rešimo v 3v2, nato 4v3, 6v5 in v igri 8v8 – ista odločitev v vedno bolj realni igri." },
  { naslov: "Skupni model 1-4-3-3", opis: "Vertikalna igra, pritisk na nasprotnikovi polovici, 5 sekund protipritiska po izgubi, nato organizirana obramba." },
];

// ─── Trening »Skeniranje in odločanje« (90 min, 31 igralcev) ───
const Pv: P[] = [[4, 3], [10, 10], [16, 4], [22, 11], [7, 7], [19, 8], [25, 3], [13, 12]];
export const RB_TRENING = {
  id: "rb-skeniranje",
  naslov: "Skeniranje in odločanje pred sprejemom",
  cilj: "Igralec pred sprejemom preveri okolico, sprejme z odprtim telesom, prepozna prostega igralca in pod pritiskom izbere pravo rešitev.",
  rezultati: [
    "Pred sprejemom pogleda čez ramo (vsaj 1-krat, idealno 2-krat).",
    "Sprejme z odprto telesno držo v smer igre.",
    "Prepozna prostega igralca ali tretjega igralca.",
    "Pod pritiskom izbere rešitev, ki napreduje ali ohrani žogo.",
  ],
  meritev: "Trener na vsaki postaji 2 min opazuje 2 igralca: pogled pred sprejemom (da/ne) pri 10 sprejemih → % na igralca, vpis v Razvoj → zapisi.",
};

export const RB_TRENING_VAJE: Vaja[] = [
  {
    st: 1, naslov: "Aktivacija z žogo na vizualni znak", zacetek: "0", konec: "10", del: "uvodni",
    cilj: "Orientacija in nadzor žoge z dvignjenim pogledom.",
    prostor: "4 površine po 29 × 14 m", igralci: "4 skupine (8 + 8 + 8 + 7), vsak svojo žogo",
    oprema: ["31 žog", "stožci v 4 barvah", "4 × 4 vratca"],
    potek: ["Prosto vodenje po površini, trener dvigne barvni stožec.", "Igralec čim prej vodi skozi vratca te barve in nadaljuje.", "Zadnji 3 min: na dvojni znak podaja soigralcu in zamenjava žoge."],
    pravila: ["Kdor ne pogleda gor in zgreši barvo, naredi 3 dotike podplata na mestu."],
    poudarki: ["Pogled gor po vsakem 2. dotiku.", "Prvi dotik po menjavi smeri stran od gneče."],
    principi: ["N3"], progresija: ["Dva znaka hkrati (barva + roka: leva/desna noga)."], regresija: ["Znak z zvokom namesto z barvo."],
    povezavaSTekmo: "Igralec z žogo ves čas zaznava okolico – osnova za sprejem pod pritiskom.",
    intervali: "3 × 3 min / 20 s", merila: ["Pravilna vratca v 3 s po znaku (da/ne)."],
    diagram: dg({ n: "Aktivacija – ena od 4 površin (29 × 14 m)", s: 29, v: 14, A: Pv, st: [[1, 1], [28, 1], [1, 13], [28, 13]], c: [[0, 0, 29, 14, "Skupina A (8)"]], p: [[4, 3, 9, 1.5, "v"], [16, 4, 20, 1.5, "v"]], l: ["Vratca v 4 barvah ob robu, trener na sredini dvigne barvo."] }),
  },
  {
    st: 2, naslov: "Rondo 5v3 z barvo za hrbtom", zacetek: "10", konec: "25", del: "glavni",
    cilj: "Pogled pred sprejemom in podaja stran od pritiska.",
    prostor: "12 × 12 m na vsaki površini", igralci: "8 = 5 napadalcev + 3 branilci; skupina s 7 igra 4v3",
    oprema: ["žoge", "stožci", "3 barvni markerji za vsakim kvadratom"],
    potek: ["5 zunaj ohranja žogo proti 3 notri.", "Trener za hrbtom igralca dvigne barvo; igralec ob sprejemu glasno pove barvo.", "Podaja skozi sredino = 2 točki."],
    pravila: ["Napaka branilcu: menjava z igralcem, ki je izgubil žogo.", "Menjava vlog vsake 90 s."],
    poudarki: ["Pogled čez ramo tik preden žoga pride.", "Telo odprto, sprejem z nogo, ki je dlje od branilca."],
    principi: ["N3", "N6"], progresija: ["Največ 2 dotika; nato 1 dotik pri podaji skozi sredino."], regresija: ["6v2 ali večji kvadrat 14 × 14 m."],
    povezavaSTekmo: "Vezist pred sprejemom ve, ali se lahko obrne – manj izgubljenih žog v sredini.",
    intervali: "5 × 2 min 30 s / 30 s", rotacije: "Branilci se menjajo vsakih 90 s ali po napaki.", merila: ["% sprejemov s pravilno povedano barvo.", "Število podaj skozi sredino."],
    diagram: dg({ n: "Rondo 5v3 – 12 × 12 m", s: 12, v: 12, A: [[0.5, 4], [0.5, 9], [6, 0.5], [11.5, 6], [6, 11.5]], B: [[4.5, 7], [7, 8.5], [6, 3]], N: [[12.4, 1, "T"]], p: [[0.5, 4, 11.5, 6, "p", "skozi sredino = 2"]], c: [[0, 0, 12, 12]], l: ["T = trener za hrbtom sprejemalca dvigne barvo."] }),
  },
  {
    st: 3, naslov: "Igra tretjega igralca skozi vratca", zacetek: "25", konec: "45", del: "glavni",
    cilj: "Pravočasno odkrivanje in ustvarjanje prostega tretjega igralca.",
    prostor: "29 × 14 m, troje vratc 3 m na koncu", igralci: "8 = 2 trojki + 2 branilca (izmenično); skupina s 7: 2 trojki + 1 branilec",
    oprema: ["žoge", "stožci za vratca", "majice"],
    potek: ["Trojka začne na eni strani, branilec aktivno brani.", "Točka velja, ko tretji igralec (ne podajalec) prevodi skozi vratca.", "Nato napade druga trojka v drugo smer."],
    pravila: ["Podaja nazaj je dovoljena samo enkrat.", "Na izgubo branilec poda na trenerja = točka branilcu."],
    poudarki: ["Igralec 1 poda igralcu 2 v noge, ta takoj odbije igralcu 3, ki že teče.", "Tretji igralec teče v trenutku, ko podajalec dvigne glavo."],
    principi: ["N6", "N4"], progresija: ["Dva branilca; čas 8 s za akcijo."], regresija: ["Pasiven branilec."],
    povezavaSTekmo: "Kombinacija zid + globinska podaja za prehod prve linije pritiska.",
    intervali: "6 × 2 min / 1 min", merila: ["Akcije, končane skozi vratca / vse.", "Pravočasen tek tretjega (ocena trenerja)."],
    diagram: dg({ n: "Tretji igralec – 29 × 14 m", s: 29, v: 14, A: [[3, 7, "1"], [11, 4, "2"], [8, 11, "3"]], B: [[15, 7]], st: [[27, 2], [27, 5], [27, 9], [27, 12], [28, 5.5], [28, 8.5]], p: [[3, 7, 11, 4, "p"], [11, 4, 17, 11, "p"], [8, 11, 17, 11, "t"], [17, 11, 27, 10.5, "v"]], l: ["1 → 2 v noge, 2 odbije 3, ki že teče, 3 prevodi skozi vratca."] }),
  },
  {
    st: 4, naslov: "Smerna pozicijska igra 3v3 + jokerji", zacetek: "45", konec: "65", del: "glavni",
    cilj: "Uporaba skeniranja pod večjim pritiskom in napredovanje proti cilju.",
    prostor: "29 × 14 m, končni coni po 3 m", igralci: "8 = 3v3 + 2 končna jokerja; skupina s 7: 3v3 + 1 joker v sredini",
    oprema: ["žoge", "majice 2 barv + joker", "stožci"],
    potek: ["Ekipa z žogo igra od enega končnega jokerja do drugega = točka.", "Po točki nadaljuje v nasprotno smer.", "Po izgubi 5 s protipritiska."],
    pravila: ["Jokerja največ 2 dotika.", "Točka velja samo, če je žoga prešla sredino po tleh."],
    poudarki: ["Pred sprejemom ve, kje je joker in kje branilec.", "Podpora pod kotom, ne v liniji."],
    principi: ["N3", "N5", "PO2"], progresija: ["Joker samo 1 dotik; dvojna točka za podajo skozi dve liniji."], regresija: ["4v3 + jokerja."],
    povezavaSTekmo: "Igra skozi sredino proti cilju – kot gradnja skozi vezno linijo.",
    intervali: "4 × 4 min / 1 min", merila: ["Točke na igro.", "Ponovno osvojene žoge v 5 s."],
    diagram: dg({ n: "3v3 + 2 končna jokerja – 29 × 14 m", s: 29, v: 14, c: [[0, 0, 3, 14, "J"], [26, 0, 3, 14, "J"]], N: [[1.5, 7, "J"], [27.5, 7, "J"]], A: [[8, 4], [13, 10], [17, 5]], B: [[11, 6], [15, 8], [20, 9]], p: [[1.5, 7, 8, 4, "p"], [8, 4, 17, 5, "p"], [17, 5, 27.5, 7, "p"]] }),
  },
  {
    st: 5, naslov: "Tekmovalni turnir na 4 igriščih", zacetek: "65", konec: "85", del: "glavni",
    cilj: "Prenos odločanja v tekmovalno situacijo.",
    prostor: "4 igrišča 29 × 14 m z malimi goli", igralci: "4v4 (skupina s 7: 3v3 + joker), po 4 min menjava nasprotnika",
    oprema: ["8 malih golov", "majice"],
    potek: ["Prosta igra, trener prekine največ 2-krat na igro.", "Zmagovalci se pomaknejo eno igrišče gor."],
    pravila: ["Zadetek po podaji tretjemu igralcu šteje dvojno."],
    poudarki: ["Trener samo opazuje 2 igralca in njuno nalogo."],
    principi: ["N3", "N6", "PO2"], progresija: ["Zadetek velja samo po podaji iz prvega dotika."], regresija: ["Večje igrišče (združi dve površini)."],
    povezavaSTekmo: "Iste odločitve kot v rondu in pozicijski igri, a z goli in rezultatom.",
    intervali: "4 × 4 min / 1 min", merila: ["Zadetki po tretjem igralcu.", "Opažanja trenerja po nalogah."],
    diagram: dg({ n: "Turnir – 65 × 30 m, 4 igrišča", s: 65, v: 30, c: [[0, 0, 31, 14, "1"], [34, 0, 31, 14, "2"], [0, 16, 31, 14, "3"], [34, 16, 31, 14, "4"]], go: [[0.5, 7, true, 2], [30.5, 7, true, 2], [34.5, 7, true, 2], [64.5, 7, true, 2], [0.5, 23, true, 2], [30.5, 23, true, 2], [34.5, 23, true, 2], [64.5, 23, true, 2]], A: [[10, 5], [20, 9], [44, 4], [54, 10], [10, 21], [20, 26], [45, 20], [54, 25]], B: [[13, 9], [22, 4], [47, 9], [57, 5], [13, 26], [24, 21], [48, 25], [58, 20]], l: ["Zmagovalci gredo eno igrišče gor."] }),
  },
  {
    st: 6, naslov: "Refleksija", zacetek: "85", konec: "90", del: "zakljucni",
    cilj: "Igralec ubesedi, kaj je zaznal in odločil.",
    prostor: "krog na sredini", igralci: "vsi (31)", oprema: [],
    potek: ["Kaj sem opazil, preden je prišla žoga?", "Kdaj sem izbral napačno rešitev in zakaj?", "Kako sem pomagal soigralcu, da je bil prost?"],
    pravila: ["Vsak igralec odgovori na eno vprašanje v enem stavku."], poudarki: ["Trener pove 1 dober primer s treninga."],
    principi: ["N3"], progresija: [], regresija: [], povezavaSTekmo: "Igralec si zapomni, kaj išče na naslednji tekmi.",
  },
];

// ─── 4-tedenski razvojni blok ───
export type BlokTrening = { naslov: string; vsebina: string; href: string };
export const RB_BLOK: { teden: number; tema: string; poudarek: string; treningi: BlokTrening[] }[] = [
  {
    teden: 1, tema: "Skeniranje in prvi dotik", poudarek: "Individualna kakovost: pogled, odprto telo, prvi dotik v smer igre.",
    treningi: [
      { naslov: "T1 · Skeniranje in odločanje", vsebina: "Celoten trening te strani (90 min, 4 postaje).", href: "/razvojna-baza#rb-skeniranje" },
      { naslov: "T2 · Sprejem pod pritiskom", vsebina: "Vaje CM-1, CM-2 + pozicijska igra, 1v1 in 2v1 na krilih (W-1, W-2), prehod 5 s.", href: "/razvojna-baza#rb-CM" },
      { naslov: "T3 · Igra z modelom 1-4-3-3", vsebina: "Gradnja z vratarjem (GK-1, CB-1), igra 8v8 z nalogami po pozicijah.", href: "/razvojna-baza#rb-GK" },
    ],
  },
  {
    teden: 2, tema: "Pozicijska igra in medprostori", poudarek: "Razumevanje prostora: trikotniki, igralec med linijami, tretji igralec.",
    treningi: [
      { naslov: "T1 · Med linijami", vsebina: "Modul »Sprejem med linijami« (rondo z igralcem med linijami, 6v4 + 2).", href: "/moduli#med-linijami" },
      { naslov: "T2 · Tretji igralec", vsebina: "CM-3, CM-4, ST-2 + pozicijska igra s točko za prehod linije.", href: "/razvojna-baza#rb-CM" },
      { naslov: "T3 · Vertikalna igra", vsebina: "Modul »Pozicijska igra in vertikalno«, nato igra 8v8.", href: "/moduli#pozicijska-igra-vertikalno" },
    ],
  },
  {
    teden: 3, tema: "Napadalna in obrambna organizacija", poudarek: "En igralec – en cilj: vsak igralec dobi razvojno nalogo za blok.",
    treningi: [
      { naslov: "T1 · Krila in bočni", vsebina: "FB-1, FB-2, W-3, W-4 – prekrivanje, notranja pozicija, napad na prostor.", href: "/razvojna-baza#rb-FB" },
      { naslov: "T2 · Obramba po linijah", vsebina: "CB-3, CB-4, FB-3 + modul »Zadnja linija«.", href: "/razvojna-baza#rb-CB" },
      { naslov: "T3 · Zaključek", vsebina: "ST-1, ST-3, W-5 + modul »Zaključek«.", href: "/razvojna-baza#rb-ST" },
    ],
  },
  {
    teden: 4, tema: "Pritisk, prehod in prenos v tekmo", poudarek: "Od male situacije do igre: 3v2 → 4v3 → 6v5 → 8v8.",
    treningi: [
      { naslov: "T1 · Pritisk kot ekipa", vsebina: "ST-4 + modul »Gradnja proti visokemu pritisku« (lestvica premoči).", href: "/moduli#visok-pritisk" },
      { naslov: "T2 · 5 sekund po izgubi", vsebina: "CM-5 + modul »Protipritisk in obramba«.", href: "/moduli#Protipritisk-obramba" },
      { naslov: "T3 · Prenos v tekmo", vsebina: "Igra 8v8 z vsemi nalogami bloka, ocena po nalogah (Razvoj → zapisi).", href: "/razvoj#rz-naloge" },
    ],
  },
];

// ─── Kazalniki razvojnega profila ───
export const RB_KAZALNIKI: [string, string][] = [
  ["Skeniranje", "Pogled pred sprejemom (da/ne pri 10 sprejemih)"],
  ["Prvi dotik", "Usmerjen v smer igre in brez izgube"],
  ["Odločanje", "Izbrana rešitev je bila najboljša od možnih"],
  ["Podajanje", "Natančno in pravočasno"],
  ["Napredovanje", "Prebite linije s podajo ali vodenjem"],
  ["1v1", "Dobljeni dvoboji v napadu in obrambi"],
  ["Pritisk", "Pravočasen in usklajen s soigralci"],
  ["Prehod", "Reakcija v 2 s po izgubi ali osvojitvi"],
  ["Postavljanje", "Pravi prostor glede na vlogo v 1-4-3-3"],
];
export const RB_OCENJEVANJE = ["Začetna ocena (teden 1)", "Tedensko opazovanje naloge", "Video izseki (Video studio)", "Mesečna primerjava", "Individualni razvojni cilj za 4–6 tednov"];

// ─── Baza vaj po pozicijah ───
export type RbVaja = {
  id: string; naslov: string; organizacija: string; doza: string;
  potek: string[]; poudarki: string[]; cilj: string; merilo: string;
  progresija: string; regresija: string; principi: string[]; diagram: Diagram;
  /** Vloga v vezni vrsti (6, 8, 10) ali drug poudarek vloge. */
  vloga?: string;
  /** Najpogostejše napake: [napaka, popravek]. */
  napake?: [string, string][];
};
export type RbPozicija = {
  id: string; kratica: string; pozicija: string; fokus: string; cilji: string[]; vaje: RbVaja[];
  modul?: string; razvojniCilj?: string; kompetence?: string[]; kazalniki?: [string, string][]; vloge?: [string, string][];
};

const G1: [number, number, boolean, number][] = [[0, 7, true, 5]];
const G2: [number, number, boolean, number][] = [[29, 7, true, 5]];

export const RB_POZICIJE: RbPozicija[] = [
  {
    id: "GK", kratica: "GK", modul: "01", razvojniCilj: "Vratar kot igralec izgradnje: ne samo branilec vrat, ampak aktiven igralec v začetku napada.", kompetence: ["Podaja z nogo, sprejem, dolga podaja", "Postavljanje glede na žogo", "Pregled prostora pred sprejemom", "Postavljanje in reakcija pri strelu", "Odločitev: kratka ali dolga izgradnja", "Vodenje obrambne linije s klici"], kazalniki: [["Kratka podaja", "Natančnost pod pritiskom"], ["Dolga podaja", "Do soigralca, ne v prostor"], ["Začetni položaj", "Pravilno postavljen glede na žogo"], ["Odločanje pod pritiskom", "Kratko ali čez prvo linijo"], ["Komunikacija", "Klic pred dogodkom"], ["1v1", "Zmanjšan kot, pravi trenutek izhoda"]], pozicija: "Vratar",
    fokus: "Igra z nogo, postavljanje, začetek napada, odločanje.",
    cilji: ["Z nogo začne napad brez izgube žoge.", "Pravočasno se odloči: ven ali ostani.", "S klici vodi obrambo."],
    vaje: [
      { id: "GK-1", naslov: "Igra z nogo pod pritiskom", organizacija: "Vratar + 2 centralna branilca proti 1–2 napadalcema, 29 × 14 m, troje vratc na koncu", doza: "6 × 90 s / 45 s",
        potek: ["Vratar začne z žogo, napadalec pritisne.", "Ekipa mora prevoditi skozi ena od vratc.", "Po 3 akcijah drugi napadalec."], poudarki: ["Telo odprto proti strani, kamor bo podal.", "Prvi dotik stran od napadalca."],
        cilj: "Vratar 80 % podaj pod pritiskom do soigralca.", merilo: "Uspešne podaje z nogo / vse.", progresija: "Dva napadalca, čas 6 s.", regresija: "Napadalec pasiven, samo zapira.", principi: ["N1", "N2"],
        diagram: dg({ n: "GK-1 – 29 × 14 m", s: 29, v: 14, go: G1, G: [[1.5, 7]], A: [[8, 2], [8, 12]], B: [[6, 7]], st: [[28, 2], [28, 4], [28, 6], [28, 8], [28, 10], [28, 12]], p: [[1.5, 7, 8, 12, "p"], [8, 12, 20, 11, "v"]] }) },
      { id: "GK-2", naslov: "Kratko ali čez prvo linijo", organizacija: "Vratar + 3 v coni 1 proti 2 branilcema, ciljni igralec v coni 2, 29 × 14 m", doza: "5 × 2 min / 1 min",
        potek: ["Če je kratka podaja odprta – kratko.", "Če sta oba zaprta – podaja čez prvo linijo ciljnemu igralcu.", "Točka za pravilno izbiro."], poudarki: ["Pogled pred sprejemom povratne podaje.", "Dolga podaja na prsi ali noge, ne v zrak."],
        cilj: "Pravilna izbira pri 8 od 10 situacij.", merilo: "Pravilne odločitve / vse (trener).", progresija: "Tretji branilec v coni 2.", regresija: "Branilca samo zapirata linije.", principi: ["N1", "N2", "PN3"],
        diagram: dg({ n: "GK-2 – coni 1 in 2", s: 29, v: 14, go: G1, G: [[1.5, 7]], c: [[0, 0, 14, 14, "Cona 1"], [14, 0, 15, 14, "Cona 2"]], A: [[7, 2], [7, 12], [11, 7], [24, 7]], B: [[8, 5], [8, 9]], p: [[1.5, 7, 24, 7, "p", "čez linijo"]] }) },
      { id: "GK-3", naslov: "Izhod ali ostani na globinsko žogo", organizacija: "Vratar, podajalec na 25 m, napadalec in branilec v teku, 29 × 14 m", doza: "10 ponovitev",
        potek: ["Podajalec igra globinsko žogo za branilca.", "Vratar se odloči: izhod in igra z nogo/roko ali ostane na liniji.", "Napadalec poskuša zaključiti."], poudarki: ["Odločitev zgodaj, nato brez oklevanja.", "Klic »moja« ali »ven«."],
        cilj: "Brez oklevanja pri 9 od 10 žog.", merilo: "Pravilne odločitve pri izhodu / vse.", progresija: "Podajalec spreminja višino in hitrost žoge.", regresija: "Žoga po tleh.", principi: ["O3"],
        diagram: dg({ n: "GK-3 – globinska žoga", s: 29, v: 14, go: G1, G: [[2, 7]], N: [[27, 7, "P"]], A: [[18, 4]], B: [[15, 6]], p: [[27, 7, 9, 6, "p"], [18, 4, 9, 6, "t"], [2, 7, 8, 6.5, "t", "ven?"]] }) },
      { id: "GK-4", naslov: "Postavljanje na loku", organizacija: "Vratar + 5 strelcev na loku 14–16 m, žoge", doza: "3 × 5 strelov",
        potek: ["Trener pokaže strelca, ki takoj strelja.", "Vratar s 2–3 hitrimi koraki pride na simetralo kota.", "Takoj nazaj v osnovni položaj."], poudarki: ["Teža na prednjem delu stopal ob strelu.", "Na simetrali kota, ne na sredini gola."],
        cilj: "Postavljen pred strelom pri vsakem strelu.", merilo: "Pravilen položaj ob strelu (video).", progresija: "Dva strelca, podaja pred strelom.", regresija: "Streli samo na telo.", principi: ["O6"],
        diagram: dg({ n: "GK-4 – lok", s: 29, v: 20, go: [[0, 10, true, 5]], G: [[1.5, 10]], A: [[14, 2], [15, 6], [16, 10], [15, 14], [14, 18]], z: [[14, 2], [15, 6], [16, 10], [15, 14], [14, 18]], p: [[1.5, 10, 2.5, 7, "t"]] }) },
      { id: "GK-5", naslov: "Hiter začetek napada po ulovu", organizacija: "Vratar, 2 podajalca predložkov, 2 krila na sredini, 29 × 30 m (pol igrišča)", doza: "8 ponovitev",
        potek: ["Vratar ulovi predložek.", "V 3 s vrže ali poda krilu, ki se odkrije ob robu.", "Krilo prevodi čez sredinsko črto."], poudarki: ["Pred ulovom pogleda, kje je prostor.", "Met v tek, pred krilo."],
        cilj: "Napad začet v 3 s po ulovu.", merilo: "Čas od ulova do podaje (s).", progresija: "Branilec, ki zapira krilo.", regresija: "5 s namesto 3 s.", principi: ["PN1", "PN2"],
        diagram: dg({ n: "GK-5 – hiter začetek", s: 30, v: 30, go: [[0, 15, true, 5]], G: [[1.5, 15]], N: [[12, 2, "P"], [12, 28, "P"]], A: [[18, 6], [18, 24]], p: [[12, 2, 4, 14, "p"], [1.5, 15, 22, 26, "p", "≤ 3 s"], [18, 24, 22, 26, "t"]] }) },
      { id: "GK-6", naslov: "Vodenje obrambe s klici", organizacija: "Vratar + 2 branilca proti 2 napadalcema, 29 × 14 m", doza: "6 × 90 s",
        potek: ["Napadalca napadata gol, branilca branita.", "Točka obrambi samo, če je bil pred akcijo klic vratarja.", "Klici: »ven«, »moj«, »pritisk«, »kritje«."], poudarki: ["Kratek, glasen, pravočasen klic.", "Klic pred dogodkom, ne po njem."],
        cilj: "Klic v vsaki akciji.", merilo: "Akcije s klicem / vse.", progresija: "3v3 z vratarjem.", regresija: "Trener pomaga s prvim klicem.", principi: ["O3", "O4"],
        diagram: dg({ n: "GK-6 – 2v2 + vratar", s: 29, v: 14, go: G1, G: [[1.5, 7]], A: [[18, 5], [20, 10]], B: [[9, 5], [9, 10]], p: [[18, 5, 11, 4, "v"]] }) },
      { id: "GK-7", naslov: "1v1 – zmanjšaj kot", organizacija: "Vratar, napadalec, podajalec, 18 × 15 m, gol", doza: "3 × 4 min (po 6 ponovitev)",
        potek: ["Podajalec poda napadalcu v tek.", "Napadalec izbira strel ali obhod vratarja.", "Vratar zmanjša kot in izbere trenutek izhoda."], poudarki: ["Izhod, ko je žoga stran od napadalčeve noge.", "Nizek položaj, roke ob telesu, ne pade prezgodaj."],
        cilj: "Ubranjenih vsaj 3 od 6.", merilo: "Učinkovitost v 1v1.", progresija: "Napadalec z druge strani (kot).", regresija: "Napadalec mora streljati iz 10 m.", principi: ["O3"],
        napake: [["Pade na tla prezgodaj.", "Ostani na nogah do strela ali do dotika."], ["Izhod v ravni liniji namesto proti žogi.", "Izhod po simetrali kota."]],
        diagram: dg({ n: "GK-7 – 1v1", s: 18, v: 15, go: [[0, 7.5, true, 5]], G: [[2, 7.5]], A: [[12, 9, "9"]], N: [[17, 3, "P"]], p: [[17, 3, 11, 8, "p"], [12, 9, 6, 8, "v"], [2, 7.5, 4.5, 8, "t"]] }) },
    ],
  },
  {
    id: "CB", kratica: "CB", modul: "02", razvojniCilj: "Branilec kot organizator napada: brani globino, organizira linijo in kakovostno začne napad.", kompetence: ["Sprejem z odprto telesno držo", "Podaja skozi prvo linijo pritiska", "Prepoznavanje prostega vezista", "Branjenje prostora za hrbtom", "Prava razdalja med branilcema", "Komunikacija z vratarjem in bočnima", "Odločitev: kratka ali dolga podaja"], kazalniki: [["Skeniranje", "Pred sprejemom"], ["Prvi dotik", "Usmerjen v naslednjo akcijo"], ["Podaja", "Kakovost in pravočasnost"], ["Branjenje", "Izstopi ali varuj"], ["Komunikacija", "Organizacija obrambne linije"]], pozicija: "Centralna branilca",
    fokus: "Izgradnja napada, podaje skozi linije, branjenje globine.",
    cilji: ["Podaja skozi prvo linijo pritiska.", "Vodenje v prostor, ko napadalec ne pritisne.", "Pravočasen umik in kritje globine."],
    vaje: [
      { id: "CB-1", napake: [["Podaja v isti liniji z branilcem (prestrežena).", "Še ena podaja vstran, da se linija odpre."], ["CB-ja stojita v isti liniji.", "Eden višje, drugi nižje – diagonala."]], naslov: "Podaja skozi prvo linijo", organizacija: "2 CB + 1 vezist med 2 branilcema, vratca 2 m pred vezistom, 29 × 14 m", doza: "5 × 2 min / 1 min",
        potek: ["CB-ja si podajata, dokler se linija ne odpre.", "Podaja skozi vratca vezistu = točka.", "Vezist obrne in vrne na drugo stran."], poudarki: ["Podaja na noge, stran od branilca.", "Telo odprto, da lahko podaš v obe smeri."],
        cilj: "Vsaj 4 podaje skozi linijo v 2 min.", merilo: "Podaje skozi linijo / vse podaje naprej.", progresija: "Tretji branilec za vezistom.", regresija: "Branilca samo hodita.", principi: ["N1", "N4"],
        diagram: dg({ n: "CB-1 – skozi prvo linijo", s: 29, v: 14, A: [[4, 3, "CB"], [4, 11, "CB"], [18, 7, "6"]], B: [[11, 5], [11, 9]], st: [[13, 6], [13, 8]], p: [[4, 3, 4, 11, "p"], [4, 11, 18, 7, "p", "skozi linijo"]] }) },
      { id: "CB-2", napake: [["Vodi z glavo dol in ne vidi prostega.", "Pogled gor po vsakem dotiku."], ["Vodi naprej tudi, ko ga napadalec že napade.", "Ko te nekdo napade, podaj."]], naslov: "Vodenje v prostor", organizacija: "CB z žogo, napadalec na 10 m, 2 vezista, 29 × 14 m", doza: "10 ponovitev na igralca",
        potek: ["Če napadalec ne pritisne, CB vodi 5–8 m naprej.", "Ko branilec pristopi, podaja prostemu vezistu.", "Če napadalec pritisne, podaja na drugo stran."], poudarki: ["Vodenje z glavo gor.", "Vodi, dokler te nekdo ne napade."],
        cilj: "Pravilna izbira vodi/podaj pri 8 od 10.", merilo: "Metri napredovanja z vodenjem na tekmi.", progresija: "Drugi napadalec zapira podajo.", regresija: "Napadalec pasiven.", principi: ["N2", "N6"],
        diagram: dg({ n: "CB-2 – vodenje v prostor", s: 29, v: 14, A: [[3, 7, "CB"], [20, 3, "6"], [20, 11, "8"]], B: [[13, 7]], p: [[3, 7, 10, 7, "v"], [10, 7, 20, 11, "p"]] }) },
      { id: "CB-3", napake: [["Gre naprej, ko je žoga odprta.", "Odprta žoga = korak nazaj."], ["Teče nazaj s hrbtom proti žogi.", "Bok proti golu, pogled na žogo."]], naslov: "Branjenje globine", organizacija: "2 CB proti 2 napadalcema, podajalec na sredini, gol z vratarjem, 29 × 20 m", doza: "8 akcij",
        potek: ["Podajalec ima žogo, branilca stopita naprej.", "Ko podajalec dvigne glavo (odprta žoga), branilca koraka nazaj.", "Globinska žoga – napadalca napadeta gol."], poudarki: ["Zaprta žoga = gor, odprta = nazaj.", "Bok proti golu, ne hrbet."],
        cilj: "Brez prejete globinske žoge v 8 akcijah.", merilo: "Prejeti globinski prodori / vse akcije.", progresija: "3 napadalci.", regresija: "Podajalec kliče, kdaj bo podal.", principi: ["O5", "O3"],
        diagram: dg({ n: "CB-3 – odprta in zaprta žoga", s: 29, v: 20, go: [[0, 10, true, 5]], G: [[1.5, 10]], A: [[10, 7], [10, 13]], B: [[14, 6], [14, 14]], N: [[24, 10, "P"]], p: [[24, 10, 6, 13, "p"], [10, 13, 6, 12, "t"]] }) },
      { id: "CB-4", napake: [["Oba gresta na žogo.", "Eden pritisk, drugi kritje pod kotom."], ["Kritje preveč za pritiskom (v liniji).", "Kritje pod kotom 45°, 4–6 m."]], naslov: "Pritisk – kritje v 2v2", organizacija: "2v2 na 2 mala gola, 20 × 14 m", doza: "6 × 60 s / 60 s",
        potek: ["Napadalca napadata, branilca branita.", "Bližji pritisne, drugi pokriva pod kotom.", "Po osvojitvi branilca napadeta mala gola."], poudarki: ["Razdalja med branilcema 6–8 m.", "Pritisk usmeri na stran, kjer je kritje."],
        cilj: "Dobljeni dvoboji 2v2 vsaj 50 %.", merilo: "Osvojene žoge / akcije.", progresija: "3v2 – branilca proti trem.", regresija: "Napadalci največ 2 dotika.", principi: ["O4", "O2"],
        diagram: dg({ n: "CB-4 – 2v2", s: 20, v: 14, go: [[0, 4, true, 2], [0, 10, true, 2], [20, 7, true, 4]], A: [[7, 5], [9, 10]], B: [[13, 6], [14, 10]], p: [[7, 5, 11, 6, "t", "pritisk"]] }) },
      { id: "CB-5", napake: [["Vsi se ponudijo na isto stran.", "En igralec vedno na drugi strani."], ["Vratar ne sodeluje.", "Vratar je dodatni igralec za podajo nazaj."]], naslov: "Gradnja 3+GK proti pritisku 2 → 3", organizacija: "Vratar + 3 (2 CB + vezist) proti 2, nato 3 napadalcem, cona 29 × 30 m", doza: "3 × 4 min",
        potek: ["Najprej 4v2: cilj podaja v cono vezistov.", "Nato 4v3: en vezist pride nižje.", "Na koncu 6v5 z bočnima."], poudarki: ["Vedno 1 igralec več od pritiskajočih.", "Prosti igralec dobi žogo z odprtim telesom."],
        cilj: "Izhod iz cone v 4 od 5 akcij.", merilo: "Uspešni izhodi / vse.", progresija: "Omejitev časa (8 s).", regresija: "4v2 ves čas.", principi: ["N1", "N2"],
        diagram: dg({ n: "CB-5 – lestvica premoči", s: 30, v: 30, go: [[0, 15, true, 5]], G: [[1.5, 15]], A: [[7, 6, "CB"], [7, 24, "CB"], [12, 15, "6"]], B: [[13, 9], [13, 21]], c: [[20, 0, 10, 30, "cilj", true]], p: [[1.5, 15, 7, 24, "p"], [7, 24, 23, 20, "p"]] }) },
      { id: "CB-6", napake: [["Gleda samo žogo, napadalec mu pobegne.", "Pogled žoga – igralec – žoga."], ["Izbije na sredino.", "Izbij visoko in na stran."]], naslov: "Obramba predložkov", organizacija: "Vratar + 2 CB proti 3 napadalcem, 2 podajalca s kril, kazenski prostor", doza: "10 predložkov",
        potek: ["Podajalec predloži, napadalci napadejo prvo, drugo vratnico in rob.", "CB-ja branita prostor in igralca.", "Po izbiti žogi hitro naprej."], poudarki: ["Pogled žoga + igralec hkrati.", "Prvi pri žogi, izbij visoko in široko."],
        cilj: "Prvi dotik pri 7 od 10 predložkov.", merilo: "Prvi dotiki / predložki.", progresija: "Predložki z obeh strani hitro zapored.", regresija: "2 napadalca.", principi: ["O6"],
        diagram: dg({ n: "CB-6 – predložki", s: 29, v: 30, go: [[0, 15, true, 6]], G: [[1.5, 15]], A: [[6, 12], [7, 18]], B: [[11, 10], [12, 16], [16, 22]], N: [[22, 2, "P"], [22, 28, "P"]], p: [[22, 2, 7, 13, "p"]] }) },
      { id: "CB-7", naslov: "Vertikalna podaja: 3 branilci + 2 vezista proti 2", organizacija: "3 branilci (CB + CB + bočni) in 2 vezista med 2 nasprotnikoma, 29 × 20 m (na celem igrišču 30 × 20 m)", doza: "4 × 3 min / 1 min",
        potek: ["Branilci si podajajo, nasprotnika zapirata sredino.", "Točka: podaja vezistu med linijama, ki obrne ali odigra naprej.", "Progresija: aktiven pritisk na igralca z žogo."], poudarki: ["Podaja na stopalo, ki je dlje od nasprotnika.", "Vezista nikoli v isti liniji."],
        cilj: "Vsaj 4 vertikalne podaje v 3 min.", merilo: "Vertikalne podaje do vezista / vse podaje naprej.", progresija: "Tretji nasprotnik za vezistoma.", regresija: "Nasprotnika samo hodita.", principi: ["N1", "N4"],
        napake: [["Podaja vstran, ko je linija odprta.", "Pred sprejemom preveri vezista."], ["Prepočasna podaja (linija se zapre).", "Odločno, po tleh, na prvo nogo."]],
        diagram: dg({ n: "CB-7 – vertikalna podaja", s: 29, v: 20, A: [[3, 4, "CB"], [3, 16, "CB"], [5, 10, "3"], [17, 7, "6"], [18, 14, "8"]], B: [[11, 8], [11, 13]], p: [[3, 4, 3, 16, "p"], [3, 16, 18, 14, "p", "skozi linijo"]] }) },
      { id: "CB-8", naslov: "Izstopi ali varuj", organizacija: "CB proti napadalcu, ki se vrača v nogo; drugi CB in podajalec, 29 × 20 m, gol z vratarjem", doza: "10 akcij",
        potek: ["Podajalec poda napadalcu, ki pride naproti.", "Če je napadalec obrnjen s hrbtom in drugi CB varuje – izstop in pritisk od zadaj.", "Če je napadalec obrnjen ali kritja ni – CB ostane in zapira prostor."], poudarki: ["Izstop samo s kritjem soigralca.", "Izstop v trenutku podaje, ne po sprejemu."],
        cilj: "Pravilna odločitev pri 8 od 10.", merilo: "Pravilni izstopi/ostani (trener ali video).", progresija: "Drugi napadalec teče v prostor za izstopom.", regresija: "Trener pokaže, ali je kritje.", principi: ["O4", "O5"],
        napake: [["Izstop brez kritja.", "Pogled na soigralca pred izstopom."], ["Prepozen izstop – napadalec se že obrne.", "Gibanje med potjo žoge."]],
        diagram: dg({ n: "CB-8 – izstopi ali varuj", s: 29, v: 20, go: [[0, 10, true, 5]], G: [[1.5, 10]], A: [[8, 7, "CB"], [8, 14, "CB"]], B: [[15, 8, "9"]], N: [[26, 8, "P"]], p: [[26, 8, 13, 8, "p"], [15, 8, 13, 8, "t"], [8, 7, 12, 8, "t", "izstop"]] }) },
      { id: "CB-9", naslov: "Dolga diagonala na krilo", organizacija: "2 CB + 2 krili (na nasprotnih straneh) + 2 nasprotnika, 32 × 30 m", doza: "3 × 4 min",
        potek: ["CB-ja privabita pritisk na eno stran.", "Ko nasprotnik zapre kratko, diagonala na krilo na drugi strani.", "Krilo sprejme in vodi skozi vratca."], poudarki: ["Pogled na šibko stran pred sprejemom.", "Žoga pred krilo, v tek."],
        cilj: "Natančna diagonala 6 od 10.", merilo: "Dolge podaje do soigralca / vse.", progresija: "Branilec ob krilu.", regresija: "Krajša razdalja 25 m.", principi: ["N5", "N2"],
        napake: [["Diagonala prezgodaj, ko pritiska še ni.", "Najprej privabi."], ["Visoka »sveča« brez smeri.", "Polvisoko, z zasukom proti krilu."]],
        diagram: dg({ n: "CB-9 – diagonala", s: 32, v: 30, A: [[4, 6, "CB"], [4, 18, "CB"], [26, 2, "7"], [26, 28, "11"]], B: [[9, 5], [9, 12]], st: [[31, 24], [31, 28]], p: [[4, 6, 4, 18, "p"], [4, 18, 25, 3, "p", "diagonala"]] }) },
      { id: "CB-10", naslov: "Premik linije in razdalje", organizacija: "4 branilci proti 4 podajalcem na zunanjem robu, 29 × 20 m", doza: "4 × 2 min",
        potek: ["Podajalci si podajajo po robu.", "Linija se premika z žogo: pritisk na žogo, ostali zavarujejo.", "Na trenerjev znak globinska podaja – linija koraka nazaj."], poudarki: ["Razdalja med branilci 8–10 m.", "Linija skupaj – brez »zobov«."],
        cilj: "Linija ravna in kompaktna v vseh premikih.", merilo: "Napake v razdalji / premik (video ali trener).", progresija: "Napadalec teče v vrzel.", regresija: "Samo hoja.", principi: ["O3", "O4"],
        napake: [["En branilec zaostane (odpre prepovedan položaj).", "Komunikacija »linija gor/dol«."], ["Vsi gredo na žogo.", "Samo najbližji, drugi zavarujejo."]],
        diagram: dg({ n: "CB-10 – linija 4", s: 29, v: 20, A: [[8, 3], [10, 8], [10, 12], [8, 17]], N: [[22, 1, "P"], [27, 7, "P"], [27, 13, "P"], [22, 19, "P"]], p: [[22, 1, 27, 7, "p"], [8, 3, 11, 5, "t"]] }) },
      { id: "CB-11", naslov: "Sprejem z odprtim telesom pod pritiskom", organizacija: "CB, vratar in vezist; napadalec pritiska CB po podaji vratarja, 25 × 20 m", doza: "10 ponovitev na igralca",
        potek: ["Vratar poda CB-ju.", "Napadalec pritisne z ene strani.", "CB sprejme z nogo, ki je dlje od napadalca, in igra na stran stran od pritiska."], poudarki: ["Pred sprejemom pogled na napadalca.", "Prvi dotik stran od pritiska."],
        cilj: "Brez izgube pri 9 od 10.", merilo: "Ohranjene žoge pod pritiskom.", progresija: "Dva napadalca.", regresija: "Napadalec začne 10 m stran.", principi: ["N3", "N2"],
        napake: [["Sprejem z bližnjo nogo.", "Sprejem z daljšo nogo, telo odprto."], ["Podaja nazaj vratarju brez potrebe.", "Najprej poglej naprej."]],
        diagram: dg({ n: "CB-11 – odprto telo", s: 25, v: 20, go: [[0, 10, true, 5]], G: [[1.5, 10]], A: [[8, 15, "CB"], [16, 10, "6"]], B: [[12, 13]], p: [[1.5, 10, 8, 15, "p"], [12, 13, 9, 14, "t"], [8, 15, 16, 10, "p"]] }) },
      { id: "CB-12", naslov: "Obramba v podštevilu 2v3", organizacija: "2 branilca + vratar proti 3 napadalcem, 29 × 20 m, povratni vezist po 4 s", doza: "8 akcij",
        potek: ["3 napadajo, 2 branita.", "Branilca zadržujeta (ne skočita), zapirata sredino.", "Po 4 s se vrne vezist – nato 3v3."], poudarki: ["Zadrževanje: korak nazaj in usmeri ven.", "Zapri strel in sredino, ne samo žogo."],
        cilj: "Akcija zadržana do povratka pri 5 od 8.", merilo: "Akcije brez strela v prvih 4 s.", progresija: "Povratni vezist po 6 s.", regresija: "2v2 + povratni po 2 s.", principi: ["PO3", "O3"],
        napake: [["Skok na žogo in preigran.", "Zadrži, čakaj pomoč."], ["Branilca se razmakneta.", "Skupaj, zapri sredino."]],
        diagram: dg({ n: "CB-12 – 2v3", s: 29, v: 20, go: [[0, 10, true, 5]], G: [[1.5, 10]], A: [[8, 8], [8, 13]], B: [[18, 4], [17, 10], [18, 16]], N: [[27, 10, "6"]], p: [[17, 10, 13, 10, "v"], [27, 10, 15, 11, "t", "povratek"]] }) },
    ],
  },
  {
    id: "FB", kratica: "FB", modul: "03", razvojniCilj: "Bočni branilec kot ustvarjalec premoči: širina, kombinacije, napredovanje in obramba bočnega koridorja.", kompetence: ["Prekrivanje krila", "Notranja pozicija (spodrezovanje)", "Sprejem v gibanju", "Kombinacije 2v1", "Predložek", "Obramba 1v1", "Pokrivanje prostora po izgubi"], kazalniki: [["Prekrivanje / notri", "Prava izbira poti glede na branilca"], ["Zadnja podaja", "Do soigralca"], ["1v1 v obrambi", "Usmeri ven, brez prodora notri"], ["Povratek", "Pravočasno po izgubi"]], pozicija: "Bočna branilca",
    fokus: "Prekrivanje, podpora, notranje pozicioniranje.",
    cilji: ["Pravočasno prekrivanje ali spodrezovanje.", "Notranja pozicija, ko je krilo široko.", "Obramba 1v1 – usmeri navzven."],
    vaje: [
      { id: "FB-1", naslov: "Prekrivanje 2v1 na krilu", organizacija: "Krilo + bočni proti 1 branilcu, koridor 29 × 14 m, gol z vratarjem", doza: "8 akcij",
        potek: ["Krilo vodi proti branilcu.", "Bočni prekrije zunaj.", "Krilo se odloči: podaja bočnemu ali notri."], poudarki: ["Tek zunaj in za hrbtom krila.", "Klic »tu« ob prekrivanju."],
        cilj: "Predložek ali strel v 6 od 8 akcij.", merilo: "Uspešne akcije 2v1 / vse.", progresija: "2v2 – drugi branilec se vrača.", regresija: "Branilec pasiven.", principi: ["N7"],
        diagram: dg({ n: "FB-1 – prekrivanje", s: 29, v: 14, go: G2, G: [[27.5, 7]], A: [[8, 9, "7"], [4, 12, "2"]], B: [[14, 9]], p: [[8, 9, 13, 8, "v"], [4, 12, 18, 13, "t", "prekrivanje"]] }) },
      { id: "FB-2", naslov: "Bočni v notranji poziciji", organizacija: "Bočni, krilo široko, 2 vezista, 2 branilca, 29 × 14 m", doza: "5 × 2 min",
        potek: ["Ko je krilo široko, bočni stopi v pas med krilom in vezistom.", "Sprejme z obrnjenim telesom in igra naprej.", "Točka za podajo v zadnjo tretjino."], poudarki: ["Pred sprejemom preveri hrbet.", "Ne stoj v isti liniji kot krilo."],
        cilj: "Sprejem z obrnjenim telesom pri 6 od 10.", merilo: "Sprejemi z obratom / vsi sprejemi notri.", progresija: "Tretji branilec v pasu.", regresija: "Brez branilcev, samo položaj.", principi: ["N5", "N4"],
        diagram: dg({ n: "FB-2 – notranja pozicija", s: 29, v: 14, A: [[6, 12, "7"], [8, 8, "2"], [5, 3, "6"], [16, 5, "8"]], B: [[12, 9], [14, 4]], p: [[5, 3, 8, 8, "p"], [8, 8, 22, 7, "p"]] }) },
      { id: "FB-3", naslov: "Obramba 1v1 – usmeri ven", organizacija: "1v1 v koridorju 10 × 20 m, napadalec na 2 vratca (notri in ob črti)", doza: "2 × 6 dvobojev",
        potek: ["Napadalec vodi proti branilcu.", "Vratca notri = 2 točki, vratca ob črti = 1 točka.", "Branilec ga mora usmeriti ven."], poudarki: ["Bok proti notranjosti, nizko težišče.", "Ne skoči na prvo finto."],
        cilj: "Brez prodora notri v 5 od 6 dvobojev.", merilo: "Dobljeni dvoboji / vsi.", progresija: "Napadalec ima podporo za podajo.", regresija: "Manjši koridor 8 m.", principi: ["O2"],
        diagram: dg({ n: "FB-3 – 1v1", s: 20, v: 10, A: [[2, 5]], B: [[10, 5]], st: [[19, 1], [19, 3.5], [19, 6.5], [19, 9]], p: [[2, 5, 8, 5, "v"], [10, 5, 13, 2.5, "t", "usmeri ven"]] }) },
      { id: "FB-4", naslov: "Zadnja podaja: predložek, nazaj ali kombinacija", organizacija: "Bočni po prodoru, 2 napadalca, 1–2 branilca, kazenski prostor", doza: "10 akcij",
        potek: ["Bočni prodre do črte.", "Branilec ali pokrije prvo vratnico ali rob.", "Bočni izbere prosto rešitev."], poudarki: ["Pogled pred zadnjim dotikom.", "Predložek med vratarja in branilce."],
        cilj: "Zadnja podaja do soigralca 6 od 10.", merilo: "Zadnje podaje do soigralca / vse.", progresija: "2 branilca.", regresija: "Branilec stoji.", principi: ["N8"],
        diagram: dg({ n: "FB-4 – zadnja podaja", s: 29, v: 30, go: [[29, 15, true, 6]], G: [[27.5, 15]], A: [[22, 3, "2"], [22, 14, "9"], [16, 20, "8"]], B: [[24, 13]], p: [[22, 3, 26, 5, "v"], [26, 5, 16, 20, "p", "nazaj na rob"]] }) },
      { id: "FB-5", naslov: "Ponavljajoči teki: prekrivanje in povratek", organizacija: "Bočni + krilo, koridor 50 m (dve površini), podajalec", doza: "6 ponovitev / 40 s",
        potek: ["Prekrivanje, predložek iz teka.", "Takoj povratek v obrambni položaj (trener pokaže).", "Ponovi na drugi strani."], poudarki: ["Povratek z glavo obrnjeno k žogi.", "Kakovost predložka tudi v zadnji ponovitvi."],
        cilj: "Kakovosten predložek tudi v 6. ponovitvi.", merilo: "Uspešni predložki v ponovitvah 5–6.", progresija: "8 ponovitev.", regresija: "4 ponovitve.", principi: ["N7", "PO3"],
        diagram: dg({ n: "FB-5 – ponavljajoči teki", s: 50, v: 14, A: [[10, 9, "7"], [4, 12, "2"]], p: [[4, 12, 40, 13, "t", "prekrivanje"], [40, 13, 8, 12, "t", "povratek"]] }) },
      { id: "FB-6", naslov: "Prekrivanje ali spodrezovanje", organizacija: "Krilo + bočni proti 2 branilcema, 29 × 14 m, gol", doza: "8 akcij",
        potek: ["Če branilec spremlja krilo ven – bočni teče notri (spodrezovanje).", "Če branilec ostane notri – prekrivanje zunaj.", "Krilo poda v tek."], poudarki: ["Bočni bere položaj branilca, ne krila.", "Tek v prazni prostor, ne k žogi."],
        cilj: "Pravilna izbira poti 6 od 8.", merilo: "Pravilne izbire / akcije.", progresija: "Tretji branilec.", regresija: "Trener pove, kam bo šel branilec.", principi: ["N7", "N5"],
        diagram: dg({ n: "FB-6 – zunaj ali notri", s: 29, v: 14, go: G2, G: [[27.5, 7]], A: [[10, 11, "7"], [4, 9, "2"]], B: [[15, 11], [18, 6]], p: [[4, 9, 19, 9, "t", "notri"], [10, 11, 19, 9, "p"]] }) },
    ],
  },
  {
    id: "CM", kratica: "CM", modul: "04", razvojniCilj: "Vezist kot kontrolor igre: upravlja prostor, tempo, smer in kakovost napada.", kompetence: ["Skeniranje pred vsakim sprejemom", "Sprejem na polobratu", "Podaja skozi linije", "Odkrivanje med linijami", "Tempo: kdaj pospešiti, kdaj umiriti", "Protipritisk po izgubi"], kazalniki: [["Skeniranje", "Informacije pred sprejemom"], ["Polobrat", "Sprejem z odprto držo"], ["Podaja", "Napredovanje skozi linije"], ["Tempo", "Kdaj pospešiti in kdaj umiriti"], ["Prostor", "Pravočasno odkrivanje"], ["Prehod", "Reakcija po spremembi posesti"]], vloge: [["6", "Organizacija, zaščita sredine, povezovanje"], ["8", "Napredovanje, povezovanje, pritisk"], ["10", "Igra med linijami, ustvarjanje priložnosti"]], pozicija: "Centralni vezisti",
    fokus: "Skeniranje, sprejem, igra med linijami, prehod.",
    cilji: ["Pogled pred vsakim sprejemom.", "Sprejem z odprtim telesom in igra naprej.", "Takojšen protipritisk po izgubi."],
    vaje: [
      { id: "CM-1", vloga: "6/8/10", napake: [["Pogleda šele, ko žoga že pride.", "Pogled ob podajalčevem zamahu."], ["Sprejme s sprednjo nogo in zapre telo.", "Sprejem z nogo, ki je dlje od podajalca."]], naslov: "Barva za hrbtom", organizacija: "Vezist v sredini, 2 podajalca, 3 barvna vratca za hrbtom, 14 × 14 m", doza: "4 × 90 s na vezista",
        potek: ["Trener pokaže barvo za hrbtom vezista.", "Vezist pogleda, sprejme in prevodi skozi vratca te barve.", "Takoj podaja drugemu podajalcu."], poudarki: ["Pogled tik preden žoga pride.", "Sprejem z nogo, ki je dlje od podajalca."],
        cilj: "Pravilna barva pri 9 od 10.", merilo: "Pravilne odločitve / sprejemi.", progresija: "Branilec za hrbtom (pasiven, nato aktiven).", regresija: "Barva pokazana pred podajo.", principi: ["N3"],
        diagram: dg({ n: "CM-1 – barva za hrbtom", s: 14, v: 14, A: [[7, 7, "6"]], N: [[7, 0.5, "P"], [7, 13.5, "T"]], st: [[2, 12], [4, 12], [6, 13], [8, 13], [10, 12], [12, 12]], p: [[7, 0.5, 7, 6, "p"], [7, 7, 11, 12, "v"]] }) },
      { id: "CM-2", vloga: "6/8", napake: [["Prvi dotik nazaj, čeprav je pot naprej odprta.", "Pred sprejemom preveri cono 3."], ["Stoji v liniji s podajalcem in branilcem.", "Premik 2 m vstran – podajna linija mora biti prosta."]], naslov: "Sprejem z odprtim telesom v 3 conah", organizacija: "3 cone po 9 × 14 m; 2 + 1 vezist + 2, branilec v srednji coni", doza: "5 × 2 min",
        potek: ["Žoga iz cone 1 do vezista v coni 2.", "Vezist sprejme z odprtim telesom in poda v cono 3.", "Branilec pritiska vezista."], poudarki: ["Telo pod kotom, vidi obe coni.", "Prvi dotik naprej, ne nazaj."],
        cilj: "Podaja naprej v 2 dotikih pri 7 od 10.", merilo: "Sprejemi z igro naprej / vsi.", progresija: "1 dotik.", regresija: "Branilec pasiven.", principi: ["N3", "N4"],
        diagram: dg({ n: "CM-2 – 3 cone", s: 29, v: 14, c: [[0, 0, 9, 14, "1"], [9, 0, 11, 14, "2", true], [20, 0, 9, 14, "3"]], A: [[4, 4], [4, 10], [14, 7, "6"], [25, 4], [25, 10]], B: [[12, 9]], p: [[4, 4, 14, 7, "p"], [14, 7, 25, 10, "p"]] }) },
      { id: "CM-3", vloga: "8/10", napake: [["Skrit za nasprotnikom.", "Stoj med dvema branilcema, ne za enim."], ["Po sprejemu zadržuje žogo.", "Odločitev v 2 dotikih: obrat ali naprej na tretjega."]], naslov: "Najdi žep med linijami", organizacija: "4v4 + 2 vezista med linijami (nevtralna), 29 × 14 m", doza: "4 × 3 min",
        potek: ["Točka za podajo vezistu med linijama, ki obrne.", "Vezist igra na drugo stran.", "Po izgubi 5 s protipritiska."], poudarki: ["Vezist stoji med dvema branilcema, ne za njim.", "Premik za 2 m, ko je linija zaprta."],
        cilj: "Vezist prost za sprejem vsaj 6-krat v 3 min.", merilo: "Sprejemi med linijami z obratom.", progresija: "Samo 2 dotika za vezista.", regresija: "3 nevtralni.", principi: ["N4", "N6"],
        diagram: dg({ n: "CM-3 – žep med linijami", s: 29, v: 14, A: [[3, 4], [3, 10], [24, 4], [24, 10]], B: [[10, 4], [10, 10], [18, 4], [18, 10]], N: [[14, 7, "8"], [14, 2, "6"]], p: [[3, 4, 14, 7, "p"], [14, 7, 24, 10, "p"]] }) },
      { id: "CM-4", vloga: "8", napake: [["Po podaji obstane.", "Podaj in takoj spremeni položaj."], ["Globinska podaja prepozno.", "Podaj, ko krilo začne teči, ne ko je že mimo."]], naslov: "Zid in globinska podaja", organizacija: "3 napadalci (vezist, napadalec, krilo) proti 2, 29 × 14 m, gol", doza: "8 akcij",
        potek: ["Vezist poda napadalcu v noge.", "Napadalec odbije, vezist poda globinsko krilu.", "Krilo zaključi."], poudarki: ["Vezist podaja in takoj spremeni položaj.", "Krilo teče, ko napadalec sprejema."],
        cilj: "Akcija v 4 podajah ali manj.", merilo: "Zaključene akcije / vse.", progresija: "3 branilci.", regresija: "1 branilec.", principi: ["N6"],
        diagram: dg({ n: "CM-4 – tretji igralec", s: 29, v: 14, go: G2, G: [[27.5, 7]], A: [[6, 7, "8"], [15, 7, "9"], [10, 12, "7"]], B: [[17, 6], [14, 10]], p: [[6, 7, 15, 7, "p"], [15, 7, 9, 8, "p"], [9, 8, 22, 11, "p"], [10, 12, 22, 11, "t"]] }) },
      { id: "CM-5", vloga: "6/8", napake: [["Vsi trije gredo na žogo.", "Vloge: pritisk – zapri – globina."], ["Prvi korak nazaj namesto k žogi.", "V 1 s proti žogi ali v podajno linijo."]], naslov: "5 sekund po izgubi", organizacija: "4v4 + 2 nevtralna, 20 × 18 m", doza: "4 × 3 min / 1 min",
        potek: ["Po izgubi: najbližji pritisne, drugi zapira podajo, tretji varuje globino.", "Osvojitev v 5 s = 2 točki.", "Če ne – ekipa se umakne v obrambo."], poudarki: ["Prvi korak proti žogi v 1 s.", "Vloge: pritisk – zapri – globina."],
        cilj: "Prvi odziv v 2 s pri vsaki izgubi.", merilo: "Osvojene žoge v 5 s / izgube.", progresija: "Brez nevtralnih.", regresija: "3 nevtralni.", principi: ["PO2", "O4"],
        diagram: dg({ n: "CM-5 – protipritisk", s: 20, v: 18, A: [[6, 6], [8, 12], [12, 9], [4, 14]], B: [[14, 6], [10, 7], [15, 13], [17, 9]], N: [[1, 9, "N"], [19, 2, "N"]], p: [[12, 9, 13, 7, "t", "pritisk"], [8, 12, 13, 11, "t", "zapri"]] }) },
      { id: "CM-6", vloga: "6", napake: [["Menjava strani prepozno, ko se je nasprotnik že premaknil.", "Pogled na šibko stran pred sprejemom."], ["Podaja v noge namesto v tek.", "Podaja pred soigralca, v prostor."]], naslov: "Menjava strani v 2 dotikih", organizacija: "6v4 v 29 × 30 m (dve površini), 2 vratca na vsaki strani", doza: "4 × 3 min",
        potek: ["Ekipa privabi pritisk na eno stran.", "Vezist v 2 dotikih zamenja stran.", "Točka za vodenje skozi vratca na drugi strani."], poudarki: ["Pogled na šibko stran pred sprejemom.", "Podaja v tek, ne v noge."],
        cilj: "Menjava strani v 2 dotikih pri 6 od 10.", merilo: "Uspešne menjave strani.", progresija: "6v5.", regresija: "Vezist ima 3 dotike.", principi: ["N5", "N6"],
        diagram: dg({ n: "CM-6 – menjava strani", s: 29, v: 30, A: [[5, 4], [8, 12], [14, 15, "6"], [8, 25], [20, 4], [22, 26]], B: [[10, 6], [12, 10], [19, 17], [10, 22]], st: [[28, 2], [28, 6], [28, 24], [28, 28]], p: [[8, 12, 14, 15, "p"], [14, 15, 22, 26, "p", "2 dotika"]] }) },
      { id: "CM-7", vloga: "6/8/10", naslov: "Sprejem na polobratu", organizacija: "Skupine po 4 (2 skupini na postaji 8), 12 × 12 m, 2 vratca na straneh", doza: "4 × 3 min / 1 min",
        potek: ["Vezist dobi podajo s hrbtom proti cilju.", "Pred sprejemom preveri obe strani.", "Prvi dotik usmeri v prosta vratca in poda naprej.", "Stopnje: brez nasprotnika → pasiven → aktiven → 3v3 + 2 jokerja."], poudarki: ["Telo pod kotom 45°, ne s hrbtom.", "Prvi dotik pripravi drugega."],
        cilj: "Sprejem na polobratu pri 8 od 10.", merilo: "Sprejemi z odprtim telesom / vsi.", progresija: "Aktiven nasprotnik, nato igra 3v3 + 2.", regresija: "Brez nasprotnika, večji kvadrat.", principi: ["N3"],
        napake: [["Obrne se celo telo po sprejemu (prepozno).", "Polobrat pred sprejemom."], ["Pogleda samo na eno stran.", "Pogled levo in desno."]],
        diagram: dg({ n: "CM-7 – polobrat", s: 12, v: 12, A: [[6, 6, "6"], [6, 11, "P"], [6, 1]], B: [[7.5, 4.5]], st: [[0.5, 4], [0.5, 8], [11.5, 4], [11.5, 8]], p: [[6, 11, 6, 7, "p"], [6, 6, 11, 6, "v", "polobrat"]] }) },
      { id: "CM-8", vloga: "8/10", naslov: "Igra med linijami 3v3 + 2", organizacija: "3v3 + 2 nevtralna vezista med linijami, 29 × 14 m (na celem igrišču 5v5 + 2, 30 × 22 m)", doza: "4 × 4 min / 1 min",
        potek: ["Ekipa z žogo išče nevtralnega vezista med linijama.", "Točka: sprejem med linijami in nadaljevanje igre naprej.", "Po izgubi 5 s protipritiska."], poudarki: ["Vezist se odkrije v trenutku, ko podajalec dvigne glavo.", "Igralec z žogo prepozna podajno linijo."],
        cilj: "Vsaj 5 točk na igro.", merilo: "Sprejemi med linijami z igro naprej.", progresija: "Nevtralna samo 2 dotika.", regresija: "3 nevtralni.", principi: ["N4", "N6"],
        napake: [["Vezist skrit za nasprotnikom.", "Premik v vrzel med dvema."], ["Po sprejemu zadrževanje žoge.", "Odločitev takoj – obrat ali tretji igralec."]],
        diagram: dg({ n: "CM-8 – med linijami", s: 29, v: 14, A: [[3, 4], [3, 10], [25, 7]], B: [[10, 5], [10, 10], [19, 7]], N: [[14, 7, "8"], [15, 3, "10"]], p: [[3, 10, 14, 7, "p"], [14, 7, 25, 7, "p"]] }) },
      { id: "CM-9", vloga: "6/8", naslov: "Prehod 3v2 in nazaj", organizacija: "3 napadalci proti 2, na drugi strani 3 čakajo; 29 × 14 m, mala vrata na obeh koncih", doza: "4 × 3 min / 1 min",
        potek: ["3 napadejo proti 2 na mala vrata.", "Po zaključku ali odvzemu branilca + en napadalec napadejo v drugo smer proti 2 nova.", "Vloge se menjajo brez ustavljanja."], poudarki: ["Prva misel: vertikalna podaja.", "Po izgubi takoj reakcija."],
        cilj: "Zaključek v 6 s pri 3v2.", merilo: "Hitrost odločanja (s), vertikalne podaje, reakcija po izgubi.", progresija: "Branilec se vrača z druge strani.", regresija: "8 s za zaključek.", principi: ["PN1", "PO2"],
        napake: [["Preveč podaj v širino.", "Napad na branilca, da ga vežeš."], ["Po izgubi obstane.", "Prvi korak proti žogi."]],
        diagram: dg({ n: "CM-9 – prehod 3v2", s: 29, v: 14, go: [[0, 7, true, 2], [29, 7, true, 2]], A: [[8, 3], [10, 7], [8, 11]], B: [[18, 5], [19, 10]], N: [[26, 4, "č"], [26, 7, "č"], [26, 10, "č"]], p: [[10, 7, 16, 7, "v"], [8, 11, 22, 11, "t"]] }) },
      { id: "CM-10", vloga: "6", naslov: "Šestica: prvi za podajo in zaščita sredine", organizacija: "2 CB + vratar + 6 proti 2 napadalcema in 10 nasprotnika, 29 × 20 m", doza: "4 × 3 min / 1 min",
        potek: ["6 se ponudi CB-ju za senco napadalca.", "Sprejme in igra na drugo stran ali naprej.", "Ob izgubi 6 takoj zapre sredino pred CB-jema."], poudarki: ["Nikoli v isti liniji s CB-jem.", "Ob izgubi najprej sredina, nato žoga."],
        cilj: "6 dobi žogo vsaj 6-krat v 3 min.", merilo: "Sprejemi šestice + zaprta sredina po izgubi (da/ne).", progresija: "Tretji napadalec zapira šestico.", regresija: "10 nasprotnika pasiven.", principi: ["N1", "PO1"],
        napake: [["Stoji v senci napadalca.", "Premik 2–3 m, da odpreš podajno linijo."], ["Ob izgubi gre na žogo in pusti sredino.", "Najprej zapri sredino pred CB-jema."]],
        diagram: dg({ n: "CM-10 – šestica", s: 29, v: 20, go: [[0, 10, true, 5]], G: [[1.5, 10]], A: [[7, 4, "CB"], [7, 16, "CB"], [13, 12, "6"]], B: [[12, 8], [12, 15], [19, 10, "10"]], p: [[7, 4, 13, 12, "p"], [13, 12, 26, 15, "p"]] }) },
    ],
  },
  {
    id: "W", kratica: "W", modul: "05", razvojniCilj: "Krilo kot napadalec prostora: premaga nasprotnika, napada prostor, kombinira in ustvarja priložnosti.", kompetence: ["1v1 v širini in proti notranjosti", "Pospešek po preigravanju", "Diagonalno odkrivanje", "Kombinacije z napadalcem", "Predložek in zaključek", "Pritisk na nasprotnikovega bočnega"], kazalniki: [["1v1", "Uspešnost odločitev"], ["Napredovanje", "Prodor v zadnjo tretjino"], ["Zadnja podaja", "Kakovost"], ["Diagonalni tek", "Pravi trenutek"], ["Pritisk", "Sodelovanje v obrambi"]], pozicija: "Krilni igralci",
    fokus: "1v1, kombinacije, napad na prostor, zaključevanje.",
    cilji: ["V 1v1 ustvari prednost ali zaključi.", "Pravilna izbira: 1v1 ali podaja.", "Tek za branilca ob pravem trenutku."],
    vaje: [
      { id: "W-1", naslov: "1v1 na krilu do zaključka", organizacija: "Krilo proti branilcu, koridor 29 × 14 m, gol z vratarjem", doza: "2 × 6 dvobojev",
        potek: ["Krilo sprejme podajo trenerja z obrnjenim telesom.", "Preigra branilca in zaključi ali predloži.", "Branilec po osvojitvi na mala vrata."], poudarki: ["Hitrost po finti, ne pred njo.", "Napad na sprednjo nogo branilca."],
        cilj: "Prednost ustvarjena v 3 od 6.", merilo: "Dobljeni 1v1 / vsi.", progresija: "Drugi branilec se vrača po 3 s.", regresija: "Branilec začne 2 m dlje.", principi: ["N7"],
        diagram: dg({ n: "W-1 – 1v1", s: 29, v: 14, go: G2, G: [[27.5, 7]], A: [[6, 10, "7"]], B: [[14, 9]], N: [[2, 4, "T"]], p: [[2, 4, 6, 10, "p"], [6, 10, 20, 6, "v"]] }) },
      { id: "W-2", naslov: "1v1 ali podaja", organizacija: "Krilo + bočni + napadalec proti 2, 29 × 14 m", doza: "8 akcij",
        potek: ["Če je branilec sam – 1v1.", "Če pride drugi – podaja prostemu.", "Točka za pravilno odločitev in akcijo."], poudarki: ["Pogled pred sprejemom: kje je drugi branilec?", "Odločitev pred prvim dotikom."],
        cilj: "Pravilna odločitev 7 od 8.", merilo: "Pravilne odločitve (trener).", progresija: "3 branilci.", regresija: "Trener pokaže, ali pride drugi.", principi: ["N7", "N6"],
        diagram: dg({ n: "W-2 – odločitev", s: 29, v: 14, go: G2, G: [[27.5, 7]], A: [[8, 11, "7"], [3, 12, "2"], [18, 5, "9"]], B: [[13, 10], [16, 7]], p: [[8, 11, 18, 5, "p"]] }) },
      { id: "W-3", naslov: "Napad na prostor za branilcem", organizacija: "Krilo, vezist s žogo, 2 branilca na liniji, 29 × 20 m, gol", doza: "10 ponovitev",
        potek: ["Vezist vodi, krilo stoji široko.", "Ko vezist dvigne glavo, krilo teče diagonalno za branilca.", "Globinska podaja in zaključek."], poudarki: ["Tek v loku, da ostaneš v igri (prepovedan položaj).", "Prvi dotik proti golu."],
        cilj: "Brez prepovedanega položaja pri 9 od 10.", merilo: "Teki v pravem trenutku / vsi.", progresija: "Branilca aktivna.", regresija: "Vezist kliče trenutek.", principi: ["N8", "N6"],
        diagram: dg({ n: "W-3 – tek za branilca", s: 29, v: 20, go: [[29, 10, true, 5]], G: [[27.5, 10]], A: [[5, 10, "8"], [14, 18, "7"]], B: [[17, 8], [17, 14]], p: [[5, 10, 23, 13, "p"], [14, 18, 23, 13, "t"]] }) },
      { id: "W-4", naslov: "Zid z napadalcem in vtek", organizacija: "Krilo + napadalec proti 1–2, kazenski prostor, gol", doza: "8 akcij",
        potek: ["Krilo vodi notri, poda napadalcu.", "Napadalec odbije, krilo vteče v kazenski.", "Zaključek iz prvega dotika."], poudarki: ["Podaja na sprednjo nogo napadalca.", "Takoj po podaji pospešek."],
        cilj: "Zaključek pri 5 od 8.", merilo: "Strel v okvir / akcije.", progresija: "2 branilca.", regresija: "Brez branilca.", principi: ["N6", "N8"],
        diagram: dg({ n: "W-4 – zid", s: 29, v: 20, go: [[29, 10, true, 5]], G: [[27.5, 10]], A: [[8, 16, "7"], [17, 10, "9"]], B: [[16, 13]], p: [[8, 16, 17, 10, "p"], [17, 10, 22, 13, "p"], [8, 16, 22, 13, "t"]] }) },
      { id: "W-5", naslov: "Zaključek na drugi vratnici", organizacija: "Predložek z ene strani, krilo z druge napade drugo vratnico, gol z vratarjem", doza: "2 × 8 predložkov",
        potek: ["Krilo na šibki strani čaka zunaj kazenskega.", "Ob predložku napade drugo vratnico.", "Zaključek z nogo ali glavo (glava največ 10 na igralca)."], poudarki: ["Tek v zadnjem trenutku.", "Telo proti golu."],
        cilj: "Zadetek pri 3 od 8.", merilo: "Zadetki / predložki.", progresija: "Branilec na drugi vratnici.", regresija: "Predložek po tleh.", principi: ["N8"],
        diagram: dg({ n: "W-5 – druga vratnica", s: 29, v: 30, go: [[29, 15, true, 6]], G: [[27.5, 15]], A: [[22, 2, "7"], [14, 27, "11"]], p: [[22, 2, 26, 19, "p"], [14, 27, 26, 19, "t"]] }) },
      { id: "W-6", naslov: "Poteza v hitrosti in zaključek", organizacija: "Koridor 30 m, stožec–branilec, vratca, gol (Ball Mastery sklop H)", doza: "2 × 5 ponovitev",
        potek: ["Vodenje proti stožcu, poteza na barvni klic.", "Pospešek skozi vratca.", "Zaključek na gol."], poudarki: ["Poteza 1 m pred stožcem.", "Po potezi pospešek, ne vodenje."],
        cilj: "Čas od poteze do strela < 2,5 s.", merilo: "Čas (s) in strel v okvir.", progresija: "Aktiven branilec od strani.", regresija: "Brez klica, poteza po izbiri.", principi: ["N7"],
        diagram: dg({ n: "W-6 – poteza v hitrosti", s: 30, v: 14, go: [[30, 7, true, 5]], G: [[28.5, 7]], A: [[2, 7]], st: [[10, 7], [17, 4], [17, 6], [17, 8], [17, 10]], p: [[2, 7, 9, 7, "v"], [9, 7, 17, 5, "v"], [17, 5, 24, 7, "v"]] }) },
    ],
  },
  {
    id: "ST", kratica: "ST", modul: "06", razvojniCilj: "Napadalec kot povezovalec in zaključevalec: poveže igro, odpre prostor krilom, ustvari globino in vodi prvi pritisk.", kompetence: ["Odkrivanje med branilci in v globino", "Igra s hrbtom proti golu in zaščita žoge", "Kombinacije z vezisti", "Zaključek z obema nogama", "Zaključek po predložku", "Usmerjanje nasprotnikove gradnje"], kazalniki: [["Odkrivanje", "Čas in smer"], ["Prvi dotik", "Kakovost"], ["Povezovanje", "Ohranjena žoga, igra naprej"], ["Zaključek", "Izbira in izvedba"], ["Pritisk", "Pravilna smer"]], pozicija: "Napadalec",
    fokus: "Odkrivanje, povezovalna igra, zaključevanje, pritisk.",
    cilji: ["Odkrivanje med branilcema v pravem trenutku.", "Povezovalna igra s hrbtom proti golu.", "Prvi branilec – usmeri gradnjo nasprotnika."],
    vaje: [
      { id: "ST-1", naslov: "Odkrivanje med branilcema", organizacija: "Napadalec proti 2 CB, vezist s žogo, 29 × 20 m, gol", doza: "10 ponovitev",
        potek: ["Napadalec stoji na ramenu branilca.", "Ukrivljen tek v vrzel, ko vezist dvigne glavo.", "Sprejem in zaključek."], poudarki: ["Najprej gib stran, nato v vrzel.", "Ostani v liniji zadnjega branilca."],
        cilj: "Prost sprejem pri 6 od 10.", merilo: "Prosti sprejemi / teki.", progresija: "Branilca aktivna.", regresija: "Branilca stojita.", principi: ["N8", "N4"],
        diagram: dg({ n: "ST-1 – vrzel", s: 29, v: 20, go: [[29, 10, true, 5]], G: [[27.5, 10]], A: [[4, 10, "8"], [16, 13, "9"]], B: [[18, 7], [18, 13]], p: [[16, 13, 15, 15, "t"], [15, 15, 23, 10, "t"], [4, 10, 23, 10, "p"]] }) },
      { id: "ST-2", naslov: "S hrbtom proti golu: nazaj ali obrat", organizacija: "Napadalec + 2 vezista proti branilcu za hrbtom, 29 × 14 m", doza: "8 akcij",
        potek: ["Podaja v noge napadalcu.", "Če branilec tesno – podaja nazaj vezistu (tretji igralec).", "Če je razmik – obrat in napad."], poudarki: ["Pred sprejemom občuti branilca (roka, pogled).", "Telo med žogo in branilcem."],
        cilj: "Brez izgube pri 7 od 8.", merilo: "Ohranjene žoge s hrbtom / vse.", progresija: "Drugi branilec od spredaj.", regresija: "Branilec pasiven.", principi: ["N6", "N4"],
        diagram: dg({ n: "ST-2 – povezovanje", s: 29, v: 14, A: [[17, 7, "9"], [6, 4, "8"], [6, 10, "10"]], B: [[19, 7]], p: [[6, 4, 17, 7, "p"], [17, 7, 8, 10, "p", "nazaj"]] }) },
      { id: "ST-3", naslov: "Zaključek iz 1–2 dotikov", organizacija: "Napadalec, 3 podajalci z različnih strani, kazenski prostor, gol", doza: "3 × 6 strelov",
        potek: ["Podaje zaporedoma iz treh smeri.", "Prvi dotik v strel, največ 2 dotika.", "Med streli premik."], poudarki: ["Prvi dotik pripravi strel.", "Strel nizko v kot."],
        cilj: "6 od 18 zadetkov.", merilo: "Zadetki / streli.", progresija: "Branilec iz ozadja.", regresija: "Žoga z roko podana.", principi: ["N8"],
        diagram: dg({ n: "ST-3 – zaključek", s: 29, v: 30, go: [[29, 15, true, 6]], G: [[27.5, 15]], A: [[18, 15, "9"]], N: [[8, 15, "P"], [16, 3, "P"], [16, 27, "P"]], p: [[8, 15, 18, 15, "p"], [18, 15, 29, 13, "p", "strel"]] }) },
      { id: "ST-4", naslov: "Prvi branilec – usmeri gradnjo", organizacija: "Napadalec + 2 krili proti vratar + 2 CB + vezist, 29 × 30 m", doza: "4 × 2 min",
        potek: ["Ko CB sprejme, napadalec teče v loku in zapre podajo na drugo stran.", "Krili pritisneta na sprožilec (podaja bočnemu, slab sprejem).", "Osvojitev v 8 s = točka."], poudarki: ["Tek v loku, ne naravnost.", "Senca: za hrbtom zapiraš vezista."],
        cilj: "Gradnja usmerjena na eno stran v 4 od 5.", merilo: "Usmerjene akcije / vse.", progresija: "Nasprotnik ima še bočna.", regresija: "Samo CB-ja + vratar.", principi: ["O1", "O2"],
        diagram: dg({ n: "ST-4 – usmeri pritisk", s: 29, v: 30, go: [[0, 15, true, 5]], G: [[1.5, 15]], B: [[7, 7, "CB"], [7, 23, "CB"], [12, 15, "6"]], A: [[15, 15, "9"], [18, 5, "7"], [18, 25, "11"]], p: [[15, 15, 9, 20, "t", "lok"], [18, 5, 9, 7, "t"]] }) },
      { id: "ST-5", naslov: "Prva in druga vratnica s krilom", organizacija: "Napadalec + nasprotno krilo, predložek z boka, 1–2 branilca", doza: "2 × 6 predložkov",
        potek: ["Napadalec napade prvo vratnico, krilo drugo.", "Ob vsakem drugem predložku zamenjata.", "Zaključek iz prvega dotika."], poudarki: ["Tek čez branilca, ne za njim.", "Prvi pri žogi."],
        cilj: "Prvi dotik na predložek pri 6 od 12.", merilo: "Prvi dotiki / predložki.", progresija: "2 branilca.", regresija: "Brez branilca.", principi: ["N8"],
        diagram: dg({ n: "ST-5 – vratnici", s: 29, v: 30, go: [[29, 15, true, 6]], G: [[27.5, 15]], A: [[20, 3, "7"], [16, 13, "9"], [14, 24, "11"]], B: [[22, 14]], p: [[20, 3, 25, 12, "p"], [16, 13, 25, 12, "t"], [14, 24, 26, 18, "t"]] }) },
      { id: "ST-6", naslov: "Protinapad 2v1 in 3v2", organizacija: "Napad z druge površine na gol, 50 × 14 m", doza: "8 akcij",
        potek: ["Trener poda napadalcu na sredini.", "2v1 do gola, nato 3v2 z vtekom vezista.", "Zaključek v 8 s."], poudarki: ["Vodi proti branilcu, da ga vežeš.", "Podaja v zadnjem trenutku."],
        cilj: "Zaključek v 8 s pri 6 od 8.", merilo: "Zaključene akcije v času.", progresija: "Branilec se vrača.", regresija: "10 s.", principi: ["PN1", "PN4"],
        diagram: dg({ n: "ST-6 – protinapad", s: 50, v: 14, go: [[50, 7, true, 5]], G: [[48.5, 7]], A: [[18, 7, "9"], [16, 12, "7"]], B: [[34, 8]], p: [[18, 7, 31, 7, "v"], [16, 12, 38, 11, "t"], [31, 7, 38, 11, "p"]] }) },
    ],
  },
  {
    id: "KI", kratica: "KI", pozicija: "Kolektivna igra",
    modul: "07", razvojniCilj: "Ekipa kot celota: vse pozicijske naloge povezane v model 1-4-3-3 – gradnja, prodor, zaključek, prehod in obramba v igri na celem prostoru.",
    fokus: "Prenos pozicijskih vaj v igro 31 igralcev na 65 × 30 m.",
    cilji: ["Vsak igralec ima v igri svojo razvojno nalogo.", "Ekipa reagira skupaj v 5 s po izgubi.", "Odločitve iz postaj se vidijo v igri."],
    kompetence: ["Skupna gradnja proti pritisku", "Širina in globina", "Igra med linijami", "Protipritisk in umik", "Kompaktnost bloka", "Hiter prehod v napad", "Prekinitve"],
    vaje: [
      { id: "KI-1", naslov: "Gradnja 8 + vratar proti 7", organizacija: "3 ekipe po 10 + 1 joker: ekipa A (8 + vratar) gradi proti B (7) na polovici 32 × 30 m; C dela na drugi polovici", doza: "3 × 5 min, menjava ekip",
        potek: ["A gradi iz vratarja, B pritiska.", "Točka: vodenje čez sredinsko črto ali podaja v ciljno cono.", "Po osvojitvi B napade gol v 8 s."], poudarki: ["Vedno en igralec več za prvo linijo.", "Vratar je del gradnje."],
        cilj: "Izhod iz cone v 3 od 5 akcij.", merilo: "Uspešni izhodi / akcije.", progresija: "B igra 8 (enakost).", regresija: "B igra 6.", principi: ["N1", "N2", "PN3"],
        napake: [["Dolge žoge brez potrebe.", "Najprej poišči prostega."], ["Vsi pridejo k žogi.", "Širina: bočna ob črti."]],
        diagram: dg({ n: "KI-1 – gradnja 8 + GK : 7", s: 32, v: 30, go: [[0, 15, true, 5]], G: [[1.5, 15]], c: [[28, 0, 4, 30, "cilj", true]], A: [[6, 8, "4"], [6, 22, "5"], [10, 2, "2"], [10, 28, "3"], [12, 15, "6"], [18, 9, "8"], [18, 21, "10"], [24, 15, "9"]], B: [[11, 10], [11, 20], [16, 15], [20, 5], [20, 25], [22, 12], [22, 18]], p: [[1.5, 15, 6, 22, "p"], [6, 22, 12, 15, "p"], [12, 15, 18, 9, "p"]] }) },
      { id: "KI-2", naslov: "Igra v treh koridorjih", organizacija: "10v10 (z vratarjema) na 65 × 30 m, 3 vzdolžni koridorji; tretja ekipa (10 + joker) ob strani – menjava na 4 min", doza: "3 × 4 min na ekipo",
        potek: ["Krila ostanejo v zunanjih koridorjih, dokler žoga ni v zadnji tretjini.", "Največ 3 igralci iste ekipe v enem koridorju.", "Zadetek po podaji iz zunanjega koridorja šteje dvojno."], poudarki: ["Širina odpre sredino.", "Bočni in krilo nikoli v istem koridorju."],
        cilj: "Uporaba širine pri vsakem napadu.", merilo: "Napadi s podajo iz zunanjega koridorja.", progresija: "Krilo sme notri samo po podaji bočnega.", regresija: "Brez omejitve števila v koridorju.", principi: ["N5", "N7"],
        napake: [["Vsi v srednjem koridorju.", "Krila ob črti."], ["Bočni in krilo drug na drugem.", "Eden široko, drugi notri."]],
        diagram: dg({ n: "KI-2 – trije koridorji", s: 65, v: 30, go: [[0, 15, true, 5], [65, 15, true, 5]], G: [[1.5, 15], [63.5, 15]], c: [[0, 0, 65, 8, "zunanji"], [0, 8, 65, 14, "srednji"], [0, 22, 65, 8, "zunanji"]], A: [[10, 11], [10, 19], [18, 4], [18, 26], [24, 15], [32, 11], [32, 19], [42, 4], [42, 26], [46, 15]], B: [[52, 11], [52, 19], [44, 9], [44, 21], [38, 15], [30, 8], [30, 22], [22, 10], [22, 20], [18, 15]], p: [[32, 11, 42, 4, "p"]] }) },
      { id: "KI-3", naslov: "Ciljne cone med linijami", organizacija: "10v10 na 65 × 30 m, na vsaki polovici cona 10 × 12 m med vezno in obrambno linijo", doza: "3 × 5 min",
        potek: ["Igra na gola.", "Sprejem v coni z obratom = 1 točka, zadetek = 2.", "V coni sme biti samo 1 napadalec, branilec ne."], poudarki: ["Vezist in napadalec izmenično v cono.", "Igralec z žogo išče cono pred podajo vstran."],
        cilj: "Vsaj 3 sprejemi v coni na 5 min.", merilo: "Sprejemi v coni z igro naprej.", progresija: "Branilec sme v cono po 3 s.", regresija: "Cona 12 × 14 m.", principi: ["N4", "N6"],
        napake: [["Igralec stoji v coni in čaka.", "Pridi v cono v trenutku podaje."], ["Ekipa igra mimo cone (samo po krilu).", "Najprej pogled skozi sredino."]],
        diagram: dg({ n: "KI-3 – cone med linijami", s: 65, v: 30, go: [[0, 15, true, 5], [65, 15, true, 5]], G: [[1.5, 15], [63.5, 15]], c: [[14, 9, 10, 12, "cona"], [41, 9, 10, 12, "cona", true]], A: [[12, 8], [12, 22], [22, 15], [30, 6], [30, 24], [34, 13], [44, 15, "10"], [38, 18], [50, 5], [50, 25]], B: [[53, 10], [53, 20], [40, 9], [40, 21], [48, 15], [36, 13], [26, 8], [26, 22], [20, 15], [16, 11]], p: [[34, 13, 44, 15, "p"]] }) },
      { id: "KI-4", naslov: "Protipritisk 5 s v igri", organizacija: "10v10 na 65 × 30 m, tretja ekipa menjava na 4 min", doza: "3 × 4 min na ekipo",
        potek: ["Normalna igra na gola.", "Osvojitev žoge v 5 s po izgubi = 1 točka.", "Če ne – ekipa se umakne za žogo (trener kliče »umik«)."], poudarki: ["Najbližji pritisne, drugi zapirata, tretji varuje.", "Po 5 s: kompaktno za žogo."],
        cilj: "Vsaj 3 osvojitve v 5 s na 4 min.", merilo: "Osvojitve v 5 s / izgube.", progresija: "Točka samo, če po osvojitvi sledi strel v 8 s.", regresija: "7 s.", principi: ["PO2", "PO3"],
        napake: [["Samo en igralec pritiska.", "Vsaj trije v 2 s."], ["Ekipa pritiska še po 5 s.", "Umik – kompaktnost."]],
        diagram: dg({ n: "KI-4 – protipritisk", s: 65, v: 30, go: [[0, 15, true, 5], [65, 15, true, 5]], G: [[1.5, 15], [63.5, 15]], A: [[10, 10], [10, 20], [20, 5], [20, 25], [26, 15], [36, 12], [38, 18], [44, 8], [42, 22], [48, 15]], B: [[40, 15], [54, 11], [54, 19], [32, 6], [30, 24], [30, 15], [22, 11], [22, 19], [16, 15], [46, 26]], p: [[38, 18, 40, 16, "t", "pritisk"], [36, 12, 39, 13, "t"], [48, 15, 44, 15, "t"]] }) },
      { id: "KI-5", naslov: "Gol velja po menjavi strani", organizacija: "10v10 na 65 × 30 m, igrišče razdeljeno na levo in desno polovico po dolžini", doza: "3 × 5 min",
        potek: ["Zadetek velja, če je žoga v napadu prešla iz ene polovice v drugo.", "Menjava v 2 podajah = dvojni zadetek.", "Ostala pravila normalna."], poudarki: ["Privabi na eno stran, napadi drugo.", "Šibka stran mora biti široka in pripravljena."],
        cilj: "Vsaj 2 menjavi strani na napad.", merilo: "Napadi z menjavo strani.", progresija: "Menjava samo s podajo, ne z vodenjem.", regresija: "Zadetek velja tudi brez menjave = 1, z menjavo = 3.", principi: ["N5", "N2"],
        napake: [["Menjava prepočasi (veliko kratkih podaj).", "Diagonala ali 2 podaji prek šestice."], ["Šibka stran prazna.", "Krilo ostane široko."]],
        diagram: dg({ n: "KI-5 – menjava strani", s: 65, v: 30, go: [[0, 15, true, 5], [65, 15, true, 5]], G: [[1.5, 15], [63.5, 15]], c: [[0, 0, 65, 15, "leva"], [0, 15, 65, 15, "desna"]], A: [[10, 9], [10, 21], [22, 4], [20, 26], [24, 15], [32, 6], [30, 22], [40, 3], [44, 27], [46, 12]], B: [[24, 5], [28, 9], [36, 6], [34, 12], [40, 9], [50, 11], [50, 19], [46, 22], [38, 18], [56, 15]], p: [[32, 6, 24, 15, "p"], [24, 15, 44, 27, "p", "druga stran"]] }) },
      { id: "KI-6", naslov: "Valovi treh ekip", organizacija: "3 ekipe po 10 (+ joker pri napadalcih): A napada B na enem golu, ob osvojitvi B napada C na drugem golu", doza: "12 min neprekinjeno",
        potek: ["A napada 6v4 proti B (B ima vratarja + 4).", "Ko B osvoji, napade z 6 igralci proti C na nasprotnem golu.", "A se umakne za sredino in postane branilec naslednjega vala."], poudarki: ["Hiter prehod po osvojitvi.", "Napad se zaključi v 10 s."],
        cilj: "Zaključek v 10 s pri 6 od 10 valov.", merilo: "Zaključeni valovi v času.", progresija: "8 s.", regresija: "Napad 6v3.", principi: ["PN1", "PN2", "PN4"],
        napake: [["Po osvojitvi prva podaja nazaj.", "Prvi pogled naprej."], ["Napadalci prepočasi v vtek.", "Tek v trenutku osvojitve."]],
        diagram: dg({ n: "KI-6 – valovi", s: 65, v: 30, go: [[0, 15, true, 5], [65, 15, true, 5]], G: [[1.5, 15], [63.5, 15]], A: [[42, 8], [44, 15], [42, 22], [48, 5], [50, 25], [52, 15]], B: [[56, 10], [56, 20], [58, 15], [54, 15]], N: [[10, 10, "C"], [10, 20, "C"], [8, 15, "C"], [12, 15, "C"]], p: [[54, 15, 30, 15, "v", "val"]] }) },
      { id: "KI-7", naslov: "10 sekund po osvojitvi", organizacija: "10v10 na 65 × 30 m", doza: "3 × 5 min",
        potek: ["Zadetek v 10 s po osvojitvi = 3 točke.", "Drugi zadetki = 1 točka.", "Trener glasno šteje."], poudarki: ["Po osvojitvi takoj pogled naprej.", "Krila in napadalec takoj v globino."],
        cilj: "Vsaj 2 hitra napada na 5 min.", merilo: "Strel v 10 s po osvojitvi.", progresija: "8 s.", regresija: "12 s.", principi: ["PN1", "PN4"],
        napake: [["Osvajalec vodi v gnečo.", "Prva podaja iz gneče."], ["Nihče ne teče v globino.", "Najmanj 2 tekača takoj."]],
        diagram: dg({ n: "KI-7 – hiter napad", s: 65, v: 30, go: [[0, 15, true, 5], [65, 15, true, 5]], G: [[1.5, 15], [63.5, 15]], A: [[26, 15, "6"], [30, 5], [30, 25], [36, 15], [14, 10], [14, 20]], B: [[28, 13], [40, 10], [40, 20], [48, 15], [32, 18]], p: [[26, 15, 46, 25, "p"], [30, 25, 46, 25, "t"], [36, 15, 52, 12, "t"]] }) },
      { id: "KI-8", naslov: "Kompaktni blok – osvojitev v sredini", organizacija: "9v9 + vratarja na 65 × 30 m; braneča ekipa v bloku 1-4-3-3 → 1-4-5-1", doza: "3 × 5 min",
        potek: ["Napadalci gradijo, branilci v kompaktnem bloku.", "Osvojitev v srednjem koridorju = 2 točki.", "Po osvojitvi protinapad."], poudarki: ["Razdalja med linijami največ 10 m.", "Usmeri napad na stran, nato zapri."],
        cilj: "Blok ne prepusti podaje med linije.", merilo: "Podaje nasprotnika med linije / napadi.", progresija: "Nasprotnik ima jokerja.", regresija: "8v9.", principi: ["O3", "O2", "O1"],
        napake: [["Linije preveč narazen.", "Vezisti 8–10 m pred branilci."], ["Pritisk brez skupnega sprožilca.", "Na znak (podaja nazaj, slab sprejem) vsi skupaj."]],
        diagram: dg({ n: "KI-8 – kompaktni blok", s: 65, v: 30, go: [[0, 15, true, 5], [65, 15, true, 5]], G: [[1.5, 15], [63.5, 15]], B: [[14, 6], [12, 12], [12, 18], [14, 24], [22, 8], [22, 15], [22, 22], [28, 15], [26, 4]], A: [[44, 6], [46, 15], [44, 24], [36, 10], [36, 20], [32, 15], [30, 3], [30, 27], [52, 15]], c: [[10, 3, 20, 24, "blok", true]] }) },
      { id: "KI-9", naslov: "Prekinitve med igro", organizacija: "10v10 na 65 × 30 m; po vsakem zadetku ali autu trener določi prekinitev", doza: "3 × 5 min",
        potek: ["Po zadetku: kot za ekipo, ki je prejela.", "Po autu na zadnji tretjini: met iz auta z dogovorjeno postavitvijo.", "Ekipe morajo postavitev organizirati v 10 s."], poudarki: ["Vsak ve svojo nalogo pri prekinitvi.", "Obramba: kdo je na igralcu, kdo v prostoru."],
        cilj: "Postavitev pri prekinitvi v 10 s.", merilo: "Organizirane prekinitve / vse.", progresija: "Dve različni postavitvi na prekinitev.", regresija: "20 s za postavitev.", principi: ["O6", "N8"],
        napake: [["Igralci ne vedo, kam.", "Pred igro vsak pove svojo nalogo."], ["Obramba ne pokrije roba kazenskega.", "En igralec vedno na robu."]],
        diagram: dg({ n: "KI-9 – prekinitev (kot)", s: 30, v: 30, go: [[30, 15, true, 5]], G: [[28.5, 15]], N: [[29.5, 0.5, "K"]], A: [[22, 11], [23, 16], [20, 20], [14, 15]], B: [[26, 13], [26, 17], [24, 12], [24, 19], [17, 15]], p: [[29.5, 0.5, 25, 14, "p"], [22, 11, 26, 13, "t"]] }) },
      { id: "KI-10", naslov: "Tekma z razvojnimi nalogami", organizacija: "10v10 na 65 × 30 m, tretja ekipa vsakih 6 min; vsak igralec ima nalogo s kartona", doza: "3 × 6 min na ekipo",
        potek: ["Pred igro vsak igralec pove svojo nalogo (npr. »pogled pred sprejemom«).", "Trener opazuje 4–5 igralcev in zapiše opažanje.", "Po igri: kdo je nalogo izpolnil in kdaj."], poudarki: ["Prekinitve samo za nalogo, ne za vse napake.", "Opazuj odločitev, ne samo izid."],
        cilj: "Vsak igralec ve svojo nalogo in jo pokaže vsaj 3-krat.", merilo: "Opažanja v kartonu (Razvoj → zapisi).", progresija: "Dve nalogi za izkušene.", regresija: "Naloge samo za 1 linijo.", principi: ["N3", "N6", "PO2"],
        napake: [["Trener popravlja vse.", "Samo izbrane naloge."], ["Naloga preveč splošna.", "Ena opazljiva naloga (da/ne)."]],
        diagram: dg({ n: "KI-10 – tekma z nalogami", s: 65, v: 30, go: [[0, 15, true, 5], [65, 15, true, 5]], G: [[1.5, 15], [63.5, 15]], A: [[10, 9], [10, 21], [18, 3], [18, 27], [22, 15, "6"], [30, 9, "8"], [30, 21, "10"], [40, 4], [40, 26], [44, 15]], B: [[55, 9], [55, 21], [47, 3], [47, 27], [42, 15], [35, 9], [35, 21], [25, 4], [25, 26], [20, 15]], N: [[32, 0.5, "T"]] }) },
    ],
  },
];
export const RB_VSE_VAJE = RB_POZICIJE.flatMap((p) => p.vaje);

// ─── 90-min trening »Pozicijski razvoj« (4 postaje, rotacija skupin) ───
export const RB_POSTAJE: { postaja: string; kdo: string; tema: string; vaje: string[] }[] = [
  { postaja: "A", kdo: "GK + CB", tema: "Izgradnja napada", vaje: ["GK-1", "CB-1", "CB-5"] },
  { postaja: "B", kdo: "FB + W", tema: "Igra na boku", vaje: ["FB-1", "FB-6", "W-2"] },
  { postaja: "C", kdo: "CM", tema: "Igra med linijami", vaje: ["CM-7", "CM-8", "CM-3"] },
  { postaja: "D", kdo: "ST + obrambni igralci", tema: "Zaključevanje", vaje: ["ST-1", "ST-3", "GK-7"] },
];
export const RB_POSTAJE_CAS: [string, string, string][] = [
  ["0–12", "Aktivacija z žogo", "vseh 31"],
  ["12–50", "4 postaje × 8 min + 3 menjave po 2 min – vsaka skupina (8, 8, 8, 7) gre skozi vse 4 postaje", "4 skupine hkrati"],
  ["50–75", "Kolektivna igra 11v11 ali prilagojena igra (npr. 10v10 + vratarji na 65 × 30 m)", "vsi"],
  ["75–85", "Situacije po igralnih položajih (2v1 na boku, 3v2 v sredini, 1v1 + vratar)", "več skupin"],
  ["85–90", "Povratna informacija: 1 naloga, 1 dober primer", "vseh 31"],
];
export const RB_POSTAJE_OPOMBE = [
  "Časovna kontrola: 12 + 32 + 6 + 25 + 10 + 5 = 90 min.",
  "Skupine so organizacijske, ne trajne pozicije: vsak igralec gre skozi vse 4 postaje in dobi izkušnjo drugih položajev.",
  "Postaja približno 32 × 14 m z varnostnim prostorom; za 4 postaje je priporočljiv pomočnik (varnost in izvedba).",
  "Število aktivnih igralcev na postaji prilagodi vratarjem, golom in trenerjem.",
];

// ─── Razvojni karton igralca (lestvica 1–5) ───
export const RB_LESTVICA: [number, string][] = [[1, "potrebuje veliko podpore"], [3, "ustrezno za trenutno razvojno stopnjo"], [5, "zelo dobro v opazovanih situacijah"]];
export const RB_PRAVILO_OCENE = "Ne ocenjujemo samo izida akcije, ampak kakovost odločitve v kontekstu: dobra odločitev se lahko konča z neuspešno podajo, slaba včasih po naključju uspe.";

// ─── Ciljna struktura baze ───
export const RB_CILJ_BAZE: { modul: string; cilj: number }[] = [
  { modul: "GK", cilj: 10 }, { modul: "CB", cilj: 12 }, { modul: "FB", cilj: 10 }, { modul: "CM", cilj: 15 }, { modul: "W", cilj: 12 }, { modul: "ST", cilj: 10 }, { modul: "KI", cilj: 10 },
];
export const RB_STANDARD_VAJE = ["grafična postavitev", "število igralcev", "dimenzije prostora", "organizacija", "trajanje in ponovitve", "potek", "trenerski poudarki", "najpogostejše napake", "regresija in progresija", "merila uspešnosti", "povezava z modelom 1-4-3-3"];

// ─── Strokovna presoja ───
export const RB_PRESOJA: [string, string][] = [
  ["Ne specializiraj prehitro", "Igralec U-15 mora razumeti tudi druge pozicije. Primarna in sekundarna pozicija pomagata, ne smeta pa omejiti razvoja."],
  ["Kakovost učenja pred količino vaj", "Vaja je dobra, če poveže tehniko, odločitev in igro – 10 preverjenih vaj je več vredno kot 80 nepreverjenih."],
  ["Upoštevaj biološko zrelost", "Fizično zgodnejši igralci niso samodejno bolj perspektivni; oceno in izziv prilagodi razvojni stopnji igralca."],
];
