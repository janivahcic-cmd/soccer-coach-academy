// Dodatne vaje po periodizaciji (lastna zasnova po naslovih tem):
// osnovna priprava – dinamična tehnika po linijah, dvojna povratna v kvadratu;
// situacijska priprava – odvzem po zraku; pomlad – podajalni vzorec v dveh skupinah,
// situacijska tehnika in taktika po pozicijah, sprejem-obrat skozi ovire, igra v 1. coni (vezni + napadalci).
// Prilagojeno na 28 + 3 in igrišče 65 × 30 m. Minute in del treninga ostanejo.
import type { Trening, Vaja } from "./treningi.ts";

type Nova = Omit<Vaja, "st" | "zacetek" | "konec">;
const ig = (x: number, y: number, ekipa: "A" | "B" | "N" | "GK", oznaka?: string) => ({ x, y, ekipa, ...(oznaka ? { oznaka } : {}) });

// ── 1. Dinamična tehnika po linijah (ogrevanje, osnovna priprava) ──
const DINAMICNA_TE: Nova = {
  del: "uvodni",
  naslov: "Dinamična tehnika po linijah – branilci ter vezni in napadalci (ogrevanje z žogo)",
  cilj: "Ogrevanje s tehniko, ki jo vloga rabi na tekmi: branilci podaja po tleh na dolgo in sprejem z odprtim telesom, vezni in napadalci kratka podaja, obrat in odložitev – v gibanju, z rastočim tempom.",
  kognitivniCilj: "Igralec pred sprejemom pogleda, kam bo igral naprej, in sprejme z nogo, ki je dlje od namišljenega nasprotnika.",
  prostor: "2 polji 30 × 28 m na polovici igrišča 65 × 30 m: levo branilci, desno vezni in napadalci.",
  igralci: "Branilci (10) v 2 skupinah po 5, vezni in napadalci (18) v 3 skupinah po 6; vratarji ogrevanje s trenerjem vratarjev.",
  zacetniPolozaji: "Branilci v 2 parih vrst na razdalji 20–25 m; vezni in napadalci v treh trikotnikih s stranico 12 m.",
  oprema: ["16 stožcev", "20 žog"],
  intervali: "12 min: 3 min tek z žogo in mobilnost, 3 × 3 min tehnike z rastočim tempom",
  rotacije: "Po vsaki 3-minutni seriji menjava mesta v trikotniku ali vrsti.",
  potek: [
    "Branilci: podaja po tleh na 20–25 m, sprejem z odprtim telesom v smer, vodenje 5 m, podaja nazaj.",
    "Vezni in napadalci: podaja v trikotniku, sprejem z obratom, odložitev tretjemu, tek na novo mesto.",
    "Vsaka 3-minutna serija hitrejša: 50 %, 70 %, 85 % hitrosti.",
    "Zadnja serija z dodatkom: 2 pospeška po 10 m po vsaki tretji podaji.",
  ],
  izvedba: [
    "Trener razdeli igralce po linijah in pokaže obe nalogi (1 min).",
    "3 min lahkega teka z žogo in dinamične mobilnosti (kolki, gležnji).",
    "3 serije po 3 min, med serijami 20 s za menjavo mest.",
    "Trener popravlja le eno stvar: odprto telo pri sprejemu.",
  ],
  pravila: ["Podaje po tleh.", "Največ 2 dotika.", "Brez postanka – po podaji tek na novo mesto."],
  poudarki: ["Pogled pred sprejemom.", "Sprejem z nogo, ki je dlje od nasprotnika.", "Podaja v sprednjo nogo soigralca."],
  napake: [
    { napaka: "Sprejem z zaprtim telesom, igralec se mora obrniti z dodatnim dotikom.", popravek: "Pol obrata pred sprejemom, sprejem v smer naslednje podaje." },
    { napaka: "Tempo prehitro takoj na začetku.", popravek: "Prva serija 50 % – ogrevanje, ne tekma." },
  ],
  merila: ["≥ 80 % sprejemov v smer brez dodatnega dotika v zadnji seriji"],
  principi: ["N3", "N1"],
  progresija: ["1 dotik v trikotniku za vezne in napadalce."],
  regresija: ["Krajša razdalja pri branilcih (15 m)."],
  abc: { A: "3 dotiki.", B: "Kot zapisano.", C: "1 dotik pri veznih in napadalcih." },
  povezavaSTekmo: "Tehnika po vlogah v 1-4-3-3 že v ogrevanju: branilci dolga podaja po tleh, vezni in napadalci obrat in odložitev.",
  diagram: {
    naslov: "Dinamična tehnika po linijah – branilci levo, vezni in napadalci desno",
    sirina: 65, visina: 30,
    cone: [{ x: 1, y: 1, s: 30, v: 28, oznaka: "Branilci" }, { x: 34, y: 1, s: 30, v: 28, oznaka: "Vezni in napadalci" }],
    goli: [],
    stozci: [{ x: 5, y: 8 }, { x: 27, y: 8 }, { x: 5, y: 22 }, { x: 27, y: 22 }, { x: 40, y: 8 }, { x: 52, y: 8 }, { x: 46, y: 18 }],
    igralci: [ig(5, 8, "A"), ig(27, 8, "A"), ig(5, 22, "A"), ig(27, 22, "A"), ig(40, 8, "B"), ig(52, 8, "B"), ig(46, 18, "B"), ig(56, 22, "B"), ig(60, 14, "B")],
    zoge: [{ x: 5.6, y: 8.6 }, { x: 40.6, y: 8.6 }],
    puscice: [
      { od: { x: 5, y: 8 }, do: { x: 27, y: 8 }, vrsta: "podaja", oznaka: "20–25 m" },
      { od: { x: 27, y: 8 }, do: { x: 27, y: 13 }, vrsta: "vodenje" },
      { od: { x: 40, y: 8 }, do: { x: 52, y: 8 }, vrsta: "podaja", oznaka: "1" },
      { od: { x: 52, y: 8 }, do: { x: 46, y: 18 }, vrsta: "podaja", oznaka: "2 po obratu" },
      { od: { x: 40, y: 8 }, do: { x: 46, y: 4 }, vrsta: "tek" },
    ],
    legenda: ["A = branilci (dolga podaja po tleh, sprejem v smer)", "B = vezni in napadalci (trikotnik, obrat, odložitev)", "3 × 3 min z rastočim tempom"],
  },
};

