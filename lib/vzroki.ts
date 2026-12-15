// Analiziraj problem (FCIS 0.2): od opaženega problema do hipoteze, preizkusa z vajo iz aplikacije in merila.
// Pravila, ne umetna inteligenca: hipoteze so razvrščene po ujemanju z opažanji; trener odloča.
// Brez imen igralcev – zapisi se shranijo samo v trenerjevi zasebni shrambi (ključ "vzroki").

export type Opazanje = { id: string; besedilo: string };
export type Problem = { id: string; naslov: string; faza: string; hipoteze: string[] };
export type Hipoteza = {
  id: string;
  naslov: string;
  mehanizem: string;
  alternativne: string[];
  podatki: string[];
  preizkus: string;
  merilo: string;
  smer: "vec" | "manj";
  neveljavna: string;
  opazanja: Record<string, number>;
  pritisk?: string[];
  vaja: { naslov: string; href: string };
};

export const VZROKI_VERZIJA = "0.2";

export const PRITISK = ["visok pritisk", "srednji blok", "nizek blok", "nejasno"];

export const OPAZANJA: Opazanje[] = [
  { id: "pregled", besedilo: "Pred sprejemom redko pogledajo okoli sebe" },
  { id: "zaprt", besedilo: "Žogo sprejemajo z zaprtim telesom (hrbet proti igri)" },
  { id: "koti", besedilo: "Nosilec žoge nima bližnje možnosti podaje pod kotom" },
  { id: "razdalje", besedilo: "Razdalje med igralci ali linijami so prevelike ali premajhne" },
  { id: "pozno", besedilo: "Odločitev pod pritiskom pride prepozno" },
  { id: "dotik", besedilo: "Prvi dotik uide ali ustavi žogo na mestu" },
  { id: "tretji", besedilo: "Ne vidijo tretjega igralca (naprej prek odbitka)" },
  { id: "ozko", besedilo: "Vsi se zberejo na strani žoge, prosta stran je prazna" },
  { id: "cona", besedilo: "V naslednjo cono teče premalo igralcev" },
  { id: "sam", besedilo: "Pritiska en igralec, drugi ne sledijo" },
  { id: "sredina", besedilo: "Nasprotnik pride skozi sredino med našimi linijami" },
  { id: "globina", besedilo: "Po izgubi nihče ne zavaruje prostora za žogo" },
  { id: "reakcija", besedilo: "Po izgubi se najbližji igralec ne odzove takoj" },
  { id: "nazaj", besedilo: "Po osvojitvi igramo nazaj ali vstran in priložnost mine" },
];

export const PROBLEMI: Problem[] = [
  { id: "izgradnja", naslov: "Izgubljamo žogo pri izgradnji napada", faza: "Napad", hipoteze: ["pregled", "orientacija", "koti", "razdalje", "dotik", "tretji"] },
  { id: "posest", naslov: "Izgubljamo žogo v posesti na sredini", faza: "Napad", hipoteze: ["pregled", "orientacija", "dotik", "tretji", "gibanje", "sirina"] },
  { id: "priloznosti", naslov: "Težko ustvarjamo priložnosti", faza: "Napad", hipoteze: ["tretji", "gibanje", "sirina", "cona"] },
  { id: "pritisk", naslov: "Nasprotnik prelahko preigra naš pritisk", faza: "Obramba", hipoteze: ["sprozilec", "podpora", "razdalje"] },
  { id: "po-izgubi", naslov: "Slabo reagiramo po izgubi žoge", faza: "Prehod v obrambo", hipoteze: ["varovanje", "reakcija", "razdalje"] },
  { id: "po-osvojitvi", naslov: "Po osvojitvi žoge ne izkoristimo prostora", faza: "Prehod v napad", hipoteze: ["prenos", "cona"] },
];

