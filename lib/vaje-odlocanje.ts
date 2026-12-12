// Vaje za kognitivni in praktični razvoj racionalnega odločanja – po 5 stopnjah metode.
// Lastne vaje in diagrami; skladno z modelom igre (N3 scanning, N6 najdi prostega, PN1 prvi pogled naprej …).
import type { Diagram, Vaja } from "./treningi.ts";

// ---------- 1. Signal za hrbtom (stopnja 1) ----------
const dSignal: Diagram = {
  naslov: "Kvadrat 14 × 14 m · podajalec, sprejemnik v sredini, za njim signalist, 3 vratca izhoda",
  sirina: 18,
  visina: 18,
  cone: [{ x: 2, y: 2, s: 14, v: 14 }],
  goli: [
    { x: 9, y: 2, navpicen: false, velikost: 2 },
    { x: 2, y: 9, navpicen: true, velikost: 2 },
    { x: 16, y: 9, navpicen: true, velikost: 2 },
  ],
  zoge: [{ x: 9.6, y: 16.2 }],
  igralci: [
    { x: 9, y: 16.5, ekipa: "A", oznaka: "P" },
    { x: 9, y: 10, ekipa: "A", oznaka: "S" },
    { x: 9, y: 4.5, ekipa: "N", oznaka: "!" },
  ],
  puscice: [
    { od: { x: 9, y: 16 }, do: { x: 9, y: 10.8 }, vrsta: "podaja" },
    { od: { x: 9, y: 9.4 }, do: { x: 9, y: 2.6 }, vrsta: "vodenje", oznaka: "zelena" },
    { od: { x: 8.5, y: 9.6 }, do: { x: 2.6, y: 9 }, vrsta: "podaja", oznaka: "rumena" },
  ],
  legenda: [
    "P poda S; tik pred podajo signalist (!) za hrbtom S dvigne barvo ali pokaže smer",
    "Zelena = obrni se in vodi skozi sprednja vratca · rumena = v širino (vratca levo/desno) · rdeča = povratna k P",
    "S mora signal videti PRED sprejemom – po sprejemu je prepozno",
  ],
};

const VAJA_SIGNAL: Vaja = {
  st: 1,
  naslov: "Signal za hrbtom – pogled pred sprejemom",
  del: "uvodni",
  zacetek: "0′",
  konec: "12′",
  cilj: "Pogled čez ramo pred sprejemom, odprta orientacija in prvi dotik v smer rešitve.",
  kognitivniCilj: "Igralec zbere informacijo, preden pride žoga, in odločitev sprejme pred prvim dotikom (stopnja 1: zaznavanje).",
  zacetniPolozaji: "Trojke: podajalec na eni strani kvadrata, sprejemnik v sredini s hrbtom proti signalistu, signalist na nasprotni strani.",
  vloge: "P podaja in šteje pravilne izhode; S zazna, sprejme in izvede; signalist pokaže barvo 0,5–1 s pred sprejemom.",
  prostor: "14 × 14 m na trojko; 3 vratca (2 m) na treh straneh.",
  igralci: "Trojke; 24 igralcev = 8 postaj ali 4 postaje s po 6 (dve žogi izmenično).",
  oprema: ["Stožci", "Majice ali kartončki 3 barv za signaliste", "Žoge"],
  intervali: "3 × 3 min, 1 min odmor; menjava vlog po vsakih 6 sprejemih.",
  rotacije: "P → S → signalist → P.",
  potek: [
    "P poda S z nizko podajo.",
    "Tik pred podajo signalist za hrbtom S pokaže barvo (zelena/rumena/rdeča).",
    "S pogleda čez ramo, se odpre in s prvim dotikom izvede rešitev za to barvo.",
    "Napredno: signalist pokaže dve informaciji (barva + roka levo/desno) ali stoji kot pasiven branilec – njegova postavitev je signal.",
  ],
  pravila: [
    "Največ 2 dotika.",
    "Točka, če je prvi dotik že v smer rešitve.",
    "Signal po sprejemu ne velja – S mora pogledati prej.",
  ],
  poudarki: ["»Poglej!« pred podajo, ne med sprejemom.", "»Odpri!« – boki proti prostoru, kamor bo šla žoga.", "»Pripravi!« – prvi dotik stran od signalista."],
  principi: ["N3", "N6", "PN1"],
  progresija: [
    "Signal pozneje (tik pred sprejemom).",
    "Signalist postane polaktiven branilec: kje stoji = kje je pritisk.",
    "En dotik pri rdeči (povratna).",
  ],
  regresija: ["Signal prej in glasno poimenovanje barve.", "Prosti dotiki."],
  napake: [
    { napaka: "Pogleda šele ob sprejemu – prvi dotik pod noge.", popravek: "»Dvakrat poglej, preden P poda.« Signalist kaže samo, ko je S že pogledal." },
    { napaka: "Zaprta orientacija – sprejem s sprednjo stranjo telesa proti P.", popravek: "Sprejem z daljšo nogo, boki pod kotom 45°." },
  ],
  abc: {
    A: "Pozni signal, 2 informaciji, en dotik pri rdeči.",
    B: "Osnovna oblika, 2 dotika.",
    C: "Zgodnji signal, glasno poimenovanje barve, prosti dotiki.",
  },
  merila: ["Pravilen izhod pri 4 od 5 sprejemov (kriterij prehoda stopnje 1).", "Opazen pogled čez ramo pred vsako podajo."],
  povezavaSTekmo: "Centralni branilec ali 6, ki sprejema s pritiskom iz hrbta: kdor prej vidi, ima en dotik več časa (N3).",
  diagram: dSignal,
};