// ── 2. Dvojna povratna v kvadratu ──
const KVADRAT_DVOJNA: Nova = {
  del: "uvodni",
  naslov: "Vaja v kvadratu: dvojna povratna – oba notranja v verigi in podaja ven",
  cilj: "Hitra veriga podaj: zunanji poda prvemu notranjemu, ta odloži, zunanji poda drugemu notranjemu, ki se obrne in poda ven na drugo stran – pogled pred vsakim sprejemom.",
  kognitivniCilj: "Notranji igralec ve, ali je prvi (odloži) ali drugi (obrat), in to pokaže s položajem telesa.",
  prostor: "4 kvadrati 12 × 12 m na polovici igrišča 65 × 30 m.",
  igralci: "28 v 4 kvadratih po 7: 4 zunanji na vogalih, 2 notranja, 1 menja po minuti; vratarji s trenerjem vratarjev.",
  zacetniPolozaji: "Zunanji na vogalih z žogo pri dveh, notranja v sredini v vzdolžni liniji.",
  oprema: ["16 stožcev", "12 žog"],
  intervali: "10 min: 4 × 2 min, 30 s odmora",
  rotacije: "Vsako minuto en notranji zamenja z zunanjim ali s čakajočim.",
  potek: [
    "Zunanji 1 poda prvemu notranjemu, ki odloži nazaj z 1 dotikom.",
    "Zunanji 1 poda drugemu notranjemu, ki sprejme z obratom.",
    "Drugi notranji poda zunanjemu na nasprotnem vogalu; ta začne znova.",
    "Notranja zamenjata vlogi po vsaki verigi.",
  ],
  izvedba: [
    "Trener pokaže verigo v hoji z enim kvadratom.",
    "1. serija: počasno, poudarek na pogledu čez ramo.",
    "2. in 3. serija: polna hitrost podaj.",
    "4. serija: obe žogi hkrati v obeh smereh.",
  ],
  pravila: ["Prvi notranji 1 dotik, drugi največ 2.", "Podaje po tleh.", "Pogled pred vsakim sprejemom."],
  poudarki: ["Odprt položaj drugega notranjega.", "Odložitev v nogo, ki je bližje naslednji podaji.", "Teki kratki in eksplozivni."],
  napake: [
    { napaka: "Drugi notranji stoji v isti liniji kot prvi in ga ne vidi.", popravek: "Premik pol koraka vstran – diagonala do zunanjega." },
    { napaka: "Obrat proti stožcu oziroma navideznemu branilcu.", popravek: "Pred sprejemom pogled čez ramo, obrat na prosto stran." },
  ],
  merila: ["≥ 10 verig v 2 min na kvadrat brez izgubljene žoge"],
  principi: ["N3", "N4"],
  progresija: ["Pasiven branilec v kvadratu."],
  regresija: ["Drugi notranji 3 dotiki."],
  abc: { A: "Brez obrata – odložitev in podaja.", B: "Kot zapisano.", C: "Pasiven branilec." },
  povezavaSTekmo: "Igra skozi sredino v 1-4-3-3: odložitev šestice in obrat osmice v hitri verigi.",
  diagram: {
    naslov: "Kvadrat 12 × 12 m – dvojna povratna (prikaz enega od 4 kvadratov)",
    sirina: 30, visina: 20,
    cone: [{ x: 9, y: 4, s: 12, v: 12, oznaka: "12 × 12 m" }],
    goli: [],
    igralci: [ig(9, 4, "N", "1"), ig(21, 4, "N"), ig(9, 16, "N"), ig(21, 16, "N", "4"), ig(13, 10, "A", "N1"), ig(17, 10, "A", "N2")],
    zoge: [{ x: 9.6, y: 4.6 }],
    puscice: [
      { od: { x: 9, y: 4 }, do: { x: 13, y: 10 }, vrsta: "podaja", oznaka: "1" },
      { od: { x: 13, y: 10 }, do: { x: 10, y: 5 }, vrsta: "podaja", oznaka: "2" },
      { od: { x: 9, y: 4 }, do: { x: 17, y: 10 }, vrsta: "podaja", oznaka: "3" },
      { od: { x: 17, y: 10 }, do: { x: 21, y: 16 }, vrsta: "podaja", oznaka: "4 po obratu" },
    ],
    legenda: ["N1 odloži z 1 dotikom, N2 sprejme z obratom", "Podaja ven na nasprotni vogal", "Notranja zamenjata vlogi po vsaki verigi"],
  },
};

