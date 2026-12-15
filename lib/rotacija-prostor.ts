// Ustvarjanje prostora z rotacijo trojice na strani žoge: vezist (10) – napadalec (9) – bočni branilec (2).
// Eno zaporedje v treh korakih, odločitev branilca in progresija 4 vaj za U-15.
// Lastno besedilo in lastni diagrami. Brez imen igralcev in virov.
// Smer napada: levo → desno; desna stran igrišča je spodaj (2 in 7 spodaj).
import type { Diagram, Vaja } from "./treningi.ts";

export const ROT_IDEJA =
  "Posest sama ni največ, kar lahko ustvarimo – največ je prostor. Prostor nastane, ko se trije igralci na strani žoge (vezist, napadalec, bočni branilec) premaknejo skupaj: blok nasprotnika se mora premakniti, en branilec izstopi, drugi je potegnjen v širino in odpre se čist koridor. Prostor z malo časa je vreden več kot čas brez prostora.";

/** Zaporedje v treh korakih – vedno v tem vrstnem redu, skoraj hkrati. */
export const ROT_ZAPOREDJE: { korak: string; kdo: string; kaj: string; ucinek: string }[] = [
  {
    korak: "1",
    kdo: "Vezist (10 na strani žoge)",
    kaj: "Krene iz globine: se spusti proti žogi ali izstopi v stran.",
    ucinek: "Pokrivalec mu sledi – med linijama se odpre žep.",
  },
  {
    korak: "2",
    kdo: "Napadalec (9)",
    kaj: "V istem trenutku pride kratko v žep ali teče za hrbet – tempira tek v ustvarjeni prostor.",
    ucinek: "Centralni branilec okleva: sledi (izstopi iz linije) ali ostane. Vsaka odločitev pusti prostor.",
  },
  {
    korak: "3",
    kdo: "Bočni branilec (2)",
    kaj: "Medtem gre naprej: daje širino ali pozno preklopi (zunanji tek mimo krila).",
    ucinek: "Raztegne bočnega branilca nasprotnika – 2 proti 1 na krilu; prispe kot dodaten igralec in zaključi napad.",
  },
];

/** Racionalna odločitev igralca z žogo glede na odziv branilca. */
export const ROT_ODLOCITEV: { ce: string; potem: string }[] = [
  { ce: "Pokrivalec sledi vezistu, žep je prazen", potem: "Podaja v žep devetki, ki pride kratko – sprejem obrnjen ali odložitev vezistu." },
  { ce: "Centralni branilec sledi devetki iz linije", potem: "Podaja v rupo za njim – napade jo krilo (7) ali vezist iz drugega vala." },
  { ce: "Centralni branilec ostane v liniji", potem: "Devetka je prosta v žepu: sprejem obrnjen, nato podaja v širino ali za linijo." },
  { ce: "Bočni branilec nasprotnika gre za krilom noter", potem: "Koridor v širini je čist – podaja bočnemu (2), predložek ali povratna podaja v kazenski prostor." },
  { ce: "Nihče ne sledi", potem: "Vezist je prost pod žogo – sprejem obrnjen in menjava strani ali nov poskus zaporedja." },
];

export const ROT_PRAVILA: [string, string][] = [
  ["Eden vleče, drugi napade.", "Tek, ki izprazni prostor, je vreden samo, če ga drugi igralec napade."],
  ["Eden izstopi, drugi v širino.", "Ko en branilec izstopi in je drugi potegnjen v širino, se odpre čist koridor – vanj gre podaja."],
  ["Prisili obrambo, da se odloči.", "Napadi rupo, ki jo branilec pusti za sabo – ne igralca, ki je vlekel."],
  ["Prostor z malo časa zmaga.", "Sprejem v smeri igre, odločitev v 1–2 dotikih; prostor se zapre v 2 sekundah."],
  ["Rotiraj skupaj.", "Vezist, napadalec in bočni se premaknejo skoraj hkrati; 6 in centralni branilec varujeta za žogo."],
];

