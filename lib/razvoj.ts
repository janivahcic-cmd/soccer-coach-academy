// Razvoj igralcev (MASTER PROMPT 8.2): vsak trening skozi oči razvoja igralca 14–15 let.
// 1) razvojni profil treninga (področja, izziv dneva, kaj opazujemo pri posamezniku, glas igralca),
// 2) sodobni trendi razvoja igralcev te starosti (z ravnjo dokazov – brez lažne natančnosti),
// 3) pravila »analiza tekme → naslednji trening« (orodje na strani /razvoj jih uporabi na tvojih podatkih).
// Imena igralcev NISO v tej datoteki – posamezniki se prikažejo samo v brskalniku iz zasebne shrambe.

export type KodaPodrocja = "TECH" | "COG" | "TAC" | "PHY" | "PSY" | "TEAM";

export const PODROCJA: { koda: KodaPodrocja; naslov: string; kratko: string }[] = [
  { koda: "TECH", naslov: "Tehnika", kratko: "TEH" },
  { koda: "COG", naslov: "Kognicija", kratko: "KOG" },
  { koda: "TAC", naslov: "Taktika", kratko: "TAK" },
  { koda: "PHY", naslov: "Motorika", kratko: "MOT" },
  { koda: "PSY", naslov: "Psihologija", kratko: "PSI" },
  { koda: "TEAM", naslov: "Ekipna kultura", kratko: "EKI" },
];

export type RazvojTreninga = {
  /** Poudarek po področjih: 1 = prisotno, 2 = pomembno, 3 = glavni fokus. */
  fokus: Partial<Record<KodaPodrocja, 1 | 2 | 3>>;
  /** Izziv dneva – en stavek, ki ga igralci slišijo na začetku in ga sami spremljajo. */
  izziv: string;
  /** Dve opazljivi vedenji za razvojne zapiske (IDP) – trener izbere 3–4 igralce na trening. */
  opazuj: [string, string];
  /** Kje igralci odločajo sami (avtonomija, glas igralca). */
  glasIgralca: string;
  /** Trendi (id iz `trendi`), ki jih trening uporablja. */
  trendi: string[];
};

// --- Sodobni trendi razvoja igralcev 14–15 let --------------------------------

export type Trend = {
  id: string;
  naslov: string;
  zakaj: string;
  /** Kako ga uporabljamo v našem programu – konkretno. */
  pri_nas: string[];
  /** Raven dokazov (8.2: dokaz ≠ domneva). */
  dokazi: "močni" | "zmerni" | "nastajajoči";
  /** Opozorilo ali meja uporabe. */
  pozor?: string;
};