export const HIPOTEZE: Hipoteza[] = [
  {
    id: "pregled",
    naslov: "Premalo informacij pred sprejemom",
    mehanizem: "Igralec ne ve, kje je pritisk in kje prostor, zato po sprejemu šele išče rešitev – in takrat je branilec že pri njem.",
    alternativne: ["Pogleda, a informacije ne zna uporabiti (problem odločanja, ne zaznave).", "Soigralci ne ponudijo možnosti, zato pogled nima česa najti.", "Tempo nasprotnika je za zdaj previsok za našo raven."],
    podatki: ["Koliko sprejemov vezistov ima pogled čez ramo pred žogo (10 zaporednih)?", "Ali se izgube dogajajo po sprejemu ali po podaji?"],
    preizkus: "Dva treninga z vajo racionalnega odločanja (klici in barve pred sprejemom), nato isto štetje v igri.",
    merilo: "Sprejemi s pogledom pred žogo na 10 sprejemov",
    smer: "vec",
    neveljavna: "Pogledov je več, izgub pa ne manj → vzrok je drugje (odločitev, podpora).",
    opazanja: { pregled: 3, pozno: 2, zaprt: 1 },
    pritisk: ["visok pritisk", "srednji blok"],
    vaja: { naslov: "Racionalno odločanje – vaje po stopnjah", href: "/metodika#vaje-odlocanje" },
  },
  {
    id: "orientacija",
    naslov: "Zaprta orientacija telesa pri sprejemu",
    mehanizem: "S hrbtom proti igri igralec vidi samo nazaj; tudi ko je prostor naprej, ga ne more uporabiti.",
    alternativne: ["Podaja prihaja na napačno nogo ali prepočasi.", "Igralec stoji preblizu branilca in nima časa za odpiranje."],
    podatki: ["Delež sprejemov z odprtim telesom pri vezistih in bočnih (10 sprejemov).", "Kakovost podaj, ki pridejo do sprejemalca."],
    preizkus: "Vaja prvega dotika v prostor (pobeg pred lovcem) 2 × na teden, nato štetje v igri na velikem polju.",
    merilo: "Sprejemi z odprtim telesom na 10 sprejemov",
    smer: "vec",
    neveljavna: "Sprejemov z odprtim telesom je več, napredovanj pa ne – problem je v podpori ali odločitvi.",
    opazanja: { zaprt: 3, dotik: 2, pregled: 1 },
    pritisk: ["visok pritisk"],
    vaja: { naslov: "Hitrost z žogo – prvi dotik v prostor", href: "/metodika#hitrost-z-zogo" },
  },
  {
    id: "koti",
    naslov: "Manjkajo podporni koti ob nosilcu žoge",
    mehanizem: "Soigralci stojijo v isti liniji ali za branilcem, zato nosilec nima varne bližnje podaje in igra dolgo ali izgubi žogo.",
    alternativne: ["Koti so, a podaja je prepočasna.", "Nasprotnik pritiska z več igralci, kot jih imamo v izhodu (številčni problem)."],
    podatki: ["Pri koliko izhodih ima nosilec vsaj 2 možnosti podaje?", "Število naših in njihovih igralcev v coni izhoda."],
    preizkus: "Vaja izhoda z vratarjem in šestico proti pritisku treh (raven B–C), 2 treninga.",
    merilo: "Izhodi z vsaj 2 možnostma podaje na 10 izhodov",
    smer: "vec",
    neveljavna: "Možnosti sta dve, izgube v izhodu pa ostajajo → preveri sprejem in odločitev.",
    opazanja: { koti: 3, razdalje: 1, pozno: 1 },
    pritisk: ["visok pritisk"],
    vaja: { naslov: "Izhod z vratarjem in šestico proti pritisku treh", href: "/metodika#proti-343" },
  },
  {
    id: "razdalje",
    naslov: "Neusklajene razdalje med igralci in linijami",
    mehanizem: "Prevelike razdalje odprejo prostor nasprotniku in podaljšajo podaje; premajhne zgostijo igro in olajšajo pritisk.",
    alternativne: ["Igralci razdalje poznajo, a jih zaradi utrujenosti ne vzdržijo (zadnjih 15 minut).", "Velikost igrišča na tekmi se razlikuje od treninga."],
    podatki: ["Razdalja med zadnjo in prvo linijo v 5 posnetih situacijah (ocena v metrih).", "Ali se problem pojavi bolj ob koncu polčasa?"],
    preizkus: "Vaja »Rotiraj skupaj« (7 proti 6 + vratar) z omejitvijo razdalje med linijami.",
    merilo: "Situacije z ustrezno razdaljo med linijami na 10 opazovanih",
    smer: "vec",
    neveljavna: "Razdalje so na treningu dobre, na tekmi ne – preveri obremenitev in koncentracijo, ne znanja.",
    opazanja: { razdalje: 3, koti: 1, sredina: 1, globina: 1 },
    vaja: { naslov: "Rotiraj skupaj: 7 proti 6 + vratar", href: "/metodika#rot-3" },
  },
  {
    id: "dotik",
    naslov: "Prvi dotik ne pripravi naslednje akcije",
    mehanizem: "Žoga po sprejemu obstane ali odskoči, igralec potrebuje drugi dotik in izgubi čas, ki ga je imel.",
    alternativne: ["Tehnika je dobra, a igralec ne ve, kam naj gre (odločitev pred sprejemom).", "Slabo igrišče ali žoga."],
    podatki: ["Delež sprejemov, ki gredo v prostor (ne na mestu), na 10 sprejemov.", "Isto štetje na treningu brez pritiska – za primerjavo."],
    preizkus: "Postaje hitrosti z žogo s poudarkom na prvem dotiku, nato igra z omejitvijo na 2 dotika.",
    merilo: "Prvi dotiki v prostor na 10 sprejemov",
    smer: "vec",
    neveljavna: "Brez pritiska je dotik dober, pod pritiskom ne → problem je pregled ali odločitev.",
    opazanja: { dotik: 3, zaprt: 1, pozno: 1 },
    vaja: { naslov: "Hitrost z žogo – 6 vaj od reakcije do igre", href: "/metodika#hitrost-z-zogo" },
  },
  {
    id: "tretji",
    naslov: "Tretji igralec ni prepoznan",
    mehanizem: "Igralci iščejo samo naslednjo podajo, ne pa podaje naprej prek odbitka, zato igra ostane pred obrambo.",
    alternativne: ["Napadalec ne ponudi odbitka (gibanje), ne vezist (zaznava).", "Nasprotnik dobro zapira sredino in je igra po strani pravilna izbira."],
    podatki: ["Koliko kombinacij gor–nazaj–skozi v 10 minutah igre?", "Ali je bil odbitek ponujen in ni bil uporabljen?"],
    preizkus: "Vaja gor–nazaj–skozi prek devetke in osmice, 2 treninga, nato štetje v igri.",
    merilo: "Kombinacije s tretjim igralcem v 10 minutah igre",
    smer: "vec",
    neveljavna: "Kombinacij je več, napredovanj v zadnjo tretjino pa ne → preveri gibanje v naslednjo cono.",
    opazanja: { tretji: 3, pozno: 1, koti: 1 },
    pritisk: ["srednji blok"],
    vaja: { naslov: "Gor–nazaj–skozi prek devetke in osmice", href: "/metodika#tv-2" },
  },
  {
    id: "gibanje",
    naslov: "Naslednja možnost ni pravočasno ustvarjena",
    mehanizem: "Igralci brez žoge čakajo; prostor ne nastane, ker ga nihče ne odpre z rotacijo ali tekom.",
    alternativne: ["Gibanje je, a podaja zamuja (pregled nosilca).", "Nasprotnik brani nizko in prostora za zadnjo linijo ni."],
    podatki: ["Koliko akcij ima sproženo zaporedje 1-2-3 (vezist – napadalec – bočni)?", "Ali branilec sledi ali ostane?"],
    preizkus: "Vaje rotacije za prostor (sektor → sledi ali ostane), 2–3 treningi.",
    merilo: "Akcije z rotacijo, ki odpre prostor, na 10 napadov",
    smer: "vec",
    neveljavna: "Rotacij je več, podaj v odprti prostor pa ne → problem je v nosilcu žoge.",
    opazanja: { koti: 1, tretji: 2, cona: 2 },
    pritisk: ["srednji blok", "nizek blok"],
    vaja: { naslov: "Ustvarjanje prostora z rotacijo 1-2-3", href: "/metodika#rotacija-prostor" },
  },
  {
    id: "sirina",
    naslov: "Neustrezna razporeditev širine in globine",
    mehanizem: "Ko so vsi na strani žoge, nasprotnik zgosti en prostor; prosta stran ostane neuporabljena.",
    alternativne: ["Širina je, a menjava strani je prepočasna (preveč dotikov).", "Krila so namerno notri po dogovoru za to tekmo."],
    podatki: ["Koliko menjav strani v 10 minutah in koliko dotikov porabimo zanje?", "Položaj kril ob izgubi."],
    preizkus: "Vaja menjave strani prek šestice na velikem polju, 2 treninga.",
    merilo: "Menjave strani v največ 3 podajah na 10 minut",
    smer: "vec",
    neveljavna: "Menjav je več, napadov po prosti strani pa ne → preveri 1 proti 1 in prihod v cono.",
    opazanja: { ozko: 3, razdalje: 2, cona: 1 },
    pritisk: ["srednji blok", "nizek blok"],
    vaja: { naslov: "Menjava strani prek šestice", href: "/metodika#tv-5" },
  },
  {
    id: "cona",
    naslov: "Premalo igralcev napada naslednjo cono",
    mehanizem: "Žoga pride naprej, igralci pa ne; napadalec ostane sam proti več branilcem.",
    alternativne: ["Igralci tečejo, a prepozno (prehod iz obrambe).", "Namerno varovanje zadaj zaradi nevarnega protinapada nasprotnika."],
    podatki: ["Koliko naših igralcev je v kazenskem prostoru ob predložku ali zadnji podaji?", "Čas od podaje v zadnjo tretjino do prihoda drugega igralca."],
    preizkus: "Vaja teka v polprostor, nato igra s pravilom: gol velja, če so v zadnji tretjini vsaj trije.",
    merilo: "Napadi z vsaj 3 igralci v zadnji tretjini na 10 napadov",
    smer: "vec",
    neveljavna: "Igralcev je dovolj, priložnosti pa ne → preveri zadnjo podajo in zaključek.",
    opazanja: { cona: 3, pozno: 1, nazaj: 1 },
    pritisk: ["nizek blok"],
    vaja: { naslov: "Tek v polprostor – vrzel med bočnim in zunanjim branilcem", href: "/metodika#tv-11" },
  },
  {
    id: "sprozilec",
    naslov: "Sprožilec pritiska ni prepoznan enotno",
    mehanizem: "Če ne pritiskajo vsi na isti znak, nasprotnik najde prostega igralca med našimi linijami.",
    alternativne: ["Sprožilec poznajo, a kondicijsko ne zmorejo (konec polčasa).", "Nasprotnik igra dolgo in sprožilca ni."],
    podatki: ["Koliko pritiskov je skupnih (vsaj 3 igralci v 2 sekundah)?", "Kje nasprotnik preide naš pritisk?"],
    preizkus: "Vaja visokega pritiska na sprožilec z zaklenjeno sredino, 2 treninga.",
    merilo: "Skupni pritiski na 10 sprožilcev",
    smer: "vec",
    neveljavna: "Pritiski so skupni, nasprotnik pa še vedno pride skozi → preveri razdalje in kritje sence.",
    opazanja: { sam: 3, sredina: 2 },
    pritisk: ["visok pritisk"],
    vaja: { naslov: "Visok pritisk na sprožilec – zaklenjena sredina", href: "/metodika#tv-9" },
  },
  {
    id: "podpora",
    naslov: "Prvi pritiskajoči nima podpore",
    mehanizem: "Prvi igralec napade žogo, drugi ne zapre najbližje podaje; ena podaja preide oba.",
    alternativne: ["Prvi pritiska prehitro in brez zaprte sence.", "Številčno smo v manjšini v tem prostoru."],
    podatki: ["Razdalja drugega igralca od prvega ob podaji nasprotnika (ocena).", "Kolikokrat nas preigra ena sama podaja?"],
    preizkus: "Igra 6 proti 6 na 8 vrat s točko za osvojitev v 5 sekundah, nato štetje v igri.",
    merilo: "Pritiski, ki jih preide ena podaja, na 10 pritiskov",
    smer: "manj",
    neveljavna: "Podpora je bližje, preigravanj pa ne manj → preveri sprožilec in višino obrambne linije.",
    opazanja: { sredina: 3, sam: 2, razdalje: 1 },
    pritisk: ["visok pritisk", "srednji blok"],
    vaja: { naslov: "Prehodi med dvema prostoroma – 6 proti 6 na 8 vrat", href: "/metodika#dva-prostora" },
  },
  {
    id: "varovanje",
    naslov: "Ni takojšnjega varovanja globine po izgubi",
    mehanizem: "Ko vsi napadajo, za žogo ni nikogar; prva podaja nasprotnika gre v prazen prostor.",
    alternativne: ["Varovanje je, a je predaleč (prevelike razdalje).", "Izguba je na nevarnem mestu zaradi tvegane podaje."],
    podatki: ["Koliko igralcev je za žogo v trenutku izgube?", "Kje izgubljamo žogo (cona)?"],
    preizkus: "Igra z nalogo varovanja: ob vsakem napadu dva igralca ostaneta za žogo; nato štetje v igri.",
    merilo: "Izgube z vsaj 2 igralcema za žogo na 10 izgub",
    smer: "vec",
    neveljavna: "Varovanje je, protinapadov pa ne manj → preveri prvo reakcijo in mesto izgube.",
    opazanja: { globina: 3, razdalje: 1 },
    vaja: { naslov: "Prehod iz napada v obrambo – principi", href: "/metodika#prehod-obramba" },
  },
  {
    id: "reakcija",
    naslov: "Prva reakcija po izgubi je počasna ali neusklajena",
    mehanizem: "Prve 2–3 sekunde po izgubi odločijo; če najbližji ne napade žoge takoj, nasprotnik dvigne glavo.",
    alternativne: ["Igralci so utrujeni (obremenitev tedna).", "Dogovor je za takojšen umik in ne za protipritisk."],
    podatki: ["Čas do prvega napada žoge po izgubi (ocena v sekundah, 10 izgub).", "Delež osvojitev v 5 sekundah."],
    preizkus: "Igra s pravilom 5 sekund (točka za osvojitev v 5 sekundah), 2 treninga.",
    merilo: "Osvojitve v 5 sekundah na 10 izgub",
    smer: "vec",
    neveljavna: "Reakcija je hitrejša, osvojitev pa ne več → preveri razdalje in podporo.",
    opazanja: { reakcija: 3, globina: 1, sam: 1 },
    vaja: { naslov: "Prehodi med dvema prostoroma – 6 proti 6 na 8 vrat", href: "/metodika#dva-prostora" },
  },
  {
    id: "prenos",
    naslov: "Po osvojitvi prepočasi prenesemo žogo naprej",
    mehanizem: "Prva podaja po osvojitvi gre nazaj; nasprotnik se v tem času postavi.",
    alternativne: ["Ni bilo nikogar naprej (gibanje ob osvojitvi).", "Osvojitev je globoko pod pritiskom in je varna podaja pravilna."],
    podatki: ["Smer prve podaje po osvojitvi (naprej / vstran / nazaj) pri 10 osvojitvah.", "Kje osvajamo žogo?"],
    preizkus: "Vaja hitrega izhoda po osvojeni žogi globoko, nato hiter napad, preden se obramba postavi.",
    merilo: "Prve podaje naprej po osvojitvi na 10 osvojitev",
    smer: "vec",
    neveljavna: "Podaj naprej je več, izgub pa tudi → igralci še ne berejo, kdaj je naprej mogoče.",
    opazanja: { nazaj: 3, cona: 1 },
    vaja: { naslov: "Hiter izhod po osvojeni žogi globoko", href: "/metodika#tv-3" },
  },
];

