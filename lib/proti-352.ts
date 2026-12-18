// Naš 1-4-3-3 proti nasprotniku v 1-3-5-2: kako sistem deluje, kje je močan in kje ranljiv, in naš odgovor s 3 vajami.
// Lastno besedilo in lastni diagrami. Brez imen igralcev in virov.
// Smer napada: levo → desno; desna stran igrišča je spodaj (2, 4 in 7 spodaj).
import type { Diagram, Vaja } from "./treningi.ts";

export const P352_IDEJA =
  "Nasprotnik v 1-3-5-2 ima zadaj tri centralne branilce (dva pokrivata, tretji varuje), v sredini tri vezne (eden drži, dva vstopata), na bokih dva bočna vezista, ki igrata visoko skoraj kot krila, in spredaj dva napadalca, ki pritiskata naša centralna branilca. Moč sistema je številčna premoč v sredini in pri obrambi proti napadalcem; slabost je prostor za bočnima vezistoma in izguba širine, ko ju potisnemo nazaj. Naš odgovor: v izhodu 3 proti 2 s spustom šestice, krila visoko in široko, da bočna vezista vežemo nazaj, po osvojitvi takoj v hrbet bočnega vezista in pritisk trojka na trojko na njihov izhod.";

/** Kje je nasprotnik močan / ranljiv in naš odgovor. */
export const P352_TOCKE: { njihovo: string; posledica: string; nas: string }[] = [
  { njihovo: "Dva napadalca pritiskata naša centralna branilca", posledica: "Izhod 2 proti 2 – vsaka napaka je nevarna.", nas: "Šestica se spusti med centralna branilca (3 proti 2), bočna visoko in široko; centralni z vodenjem privabi in poda med linije." },
  { njihovo: "Trije centralni branilci proti naši devetki", posledica: "Devetka je sama proti trem – dolga žoga nanjo je izgubljena.", nas: "Ne igramo dolgo na 9; iščemo 8 ali 10 med linijama in tretjega igralca (gor – nazaj – skozi)." },
  { njihovo: "Pet igralcev v sredini (3 vezni + 2 bočna vezista)", posledica: "V sredini smo v manjšini, če krila ostanejo notri.", nas: "Krila visoko in široko vežejo bočna vezista nazaj → nasprotnik ima zadaj 5 in ostane brez širine." },
  { njihovo: "Bočna vezista visoko (motor ekipe)", posledica: "Za njima ostane velik prazen prostor.", nas: "Po osvojitvi prva podaja v hrbet bočnega vezista – krilo ali bočni napade prostor v 8 sekundah." },
  { njihovo: "Izhod s tremi centralnimi in šestico", posledica: "Naš pritisk z dvema ne zadošča – vedno ostane prost igralec.", nas: "Trojka na trojko (9 in krili na tri centralne), osmici skočita na vezna, šestica pokrije; bočni pritisne bočnega vezista šele na sprožilec." },
];

export const P352_U15: string[] = [
  "Pri U-15 nasprotniki 1-3-5-2 pogosto igrajo z bočnima vezistoma, ki se ne vračata pravočasno – prostor za njima je največja priložnost.",
  "Bočni branilec ne skoči na bočnega vezista na pamet: šele ob sprožilcu (podaja nanj, slab sprejem); drugače ostane v liniji.",
  "Glave: proti dvema napadalcema več dolgih žog – največ ~16 skokov za glavo na igralca na trening, drsni start samo s strani.",
];

export const P352_NACRT: { kdaj: string; vaja: string; namen: string }[] = [
  { kdaj: "Priprave T3–T4", vaja: "Vaja 1 (izhod 3 proti 2)", namen: "Nadgradnja »salide« s treninga 17. 12.: proti dvema napadalcema vedno 3 zadaj." },
  { kdaj: "Priprave T5–T6", vaja: "Vaja 2 (v hrbet bočnega vezista)", namen: "Prehod v napad: prva podaja po osvojitvi v prostor za bočnim vezistom." },
  { kdaj: "Priprave T7–T8", vaja: "Vaja 3 (pritisk trojka na trojko)", namen: "Pritisk na izhod s tremi centralnimi – pred generalko in prvo tekmo." },
  { kdaj: "Pomlad, MD-4 / MD-3", vaja: "Vaja po nasprotniku", namen: "Ko ima nasprotnik 1-3-5-2: MD-4 vaja 1 ali 3, MD-3 vaja 2." },
];