// ---------- 2. Trije izhodi – beri pritisk (stopnja 2) ----------
const dIzhodi: Diagram = {
  naslov: "Polje 20 × 16 m · A poda S, branilec pritisne z ene od 3 strani; 3 izhodi",
  sirina: 24,
  visina: 20,
  cone: [{ x: 2, y: 2, s: 20, v: 16 }],
  goli: [
    { x: 12, y: 2, navpicen: false, velikost: 3 },
    { x: 2, y: 8, navpicen: true, velikost: 3 },
    { x: 22, y: 8, navpicen: true, velikost: 3 },
  ],
  zoge: [{ x: 12.6, y: 17.6 }],
  igralci: [
    { x: 12, y: 18, ekipa: "A", oznaka: "A" },
    { x: 12, y: 11, ekipa: "A", oznaka: "S" },
    { x: 6, y: 13, ekipa: "N", oznaka: "D" },
    { x: 18, y: 13, ekipa: "N", oznaka: "D" },
    { x: 12, y: 3.5, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 12, y: 17.4 }, do: { x: 12, y: 11.8 }, vrsta: "podaja" },
    { od: { x: 12, y: 4.2 }, do: { x: 12, y: 9.6 }, vrsta: "tek", oznaka: "pritisk spredaj" },
    { od: { x: 11.4, y: 11.4 }, do: { x: 6.6, y: 12.6 }, vrsta: "podaja", oznaka: "ena-dve" },
  ],
  legenda: [
    "Branilec (rdeč) začne na eni od treh strani – trener pokaže, s katere; S mora prebrati, od kod pride pritisk",
    "Pritisk spredaj → povratna ali dvojna podaja z D · pritisk s strani → igraj na nasprotno stran · brez pritiska → obrni se naprej",
    "D = podporna igralca ob strani za dvojno podajo",
  ],
};

