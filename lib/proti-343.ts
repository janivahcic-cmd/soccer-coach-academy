// Igra našega 1-4-3-3 proti nasprotniku v 1-3-4-3 – izhod v coni 1.
// Lastne vaje in diagrami za U-15; racionalnost po naši opredelitvi (skeniranje, 2 dotika, 4 racionalne rešitve).
import type { Diagram, Vaja } from "./treningi.ts";

export const RACIONALNOST_OPREDELITEV =
  "Pred sprejemom žoge kakovosten pregled razporeda soigralcev na igrišču, zato kakovostna podaja z dvema dotikoma. Pod pritiskom brez driblingov – povratna podaja, podaja v širino, podaja v globino ali dvojna podaja, da ne izgubimo žoge.";

export const P343_IDEJA =
  "1-3-4-3 ima dodatnega igralca v širini (wingbacka), mi pa v sredini: šestico in dve osmici proti dvema centralnima veznima nasprotnika. V napadu zato iščemo premoč v sredini, v izhodu pa prostega igralca – vratarja, šestico ali centralnega branilca.";

export const P343_SITUACIJE: { problem: string; resitev: string; racionalnost: string; merilo: string }[] = [
  {
    problem: "Sprednja trojka pritiska našo zadnjo četverico in zapira izhod v širino.",
    resitev: "Vratar in šestica ustvarita premoč (5 proti 3). Pritisk privabimo, nato prodremo skozi ali mimo njega.",
    racionalnost: "Branilec pred sprejemom ve, kdo je prost: vratar, šestica ali bočni. Pod pritiskom povratna na vratarja, v širino na bočnega, v globino mimo pritiska ali dvojna prek šestice.",
    merilo: "Izhod čez prvo linijo pritiska brez izgube in z naslednjo podajo naprej.",
  },
  {
    problem: "Pritiska samo devetka – en centralni branilec je prost, a prednost zapravimo s podajami vstran brez namena.",
    resitev: "Devetko privabimo na eno stran, zamenjamo stran, prosti branilec vstopi v prostor in ustvari premoč v širini.",
    racionalnost: "Vodenje samo v prost prostor po pregledu, ne dribling pod pritiskom. Če prostora ni, sledi racionalna podaja.",
    merilo: "Menjava strani in vstop prostega branilca brez izgube v coni 1.",
  },
  {
    problem: "Sprednja trojka in wingbacka zakleneta širino; siljenje kratkih podaj vodi v izgubo.",
    resitev: "Po privabljenem pritisku podaja v globino na devetko, ki žogo odloži podpori pod seboj, nato napad med linijami.",
    racionalnost: "Podaja v globino kot racionalna rešitev, ne obupana dolga žoga. Podpora mora biti pod žogo, preden gre podaja.",
    merilo: "Devetka sprejme ali odloži in ekipa nadaljuje napad med linijami.",
  },
];

export const P343_TEME: [string, string][] = [
  ["Napad, cona 1", "Izhod z vratarjem in šestico; prosti centralni branilec; preskok visokega pritiska; izhod v širino prek šestice."],
  ["Napad, cona 2", "Gor–nazaj–skozi prek devetke in osmic; šestica med centralna branilca; menjava strani prek šestice; centralni branilec v sredino za premoč."],
  ["Napad, cona 3", "2 proti 1 v širini; prostor med wingbackom in krilnim centralnim branilcem; krila 1 proti 1 proti wingbacku; položaji za predložke."],
  ["Obramba", "Visok pritisk na zadnjo trojko z devetko in osmicama; preprečiti sprejem wingbacku; siliti igro nazaj; šestica na njihovo desetko; obramba kazenskega prostora pred predložki."],
  ["Prehod v napad", "Hiter izhod po osvojeni žogi globoko; protinapad prek devetke; napad, preden se zadnja trojka postavi nazaj."],
];

