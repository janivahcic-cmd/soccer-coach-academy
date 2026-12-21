// Modul 2 – Tehnična priprava U-15 (priprave 2027): sprejem, podaja, vodenje, preigravanje, zaključevanje.
// Vsaka vaja ima natančno razporeditev za 31 igralcev na igrišču 65 × 30 m, animiran diagram, potek, poudarke,
// napake, različice, merilo in prenos v 1-4-3-3. Lastna vsebina in lastni diagrami. Brez imen igralcev.
import { dg } from "./razvojna-baza.ts";
import type { KoVaja } from "./kondicija-u15.ts";

export const TE_POGOJI = {
  igralci: "31 (28 igralcev v polju + 3 vratarji)",
  skupine: "4 skupine po 8 + 8 + 8 + 7, pri zaključevanju 4 × 7 igralcev v polju + vratarji v golih",
  igrisce: "65 × 30 m, umetna trava, dvoje vrat na koncih",
  nacelo: "Tehnika vedno s smerjo, odločitvijo ali nasprotnikom: ne samo »kako« udariti žogo, ampak »kam in zakaj«. Vsak igralec ima žogo ali je v igri, vrsta največ 3 igralci.",
};

type Pt = [number, number];
type Pu = [number, number, number, number, "p" | "t" | "v", string?];
const KV = [2, 18, 34, 50]; // levi robovi 4 kvadratov 12 × 12 m, y 9–21
const TRI: [number, number, number][] = [[23.5, 12, 5], [33.5, 12, 5], [23.5, 18, 25], [33.5, 18, 25]]; // trikotniki 8 m v sredini (TE-5)
const ven = (x: number, y: number, cx: number, cy: number): Pt => [x + (x < cx ? -1.3 : 1.3), y + (y < cy ? -1.3 : 1.3)];