// ── 3. Odvzem po zraku ──
const ODVZEM_ZRAK: Nova = {
  del: "glavni",
  naslov: "Odvzem žoge po zraku – dvoboj v skoku: zalet, odriv z ene noge, udarec z glavo stran od gola",
  cilj: "Branilec pri visoki žogi prej oceni let, zavzame položaj pred napadalcem, se odrine z ene noge in žogo z glavo usmeri visoko in široko stran od gola; največ 6 udarcev z glavo na igralca.",
  kognitivniCilj: "Branilec ob podaji najprej pogleda let žoge, nato nasprotnika – kdo je prvi na mestu, dobi dvoboj.",
  prostor: "2 kazenska prostora po 30 × 30 m (na obeh polovicah igrišča 65 × 30 m), na vsakem gol 5 × 2 m in 2 ciljni coni ob bočnih črtah.",
  igralci: "28 v 2 skupinah po 14 (pari branilec–napadalec + podajalci); vratarja v golih (≤ 10 padcev).",
  zacetniPolozaji: "Par v kazenskem prostoru, podajalec 20 m stran z roko (1. serija) ali z nogo.",
  oprema: ["2 gola 5 × 2 m", "8 stožcev", "16 mehkejših žog (pravilno napihnjenih)"],
  intervali: "3 serije po 3 min, 1:30 odmora; vsak igralec največ 6 udarcev z glavo",
  rotacije: "Po vsakem dvoboju branilec in napadalec zamenjata vlogi; podajalec se zamenja po seriji.",
  potek: [
    "1. serija: podaja z roko, dvoboj brez zaleta – branilec se postavi pred napadalca in udari z glavo v ciljno cono.",
    "2. serija: podaja z nogo iz boka, zalet 3 koraki in odriv z ene noge.",
    "3. serija: dvoboj iz igre – napadalec poskuša zadeti, branilec izbije stran od gola.",
    "Točka za branilca: žoga v ciljni coni; za napadalca: zadetek ali druga žoga v kazenskem prostoru.",
  ],
  izvedba: [
    "Trener pokaže odriv z ene noge in udarec s čelom, roke za ravnotežje brez udarca v nasprotnika.",
    "Pomočnik šteje udarce z glavo – igralec, ki doseže 6, gre med podajalce.",
    "3 serije z rastočo zahtevnostjo; med serijami pitje.",
    "Ob koncu kratek pogovor: kdo je bil prvi na mestu?",
  ],
  pravila: ["Največ 6 udarcev z glavo na igralca v vaji.", "Komolci ob telesu – udarec z roko je prekršek.", "Brez potiskanja v hrbet; doskok na obe nogi."],
  poudarki: ["Položaj pred napadalcem, ne za njim.", "Odriv z ene noge, čelo, oči odprte.", "Žoga visoko in široko, stran od gola."],
  napake: [
    { napaka: "Branilec čaka na mestu in napadalec skoči pred njim.", popravek: "Ob podaji takoj oceni let in zavzemi prostor pred napadalcem." },
    { napaka: "Udarec s temenom, žoga gre navzdol pred gol.", popravek: "Udarec s čelom pod žogo, vrat napet, smer navzgor in vstran." },
  ],
  merila: ["≥ 60 % dvobojev z žogo v ciljni coni", "0 prekrškov z roko ali komolcem"],
  principi: ["O6", "O3"],
  progresija: ["Dva napadalca proti enemu branilcu in vratarju."],
  regresija: ["Samo 1. in 2. serija (brez dvoboja iz igre)."],
  abc: { A: "Podaja z roko, brez zaleta.", B: "Kot zapisano.", C: "2 napadalca na branilca." },
  povezavaSTekmo: "Obramba predložkov in prostih strelov 1-4-3-3: zmaga dvoboja v zraku in izbijanje stran od gola (varnost U-15: omejeno število udarcev z glavo).",
  diagram: {
    naslov: "Odvzem po zraku – kazenski prostor s ciljnima conama (prikaz ene od 2 polovic)",
    sirina: 65, visina: 30,
    cone: [{ x: 34, y: 1, s: 30, v: 28, oznaka: "Kazenski prostor" }, { x: 34, y: 1, s: 12, v: 6, oznaka: "Cilj" }, { x: 34, y: 23, s: 12, v: 6, oznaka: "Cilj" }],
    goli: [{ x: 64, y: 15, navpicen: true, velikost: 5 }],
    igralci: [ig(63, 15, "GK"), ig(52, 14, "B"), ig(53, 16, "A"), ig(40, 27, "N", "P")],
    zoge: [{ x: 40.6, y: 27.6 }],
    puscice: [
      { od: { x: 40, y: 27 }, do: { x: 52, y: 15 }, vrsta: "podaja", oznaka: "visoka" },
      { od: { x: 54, y: 17 }, do: { x: 51, y: 15 }, vrsta: "tek", oznaka: "pred napadalca" },
      { od: { x: 51, y: 15 }, do: { x: 40, y: 4 }, vrsta: "podaja", oznaka: "glava stran od gola" },
    ],
    legenda: ["B = napadalec, A = branilec, P = podajalec", "Največ 6 udarcev z glavo na igralca", "Komolci ob telesu, doskok na obe nogi"],
  },
};