export const P343_U15: string[] = [
  "Prostor in število igralcev prilagodi dejanski prisotnosti; vratar je vedno v igri z nogo.",
  "Omejitev dveh dotikov je učno orodje, ne samodejna kazen – pri dobri odločitvi z več dotiki pohvali odločitev.",
  "Najprej privabi pritisk s kratko igro, šele nato preskok – vrstni red je bistvo.",
  "Razdalje podaj prilagodi moči U-15; ne kopiraj odraslih mer.",
  "Ni za MD-1 v polni dozi. Uporabno, ko nasprotnik res igra s tremi zadaj – sistem nasprotnika pred tekmo preveri, ne predpostavljaj ga.",
];

// ---------- 1. Izhod z vratarjem in šestico ----------
const dIzhod: Diagram = {
  naslov: "Polje 45 × 50 m · vratar + 4 + 6 proti 3 napadalcem in 2 veznima · ciljna cona 7 m z 8 in 10",
  sirina: 49,
  visina: 54,
  cone: [
    { x: 2, y: 2, s: 45, v: 50 },
    { x: 40, y: 2, s: 7, v: 50, oznaka: "ciljna cona", poudarjena: true },
  ],
  goli: [{ x: 2, y: 27, navpicen: true, velikost: 6 }],
  zoge: [{ x: 5.4, y: 28.3 }],
  igralci: [
    { x: 4, y: 27, ekipa: "GK", oznaka: "1" },
    { x: 12, y: 20, ekipa: "A", oznaka: "4" },
    { x: 12, y: 34, ekipa: "A", oznaka: "5" },
    { x: 17, y: 8, ekipa: "A", oznaka: "3" },
    { x: 17, y: 46, ekipa: "A", oznaka: "2" },
    { x: 22, y: 27, ekipa: "A", oznaka: "6" },
    { x: 43, y: 10, ekipa: "A", oznaka: "8" },
    { x: 43, y: 42, ekipa: "A", oznaka: "10" },
    { x: 17, y: 27, ekipa: "B", oznaka: "9" },
    { x: 16, y: 13, ekipa: "B", oznaka: "11" },
    { x: 16, y: 41, ekipa: "B", oznaka: "7" },
    { x: 30, y: 24.5, ekipa: "B" },
    { x: 30, y: 30.5, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 5, y: 26.6 }, do: { x: 11.4, y: 20.6 }, vrsta: "podaja" },
    { od: { x: 12.6, y: 20.4 }, do: { x: 21.4, y: 26.6 }, vrsta: "podaja", oznaka: "6 prost" },
    { od: { x: 22.6, y: 26.6 }, do: { x: 42.4, y: 10.6 }, vrsta: "podaja", oznaka: "naprej" },
  ],
  legenda: [
    "Modri: vratar, 4 branilci, 6 + osmici v ciljni coni. Rdeči: sprednja trojka + 2 centralna vezna",
    "Točka: podaja v ciljno cono na 8 ali 10 (po izhodu čez prvo linijo)",
    "Rdeči po osvojitvi napadajo velik gol v 8 s",
  ],
};