export const ROT_U15: string[] = [
  "Najprej zaporedje v hoji in tempu, šele nato z nasprotnikom – vrstni red 1-2-3 mora biti avtomatiziran.",
  "Po akciji vprašanje namesto razlage: »Kdo je vlekel? Kdo je napadel prostor? Kaj je naredil branilec?«",
  "Bočni gre naprej le, ko 6 in centralni branilec pokrivata prostor za njim (zaščita ob izgubi).",
  "Merilo je število podaj v prostor, ki ga je izpraznil soigralec – ne število tekov.",
  "Vaji 1–2 na MD-3 ali MD-4, vaja 3 na MD-3, vaja 4 kot igralna oblika; na MD-1 le hoja skozi zaporedje.",
  "Predložki iz vaj: udarci z glavo štejejo v omejitev ~16 na igralca na trening.",
];

/** Umestitev v priprave in pomlad. */
export const ROT_NACRT: { kdaj: string; vaje: string; raven: string; doza: string }[] = [
  { kdaj: "T5 (8.–14. 2.) · MD-3", vaje: "Vaja 1 + vaja 2", raven: "C", doza: "Vaja 1: 3 × 4′ · vaja 2: 3 × 4′ / 1,5′" },
  { kdaj: "T6 (15.–21. 2.) · razbremenitev", vaje: "Samo vaja 1", raven: "C → B", doza: "2 × 4′ (hoja → tempo), brez šprinta" },
  { kdaj: "T7 (22.–28. 2.) · MD-3", vaje: "Vaja 2 + vaja 3", raven: "B", doza: "3 × 4′ + 4 × 4′ / 1,5′" },
  { kdaj: "T8 (1.–7. 3.) · MD-3", vaje: "Vaja 3 + vaja 4", raven: "A", doza: "3 × 4′ + 2 × 8′" },
  { kdaj: "Pomlad · MD-3", vaje: "Vaja 4 (vaja 3 kratko na MD-2)", raven: "A", doza: "2 × 8′ · MD-2: 2 × 3′" },
];

// ---------- Vaja 1: zaporedje 1-2-3 v sektorju ----------
const dSektor: Diagram = {
  naslov: "Desni sektor zadnje tretjine ~42 × 36 m · 6 podaja, 10 – 9 – 2 (+ 7) proti 3 polaktivnim branilcem in vratarju",
  sirina: 46,
  visina: 40,
  cone: [{ x: 2, y: 2, s: 42, v: 36 }],
  goli: [{ x: 44, y: 12, navpicen: true, velikost: 6 }],
  zoge: [{ x: 8.9, y: 14.9 }],
  igralci: [
    { x: 8, y: 14, ekipa: "A", oznaka: "6" },
    { x: 20, y: 23, ekipa: "A", oznaka: "10" },
    { x: 30, y: 11, ekipa: "A", oznaka: "9" },
    { x: 31, y: 34, ekipa: "A", oznaka: "7" },
    { x: 13, y: 34, ekipa: "A", oznaka: "2" },
    { x: 23, y: 26, ekipa: "B" },
    { x: 37, y: 10, ekipa: "B" },
    { x: 37, y: 27, ekipa: "B" },
    { x: 42.5, y: 12, ekipa: "GK" },
  ],
  puscice: [
    { od: { x: 19.4, y: 23.6 }, do: { x: 15, y: 28 }, vrsta: "tek", oznaka: "1 · 10 se spusti" },
    { od: { x: 29.4, y: 11.8 }, do: { x: 25, y: 17 }, vrsta: "tek", oznaka: "2 · 9 v žep" },
    { od: { x: 13.8, y: 34.4 }, do: { x: 40, y: 36.4 }, vrsta: "tek", oznaka: "3 · 2 v širino" },
    { od: { x: 30.6, y: 33.2 }, do: { x: 29, y: 28 }, vrsta: "tek", oznaka: "7 noter" },
    { od: { x: 8.8, y: 14.4 }, do: { x: 24.2, y: 16.8 }, vrsta: "podaja" },
  ],
  legenda: [
    "Spodaj je desna stran igrišča; zgoraj je sredina (gol na desni)",
    "1 → 2 → 3 skoraj hkrati: 10 potegne pokrivalca, 9 pride v žep, 2 gre v širino, ko 7 vzame bočnega noter",
    "Rdeči polaktivni (sledijo, ne odvzemajo); zaključek: predložek 2 ali strel 9",
  ],
};