export const POSTEN = [
  "Ujemanje z opažanji je namig, ne dokaz. Korelacija ni vzročnost.",
  "Eno izboljšanje ne potrdi hipoteze – potrebne so ponovitve v podobnih pogojih.",
  "Če podatkov ni dovolj, sistem to pove in ne ugiba.",
  "Odloča trener: hipotezo izbere, preizkusi in potrdi ali zavrže.",
];

// ─── Generator vaj: vajo sestavi sam iz oblike, hipoteze in okoliščin (brez zunanjih virov). ───
// Koordinate so deleži igrišča (0–1); napad od leve proti desni, desna stran (2, 7) spodaj.
type Tocka = [number, number, string?];
export type Oblika = {
  id: string;
  ime: string;
  jedro: { A: number; B: number; N: number; GK: number };
  dolzina: number; // m pri jedru (vodoravno)
  sirina: number; // m pri jedru (navpično)
  delo: number; // min na serijo
  dodajN: boolean; // ostanek igralcev kot nevtralci
  obramba?: boolean; // vaja za naše branjenje (pritisk, prehod)
  A: Tocka[]; B: Tocka[]; N: Tocka[]; GK: Tocka[];
  cone?: { x: number; y: number; s: number; v: number; oznaka?: string; poudarjena?: boolean }[];
  goli?: { x: number; y: number; v: number; navpicen?: boolean }[];
  puscice?: { od: [string, number]; do: [string, number] | [number, number]; vrsta: "podaja" | "tek" | "vodenje"; oznaka?: string }[];
  igra: string;
};