// ---------- Vaja 1: izhod proti dvema napadalcema ----------
const dIzhod: Diagram = {
  naslov: "Polje 40 × 48 m · vratar + 7 proti 5 (2 napadalca + 3 vezni) · ciljna cona 6 m",
  sirina: 44,
  visina: 52,
  cone: [
    { x: 2, y: 2, s: 40, v: 48 },
    { x: 36, y: 2, s: 6, v: 48, oznaka: "ciljna cona", poudarjena: true },
  ],
  goli: [{ x: 2, y: 26, navpicen: true, velikost: 7.32 }],
  zoge: [{ x: 4.8, y: 26.8 }],
  igralci: [
    { x: 4, y: 26, ekipa: "GK" },
    { x: 11, y: 17, ekipa: "A", oznaka: "5" },
    { x: 11, y: 35, ekipa: "A", oznaka: "4" },
    { x: 21, y: 26, ekipa: "A", oznaka: "6" },
    { x: 24, y: 6, ekipa: "A", oznaka: "3" },
    { x: 24, y: 46, ekipa: "A", oznaka: "2" },
    { x: 34, y: 18, ekipa: "A", oznaka: "8" },
    { x: 34, y: 34, ekipa: "A", oznaka: "10" },
    { x: 17, y: 21, ekipa: "B" },
    { x: 17, y: 31, ekipa: "B" },
    { x: 27, y: 26, ekipa: "B" },
    { x: 29, y: 14, ekipa: "B" },
    { x: 29, y: 38, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 20, y: 26 }, do: { x: 13, y: 26 }, vrsta: "tek", oznaka: "spust" },
    { od: { x: 4.8, y: 25.2 }, do: { x: 10.2, y: 18 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 11.8, y: 16.6 }, do: { x: 17, y: 12 }, vrsta: "vodenje", oznaka: "2 vodi" },
    { od: { x: 17.6, y: 12.2 }, do: { x: 33.2, y: 17.4 }, vrsta: "podaja", oznaka: "3" },
  ],
  legenda: [
    "Šestica se spusti med centralna (3 proti 2); centralni branilec z vodenjem privabi vezista in poda osmici med linije.",
    "Bočna branilca visoko in široko – če vezist zapre sredino, podaja v širino in nato v ciljno cono.",
  ],
};

