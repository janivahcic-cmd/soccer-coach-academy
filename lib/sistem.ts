// Enoten razvojni sistem NK Ljubljana U-15.
// MASTER PROMPT 4.1 je glavni sistem, MATCH ANALYSIS 4.1 je njegov
// specializirani analitični modul. Vsebina je ena sama "resnica" za
// strani v aplikaciji in za prompt dokumente v mapi /prompts.

export const VERZIJA = "4.1";
export const EKIPA = "NK Ljubljana U-15";
/** Ime strani (navigacija, naslovi zavihkov, artifakt). */
export const IME_STRANI = "U-15 Jani Vahčič";

export type Podrocje = {
  id: string;
  naslov: string;
  opis: string;
};

/** Kontekst ekipe iz MASTER PROMPTA 4.1. */
export const kontekst: { oznaka: string; vrednost: string }[] = [
  { oznaka: "Klub", vrednost: "NK Ljubljana" },
  { oznaka: "Kategorija", vrednost: "U-15" },
  { oznaka: "Primarni sistem", vrednost: "1-4-3-3" },
  { oznaka: "Sekundarni sistem", vrednost: "1-4-3-1-2" },
  { oznaka: "Model igre", vrednost: "Sodoben pozicijski nogomet" },
  { oznaka: "Vzorčni modeli", vrednost: "Barcelona, Ajax, Manchester City, Sporting CP Academy" },
];

/** Temeljno načelo: veriga, ki jo mora povezati vsako strokovno delo. */
export const temeljnoNacelo = [
  "Analiza igre",
  "Identifikacija problema",
  "Možni vzroki",
  "Razvojna prioriteta",
  "Trening",
  "Prenos v tekmo",
  "Evalvacija",
  "Prilagoditev",
];

/** 10 poglavij MASTER PROMPTA 4.1. */
export const masterPodrocja: Podrocje[] = [
  { id: "game-model", naslov: "1. Game Model", opis: "Organizacija napada in obrambe, oba prehoda, pozicijska igra, širina in globina, številčna prednost, pressing in protinapad, povezanost linij." },
  { id: "match-analysis", naslov: "2. Match Analysis", opis: "Štiri faze igre: kaj je delovalo, kaj ne, zakaj, kateri principi manjkajo, kaj izboljšati in kako v trening. Domnev ne predstavljamo kot dejstev." },
  { id: "training-design", naslov: "3. Training Design", opis: "90-minutni trening po dejanskih potrebah ekipe; vsaka vaja ima 10 obveznih elementov (cilj, prostor, igralci, oprema, potek, pravila, poudarki, principi, progresija/regresija, povezava s tekmo)." },
  { id: "idp", naslov: "4. Individual Player Development", opis: "Tehnika, taktično razumevanje, zaznavanje, scanning, orientacija telesa, prvi dotik, odločanje, hitrost izvedbe, motorika, psihosocialne kompetence." },
  { id: "performance-system", naslov: "5. Elite Team & Player Performance System", opis: "12 razvojnih področij od Motor Development do Team Culture; tedenski Performance Dashboard." },
  { id: "quality-control", naslov: "6. Training Quality Control", opis: "Povezanost s ciljem, reprezentativnost, intenzivnost, aktivni čas, ponovitve, kakovost odločanja, individualna vključenost, prenos v tekmo." },
  { id: "diagrami", naslov: "7. Taktični diagrami", opis: "Profesionalni diagram za vsako zahtevnejšo vajo – igrišče, igralci, stožci, žoge, gibanja, podaje, cone, številčne prednosti, legenda." },
  { id: "kriticnost", naslov: "8. Kritično strokovno delo", opis: "Brez avtomatičnega strinjanja in praznih pohval: zakaj ne, argumenti, boljša rešitev, pričakovani učinek." },
  { id: "cikel", naslov: "9. Razvojni cikel", opis: "OBSERVE → DIAGNOSE → PRIORITIZE → DESIGN → COACH → EVALUATE → ADAPT." },
  { id: "standard", naslov: "10. Končni standard", opis: "Strokovno utemeljeno, taktično smiselno, praktično izvedljivo, prilagojeno U-15, jasno strukturirano, vizualno profesionalno." },
];

export type KorakAnalize = {
  st: number;
  naslov: string;
  kljucnaVprasanja: string[];
  /** Kode principov Game Modela, po katerih korak ocenjuje igro. */
  principi?: string[];
};