export const OBLIKE: Oblika[] = [
  {
    id: "posest", ime: "Posest s smerjo", jedro: { A: 4, B: 4, N: 3, GK: 0 }, dolzina: 30, sirina: 24, delo: 3, dodajN: true,
    A: [[0.28, 0.25, "6"], [0.3, 0.78, "8"], [0.62, 0.3, "10"], [0.6, 0.74, "4"], [0.45, 0.1, "2"], [0.45, 0.9, "3"]],
    B: [[0.4, 0.5], [0.45, 0.22], [0.52, 0.8], [0.72, 0.5], [0.2, 0.5], [0.8, 0.2]],
    N: [[0.02, 0.5, "N"], [0.98, 0.5, "N"], [0.5, 0.5, "N"], [0.5, 0.02, "N"], [0.5, 0.98, "N"]],
    GK: [],
    puscice: [{ od: ["N", 0], do: ["A", 0], vrsta: "podaja", oznaka: "1" }, { od: ["A", 0], do: ["N", 2], vrsta: "podaja", oznaka: "2" }, { od: ["N", 2], do: ["N", 1], vrsta: "podaja", oznaka: "3" }],
    igra: "Ekipa v posesti z nevtralci igra od enega končnega nevtralca do drugega; nevtralci igrajo z ekipo v posesti. Ob izgubi se vlogi zamenjata takoj.",
  },
  {
    id: "izhod", ime: "Izhod proti pritisku", jedro: { A: 7, B: 3, N: 0, GK: 1 }, dolzina: 42, sirina: 45, delo: 4, dodajN: false,
    A: [[0.18, 0.32, "5"], [0.18, 0.68, "4"], [0.32, 0.1, "3"], [0.32, 0.9, "2"], [0.36, 0.5, "6"], [0.9, 0.35, "8"], [0.9, 0.65, "10"]],
    B: [[0.27, 0.5, "9"], [0.3, 0.26], [0.3, 0.74], [0.5, 0.5], [0.52, 0.25], [0.52, 0.75]],
    N: [], GK: [[0.03, 0.5, "GK"]],
    cone: [{ x: 0.82, y: 0, s: 0.18, v: 1, oznaka: "ciljna cona", poudarjena: true }],
    goli: [{ x: 0, y: 0.5, v: 7.32, navpicen: true }],
    puscice: [{ od: ["GK", 0], do: ["A", 1], vrsta: "podaja", oznaka: "1" }, { od: ["A", 1], do: ["A", 4], vrsta: "podaja", oznaka: "2" }, { od: ["A", 4], do: ["A", 5], vrsta: "podaja", oznaka: "3" }],
    igra: "Vratar začne izhod; naši igrajo do podaje v ciljno cono k osmici ali desetki. Branilci ob osvojitvi napadajo velika vrata.",
  },
  {
    id: "tretji", ime: "Napredovanje v treh conah", jedro: { A: 6, B: 4, N: 0, GK: 1 }, dolzina: 45, sirina: 36, delo: 4, dodajN: true,
    A: [[0.1, 0.33, "5"], [0.1, 0.67, "4"], [0.3, 0.5, "6"], [0.5, 0.28, "8"], [0.5, 0.72, "10"], [0.82, 0.5, "9"], [0.3, 0.08, "3"], [0.3, 0.92, "2"]],
    B: [[0.4, 0.5], [0.58, 0.45], [0.66, 0.24], [0.66, 0.76], [0.42, 0.25], [0.42, 0.75]],
    N: [[0.5, 0.02, "N"], [0.5, 0.98, "N"]], GK: [[0.98, 0.5, "GK"]],
    cone: [{ x: 0, y: 0, s: 0.33, v: 1, oznaka: "cona 1" }, { x: 0.33, y: 0, s: 0.34, v: 1, oznaka: "cona 2" }, { x: 0.67, y: 0, s: 0.33, v: 1, oznaka: "cona 3" }],
    goli: [{ x: 1, y: 0.5, v: 5, navpicen: true }],
    puscice: [{ od: ["A", 2], do: ["A", 5], vrsta: "podaja", oznaka: "gor" }, { od: ["A", 5], do: ["A", 3], vrsta: "podaja", oznaka: "nazaj" }, { od: ["A", 4], do: [0.86, 0.78], vrsta: "tek" }, { od: ["A", 3], do: [0.86, 0.78], vrsta: "podaja", oznaka: "skozi" }],
    igra: "Naši začnejo v coni 1 in napadajo gol v coni 3; branilci po osvojitvi igrajo na črto cone 1.",
  },
  {
    id: "sirina", ime: "Napad s prenosom igre", jedro: { A: 7, B: 5, N: 0, GK: 1 }, dolzina: 55, sirina: 48, delo: 4, dodajN: false,
    A: [[0.18, 0.35, "5"], [0.18, 0.65, "4"], [0.34, 0.5, "6"], [0.48, 0.25, "8"], [0.48, 0.7, "10"], [0.62, 0.08, "11"], [0.62, 0.92, "7"], [0.75, 0.5, "9"]],
    B: [[0.45, 0.18], [0.56, 0.26], [0.52, 0.42], [0.68, 0.3], [0.74, 0.5], [0.8, 0.7]],
    N: [], GK: [[0.98, 0.5, "GK"]],
    cone: [{ x: 0, y: 0, s: 1, v: 0.16, oznaka: "koridor" }, { x: 0, y: 0.84, s: 1, v: 0.16, oznaka: "koridor" }],
    goli: [{ x: 1, y: 0.5, v: 5, navpicen: true }],
    puscice: [{ od: ["A", 3], do: ["A", 2], vrsta: "podaja", oznaka: "1" }, { od: ["A", 2], do: ["A", 6], vrsta: "podaja", oznaka: "2 menjava" }, { od: ["A", 6], do: [0.85, 0.88], vrsta: "vodenje" }],
    igra: "Naši napadajo gol z vratarjem; branilci se pomikajo na stran žoge in po osvojitvi igrajo na črto za sredinsko linijo.",
  },
  {
    id: "zakljucek", ime: "Napad v zadnjo tretjino", jedro: { A: 6, B: 4, N: 0, GK: 1 }, dolzina: 40, sirina: 45, delo: 4, dodajN: false,
    A: [[0.2, 0.5, "6"], [0.36, 0.3, "8"], [0.36, 0.7, "10"], [0.58, 0.5, "9"], [0.55, 0.9, "7"], [0.55, 0.1, "11"], [0.2, 0.15, "3"], [0.2, 0.85, "2"]],
    B: [[0.76, 0.28], [0.74, 0.43], [0.74, 0.57], [0.76, 0.72], [0.55, 0.65], [0.55, 0.35]],
    N: [], GK: [[0.98, 0.5, "GK"]],
    cone: [{ x: 0.67, y: 0, s: 0.33, v: 1, oznaka: "zadnja tretjina", poudarjena: true }],
    goli: [{ x: 1, y: 0.5, v: 7.32, navpicen: true }],
    puscice: [{ od: ["A", 0], do: ["A", 4], vrsta: "podaja", oznaka: "1" }, { od: ["A", 1], do: [0.86, 0.4], vrsta: "tek" }, { od: ["A", 2], do: [0.86, 0.62], vrsta: "tek" }, { od: ["A", 3], do: [0.9, 0.5], vrsta: "tek" }],
    igra: "Napad od sredine na gol z vratarjem; branilci po osvojitvi igrajo na dvoje malih vrat na sredinski črti.",
  },
  {
    id: "pritisk", ime: "Visok pritisk na izhod", jedro: { A: 5, B: 5, N: 0, GK: 1 }, dolzina: 45, sirina: 50, delo: 4, dodajN: false, obramba: true,
    A: [[0.7, 0.45, "9"], [0.64, 0.12, "11"], [0.64, 0.88, "7"], [0.52, 0.32, "8"], [0.52, 0.68, "10"], [0.4, 0.5, "6"]],
    B: [[0.86, 0.36], [0.86, 0.64], [0.8, 0.1], [0.8, 0.9], [0.68, 0.55], [0.6, 0.5]],
    N: [], GK: [[0.97, 0.5, "GK"]],
    cone: [{ x: 0.6, y: 0, s: 0.4, v: 1, oznaka: "cona pritiska", poudarjena: true }],
    goli: [{ x: 1, y: 0.5, v: 7.32, navpicen: true }, { x: 0, y: 0.3, v: 3, navpicen: true }, { x: 0, y: 0.7, v: 3, navpicen: true }],
    puscice: [{ od: ["GK", 0], do: ["B", 3], vrsta: "podaja", oznaka: "sprožilec" }, { od: ["A", 2], do: [0.78, 0.84], vrsta: "tek" }, { od: ["A", 0], do: [0.82, 0.62], vrsta: "tek", oznaka: "senca" }, { od: ["A", 4], do: [0.68, 0.6], vrsta: "tek" }],
    igra: "Nasprotnik (rdeči) začne izhod pri svojem vratarju in napada dvoje malih vrat na naši strani; mi pritiskamo in po osvojitvi napademo veliki gol.",
  },
  {
    id: "prehod", ime: "Igra s prehodi na štiri vrata", jedro: { A: 6, B: 6, N: 0, GK: 0 }, dolzina: 40, sirina: 32, delo: 3, dodajN: true, obramba: true,
    A: [[0.2, 0.3, "4"], [0.2, 0.7, "5"], [0.42, 0.5, "6"], [0.6, 0.25, "8"], [0.6, 0.75, "10"], [0.78, 0.5, "9"], [0.4, 0.1, "3"]],
    B: [[0.85, 0.35], [0.85, 0.65], [0.66, 0.5], [0.5, 0.3], [0.5, 0.7], [0.3, 0.5], [0.6, 0.92]],
    N: [[0.5, 0.02, "N"], [0.5, 0.98, "N"]], GK: [],
    goli: [{ x: 1, y: 0.25, v: 3, navpicen: true }, { x: 1, y: 0.75, v: 3, navpicen: true }, { x: 0, y: 0.25, v: 3, navpicen: true }, { x: 0, y: 0.75, v: 3, navpicen: true }],
    puscice: [{ od: ["A", 3], do: ["B", 3], vrsta: "tek", oznaka: "takoj" }, { od: ["A", 2], do: [0.5, 0.42], vrsta: "tek", oznaka: "zavaruj" }, { od: ["A", 4], do: ["B", 4], vrsta: "tek" }],
    igra: "Vsaka ekipa napada dvoje malih vrat; igra teče brez ustavljanja, trener ob izgubi takoj vrže novo žogo, če gre žoga ven.",
  },
];

