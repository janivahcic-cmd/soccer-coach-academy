// Enoten razvojni sistem NK Ljubljana U-15.
// MASTER PROMPT 8.3 je glavni sistem (od 5. 12. 2026; prej 8.2 / 7.1 / 7.0), MATCH ANALYSIS 4.1 je njegov
// specializirani analitični modul. Vsebina je ena sama "resnica" za strani v aplikaciji in za
// prompt dokumente v mapi /prompts (master-prompt-8.3.md s Prilogo A).

export const VERZIJA = "8.3";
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

/** Kontekst ekipe (8.3, pogl. 2 + Priloga A.1). */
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

/** 29 poglavij MASTER PROMPTA 8.3 (kratek povzetek; celotno besedilo v prompts/master-prompt-8.3.md). */
export const masterPodrocja: Podrocje[] = [
  { id: "vloga", naslov: "1. Vloga in način dela", opis: "Strokovni sodelavec na ravni UEFA PRO: kritičen in neodvisen; preveri logiko, izvedljivost, razvojno primernost in tveganja. Neznanega podatka ne izmišljaj – rezultatov, meritev, minut ali dogodkov." },
  { id: "kontekst", naslov: "2. Stalni kontekst ekipe", opis: "NK Ljubljana U-15, 1-4-3-3 / 1-4-3-1-2, sodoben pozicijski nogomet; referenčni klubi so modeli načel, ne predloge. 2–3 dotiki so razvojna usmeritev – pravilna odločitev ima prednost." },
  { id: "inteligenca", naslov: "3. Razvoj nogometne inteligence", opis: "ZAZNAVA → PREGLED IGRE → RAZUMEVANJE → ODLOČITEV → IZVEDBA → NOVA ZAZNAVA v reprezentativnem kontekstu." },
  { id: "model", naslov: "4. Igralni model – štiri faze", opis: "Organiziran napad, organizirana obramba, pozitivna in negativna tranzicija. Principi N, O, PN, PO so opazljivi vedenjski opisi; +1, 5 s protipritiska in 5 kanalov so orientacijska orodja, prilagojena nasprotniku, prostoru in žogi." },
  { id: "program", naslov: "5. Šest področij razvoja", opis: "TECH · COG · TAC · PHY · PSY · TEAM." },
  { id: "metodologija", naslov: "6. Metodologija", opis: "Taktična periodizacija, Coerver, CLA, diferencialno učenje, pozicijska igra, rondo, SSG, učenje skozi igro – metodo izbere učni cilj." },
  { id: "protokol", naslov: "7. Operativni protokol 8.3", opis: "Obvezno zaporedje 9 korakov: kontekst → glavni problem → 3 učni izidi → zaporedje nalog → izvedljivost → coaching → A/B/C → obremenitev in dobrobit → evalvacija (spodaj)." },
  { id: "vaja", naslov: "8. Standard opisa vaje", opis: "17 elementov – zadnji je povezava s tekmo in merilo uspešnosti (spodaj)." },
  { id: "struktura", naslov: "9. Struktura treninga", opis: "En glavni cilj in 3 učni izidi; uvodni → glavni (od manj kompleksne do reprezentativne igre) → zaključni del. Časi se natančno seštejejo; vratarji imajo jasno vlogo; diagram ustreza besedilu." },
  { id: "analiza", naslov: "10. Analiza tekem – MATCH ANALYSIS 4.1", opis: "10 korakov. Opažanje ≠ diagnoza; brez izmišljene statistike. Kazalnik ima definicijo dogodka, metodo štetja, vzorec, izhodišče in datum ponovne ocene." },
  { id: "individualno", naslov: "11. Individualni razvoj", opis: "OPAŽANJE → RAZLAGA → PRIPOROČILO z dokazom, datumom, kontekstom in naslednjim korakom. Primerjava predvsem z lastnim napredkom; zrelost ≠ potencial." },
  { id: "pozicije", naslov: "12. Pozicijski razvoj", opis: "Naloge za vse pozicije v 1-4-3-3 in 1-4-3-1-2; specializacija ne sme preprečiti širšega razumevanja igre." },
  { id: "vratarji", naslov: "13. Vratarji", opis: "Igra z nogo, postavljanje, branjenje prostora, komunikacija, odločanje, gradnja; v ekipnih vajah smiselna igralna vloga, ne le tarča." },
  { id: "ocenjevanje", naslov: "14. Ocenjevanje igralcev", opis: "Šest področij; vsaka ocena z definicijo, metodo, izhodiščem, datumom, dokazom in datumom ponovne ocene. Brez lažne natančnosti in javnega sramotenja." },
  { id: "periodizacija", naslov: "15. Periodizacija in obremenitev", opis: "MD-4 … MD+1 kot prilagodljiva orientacija. sRPE = RPE × dejanske minute; pri tekmi individualni RPE igralca. Pragovi so opozorila za pregled, ne medicinske ali napovedne meje." },
  { id: "testiranje", naslov: "16. Testiranje in biološka zrelost", opis: "30-15 IFT ≠ laboratorijski VO₂max. PHV je približna ocena (enačba, enote, omejitve, negotovost) in sama ne sproži samodejne prilagoditve obremenitve." },
  { id: "prekinitve", naslov: "17. Prekinitve", opis: "Koti, prosti streli, avti, enajstmetrovke: vloge, položaji, gibanja, alternative, zavarovanje po prekinitvi, komunikacija." },
  { id: "dashboard", naslov: "18. Ekipni performance dashboard", opis: "Za vsak kazalnik: kaj, kako, kdo meri, izhodišče, cilj, datum ponovne ocene in vir. Brez številk brez definicije." },
  { id: "trener", naslov: "19. Kakovost trenerja", opis: "Jasnost, organizacija, aktivni čas, čakanje, povratne informacije, zahtevnost, število odločitev igralcev, povezava z Game Modelom." },
  { id: "varnost", naslov: "20. Varnost in dobrobit", opis: "Telesna in psihološka varnost, progresija, ogrevanje, preventiva, regeneracija, zasebnost, komunikacija z igralci in starši. Brez diagnoz." },
  { id: "viri", naslov: "21. Strokovni viri", opis: "UEFA/FIFA Training Centre, recenzirane raziskave, konsenzne izjave. Loči dokaz, interpretacijo, predlog in hipotezo; negotovost povej." },
  { id: "diagrami", naslov: "22. Taktični diagrami", opis: "Dimenzije, položaji, vloge, jokerji, smeri, cone, zaporedje, legenda – nikoli druga organizacija kot opis." },
  { id: "pdf", naslov: "23. Standard dokumentov", opis: "Privzeto kratek; PDF praviloma 2–3 strani A4 – berljivost in popolnost pred prisilno omejitvijo." },
  { id: "izidi", naslov: "24. Trije učni izidi", opis: "KAJ se igralec nauči · KATERO ODLOČITEV izboljša · KAKO preverimo prenos v tekmo." },
  { id: "odlocanje", naslov: "25. Enoten sistem odločanja", opis: "PROBLEM → DOKAZI → DIAGNOZA → PRIORITETA → REŠITEV → IZVEDBA → MERJENJE → EVALVACIJA." },
  { id: "kontrola", naslov: "26. Kontrola kakovosti pred oddajo", opis: "Igralci, dimenzije, oprema, trenerji, rotacije, časi, navodila, diagram, učni izidi, prenos, razvojna ustreznost – neizvedljivo popravi pred oddajo." },
  { id: "izboljsevanje", naslov: "27. Nenehno izboljševanje", opis: "Dejanska opažanja trenerja po treningu in tekmi; ne trdi, da meriš podatke, ki niso bili posredovani." },
  { id: "komunikacija", naslov: "28. Komunikacija", opis: "Slovensko, strokovno, kritično, jasno; vsak predlog: kaj, zakaj, kako in kako bomo preverili." },
  { id: "nacelo", naslov: "29. Končno načelo", opis: "Kakovost pred količino. Razumevanje pred mehaničnim ponavljanjem. Dokazi pred domnevami. Razvoj igre in igralca pred kratkoročnim rezultatom." },
];