export const VAJA_ROT_1: Vaja = {
  st: 1,
  naslov: "Zaporedje 1-2-3 v sektorju (vezist – napadalec – bočni)",
  del: "glavni",
  zacetek: "0′",
  konec: "15′",
  cilj: "Avtomatizirati vrstni red in časovno usklajenost treh tekov na strani žoge ter zaključek.",
  kognitivniCilj: "Vsak igralec ve, kdaj je na vrsti: 10 krene ob podaji 6, 9 ob gibanju pokrivalca, 2 ob gibanju krila noter.",
  zacetniPolozaji: "6 z žogo na robu sektorja; 10 v polprostoru, 9 med centralnima branilcema, 7 na črti, 2 globoko na črti.",
  vloge: "6 podajalec; 10 vleče; 9 napade žep ali rupo; 7 vzame bočnega noter; 2 daje širino in zaključi s predložkom.",
  prostor: "Desni in zrcalno levi sektor zadnje tretjine ~42 × 36 m z velikim golom.",
  igralci: "4 sektorji (2 na vsaki polovici, desni in levi): na vsakem 6 napadalcev v vrsti za 5 vlog + 3 branilci; vratarji v golih. 36 = 4 × 9.",
  oprema: ["2 velika gola", "Stožci za sektorje", "10 žog na sektor", "Majice"],
  intervali: "3 × 4 min, 1 min odmora; akcija največ 10 s.",
  rotacije: "Napadalci rotirajo po vlogah 6 → 10 → 9 → 7 → 2 → v vrsto; branilci se zamenjajo z napadalci po vsaki seriji.",
  potek: [
    "Hoja skozi zaporedje 1 min brez branilcev: 6 poda, 10 se spusti, 9 pride v žep, 7 noter, 2 v širino.",
    "Branilci polaktivno: pokrivalec sledi 10, centralni branilec odloča (sledi ali ostane), bočni sledi 7.",
    "6 igra v žep devetki ali v rupo, nato zaključek s predložkom 2 ali strelom.",
    "Trener po vsaki 3. akciji vpraša: »Kdo je vlekel, kdo je napadel prostor?«",
  ],
  pravila: [
    "Akcija šteje, če je zadnja podaja šla v prostor, ki ga je izpraznil soigralec.",
    "Največ 2 dotika za 9 in 10.",
    "Branilci v prvi seriji ne odvzemajo, v tretji pa smejo odvzeti.",
  ],
  poudarki: ["»1-2-3 skupaj!«", "»Ne igraj tistemu, ki vleče – igraj v prostor za njim.«", "2: »pozno, a hitro« – tek začni, ko 7 vzame bočnega noter."],
  principi: ["N2", "N4", "N5", "N6"],
  progresija: ["Branilci polno aktivni (vaja 2).", "Pred zaporedjem menjava strani prek 6 – zaporedje na levi (8 – 9 – 3)."],
  regresija: ["Brez branilcev, samo hoja in tempo.", "Le koraka 1 in 2 (brez bočnega)."],
  napake: [
    { napaka: "Trije teki ob različnih časih – prvi prostor se zapre, preden pride drugi.", popravek: "Začetni signal je podaja 6; 9 in 2 sta takoj za 10 (manj kot 1 s)." },
    { napaka: "2 gre prezgodaj in stoji na črti brez prostora.", popravek: "Tek začni šele, ko 7 krene noter in bočni sledi." },
  ],
  abc: {
    A: "Branilci aktivni, zaključek v 8 s.",
    B: "Branilci polaktivni, 2 dotika.",
    C: "Hoja → tempo, trener poimenuje odločitev branilca.",
  },
  merila: ["Pravilen vrstni red 1-2-3 (cilj ≥ 8 od 10 akcij).", "Zadnja podaja v izpraznjen prostor (da/ne)."],
  povezavaSTekmo: "Ista trojica na desni (10 – 9 – 2) in zrcalno na levi (8 – 9 – 3) na tekmi.",
  diagram: dSektor,
};