// Kaj vsaka hipoteza doda obliki: pravila, točkovanje (različice), klic, napako, težje/lažje, uvod.
export const GRADNIKI: Record<string, { oblika: string; fokus: string; uvod: string; pravila: string[]; tocke: string[]; klic: string; napaka: [string, string]; tezje: string; lazje: string }> = {
  pregled: { oblika: "posest", fokus: "pogled pred sprejemom", uvod: "Trener pred podajo dvigne prste ali pokaže barvo; sprejemalec jo pove na glas, preden se dotakne žoge.", pravila: ["Igralec, ki dobi žogo, mora pred sprejemom pogledati čez ramo – pomočnik glasno pove, če pogleda ni bilo.", "Podaja v sredino je dovoljena samo igralcu, ki je pogledal."], tocke: ["Prehod od končnega do končnega nevtralca = 1 točka; prek srednjega nevtralca = 2 točki.", "1 točka za 6 zaporednih podaj; 3 točke, če je vmes podaja naprej po pogledu čez ramo."], klic: "»Poglej – sprejmi – igraj.«", napaka: ["Igralec pogleda šele, ko je žoga že pri njem.", "Pogled takrat, ko soigralec pripravlja podajo (ne ko je žoga na poti)."], tezje: "Signal trenerja šele, ko je žoga na poti; največ 2 dotika.", lazje: "Branilci pasivni prvih 30 sekund serije; ni omejitve dotikov." },
  orientacija: { oblika: "posest", fokus: "odprto telo pri sprejemu", uvod: "Prva serija brez branilcev: podaja v sredino, sprejem s stopalom, ki je dlje od žoge, in obrat naprej.", pravila: ["Sprejem v sredini velja samo, če igralec po sprejemu gleda naprej (ne nazaj k podajalcu).", "Podaja nazaj takoj po sprejemu ni dovoljena v sredini polja."], tocke: ["Prehod od nevtralca do nevtralca z obratom v sredini = 2 točki, brez obrata = 1.", "Točka za vsak sprejem z odprtim telesom, ki mu sledi podaja naprej."], klic: "»Odpri boke – žogo na daljšo nogo.«", napaka: ["Igralec stoji vzporedno s podajalcem in sprejme s hrbtom proti igri.", "Pred sprejemom korak vstran, boki proti prostoru, sprejem z dalnjo nogo."], tezje: "Branilec sme takoj za sprejemalcem; največ 2 dotika.", lazje: "Večje polje (+20 %) in en nevtralec več v sredini." },
  dotik: { oblika: "posest", fokus: "prvi dotik v prostor", uvod: "Pari ob strani: podaja – prvi dotik mimo stožca levo ali desno, po klicu trenerja.", pravila: ["Prvi dotik mora premakniti žogo vsaj korak v prostor (ne ustaviti na mestu).", "Največ 2 dotika v sredini polja."], tocke: ["Prehod od nevtralca do nevtralca = 1 točka; z obratom po prvem dotiku = 2.", "Točka za vsak prvi dotik, ki preide branilca brez drugega dotika."], klic: "»Prvi dotik je že naslednja poteza.«", napaka: ["Žoga obstane pod stopalom in branilec pride zraven.", "Dotik z notranjim delom stopala v smeri, kamor igralec želi naprej."], tezje: "1 dotik v sredini, 2 drugod.", lazje: "3 dotiki, branilec začne 3 m dlje." },
  koti: { oblika: "izhod", fokus: "podporni koti v izhodu", uvod: "Prve 2 minuti branilci hodijo; trener ustavi igro, ko nosilec nima dveh možnosti, in igralci sami popravijo položaj.", pravila: ["Nosilec mora imeti vedno vsaj dve bližnji možnosti podaje – če ju ni, trener ustavi in igralci popravijo kot.", "Šestica ne sme stati v isti liniji z branilcem in nosilcem."], tocke: ["Podaja v ciljno cono = 2 točki; izhod po tleh brez izgube 10 sekund = 1 točka.", "Točka za vsako podajo šestici med dvema branilcema; 3 točke za podajo v ciljno cono."], klic: "»Pokaži se med njimi, ne za njimi.«", napaka: ["Soigralci stojijo za branilcem in nosilec nima podaje.", "Korak vstran ali nazaj, da se odpre kot podaje (diagonala)."], tezje: "Četrti branilec v sredini in omejitev 2 dotikov.", lazje: "Branilci dva; vratar sme igrati dolgo brez kazni." },
  razdalje: { oblika: "sirina", fokus: "razdalje med linijami", uvod: "Igralci se ob žvižgu zamrznejo; trener s koraki preveri razdaljo med zadnjo in prvo linijo.", pravila: ["Razdalja med zadnjo in prvo linijo naj ne bo večja od 25 m – trener ustavi, ko je večja.", "Ko žoga gre naprej, se zadnja linija pomakne najmanj do črte koridorja."], tocke: ["Gol = 1 točka; gol, ko so vse linije v zadnjih 30 m = 3 točke.", "Točka za vsako osvojitev v 5 sekundah po izgubi (možno le, če so razdalje kratke)."], klic: "»Premikamo se skupaj – kot elastika.«", napaka: ["Branilci ostanejo zadaj, ko gre žoga naprej.", "Ob vsaki podaji naprej korak naprej celotne linije."], tezje: "Polje daljše (+10 m), brez zmanjšanja števila branilcev.", lazje: "Trener po vsaki seriji pokaže zamrznjen položaj in skupaj ga popravimo." },
  tretji: { oblika: "tretji", fokus: "tretji igralec", uvod: "Brez branilcev: vzorec gor–nazaj–skozi 3 ponovitve na vsako stran.", pravila: ["V cono 3 se sme vstopiti samo s podajo, ki pride po odbitku (gor–nazaj–skozi).", "Devetka igra v coni 3 z največ 2 dotikoma."], tocke: ["Gol po kombinaciji s tretjim igralcem = 3 točke, drugače 1.", "Vstop v cono 3 s tretjim igralcem = 1 točka, gol = 2 dodatni točki."], klic: "»Ko je žoga pri devetki – kdo gre skozi?«", napaka: ["Igralec po odbitku spet išče devetko namesto prostega soigralca v teku.", "Pred podajo gor že pogledaj, kdo bo tekel skozi."], tezje: "Branilci 5 in en vezist več v coni 2.", lazje: "Devetka ne sme biti napadena od zadaj." },
  gibanje: { oblika: "tretji", fokus: "ustvarjanje prostora z rotacijo", uvod: "Brez branilcev: zaporedje vezist – napadalec – bočni; vsak ve, kdo odide in kdo zapolni prostor.", pravila: ["Ko igralec zapusti svoj prostor, ga mora v 3 sekundah zapolniti drug (rotacija).", "Podaja v prostor, ki ga je odprl tek soigralca, šteje dvojno."], tocke: ["Gol po rotaciji (en odpre, drugi zapolni) = 3 točke, drugače 1.", "Točka za vsak vstop v cono 3 v prostor, ki ga je odprl tek brez žoge."], klic: "»Odpelji ga – in kdo pride noter?«", napaka: ["Vsi čakajo na žogo, nihče ne odpre prostora.", "Prvi gre v globino in odpelje branilca, drugi takoj zapolni prazen prostor."], tezje: "Branilci smejo predajati igralce (sledijo ali ostanejo po lastni presoji).", lazje: "Branilci vedno sledijo – rotacija vedno odpre prostor." },
  sirina: { oblika: "sirina", fokus: "širina in prenos igre", uvod: "Brez branilcev: menjava strani prek šestice v največ 3 podajah, krilo v koridorju vedno ob črti.", pravila: ["V vsakem koridorju je vedno en naš igralec (krilo ali bočni).", "Menjava strani mora iti prek šestice ali osrednjega branilca."], tocke: ["Gol po menjavi strani v največ 3 podajah = 3 točke, drugače 1.", "Točka za vsako podajo v koridor na prosti strani, ki je ne prestreže branilec."], klic: "»Zgosti – in menjaj.«", napaka: ["Krila pridejo noter in prosta stran ostane prazna.", "Krilo stoji v koridorju in čaka, dokler žoga ne pride na sredino."], tezje: "Šestica največ 1 dotik; branilci 6.", lazje: "Branilci ne smejo v koridor." },
  cona: { oblika: "zakljucek", fokus: "prihod v zadnjo tretjino", uvod: "Brez branilcev: napad z vsemi igralci, ob podaji na krilo trije v kazenski prostor (bližnja vratnica, sredina, daljša vratnica).", pravila: ["Gol velja samo, če so ob strelu vsaj trije naši v zadnji tretjini.", "Napad se mora končati v 12 sekundah od prve podaje naprej."], tocke: ["Gol = 2 točki; strel v okvir = 1 točka.", "Gol s tremi v kazenskem prostoru = 3 točke, drugače 1."], klic: "»Bližnja – sredina – daljša!«", napaka: ["Igralci tečejo v isti prostor ali pridejo prepozno.", "Vsak ima svoj prostor – zaženi se ob podaji na krilo, ne ob predložku."], tezje: "Branilci 5; napad v 10 sekundah.", lazje: "Branilci 3 in brez časovne omejitve." },
  sprozilec: { oblika: "pritisk", fokus: "skupni pritisk na sprožilec", uvod: "Trener poda žogo nasprotnikovemu igralcu po izbiri; ob sprožilcu (podaja na bočnega) se vsi premaknejo hkrati – najprej hoja.", pravila: ["Pritisk se začne samo ob dogovorjenem sprožilcu (podaja na bočnega ali slab sprejem).", "V 2 sekundah po sprožilcu morajo biti vsaj trije naši v pritisku."], tocke: ["Osvojitev v coni pritiska = 2 točki; gol po osvojitvi = 3 dodatne.", "Nasprotnikov gol v mala vrata = 2 točki zanj; naš skupni pritisk brez osvojitve = 1 točka za nas."], klic: "»Zdaj!« – vsi hkrati.", napaka: ["Devetka steče sama, ostali stojijo.", "Pritisk šele ob klicu; kdor je bližje, zapre sredino."], tezje: "Nasprotnik ima še enega vezista (6 proti 5).", lazje: "Nasprotnik igra z največ 2 dotikoma." },
  podpora: { oblika: "pritisk", fokus: "podpora prvemu pritiskajočemu", uvod: "Pari: prvi napade žogo, drugi stoji 5–8 m za njim in zapira najbližjo podajo; menjava vlog po vsaki akciji.", pravila: ["Prvi pritiskajoči sme napasti žogo samo, če drugi že zapira najbližjo podajo.", "Pritisk prek šibkejše noge – v senci zapri podajo v sredino."], tocke: ["Osvojitev v coni pritiska = 2 točki; nasprotnik, ki nas preigra z eno podajo = 1 točka zanj.", "Točka za vsako prisiljeno dolgo žogo nasprotnika."], klic: "»Pokrij me!« – drugi odgovori »Imam!«", napaka: ["Prvi napade, drugi gleda.", "Drugi se postavi diagonalno za prvega in zapre sredino."], tezje: "Nasprotnik sme igrati prek vratarja brez omejitev.", lazje: "Polje ožje za 10 m." },
  varovanje: { oblika: "prehod", fokus: "varovanje ob napadu", uvod: "Trener ob žvižgu prekine igro; ekipa v napadu pokaže, kdo varuje za žogo.", pravila: ["Ekipa v napadu ima vedno vsaj dva igralca za žogo.", "Gol po protinapadu, ko varovanja ni bilo, šteje dvojno."], tocke: ["Gol = 1 točka; osvojitev v 5 sekundah po izgubi = 1 točka.", "Gol po protinapadu = 2 točki; napad z varovanjem do strela = 1 točka."], klic: "»Kdo je za žogo?«", napaka: ["Vsi so pred žogo, ko jo izgubimo.", "Šestica in najbližji branilec ostaneta za linijo žoge."], tezje: "Igra 5 proti 5 (manj igralcev za varovanje).", lazje: "En nevtralec vedno brani z ekipo, ki je izgubila žogo." },
  reakcija: { oblika: "prehod", fokus: "prvih 5 sekund po izgubi", uvod: "Trener ob izgubi glasno šteje do 5; najbližji igralec napade žogo, drugi zapreta podaji.", pravila: ["Ob izgubi najbližji igralec takoj napade žogo (brez koraka nazaj).", "Osvojitev v 5 sekundah šteje kot gol."], tocke: ["Osvojitev v 5 sekundah = 1 točka; gol = 1 točka.", "Osvojitev v 5 sekundah in gol v naslednjih 10 = 3 točke."], klic: "»Pet!« – vsi naprej.", napaka: ["Igralec po izgubi obstane in gleda.", "Prvi korak po izgubi je proti žogi, ne nazaj."], tezje: "Polje večje (+15 %), nasprotnik ima več prostora.", lazje: "Ekipa, ki osvoji žogo, mora narediti 2 podaji, preden napade." },
  prenos: { oblika: "prehod", fokus: "prva podaja naprej po osvojitvi", uvod: "Trener vrže žogo v igro, ekipa jo osvoji in v 3 sekundah poda naprej ali v vrata.", pravila: ["Po osvojitvi mora prva podaja iti naprej ali vstran naprej, razen če je igralec pod pritiskom.", "Gol v 8 sekundah po osvojitvi šteje dvojno."], tocke: ["Gol v 8 sekundah po osvojitvi = 3 točke, drugače 1.", "Točka za vsako prvo podajo naprej po osvojitvi, ki pride do soigralca."], klic: "»Naprej, preden se postavijo!«", napaka: ["Igralec po osvojitvi vodi nazaj ali poda nazaj brez pritiska.", "Že pred osvojitvijo poglej, kdo je naprej prost."], tezje: "Gol velja samo v 6 sekundah.", lazje: "Ekipa, ki izgubi žogo, se mora najprej dotakniti svoje črte." },
};