const VAJA_IZHODI: Vaja = {
  st: 2,
  naslov: "Trije izhodi – beri pritisk, izberi rešitev",
  del: "glavni",
  zacetek: "0′",
  konec: "14′",
  cilj: "Prepoznati smer pritiska in izbrati pravo rešitev: povratna, v širino, v globino ali dvojna podaja.",
  kognitivniCilj: "Odgovor na prvi dve vprašanji pred sprejemom: »Kje je pritisk?« in »Kje je prost soigralec?« (stopnja 2).",
  zacetniPolozaji: "A na spodnji črti, S v sredini, dva podporna D ob straneh, branilec za eno od treh vratc.",
  vloge: "S se odloča; branilec pritisne aktivno do odvzema; D ponudita dvojno podajo; A je povratna možnost.",
  prostor: "20 × 16 m; vratca 3 m spredaj in na obeh straneh.",
  igralci: "6 na postajo (A, S, 2 D, 2 branilca izmenično); 24 igralcev = 4 postaje.",
  oprema: ["Stožci za vratca", "Majice", "Žoge pri A"],
  intervali: "4 × 2:30 min, odmor 1 min; vsak S 4–5 ponovitev na serijo.",
  rotacije: "S → D → branilec → A → S.",
  potek: [
    "Trener pokaže branilcu stran (ali ne pokaže – takrat ni pritiska).",
    "A poda S; branilec hkrati steče v pritisk.",
    "S prebere pritisk in izvede rešitev; akcija se konča z vodenjem skozi vratca ali s podajo nazaj k A.",
    "Branilec po odvzemu poskuša voditi skozi vratca za A (prehod).",
  ],
  pravila: [
    "Vodenje skozi sprednja vratca = 3 točke, stranska vratca = 2, dvojna podaja in nato vratca = 3, povratna k A = 1 (varno, ni napaka).",
    "Izguba po driblingu pod pritiskom = −1.",
    "Pritisk iz hrbta se ne sme končati z obratom v pritisk.",
  ],
  poudarki: ["»Nazaj!« ni slaba odločitev, če je pritisk spredaj.", "»Skozi!« takoj, ko pritiska ni – grožnja ostane.", "Telo in prvi dotik povesta rešitev, preden branilec pride."],
  principi: ["N3", "N6", "PN3"],
  progresija: [
    "Dva branilca hkrati z različnih strani (eden pasiven).",
    "Branilec začne bliže (manj časa).",
    "S dobi žogo iz zraka ali s strani.",
  ],
  regresija: ["Branilec začne z 2 m dlje ali polaktivno.", "Trener poimenuje smer pritiska na glas."],
  napake: [
    { napaka: "Obrat v pritisk in izguba.", popravek: "Vprašanje: »Kje je bil pritisk? Kdo je bil prost?« – ponovi isto situacijo." },
    { napaka: "Vedno povratna, tudi brez pritiska.", popravek: "»Racionalno ni isto kot varno« – brez pritiska je povratna 1 točka, obrat 3." },
  ],
  abc: {
    A: "Branilec bliže, 2 dotika, dvojna podaja v 1 dotiku.",
    B: "Osnovna oblika.",
    C: "Branilec polaktiven, 3 dotiki, trener pove smer pritiska.",
  },
  merila: ["Izgube po driblingu največ 1 na serijo (kriterij prehoda stopnje 2).", "Pravilna rešitev glede na smer pritiska pri ≥ 4 od 5 ponovitev."],
  povezavaSTekmo: "Sprejem 6 ali napadalca s pritiskom: prava izbira med povratno, stranjo in globino odloči, ali izgubimo žogo na sredini (PN3, N6).",
  diagram: dIzhodi,
};

// ---------- 3. Rondo z vrati odločitve (stopnja 2) ----------
const dRondo: Diagram = {
  naslov: "Rondo 4 + 1 proti 2 · kvadrat 12 × 12 m · podaja skozi = med branilcema",
  sirina: 16,
  visina: 16,
  cone: [{ x: 2, y: 2, s: 12, v: 12 }],
  zoge: [{ x: 2.6, y: 8.6 }],
  igralci: [
    { x: 2, y: 8, ekipa: "A" },
    { x: 14, y: 8, ekipa: "A" },
    { x: 8, y: 2, ekipa: "A" },
    { x: 8, y: 14, ekipa: "A" },
    { x: 10.6, y: 11.2, ekipa: "A", oznaka: "6" },
    { x: 7, y: 5.8, ekipa: "B" },
    { x: 8.5, y: 10.4, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 2.6, y: 8 }, do: { x: 13.4, y: 8 }, vrsta: "podaja", oznaka: "skozi = 2" },
    { od: { x: 8.4, y: 13.5 }, do: { x: 10.2, y: 11.7 }, vrsta: "podaja", oznaka: "na 6" },
  ],
  legenda: [
    "4 zunanji + 1 v sredini (6) proti 2 branilcema",
    "Podaja med branilcema (skozi) = 2 točki · podaja preko 6 in nazaj ven (tretji igralec) = 1 točka",
    "Branilca po odvzemu vodita čez stranico = 1 točka zanju",
  ],
};