// ---------- Vaja 2: odločitev branilca – sledi ali ostane ----------
const dOdlocitev: Diagram = {
  naslov: "Desni sektor ~42 × 36 m · 5 modrih proti 4 rdečim + vratar · 2 mala gola za protinapad",
  sirina: 46,
  visina: 40,
  cone: [{ x: 2, y: 2, s: 42, v: 36 }],
  goli: [
    { x: 44, y: 12, navpicen: true, velikost: 6 },
    { x: 2, y: 9, navpicen: true, velikost: 2 },
    { x: 2, y: 31, navpicen: true, velikost: 2 },
  ],
  zoge: [{ x: 8.9, y: 20.9 }],
  igralci: [
    { x: 8, y: 20, ekipa: "A", oznaka: "6" },
    { x: 19, y: 25, ekipa: "A", oznaka: "10" },
    { x: 30, y: 12, ekipa: "A", oznaka: "9" },
    { x: 31, y: 34, ekipa: "A", oznaka: "7" },
    { x: 13, y: 35, ekipa: "A", oznaka: "2" },
    { x: 22, y: 28, ekipa: "B" },
    { x: 37, y: 6, ekipa: "B" },
    { x: 37, y: 15, ekipa: "B" },
    { x: 37, y: 28, ekipa: "B" },
    { x: 42.5, y: 12, ekipa: "GK" },
  ],
  puscice: [
    { od: { x: 29.4, y: 12.6 }, do: { x: 25, y: 16 }, vrsta: "tek", oznaka: "9 kratko" },
    { od: { x: 36.4, y: 15.4 }, do: { x: 31, y: 18 }, vrsta: "tek", oznaka: "sledi?" },
    { od: { x: 31.4, y: 33.2 }, do: { x: 37.5, y: 20 }, vrsta: "tek", oznaka: "7 v rupo" },
    { od: { x: 8.8, y: 20.2 }, do: { x: 36.6, y: 19.6 }, vrsta: "podaja" },
  ],
  legenda: [
    "Centralni branilec sledi devetki → podaja v rupo za njim (7 ali 10 iz drugega vala)",
    "Centralni branilec ostane → 9 sprejme obrnjen v žepu; bočni sledi 7 noter → koridor za 2 v širini",
    "Rdeči po osvojitvi napadajo 2 mala gola (8 s); modri takoj protipritisk",
  ],
};