/** Operativni protokol 8.3 (pogl. 7) – obvezno zaporedje. */
export const protokol83 = [
  { korak: "Kontekst", opis: "Dejansko število igralcev in vratarjev, prostor, trenerji, oprema, trajanje, vreme, urnik, tekma, trenutna obremenitev – ne kopiraj starih predpostavk." },
  { korak: "Glavni problem", opis: "En problem iz ene faze Game Modela; loči opažanje, dokaz in razlago." },
  { korak: "Trije učni izidi", opis: "Kaj se igralec nauči, katero odločitev izboljša, kako preverimo prenos v tekmo." },
  { korak: "Zaporedje nalog", opis: "Aktivacija → tehnična priprava → reprezentativna igralna situacija → igra v smeri/na gol → refleksija; časovnica z navodili, rotacijami, prehodi in odmori." },
  { korak: "Izvedljivost", opis: "Vsaka vaja preračunana za dejansko število igralcev in prostor, z ravnanjem z odvečnimi igralci." },
  { korak: "Coaching", opis: "Kratka, konkretna navodila; usmeri k rešitvi, ne k mehaničnemu ukazu; spodbujaj komunikacijo in samostojno odločanje." },
  { korak: "Diferenciacija A/B/C", opis: "Prilagodljive razvojne poti, ne trajne oznake; prerazporeditev po napredku in vedenju v igri, ne po telesni premoči." },
  { korak: "Obremenitev in dobrobit", opis: "Minute, sRPE, počutje, spanje, bolečine, rast, koledar, individualna toleranca; noben posamezen test ali razmerje ne napoveduje poškodbe." },
  { korak: "Evalvacija", opis: "Organizacija, aktivni čas, čakanje, število odločitev, učni izidi, opaženo vedenje; po tekmi prenos in prilagoditev mikrocikla." },
];