const VAJA_RONDO: Vaja = {
  st: 3,
  naslov: "Rondo 4 + 1 proti 2 – točke za rešitev, ne za varnost",
  del: "glavni",
  zacetek: "0′",
  konec: "12′",
  cilj: "Pod pritiskom izbrati najboljšo podajo: skozi, preko srednjega igralca ali stran – in se po podaji takoj ponuditi.",
  kognitivniCilj: "Igralec bere položaj obeh branilcev in pred sprejemom ve, ali je linija skozi odprta (vprašanje 3).",
  zacetniPolozaji: "4 zunanji na sredinah stranic, 1 srednji, 2 branilca v sredini.",
  vloge: "Zunanji in srednji v posesti; branilca zapirata linijo skozi in pritiskata žogo.",
  prostor: "12 × 12 m (A: 10 × 10, C: 14 × 14).",
  igralci: "7 na rondo; 21 igralcev = 3 rondoji, ostali menjava branilcev.",
  oprema: ["Stožci", "Majice za branilce", "Rezervne žoge ob kvadratu"],
  intervali: "4 × 90 s, menjava branilcev po vsaki seriji.",
  rotacije: "Branilca zamenjata igralca, ki sta izgubila žogo, ali po 90 s.",
  potek: [
    "Posest v kvadratu, 2 dotika.",
    "Ekipa šteje točke za podaje skozi in preko srednjega igralca.",
    "Po 90 s menjava branilcev; zmaga trojka z največ točkami.",
  ],
  pravila: [
    "Podaja skozi (med branilcema) = 2 točki.",
    "Podaja na srednjega igralca, ki jo obrnjen preda naprej = 1 točka.",
    "Izguba po driblingu = −1; izguba po podaji = 0 (poskus je dovoljen).",
  ],
  poudarki: ["Skeniraj, kje sta branilca, preden žoga pride.", "Zunanji: kot podaje – ne stoj v senci branilca.", "Srednji: pogled čez ramo, sprejem z odprtim telesom."],
  principi: ["N3", "N6", "N2"],
  progresija: ["1 dotik za zunanje.", "Tretji branilec za 10 s po vsaki izgubi.", "Manjši kvadrat."],
  regresija: ["Večji kvadrat.", "Srednji igralec ima 3 dotike."],
  napake: [
    { napaka: "Igra samo okoli, nikoli skozi.", popravek: "Odpri vprašanje: »Je bila linija skozi odprta?« Točke za skozi podvoji 1 serijo." },
    { napaka: "Srednji se skriva za branilcem.", popravek: "»Pokaži se v liniji« – premik 1–2 m iz sence." },
  ],
  abc: {
    A: "10 × 10 m, 1 dotik zunaj.",
    B: "12 × 12 m, 2 dotika.",
    C: "14 × 14 m, prosti dotiki za srednjega.",
  },
  merila: ["Vsaj 3 podaje skozi na serijo.", "Izgube po driblingu največ 1 na serijo."],
  povezavaSTekmo: "Gradnja čez prvo linijo pritiska: podaja skozi ali preko 6 je hitrejša pot do prostega igralca kot igra okoli (N2, N6).",
  diagram: dRondo,
};

// ---------- 4. Smerna posest z 3 odločitvami (stopnja 3) ----------
const dSmerna: Diagram = {
  naslov: "Smerna posest 5 proti 5 + 4 · 34 × 26 m · 2 ciljna (konci) + 2 bočna",
  sirina: 38,
  visina: 30,
  cone: [{ x: 2, y: 2, s: 34, v: 26 }],
  zoge: [{ x: 12.6, y: 17.6 }],
  igralci: [
    { x: 2, y: 15, ekipa: "N", oznaka: "C" },
    { x: 36, y: 15, ekipa: "N", oznaka: "C" },
    { x: 19, y: 2, ekipa: "N", oznaka: "B" },
    { x: 19, y: 28, ekipa: "N", oznaka: "B" },
    { x: 12, y: 18, ekipa: "A" },
    { x: 9, y: 9, ekipa: "A" },
    { x: 18, y: 12, ekipa: "A" },
    { x: 24, y: 20, ekipa: "A" },
    { x: 28, y: 10, ekipa: "A" },
    { x: 15, y: 15, ekipa: "B" },
    { x: 20, y: 17, ekipa: "B" },
    { x: 22, y: 9, ekipa: "B" },
    { x: 11, y: 22, ekipa: "B" },
    { x: 27, y: 15, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 12.6, y: 17.4 }, do: { x: 18.6, y: 27.4 }, vrsta: "podaja", oznaka: "čez" },
    { od: { x: 19.4, y: 27.4 }, do: { x: 28, y: 10.8 }, vrsta: "podaja" },
    { od: { x: 28.6, y: 10.4 }, do: { x: 35.4, y: 14.6 }, vrsta: "podaja", oznaka: "skozi" },
  ],
  legenda: [
    "Ekipa v posesti igra od enega ciljnega (C) do drugega; bočna (B) igrata z ekipo v posesti",
    "Naprej: podaja do ciljnega = 1, ciljni obrnjen preda tretjemu = 2 · Spremeni smer: preko obeh B in nato C = 2 · Zadrži: 8 podaj pod pritiskom = 1",
    "Rdeči po osvojitvi takoj napadajo v isto smer (prehod)",
  ],
};