// ── 4. Podajalni vzorec v dveh skupinah (ogrevanje, pomlad) ──
const OGR_DVE_SKUPINI: Nova = {
  del: "uvodni",
  naslov: "Ogrevanje: podajalni vzorec v dveh skupinah – širina in globina (5 koridorjev) + priprava za vzdržljivost",
  cilj: "Ogrevanje z vzorcem podaj teme tedna: dve skupini hkrati krožita žogo od bočnega do krila in napadalca prek polprostora, z menjavo mest in rastočim tempom.",
  kognitivniCilj: "Igralec ve, iz katerega koridorja pride žoga in v katerega gre – pred sprejemom pogled v naslednji koridor.",
  prostor: "Polovica igrišča 65 × 30 m, s stožci označenih 5 koridorjev; dve skupini v nasprotnih smereh.",
  igralci: "2 skupini po 14 (2 žogi na skupino); vratarji ogrevanje s trenerjem vratarjev.",
  zacetniPolozaji: "V vsaki skupini po 2 igralca na mestih: štoper, bočni, šestica, osmica, krilo, napadalec + 2 menjava.",
  oprema: ["20 stožcev", "6 žog"],
  intervali: "12 min: 2 min tek in mobilnost, 3 × 3 min vzorec (50 %, 70 %, 85 %), 1 min pospeški",
  rotacije: "Po vsaki podaji igralec teče na naslednje mesto vzorca.",
  potek: [
    "Štoper → bočni (širina) → osmica v polprostoru → krilo v globino → napadalec odloži osmici.",
    "Druga skupina isti vzorec na drugi strani v nasprotni smeri.",
    "Vsaka serija hitreje; v zadnji krilo po sprejemu pospeši 10 m.",
    "Na koncu 4 pospeški po 15 m kot priprava za vzdržljivost.",
  ],
  izvedba: [
    "Trener pokaže vzorec v hoji (1 min).",
    "2 min tek z žogo in dinamična mobilnost.",
    "3 serije po 3 min z rastočim tempom; trener popravlja orientacijo telesa.",
    "1 min pospeški, nato pitje in prehod v glavni del.",
  ],
  pravila: ["Podaje po tleh, največ 2 dotika.", "Vsak koridor zaseden enkrat na vzorec.", "Po podaji tek na naslednje mesto."],
  poudarki: ["Bočni na črti za širino.", "Osmica sprejme v polprostoru z odprtim telesom.", "Krilo začne tek, ko osmica dvigne glavo."],
  napake: [
    { napaka: "Dva igralca v istem koridorju.", popravek: "Trener pokliče koridor – vsak igralec ima svojega." },
    { napaka: "Krilo teče prezgodaj in mora čakati.", popravek: "Tek ob dvigu glave osmice." },
  ],
  merila: ["≥ 8 vzorcev na skupino v zadnji seriji brez napake"],
  principi: ["N5", "N1"],
  progresija: ["Pasiven branilec v polprostoru."],
  regresija: ["Brez zadnjega pospeška krila."],
  abc: { A: "3 dotiki.", B: "Kot zapisano.", C: "Pasiven branilec." },
  povezavaSTekmo: "Širina in globina 1-4-3-3 v ogrevanju: zasedba petih koridorjev, polprostor za osmico, globina krila.",
  diagram: {
    naslov: "Podajalni vzorec v dveh skupinah – 5 koridorjev (prikaz ene skupine)",
    sirina: 65, visina: 30,
    cone: [{ x: 1, y: 1, s: 63, v: 5, oznaka: "Bočni koridor" }, { x: 1, y: 6, s: 63, v: 6, oznaka: "Polprostor" }, { x: 1, y: 12, s: 63, v: 6, oznaka: "Sredina" }, { x: 1, y: 18, s: 63, v: 6, oznaka: "Polprostor" }, { x: 1, y: 24, s: 63, v: 5, oznaka: "Bočni koridor" }],
    goli: [],
    igralci: [ig(8, 15, "A", "4"), ig(16, 27, "A", "2"), ig(14, 14, "A", "6"), ig(26, 20, "A", "8"), ig(36, 27, "A", "7"), ig(48, 15, "A", "9")],
    zoge: [{ x: 8.6, y: 15.6 }],
    puscice: [
      { od: { x: 8, y: 15 }, do: { x: 16, y: 27 }, vrsta: "podaja", oznaka: "1" },
      { od: { x: 16, y: 27 }, do: { x: 26, y: 20 }, vrsta: "podaja", oznaka: "2" },
      { od: { x: 26, y: 20 }, do: { x: 46, y: 27 }, vrsta: "podaja", oznaka: "3" },
      { od: { x: 36, y: 27 }, do: { x: 46, y: 27 }, vrsta: "tek" },
      { od: { x: 46, y: 27 }, do: { x: 48, y: 16 }, vrsta: "podaja", oznaka: "4" },
    ],
    legenda: ["4 štoper, 2 bočni, 6 šestica, 8 osmica, 7 krilo, 9 napadalec", "Druga skupina enako v nasprotni smeri", "3 × 3 min z rastočim tempom"],
  },
};