export const trendi: Trend[] = [
  {
    id: "zrelost",
    naslov: "Biološka zrelost pred koledarsko starostjo (PHV, bio-banding)",
    zakaj:
      "Pri 14–15 letih je razlika v biološki starosti med igralci istega letnika lahko 3–4 leta. Zgodaj zreli izstopajo zaradi telesa, pozno zreli so pogosto spregledani, čeprav imajo enak ali večji potencial.",
    pri_nas: [
      "Meritve rasti 3-krat letno (11. 1., april, junij) → ocena odmika od PHV (Mirwald / Khamis-Roche).",
      "Igralci v rastnem sunku: manj skokov in šprintov, več tehnike in koordinacije (C/B prilagoditve pri moči in intervalih).",
      "Občasna igra po zrelosti (bio-banding) – npr. turnir 3 ekip, sestavljen po zrelosti namesto po kakovosti.",
      "Zrelost ≠ potencial: ocena igralca vedno z opombo o zrelosti.",
    ],
    dokazi: "močni",
    pozor: "Ocena PHV iz enačb ima napako ±0,5–1 leto – uporabljamo jo za načrtovanje obremenitve, ne za selekcijo.",
  },
  {
    id: "rae",
    naslov: "Učinek relativne starosti (rojeni pozno v letu)",
    zakaj: "V selekcijah so rojeni v 1. četrtletju močno nadzastopani; rojeni pozno v letu so pogosto ocenjeni kot »šibkejši«, čeprav so le mlajši.",
    pri_nas: [
      "Skupina C ni »slabša ekipa«: je razvojna skupina z istimi cilji in jasnimi potmi v B in A.",
      "Pri vsaki odločitvi o minutah in skupini preverimo mesec rojstva in zrelost (lokalno, ne v skupnem dokumentu).",
      "Prehodi med A/B/C po merilih, ne po vtisu z ene tekme.",
    ],
    dokazi: "močni",
  },
  {
    id: "cla",
    naslov: "Učenje z omejitvami in reprezentativne vaje (constraints-led approach)",
    zakaj:
      "Odločanje se razvija tam, kjer igralec zaznava iste informacije kot na tekmi (nasprotnik, soigralci, prostor, cilj). Pravila igre (dotiki, cone, točke) vodijo do rešitev bolje kot dolge razlage.",
    pri_nas: [
      "Večina glavnih delov je igra z omejitvami: dvojna točka za tretjega igralca, srednja cona, končna cona.",
      "Analitične vaje (vzorec Y) so kratke in takoj sledi igra, v kateri se vzorec pojavi brez navodila.",
      "Trener spreminja pravila (prostor, število, dotiki), namesto da ustavlja igro.",
    ],
    dokazi: "zmerni",
  },
  {
    id: "pregled",
    naslov: "Pregled igre pred sprejemom (scanning)",
    zakaj:
      "Igralci, ki pred sprejemom večkrat pogledajo okoli sebe, pogosteje podajo naprej in redkeje izgubijo žogo. Pogostost pregleda se da trenirati.",
    pri_nas: [
      "Izziv dneva pogosto: »pred vsakim sprejemom vsaj en pogled čez ramo«.",
      "Rondi in pozicijske igre z vprašanjem po akciji: »Kaj si videl, preden si dobil žogo?«",
      "Na tekmi občasno štejemo poglede pred sprejemom pri 2–3 igralcih (iz posnetka).",
    ],
    dokazi: "zmerni",
  },
  {
    id: "preventiva",
    naslov: "Preventiva poškodb kot rutina (preventivno ogrevanje, nordijski upogib, kopenhagenska opora)",
    zakaj: "Redno preventivno ogrevanje in ekscentrična vadba zadnjih stegenskih mišic in primikalk zmanjšata število poškodb pri mladih nogometaših.",
    pri_nas: [
      "Preventivno ogrevanje vsaj 2-krat tedensko, stopnja se stopnjuje po tednih priprav.",
      "Nordijski upogib in Kopenhagenska opora v programu moči (T1–T5).",
      "Pozornost na Osgood-Schlatter in Sever (rast) – bolečina = prilagoditev, ne »stisni zobe«.",
    ],
    dokazi: "močni",
  },
  {
    id: "moc",
    naslov: "Moč in hitrost v mladostništvu (dolgoročni telesni razvoj)",
    zakaj:
      "Vadba moči z ustrezno tehniko je pri mladostnikih varna in koristna (hitrost, skok, preventiva). Po PHV se odzivnost na vadbo moči poveča – takrat je čas za postopno stopnjevanje.",
    pri_nas: [
      "Program moči z lastno težo v paru, 2 stopnji tedensko v pripravah; tehnika pred bremenom.",
      "Šprinti in leteči šprinti s popolnim odmorom (kakovost, ne utrujenost).",
      "Pred PHV poudarek na koordinaciji in tehniki gibanja; po PHV več moči.",
    ],
    dokazi: "močni",
  },
  {
    id: "obremenitev",
    naslov: "Spremljanje obremenitve in počutja (sRPE, kratek vprašalnik)",
    zakaj: "Hitri skoki obremenitve in slabo spanje povečajo tveganje za poškodbe in preobremenitev; mladostniki imajo poleg nogometa še šolo in rast.",
    pri_nas: [
      "RPE po vsakem treningu (stran Obremenitev); sRPE = RPE × minute.",
      "Izogibamo se velikim skokom tedenske obremenitve; vrnitev po odmoru postopno (T1 → T5).",
      "Vprašalnik o počutju (spanje, utrujenost, bolečine, razpoloženje) ob začetku tedna.",
    ],
    dokazi: "zmerni",
    pozor: "Razmerje akutne in kronične obremenitve (ACWR) ni zanesljiv napovedovalec – uporabljamo ga kot opozorilo, ne kot pravilo.",
  },
  {
    id: "spanje",
    naslov: "Spanje, prehrana in obnova kot del treninga",
    zakaj: "Mladostniki potrebujejo 8–10 ur spanja; pomanjkanje spanja poslabša odločanje, razpoloženje in obnovo.",
    pri_nas: [
      "Ob večernih treningih (npr. 19:45–21:00) kratek nasvet: obrok in spanje po treningu.",
      "Ob dveh zaporednih dneh treninga ohlajanje vključuje sporočilo o obnovi.",
    ],
    dokazi: "zmerni",
  },
  {
    id: "avtonomija",
    naslov: "Avtonomija in glas igralca (samoodločanje, samorefleksija)",
    zakaj:
      "Igralci, ki lahko izbirajo in razložijo svoje odločitve, so bolj motivirani in se hitreje učijo. Trener, ki sprašuje, razvija samostojne igralce, ki na tekmi ne čakajo navodil.",
    pri_nas: [
      "Vprašanja namesto navodil (»Kdo je bil prost?«), 10 s tišine pred namigom.",
      "Igralci izberejo pravilo igre (turnir 18. 12.), kapetan vodi ogrevanje pred interno igro.",
      "Osebni razvojni cilj (IDP) igralec postavi skupaj s trenerjem, ne trener sam.",
    ],
    dokazi: "zmerni",
  },
  {
    id: "5c",
    naslov: "Psihosocialne veščine (5C: zavzetost, komunikacija, koncentracija, nadzor, samozavest)",
    zakaj: "Psihološke veščine se učijo enako kot tehnika – z jasnim vedenjem, ponavljanjem in povratno informacijo, ne samo z govorom o »glavi«.",
    pri_nas: [
      "Izziv dneva z vedenjem, ki ga vidimo (npr. »po napaki takoj nazaj v igro v 3 s«).",
      "Pohvala konkretnega vedenja (trud, odločitev), ne samo rezultata.",
      "Odziv na napako: »reset« signal (dotik grba, ploskanje) in naslednja akcija.",
    ],
    dokazi: "nastajajoči",
  },
  {
    id: "vsestranskost",
    naslov: "Pozicijska vsestranskost (brez prezgodnje specializacije)",
    zakaj: "Pri 14–15 letih igralec, ki igra na 2–3 pozicijah, bolje razume igro in ima več poti v člansko ekipo.",
    pri_nas: [
      "Vsak igralec v pripravah vsaj enkrat igra na drugi poziciji (interna igra, sektorski trening).",
      "Vloge v vajah se menjajo (stena, tretji igralec, branilec).",
    ],
    dokazi: "nastajajoči",
  },
  {
    id: "glava",
    naslov: "Omejitev udarcev z glavo pri treningu",
    zakaj: "Nogometne zveze (npr. angleška) omejujejo ponavljajoče se udarce z glavo pri mladih; dolgoročni učinki niso povsem pojasnjeni, zato ravnamo previdno.",
    pri_nas: ["Pri standardnih situacijah največ ~5 udarcev z glavo na igralca na trening.", "Tehnika udarca z glavo z mehko žogo ali metom iz roke."],
    dokazi: "nastajajoči",
  },
];