export const TE_VAJE: KoVaja[] = [
  {
    id: "TE-1", podrocje: "Prvi dotik", naslov: "Sprejem z odprtim telesom v kvadratu",
    organizacija: "4 kvadrati 12 × 12 m v vrsti po dolžini igrišča (4 m razmika), v vsakem skupina 8 (D: 7) – po 2 igralca na kotu, 2 žogi na nasprotnih kotih",
    doza: "4 × 3 min, 1 min odmora · smer kroženja menjamo po vsakem bloku (desno – levo) · 15 min",
    cilj: "Prvi dotik in orientacija pred sprejemom: igralec ve, kam bo igral, preden žoga pride.",
    potek: [
      "A poda B na sosednji kot.",
      "B pred sprejemom pogleda čez ramo proti naslednjemu kotu.",
      "B sprejme z oddaljeno nogo in s prvim dotikom usmeri žogo v novo smer (proti C).",
      "B poda C, A steče za svojo podajo na kot B.",
    ],
    poudarki: ["Pogled pred sprejemom – ne po njem.", "Odprt položaj telesa: boki proti naslednji podaji.", "Prvi dotik v prostor, 1–2 m stran od telesa.", "Podaja na pravo nogo, s primerno močjo."],
    napake: [["Sprejem z bližnjo nogo, telo zaprto.", "Korak nazaj in vstran, sprejem z oddaljeno nogo."], ["Prvi dotik pod telo – potreben je še en dotik.", "Dotik v smer naslednje podaje."], ["Pogled šele ob sprejemu.", "Klic soigralca »obrni« ali »pazi« pove, ali je pogledal."]],
    progresija: "Pasivni branilec v sredini kvadrata, nato aktiven (1 minuta); omejitev na 2 dotika.",
    regresija: "Več časa: počasnejša podaja, brez omejitve dotikov, samo ena žoga.",
    merilo: "Igralec nadaljuje v novo smer brez nepotrebnega dotika pri vsaj 7 od 10 sprejemov (trener opazuje 2 igralca na blok).",
    principi: ["N2", "N3"],
    kdaj: "MD-4 do MD-2, takoj po ogrevanju ali kot ogrevanje z žogo.",
    varnost: ["4 m med kvadrati, da žoga ne leti v sosednjo skupino."],
    prenos: "Izhod iz pritiska pri centralnih branilcih in vezistih; sprejem med linijami z obratom.",
    vTreningih: [],
    povezave: [["#rb-CM-2", "CM-2 Sprejem z odprtim telesom v 3 conah"], ["#rb-CB-11", "CB-11 Sprejem pod pritiskom"], ["#rb-skeniranje", "Trening Skeniranje"]],
    diagram: dg({
      n: "TE-1 – 4 kvadrati 12 × 12 m, 2 igralca na kotu (65 × 30 m)", s: 65, v: 30,
      c: KV.map((x, i) => [x, 9, 12, 12, `skupina ${"ABCD"[i]}`] as [number, number, number, number, string]),
      st: KV.flatMap((x) => [[x, 9], [x + 12, 9], [x + 12, 21], [x, 21]] as Pt[]),
      A: KV.flatMap((x, i) => [[x, 9], [x + 12, 9], [x + 12, 21], [x, 21]].flatMap(([a, b], k) => (i === 3 && k === 3 ? [[a, b]] : [[a, b], ven(a, b, x + 6, 15)]) as Pt[])),
      z: KV.flatMap((x) => [[x + 0.6, 9.6], [x + 11.4, 20.4]] as Pt[]),
      p: [[2, 9, 14, 9, "p", "1 podaja"], [14, 9, 14, 21, "p", "2 sprejem v smer"], [2, 9, 14, 9, "t"], [50, 9, 62, 9, "p"], [62, 9, 62, 21, "p"]],
      l: ["Kroženje v smeri urinega kazalca, po bloku obratno", "Tek za svojo podajo"],
    }),
  },
  {
    id: "TE-2", podrocje: "Podaja", naslov: "Podaja in odkrivanje v trikotniku",
    organizacija: "8 trikotnikov s stranico 10 m (4 zgoraj, 4 spodaj): 7 skupin po 4 igralce v polju + trojica vratarjev s trenerjem vratarjev; 1 žoga na trikotnik, na začetnem oglišču 2 igralca",
    doza: "3 × 4 min, 1 min odmora · 1. blok 2 dotika, 2. blok 1 dotik, kjer gre, 3. blok s pasivnim branilcem · 15 min",
    cilj: "Kakovost podaje in gibanje po podaji: kdor poda, takoj ustvari novo linijo.",
    potek: [
      "A poda B in steče za žogo na oglišče B.",
      "B sprejme z odprtim telesom proti C in poda C.",
      "C poda četrtemu igralcu na začetnem oglišču; igra teče v krogu.",
      "Po 2 min smer obrnemo; v 3. bloku pasivni branilec v sredini trikotnika.",
    ],
    poudarki: ["Po podaji se ne ustavi – takoj nova linija.", "Razdalja in kot podpore: ne v isti črti z branilcem.", "Podaja s sprednjo nogo soigralca kot ciljem.", "Komunikacija: ime ali »sam«, »obrni«."],
    napake: [["Po podaji obstane in gleda.", "Pravilo: po podaji 3 koraki v novo smer."], ["Podaja v telo namesto na nogo stran od pritiska.", "Podaja na nogo, ki je dlje od branilca."], ["Ravna črta treh igralcev.", "Premik za 2–3 m, da nastane trikotnik."]],
    progresija: "Aktivni branilec (3 proti 1 v trikotniku); tretji igralec – podaja čez oglišče z zidom.",
    regresija: "Večja razdalja med oglišči (12 m), 2 dotika, brez branilca.",
    merilo: "Po podaji igralec pravočasno ustvari novo linijo pri vsaj 8 od 10 akcij (štej 1 min na trikotnik).",
    principi: ["N2", "N3", "N4"],
    kdaj: "MD-4 ali MD-3 kot tehnični blok 15 min po ogrevanju.",
    varnost: ["Trikotniki zgoraj in spodaj so razmaknjeni 4 m; podaje vzporedno z dolžino igrišča."],
    prenos: "Kroženje žoge in napredovanje skozi linije v 1-4-3-3; trikotniki 6–8–bočni in 8–krilo–napadalec.",
    vTreningih: [],
    povezave: [["#rb-CM-4", "CM-4 Zid in globinska podaja"], ["#rb-CB-1", "CB-1 Podaja skozi prvo linijo"], ["#rb-KI-1", "KI-1 gradnja"]],
    diagram: dg({
      n: "TE-2 – 8 trikotnikov (stranica 10 m), 7 × 4 igralci + trojica vratarjev (65 × 30 m)", s: 65, v: 30,
      st: [2, 18, 34, 50].flatMap((x) => [[x, 13], [x + 10, 13], [x + 5, 4.3], [x, 17], [x + 10, 17], [x + 5, 25.7]] as Pt[]),
      A: [2, 18, 34, 50].flatMap((x, i) => [[x, 13], [x - 1.2, 13.6], [x + 10, 13], [x + 5, 4.3], ...(i < 3 ? [[x, 17], [x - 1.2, 16.4], [x + 10, 17], [x + 5, 25.7]] : [])] as Pt[]),
      G: [[50, 17], [60, 17], [55, 25.7]],
      z: [[2.6, 12.6], [18.6, 12.6], [34.6, 12.6], [50.6, 12.6], [2.6, 17.4], [18.6, 17.4], [34.6, 17.4], [50.6, 17.4]],
      p: [[2, 13, 12, 13, "p", "1"], [2, 13, 12, 13, "t", "tek za podajo"], [12, 13, 7, 4.3, "p", "2"], [7, 4.3, 2, 13, "p", "3"]],
      l: ["Vratarji: trikotnik spodaj desno (podaja z nogo)", "Po podaji tek za žogo na naslednje oglišče"],
    }),
  },
  {
    id: "TE-3", podrocje: "Vodenje", naslov: "Vodenje, sprememba smeri in pospešek z žogo",
    organizacija: "8 prog po 7,5 m × 16 m v dveh nizih (x 3–19 in 24–40); v vsaki progi 4 igralci in 1 žoga: 2 na vsakem koncu, stožec na sredini in vratca 2 m vstran",
    doza: "4 × 2 min, 1 min odmora (vsak blok druga sprememba smeri) · igralec pride na vrsto na ≈ 20 s · 12 min",
    cilj: "Nadzor žoge pri spremembi smeri in takojšen pospešek v novo smer.",
    potek: [
      "Igralec vodi proti stožcu na sredini s kratkimi dotiki.",
      "Pred stožcem dvigne pogled, spremeni smer (blok 1 notranji del, 2 zunanji del, 3 podplat, 4 obrat za petami) skozi vratca vstran.",
      "Z dolgim dotikom pospeši do konca proge in poda prvemu na drugi strani.",
      "Ta vodi nazaj enako; podajalec se postavi na konec vrste.",
    ],
    poudarki: ["Kratki dotiki pri približevanju, žoga blizu stopala.", "Pogled gor pred spremembo smeri.", "Dotik v prostor ob izhodu – pospešek takoj.", "Telo nizko, ravnotežje čez žogo."],
    napake: [["Sprememba smeri prepozno, na stožcu.", "Sprememba 1 m pred stožcem (kot pred branilcem)."], ["Po spremembi smeri še en kratek dotik.", "Prvi dotik po spremembi je že pospešek."], ["Pogled ves čas na žogi.", "Trener dvigne prste – igralec pove število."]],
    progresija: "Trener z vizualnim znakom (roka levo/desno) določi smer spremembe v zadnjem trenutku; nato pasivni branilec na stožcu.",
    regresija: "Počasnejši tempo, samo notranji del stopala, brez vratc.",
    merilo: "Brez izgube nadzora in pospešek takoj po spremembi smeri pri vsaj 4 od 5 ponovitev (trener ✓).",
    principi: ["N5", "PN1"],
    kdaj: "MD-3 ali MD-2; lahko kot ogrevanje z žogo.",
    varnost: ["Izmenični starti v progi: z druge strani začne šele, ko je žoga podana."],
    prenos: "Napredovanje z žogo v prostor, izhod iz pritiska pri vezistih in krilih.",
    vTreningih: [["2027-01-22", "Pospešek, reakcija in hitrost z žogo"]],
    povezave: [["/ball-mastery", "Ball Mastery – 72 vaj (obrati, finte)"], ["#rb-W-8", "W-8 Pospešek po preigravanju"]],
    diagram: dg({
      n: "TE-3 – 8 prog 7,5 × 16 m v dveh nizih (65 × 30 m)", s: 65, v: 30,
      st: [3, 24].flatMap((x0) => [3.75, 11.25, 18.75, 26.25].flatMap((y) => [[x0 + 8, y], [x0 + 10.5, y - 2], [x0 + 10.5, y + 2]] as Pt[])),
      c: [[3, 0, 16, 30, "skupini A + B"], [24, 0, 16, 30, "skupini C + D"]],
      A: [3, 24].flatMap((x0) => [3.75, 11.25, 18.75, 26.25].flatMap((y) => [[x0, y], [x0 - 1.4, y], [x0 + 16, y], [x0 + 17.4, y]] as Pt[])).slice(0, 31),
      z: [3, 24].flatMap((x0) => [3.75, 11.25, 18.75, 26.25].map((y) => [x0 + 0.6, y + 0.6] as Pt)),
      p: [[3, 3.75, 9.5, 3.75, "v", "kratki dotiki"], [9.5, 3.75, 11, 5.75, "v", "sprememba"], [11, 5.75, 17, 4.4, "v", "pospešek"], [17, 4.4, 19, 3.75, "p"]],
      l: ["1 žoga na progo, 4 igralci", "Desni niz: C + D (31. igralec v progi s 3)"],
    }),
  },
  {
    id: "TE-4", podrocje: "Preigravanje 1v1", naslov: "1v1 v koridorju: napadi ali zaščiti",
    organizacija: "4 koridorji 15 × 12 m (2 zgoraj, 2 spodaj, 4 m razmika), v vsakem skupina 8 (D: 7): 4 napadalci na začetni črti, 4 branilci ob 2 malih vratih na nasprotni strani",
    doza: "3 × 4 min, 2 min odmora · akcija največ 8 s · vsak igralec 6–8 akcij kot napadalec · 18 min",
    cilj: "Premagati nasprotnika – in prepoznati, kdaj napasti in kdaj zaščititi žogo.",
    potek: [
      "Branilec poda napadalcu in takoj pritisne (aktivno zapira prostor).",
      "Napadalec sprejme v gibanju in napade: zadetek v eno od 2 malih vrat ali prevod čez ciljno črto.",
      "Če je branilec blizu in ga ne more premagati, zaščiti žogo 3 s in čaka na drugi prostor.",
      "Po akciji zamenjata vlogi in vrsti.",
    ],
    poudarki: ["Sprememba hitrosti: počasi – hitro.", "Prepričljiva finta z ramo, preden je branilec preblizu.", "Napad na prostor za branilcem, ne na branilca.", "Zaščita: telo med žogo in branilcem, roka za občutek."],
    napake: [["Napadalec se ustavi in čaka branilca.", "Prvi dotik naprej, proti branilcu."], ["Finta prepozno – branilec že na žogi.", "Finta 2–3 m pred branilcem."], ["Izguba ob zaščiti (žoga med nogami).", "Široka opora, žoga na zunanji nogi."]],
    progresija: "Branilec začne bliže (pritisk takoj); dodaj drugega napadalca za podajo (2 proti 1) – odločitev preigraj ali podaj.",
    regresija: "Branilec začne z večje razdalje ali mora najprej obiti stožec.",
    merilo: "Pravilna odločitev (napad ali zaščita) pri vsaj 4 od 6 akcij; trener šteje tudi uspešna preigravanja.",
    principi: ["N5", "N7"],
    kdaj: "MD-3 po ogrevanju (visoka intenzivnost, polni odmori).",
    varnost: ["Brez drsnega starta; odvzem samo od strani ali spredaj.", "Akcija se konča po 8 s ali ko žoga zapusti koridor."],
    prenos: "1v1 kril in napadalca, izhod centralnega branilca z vodenjem pod pritiskom.",
    vTreningih: [["2027-01-14", "1v1 v kanalu: usmeri in odvzemi"], ["2027-01-25", "1v1 v kanalu (T3)"]],
    povezave: [["#rb-W-1", "W-1 1v1 na krilu do zaključka"], ["#rb-W-7", "W-7 1v1 proti notranjosti"], ["#rb-W-2", "W-2 1v1 ali podaja"]],
    diagram: dg({
      n: "TE-4 – 4 koridorji 15 × 12 m z 2 malima vratoma (65 × 30 m)", s: 65, v: 30,
      c: [[5, 1, 15, 12, "A"], [30, 1, 15, 12, "B"], [5, 17, 15, 12, "C"], [30, 17, 15, 12, "D"]],
      go: [[20, 3.5, true, 2], [20, 10.5, true, 2], [45, 3.5, true, 2], [45, 10.5, true, 2], [20, 19.5, true, 2], [20, 26.5, true, 2], [45, 19.5, true, 2], [45, 26.5, true, 2]],
      A: [[4, 7], [2.6, 7], [1.2, 7], [2.6, 5.6], [29, 7], [27.6, 7], [26.2, 7], [27.6, 5.6], [4, 23], [2.6, 23], [1.2, 23], [2.6, 21.6], [29, 23], [27.6, 23], [26.2, 23]],
      B: [[21, 7], [22.4, 7], [23.8, 7], [22.4, 8.4], [46, 7], [47.4, 7], [48.8, 7], [47.4, 8.4], [21, 23], [22.4, 23], [23.8, 23], [22.4, 24.4], [46, 23], [47.4, 23], [48.8, 23], [47.4, 24.4]],
      z: [[21, 6.2]],
      p: [[21, 7, 6, 7, "p", "podaja"], [21, 7, 14, 7, "t", "pritisk"], [6, 7, 13, 9.5, "v", "finta"], [13, 9.5, 19.5, 10.5, "v", "zadetek"]],
      l: ["Rdeči = branilci (podajo in pritisnejo)", "Po akciji zamenjava vlog"],
    }),
  },
  {
    id: "TE-5", podrocje: "Zaključevanje", naslov: "Odkritje, sprejem proti vratom in zaključek",
    organizacija: "2 zaključni postaji pri obeh vratih (x 0–22 in 43–65), vsaka 7 igralcev v polju + vratar; v sredini (x 23–42) skupini C in D v 4 trikotnikih TE-2 s stranico 8 m (po 3–4 igralci); tretji vratar menja v golu vsakih 5 min. Po 10 min zamenjava (A + B ↔ C + D)",
    doza: "2 × 10 min (vsak igralec ≈ 6 zaključkov na blok) · 20 min",
    cilj: "Prvi dotik, ki pripravi strel, ravnotežje in izbira zaključka.",
    potek: [
      "Napadalec ob pasivnem označevalcu (stožec ali igralec) se odmakne – najprej korak proti vratom, nato ven.",
      "Podajalec z 20 m poda v noge ali v prostor.",
      "Napadalec sprejme s prvim dotikom v smer vrat in zaključi iz 14–16 m.",
      "Napadalec pobere žogo ob strani in gre v vrsto podajalcev, podajalec v vrsto napadalcev.",
    ],
    poudarki: ["Prvi dotik pripravi strel – žoga pred telo, v smer strela.", "Stabilno ravnotežje, podporna noga ob žogi.", "Pred strelom pogled na vratarja.", "Prava površina stopala: plasirano z notranjim, močno z nartom."],
    napake: [["Sprejem s hrbtom proti vratom.", "Odkritje pod kotom, telo odprto proti vratom."], ["Prvi dotik predaleč, vratar ga prestreže.", "Dotik 1 m pred podporno nogo."], ["Strel »na moč« v sredino.", "Izbira: nizko v daljši kot."]],
    progresija: "Branilec, ki ovira sprejem (od zadaj ali s strani, brez drsnega starta); zaključek v 2 dotikih; podaja z boka.",
    regresija: "Brez označevalca, sprejem iz mirovanja, krajša razdalja (12 m).",
    merilo: "Kakovost prvega dotika (pripravi strel ✓), strel v okvir in ravnotežje – trener vodi 3 ✓ za 2 igralca na blok.",
    principi: ["N7", "N8"],
    kdaj: "MD-2 (kratko, kakovostno) ali MD-3; po tehničnem in pred igro.",
    varnost: ["Streli samo proti golom na koncih; trikotniki v sredini so izven smeri strela.", "Pobiralci žog gredo ob robu, nikoli čez smer strela."],
    prenos: "Zaključek po kombinaciji ali podaji v kazenski prostor (napadalec, krila, vtek osmice).",
    vTreningih: [["2027-01-15", "Zaključek po zidu (T1)"]],
    povezave: [["#rb-ST-3", "ST-3 Zaključek iz 1–2 dotikov"], ["#rb-W-5", "W-5 Zaključek na drugi vratnici"], ["#rb-CM-13", "CM-13 Osmica: vtek v kazenski"]],
    diagram: dg({
      n: "TE-5 – 2 zaključni postaji pri golih + trikotniki v sredini (65 × 30 m)", s: 65, v: 30,
      go: [[0, 15, true, 6], [65, 15, true, 6]],
      G: [[1.2, 15], [63.8, 15], [32.5, 27]],
      c: [[0, 0, 22, 30, "postaja A"], [43, 0, 22, 30, "postaja B"], [23, 0, 19, 30, "C + D: trikotniki"]],
      st: [[16, 15], [49, 15], ...TRI.flatMap(([x, y, a]) => [[x, y], [x + 8, y], [x + 4, a]] as Pt[])],
      A: [[17, 13], [19, 13.5], [21, 14], [20, 24], [21.4, 25], [22, 26.4], [18.6, 25.4], [48, 17], [46, 16.5], [44, 16], [45, 6], [43.6, 5], [43, 3.6], [46.4, 4.6]],
      B: TRI.flatMap(([x, y, a], i) => [[x, y], [x + 8, y], [x + 4, a], ...(i < 2 ? [[x - 1.1, y + (y < 15 ? 0.8 : -0.8)]] : [])] as Pt[]),
      z: [[20, 24.6], [45, 5.4]],
      p: [[17, 13, 14, 10, "t", "odkritje"], [20, 24, 14, 10, "p", "podaja"], [14, 10, 12.5, 11.2, "v"], [12.5, 11.2, 0.5, 13.5, "p", "zaključek"]],
      l: ["Modri = postaji pred goloma (skupini A, B)", "Rdeči = skupini C in D v trikotnikih, zamenjava po 10 min"],
    }),
  },
];