// ── 5. Situacijska tehnika in taktika po pozicijah ──
const SI_PO_POZICIJAH: Nova = {
  del: "glavni",
  naslov: "Situacijska tehnika in taktika po pozicijah: bočni branilec proti krilu, štoper proti napadalcu",
  cilj: "Hkrati dve situaciji tekme po pozicijah: na boku krilo napada bočnega branilca 1v1 do predložka, v sredini napadalec s hrbtom proti golu proti štoperju; branilci se učijo branjenja, napadalci zaključka.",
  kognitivniCilj: "Bočni ve, kam usmeri krilo (na zunanjo stran, stran od gola); napadalec ve, kdaj se obrne in kdaj odloži.",
  prostor: "Polovica igrišča 65 × 30 m: bočni kanal 30 × 10 m ob črti in sredinski kanal 20 × 15 m pred golom 5 × 2 m z vratarjem.",
  igralci: "Krila in bočni branilci (12) na boku, napadalci in štoperji (10) v sredini, 6 podajalcev (vezni) menja po seriji; vratarji v golu (≤ 10 padcev).",
  zacetniPolozaji: "Krilo 25 m od osnovne črte z žogo, bočni 8 m pred njim; napadalec s hrbtom proti golu, štoper za njim.",
  oprema: ["Gol 5 × 2 m", "16 stožcev", "20 žog"],
  intervali: "10 min: 4 × 2 min, 30 s odmora; dvoboj največ 8 s",
  rotacije: "Po vsakem dvoboju menjava vlog znotraj pozicije; podajalci po 2 serijah.",
  potek: [
    "Bok: krilo napade bočnega 1v1 in poskuša predložek ali povratno podajo iz osnovne črte.",
    "Sredina: vezni poda napadalcu v noge; napadalec se obrne in zaključi ali odloži vezni za strel.",
    "V 3. in 4. seriji se situaciji povežeta: predložek krila gre napadalcu proti štoperju.",
    "Točke: predložek ali zadetek za napadalce, osvojitev ali izbitje za branilce.",
  ],
  izvedba: [
    "Trener na boku, pomočnik v sredini – vsak razloži svojo situacijo (1 min).",
    "1. in 2. serija ločeno; vsak popravlja svojo pozicijo.",
    "3. in 4. serija povezano: krilo – predložek – napadalec proti štoperju.",
    "Na koncu vsak par pove, kdo je dobil več dvobojev.",
  ],
  pravila: ["Dvoboj največ 8 s.", "Drsni start samo od strani.", "Udarci z glavo pri predložkih ≤ 6 na igralca."],
  poudarki: ["Bočni: bočni položaj, usmeri ven.", "Krilo: sprememba ritma pred predložkom.", "Štoper: blizu napadalca, ne dovoli obrata."],
  napake: [
    { napaka: "Bočni se zaleti in krilo ga preigra z enim dotikom.", popravek: "Zadnja 2 m kratki koraki, usmeri na zunanjo stran." },
    { napaka: "Napadalec se obrne v štoperja in izgubi žogo.", popravek: "Pogled pred sprejemom; ob tesnem pritisku odložitev." },
  ],
  merila: ["Bočni: ≥ 50 % dvobojev brez predložka", "Napadalec: ≥ 40 % zaključkov v okvir"],
  principi: ["N7", "O6", "N8"],
  progresija: ["Na boku 2v1 s prekrivanjem bočnega."],
  regresija: ["Branilci pol hitrosti v 1. seriji."],
  abc: { A: "Branilci pol hitrosti.", B: "Kot zapisano.", C: "2v1 na boku." },
  povezavaSTekmo: "Ključni dvoboji 1-4-3-3 po pozicijah: krilo proti bočnemu branilcu in napadalec proti štoperju.",
  diagram: {
    naslov: "Situacijska TE-TA po pozicijah – bok (krilo : bočni) in sredina (napadalec : štoper)",
    sirina: 65, visina: 30,
    cone: [{ x: 34, y: 1, s: 30, v: 9, oznaka: "Bočni kanal" }, { x: 44, y: 11, s: 20, v: 15, oznaka: "Sredina" }],
    goli: [{ x: 64, y: 18, navpicen: true, velikost: 5 }],
    igralci: [ig(63, 18, "GK"), ig(38, 5, "A", "7"), ig(46, 5, "B", "2"), ig(52, 18, "A", "9"), ig(55, 18, "B", "4"), ig(40, 18, "N", "8")],
    zoge: [{ x: 38.6, y: 5.6 }],
    puscice: [
      { od: { x: 38, y: 5 }, do: { x: 58, y: 7 }, vrsta: "vodenje", oznaka: "1v1" },
      { od: { x: 58, y: 7 }, do: { x: 54, y: 17 }, vrsta: "podaja", oznaka: "predložek" },
      { od: { x: 40, y: 18 }, do: { x: 51, y: 18 }, vrsta: "podaja", oznaka: "v noge" },
    ],
    legenda: ["7 krilo proti 2 bočnemu, 9 napadalec proti 4 štoperju", "8 vezni podaja v sredino", "3. in 4. serija: predložek krila napadalcu"],
  },
};