const VAJA_SMERNA: Vaja = {
  st: 4,
  naslov: "Smerna posest 5 proti 5 + 4 – naprej, zadrži ali spremeni smer",
  del: "glavni",
  zacetek: "0′",
  konec: "20′",
  cilj: "Izbrati pravo smer igre: napad naprej, ko je linija odprta; zadržati, ko ni; spremeniti stran, ko je nasprotnik zgoščen.",
  kognitivniCilj: "Igralec poveže informacijo o pritisku, prostem soigralcu in odprti liniji v odločitev za smer (stopnja 3).",
  zacetniPolozaji: "Dve ekipi po 5 v polju, ciljna na koncih, bočna na dolgih stranicah.",
  vloge: "Ekipa v posesti išče najboljšo smer; ekipa brez žoge zapira sredino in sili v eno stran; nevtralci igrajo z ekipo v posesti (2 dotika).",
  prostor: "34 × 26 m (A: 30 × 24, C: 38 × 30).",
  igralci: "14 (5 proti 5 + 4); 28 igralcev = 2 polji.",
  oprema: ["Stožci", "Majice v 3 barvah", "Žoge pri trenerju"],
  intervali: "4 × 4 min, odmor 90 s.",
  rotacije: "Nevtralci zamenjajo po vsaki seriji.",
  potek: [
    "Trener vrže žogo; ekipa v posesti išče eno od treh točkovanih odločitev.",
    "Po točki ostane posest in ekipa igra v nasprotno smer.",
    "Po osvojitvi nasprotnik takoj igra v svojo smer.",
  ],
  pravila: [
    "Naprej: podaja ciljnemu = 1; ciljni obrnjen preda tretjemu, ki vodi čez črto = 2.",
    "Spremeni smer: preko obeh bočnih in nato ciljni = 2.",
    "Zadrži: 8 zaporednih podaj pod pritiskom = 1.",
    "Polje 3 dotiki, nevtralci 2.",
  ],
  poudarki: ["Prvo vprašanje vedno: »Lahko naprej?«", "Zgoščen nasprotnik = »Čez!«", "Zadrži ni čakanje: gibanje in koti, dokler se linija ne odpre."],
  principi: ["N5", "N6", "PN1", "PN2"],
  progresija: ["2 dotika v polju.", "Ciljni igralec z branilcem za hrbtom.", "Točka za vse tri odločitve v seriji = bonus 3."],
  regresija: ["Nevtralci prosti dotiki.", "Večje polje.", "Samo dve odločitvi (naprej, zadrži)."],
  napake: [
    { napaka: "Silimo naprej v zaprto linijo.", popravek: "Zamrzni: »Je bila linija odprta? Kje je prost soigralec?«" },
    { napaka: "Zadrževanje brez namena, stojijo.", popravek: "»Gibaj se, dokler se linija ne odpre« – 3 s brez gibanja = žoga nasprotniku." },
  ],
  abc: {
    A: "Polje 2 dotika, ciljni pod pritiskom.",
    B: "Osnovna oblika.",
    C: "Polje 4 dotiki, večje polje.",
  },
  merila: ["Točka za vse 3 odločitve v seriji (kriterij prehoda stopnje 3).", "Spremembe strani vsaj 2 na serijo."],
  povezavaSTekmo: "Igra proti nasprotniku, ki zgosti sredino: naprej, ko se odpre, sicer zadrži ali zamenjaj stran (N5, PN2).",
  diagram: dSmerna,
};