export const VAJA_ROT_2: Vaja = {
  st: 2,
  naslov: "Sledi ali ostane? – 5 proti 4 + vratar, napad rupe",
  del: "glavni",
  zacetek: "0′",
  konec: "18′",
  cilj: "Prebrati odziv branilcev na zaporedje 1-2-3 in izbrati racionalno rešitev: žep, rupa ali koridor v širini.",
  kognitivniCilj: "Igralec z žogo pred podajo preveri dva branilca (pokrivalca 10 in centralnega branilca) in igra tja, kamor ga odločitev branilca usmeri.",
  zacetniPolozaji: "Kot pri vaji 1; rdeči: pokrivalec 10, 2 centralna branilca, bočni branilec + vratar.",
  vloge: "Modri: 6, 10, 9, 7, 2. Rdeči branijo polno, po osvojitvi napadajo mala gola.",
  prostor: "Sektor ~42 × 36 m z velikim golom; 2 mala gola na vstopni črti.",
  igralci: "4 sektorji po 9 (5 modrih + 4 rdeči) = 36; 3 vratarji v velikih golih, v četrtem sektorju namesto velikega gola točka za vodenje čez gol črto.",
  oprema: ["Veliki goli", "8 malih golov", "Stožci", "Majice", "Žoge pri 6"],
  intervali: "3 × 4 min, 1,5 min odmora; akcija največ 12 s.",
  rotacije: "Po vsaki seriji zamenjata vlogi modri in rdeči; modri rotirajo položaje znotraj trojice.",
  potek: [
    "6 začne; trojica izvede zaporedje 1-2-3.",
    "Rdeči odločajo prosto – modri berejo in igrajo v žep, v rupo ali v širino (tabela odločitev).",
    "Zaključek na velik gol; ob izgubi rdeči v protinapad na mala gola.",
  ],
  pravila: [
    "Gol po podaji v rupo ali v izpraznjen žep = 2 točki; ostali goli = 1.",
    "Pod pritiskom brez driblinga: povratna, širina, globina ali dvojna podaja.",
    "Prepovedan položaj velja od zadnjega branilca.",
  ],
  poudarki: ["»Kaj je naredil branilec?« – pogled pred podajo.", "»Napadi rupo, ki jo pusti za sabo!«", "Prostor z malo časa: 1–2 dotika."],
  principi: ["N2", "N3", "N4", "N6", "PO2"],
  progresija: ["Rdečim dodaj 5. igralca (pokrivalec 6) – 5 proti 5.", "Zaključek v 8 s."],
  regresija: ["Trener rdečemu centralnemu branilcu pred akcijo skrivaj pove: sledi ali ostane."],
  napake: [
    { napaka: "Podaja v noge igralcu, ki je vlekel – branilec je z njim.", popravek: "Pred podajo poglej, kje je nastala rupa, in igraj tja." },
    { napaka: "Rupa nastane, a nihče je ne napade.", popravek: "Krilo ali vezist drugega vala teče ob prvem znaku, da branilec izstopi." },
  ],
  abc: {
    A: "5 proti 5, zaključek v 8 s.",
    B: "5 proti 4 + vratar, polna obramba.",
    C: "5 proti 3 (brez drugega centralnega branilca), prosti dotiki.",
  },
  merila: ["Pravilna odločitev glede na branilca (cilj ≥ 60 % akcij).", "Goli po rupi ali žepu / vsi goli.", "Protinapadi rdečih (manj kot 2 na serijo)."],
  povezavaSTekmo: "Na tekmi preverimo, ali je podaja šla v prostor, ki ga je pustil branilec – merilo enako kot v vaji.",
  diagram: dOdlocitev,
};

// ---------- Vaja 3: 7 proti 6 + vratar na polovici ----------
const dRotacija: Diagram = {
  naslov: "Polovica igrišča ~50 × 45 m · 7 modrih proti 6 rdečim + vratar · 2 mala gola na sredini za protinapad",
  sirina: 54,
  visina: 49,
  cone: [{ x: 2, y: 2, s: 50, v: 45 }],
  goli: [
    { x: 52, y: 24.5, navpicen: true, velikost: 6 },
    { x: 2, y: 12, navpicen: true, velikost: 2 },
    { x: 2, y: 37, navpicen: true, velikost: 2 },
  ],
  zoge: [{ x: 16.4, y: 23.3 }],
  igralci: [
    { x: 8, y: 30, ekipa: "A", oznaka: "5" },
    { x: 15, y: 22, ekipa: "A", oznaka: "6" },
    { x: 26, y: 13, ekipa: "A", oznaka: "8" },
    { x: 29, y: 31, ekipa: "A", oznaka: "10" },
    { x: 40, y: 24, ekipa: "A", oznaka: "9" },
    { x: 18, y: 42, ekipa: "A", oznaka: "2" },
    { x: 37, y: 44, ekipa: "A", oznaka: "7" },
    { x: 50, y: 24.5, ekipa: "GK" },
    { x: 44, y: 10, ekipa: "B" },
    { x: 44, y: 20, ekipa: "B" },
    { x: 44, y: 29, ekipa: "B" },
    { x: 44, y: 39, ekipa: "B" },
    { x: 32, y: 17, ekipa: "B" },
    { x: 32, y: 34, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 28.4, y: 31.8 }, do: { x: 24, y: 37 }, vrsta: "tek", oznaka: "1 · 10 se spusti" },
    { od: { x: 39.4, y: 25 }, do: { x: 34, y: 30 }, vrsta: "tek", oznaka: "2 · 9 v žep" },
    { od: { x: 18.8, y: 42.4 }, do: { x: 41, y: 35 }, vrsta: "tek", oznaka: "3 · 2 v rupo" },
    { od: { x: 17, y: 22.4 }, do: { x: 33.4, y: 29.2 }, vrsta: "podaja" },
  ],
  legenda: [
    "Modri napadajo velik gol (desno). Rdeči: 4 branilci + 2 vezna, ki osebno pokrivata 8 in 10",
    "6 ima žogo; 10 se spusti in potegne pokrivalca → 9 sprejme v žepu → 2 napade rupo med bočnim in centralnim branilcem",
    "Zaporedje izvede trojica na strani žoge: desno 10 – 9 – 2, levo 8 – 9 – 3",
    "Rdeči po osvojitvi napadajo 2 mala gola na sredinski črti (8 s)",
  ],
};