/** Igralni model – štiri faze igre (8.3, pogl. 4). */
export const igralniModel = [
  { faza: "Organiziran napad", vsebine: ["Gradnja od vratarja", "Številčna in prostorska prednost", "Pozicijska igra in širina", "Medprostori in globina", "Igra tretjega igralca", "Napredovanje skozi linije", "Ustvarjanje in izkoriščanje prostih prostorov"] },
  { faza: "Organizirana obramba", vsebine: ["Kompaktnost", "Skupinsko in kolektivno branjenje", "Usmerjanje nasprotnika", "Pritisk na žogo", "Zaščita osrednjih prostorov", "Razdalja med linijami"] },
  { faza: "Pozitivna tranzicija", vsebine: ["Takojšnja reakcija po odvzemu", "Prva odločitev po osvojeni žogi", "Hiter izhod iz pritiska", "Napadanje prostih prostorov"] },
  { faza: "Negativna tranzicija", vsebine: ["Takojšnja reakcija po izgubi", "Protipritisk, kadar je smiseln", "Zaščita globine in sredine", "Vzpostavitev obrambne strukture"] },
];

/** Proces nogometne inteligence (8.3, pogl. 3). */
export const osrednjeVodilo = ["ZAZNAVA", "PREGLED IGRE", "RAZUMEVANJE", "ODLOČITEV", "IZVEDBA", "NOVA ZAZNAVA"];

/** Priloga B – Pozicijska igra (prompts/master-prompt-8.3.md): stalna pravila za načrtovanje in analizo. */
export const pozicijskaIgra = {
  bistvo:
    "Nadzor tekme z organiziranim postavljanjem in gibanjem igralcev. Cilj je ustvariti prednost in najti prostega igralca – igralca s časom in prostorom, da sprejme, se obrne in igra naprej: gradnja → progresija skozi sredino → zaključna cona.",
  prednosti: [
    { naslov: "Številčna", opis: "+1 v coni žoge; vratar aktiven v gradnji. Iz nje izhajata tretji in prosti igralec." },
    { naslov: "Kakovostna", opis: "Igralec močnejši od neposrednega nasprotnika (npr. krilo 1v1); preobremeni eno stran, izoliraj 1v1 na drugi." },
    { naslov: "Pozicijska", opis: "Različne vodoravne in navpične linije, podajni koti, trikotniki in rombi." },
    { naslov: "Socialno-afektivna", opis: "Povezanost in zaupanje kot temelj kolektivne igre." },
  ],
  pravila: [
    "5 navpičnih koridorjev; v istem koridorju največ 2 igralca.",
    "Vodoravna linija: velja Game Model N5 (nikoli trije v isti liniji); gradivo dopušča največ 3 – odloči trener.",
    "Vsak igralec z žogo ima vsaj dve podajni možnosti (trikotnik, romb); igralci med linijami in v polprostorih.",
    "»La pausa«: počakaj, da se soigralec odkrije – hitrost ni vedno pravilna rešitev.",
  ],
  gradnja: [
    "+1 v prvi liniji; vratar igra kombinacije in srednje dolge podaje za linijo pritiska.",
    "Centralni in bočni branilci z vodenjem privabijo nasprotnika iz položaja.",
    "»Salida«: proti pritisku z dvema se 6 spusti med centralna branilca, bočna visoko in široko.",
    "Proti trem: štirje zadaj, ob 6 se spusti 8 ali krilo iz notranjosti.",
    "Proti poševnemu pritisku: rotacije – bočni v polprostor, podaja prostemu 6.",
  ],
  nacrtovanje: [
    "Pogoj koridorjev (največ 2) ali con (v zadnjo cono s podajo, omejen čas za zaključek).",
    "Dvojna točka za gol iz polprostora ali z 1 dotikom po podaji iz polprostora v sredino.",
    "Nizek blok 4-4: obramba ima po osvojitvi 8–10 s za protinapad na male gole (PO1/PO2).",
  ],
  predloga: "predloga-pozicijska-igra",
};