const VAJA_P343_IZHOD: Vaja = {
  st: 1,
  naslov: "Izhod z vratarjem in šestico proti pritisku treh",
  del: "glavni",
  zacetek: "0′",
  konec: "20′",
  cilj: "Premoč 5 proti 3 v izhodu (vratar + centralna branilca + 6 + bočni) in podaja naprej, ko je prva linija pritiska premagana.",
  kognitivniCilj: "Pred sprejemom prepoznati prostega igralca (vratar, 6, bočni) in izbrati eno od štirih racionalnih rešitev – brez driblinga pod pritiskom.",
  zacetniPolozaji: "Igra se začne pri vratarju; rdeča trojka stoji 18–20 m pred golom, njuna vezna pred našo 6.",
  vloge: "Vratar: tretji centralni branilec. 6: med linijama, odprt proti obema stranema. Bočna: širina za izhod. 8 in 10: v ciljni coni, ponujata se med rdečima veznima.",
  prostor: "45 × 50 m (polovica igrišča) s ciljno cono 7 m; velik gol z vratarjem.",
  igralci: "Vratar + 7 modrih (4, 5, 2, 3, 6, 8, 10) proti 5 rdečim; ob manjši prisotnosti 4 + 6 proti 3 brez veznih.",
  oprema: ["Velik gol", "Stožci za ciljno cono", "Žoge pri vratarju", "Majice"],
  intervali: "4 × 4 min / 1,5 min odmor (vmes kratka korekcija).",
  rotacije: "Rdeči napadalci se menjajo po vsaki seriji; osmici menjata vlogi s 6.",
  potek: [
    "Vratar začne igro z nogo, rdeči takoj pritiskajo.",
    "Modri s kratkimi podajami privabijo pritisk in najdejo prostega (najpogosteje 6 ali bočni na šibki strani).",
    "Ko je prva linija premagana, sledi podaja v ciljno cono na 8 ali 10 – točka.",
    "Ob izgubi rdeči napadajo velik gol (8 s), modri takoj protipritisk.",
  ],
  pravila: [
    "Največ 2 dotika v coni pritiska (učno orodje).",
    "Točka samo, če je podaja v ciljno cono sledila izhodu čez prvo linijo.",
    "Vratar sme igrati z roko samo pri povratni podaji z glavo ali prsmi.",
  ],
  poudarki: ["»Poglej, preden pride!« – kdo je prost.", "»Privabi in pojdi!« – po tretji kratki podaji naprej.", "»Brez driblinga pod pritiskom.« – povratna, širina, globina ali dvojna."],
  principi: ["N1", "N3", "N6"],
  progresija: ["Rdeči dodajo četrtega igralca (pritisk na 6).", "1 dotik za vratarja.", "Ciljna cona ožja (5 m)."],
  regresija: ["Rdeči samo 2 napadalca (5 proti 2).", "Prosti dotiki za vratarja in 6."],
  napake: [
    { napaka: "Šestica se skrije za napadalca in ni na voljo.", popravek: "Premik v diagonalo med napadalcema, odprta orientacija proti obema branilcema." },
    { napaka: "Branilec pod pritiskom vodi žogo v napadalca.", popravek: "Pred sprejemom poglej; če ni prostora – povratna na vratarja ali v širino." },
  ],
  abc: {
    A: "6 proti 4, 1 dotik za vratarja, točka le za podajo med linijama.",
    B: "Osnovna oblika 5 proti 3, 2 dotika.",
    C: "5 proti 2, prosti dotiki, trener pred podajo poimenuje prostega igralca.",
  },
  merila: ["Izhodi čez prvo linijo brez izgube / vsi začetki (cilj ≥ 60 %).", "Naslednja podaja po izhodu gre naprej (da/ne)."],
  povezavaSTekmo: "Ko nasprotnik pritiska s tremi spredaj, imamo z vratarjem in 6 vedno igralca več – če ga pravočasno vidimo.",
  diagram: dIzhod,
};