export const VAJA_ROTACIJA: Vaja = {
  st: 3,
  naslov: "Rotiraj skupaj: 7 proti 6 + vratar na obeh straneh",
  del: "glavni",
  zacetek: "0′",
  konec: "22′",
  cilj: "Zaporedje 1-2-3 izvesti na strani žoge – desno ali levo – in po menjavi strani ponoviti na drugi strani.",
  kognitivniCilj: "Igralci sami izberejo stran glede na to, kam se blok premakne, in prepoznajo, kateri branilec je zapustil položaj.",
  zacetniPolozaji: "Akcija se začne pri centralnem branilcu (5) ali šestici; rdeči v obrambni liniji 4 in z dvema veznima, ki pokrivata 8 in 10.",
  vloge: "Trojica na strani žoge (10 – 9 – 2 ali 8 – 9 – 3) izvede zaporedje; 7 ali 11 drži širino ali vzame bočnega noter; 6 in 5 varujeta za žogo.",
  prostor: "Polovica igrišča ~50 × 45 m, velik gol z vratarjem, 2 mala gola na sredinski črti.",
  igralci: "2 polji: na vsakem 7 modrih (5, 6, 8, 10, 9, 2, 7) proti 4 branilcem + 2 veznima + vratar (14). Ostalih 8: rondo 6 proti 2 ob strani, menjava po seriji. Tretji vratar s trenerjem vratarjev.",
  oprema: ["2 velika gola", "4 mali goli", "Majice v 2 barvah", "Žoge pri začetnem igralcu"],
  intervali: "4 serije × 4 min, 1,5 min odmora s kratko korekcijo.",
  rotacije: "Po 2 serijah modri in rdeči zamenjajo vlogi; rondo skupina vstopi po vsaki seriji namesto ene četverice.",
  potek: [
    "Akcija se začne s podajo 5 ali 6; trojica na strani žoge izvede zaporedje 1-2-3.",
    "Če se blok premakne na našo stran, menjava strani prek 6 – zaporedje na drugi strani (8 – 9 – 3).",
    "Podaja gre v žep, v rupo ali v koridor v širini; sledi zaključek na velik gol.",
    "Ob izgubi rdeči napadajo mala gola (8 s), modri takoj protipritisk.",
  ],
  pravila: [
    "Gol po podaji v prostor, ki ga je izpraznil soigralec = 2 točki; tak gol po menjavi strani = 3 točke.",
    "Rdeča vezna osebno pokrivata 8 in 10 (to ustvari vlečni učinek).",
    "Največ 2 dotika na sredini igrišča (pod pritiskom brez driblinga).",
  ],
  poudarki: [
    "»Rotiraj skupaj!« – trije se premaknejo, struktura ostane.",
    "»Eden izstopi, drugi v širino« – koridor ostane odprt.",
    "»Kdo je zapustil položaj?« – pogled pred podajo.",
  ],
  principi: ["N2", "N3", "N4", "N5", "N6"],
  progresija: ["Rdeči branijo consko (brez osebnega pokrivanja) – iskanje vrzeli med conami.", "Dodaj rdečega tretjega veznega (7 proti 7)."],
  regresija: ["Rdeči le 3 branilci in 1 vezni.", "Zaporedje samo na desni strani."],
  napake: [
    { napaka: "Vsi trije tečejo proti žogi – prostor ostane zaprt.", popravek: "Eden vleče proti žogi, drugi napade prostor stran od žoge, tretji v širino." },
    { napaka: "Ob izgubi sta 2 in 10 visoko, za žogo ni nikogar.", popravek: "6 in 5 ostaneta pod žogo; bočni na drugi strani se pomakne noter." },
  ],
  abc: {
    A: "Brez določene strani – igralci sami izberejo; 2 dotika povsod.",
    B: "Trener določi stran, rdeči igrajo polno.",
    C: "Samo desna stran, rdeči na pol hitrosti prvi 2 seriji.",
  },
  merila: ["Podaje v izpraznjen prostor na serijo (cilj ≥ 3 na polje).", "Zaključki po zaporedju / vsi napadi.", "Izgube žoge med rotacijo (cilj: manj kot podaj v prostor)."],
  povezavaSTekmo: "Proti ekipi, ki osebno pokriva naše vezne, ista trojica na strani žoge ustvari prostor med linijami in za bočnim branilcem.",
  diagram: dRotacija,
};