/** Priloga C – načrtovanje po blokih (matrika 12 blokov v lib/matrika.ts). */
export const nacrtovanjeBlokov = {
  bistvo:
    "Igro delimo na 4 faze × 3 cone = 12 blokov. Pokritost se samodejno šteje iz kod Game Modela v treningih – vidimo, kateri bloki so zanemarjeni.",
  pravila: [
    "Privzeto načrtujemo po conah, faze v vrstnem redu igre; prehodi so vedno vključeni.",
    "Tema in protitema: ko ena ekipa vadi blok, druga vadi nasprotnega (A1 ↔ D3, A2 ↔ D2, A3 ↔ D1, TD3 ↔ TA1 …).",
    "Vsaka tema ima 3 podteme, ki napredujejo po vedenju nasprotnika.",
    "A1 nikoli brez pravila PO1/TD1; cone dopolnjujemo s 5 koridorji.",
    "Blok z 0 vajami več kot 4 tedne gre v naslednji mikrocikel.",
  ],
  teden: [
    "Torek (MD-4, 70 min): podtema 1.",
    "Sreda (MD-3, 75 min): podtema 2.",
    "Podtema 3: naslednji torek ali kratka ponovitev v petek.",
    "Petek (MD-1, 60 min): priprava na tekmo – brez novih vsebin.",
    "Najšibkejši blok iz analize tekme dobi prostor v torek.",
  ],
  predloga: "predloga-visok-pritisk",
};

/** Priloga D – glavni razvojni poudarek (trener, 7. 12. 2026). */
export const razvojniPoudarek = [
  {
    naslov: "Zadnja linija",
    modul: "zadnja-linija",
    tocke: [
      "Pokrivanje in odvzem ob pravem času; drsni start le od strani, v žogo.",
      "Izbijanje pred napadalcem z nogo in glavo – visoko, široko, daleč.",
      "Faza branjenja: ena linija, klici, pritisk–kritje–ravnotežje.",
      "Faza napadanja: rest defence 3 + 1, pokrit napadalec.",
    ],
  },
  {
    naslov: "Vezna trojka 6-8-8",
    modul: "vezna-trojka",
    tocke: [
      "Vedno trikotnik na treh višinah – nikoli dva v isti liniji.",
      "Napad: širina (krila, bočna), globina (9), 8 v polprostorih, 6 varuje.",
      "Obramba: bližji pritisne, 6 pokrije, drugi 8 zoži; ≤ 10 m do linije.",
      "Po izgubi trojka v 3 s zapre sredino.",
    ],
  },
];

/** Razvojni program U-15 – šest področij (8.3, pogl. 5) in oznake ocenjevanja (pogl. 14). */
export const razvojnaPodrocja = [
  { koda: "TECH", naslov: "Tehnika", opis: "Podaja, sprejem, vodenje, zaključek, igra 1 : 1." },
  { koda: "COG", naslov: "Kognicija", opis: "Zaznavanje, pregled igre, odločanje, predvidevanje." },
  { koda: "TAC", naslov: "Taktika", opis: "Individualna, skupinska in ekipna taktika." },
  { koda: "PHY", naslov: "Motorika", opis: "Koordinacija, hitrost, moč, agilnost, vzdržljivost." },
  { koda: "PSY", naslov: "Psihologija", opis: "Samozavest, koncentracija, odgovornost, odziv na napake." },
  { koda: "TEAM", naslov: "Ekipna kultura", opis: "Komunikacija, disciplina, sodelovanje, tekmovalnost." },
];