/** Tehnična prioriteta po položajih v 1-4-3-3 in vaje, ki jo razvijajo. */
export const TE_POLOZAJI: [string, string, string[]][] = [
  ["Vratar", "Prvi dotik, podaja z nogo, odločanje pri gradnji napada", ["TE-1", "TE-2", "GK-1"]],
  ["Centralni branilci", "Sprejem pod pritiskom, podaja skozi linijo", ["TE-1", "TE-2", "CB-1", "CB-11"]],
  ["Bočni branilci", "Sprejem ob črti, podaja, predložek", ["TE-1", "TE-2", "FB-4", "FB-10"]],
  ["Centralni vezisti", "Pregled prostora, sprejem z odprtim telesom, podaja naprej", ["TE-1", "TE-2", "CM-2", "CM-7"]],
  ["Krila", "Vodenje, 1v1, sprememba ritma, zaključevanje", ["TE-3", "TE-4", "TE-5", "W-1", "W-8"]],
  ["Napadalec", "Sprejem pod pritiskom, kombinacija, zaključevanje", ["TE-4", "TE-5", "ST-3"]],
];

/** Spremljanje napredka: enaki pogoji na začetku (T1–T2) in koncu priprav (T8). */
export const TE_SPREMLJANJE: [string, string, string][] = [
  ["Prvi dotik", "TE-1, 10 sprejemov", "Število sprejemov z orientacijo pred sprejemom in dotikom v novo smer (0–10)"],
  ["Podaja", "TE-2, 1 min opazovanja", "Natančne podaje na pravo nogo in nova linija po podaji (0–10)"],
  ["Vodenje", "TE-3, 5 ponovitev", "Ponovitve brez izgube nadzora in s pospeškom takoj (0–5)"],
  ["1v1", "TE-4, 6 akcij", "Pravilne odločitve napadi / zaščiti (0–6) in uspešna preigravanja"],
  ["Zaključek", "TE-5, 6 zaključkov", "Prvi dotik pripravi strel (0–6), strel v okvir (0–6)"],
];
export const TE_SPREMLJANJE_OPOMBA = "Enaki pogoji opazovanja na začetku in koncu priprav; kratek zapis po številki igralca v razvojni karton. Igralcev ne razvrščamo javno na podlagi ene meritve.";

/** Vključitev v tedenske treninge. */
export const TE_TEDEN: [string, string][] = [
  ["MD-4", "TE-1 sprejem + TE-2 podaja (tehnični blok 15–20 min po ogrevanju)"],
  ["MD-3", "TE-4 1v1 ali TE-3 vodenje (visoka intenzivnost, polni odmori)"],
  ["MD-2", "TE-5 zaključevanje (kratko, kakovostno), TE-1 kot ogrevanje"],
  ["MD-1", "TE-1 v ogrevanju, 5–8 min, brez pritiska"],
];

/** Kontrola kakovosti pred treningom. */
export const TE_KONTROLA: string[] = [
  "Ali je 31 igralcev pravilno razporejenih (skupine, vratarji)?",
  "Ali so vse površine varno umeščene na 65 × 30 m (razmiki 4 m)?",
  "Ali so poti podaj, teka, strelov in pobiranja žog ločene?",
  "Ali ima vsak igralec veliko aktivnega časa in malo čakanja (vrsta ≤ 3)?",
  "Ali je stopnja (lažje / zahtevneje) primerna kakovosti skupine?",
  "Ali je merilo opazljivo in povezano z igro?",
];