// ---------- Vaja 4: igralna oblika 10 proti 10 ----------
const dIgra: Diagram = {
  naslov: "2/3 igrišča ~70 × 50 m · 1-4-3-3 (modri) proti bloku 1-4-4-2 (rdeči) · bonus za gol po zaporedju",
  sirina: 74,
  visina: 54,
  cone: [
    { x: 2, y: 2, s: 70, v: 50 },
    { x: 50, y: 2, s: 22, v: 50, oznaka: "zadnja tretjina", poudarjena: true },
  ],
  goli: [
    { x: 72, y: 27, navpicen: true, velikost: 6 },
    { x: 2, y: 27, navpicen: true, velikost: 6 },
  ],
  zoge: [{ x: 26.9, y: 27.9 }],
  igralci: [
    { x: 4, y: 27, ekipa: "GK" },
    { x: 14, y: 20, ekipa: "A", oznaka: "4" },
    { x: 14, y: 34, ekipa: "A", oznaka: "5" },
    { x: 22, y: 7, ekipa: "A", oznaka: "3" },
    { x: 22, y: 47, ekipa: "A", oznaka: "2" },
    { x: 26, y: 27, ekipa: "A", oznaka: "6" },
    { x: 37, y: 17, ekipa: "A", oznaka: "8" },
    { x: 39, y: 36, ekipa: "A", oznaka: "10" },
    { x: 55, y: 8, ekipa: "A", oznaka: "11" },
    { x: 56, y: 27, ekipa: "A", oznaka: "9" },
    { x: 54, y: 47, ekipa: "A", oznaka: "7" },
    { x: 70, y: 27, ekipa: "GK" },
    { x: 63, y: 11, ekipa: "B" },
    { x: 63, y: 22, ekipa: "B" },
    { x: 63, y: 32, ekipa: "B" },
    { x: 63, y: 43, ekipa: "B" },
    { x: 47, y: 12, ekipa: "B" },
    { x: 47, y: 22, ekipa: "B" },
    { x: 46, y: 32, ekipa: "B" },
    { x: 47, y: 42, ekipa: "B" },
    { x: 33, y: 22, ekipa: "B" },
    { x: 33, y: 32, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 38.4, y: 36.8 }, do: { x: 34, y: 41 }, vrsta: "tek", oznaka: "1" },
    { od: { x: 55.4, y: 27.8 }, do: { x: 52, y: 36 }, vrsta: "tek", oznaka: "2" },
    { od: { x: 22.8, y: 47.4 }, do: { x: 58, y: 50.5 }, vrsta: "tek", oznaka: "3" },
    { od: { x: 53.6, y: 46.2 }, do: { x: 57, y: 39 }, vrsta: "tek" },
  ],
  legenda: [
    "Zaporedje 1-2-3 na desni: 10 se spusti, 9 v žep, 2 v širino (7 noter); zrcalno na levi 8 – 9 – 3",
    "Gol po podaji v izpraznjen prostor v zadnji tretjini = 2 gola",
    "Rdeči branijo v bloku 1-4-4-2; vezna pokrivata 8 in 10 v svoji coni",
  ],
};

