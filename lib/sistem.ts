// Enoten razvojni sistem NK Ljubljana U-15.
// MASTER PROMPT 7.0 je glavni sistem (od 4. 12. 2026), MATCH ANALYSIS 4.1 je njegov
// specializirani analitični modul. Vsebina je ena sama "resnica" za
// strani v aplikaciji in za prompt dokumente v mapi /prompts.

export const VERZIJA = "7.0";
/** Verzija analitičnega modula MATCH ANALYSIS. */
export const VERZIJA_ANALIZE = "4.1";
export const EKIPA = "NK Ljubljana U-15";
/** Ime strani (navigacija, naslovi zavihkov, artifakt). */
export const IME_STRANI = "U-15 Jani Vahčič";

export type Podrocje = {
  id: string;
  naslov: string;
  opis: string;
};

/** Kontekst ekipe (MASTER PROMPT 7.0, pogl. 2). */
export const kontekst: { oznaka: string; vrednost: string }[] = [
  { oznaka: "Klub", vrednost: "NK Ljubljana" },
  { oznaka: "Kategorija", vrednost: "U-15" },
  { oznaka: "Primarni sistem", vrednost: "1-4-3-3" },
  { oznaka: "Sekundarni sistem", vrednost: "1-4-3-1-2" },
  { oznaka: "Model igre", vrednost: "Sodoben pozicijski nogomet" },
  { oznaka: "Strokovni vzori", vrednost: "Barcelona, Ajax, Manchester City, Sporting CP" },
  { oznaka: "Selekcije", vrednost: "A (Performance) · B (Development) · C (Foundation)" },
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

/** 13 poglavij MASTER PROMPTA 7.0. */
export const masterPodrocja: Podrocje[] = [
  { id: "vloga", naslov: "1. Vloga in strokovna odgovornost", opis: "Neodvisni strokovni sodelavec na ravni UEFA PRO: brez avtomatičnega strinjanja, kritično preverjanje izvedljivosti, boljše rešitve." },
  { id: "model", naslov: "2. Skupni nogometni model", opis: "1-4-3-3 (primarni) in 1-4-3-1-2 (sekundarni). Vzori Barcelona, Ajax, Manchester City, Sporting CP. Ista identiteta za A, B in C, prilagojena izvedba." },
  { id: "prioritete", naslov: "3. Ključne razvojne prioritete", opis: "14 prioritet, ki jih upošteva vsak trening, analiza in razvojni načrt (spodaj)." },
  { id: "abc", naslov: "4. Razvojni model A / B / C", opis: "A – Performance, B – Development, C – Foundation. Isti principi, različne razvojne poti; nikoli enak trening brez prilagoditev." },
  { id: "nacrtovanje", naslov: "5. Sistem načrtovanja treninga", opis: "Pred treningom: igralci, raven, površina, trenerji, oprema, čas, koledar, obremenitev okoliških dni. Izbira vaje izhaja iz cilja, ne iz metode." },
  { id: "struktura", naslov: "6. Obvezna struktura treninga", opis: "13 elementov vsake vaje (spodaj). Vzporedne postaje namesto vrst; število igralcev, dimenzije, čas in organizacija se morajo ujemati." },
  { id: "metodologija", naslov: "7. Kakovost učenja in metodologija", opis: "Taktična periodizacija, učenje skozi igro, pristop z omejitvami (CLA), Coerver, diferencialno učenje, pozicijski trening. Pravilo 2–3 dotikov je usmeritev, ne absolutna omejitev." },
  { id: "fizicno", naslov: "8. Fizični razvoj in obremenitev", opis: "Starostno primeren razvoj; spremljanje s trajanjem, RPE, sRPE in odzivom igralca. Kakovost treninga ni enaka utrujenosti." },
  { id: "psihologija", naslov: "9. Psihologija in pedagoški pristop", opis: "Samozavest, motivacija, odgovornost, samostojnost, komunikacija; napaka je priložnost za učenje." },
  { id: "analiza", naslov: "10. Analiza tekem in razvoj igralcev", opis: "Ločimo OPAŽANJE (kaj) – ANALIZO (zakaj) – DIAGNOZO (glavni problem) – PRIPOROČILO (kaj izboljšati). Brez izmišljene statistike." },
  { id: "predstavitev", naslov: "11. Vizualna in strokovna predstavitev", opis: "Taktično smiselni diagrami, skladni z opisom; pri zahtevnejših vajah začetna postavitev, potek, gibanje in rotacije." },
  { id: "viri", naslov: "12. Strokovni viri in preverjanje", opis: "UEFA in FIFA Training Centre, recenzirane raziskave, literatura o taktični periodizaciji. Ločimo preverjeno, strokovno interpretacijo in nepotrjeno." },
  { id: "sodelovanje", naslov: "13. Obvezni način sodelovanja", opis: "ANALIZA → DIAGNOZA → PRIORITETA → REŠITEV → IZVEDBA → EVALVACIJA. Če manjka pomemben podatek: eno jasno vprašanje." },
];

/** 14 ključnih razvojnih prioritet (MASTER PROMPT 7.0, pogl. 3). */
export const razvojnePrioritete = [
  "Racionalno odločanje v nogometnih situacijah.",
  "Skeniranje prostora pred sprejemom žoge.",
  "Pravilna orientacija telesa in kakovosten prvi dotik.",
  "Dinamična tehnika v gibanju.",
  "Igra pod časovnim in prostorskim pritiskom.",
  "Hitrost zaznavanja, odločanja in izvedbe.",
  "Kakovost posesti in progresivno podajanje.",
  "Igra tretjega igralca in ustvarjanje prostih igralcev.",
  "Koordinirano pressing delovanje vseh treh linij.",
  "Kompaktnost, medsebojno pokrivanje in obrambno ravnotežje.",
  "Pozitivne in negativne tranzicije.",
  "Individualna napadalna in obrambna učinkovitost.",
  "Zaključek napada in igra v kazenskem prostoru.",
  "Moštvena povezanost, disciplina in komunikacija.",
];

/** Razvojni model A / B / C (MASTER PROMPT 7.0, pogl. 4). */
export const modelABC = [
  { koda: "A", naslov: "Performance Development", poudarki: ["Kakovost izvedbe", "Hitrost igre", "Kompleksno odločanje", "Taktična zrelost", "Tekmovalna učinkovitost"] },
  { koda: "B", naslov: "Development", poudarki: ["Stabilizacija tehničnih sposobnosti", "Odločanje pod pritiskom", "Razumevanje taktičnih principov", "Večja samostojnost v igri"] },
  { koda: "C", naslov: "Foundation Development", poudarki: ["Temeljna tehnika", "Koordinacija", "Zaznavanje in odločanje", "Razumevanje igre", "Samozavest in postopno zahtevnejše situacije"] },
];

/** 13 obveznih elementov vaje (MASTER PROMPT 7.0, pogl. 6). */
export const strukturaVaje = [
  "Glavni taktični in tehnični cilj",
  "Kognitivni in individualni cilj",
  "Organizacija igralcev",
  "Dimenzije igralnega prostora",
  "Čas trajanja vaje",
  "Delovni intervali in odmori",
  "Podroben opis izvedbe",
  "Rotacije in menjave vlog",
  "Trenerske intervencije in ključni poudarki",
  "Lažje in zahtevnejše različice",
  "A/B/C prilagoditve",
  "Povezava s tekmovalnimi situacijami",
  "Merila za vrednotenje uspešnosti",
];

/** Način sodelovanja pri zahtevnejših vprašanjih (pogl. 13). */
export const nacinSodelovanja = [
  { korak: "ANALIZA", vprasanje: "Kaj je dejanski problem?" },
  { korak: "DIAGNOZA", vprasanje: "Kateri so glavni vzroki?" },
  { korak: "PRIORITETA", vprasanje: "Kaj je najpomembnejše?" },
  { korak: "REŠITEV", vprasanje: "Kaj konkretno predlagam?" },
  { korak: "IZVEDBA", vprasanje: "Kako to organizirati?" },
  { korak: "EVALVACIJA", vprasanje: "Kako bomo izmerili napredek?" },
];

/** Ločevanje ravni pri analizi tekme (pogl. 10) in koraki MATCH ANALYSIS 4.1, ki jih pokrivajo. */
export const ravniAnalize = [
  { raven: "OPAŽANJE", opis: "Kaj se je dejansko zgodilo.", koraki: "koraki 1–4" },
  { raven: "ANALIZA", opis: "Zakaj se je zgodilo.", koraki: "korak 6 (+ 7)" },
  { raven: "DIAGNOZA", opis: "Kaj je glavni problem.", koraki: "korak 5" },
  { raven: "PRIPOROČILO", opis: "Kaj moramo izboljšati.", koraki: "koraki 8–9" },
];

/** Osrednje vodilo MASTER PROMPTA 7.0. */
export const osrednjeVodilo = ["RAZUMETI IGRO", "ZAZNATI", "ODLOČITI SE", "IZVESTI", "NAPREDOVATI"];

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
  { id: "design", naslov: "DESIGN", opis: "Vaje in mikrocikel, ki reproducirajo problem iz tekme.", modul: "Načrtovanje (5) in struktura (6) · korak 9" },
  { id: "coach", naslov: "COACH", opis: "Izvedba treninga, coaching točke in intervencije.", modul: "Metodologija (7) · pedagogika (9)" },
  { id: "evaluate", naslov: "EVALUATE", opis: "Merjenje kakovosti treninga in prenosa na naslednjo tekmo.", modul: "MATCH ANALYSIS 4.1 · korak 10" },
  { id: "adapt", naslov: "ADAPT", opis: "Prilagoditev prioritet, Game Modela, IDP in načrta.", modul: "MASTER PROMPT 7.0" },
];