export const VAJA_P352_IZHOD: Vaja = {
  st: 1,
  naslov: "Izhod proti dvema napadalcema – šestica med centralna, 3 proti 2",
  del: "glavni",
  zacetek: "0′",
  konec: "20′",
  cilj: "Proti dvema napadalcema vedno imeti tri v prvi liniji in priti do osmice ali desetke med linijama.",
  kognitivniCilj: "Šestica prepozna dva napadalca in se spusti, preden vratar poda; centralni branilec ve, kdaj voditi in kdaj podati.",
  zacetniPolozaji: "Modri: vratar, 5, 4, 6, 3, 2, 8, 10. Rdeči: 2 napadalca pred centralnima, 3 vezni (eden v sredini, dva ob strani).",
  vloge: "Modri – 6 spust, centralni vodenje in podaja med linije, bočna širina; 8 in 10 med linijama. Rdeči – napadalca pritiskata centralna, vezni zapirajo sredino; po osvojitvi 6 s za gol.",
  prostor: "2 polji 40 × 48 m z velikim golom in ciljno cono 6 m na nasprotnem koncu.",
  igralci: "2 × (vratar + 7 proti 5) = 24 + 2 vratarja; 4 v rotaciji, tretji vratar menja po 2 serijah.",
  oprema: ["2 velika gola", "Stožci za ciljni coni", "Majice", "Žoge pri vratarjih"],
  intervali: "4 × 4 min, 1 min odmora; po 2. seriji menjava vlog (2′ voda).",
  rotacije: "Po vsaki seriji 2 igralca iz rotacije vstopita; po 2 serijah rdeči in modri zamenjajo vlogi.",
  potek: [
    "Vsaka akcija se začne pri vratarju modrih; rdeči napadalca začneta na višini kazenskega prostora.",
    "Serija 1: rdeči napadalca samo zapirata (polaktivno) – poudarek na spustu 6 in širini bočnih.",
    "Serije 2–4: polni pritisk; vezni rdečih smejo skočiti na osmico.",
    "Trener po vsaki seriji vpraša: »Koliko jih je bilo spredaj in koliko nas zadaj?«",
  ],
  pravila: [
    "Točka = žoga pod nadzorom v ciljni coni.",
    "Dvojna točka, če je žoga prišla v ciljno cono prek 8 ali 10 med linijama.",
    "Dolga žoga čez vse ne šteje (proti trem centralnim nima smisla).",
    "Rdeči po osvojitvi 6 s za gol.",
  ],
  poudarki: ["»Dva spredaj – šest dol!«", "»Vodi, dokler te ne napade – nato podaj.«", "Bočna: »visoko in široko, ko gre 6 dol«.", "Ko je ena stran zaprta: »Okrog!« – prek treh zadaj na drugo stran; »Sredina!« – prek šestice."],
  principi: ["N1", "N2", "N3"],
  progresija: ["Rdeči dobijo tretjega igralca v pritisku – spusti se 8 namesto 6.", "Modri 2 dotika razen vodenja centralnega."],
  regresija: ["Rdeči samo 1 napadalec v pritisku.", "Ciljna cona 8 m."],
  napake: [
    { napaka: "6 se spusti, bočna ostaneta nizko – trije v isti liniji brez možnosti naprej.", popravek: "Ob spustu 6 bočna takoj visoko in široko." },
    { napaka: "Centralni branilec poda takoj in ne privabi nikogar.", popravek: "Vodi v prostor, dokler vezist ne izstopi – nato podaja za njim." },
  ],
  abc: {
    A: "Polni pritisk, modri 2 dotika.",
    B: "Osnovna pravila.",
    C: "Rdeči napadalca polaktivna, brez omejitve dotikov.",
  },
  merila: ["Pravilen spust 6 proti dvema napadalcema ≥ 4/5 akcij.", "Uspešni izhodi do ciljne cone ≥ 2/5."],
  povezavaSTekmo: "Nasprotnik z dvema napadalcema: vedno trije zadaj, nato podaja med linije.",
  diagram: dIzhod,
};

// ---------- Vaja 2: v hrbet bočnega vezista ----------
const dHrbet: Diagram = {
  naslov: "Polje 56 × 48 m · modri osvojijo žogo, rdeči bočni vezist je visoko · napad v prostor za njim",
  sirina: 60,
  visina: 52,
  cone: [
    { x: 2, y: 2, s: 56, v: 48 },
    { x: 34, y: 38, s: 24, v: 12, oznaka: "prostor za bočnim vezistom", poudarjena: true },
  ],
  goli: [
    { x: 58, y: 26, navpicen: true, velikost: 7.32 },
    { x: 2, y: 18, navpicen: true, velikost: 3 },
    { x: 2, y: 34, navpicen: true, velikost: 3 },
  ],
  zoge: [{ x: 22.8, y: 26.8 }],
  igralci: [
    { x: 12, y: 18, ekipa: "A", oznaka: "5" },
    { x: 12, y: 34, ekipa: "A", oznaka: "4" },
    { x: 16, y: 45, ekipa: "A", oznaka: "2" },
    { x: 22, y: 26, ekipa: "A", oznaka: "6" },
    { x: 30, y: 16, ekipa: "A", oznaka: "8" },
    { x: 32, y: 21, ekipa: "A", oznaka: "10" },
    { x: 34, y: 45, ekipa: "A", oznaka: "7" },
    { x: 42, y: 24, ekipa: "A", oznaka: "9" },
    { x: 56.5, y: 26, ekipa: "GK" },
    { x: 49, y: 17, ekipa: "B" },
    { x: 49, y: 26, ekipa: "B" },
    { x: 49, y: 35, ekipa: "B" },
    { x: 20, y: 44, ekipa: "B", oznaka: "BV" },
    { x: 26, y: 19, ekipa: "B" },
    { x: 34, y: 27, ekipa: "B" },
    { x: 26, y: 7, ekipa: "B", oznaka: "BV" },
  ],
  puscice: [
    { od: { x: 34.6, y: 45.6 }, do: { x: 46, y: 46 }, vrsta: "tek", oznaka: "7" },
    { od: { x: 22.8, y: 27.2 }, do: { x: 45.4, y: 45.2 }, vrsta: "podaja", oznaka: "v hrbet" },
    { od: { x: 42.6, y: 24.6 }, do: { x: 50, y: 31 }, vrsta: "tek", oznaka: "9" },
    { od: { x: 32.8, y: 21.8 }, do: { x: 43, y: 36 }, vrsta: "tek" },
  ],
  legenda: [
    "Šestica osvoji ali dobi žogo; rdeči bočni vezist (BV) je visoko pri našem bočnem – prva podaja v prostor za njim.",
    "7 napade prostor, 9 veže centralne, 10 pride kot tretji – zaključek v 8 s.",
  ],
};