// ---------- 2. Prosti centralni branilec ----------
const dProsti: Diagram = {
  naslov: "Polje 40 × 50 m · vratar + 4 + 6 proti devetki, 2 veznima in 2 wingbackoma · krila v širini",
  sirina: 44,
  visina: 54,
  cone: [{ x: 2, y: 2, s: 40, v: 50 }],
  stozci: [{ x: 22, y: 4 }, { x: 22, y: 15 }, { x: 22, y: 42 }, { x: 22, y: 50 }],
  goli: [{ x: 2, y: 27, navpicen: true, velikost: 6 }],
  zoge: [{ x: 13.4, y: 21.3 }],
  igralci: [
    { x: 4, y: 27, ekipa: "GK", oznaka: "1" },
    { x: 12, y: 20, ekipa: "A", oznaka: "4" },
    { x: 12, y: 34, ekipa: "A", oznaka: "5" },
    { x: 16, y: 8, ekipa: "A", oznaka: "3" },
    { x: 16, y: 46, ekipa: "A", oznaka: "2" },
    { x: 20, y: 27, ekipa: "A", oznaka: "6" },
    { x: 39, y: 7, ekipa: "A", oznaka: "11" },
    { x: 39, y: 47, ekipa: "A", oznaka: "7" },
    { x: 16, y: 22.5, ekipa: "B", oznaka: "9" },
    { x: 28, y: 24, ekipa: "B" },
    { x: 28, y: 31, ekipa: "B" },
    { x: 33, y: 12, ekipa: "B", oznaka: "WB" },
    { x: 33, y: 39, ekipa: "B", oznaka: "WB" },
  ],
  puscice: [
    { od: { x: 12, y: 20.8 }, do: { x: 12, y: 33.2 }, vrsta: "podaja", oznaka: "menjava" },
    { od: { x: 12.6, y: 34.2 }, do: { x: 22, y: 36 }, vrsta: "vodenje", oznaka: "vstop" },
    { od: { x: 22.6, y: 36.2 }, do: { x: 38.4, y: 46.6 }, vrsta: "podaja" },
  ],
  legenda: [
    "Rdeča 9 pritiska branilca z žogo; drugi centralni branilec je prost",
    "Stožci na 20 m = črta vstopa. Menjava strani → prosti branilec vodi čez črto (1 točka) → podaja krilu ali 6 naprej (2 točki)",
    "Vodenje samo v prost prostor; če ga ni, racionalna podaja",
  ],
};

const VAJA_P343_PROSTI: Vaja = {
  st: 2,
  naslov: "Prosti centralni branilec, ko pritiska samo devetka",
  del: "glavni",
  zacetek: "0′",
  konec: "18′",
  cilj: "Izkoristiti prostega centralnega branilca: privabiti devetko, zamenjati stran in vstopiti v prostor ter ustvariti premoč v širini.",
  kognitivniCilj: "Prepoznati, kateri branilec je prost, in odločiti: vstop z vodenjem (prost prostor) ali podaja (prostor zaprt).",
  zacetniPolozaji: "Žoga pri centralnem branilcu na strani devetke; rdeča vezna zapirata sredino, wingbacka pokrivata krili.",
  vloge: "Prosti branilec: vstop ali podaja. 6: varovanje za žogo, ponuja se za dvojno. Bočna in krili: širina. Vratar: povezava pri menjavi strani.",
  prostor: "40 × 50 m, črta vstopa 20 m od gola; velik gol z vratarjem.",
  igralci: "Vratar + 7 modrih (4, 5, 2, 3, 6, 7, 11) proti 5 rdečim (9, 2 vezna, 2 wingbacka).",
  oprema: ["Velik gol", "Stožci za črto vstopa", "Žoge", "Majice"],
  intervali: "4 × 3,5 min / 1,5 min odmor.",
  rotacije: "Centralna branilca zamenjata stran po vsaki seriji; rdeča 9 se menja vsako serijo (visoka intenzivnost).",
  potek: [
    "Igra se začne pri branilcu, ki ga pritiska 9.",
    "Menjava strani neposredno ali prek vratarja ali 6.",
    "Prosti branilec po pregledu vstopi čez črto (1 točka) in nadaljuje s podajo krilu ali naprej (2 točki).",
    "Rdeči po osvojitvi napadajo velik gol v 8 s.",
  ],
  pravila: [
    "Vodenje dovoljeno samo prostemu branilcu in samo v prost prostor – dribling pod pritiskom ne prinaša točke.",
    "Podaja vstran brez namena (nazaj in spet nazaj) – trener ustavi in vpraša: »Kdo je bil prost?«",
    "Wingbacka ne smeta v sredino (ohrani igro širine).",
  ],
  poudarki: ["»Kdo je prost?« – pred menjavo strani.", "»Vstopi!« – ko je prostor pred branilcem prazen.", "»Podaj, če se zapre.«"],
  principi: ["N1", "N3", "N5", "N6"],
  progresija: ["Rdeči dodajo drugega napadalca, ki se lahko vključi s časovnim zamikom.", "Vstop velja samo, če ga sledi podaja med linijama."],
  regresija: ["Brez wingbackov (prosta krila).", "Črta vstopa bližje (15 m)."],
  napake: [
    { napaka: "Prosti branilec poda takoj nazaj, ne da bi pogledal naprej.", popravek: "Pogled pred sprejemom; prvi dotik naprej v prostor." },
    { napaka: "Branilec vodi v igralca, ki zapira.", popravek: "Vodenje samo v prazen prostor – ko se zapre, racionalna podaja (širina ali globina)." },
  ],
  abc: {
    A: "Rdeči z dvema napadalcema; točka samo za vstop + podajo med linijama.",
    B: "Osnovna oblika.",
    C: "Brez wingbackov, trener pokaže prostega branilca.",
  },
  merila: ["Vstopi prostega branilca brez izgube / priložnosti (cilj ≥ 3 na serijo).", "Podaje vstran brez namena (cilj: manj kot prejšnji trening)."],
  povezavaSTekmo: "Ko nas pritiska ena devetka, je en branilec vedno prost – vstop v prostor premakne celotno obrambo nasprotnika.",
  diagram: dProsti,
};