// --- Razvojni profil vsakega treninga -------------------------------------------

export const razvojTreningov: Record<string, RazvojTreninga> = {
  "2026-12-04": {
    fokus: { TAC: 3, COG: 3, TECH: 2, PHY: 1, PSY: 1, TEAM: 1 },
    izziv: "Pred vsakim sprejemom vsaj en pogled čez ramo.",
    opazuj: ["Pogled pred sprejemom (da/ne) pri sprejemih v vaji 3.", "Kombinacija ali duel, ko je soigralec prost."],
    glasIgralca: "Ob ohlajanju igralci sami povedo primer, ko je bila povratna podaja boljša od duela.",
    trendi: ["pregled", "cla", "avtonomija"],
  },
  "2026-12-08": {
    fokus: { TECH: 3, COG: 3, TAC: 2, PHY: 2, PSY: 1 },
    izziv: "Pred 1v1 poglej: je branilec sam in prostor za njim prost? Če ni – kombiniraj.",
    opazuj: ["Pravilna izbira 1v1 ali kombinacija glede na tretjino (da/ne).", "Pogled čez ramo pred sprejemom pri 6 in 8 v gradnji (da/ne)."],
    glasIgralca: "Ekipa ob strani v igri sama pove, kdaj je bil 1v1 prava izbira – trener samo vpraša.",
    trendi: ["cla", "pregled", "obremenitev"],
  },
  "2026-12-09": {
    fokus: { TAC: 3, COG: 3, TECH: 2, TEAM: 2, PHY: 1 },
    izziv: "Pred sprejemom imej pripravljeni dve možnosti.",
    opazuj: ["Pogled pred sprejemom med linijami (da/ne).", "Tretji igralec steče pravočasno – ko soigralec sprejema (da/ne)."],
    glasIgralca: "Ob umiritvi igralci odgovorijo na 4 vprašanja – trener samo vprašuje.",
    trendi: ["pregled", "cla", "avtonomija"],
  },
  "2026-12-11": {
    fokus: { TAC: 3, COG: 3, TECH: 2, PHY: 1, TEAM: 1 },
    izziv: "Preden dobiš žogo, preveri: ali kdo teče za linijo? Tekač: tečeš, ko podajalec dvigne glavo.",
    opazuj: ["Tek za linijo se začne ob dvignjeni glavi podajalca – brez prepovedanega položaja (da/ne).", "Podajalec izbere globino z odprto žogo in odložitev z zaprto (da/ne)."],
    glasIgralca: "Kapetana povesta tri pogoje za podajo v globino – ne trener.",
    trendi: ["cla", "glava", "avtonomija"],
  },
  "2026-12-15": {
    fokus: { TAC: 3, COG: 2, TEAM: 2, PHY: 2, PSY: 1 },
    izziv: "Ko slišiš GOR, gremo vsi – ne prvi sam.",
    opazuj: ["Ali igralec čaka sprožilec ali pritiska vsako podajo.", "Prvi pogled naprej po osvojitvi (da/ne)."],
    glasIgralca: "Igralci v igri sami kličejo GOR / STOJ – trener le ob prekinitvi.",
    trendi: ["cla", "pregled", "5c"],
  },
  "2026-12-17": {
    fokus: { COG: 3, TAC: 3, PSY: 1, TEAM: 1, TECH: 1 },
    izziv: "Preden vratar poda, preštej: koliko jih pritiska – in se postavi.",
    opazuj: ["Pravilen spust 6 ali 8 glede na pritisk.", "Samostojna odločitev v kontrolni igri brez opozorila trenerja."],
    glasIgralca: "Trener v kontrolni igri molči; kapetan po tekmi pove eno spremembo.",
    trendi: ["avtonomija", "pregled", "cla"],
  },
  "2026-12-18": {
    fokus: { TECH: 3, PSY: 3, TEAM: 2, COG: 1 },
    izziv: "Postavi si osebni rekord in ga premagaj januarja.",
    opazuj: ["Poskusi s šibkejšo nogo (število).", "Vodstvo v ekipi pri izbiri pravila."],
    glasIgralca: "Kapetan izbere pravilo turnirja; vsak igralec si zapiše osebni cilj za odmor.",
    trendi: ["avtonomija", "5c", "vsestranskost"],
  },
  "2027-01-11": {
    fokus: { PHY: 3, PSY: 1, TEAM: 1, TECH: 1 },
    izziv: "Test do konca – tvoj rezultat je izhodišče, ne ocena.",
    opazuj: ["Vztrajnost v testu (izstop zaradi utrujenosti / ker »ne gre več«).", "Razumevanje RPE (zna razložiti lestvico 1–10)."],
    glasIgralca: "Igralci na sestanku vprašajo o ciljih priprav; vsak pove svoj osebni cilj.",
    trendi: ["zrelost", "obremenitev", "rae"],
  },
  "rezerva-2027-01-13": {
    fokus: { PHY: 3, TAC: 2, COG: 2, TECH: 1 },
    izziv: "Enakomeren tempo: stožec dosežeš ob signalu, ne prej.",
    opazuj: ["Razporeditev tempa pri intervalih (enakomerno / šprint in padec).", "Tretji igralec v pozicijski igri (se ponudi / stoji)."],
    glasIgralca: "Igralec sam predlaga prehod v nižjo ali višjo skupino glede na občutek in podatke.",
    trendi: ["obremenitev", "zrelost", "cla"],
  },
  "2027-01-14": {
    fokus: { PHY: 3, TECH: 1, COG: 1, PSY: 1 },
    izziv: "Tehnika pred številom ponovitev.",
    opazuj: ["Koleno nad prsti pri počepu in doskoku.", "Bolečina v kolenu ali peti (rast) – sporoči trenerju."],
    glasIgralca: "Partner pri moči opazuje in pove eno napako izvajalcu.",
    trendi: ["moc", "preventiva", "zrelost"],
  },
  "rezerva-2027-01-15": {
    fokus: { TAC: 2, TEAM: 2, PSY: 2, PHY: 1 },
    izziv: "Vsak ve, kje stoji – brez klica trenerja.",
    opazuj: ["Mesto pri standardni situaciji brez opozorila.", "Odnos do minut (sprejme vlogo, podpira ekipo s klopi)."],
    glasIgralca: "Kapetana ponovita ključno sporočilo; igralci vprašajo o svoji vlogi.",
    trendi: ["glava", "5c", "rae"],
  },
  "2027-01-18": {
    fokus: { TECH: 3, COG: 2, PHY: 3, PSY: 1 },
    izziv: "Prvi dotik stran od pritiska.",
    opazuj: ["Sprejem z nogo, ki je dlje od branilca.", "Pravilna odločitev obrat / povratna podaja pod pritiskom."],
    glasIgralca: "Igralci sami izberejo, kdaj branilec preide iz pasivnega v aktivnega.",
    trendi: ["pregled", "moc", "preventiva"],
  },
  "2027-01-19": {
    fokus: { TAC: 3, PHY: 2, COG: 2, TECH: 1, TEAM: 1 },
    izziv: "Vratar je 11. igralec – povratna podaja ni strah, je načrt.",
    opazuj: ["Odločitev za povratno podajo vratarju pod pritiskom.", "Pravočasen vtek za obrambno linijo."],
    glasIgralca: "Po sektorskem treningu branilci povedo, kdaj so izbrali vratarja in zakaj.",
    trendi: ["cla", "obremenitev", "vsestranskost"],
  },
  "2027-01-21": {
    fokus: { PHY: 3, COG: 2, TAC: 2, TECH: 1 },
    izziv: "Prvi pogled naprej po vsaki osvojeni žogi.",
    opazuj: ["Prvi trije koraki pri pospešku (kratki in močni).", "Vodenje v branilca, preden poda (veže branilca)."],
    glasIgralca: "Vsak igralec dobi nalogo opazovanja za interno igro.",
    trendi: ["moc", "pregled", "zrelost"],
  },
  "2027-01-23": {
    fokus: { TAC: 3, COG: 2, PSY: 2, TEAM: 2, PHY: 2 },
    izziv: "Igraj na drugi poziciji vsaj 10 minut.",
    opazuj: ["Kombinacija namesto duela (število).", "Igra na drugi poziciji (razume vlogo / se izgubi)."],
    glasIgralca: "Kapetan vodi ogrevanje; opazovalci povedo po eno opažanje.",
    trendi: ["vsestranskost", "avtonomija", "zrelost"],
  },
  "2027-01-25": {
    fokus: { PHY: 3, TAC: 2, COG: 2, TECH: 2 },
    izziv: "Po izgubi žoge: 5 sekund vse, potem pametno.",
    opazuj: ["Reakcija po izgubi žoge (takoj na žogo / obstane).", "Koleno pri enonožnih vajah ne pade navznoter."],
    glasIgralca: "Stena sama odloči: povratna podaja ali obrat – trener samo vpraša zakaj.",
    trendi: ["moc", "preventiva", "cla"],
  },
  "2027-01-26": {
    fokus: { TAC: 3, COG: 2, PHY: 2, TEAM: 2 },
    izziv: "Ko je 6 pokrit, si ti tretji.",
    opazuj: ["Ponudba tretjega igralca za pritiskom.", "Zavarovanje med napadom (6 in CB nista v isti liniji)."],
    glasIgralca: "Ekipa pred igro 10v10 sama določi enega »vodjo protipritiska«.",
    trendi: ["cla", "obremenitev", "5c"],
  },
  "2027-01-28": {
    fokus: { PHY: 3, TECH: 2, TAC: 2, COG: 1 },
    izziv: "Napadi zunanjo polovico branilca.",
    opazuj: ["Zaviranje v nizkem položaju pri spremembi smeri.", "Predložek v nevarno cono (da/ne)."],
    glasIgralca: "Krilo samo izbere: prodor ali predložek – po akciji pove zakaj.",
    trendi: ["moc", "preventiva", "vsestranskost"],
  },
  "rezerva-2027-01-29": {
    fokus: { TAC: 2, TEAM: 2, PSY: 1, PHY: 1 },
    izziv: "Ena naloga, popolno izvedena.",
    opazuj: ["Naloga pri standardni situaciji.", "Komunikacija v strukturi gradnje (kliče, pokaže)."],
    glasIgralca: "Kdor je v T1 igral manj, začne – igralci vedo, zakaj.",
    trendi: ["glava", "rae", "5c"],
  },
  "2027-02-01": {
    fokus: { TAC: 3, PHY: 3, TECH: 1, TEAM: 1 },
    izziv: "Pritisk v loku – nikoli naravnost.",
    opazuj: ["Lok pri približevanju (zapre notranjo stran).", "Kritje pod 45° (razdalja)."],
    glasIgralca: "Igralci sami kličejo »SKUPAJ!« ob sprožilcu.",
    trendi: ["moc", "preventiva", "cla"],
  },
  "2027-02-02": {
    fokus: { TAC: 3, TEAM: 3, PHY: 2, COG: 2 },
    izziv: "Presing je skupen – nihče ne teče sam.",
    opazuj: ["Vloga v presingu (pravilna / napačna pozicija ob sprožilcu).", "Prvi pogled naprej po osvojitvi."],
    glasIgralca: "Po linijah: vsaka linija sama razloži svojo nalogo v presingu.",
    trendi: ["cla", "5c", "obremenitev"],
  },
  "2027-02-04": {
    fokus: { PHY: 3, COG: 2, TAC: 2, TECH: 1 },
    izziv: "Osvoji in zaključi v 10 sekundah.",
    opazuj: ["Prva podaja stran od pritiska po osvojitvi.", "Tek v globino takoj (ne čaka žoge)."],
    glasIgralca: "Napadalci se sami dogovorijo, kdo teče v globino in kdo podpira.",
    trendi: ["moc", "pregled", "zrelost"],
  },
  "2027-02-06": {
    fokus: { TAC: 3, TEAM: 2, PSY: 2, PHY: 2, COG: 1 },
    izziv: "Po napaki: reset v 3 sekundah in naslednja akcija.",
    opazuj: ["Odziv na napako (reset / spuščena glava).", "Skupen pritisk ob sprožilcu."],
    glasIgralca: "Kapetan vodi ogrevanje; opazovalci povedo po eno opažanje o presingu.",
    trendi: ["5c", "avtonomija", "vsestranskost"],
  },
  "2027-02-08": {
    fokus: { COG: 3, PHY: 3, TAC: 2, TECH: 1 },
    izziv: "Kombinacija ni sama sebi namen – če je prostor, se obrni.",
    opazuj: ["Izbira: kombinacija ali obrat glede na prostor.", "Tehnika pri največjem volumnu moči (ostane čista)."],
    glasIgralca: "Brez vzorca: napadalci sami najdejo rešitev, trener samo spremeni pravilo.",
    trendi: ["cla", "moc", "preventiva"],
  },
  "2027-02-09": {
    fokus: { TAC: 3, COG: 2, TEAM: 2, PHY: 2 },
    izziv: "Zaprta žoga – naprej, odprta žoga – nazaj.",
    opazuj: ["Branilec: pravilna odločitev linija naprej / nazaj.", "Vloga na poziciji v posesti in brez posesti."],
    glasIgralca: "Branilci sami kličejo »naprej/nazaj« – vodja linije se menja po igri.",
    trendi: ["cla", "vsestranskost", "obremenitev"],
  },
  "2027-02-11": {
    fokus: { PHY: 3, TECH: 2, COG: 2, TAC: 1 },
    izziv: "Sproščeno hitro – obraz in ramena mehka.",
    opazuj: ["Odločitev protinapad ali zadržanje žoge.", "Tek v cono v zadnjem trenutku pri predložku."],
    glasIgralca: "Igralec po protinapadu pove, zakaj je napadel ali zadržal žogo.",
    trendi: ["moc", "zrelost", "pregled"],
  },
  "rezerva-2027-02-12": {
    fokus: { TAC: 2, TEAM: 2, PSY: 1, PHY: 1 },
    izziv: "Ko slišiš sprožilec, si že na poti.",
    opazuj: ["Reakcija na klic sprožilca (v 1 s).", "Naloga pri prostem udarcu v obrambi."],
    glasIgralca: "Kapetana povesta ključno sporočilo za tekmo.",
    trendi: ["5c", "glava", "avtonomija"],
  },
  "2027-02-15": {
    fokus: { TECH: 3, COG: 2, PHY: 1, PSY: 1 },
    izziv: "Finta 2 metra pred branilcem – ne prej.",
    opazuj: ["Pogum za 1v1 (poskus šteje).", "Trenutek finte glede na težo branilca."],
    glasIgralca: "Igralec sam izbere svojo finto in jo pokaže skupini.",
    trendi: ["obremenitev", "cla", "moc"],
  },
  "2027-02-16": {
    fokus: { TECH: 3, PSY: 2, COG: 2, TEAM: 1 },
    izziv: "Moj cilj, moje ponovitve – štejem uspele.",
    opazuj: ["Ali igralec v igri 9v9 poišče situacijo za svoj IDP.", "Samoocena po ponovitvi (zna povedati vzrok)."],
    glasIgralca: "Igralec sam izbere postajo po svojem individualnem cilju in šteje uspele ponovitve.",
    trendi: ["obremenitev", "avtonomija", "glava"],
  },
  "2027-02-18": {
    fokus: { PHY: 2, TECH: 2, PSY: 2, TEAM: 2 },
    izziv: "Sproščeno hitro – in po treningu spanec ≥ 9 ur.",
    opazuj: ["Sproščenost pri letečem šprintu.", "Utemeljitev pravila, ki ga izbere ekipa."],
    glasIgralca: "Ekipe same izberejo pravila igre 6v6 in jih po seriji ocenijo.",
    trendi: ["obremenitev", "spanje", "avtonomija"],
  },
  "2027-02-22": {
    fokus: { TAC: 3, PHY: 3, TEAM: 2, COG: 2, PSY: 1 },
    izziv: "Izgubil sem žogo? Prvi korak proti njej v 1 sekundi.",
    opazuj: ["Odziv po lastni izgubi (takoj napade / obstane).", "Kdo kliče »NAZAJ!« in »3 + 1!«."],
    glasIgralca: "Branilci sami vodijo klic »3 + 1!«; po seriji ekipa pove, kdaj je bil presing smiseln.",
    trendi: ["cla", "moc", "5c"],
  },
  "2027-02-23": {
    fokus: { TAC: 3, COG: 3, TECH: 2, TEAM: 1 },
    izziv: "Prva misel naprej – preden dobiš žogo, poišči linijo, skozi katero lahko igraš.",
    opazuj: ["Pogum pri podaji skozi linijo (poskus šteje).", "Razgled pred sprejemom pri stoperjih in 6."],
    glasIgralca: "Stoperja sama izbereta, kdaj privabiti pritisk in kdaj igrati skozi; trener samo vpraša »zakaj?«.",
    trendi: ["pregled", "cla", "avtonomija"],
  },
  "2027-02-25": {
    fokus: { PHY: 3, COG: 2, TAC: 2, TECH: 1 },
    izziv: "Po osvojitvi najprej pogled naprej – šele nato podaja.",
    opazuj: ["Odločitev hiter napad / varovanje žoge.", "Kdo se vključi v 3 teke v prvih 5 s."],
    glasIgralca: "Po vsakem prehodu igralec, ki je osvojil žogo, pove, zakaj je izbral hiter napad ali varovanje.",
    trendi: ["moc", "pregled", "zrelost"],
  },
  "rezerva-2027-02-26": {
    fokus: { TAC: 2, TEAM: 2, COG: 2, PSY: 1 },
    izziv: "Poznaj svojo vlogo pri vseh treh različicah – brez vprašanja trenerju.",
    opazuj: ["Kdo pozna vloge brez lista.", "Odločitev za hitro izvajanje."],
    glasIgralca: "Kapetan izbere različico z znakom; igralci sami predlagajo četrto različico za naslednji teden.",
    trendi: ["avtonomija", "glava", "5c"],
  },
  "2027-03-01": {
    fokus: { TAC: 3, TEAM: 3, COG: 2, PHY: 1 },
    izziv: "Govori! Vsaka podaja nasprotnika = en kratek klic.",
    opazuj: ["Komunikacija v liniji (kdo vodi, kdo molči).", "Prepoznavanje sprožilca skupaj z ekipo."],
    glasIgralca: "Vodja klicev se menja po seriji; linija sama pove, kje se je razvlekla čez 35 m.",
    trendi: ["cla", "5c", "vsestranskost"],
  },
  "2027-03-02": {
    fokus: { TAC: 3, COG: 3, PHY: 2, TEAM: 2, PSY: 1 },
    izziv: "V vsakem trenutku vedi prvo odločitev – SKOZI, ZDAJ, NAZAJ, SKUPAJ, VEN.",
    opazuj: ["Hitrost prepoznavanja trenutka po izgubi ali osvojitvi.", "Vodje: ali popravljajo s klici brez trenerja."],
    glasIgralca: "V odmoru 11v11 vodje povedo trenutek z največ napakami in en popravek; trener samo dopolni.",
    trendi: ["cla", "obremenitev", "avtonomija"],
  },
  "2027-03-04": {
    fokus: { TAC: 2, TECH: 2, PHY: 2, PSY: 2, TEAM: 1 },
    izziv: "Napadi žogo v najvišji točki – brez strahu pred dvobojem v zraku.",
    opazuj: ["Pogum pri igri z glavo (pri mlajših/manjših igralcih po zrelosti).", "Prvi tek v protinapad po izbiti žogi."],
    glasIgralca: "Igralci v coni sami določijo, kdo izstopi ob kratki izvedbi.",
    trendi: ["zrelost", "preventiva", "glava"],
  },
  "rezerva-2027-03-05": {
    fokus: { TAC: 2, TEAM: 2, PSY: 2, PHY: 1 },
    izziv: "Tri sporočila za generalko – povej jih s svojimi besedami.",
    opazuj: ["Reakcija na klic trenutka (v 1 s).", "Samozavest pred generalko (govorica telesa)."],
    glasIgralca: "Vodje povedo fokus za generalko; vsak igralec pove svojo vlogo pri kotu.",
    trendi: ["5c", "glava", "spanje"],
  },
  "2027-03-08": {
    fokus: { TAC: 2, PHY: 2, TECH: 2, COG: 1 },
    izziv: "Centralni: pred predložkom pogled čez ramo – kje je napadalec?",
    opazuj: ["Bočni branilec usmeri navznoter (k pomoči).", "Kakovost doskoka pri kontrastnih vajah."],
    glasIgralca: "Zadnja linija se po vsaki seriji sama dogovori, kdo je kriv za prejet zaključek in kaj popravi.",
    trendi: ["obremenitev", "moc", "glava"],
  },
  "2027-03-09": {
    fokus: { TAC: 3, COG: 2, TEAM: 2, PSY: 1 },
    izziv: "Preštej jih, preden dobiš žogo: dva – 6 dol, trije – 8 dol.",
    opazuj: ["Spust 6 ali 8 pred prvo podajo vratarja.", "Skupni klic GOR pri pritisku."],
    glasIgralca: "Vodje v odmoru igre 11v11 povedo eno sporočilo ekipi.",
    trendi: ["cla", "pregled", "avtonomija"],
  },
  "2027-03-11": {
    fokus: { PHY: 2, TECH: 2, COG: 2, PSY: 1 },
    izziv: "Po osvojitvi: več nas kot njih = naprej.",
    opazuj: ["Prva podaja naprej po osvojitvi.", "Sproščenost pri letečem šprintu."],
    glasIgralca: "Igralci sami izberejo stran strela po pogledu na vratarja.",
    trendi: ["obremenitev", "spanje", "pregled"],
  },
  "2027-03-12": {
    fokus: { TEAM: 2, PSY: 2, TAC: 2 },
    izziv: "Tri sporočila za prvo tekmo – povej jih s svojimi besedami.",
    opazuj: ["Vsak pozna vlogo pri kotu.", "Samozavest in mir pred prvo tekmo."],
    glasIgralca: "Vodje povedo fokus ekipe za tekmo 13. 3.",
    trendi: ["5c", "glava", "spanje"],
  },
};

