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