export const VAJA_P352_HRBET: Vaja = {
  st: 2,
  naslov: "Po osvojitvi v hrbet bočnega vezista – protinapad v 8 sekundah",
  del: "glavni",
  zacetek: "0′",
  konec: "22′",
  cilj: "Po osvojitvi takoj izkoristiti prostor za visokim bočnim vezistom nasprotnika.",
  kognitivniCilj: "Igralec, ki osvoji žogo, najprej pogleda prostor za bočnim vezistom; krilo ve, da je to njegov tek.",
  zacetniPolozaji: "Rdeči napadajo male gole (3 centralni, 2 bočna vezista visoko, 2 vezna); modri branijo v 1-4-3-3 brez dveh centralnih napadalcev rdečih.",
  vloge: "Rdeči – izgradnja z bočnima vezistoma visoko, napad na mala gola. Modri – osvojitev in protinapad na veliki gol: 7 ali 11 v prostor za bočnim vezistom, 9 veže, 10 tretji.",
  prostor: "Polje 56 × 48 m: velik gol z vratarjem rdečih na desni, 2 mala gola na levi; označen prostor za bočnima vezistoma.",
  igralci: "16 na polju (8 modrih proti 7 rdečim + vratar). Ostalih 12 in 2 vratarja na drugem polju igrajo vajo 1 (vratar + 7 proti 5); menjava po 2 serijah.",
  oprema: ["1 velik gol", "2 mala gola", "Stožci za označen prostor", "Majice", "Žoge pri trenerju"],
  intervali: "4 × 4 min, 1 min odmora; nato menjava s postajo.",
  rotacije: "Po 2 serijah ekipi zamenjata s postajo; 7 in 11 menjata stran.",
  potek: [
    "Trener poda žogo rdečemu bočnemu vezistu visoko na naši polovici – rdeči napadajo male gole.",
    "Modri osvojijo žogo: prva podaja v prostor za bočnim vezistom, zaključek v 8 s.",
    "Če osvojitve ni v 10 s, trener ustavi in poda novo žogo.",
    "Po seriji: »Kje je bil prostor, ko smo osvojili žogo?«",
  ],
  pravila: [
    "Gol v 8 s po osvojitvi = 3, kasneje = 1.",
    "Gol po prvi podaji v označen prostor velja dvojno.",
    "Rdeči: gol v mala gola = 1; po izgubi se bočni vezist sme vrniti šele po 2 s (realna zamuda).",
  ],
  poudarki: ["»Za bočnim vezistom!« – prvi pogled po osvojitvi.", "Krilo: »tek že ob osvojitvi, ne po podaji«.", "10: »pridi kot tretji«."],
  principi: ["PN1", "N4", "N6"],
  progresija: ["Bočni vezist se sme vrniti takoj.", "Gol samo v 6 s."],
  regresija: ["Prvi podaji v prostor rdeči ne smejo prestreči (samo teči).", "Gol v 10 s."],
  napake: [
    { napaka: "Po osvojitvi varna podaja nazaj – priložnost mine.", popravek: "Pred osvojitvijo poglej, ali je prostor za bočnim vezistom prazen." },
    { napaka: "Krilo začne teči šele, ko je žoga že podana.", popravek: "Tek ob osvojitvi – žoga pride v prostor, ne v noge." },
  ],
  abc: {
    A: "Bočni vezist se vrne takoj; gol v 6 s.",
    B: "Osnovna pravila.",
    C: "Prva podaja nemotena; gol v 10 s.",
  },
  merila: ["Prve podaje v prostor za bočnim vezistom po osvojitvi (cilj ≥ 50 %).", "Zaključki v 8 s (štej na serijo)."],
  povezavaSTekmo: "Nasprotnik z visokima bočnima vezistoma: po osvojitvi prva podaja v prostor za njima.",
  diagram: dHrbet,
};