// --- Analiza tekme → naslednji trening ------------------------------------------

export type PraviloAnalize = {
  kazalnik: string; // id iz lib/vrednotenje.ts
  /** "slabse" = slabše kot na prejšnji tekmi; "prag" = vrednost čez prag. */
  sprozi: "slabse" | "prag";
  prag?: number;
  prilagoditev: string;
  /** Razvojni pogled: kaj to pomeni za posameznika (IDP). */
  razvoj: string;
  /** Trening, ki je vzorec za to prilagoditev. */
  vzorec: string;
};

export const pravilaAnalize: PraviloAnalize[] = [
  {
    kazalnik: "dueli",
    sprozi: "slabse",
    prilagoditev: "Pozicijska igra z omejitvijo preigravanja v srednji coni in vprašanjem »kdo je bil prost?«; izziv dneva: pogled pred sprejemom.",
    razvoj: "Pri igralcih z največ izgubami v duelu v posnetku preštej poglede pred sprejemom – pogosto je vzrok pregled, ne tehnika.",
    vzorec: "2026-12-08",
  },
  {
    kazalnik: "kombinacije",
    sprozi: "slabse",
    prilagoditev: "Vzorec tretjega igralca (Y) v ogrevanju, nato sektorska gradnja do 8-ke med linijami z dvojno točko.",
    razvoj: "Vezisti (6, 8): individualna naloga »ponudi se za pritiskom« in 2 opazovanji na trening.",
    vzorec: "2027-01-26",
  },
  {
    kazalnik: "kanali",
    sprozi: "prag",
    prag: 3,
    prilagoditev: "Igra s 5 kanali, dvojna točka za gol po menjavi strani; igralci sami kličejo kanale.",
    razvoj: "Bočni branilci in krila: dolga podaja po tleh z obema nogama (tehnični blok 10 min).",
    vzorec: "predloga-pozicijska-igra",
  },
  {
    kazalnik: "med-linijami",
    sprozi: "slabse",
    prilagoditev: "Kompaktnost: 6v6 z 2 linijama in pravilom razdalje med linijami (≤ 12 m); vezni pokrivajo prostor za seboj.",
    razvoj: "Vezisti: pogled za hrbet pred premikom (scanning tudi v obrambi).",
    vzorec: "2027-02-02",
  },
  {
    kazalnik: "osvojene",
    sprozi: "slabse",
    prilagoditev: "5v5 + 2 s presingom na sprožilec, osvojitev na nasprotnikovi polovici šteje dvojno; igralci kličejo »SKUPAJ!«.",
    razvoj: "Napadalci: lok pri pritisku (individualna tehnika 1v1 → 2v2 v kanalu).",
    vzorec: "2027-02-08",
  },
  {
    kazalnik: "za-linijo",
    sprozi: "slabse",
    prilagoditev: "Presing proti gradnji, ki igra tudi dolgo: zaprta / odprta žoga, vratar visoko za linijo.",
    razvoj: "Branilci: vodja linije se menja – vsak branilec enkrat kliče »naprej/nazaj« (odgovornost, komunikacija).",
    vzorec: "2027-02-09",
  },
  {
    kazalnik: "protipritisk",
    sprozi: "slabse",
    prilagoditev: "4v4 + 4 jokerji s protipritiskom: točka za osvojitev v 5 s blizu mesta izgube; najbližji napade žogo in ji zapre pot naprej, druga in tretja linija se strneta (PO2).",
    razvoj: "Najbližji igralec ob izgubi: reakcija v < 2 s (izziv dneva). Opazuj 3–4 igralce, ki po izgubi obstanejo – pogosto je vzrok utrujenost ali odziv na napako (5C), ne volja.",
    vzorec: "2027-01-25",
  },
  {
    kazalnik: "protinapadi",
    sprozi: "slabse",
    prilagoditev: "Zavarovanje 3 + 1 v igri na velika gola (prekršek = prosti strel nasprotniku, če je za žogo manj kot 3 + 1) in preklop na umik, ko nosilec ni pod pritiskom ali smo v manjšini (PO1, PO3).",
    razvoj: "6, centralna branilca in bočni šibke strani: kdo kliče zavarovanje (»3 + 1!«) – odgovornost se menja po igrah (vodenje, komunikacija).",
    vzorec: "2027-01-26",
  },
  {
    kazalnik: "podaje-pritisk",
    sprozi: "prag",
    prag: 65,
    prilagoditev: "Več reprezentativnih rondov (2 dotika) in sprejema pod pritiskom 1 + 1 v ogrevanju.",
    razvoj: "Igralci z najnižjo natančnostjo: sprejem z nogo, ki je dlje od branilca – osebni izziv za 2 tedna.",
    vzorec: "2027-01-18",
  },
];

/** Razvojni signali posameznika iz ocen in minut (orodje jih izračuna v brskalniku). */
export const signaliIgralcev = [
  { id: "minute", opis: "Manj kot 30 minut na zadnjih 2 tekmah", ukrep: "Razvojne minute: dopolnilni trening (MD+1) in prednost pri začetni postavi naslednjič." },
  { id: "padec", opis: "Ocena padla za ≥ 1,5 med zadnjima tekmama", ukrep: "Kratek pogovor 1 : 1 (vprašanja, ne očitki) in pregled obremenitve, spanja in rasti." },
  { id: "rast", opis: "Ocena ≥ 8 na zadnjih 2 tekmah", ukrep: "Višji izziv: trening z višjo skupino ali nova vloga (vodja linije, druga pozicija)." },
];