export const VAJA_ROT_4: Vaja = {
  st: 4,
  naslov: "Igralna oblika 10 proti 10: rotiraj skupaj proti bloku",
  del: "glavni",
  zacetek: "0′",
  konec: "20′",
  cilj: "Prenos zaporedja 1-2-3 v igro proti organiziranemu bloku, z obema smerema in prehodi.",
  kognitivniCilj: "Igralci sami prepoznajo trenutek za zaporedje (blok se premakne na našo stran) in izberejo stran.",
  zacetniPolozaji: "Modri v 1-4-3-3, rdeči v bloku 1-4-4-2 (ali v sistemu naslednjega nasprotnika); igra se začne pri modrem vratarju.",
  vloge: "Trojica na strani žoge izvede zaporedje; nasprotna trojica pripravljena na menjavo strani; 6 in centralna branilca zaščita.",
  prostor: "2/3 igrišča ~70 × 50 m, 2 velika gola z vratarjema.",
  igralci: "3 ekipe po 12: dve igrata 10 proti 10 + vratarja (2 menjavi na ekipo), tretja aktivni počitek (rondo 6 proti 2, 2 mreži) – menjava vsakih 8 min.",
  oprema: ["2 velika gola", "Majice v 3 barvah", "Stožci za zadnjo tretjino", "Žoge pri golih"],
  intervali: "3 tekme × 8 min (vsaka ekipa 2), 2 min odmora.",
  rotacije: "Vsaka ekipa igra 2 tekmi; vsak igralec vsaj pol tekme na položaju v trojici (10, 9, 2 ali 8, 9, 3).",
  potek: [
    "Prosta igra; rdeči branijo v bloku in po osvojitvi napadajo.",
    "Trener šteje zaporedja 1-2-3 v zadnji tretjini in gole po podaji v izpraznjen prostor.",
    "V odmoru 30 s: »Kje je nastal prostor? Kdo ga je napadel?«",
  ],
  pravila: [
    "Gol po podaji v izpraznjen prostor v zadnji tretjini = 2 gola.",
    "Prepovedan položaj v zadnji tretjini velja.",
    "Brez omejitve dotikov – racionalnost: pod pritiskom brez driblinga.",
  ],
  poudarki: ["»Rotiraj skupaj – teren se odpre.«", "»Prostor z malo časa zmaga.«", "Ob izgubi takoj protipritisk (PO2) – 6 in branilca pod žogo."],
  principi: ["N2", "N4", "N5", "N6", "PO2"],
  progresija: ["Rdeči posnemajo sistem naslednjega nasprotnika.", "Bonus samo, če je zaključek v 10 s po začetku zaporedja."],
  regresija: ["8 proti 8 na polovici igrišča.", "Rdeči brez visokega pritiska (blok v svoji polovici)."],
  napake: [
    { napaka: "Zaporedje vedno na isti strani – nasprotnik ga predvidi.", popravek: "Pred zaporedjem en pogled na drugo stran; če se blok premakne, menjaj stran." },
    { napaka: "Po zaporedju ni zaključka – podaja nazaj.", popravek: "Ko je prostor, igraj naprej v 1–2 dotikih; dolgo zadrževanje zapre prostor." },
  ],
  abc: {
    A: "Brez omejitve, bonus le v 10 s.",
    B: "Bonus za vsak gol po zaporedju.",
    C: "Trener z žvižgom napove zaporedje na določeni strani.",
  },
  merila: ["Zaporedja 1-2-3 v zadnji tretjini na tekmo (cilj ≥ 4).", "Goli po zaporedju / vsi goli.", "Protinapadi nasprotnika po izgubi med zaporedjem."],
  povezavaSTekmo: "Igralna oblika je tekma v malem: isto merilo štejemo na naslednji tekmi (zaporedja v zadnji tretjini, goli po prostoru).",
  diagram: dIgra,
};

export const ROT_VAJE: Vaja[] = [VAJA_ROT_1, VAJA_ROT_2, VAJA_ROTACIJA, VAJA_ROT_4];