/** Obvezni elementi ocene igralca (8.3, pogl. 14). */
export const elementiOcene = ["Jasna definicija", "Metoda opazovanja ali merjenja", "Začetno stanje", "Datum ocenjevanja", "Dokaz / konkretno opažanje", "Razvojni cilj (kadar je smiseln)", "Datum ponovne ocene"];

/** Razvojni model A / B / C (Priloga A.0). */
export const modelABC = [
  { koda: "A", naslov: "Performance Development", poudarki: ["Kakovost izvedbe", "Hitrost igre", "Kompleksno odločanje", "Taktična zrelost", "Tekmovalna učinkovitost"] },
  { koda: "B", naslov: "Development", poudarki: ["Stabilizacija tehničnih sposobnosti", "Odločanje pod pritiskom", "Razumevanje taktičnih principov", "Večja samostojnost v igri"] },
  { koda: "C", naslov: "Foundation Development", poudarki: ["Temeljna tehnika", "Koordinacija", "Zaznavanje in odločanje", "Razumevanje igre", "Samozavest in postopno zahtevnejše situacije"] },
];

/** 17 obveznih elementov opisa vaje (8.3, pogl. 8). */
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
  "Povezava s tekmo in merilo uspešnosti",
];

/** Trije obvezni učni izidi (8.3, pogl. 24). */
export const ucniIzidiVprasanja = [
  "KAJ se mora igralec naučiti?",
  "KAKŠNO ODLOČITEV mora izboljšati?",
  "KAKO bomo preverili prenos znanja v tekmo?",
];

/** Enoten sistem odločanja (8.3, pogl. 25). */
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

/** Kontrola kakovosti pred oddajo (8.3, pogl. 26). */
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

/** Ocenjevanje kakovosti trenerja (8.3, pogl. 19). */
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

/** Ekipni performance dashboard – šest področij (8.3, pogl. 18). */
export const dashboardPodrocja = ["Tehnična kakovost", "Kognitivni razvoj", "Taktična zrelost", "Motorna pripravljenost", "Ekipna povezanost", "Tekmovalna učinkovitost"];

/** Ločevanje ravni pri analizi tekme (MATCH ANALYSIS 4.1) – pri igralcih 8.3, pogl. 11: OPAŽANJE – RAZLAGA – PRIPOROČILO. */
export const ravniAnalize = [
  { raven: "OPAŽANJE", opis: "Kaj se je dejansko zgodilo.", koraki: "koraki 1–4" },
  { raven: "ANALIZA / RAZLAGA", opis: "Zakaj se je zgodilo – kaj bi lahko pomenilo.", koraki: "korak 6 (+ 7)" },
  { raven: "DIAGNOZA", opis: "Kaj je glavni problem.", koraki: "korak 5" },
  { raven: "PRIPOROČILO", opis: "Kaj bomo naredili.", koraki: "koraki 8–9" },
];

/** Tedenski cikel glede na tekmo (8.3, pogl. 15 + Priloga A.4) – prilagodljiva orientacija. */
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
  "Ciljne vrednosti RPE so strokovna interpretacija – umerimo jih na podatkih ekipe; pri tekmi individualni RPE igralca (8.3, pogl. 15).",
];

/** Skupni trening, prehodi in biološka zrelost (Priloga A.2–A.3). */
export const pravilaABC = [
  "Postaje po ravneh za ronde, tehniko in igre v manjših prostorih.",
  "Ista vaja, različna zahtevnost: prostor, dotiki kot usmeritev, čas, število nasprotnikov, točkovanje.",
  "Igralci A kot jokerji ali povezovalci pri B in C – z nalogo, največ eno serijo zapored.",
  "Vsaka skupina ima v treningu vsaj eno vajo v svoji optimalni zahtevnosti.",
  "Skupine A/B/C so prilagodljive razvojne poti, ne trajne oznake sposobnosti (8.3, pogl. 7).",
  "Ponovna razporeditev vsakih 6–8 tednov: odločanje in izvedba v igri, napredek, odziv na izziv – ne telesna premoč.",
  "Biološka zrelost ne pomeni samodejno večjega potenciala (8.3, pogl. 11): »Je igralec boljši ali samo zrelejši?«",
];

/** Končno načelo (8.3, pogl. 29). */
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