// ── 6. Sprejem-obrat skozi ovire ──
const OBRAT_OVIRE: Nova = {
  del: "glavni",
  naslov: "Sprejem z obratom skozi ovire – usmerjen prvi dotik skozi vratca po pogledu čez ramo",
  cilj: "Igralec po pogledu čez ramo sprejme z obratom skozi eno od dveh vratc (ki jih trener pokaže tik pred podajo) in poda naprej – orientacija prvega dotika pod časovnim pritiskom.",
  kognitivniCilj: "Igralec pred sprejemom pogleda trenerjev znak in izbere vratca, ki so prosta.",
  prostor: "4 postaje 15 × 12 m na polovici igrišča 65 × 30 m; na vsaki 2 vratca iz stožcev (2 m) za sprejemalcem.",
  igralci: "28 v 4 skupinah po 7 (podajalec, sprejemalec, ciljni igralec, 4 čakajo); vratarji s trenerjem vratarjev.",
  zacetniPolozaji: "Podajalec na začetku postaje, sprejemalec s hrbtom proti vratcem, ciljni igralec za vratci.",
  oprema: ["16 stožcev", "4 lutke ali palice", "12 žog"],
  intervali: "14 min: 4 × 3 min, 30 s odmora",
  rotacije: "Podajalec → sprejemalec → ciljni → na konec vrste.",
  potek: [
    "Pomočnik ali čakajoči igralec za sprejemalcem tik pred podajo dvigne roko levo ali desno.",
    "Sprejemalec pogleda čez ramo in sprejme z obratom skozi vratca na strani dvignjene roke.",
    "Po obratu podaja ciljnemu igralcu; ta vrne podajalcu.",
    "V 3. in 4. seriji lutka med vratci postane pasiven branilec.",
  ],
  izvedba: [
    "Trener pokaže obrat z notranjo in zunanjo stranjo stopala (1 min).",
    "1. serija: znak pokažejo zgodaj.",
    "2. serija: znak tik pred podajo.",
    "3. in 4. serija: pasiven branilec, ki se pomakne na eno stran.",
  ],
  pravila: ["Obrat z enim dotikom skozi vratca.", "Brez pogleda čez ramo ponovitev ne šteje.", "Podaje po tleh."],
  poudarki: ["Pogled čez ramo tik pred podajo.", "Telo odprto, sprejem z zadnjo nogo.", "Prvi dotik naprej, ne vstran."],
  napake: [
    { napaka: "Igralec pogleda prezgodaj in ne vidi spremembe.", popravek: "Pogled, ko je žoga na poti – zadnji trenutek." },
    { napaka: "Sprejem s sprednjo nogo, obrat traja 2 dotika.", popravek: "Odpri telo in sprejmi z nogo, ki je dlje od podajalca." },
  ],
  merila: ["≥ 70 % obratov skozi prava vratca z enim dotikom"],
  principi: ["N3", "N4"],
  progresija: ["Aktiven branilec od zadaj."],
  regresija: ["Znak zgodaj v vseh serijah."],
  abc: { A: "Znak zgodaj.", B: "Kot zapisano.", C: "Aktiven branilec." },
  povezavaSTekmo: "Pogled pred sprejemom in orientacija telesa: osmica in napadalec se obrneta proti golu v enem dotiku.",
  diagram: {
    naslov: "Sprejem z obratom skozi ovire – postaja 15 × 12 m (prikaz ene od 4)",
    sirina: 30, visina: 20,
    cone: [{ x: 6, y: 4, s: 18, v: 12, oznaka: "15 × 12 m" }],
    goli: [{ x: 18, y: 6, navpicen: true, velikost: 2 }, { x: 18, y: 14, navpicen: true, velikost: 2 }],
    stozci: [{ x: 18, y: 5 }, { x: 18, y: 7 }, { x: 18, y: 13 }, { x: 18, y: 15 }],
    igralci: [ig(7, 10, "A", "P"), ig(15, 10, "B", "S"), ig(23, 10, "A", "C"), ig(19, 10, "N", "znak")],
    zoge: [{ x: 7.6, y: 10.6 }],
    puscice: [
      { od: { x: 7, y: 10 }, do: { x: 15, y: 10 }, vrsta: "podaja", oznaka: "1" },
      { od: { x: 15, y: 10 }, do: { x: 19, y: 14 }, vrsta: "vodenje", oznaka: "obrat" },
      { od: { x: 19, y: 14 }, do: { x: 23, y: 10 }, vrsta: "podaja", oznaka: "2" },
    ],
    legenda: ["P podajalec, S sprejemalec, C ciljni igralec", "Znak (roka) tik pred podajo določi vratca", "Obrat z enim dotikom"],
  },
};

