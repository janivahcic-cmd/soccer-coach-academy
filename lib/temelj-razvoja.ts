/**
 * Temelj razvoja – teorija treniranja, povzeta s svojimi besedami in prenesena na sistem U-15.
 * Izhodišče: skripta »Teorija treniranja nogometašev« (UEFA A, 2019) na OneDrivu. Brez imen avtorjev.
 */

export const TEMELJ_VIR = "https://onedrive.live.com/?id=09957ecc-86a6-4d99-b351-7c1062a9f330&cid=75d206e5e93c7376";

/** Dejavniki uspešnosti – kaj trener lahko spreminja in kje to delamo v sistemu. */
export const DEJAVNIKI: { raven: string; kaj: string[]; vpliv: string; kjeVSistemu: string; href?: string }[] = [
  {
    raven: "1. Temeljne razsežnosti",
    kaj: ["zdravje", "telesna zgradba", "osnovne in nogometne motorične sposobnosti", "tehnika", "funkcionalne (aerobne/anaerobne) sposobnosti"],
    vpliv: "Delno – telesna zgradba je večinoma prirojena, tehnika in motorika pa se pri 14–15 letih hitro razvijata.",
    kjeVSistemu: "Testi in obremenitev, sklopa Kondicija in Tehnika v periodizaciji.",
    href: "/treningi/periodizacija#sklop-kondicija",
  },
  {
    raven: "2. Uresničevanje in zagon",
    kaj: ["zaznavanje in odločanje (kognicija)", "taktično znanje", "osebnostne lastnosti", "motivacija in vrednote", "položaj v ekipi"],
    vpliv: "Velik – to je področje, kjer trener z izbiro vaj in vodenjem naredi največ razlike.",
    kjeVSistemu: "Model igre, razvojni moduli, razvojni zapisi (IDP).",
    href: "/razvoj#rz-zapisi",
  },
  {
    raven: "3. Igralne izkušnje",
    kaj: ["število odigranih tekem", "zahtevnost tekem"],
    vpliv: "Velik – minutaža in nasprotniki različnih ravni.",
    kjeVSistemu: "Tekme, ekipe A/B/C, zimska liga.",
    href: "/tekme",
  },
  {
    raven: "Zunanji dejavniki",
    kaj: ["nasprotnik", "pogoji tekme (vreme, igrišče, sodnik)", "pogoji treninga (trener, starši, klub)", "oprema in prostor", "kakovost procesa treniranja"],
    vpliv: "Delno – na kakovost procesa treniranja imamo neposreden vpliv, na ostalo posrednega.",
    kjeVSistemu: "Urnik, priprave, analiza tekme.",
    href: "/urnik",
  },
];

/** Krog vodenja procesa treniranja in povezava na strani aplikacije. */
export const KROG_VODENJA: { korak: string; pomen: string; orodje: string; href: string }[] = [
  { korak: "Diagnoza", pomen: "Kje je igralec in ekipa zdaj (začetno stanje).", orodje: "Testi, razvojni zapisi (IDP)", href: "/razvoj#rz-zapisi" },
  { korak: "Načrtovanje", pomen: "Smer in glavne naloge za sezono, obdobje, teden.", orodje: "Periodizacija in sklopi", href: "/treningi/periodizacija" },
  { korak: "Programiranje", pomen: "Izbira vaj, metod, obsega in intenzivnosti.", orodje: "Treningi, razvojni moduli", href: "/treningi" },
  { korak: "Izvedba", pomen: "Trening in tekma; sproti uravnavamo obremenitev.", orodje: "Ta teden, urnik", href: "/" },
  { korak: "Kontrola", pomen: "Primerjava z začetnim stanjem – kako napredujemo.", orodje: "Obremenitev, kontrolni testi", href: "/obremenitev" },
  { korak: "Analiza", pomen: "Kaj je delovalo in zakaj.", orodje: "Analiza tekme", href: "/analiza-tekme" },
  { korak: "Popravek", pomen: "Spremenimo načrt in program glede na analizo.", orodje: "Prioritete", href: "/prioritete" },
];

/** Začetno → vmesno → končno stanje: kdaj preverjamo v sezoni 2026/27. */
export const STANJA = [
  { oznaka: "Začetno stanje", kdaj: "avgust (predsezona) in 11. 1. (začetek zimskih priprav)", kaj: "testi hitrosti, vzdržljivosti, skokov; tehnični test; ocena po modelu igre" },
  { oznaka: "Vmesno stanje", kdaj: "konec novembra in sredi marca", kaj: "ponovitev ključnih testov, posodobitev IDP, ocena razvojnih ciljev" },
  { oznaka: "Končno stanje", kdaj: "junij", kaj: "zaključni testi, primerjava z začetkom, cilji za naslednjo sezono (U-16)" },
];