// ---------- Vaja 3: pritisk trojka na trojko ----------
const dPritisk: Diagram = {
  naslov: "Polje 56 × 48 m · rdeči izhajajo s tremi centralnimi in šestico · modri pritiskajo trojka na trojko",
  sirina: 60,
  visina: 52,
  cone: [
    { x: 2, y: 2, s: 56, v: 48 },
    { x: 36, y: 2, s: 22, v: 48, oznaka: "cona pritiska", poudarjena: true },
  ],
  goli: [
    { x: 58, y: 26, navpicen: true, velikost: 7.32 },
    { x: 2, y: 16, navpicen: true, velikost: 3 },
    { x: 2, y: 36, navpicen: true, velikost: 3 },
  ],
  zoge: [{ x: 55.2, y: 26.8 }],
  igralci: [
    { x: 56.5, y: 26, ekipa: "GK" },
    { x: 49, y: 16, ekipa: "B" },
    { x: 48, y: 26, ekipa: "B" },
    { x: 49, y: 36, ekipa: "B" },
    { x: 40, y: 26, ekipa: "B" },
    { x: 37, y: 14, ekipa: "B" },
    { x: 37, y: 38, ekipa: "B" },
    { x: 34, y: 5, ekipa: "B", oznaka: "BV" },
    { x: 34, y: 47, ekipa: "B", oznaka: "BV" },
    { x: 44, y: 22, ekipa: "A", oznaka: "9" },
    { x: 42, y: 11, ekipa: "A", oznaka: "11" },
    { x: 42, y: 41, ekipa: "A", oznaka: "7" },
    { x: 32, y: 17, ekipa: "A", oznaka: "8" },
    { x: 29, y: 33, ekipa: "A", oznaka: "10" },
    { x: 27, y: 26, ekipa: "A", oznaka: "6" },
    { x: 22, y: 7, ekipa: "A", oznaka: "3" },
    { x: 22, y: 45, ekipa: "A", oznaka: "2" },
  ],
  puscice: [
    { od: { x: 55.4, y: 27.2 }, do: { x: 49.6, y: 35 }, vrsta: "podaja", oznaka: "sprožilec" },
    { od: { x: 42.6, y: 41.4 }, do: { x: 47.4, y: 37.8 }, vrsta: "tek", oznaka: "od zunaj" },
    { od: { x: 44.4, y: 22.8 }, do: { x: 45.4, y: 29 }, vrsta: "tek", oznaka: "senca" },
    { od: { x: 29.8, y: 33.6 }, do: { x: 35.8, y: 37.2 }, vrsta: "tek", oznaka: "skok" },
    { od: { x: 27.6, y: 26.6 }, do: { x: 33, y: 29 }, vrsta: "tek", oznaka: "kritje" },
    { od: { x: 22.8, y: 45 }, do: { x: 31.4, y: 46.4 }, vrsta: "tek" },
  ],
  legenda: [
    "Podaja vratarja na zunanjega centralnega je sprožilec: krilo od zunaj navznoter, 9 zapre senco na srednjega, 10 skoči na veznega, 6 pokrije.",
    "Bočni branilec (2) pritisne bočnega vezista šele, ko gre žoga nanj – prej ostane v liniji.",
  ],
};