// ---------- 5. Igra v 3 conah s scenariji (stopnja 4) ----------
const dScenarij: Diagram = {
  naslov: "Igra 7 proti 7 + 2 vratarja · 55 × 42 m · 3 cone (obrambna, srednja, napadalna)",
  sirina: 59,
  visina: 46,
  cone: [
    { x: 2, y: 2, s: 18, v: 42, oznaka: "obrambna" },
    { x: 20, y: 2, s: 19, v: 42, oznaka: "srednja" },
    { x: 39, y: 2, s: 18, v: 42, oznaka: "napadalna", poudarjena: true },
  ],
  goli: [
    { x: 2, y: 23, navpicen: true, velikost: 5 },
    { x: 57, y: 23, navpicen: true, velikost: 5 },
  ],
  zoge: [{ x: 12.6, y: 23.6 }],
  igralci: [
    { x: 3.5, y: 23, ekipa: "GK" },
    { x: 55.5, y: 23, ekipa: "GK" },
    { x: 12, y: 23, ekipa: "A" },
    { x: 10, y: 12, ekipa: "A" },
    { x: 10, y: 34, ekipa: "A" },
    { x: 26, y: 18, ekipa: "A" },
    { x: 30, y: 30, ekipa: "A" },
    { x: 34, y: 8, ekipa: "A" },
    { x: 44, y: 24, ekipa: "A" },
    { x: 19, y: 14, ekipa: "B" },
    { x: 17, y: 30, ekipa: "B" },
    { x: 24, y: 11, ekipa: "B" },
    { x: 28, y: 24, ekipa: "B" },
    { x: 36, y: 34, ekipa: "B" },
    { x: 46, y: 14, ekipa: "B" },
    { x: 48, y: 30, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 12.6, y: 23 }, do: { x: 25.6, y: 18.4 }, vrsta: "podaja" },
    { od: { x: 26.4, y: 18 }, do: { x: 33.6, y: 8.6 }, vrsta: "podaja", oznaka: "sprememba" },
  ],
  legenda: [
    "Pred vsako serijo trener da kartico s scenarijem (rezultat in čas)",
    "Obrambna cona: izguba žoge = gol za nasprotnika · napadalna cona: poskus podaje v globino je vedno dovoljen",
    "»Stop!« največ 3× na serijo: igralec z žogo pove, kaj je videl in zakaj je izbral",
  ],
};

const VAJA_SCENARIJ: Vaja = {
  st: 5,
  naslov: "Igra v 3 conah s scenariji rezultata – odločitev v kontekstu",
  del: "glavni",
  zacetek: "0′",
  konec: "24′",
  cilj: "Prilagoditi tveganje coni igrišča, rezultatu in času: varno v obrambni coni, pogumno v napadalni.",
  kognitivniCilj: "Igralec upošteva četrto vprašanje (kontekst) in zna ubesediti razlog za izbiro (stopnja 4).",
  zacetniPolozaji: "7 proti 7 z vratarjema v formaciji, ki ustreza 1-4-3-3 (skrajšano).",
  vloge: "Obe ekipi igrata po scenariju s kartice; vsaka ekipa ima svoj scenarij, ki ga nasprotnik ne pozna.",
  prostor: "55 × 42 m, tri cone po približno 18 m.",
  igralci: "16 (7 proti 7 + 2 vratarja); 28 igralcev = 2 igrišči ali menjave po serijah.",
  oprema: ["2 gola", "Stožci za cone", "Kartice s scenariji", "Majice"],
  intervali: "4 × 5 min, odmor 2 min (pogovor o scenariju).",
  rotacije: "Nov scenarij vsako serijo; ekipi zamenjata vlogi (vodi/zaostaja).",
  potek: [
    "Trener da vsaki ekipi tajno kartico, npr. »vodite 1:0, še 5 min«, »zaostajate 0:1, še 4 min«, »izenačeno, zadnja minuta«.",
    "Igra po pravilih; ekipa mora igrati skladno s scenarijem.",
    "Trener 3× na serijo zamrzne igro (»Stop!«) in vpraša igralca z žogo: »Kaj si videl? Zakaj ta rešitev?«",
    "Po seriji ekipa ugiba scenarij nasprotnika – kako so igrali?",
  ],
  pravila: [
    "Izguba v obrambni coni po driblingu = gol za nasprotnika.",
    "Gol po podaji v globino iz srednje cone = 2.",
    "Vodilna ekipa: 10 podaj zapored = 1 (zadrži).",
    "Največ 3 pravila naenkrat – ostala pravila tekme normalna.",
  ],
  poudarki: ["Cona določa tveganje: obrambna varno, napadalna pogumno.", "»Ekipa!« – rezultat ni izgovor za strah.", "Razlog izbire je pomembnejši od izida akcije."],
  principi: ["N1", "N5", "PN2", "PO3"],
  progresija: ["Scenarij se zamenja med serijo (trener zakliče »gol!«).", "Igralec z žogo odgovarja v 3 s.", "Brez »Stop!« – razlog po seriji."],
  regresija: ["Isti scenarij za obe ekipi.", "Samo cone brez rezultata."],
  napake: [
    { napaka: "Vodilna ekipa se umakne in igra samo nazaj.", popravek: "»Racionalno ni isto kot varno« – podaja v globino ob odprti liniji šteje 2." },
    { napaka: "Zaostajajoča ekipa sili naprej v obrambni coni in izgubi.", popravek: "Zamrzni: »Kje si izgubil? Kaj stane izguba v tej coni?«" },
  ],
  abc: {
    A: "Scenarij se menja med serijo, odgovor v 3 s.",
    B: "Osnovna oblika.",
    C: "Isti scenarij za obe ekipi, več časa za odgovor.",
  },
  merila: ["Igralec ubesedi razlog izbire (kriterij prehoda stopnje 4).", "Nobena izguba po driblingu v obrambni coni.", "Vsaj 2 poskusa v globino na serijo tudi pri vodstvu."],
  povezavaSTekmo: "Zadnjih 10 minut tekme pri vodstvu ali zaostanku: ekipa zna prilagoditi tveganje, ne da bi izgubila grožnjo (PN2, PO3).",
  diagram: dScenarij,
};