/** Športna forma ≠ periodizacija. */
export const FORMA = [
  { faza: "Pridobivanje forme", obdobje: "pripravljalno obdobje", u15: "dvig vseh področij na izhodiščno raven; več splošnega in kombiniranega dela" },
  { faza: "Ohranjanje forme", obdobje: "tekmovalno obdobje", u15: "tedenski mikrocikel MD-4/MD-3/MD-1; ohranjamo hitrost in moč, razvijamo igro" },
  { faza: "Začasna izguba forme", obdobje: "prehodno obdobje", u15: "nujen aktivni odmor; ne preskakujemo ga" },
];
export const FORMA_OPOMBA =
  "Pri U-15 je cilj razvoj znanja in sposobnosti, ne vrhunec forme. Forma naj valovi; ekipa, ki ima večino igralcev v dobri formi v ključnem delu sezone, je uspešna.";

/** Kriteriji izbire vaj in načela. */
export const KRITERIJI_VAJ = [
  { naslov: "Več sposobnosti hkrati", opis: "Izberi vajo, ki naenkrat razvija več stvari (npr. koordinacija + hitrost, moč + gibljivost)." },
  { naslov: "Osnovno + specialno + zaznavanje", opis: "Najboljša vaja združi gibanje, delo z žogo in branje prostora (vodenje med nasprotniki, odločitev pod pritiskom)." },
  { naslov: "Podobnost z igro", opis: "Struktura vaje naj bo čim bližje nogometu. Vaj, ki za nogomet ne prinesejo nič, ne uporabljamo – čas je omejen." },
];
export const NACELA = [
  { naslov: "Individualnost", opis: "Vajo prilagodimo biološki zrelosti in sposobnostim – pri 14–15 letih so razlike v rasti velike." },
  { naslov: "Postopna specializacija", opis: "Iz splošnega v specialno, a del vsestranske vadbe ostane vedno." },
  { naslov: "Cikličnost", opis: "Napor – odmor, težji – lažji teden. Enolična vadba ne prinaša napredka." },
  { naslov: "Rastoča obremenitev", opis: "Najprej več treningov, nato več obsega, nato več intenzivnosti." },
  { naslov: "Sistematičnost", opis: "Nova vaja je logično nadaljevanje znane; zahtevno vajo vedno pripravi predvaja." },
  { naslov: "Racionalnost", opis: "Največ učinka z najmanj potrebne obremenitve." },
];

/** Obremenitev = energija + informacija. */
export const OBREMENITEV = {
  formula: "Obremenitev = energija (sila · trajanje · hitrost) + informacija (koliko povemo · koliko igralec razume · kako dolgo)",
  u15: "Pri U-15 je informacijska plat (učenje tehnike in taktike) enako pomembna kot telesna. Nova vsebina = manj telesne obremenitve; ponavljanje znanega = več.",
  sestavine: [
    { ime: "Intenzivnost", opis: "kako močan je napor (za hitrost: največja ali skoraj največja, z dovolj odmora)" },
    { ime: "Gostota", opis: "razmerje napor : odmor" },
    { ime: "Trajanje", opis: "dolžina enega napora; konča se, ko pade kakovost izvedbe ali zbranost" },
    { ime: "Obseg", opis: "skupna količina v treningu; usklajen z intenzivnostjo" },
    { ime: "Pogostost", opis: "število treningov na teden; pogosteje in manj je bolje kot redko in veliko" },
  ],
};

/** Vrste treningov glede na vsebino in kje so v našem tednu. */
export const VRSTE_TRENINGOV: { vrsta: string; namen: string; metode: string; kdaj: string }[] = [
  { vrsta: "Osnovna kondicijska", namen: "srce, pljuča, mišice; drža in tehnika teka", metode: "trajanja, fartlek, krožni", kdaj: "1. faza priprav (T1–T3)" },
  { vrsta: "Specialna kondicijska", namen: "hitrost, moč, vzdržljivost z žogo in v igralnih nalogah", metode: "intenzivna intervalna, postaje", kdaj: "2. faza priprav; MD-4 v sezoni" },
  { vrsta: "Tehnična", namen: "hitra in natančna izvedba v pogojih igre", metode: "ponavljanja, igre, situacijska", kdaj: "vse leto; uvodni del MD-4/MD-3" },
  { vrsta: "Taktična", namen: "posamezna in skupna taktika, uigranost", metode: "igre, situacijska, tekmovalna", kdaj: "MD-3 (glavna tema tedna), MD-1 (standardne situacije)" },
  { vrsta: "Kontrolna", namen: "preverjanje napredka (testi, kontrolne tekme)", metode: "vse", kdaj: "začetek/konec priprav, sredi sezone" },
  { vrsta: "Kombinirana", namen: "kondicija + tehnika + taktika v enem treningu", metode: "vse", kdaj: "naša osnovna oblika (3 treningi na teden)" },
  { vrsta: "Regeneracija", namen: "razbremenitev, sprostitev, zabavne igre", metode: "trajanja (nizko), igra", kdaj: "dan po tekmi, razbremenilni tedni" },
];