// ---------- 3. Preskok pritiska na devetko ----------
const dPreskok: Diagram = {
  naslov: "Polje 55 × 50 m v 3 conah · izhod proti trojki → podaja v globino na 9 → odlaganje in napad 3 proti 2",
  sirina: 59,
  visina: 54,
  cone: [
    { x: 2, y: 2, s: 20, v: 50, oznaka: "cona 1" },
    { x: 22, y: 2, s: 18, v: 50, oznaka: "cona 2" },
    { x: 40, y: 2, s: 17, v: 50, oznaka: "cona 3", poudarjena: true },
  ],
  goli: [
    { x: 2, y: 27, navpicen: true, velikost: 6 },
    { x: 57, y: 27, navpicen: true, velikost: 6 },
  ],
  zoge: [{ x: 13.4, y: 17.3 }],
  igralci: [
    { x: 4, y: 27, ekipa: "GK", oznaka: "1" },
    { x: 12, y: 16, ekipa: "A", oznaka: "4" },
    { x: 12, y: 37, ekipa: "A", oznaka: "5" },
    { x: 20, y: 27, ekipa: "A", oznaka: "6" },
    { x: 36, y: 16, ekipa: "A", oznaka: "10" },
    { x: 36, y: 31, ekipa: "A", oznaka: "8" },
    { x: 44, y: 24, ekipa: "A", oznaka: "9" },
    { x: 16, y: 10, ekipa: "B" },
    { x: 16, y: 27, ekipa: "B" },
    { x: 16, y: 43, ekipa: "B" },
    { x: 30, y: 27, ekipa: "B" },
    { x: 30, y: 35, ekipa: "B" },
    { x: 33, y: 5, ekipa: "B", oznaka: "WB" },
    { x: 33, y: 49, ekipa: "B", oznaka: "WB" },
    { x: 49, y: 17, ekipa: "B" },
    { x: 49, y: 33, ekipa: "B" },
    { x: 55.5, y: 27, ekipa: "GK" },
  ],
  puscice: [
    { od: { x: 12.6, y: 16.2 }, do: { x: 43.4, y: 23.6 }, vrsta: "podaja", oznaka: "v globino" },
    { od: { x: 43.6, y: 24.6 }, do: { x: 36.6, y: 30.4 }, vrsta: "podaja", oznaka: "odloži" },
    { od: { x: 36.6, y: 16.4 }, do: { x: 45, y: 13 }, vrsta: "tek" },
  ],
  legenda: [
    "Cona 1: modri (vratar, 4, 5, 6) proti rdeči trojki – vsaj 4 podaje, da privabijo pritisk",
    "Podaja v globino na 9 šele, ko sta 8 in 10 pod njim (podpora pred podajo)",
    "9 odloži z 1–2 dotikoma → napad 3 proti 2 na gol v 10 s",
  ],
};

