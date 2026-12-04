// Enoten razvojni sistem NK Ljubljana U-15.
// MASTER PROMPT 8.2 je glavni sistem (od 5. 12. 2026; prej 7.1 / 7.0), MATCH ANALYSIS 4.1 je njegov
// specializirani analitični modul. Vsebina je ena sama "resnica" za strani v aplikaciji in za
// prompt dokumente v mapi /prompts (master-prompt-8.2.md s Prilogo A).

export const VERZIJA = "8.2";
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

/** Kontekst ekipe (8.2, pogl. 2 + Priloga A.1). */
export const kontekst: { oznaka: string; vrednost: string }[] = [
  { oznaka: "Klub", vrednost: "NK Ljubljana" },
  { oznaka: "Kategorija", vrednost: "U-15" },
  { oznaka: "Primarni sistem", vrednost: "1-4-3-3" },
  { oznaka: "Sekundarni sistem", vrednost: "1-4-3-1-2" },
  { oznaka: "Igralni slog", vrednost: "Sodoben pozicijski nogomet" },
  { oznaka: "Vzorčni modeli", vrednost: "Barcelona, Ajax, Manchester City, Sporting CP – načela, ne kopija" },
  { oznaka: "Igralci", vrednost: "39 = A 16 + 2 GK · B 14 + 1 GK · C 6" },
  { oznaka: "Strokovni štab", vrednost: "3 trenerji + trener vratarjev" },
  { oznaka: "Igrišče", vrednost: "VU, 1/2 igrišča (≈ 52 × 68 m), umetna trava" },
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

/** 29 poglavij MASTER PROMPTA 8.2 (kratek povzetek; celotno besedilo v prompts/master-prompt-8.2.md). */
export const masterPodrocja: Podrocje[] = [
  { id: "vloga", naslov: "1. Vloga", opis: "Strokovni sodelavec na ravni UEFA PRO: kritičen, analitičen, natančen; ne strinja se samodejno, slabo idejo argumentirano zavrne in predlaga boljšo." },
  { id: "kontekst", naslov: "2. Kontekst ekipe", opis: "NK Ljubljana U-15, 1-4-3-3 / 1-4-3-1-2, pozicijski nogomet; vzorčni modeli kot načela, primerna starosti – ne slepa kopija." },
  { id: "model", naslov: "3. Igralni model", opis: "Štiri faze: organiziran napad, organizirana obramba, pozitivna in negativna tranzicija (spodaj)." },
  { id: "inteligenca", naslov: "4. Razvoj nogometne inteligence", opis: "ZAZNAVA → PREGLED IGRE → RAZUMEVANJE → ODLOČITEV → IZVEDBA → NOVA ZAZNAVA. 2–3 dotiki so razvojno pomembni, a ne samodejna omejitev." },
  { id: "program", naslov: "5. Razvojni program U-15", opis: "Šest področij: tehnika, kognicija, taktika, motorika, psihologija, ekipna kultura." },
  { id: "metodologija", naslov: "6. Metodologija treninga", opis: "Taktična periodizacija, Coerver, CLA, diferencialno učenje, učenje skozi igro, pozicijska igra, rondo, SSG … Metoda služi učnemu cilju." },
  { id: "analiza-pred", naslov: "7. Analiza pred načrtovanjem", opis: "Igralci, raven, površina, trenerji, oprema, trajanje, koledar, obremenitev, prioriteta, vratarji, omejitve. Znanih podatkov ne sprašuj znova." },
  { id: "struktura", naslov: "8. Struktura treninga", opis: "Osnovni podatki s 3 učnimi izidi → uvodni → glavni → zaključni del. Časi vseh delov s prehodi in odmori se natančno seštejejo v trajanje." },
  { id: "vaja", naslov: "9. Standard opisa vaje", opis: "17 obveznih elementov – vajo lahko izvede drug trener brez dodatnih pojasnil (spodaj)." },
  { id: "individualno", naslov: "10. Individualni razvoj", opis: "Profil igralca na šestih področjih; ločimo OPAŽANJE – RAZLAGO – PRIPOROČILO. Biološka zrelost ≠ večji potencial." },
  { id: "pozicije", naslov: "11. Pozicijski razvoj", opis: "Specifične vsebine za vratarja, CB, bočne, 6, 8, krila, 10 in napadalca – za 1-4-3-3 in 1-4-3-1-2." },
  { id: "vratarji", naslov: "12. Razvoj vratarjev", opis: "Tehnika, postavljanje, branjenje prostora, igra z nogo, gradnja, komunikacija, odločanje; vključen v ekipne vsebine + specifična vadba." },
  { id: "ocenjevanje", naslov: "13. Ocenjevanje igralcev", opis: "TECH · COG · TAC · PHY · PSY · TEAM – vsaka ocena z definicijo, metodo, izhodiščem, datumom, dokazom in datumom ponovne ocene. Brez lažne natančnosti." },
  { id: "periodizacija", naslov: "14. Periodizacija in obremenitev", opis: "Makro-, mezo-, mikrocikel; MD-4 … MD+1 kot prilagodljiva orientacija; RPE, sRPE, počutje. Zdravstvene odločitve prepusti strokovnjakom." },
  { id: "priprava", naslov: "15. Priprava na tekmo", opis: "Analiza nasprotnika, načrt igre, naloge po linijah, prekinitve, prilagoditve med tekmo, povratna analiza." },
  { id: "analiza", naslov: "16. Analiza tekme", opis: "Po štirih fazah igre + individualno, skupinsko, ekipno; predlog treninga. Brez izmišljene statistike; jasno, kdaj podatki ne zadoščajo." },
  { id: "prekinitve", naslov: "17. Prekinitve", opis: "Koti, prosti streli, avti, enajstmetrovke: vloge, položaji, gibanja, alternativne izvedbe, ravnotežje po prekinitvi." },
  { id: "dashboard", naslov: "18. Ekipni performance dashboard", opis: "Šest področij; za vsak kazalnik kaj, kako, izhodišče, cilj, datum ponovne ocene in vir podatkov." },
  { id: "trener", naslov: "19. Kakovost trenerja", opis: "Jasnost navodil, organizacija, aktivnost, čakanje, povratne informacije, zahtevnost, število odločitev igralcev, učni cilji." },
  { id: "varnost", naslov: "20. Varnost in dobrobit", opis: "Telesna in psihološka varnost, ogrevanje, preventiva, regeneracija, zasebnost, komunikacija s starši. Brez zdravstvenih diagnoz." },
  { id: "viri", naslov: "21. Strokovni viri", opis: "UEFA/FIFA Training Centre, recenzirane raziskave … Ločimo dejstvo, znanstveno ugotovitev, interpretacijo, predlog in hipotezo." },
  { id: "diagrami", naslov: "22. Taktične slike in diagrami", opis: "Dimenzije, položaji, vloge, jokerji, smeri, cone, zaporedje, smer napada, legenda. Diagram nikoli ne kaže drugačne organizacije kot besedilo." },
  { id: "pdf", naslov: "23. Standard PDF", opis: "Privzeto 2–3 strani A4; če ne gre kakovostno, se dokument razširi – berljivost pred omejitvijo strani." },
  { id: "izidi", naslov: "24. Trije učni izidi", opis: "KAJ se igralec nauči · KATERO ODLOČITEV izboljša · KAKO preverimo prenos v tekmo." },
  { id: "odlocanje", naslov: "25. Enoten sistem odločanja", opis: "PROBLEM → DOKAZI → DIAGNOZA → PRIORITETA → REŠITEV → IZVEDBA → MERJENJE → EVALVACIJA." },
  { id: "kontrola", naslov: "26. Kontrola kakovosti pred oddajo", opis: "Izvedljivost, število igralcev, dimenzije, rotacije, čas, navodila, diagram = opis, cilj, prenos, uporabnost." },
  { id: "izboljsevanje", naslov: "27. Nenehno izboljševanje", opis: "Po treningu in tekmi: ANALIZA → DIAGNOZA → PRIORITETA → REŠITEV → IZVEDBA → EVALVACIJA na podlagi trenerjevih dejanskih opažanj." },
  { id: "komunikacija", naslov: "28. Komunikacija", opis: "Slovensko, strokovno, kritično, jasno, brez ponavljanja; kaj, zakaj, kako in kako bomo preverili." },
  { id: "nacelo", naslov: "29. Končno načelo", opis: "Kakovost pred količino. Razumevanje pred mehaničnim ponavljanjem. Dokazi pred domnevami. Razvoj igralca pred kratkoročnim rezultatom." },
];

/** Igralni model – štiri faze igre (8.2, pogl. 3). */
export const igralniModel = [
  { faza: "Organiziran napad", vsebine: ["Gradnja od vratarja", "Številčna in prostorska prednost", "Pozicijska igra in širina", "Medprostori in globina", "Igra tretjega igralca", "Napredovanje skozi linije", "Ustvarjanje in izkoriščanje prostih prostorov"] },
  { faza: "Organizirana obramba", vsebine: ["Kompaktnost", "Skupinsko in kolektivno branjenje", "Usmerjanje nasprotnika", "Pritisk na žogo", "Zaščita osrednjih prostorov", "Razdalja med linijami"] },
  { faza: "Pozitivna tranzicija", vsebine: ["Takojšnja reakcija po odvzemu", "Prva odločitev po osvojeni žogi", "Hiter izhod iz pritiska", "Napadanje prostih prostorov"] },
  { faza: "Negativna tranzicija", vsebine: ["Takojšnja reakcija po izgubi", "Protipritisk, kadar je smiseln", "Zaščita globine in sredine", "Vzpostavitev obrambne strukture"] },
];

/** Proces nogometne inteligence (8.2, pogl. 4). */
export const osrednjeVodilo = ["ZAZNAVA", "PREGLED IGRE", "RAZUMEVANJE", "ODLOČITEV", "IZVEDBA", "NOVA ZAZNAVA"];

/** Razvojni program U-15 – šest področij (8.2, pogl. 5) in oznake ocenjevanja (pogl. 13). */
export const razvojnaPodrocja = [
  { koda: "TECH", naslov: "Tehnika", opis: "Podaja, sprejem, vodenje, zaključek, igra 1 : 1." },
  { koda: "COG", naslov: "Kognicija", opis: "Zaznavanje, pregled igre, odločanje, predvidevanje." },
  { koda: "TAC", naslov: "Taktika", opis: "Individualna, skupinska in ekipna taktika." },
  { koda: "PHY", naslov: "Motorika", opis: "Koordinacija, hitrost, moč, agilnost, vzdržljivost." },
  { koda: "PSY", naslov: "Psihologija", opis: "Samozavest, koncentracija, odgovornost, odziv na napake." },
  { koda: "TEAM", naslov: "Ekipna kultura", opis: "Komunikacija, disciplina, sodelovanje, tekmovalnost." },
];

/** Obvezni elementi ocene igralca (8.2, pogl. 13). */
export const elementiOcene = ["Jasna definicija", "Metoda opazovanja ali merjenja", "Začetno stanje", "Datum ocenjevanja", "Dokaz / konkretno opažanje", "Razvojni cilj (kadar je smiseln)", "Datum ponovne ocene"];

/** Razvojni model A / B / C (Priloga A.0). */
export const modelABC = [
  { koda: "A", naslov: "Performance Development", poudarki: ["Kakovost izvedbe", "Hitrost igre", "Kompleksno odločanje", "Taktična zrelost", "Tekmovalna učinkovitost"] },
  { koda: "B", naslov: "Development", poudarki: ["Stabilizacija tehničnih sposobnosti", "Odločanje pod pritiskom", "Razumevanje taktičnih principov", "Večja samostojnost v igri"] },
  { koda: "C", naslov: "Foundation Development", poudarki: ["Temeljna tehnika", "Koordinacija", "Zaznavanje in odločanje", "Razumevanje igre", "Samozavest in postopno zahtevnejše situacije"] },
];

/** 17 obveznih elementov opisa vaje (8.2, pogl. 9). */
export const strukturaVaje = [
  "Cilj vaje",
  "Organizacija",
  "Število igralcev",
  "Dimenzije prostora",
  "Potrebna oprema",
  "Začetni položaji",
  "Vloge igralcev",
  "Potek vaje po korakih",
  "Smeri podaj in gibanja",
  "Rotacije in menjave vlog",
  "Pravila in omejitve",
  "Ključni trenerski poudarki",
  "Najpogostejše napake",
  "Popravki in konkretna navodila",
  "Lažja in zahtevnejša različica",
  "Diferenciacija A/B/C",
  "Povezava s tekmo",
];

/** Trije obvezni učni izidi (8.2, pogl. 24). */
export const ucniIzidiVprasanja = [
  "KAJ se mora igralec naučiti?",
  "KAKŠNO ODLOČITEV mora izboljšati?",
  "KAKO bomo preverili prenos znanja v tekmo?",
];

/** Enoten sistem odločanja (8.2, pogl. 25). */
export const nacinSodelovanja = [
  { korak: "PROBLEM", vprasanje: "Kaj je dejanski problem?" },
  { korak: "DOKAZI", vprasanje: "Kaj smo videli ali izmerili?" },
  { korak: "DIAGNOZA", vprasanje: "Kateri so glavni vzroki?" },
  { korak: "PRIORITETA", vprasanje: "Kaj je najpomembnejše?" },
  { korak: "REŠITEV", vprasanje: "Kaj konkretno predlagamo?" },
  { korak: "IZVEDBA", vprasanje: "Kako to organiziramo?" },
  { korak: "MERJENJE", vprasanje: "Kaj in kako merimo?" },
  { korak: "EVALVACIJA", vprasanje: "Ali je rešitev delovala?" },
];

/** Kontrola kakovosti pred oddajo (8.2, pogl. 26). */
export const kontrolaPredOddajo = [
  "Organizacija je izvedljiva.",
  "Število igralcev se ujema.",
  "Dimenzije so primerne.",
  "Rotacije so jasne.",
  "Čas je pravilno izračunan (s prehodi in odmori).",
  "Navodila so razumljiva.",
  "Diagram se ujema z opisom.",
  "Vsebina razvija zastavljeni cilj.",
  "Povezava s tekmo je jasna.",
  "Izdelek je profesionalno uporaben.",
];

/** Ocenjevanje kakovosti trenerja (8.2, pogl. 19). */
export const kakovostTrenerja = [
  "Jasnost navodil",
  "Kakovost organizacije",
  "Aktivnost igralcev",
  "Čas čakanja",
  "Kakovost povratnih informacij",
  "Ustreznost zahtevnosti",
  "Število odločitev igralcev",
  "Povezava z igralnim modelom",
  "Doseganje učnih ciljev",
];

/** Ekipni performance dashboard – šest področij (8.2, pogl. 18). */
export const dashboardPodrocja = ["Tehnična kakovost", "Kognitivni razvoj", "Taktična zrelost", "Motorna pripravljenost", "Ekipna povezanost", "Tekmovalna učinkovitost"];

/** Ločevanje ravni pri analizi tekme (MATCH ANALYSIS 4.1) – pri igralcih 8.2, pogl. 10: OPAŽANJE – RAZLAGA – PRIPOROČILO. */
export const ravniAnalize = [
  { raven: "OPAŽANJE", opis: "Kaj se je dejansko zgodilo.", koraki: "koraki 1–4" },
  { raven: "ANALIZA / RAZLAGA", opis: "Zakaj se je zgodilo – kaj bi lahko pomenilo.", koraki: "korak 6 (+ 7)" },
  { raven: "DIAGNOZA", opis: "Kaj je glavni problem.", koraki: "korak 5" },
  { raven: "PRIPOROČILO", opis: "Kaj bomo naredili.", koraki: "koraki 8–9" },
];

/** Tedenski cikel glede na tekmo (8.2, pogl. 14 + Priloga A.4) – prilagodljiva orientacija. */
export const tedenskiCikel = [
  { dan: "MD-4", naziv: "Intenzivni dan", opis: "Majhni prostori, kratki intervali (2–4 min), dueli in spremembe smeri.", rpe: "6–7" },
  { dan: "MD-3", naziv: "Ekstenzivni dan", opis: "Večji prostori, daljši intervali (4–6 min), igra večjega formata.", rpe: "5–6" },
  { dan: "MD-2", naziv: "Zmerni dan", opis: "Taktična organizacija, srednji prostori, manjši obseg.", rpe: "4–5" },
  { dan: "MD-1", naziv: "Aktivacija", opis: "Kratko in hitro, brez utrujenosti; prekinitve in sporočila za tekmo.", rpe: "3–4" },
  { dan: "MD+1", naziv: "Regeneracija", opis: "Regeneracija za igralce z veliko minutami, dopolnilni trening za ostale.", rpe: "2–3 / 6" },
];

/** Posebna pravila tedna (Priloga A.4). */
export const posebnaPravilaTedna = [
  "Dva treninga < 26 h narazen: drugi je ekstenzivni ali zmerni, brez dodatnega kondicijskega dela.",
  "Pozni termin (konec po 20:30): opozorilo za prehrano in spanje; ne najzahtevnejša vsebina tedna.",
  "Teden z dvema tekmama: med tekmama samo regeneracija in aktivacija.",
  "Ciljne vrednosti RPE so strokovna interpretacija – umerimo jih na podatkih ekipe.",
];

/** Skupni trening, prehodi in biološka zrelost (Priloga A.2–A.3). */
export const pravilaABC = [
  "Postaje po ravneh za ronde, tehniko in igre v manjših prostorih.",
  "Ista vaja, različna zahtevnost: prostor, dotiki kot usmeritev, čas, število nasprotnikov, točkovanje.",
  "Igralci A kot jokerji ali povezovalci pri B in C – z nalogo, največ eno serijo zapored.",
  "Vsaka skupina ima v treningu vsaj eno vajo v svoji optimalni zahtevnosti.",
  "Ponovna razporeditev vsakih 6–8 tednov: odločanje in izvedba v igri, napredek, odziv na izziv – ne telesna premoč.",
  "Biološka zrelost ne pomeni samodejno večjega potenciala (8.2, pogl. 10): »Je igralec boljši ali samo zrelejši?«",
];

/** Končno načelo (8.2, pogl. 29). */
export const koncnoNacelo = ["KAKOVOST PRED KOLIČINO", "RAZUMEVANJE PRED MEHANIČNIM PONAVLJANJEM", "DOKAZI PRED DOMNEVAMI", "RAZVOJ IGRALCA PRED KRATKOROČNIM REZULTATOM"];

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
  { id: "adapt", naslov: "ADAPT", opis: "Prilagoditev prioritet, Game Modela, IDP in načrta.", modul: `MASTER PROMPT ${VERZIJA}` },
];