/** Učne metode. */
export const UCNE_METODE: { ime: string; kdaj: string }[] = [
  { ime: "Sintetična (v celoti)", kdaj: "Vedno začnemo z njo – igralec dobi celostno predstavo." },
  { ime: "Analitična (po delih)", kdaj: "Za popravljanje napak, zahtevnejše gibe (varanje) in gibe z nevarnostjo poškodbe (odvzem z drsenjem – samo od strani)." },
  { ime: "Kombinirana", kdaj: "Najpogosteje: celota → del → celota." },
  { ime: "Metoda igre", kdaj: "Vodilna metoda – igralne oblike s prilagojenimi pravili (2:2, 1+1:1, 3:3+2 …). Pazi na pretirano individualnost." },
  { ime: "Situacijska", kdaj: "Tipične in netipične situacije obeh faz igre – trener da nekaj rešitev, igralec izbira." },
  { ime: "Tekmovalna", kdaj: "Preverjanje naučenega v tekmovalnih pogojih (štetje točk, tekma)." },
];
export const VERBALNO =
  "Razlaga kratka in jedrnata, demonstracija najprej v celoti in v pravem tempu; ob njej le ena ali dve ključni besedi. Video in skice za dopolnitev.";

/** Oblike dela in organizacija. */
export const OBLIKE_DELA = [
  { ime: "Skupni (vsa ekipa)", opis: "uigravanje ekipe, igre na velikem prostoru, ogrevanje z žogo za vsakega" },
  { ime: "Skupinski", opis: "homogene skupine za hitrost in tehnične pomanjkljivosti; heterogene, ko boljši vlečejo slabše; po položajih za uigravanje linij" },
  { ime: "Individualni", opis: "posebne kvalitete (glava, prosti streli), zaostanki v sposobnostih, vrnitev po poškodbi, vratarji – načrtovano in kontrolirano" },
];
export const ORGANIZACIJA = [
  { ime: "Kolona / krog", opis: "le za nove ali težke naloge; več krajših kolon namesto ene dolge" },
  { ime: "Poligon", opis: "hiter, tekoč, za motoriko; malo individualizacije" },
  { ime: "Postaje", opis: "2–5 igralcev na postaji, 2–5 min, menjava v smeri urinega kazalca; trener na postaji z novo vsebino" },
  { ime: "Krožni trening", opis: "8–10 znanih vaj, obremenitev prilagojena posamezniku" },
  { ime: "Dodatne naloge", opis: "šibkejši dobijo pomožno nalogo, boljši dodatno – zelo učinkovita individualizacija" },
  { ime: "Igralne oblike", opis: "vsebujejo vse dele igre hkrati, malo opreme, visoka motivacija – osnova našega dela" },
];

/** Metode za energijo – pregled in nogometni primeri (prilagojeno U-15). */
export const ENERGIJSKE_METODE: { metoda: string; intenzivnost: string; napor: string; odmor: string; primer: string; u15: string }[] = [
  {
    metoda: "Trajanja",
    intenzivnost: "nizka–srednja",
    napor: "dolgo, brez odmora (≥ 20–30 min skupaj)",
    odmor: "brez",
    primer: "igra 8:8 do 11:11 brez prekinitev, pomožne igre 3:1/4:2, vodenje žoge",
    u15: "osnovna vzdržljivost v pripravah; nizka intenzivnost za regeneracijo",
  },
  {
    metoda: "Ekstenzivna intervalna",
    intenzivnost: "srednja–visoka",
    napor: "veliko ponovitev, 15–30 s (krožni)",
    odmor: "nepopoln, 45–120 s",
    primer: "krožni trening, teki s spremembo tempa, igra 6:6 do 8:8, igra na 4 gole",
    u15: "2. del priprav, MD-4",
  },
  {
    metoda: "Intenzivna intervalna",
    intenzivnost: "visoka",
    napor: "manj ponovitev, kratko (do ~30 m)",
    odmor: "2–4 min med serijami",
    primer: "štafete z žogo in brez, igre 1:1 do 3:3 z visokim tempom, situacije v velikem tempu",
    u15: "specialna vzdržljivost – MD-4, 2. faza priprav",
  },
  {
    metoda: "Ponavljanja",
    intenzivnost: "največja",
    napor: "1–5 ponovitev, zelo kratko",
    odmor: "popoln, 3–5 min",
    primer: "šprinti 10–30 m, skoki čez ovire, dvoboji 1:1",
    u15: "hitrost in eksplozivnost – vedno spočiti, na začetku glavnega dela",
  },
];

/** Smeri razvoja treninga, ki jih vgrajujemo. */
export const USMERITVE = [
  "igralni (kompleksni) trening namesto ločene kondicije, tehnike in taktike",
  "hitrost – tehnika teka in igre v visokem tempu",
  "igra 1:1 v vsakem treningu, v napadu in obrambi",
  "jasna taktična ideja, prilagojena sposobnostim igralcev",
  "motivacija, prilagojena posamezniku; pozitivna povratna informacija",
  "regeneracija in preventiva (ogrevanje s preventivo, razbremenitev)",
  "več individualnega in skupinskega dela – IDP",
];