export const VAJA_P352_PRITISK: Vaja = {
  st: 3,
  naslov: "Pritisk trojka na trojko proti izhodu s tremi centralnimi",
  del: "glavni",
  zacetek: "0′",
  konec: "20′",
  cilj: "Pritisniti izhod s tremi centralnimi brez prostega igralca: tri na tri spredaj, skok osmice in kritje šestice.",
  kognitivniCilj: "Igralci prepoznajo sprožilec (podaja na zunanjega centralnega, slab sprejem) in kdo pritisne koga.",
  zacetniPolozaji: "Rdeči: vratar, 3 centralni, šestica, 2 vezna, 2 bočna vezista. Modri: 9, 11, 7 pred centralnimi; 8 in 10 za njimi; 6; bočna nižje.",
  vloge: "9 in krili na tri centralne (krilo od zunaj navznoter), 8 in 10 skočita na vezna, 6 pokrije šestico in prostor za osmico, bočna branilca na bočna vezista ob sprožilcu.",
  prostor: "Polje 56 × 48 m: velik gol rdečih na desni (napadamo ga po osvojitvi), 2 mala gola na levi za rdeče.",
  igralci: "8 modrih proti 8 rdečim + vratar = 17. Preostali (11 + 2 vratarja): postaja z vajo 1, menjava po 2 serijah.",
  oprema: ["1 velik gol", "2 mala gola", "Stožci za cono pritiska", "Majice"],
  intervali: "4 × 4 min, 1 min odmora.",
  rotacije: "Po 2 serijah menjava s postajo; vloge v pritisku po seriji (9 ↔ krilo, 8 ↔ 10).",
  potek: [
    "Vsaka akcija se začne pri vratarju rdečih; rdeči gradijo z vsemi tremi centralnimi.",
    "Serija 1: sprožilec samo podaja na zunanjega centralnega – vsi se premaknejo hkrati.",
    "Serije 2–4: rdeči sami izbirajo (kratko, dolgo, prek bočnega vezista); modri berejo sprožilec.",
    "Trener po seriji: »Kdo je bil prost, ko smo pritisnili, in zakaj?«",
  ],
  pravila: [
    "Osvojitev v coni pritiska in gol v 8 s = 3, drugače gol = 1.",
    "Rdeči: gol v mali gol = 1; podaja v bočnega vezista za našim bočnim = 1 točka.",
    "Bočni branilec sme iz linije šele po sprožilcu.",
  ],
  poudarki: ["»Tri na tri – gor skupaj!«", "Krilo: »od zunaj navznoter – bočni vezist v senci«.", "»Ko gre 8 naprej, 6 pokrije.«"],
  principi: ["O1", "O2", "O4"],
  progresija: ["Rdeči dodajo še enega napadalca (devetko) – naša linija mora stati visoko.", "Gol po osvojitvi samo v 6 s."],
  regresija: ["Rdeči brez enega veznega.", "Rdeči izhajajo vedno kratko."],
  napake: [
    { napaka: "Krilo pritisne zunanjega centralnega od znotraj – podaja na bočnega vezista je prosta.", popravek: "Od zunaj navznoter: senca zapre bočnega vezista." },
    { napaka: "Bočni branilec skoči na bočnega vezista prezgodaj – za njim je prazen prostor.", popravek: "Počakaj na sprožilec; prej ostani v liniji." },
  ],
  abc: {
    A: "Rdeči sami izbirajo izhod; gol po osvojitvi v 6 s.",
    B: "Osnovna pravila.",
    C: "Rdeči izhajajo vedno kratko; trener pove sprožilec.",
  },
  merila: ["Osvojitve v coni pritiska ≥ 2 na serijo.", "Podaje rdečih med linijami ≤ 1 na serijo."],
  povezavaSTekmo: "Nasprotnik gradi s tremi centralnimi: trojka na trojko, skok 8 in kritje 6.",
  diagram: dPritisk,
};

export const P352_VAJE: Vaja[] = [VAJA_P352_IZHOD, VAJA_P352_HRBET, VAJA_P352_PRITISK];