// ---------- 6. Tekma z opazovalci in samooceno (stopnja 5) ----------
const dTekma: Diagram = {
  naslov: "Igra 8 proti 8 + 2 vratarja · 64 × 46 m · 2 mala vrata ob straneh za spremembo strani",
  sirina: 68,
  visina: 50,
  cone: [{ x: 2, y: 2, s: 64, v: 46 }],
  goli: [
    { x: 2, y: 25, navpicen: true, velikost: 5 },
    { x: 66, y: 25, navpicen: true, velikost: 5 },
    { x: 46, y: 2, navpicen: false, velikost: 2 },
    { x: 46, y: 48, navpicen: false, velikost: 2 },
    { x: 22, y: 2, navpicen: false, velikost: 2 },
    { x: 22, y: 48, navpicen: false, velikost: 2 },
  ],
  zoge: [{ x: 30.6, y: 25.6 }],
  igralci: [
    { x: 3.5, y: 25, ekipa: "GK" },
    { x: 64.5, y: 25, ekipa: "GK" },
    { x: 30, y: 25, ekipa: "A", oznaka: "6" },
    { x: 14, y: 16, ekipa: "A" },
    { x: 14, y: 34, ekipa: "A" },
    { x: 38, y: 12, ekipa: "A" },
    { x: 40, y: 42, ekipa: "A" },
    { x: 50, y: 25, ekipa: "A" },
    { x: 24, y: 8, ekipa: "A" },
    { x: 24, y: 42, ekipa: "A" },
    { x: 34, y: 22, ekipa: "B" },
    { x: 30, y: 36, ekipa: "B" },
    { x: 44, y: 18, ekipa: "B" },
    { x: 44, y: 32, ekipa: "B" },
    { x: 54, y: 16, ekipa: "B" },
    { x: 54, y: 34, ekipa: "B" },
    { x: 28, y: 14, ekipa: "B" },
    { x: 58, y: 25, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 30.6, y: 25.4 }, do: { x: 39.6, y: 41.4 }, vrsta: "podaja", oznaka: "čez" },
    { od: { x: 40.6, y: 42 }, do: { x: 45.6, y: 47.4 }, vrsta: "vodenje" },
  ],
  legenda: [
    "Normalna igra na 2 velika gola; vodenje skozi stranska mala vrata na nasprotnikovi polovici = 1 točka (sprememba strani)",
    "Ob igrišču 2–4 igralci v menjavi kot opazovalci: vsak šteje en kazalnik (a–d) za eno ekipo",
    "Brez trenerjevih navodil med igro – samo kratki klici",
  ],
};