// ── 7. Igra v 1. coni: vezni in napadalci ──
const PRVA_CONA: Nova = {
  del: "glavni",
  naslov: "1. cona – vezni in napadalci v pritisku: 6 + V : 7 + V, usmerjanje na bok in osvojitev v 6 s",
  cilj: "Napadalci in vezni (6) pritiskajo nasprotnikovo gradnjo v prvi coni: sprožilec, usmeritev na bok, zapiranje šestice; osvojitev v 6 s in zaključek na veliki gol.",
  kognitivniCilj: "Napadalec ve, katera podaja je sprožilec (na bok, slab dotik, obrnjen igralec), in z lokom teka zapre podajo nazaj.",
  prostor: "Prva cona 40 × 30 m pred golom 5 × 2 m z vratarjem gradnje; na črti 40 m 3 mala vrata za izhod gradnje.",
  igralci: "6 + vratar v pritisku (3 napadalci + 3 vezni) proti 7 + vratar v gradnji (4 branilci + 3 vezni); 14 čaka v dveh skupinah in menja po seriji.",
  zacetniPolozaji: "Gradnja v 4 + 3 iz vratarja, pritisk v 1-3-3 (napadalci spredaj, vezni za njimi).",
  oprema: ["Gol 5 × 2 m", "3 mala vrata 2 m", "Ovratnice", "20 žog"],
  intervali: "20 min: 4 × 4 min, 1:20 odmora; skupine se menjajo",
  rotacije: "Po vsaki seriji nova skupina v pritisku; v 4. seriji zmagovalci.",
  potek: [
    "Vratar začne gradnjo; sedmerica poskuša voditi ali podati skozi mala vrata na črti 40 m (1 točka).",
    "Šesterica pritiska; osvojitev in zaključek v 6 s = 2 točki.",
    "Sprožilci: podaja na bočnega branilca, slab dotik, igralec s hrbtom proti igri.",
    "Ko je pritisk prebit, šesterica teče nazaj do črte 40 m (navada vračanja).",
  ],
  izvedba: [
    "Trener pokaže tri sprožilce in lok teka napadalca.",
    "1. serija: gradnja 2 dotika, da pritisk uspeva.",
    "2. in 3. serija: prosto; trener kliče sprožilce na glas.",
    "4. serija: tekmovanje zmagovalcev.",
    "Po koncu: kateri sprožilec je prinesel največ osvojitev?",
  ],
  pravila: ["Osvojitev in zaključek v 6 s.", "Gradnja ne sme dolge žoge čez 40 m (prisili v gradnjo po tleh).", "Brez drsnih startov od spredaj ali zadaj."],
  poudarki: ["Lok teka: zapri podajo nazaj.", "Krilo zapre bočnega ob sprožilcu.", "Vezni zapre šestico – brez podaje skozi sredino."],
  napake: [
    { napaka: "Napadalci tečejo naravnost na vratarja, ta poda mimo.", popravek: "Tek v loku – zapri eno stran in usmeri na bok." },
    { napaka: "Vezni ostanejo zadaj, med linijama je 20 m.", popravek: "Ob sprožilcu vsi naprej – razdalja do napadalcev ≤ 10 m." },
  ],
  merila: ["≥ 3 osvojitve v 6 s na serijo", "Gradnja skozi mala vrata ≤ 2-krat na serijo"],
  principi: ["O1", "O2", "PN1"],
  progresija: ["Gradnja sme dolgo žogo (dodaten branilec za šesterico)."],
  regresija: ["8 s za zaključek."],
  abc: { A: "Gradnja 2 dotika.", B: "Kot zapisano.", C: "Dovoljena dolga žoga." },
  povezavaSTekmo: "Visok pritisk 1-4-3-3: napadalci in vezni usmerjajo gradnjo na bok in osvojijo žogo v prvi coni.",
  diagram: {
    naslov: "1. cona – 6 + V : 7 + V, usmerjanje na bok",
    sirina: 65, visina: 30,
    cone: [{ x: 1, y: 1, s: 40, v: 28, oznaka: "1. cona 40 × 30 m" }],
    goli: [{ x: 1, y: 15, navpicen: true, velikost: 5 }, { x: 41, y: 6, navpicen: true, velikost: 2 }, { x: 41, y: 15, navpicen: true, velikost: 2 }, { x: 41, y: 24, navpicen: true, velikost: 2 }],
    igralci: [
      ig(2, 15, "GK"), ig(8, 4, "B"), ig(8, 11, "B"), ig(8, 19, "B"), ig(8, 26, "B"), ig(16, 9, "B"), ig(16, 15, "B", "6"), ig(16, 21, "B"),
      ig(13, 6, "A"), ig(13, 15, "A", "9"), ig(13, 24, "A"), ig(22, 10, "A"), ig(22, 18, "A"), ig(26, 14, "A"),
    ],
    zoge: [{ x: 8.6, y: 26.6 }],
    puscice: [
      { od: { x: 8, y: 19 }, do: { x: 8, y: 26 }, vrsta: "podaja", oznaka: "sprožilec" },
      { od: { x: 13, y: 24 }, do: { x: 10, y: 25 }, vrsta: "tek", oznaka: "pritisk" },
      { od: { x: 13, y: 15 }, do: { x: 9, y: 20 }, vrsta: "tek", oznaka: "lok – zapri nazaj" },
      { od: { x: 22, y: 18 }, do: { x: 17, y: 21 }, vrsta: "tek" },
    ],
    legenda: ["A = vezni in napadalci v pritisku, B = gradnja 4 + 3 z vratarjem", "Gradnja: točka skozi mala vrata na 40 m", "Osvojitev in zaključek v 6 s = 2 točki"],
  },
};