// Pri obrambnih oblikah je težje večje polje in nasprotnik z več svobode.
export const RAVNI: Record<string, { ime: string; faktor: number; pravilo: string; obramba: string }> = {
  A: { ime: "A – lažje", faktor: 1.15, pravilo: "Brez omejitve dotikov; branilci prvih 20 sekund serije samo zapirajo, ne odvzemajo.", obramba: "Polje manjše za 15 %; nasprotnik igra z največ 2 dotikoma." },
  B: { ime: "B – osnovno", faktor: 1, pravilo: "Največ 3 dotiki.", obramba: "Največ 3 dotiki za obe ekipi." },
  C: { ime: "C – težje", faktor: 0.85, pravilo: "Največ 2 dotika; branilci začnejo 2 m bližje.", obramba: "Polje večje za 15 %; nasprotnik brez omejitve dotikov, mi največ 3." },
};

export const PRITISK_PRAVILA: Record<string, { napad: string; obramba: string }> = {
  "visok pritisk": { napad: "Branilci začnejo visoko in pritiskajo takoj – kot nasprotnik, ki ga analiziraš.", obramba: "Nasprotnik izhaja kratko in hitro, kot ekipe, ki igrajo iz zadaj." },
  "srednji blok": { napad: "Branilci počakajo na sredini polja in zapirajo sredino.", obramba: "Nasprotnik igra potrpežljivo; pritisk sprožimo samo ob sprožilcu." },
  "nizek blok": { napad: "Branilci se postavijo nizko; polje je krajše za 10 % – manj prostora za linijo.", obramba: "Nasprotnik igra dolgo; drugi igralec pobira odbite žoge." },
  nejasno: { napad: "1. serija: branilci visoko; 2. serija: srednji blok; nato izmenično.", obramba: "Nasprotnik menja kratek in dolg izhod po vsaki seriji." },
};