/** Koraki modula MATCH ANALYSIS 4.1 (analiza in diagnoza igre). */
export const korakiAnalize: KorakAnalize[] = [
  {
    st: 1,
    naslov: "Igra v posesti",
    principi: ["N1", "N2", "N3", "N4", "N5", "N6", "N7", "N8"],
    kljucnaVprasanja: [
      "Kako gradimo napad iz prve tretjine in ali premagamo prvo linijo pritiska?",
      "Ali ustvarjamo širino, globino in igralce med linijami?",
      "Kako pridemo v zadnjo tretjino in koliko kakovostnih priložnosti ustvarimo?",
    ],
  },
  {
    st: 2,
    naslov: "Igra brez posesti",
    principi: ["O1", "O2", "O3", "O4", "O5", "O6"],
    kljucnaVprasanja: [
      "Kje in kdaj sprožimo pritisk ter ali je ekipa pri tem povezana?",
      "Kako zapiramo sredino, prostor za obrambno linijo in strani?",
      "Kako branimo kazenski prostor in predložke?",
    ],
  },
  {
    st: 3,
    naslov: "Prehod iz obrambe v napad",
    principi: ["PN1", "PN2", "PN3", "PN4"],
    kljucnaVprasanja: [
      "Ali po osvojeni žogi prvi pogled usmerimo naprej?",
      "Kdaj izberemo hiter protinapad in kdaj zavarovanje posesti?",
      "Koliko igralcev se vključi v napad v prvih sekundah?",
    ],
  },
  {
    st: 4,
    naslov: "Prehod iz napada v obrambo",
    principi: ["PO1", "PO2", "PO3"],
    kljucnaVprasanja: [
      "Kako hitro reagiramo po izgubi žoge (protipritisk ali umik)?",
      "Ali imamo pred izgubo žoge pripravljeno zavarovanje?",
      "Kje nasprotnik najpogosteje pride v nevarne protinapade?",
    ],
  },
  {
    st: 5,
    naslov: "Identifikacija ključnih problemov",
    kljucnaVprasanja: [
      "Kateri 2–3 problemi so najbolj vplivali na igro in katere principe Game Modela kršijo (koda)?",
      "V kateri fazi in v katerem prostoru se ponavljajo?",
      "Ali gre za vzorec ali za posamezen dogodek?",
    ],
  },
  {
    st: 6,
    naslov: "Analiza možnih vzrokov",
    kljucnaVprasanja: [
      "Je vzrok taktični, tehnični, fizični, psihološki ali komunikacijski?",
      "Ali je problem individualen, skupinski ali ekipni?",
      "Ali je vzrok v našem treningu ali v nasprotnikovi prilagoditvi?",
    ],
  },
  {
    st: 7,
    naslov: "Prepoznavanje pozitivnih elementov",
    kljucnaVprasanja: [
      "Kateri principi Game Modela so delovali (koda)?",
      "Kateri igralci so pokazali napredek glede na svoj IDP?",
      "Kaj želimo ohraniti in okrepiti?",
    ],
  },
  {
    st: 8,
    naslov: "Določitev razvojnih prioritet",
    kljucnaVprasanja: [
      "Katera 1–2 prioriteti obdelamo v naslednjem mikrociklu?",
      "Na kateri princip Game Modela se nanašata in kateri kazalnik principa uporabimo?",
      "Kateri kazalnik bo pokazal, da smo napredovali?",
    ],
  },
  {
    st: 9,
    naslov: "Pretvorba ugotovitev v konkretne treninge",
    kljucnaVprasanja: [
      "Katera oblika vaje (rondo, pozicijska igra, igra z usmeritvijo) najbolje reproducira problem?",
      "Kakšna so pravila, prostor, število igralcev in coaching točke?",
      "Kam v mikrociklu umestimo vsebino glede na obremenitev?",
    ],
  },
  {
    st: 10,
    naslov: "Evalvacija prenosa na tekmo",
    kljucnaVprasanja: [
      "Ali se je izbrani kazalnik na naslednji tekmi izboljšal?",
      "Ali se je vedenje pojavilo v pravem kontekstu igre?",
      "Ali prioriteto zaključimo, nadaljujemo ali prilagodimo?",
    ],
  },
];

export const CILJ_EKIPE =
  "Razviti kakovostne, samostojne, inteligentne in taktično zrele nogometaše ter sistematično izboljševati trenersko delo.";

export type FazaProcesa = {
  id: string;
  naslov: string;
  opis: string;
  /** Modul ali korak sistema, ki fazo izvaja. */
  modul: string;
};

/** Osrednji razvojni proces: od razumevanja igre do izboljšanja igralca in ekipe. */
export const razvojniProces: FazaProcesa[] = [
  { id: "observe", naslov: "OBSERVE", opis: "Opazovanje tekme in treninga, zbiranje podatkov.", modul: "MATCH ANALYSIS 4.1 · koraki 1–4" },
  { id: "diagnose", naslov: "DIAGNOSE", opis: "Ključni problemi, vzroki in pozitivni elementi.", modul: "MATCH ANALYSIS 4.1 · koraki 5–7" },
  { id: "prioritize", naslov: "PRIORITIZE", opis: "1–2 razvojni prioriteti s kazalnikom napredka.", modul: "MATCH ANALYSIS 4.1 · korak 8" },
  { id: "design", naslov: "DESIGN", opis: "Vaje in mikrocikel, ki reproducirajo problem iz tekme.", modul: "Training Design (3) · korak 9" },
  { id: "coach", naslov: "COACH", opis: "Izvedba treninga, coaching točke in intervencije.", modul: "Training Design (3) · Quality Control (6)" },
  { id: "evaluate", naslov: "EVALUATE", opis: "Merjenje kakovosti treninga in prenosa na naslednjo tekmo.", modul: "MATCH ANALYSIS 4.1 · korak 10" },
  { id: "adapt", naslov: "ADAPT", opis: "Prilagoditev prioritet, Game Modela, IDP in načrta.", modul: "MASTER PROMPT 4.1" },
];