const VSTAVKI: { id: string; st: number; prej: string; vaja: Nova }[] = [
  { id: "2027-01-12", st: 1, prej: "Ogrevanje z žogo", vaja: DINAMICNA_TE },
  { id: "2027-01-12", st: 2, prej: "Skeniranje v paru", vaja: KVADRAT_DVOJNA },
  { id: "2027-03-04", st: 3, prej: "Odriv in skok na žogo", vaja: ODVZEM_ZRAK },
  { id: "2027-04-06", st: 5, prej: "1v1 krilo proti bočnemu branilcu", vaja: SI_PO_POZICIJAH },
  { id: "2027-04-14", st: 1, prej: "Ogrevanje B z žogo", vaja: OGR_DVE_SKUPINI },
  { id: "2027-05-11", st: 3, prej: "Pogled pred sprejemom", vaja: OBRAT_OVIRE },
  { id: "2027-05-18", st: 4, prej: "6v6 + V", vaja: PRVA_CONA },
];

export function vstaviVajePaket3(treningi: Trening[]) {
  for (const x of VSTAVKI) {
    const t = treningi.find((k) => k.id === x.id);
    const i = t?.vaje.findIndex((v) => v.st === x.st) ?? -1;
    if (!t || i < 0) throw new Error(`Vaje paket 3: ni vaje ${x.st} v ${x.id}`);
    const stara = t.vaje[i];
    if (!stara.naslov.includes(x.prej)) throw new Error(`Vaje paket 3: ${x.id} vaja ${x.st} je »${stara.naslov}«, pričakovano »${x.prej}«`);
    const diagram = structuredClone(x.vaja.diagram!);
    diagram.naslov = `Vaja ${stara.st}: ${diagram.naslov}`;
    t.vaje[i] = { ...x.vaja, diagram, st: stara.st, zacetek: stara.zacetek, konec: stara.konec, del: stara.del ?? x.vaja.del } as Vaja;
  }
}