const VAJA_TEKMA: Vaja = {
  st: 6,
  naslov: "Tekma z opazovalci – samostojna odločitev in samoocena",
  del: "glavni",
  zacetek: "0′",
  konec: "24′",
  cilj: "Samostojne odločitve v igri, podobni tekmi, brez vodenja trenerja; prenos vseh stopenj v igro.",
  kognitivniCilj: "Igralec sam oceni svoje odločitve (metakognicija) in kot opazovalec prepozna dobre odločitve drugih (stopnja 5).",
  zacetniPolozaji: "8 proti 8 z vratarjema v 1-4-3-3 (skrajšano); menjave ob igrišču so opazovalci.",
  vloge: "Igralci odločajo sami; opazovalci štejejo kazalnike; trener samo kratki klici.",
  prostor: "64 × 46 m; 4 mala vrata ob dolgih stranicah na nasprotnikovi polovici.",
  igralci: "18 + 2–4 opazovalci v menjavi; 28 igralcev = rotacija po serijah.",
  oprema: ["2 gola", "4 mala vrata", "Majice", "Listi za štetje in svinčniki"],
  intervali: "3 × 7 min, odmor 2 min.",
  rotacije: "Opazovalci zamenjajo igralce po vsaki seriji.",
  potek: [
    "Normalna igra; stranska mala vrata nagradijo spremembo strani.",
    "Opazovalci štejejo dogovorjene kazalnike (a–d iz analize tekme).",
    "Po seriji igralec v 20 s oceni sebe 1–5: »Kolikokrat sem pogledal pred sprejemom? Sem izbral najboljše za ekipo?«",
    "Opazovalci povedo eno dobro odločitev, ki so jo videli.",
  ],
  pravila: [
    "Gol = 3, vodenje skozi stranska mala vrata = 1.",
    "Trener med igro ne daje navodil, samo klice (»Poglej!«, »Ekipa!«).",
    "Ni omejitve dotikov – igralec sam izbere 1, 2 ali 3.",
  ],
  poudarki: ["Ista definicija kazalnikov kot na tekmi.", "Samoocena mora biti iskrena – ni kazni za nizko oceno.", "Pohvala za dobro odločitev, tudi če akcija ni uspela."],
  principi: ["N3", "N5", "N6", "PN1", "PO2"],
  progresija: ["Številčna razlika (8 proti 7) za 2 min.", "Scenarij rezultata tajno za eno ekipo."],
  regresija: ["Manjše igrišče in 7 proti 7.", "Trener sme 1× zamrzniti igro na serijo."],
  napake: [
    { napaka: "Opazovalci ne štejejo, gledajo žogo.", popravek: "Vsak opazovalec šteje samo en kazalnik pri eni ekipi." },
    { napaka: "Samoocena vedno 5 ali vedno 1.", popravek: "Primerjaj z opazovalčevim štetjem – pogovor, ne kazen." },
  ],
  abc: {
    A: "Brez kakršnih koli klicev trenerja.",
    B: "Osnovna oblika.",
    C: "Trener sme 1× zamrzniti igro in vprašati.",
  },
  merila: ["Trend kazalnikov a–d skozi blok (kriterij stopnje 5).", "Samoocena in opazovalčevo štetje se približata."],
  povezavaSTekmo: "Na tekmi trener ne more odločati namesto igralca – igralec mora videti, izbrati in sam oceniti (N3, N6).",
  diagram: dTekma,
};

export const VAJE_ODLOCANJE: { stopnja: string; vaja: Vaja }[] = [
  { stopnja: "Stopnja 1 · Zaznavanje", vaja: VAJA_SIGNAL },
  { stopnja: "Stopnja 2 · Rešitev pod pritiskom", vaja: VAJA_IZHODI },
  { stopnja: "Stopnja 2 · Rešitev pod pritiskom", vaja: VAJA_RONDO },
  { stopnja: "Stopnja 3 · Smer igre", vaja: VAJA_SMERNA },
  { stopnja: "Stopnja 4 · Kontekst", vaja: VAJA_SCENARIJ },
  { stopnja: "Stopnja 5 · Tekma", vaja: VAJA_TEKMA },
];

/** Kognitivni del brez žoge – 5–10 min pred treningom ali na video sestanku. */
export const KOGNITIVNO_ODLOCANJE: [string, string][] = [
  ["Zamrznjena slika (5 min)", "Posnetek naše tekme ustavi tik pred sprejemom. Igralec v 3 s pove: kje je pritisk, kdo je prost, je linija odprta – in rešitev. Nato predvajaj naprej."],
  ["Dve rešitvi (5 min)", "Ista situacija, dve možnosti (npr. povratna ali globina). Skupina glasuje z dvigom roke in en igralec pojasni zakaj. Pravilnih je lahko več."],
  ["Moj najboljši trenutek (MD+1)", "Vsak igralec izbere eno svojo odločitev s tekme, ki je bila dobra za ekipo, in eno, ki bi jo spremenil."],
  ["Spomin položajev (3 min)", "Na magnetni tabli za 3 s pokaži razpored 6–8 igralcev, nato ga skrij. Igralec ga postavi nazaj – trenira hitro branje razporeda."],
  ["Vprašanje dneva", "Pred treningom eno vprašanje (»Kaj narediš, ko je pritisk od zadaj in je 6 prost za tabo?«). Odgovor pokaže v prvi vaji."],
];

export const DOZA_ODLOCANJE =
  "Kognitivno zahtevne vaje so na začetku glavnega dela, ko so igralci še spočiti. Ena vaja na stopnjo, ki je poudarek tedna, + ena igra (stopnja 4 ali 5). Med serijami največ 30 s pogovora – vprašanje, ne predavanje.";