const VAJA_P343_PRESKOK: Vaja = {
  st: 3,
  naslov: "Preskok visokega pritiska – podaja v globino na devetko in odlaganje",
  del: "glavni",
  zacetek: "0′",
  konec: "20′",
  cilj: "Po privabljenem pritisku preskočiti linijo s podajo v globino na 9, ki odloži podpori; nato napad med linijami.",
  kognitivniCilj: "Branilec prepozna trenutek (pritisk privabljen + podpora pod 9); 9 pred sprejemom pregleda, kje je podpora.",
  zacetniPolozaji: "Modri v coni 1 z vratarjem; 8 in 10 v coni 2 med rdečima veznima in wingbackoma; 9 v coni 3 pred dvema branilcema.",
  vloge: "Branilci in 6: privabijo in izberejo trenutek. 9: sprejme ali odloži. 8 in 10: podpora pod žogo, nato tek v globino.",
  prostor: "55 × 50 m v treh conah (20 + 18 + 17 m); dva velika gola z vratarjema.",
  igralci: "Vratar + 7 modrih proti 9 rdečim + vratar (trojka spredaj, 2 vezna, 2 wingbacka, 2 branilca). Pri manjši prisotnosti brez wingbackov.",
  oprema: ["2 velika gola", "Stožci za cone", "Žoge pri vratarju", "Majice"],
  intervali: "4 × 4 min / 2 min odmor.",
  rotacije: "9 se menja vsako serijo (veliko dvobojev s hrbtom); osmici zamenjata strani.",
  potek: [
    "Vratar začne; modri v coni 1 naredijo vsaj 4 podaje pod pritiskom trojke.",
    "Ko sta 8 in 10 pod 9, sledi podaja v globino na 9.",
    "9 odloži z 1–2 dotikoma; 8 ali 10 nadaljuje, drugi teče v globino – napad 3 proti 2 na gol v 10 s.",
    "Rdeči po osvojitvi napadajo z rdečo trojko proti našim branilcem.",
  ],
  pravila: [
    "Podaja v globino velja šele po 4 podajah v coni 1 (privabi pritisk).",
    "Rdeči vezna ne smeta v cono 1, rdeča branilca ne v cono 2.",
    "Gol po odlaganju 9 = 2 točki.",
  ],
  poudarki: ["»Najprej privabi, potem preskoči.«", "»Podpora pod žogo pred podajo.«", "»9: poglej, kje je podpora, preden pride žoga.«"],
  principi: ["N1", "N3", "N4", "N8"],
  progresija: ["Brez pravila 4 podaj – igralci sami prepoznajo trenutek.", "Rdeča branilca smeta slediti 9 v cono 2."],
  regresija: ["Pasivna rdeča branilca.", "Podaja v globino s krajše razdalje (iz roke vratarja ali 6)."],
  napake: [
    { napaka: "Podaja v globino brez podpore – 9 izolirana, žoga izgubljena.", popravek: "Podaja šele, ko sta 8 ali 10 v razdalji 6–10 m pod 9." },
    { napaka: "Preskok takoj, brez privabljanja – rdeča trojka se samo umakne.", popravek: "Najprej 3–4 kratke podaje, da trojka stopi naprej." },
  ],
  abc: {
    A: "Brez pravila 4 podaj, aktivna branilca za 9, 1 dotik za odlaganje.",
    B: "Osnovna oblika.",
    C: "Pasivna branilca, podaja v globino iz cone 2 (krajša razdalja).",
  },
  merila: ["Podaje v globino, ki jih 9 zadrži ali odloži / vse (cilj ≥ 50 %).", "Napadi z 8 ali 10 po odlaganju."],
  povezavaSTekmo: "Ko nasprotnik zaklene širino in pritiska visoko, je prostor za njegovo vezno linijo – podaja v globino na 9 je racionalna rešitev, ne obupana dolga žoga.",
  diagram: dPreskok,
};

export const P343_VAJE: Vaja[] = [VAJA_P343_IZHOD, VAJA_P343_PROSTI, VAJA_P343_PRESKOK];
