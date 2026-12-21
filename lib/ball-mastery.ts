// Ball Mastery – 72 vaj v 8 sklopih (U-14/15). Lastna vsebina in lastne animacije.
// Animacija: zaporedje gibov (»gib«) – žetoni, ki jih razloži skripta app/ball-mastery/skripta.ts.
// Pogled od zgoraj, igralec na začetku gleda navzgor; D = desna, L = leva noga.

export type BmVaja = {
  id: string;
  naslov: string;
  opis: string;
  poudarek: string;
  gib: string;
  /** Postavitev: stožci [x, y] in vratca [x, y, širina, barva]. */
  stozci?: [number, number][];
  vratca?: [number, number, number, string][];
};

export type BmSklop = {
  crka: string;
  naslov: string;
  cilj: string;
  organizacija: string;
  doza: string;
  vaje: BmVaja[];
};

export const BM_STOPNJE = [
  { st: "P1", naslov: "Natančno", opis: "Počasi, z žogo blizu, pogled na žogo dovoljen. Merilo: brez izgube žoge." },
  { st: "P2", naslov: "Hitreje", opis: "Isti gib v višjem ritmu, obe nogi enako. Merilo: enakomeren ritem 30 s." },
  { st: "P3", naslov: "Glava gor", opis: "Pogled stran od žoge – trener kaže prste ali barvo, igralec glasno pove. Merilo: pravilen odgovor in brez izgube žoge." },
  { st: "P4", naslov: "Pod pritiskom", opis: "Časovni izziv (ponovitve v 20 s) ali pasiven partner. Merilo: osebni rekord brez napake v tehniki." },
];

const L3 = "Vsak svojo žogo v kvadratu 15 × 15 m (36 igralcev = 2 kvadrata ali 3 skupine po 12), trener v sredini.";

export const BM_SKLOPI: BmSklop[] = [
  {
    crka: "A",
    naslov: "Podplat",
    cilj: "Nadzor žoge s podplatom: žoga ostane pod telesom, igralec jo lahko kadarkoli ustavi, povleče ali premakne.",
    organizacija: L3,
    doza: "4–6 vaj × 40 s dela / 20 s odmora; 8–10 min v uvodnem delu",
    vaje: [
      { id: "A1", naslov: "Tapkanje po vrhu žoge", opis: "Izmenično se s prsti podplata dotikaj vrha žoge; žoga miruje.", poudarek: "Na blazinicah, kolena rahlo pokrčena, lahek dotik.", gib: "tap:D tap:L tap:D tap:L tap:D tap:L" },
      { id: "A2", naslov: "Tapkanje s pomikom vstran", opis: "Tapkanje in po vsakem paru dotikov majhen pomik v levo, nato v desno; žoga gre z igralcem.", poudarek: "Žoga ostane pred telesom, ne zaostaja.", gib: "tap:D tap:L tapstran:D:-1 tap:D tap:L tapstran:L:-1 tap:D tap:L tapstran:D:1 tap:D tap:L tapstran:L:1" },
      { id: "A3", naslov: "Povlek in potisk z nartom", opis: "S podplatom povleci žogo k sebi, z nartom iste noge jo potisni nazaj naprej; menjaj nogo.", poudarek: "Povlek kratek, potisk nizek in natančen.", gib: "povlek:D povlek:L povlek:D povlek:L" },
      { id: "A4", naslov: "Kotaljenje vstran", opis: "S podplatom zakotali žogo prečno pred telesom, druga noga jo ustavi s podplatom in vrne.", poudarek: "Ramena ostanejo naravnost, gib samo iz noge.", gib: "b:10:-14 roll:D roll:L roll:D roll:L" },
      { id: "A5", naslov: "Kotaljenje v gibanju vstran", opis: "Kotaljenje s podplatom in sočasni bočni koraki – 3 dotiki v levo, 3 v desno.", poudarek: "Noga, ki ne vodi, hitro prestopi; ne križaj nog.", gib: "rollGib:L rollGib:L rollGib:L rollGib:D rollGib:D rollGib:D" },
      { id: "A6", naslov: "Povlek nazaj in odriv z notranjim", opis: "Povlek s podplatom, takoj nato notranji del iste noge potisne žogo poševno naprej na drugo stran.", poudarek: "Dva dotika ena noga – brez vmesnega koraka.", gib: "povlekV:D povlekV:L povlekV:D povlekV:L" },
      { id: "A7", naslov: "Povlek v hoji nazaj", opis: "Igralec hodi nazaj in z izmeničnimi povleki s podplatom vodi žogo za seboj.", poudarek: "Pogled čez žogo naprej – kot da gleda nasprotnika.", gib: "b:0:-12 povlekNazaj:D povlekNazaj:L povlekNazaj:D povlekNazaj:L" },
      { id: "A8", naslov: "Kotaljenje z obratom za 90°", opis: "Kotaljenje s podplatom, ki se zaključi z obratom telesa za četrt kroga; štirje obrati = cel krog.", poudarek: "Obrat na blazinicah stojne noge, žoga pod podplatom.", gib: "rollObrat:D rollObrat:D rollObrat:D rollObrat:D" },
      { id: "A9", naslov: "Podplat – zaporedje »tap, povlek, kotaljenje«", opis: "Dva tapa, povlek z nartom, kotaljenje vstran – ponovi na drugo stran.", poudarek: "Ritem 1-2-3-4, vsak dotik slišen.", gib: "tap:D tap:L povlek:D roll:D tap:L tap:D povlek:L roll:L" },
    ],
  },
  {
    crka: "B",
    naslov: "Notranji in zunanji del stopala",
    cilj: "Hitri kratki dotiki z notranjim in zunanjim delom, menjava smeri brez izgube ritma.",
    organizacija: L3,
    doza: "4–6 vaj × 40 s / 20 s; za vodenje med stožci po 2 ponovitvi na igralca",
    vaje: [
      { id: "B1", naslov: "Nihalo na mestu", opis: "Žoga niha med notranjima deloma obeh stopal, igralec poskakuje na blazinicah.", poudarek: "Dotik s sredino notranjega dela, žoga ne odskoči dlje od stopala.", gib: "st2 b:6:-4 nihalo:D nihalo:L nihalo:D nihalo:L nihalo:D nihalo:L" },
      { id: "B2", naslov: "Nihalo v gibanju naprej", opis: "Isto nihalo, a z vsakim dotikom majhen pomik naprej.", poudarek: "Žoga gre naprej skupaj s telesom, ne pred njim.", gib: "st2 b:6:-4 nihaloNaprej:D nihaloNaprej:L nihaloNaprej:D nihaloNaprej:L nihaloNaprej:D nihaloNaprej:L" },
      { id: "B3", naslov: "Notranji–zunanji ista noga", opis: "Z notranjim delom potisni žogo pred drugo nogo, z zunanjim delom iste noge jo vrni.", poudarek: "Stojna noga se premika z žogo; ne stoj pri miru.", gib: "b:4:-12 notrZun:D notrZun:D notrZun:L notrZun:L" },
      { id: "B4", naslov: "La Croqueta na mestu", opis: "Notranji del ene noge preda žogo drugi nogi, ta jo z notranjim delom potisne naprej.", poudarek: "Prvi dotik prečno in kratek, drugi takoj naprej.", gib: "b:6:-12 croq:D croq:L croq:D croq:L" },
      { id: "B5", naslov: "Osmica okoli dveh stožcev", opis: "Vodenje v osmici okoli stožcev na razdalji 2 m, vedno z nogo, ki je dlje od stožca.", poudarek: "Na zavoju kratki dotiki, na ravnem daljši.", gib: "pojdi:-40:-40:D:zunanji pojdi:-40:-80:D:zunanji pojdi:0:-60:L:notranji pojdi:40:-40:L:zunanji pojdi:40:-80:L:zunanji pojdi:0:-60:D:notranji pojdi:0:0:D:nart", stozci: [[-25, -60], [25, -60]] },
      { id: "B6", naslov: "Vodenje v krogu z zunanjim delom", opis: "Vodenje po krogu s premerom 4 m samo z zunanjim delom; nato v drugo smer z drugo nogo.", poudarek: "Telo nagnjeno v krog, žoga na zunanji strani.", gib: "pojdi:30:-30:D:zunanji pojdi:0:-60:D:zunanji pojdi:-30:-30:D:zunanji pojdi:0:0:D:zunanji", stozci: [[0, -30]] },
      { id: "B7", naslov: "Notranji–zunanji–podplat", opis: "Trije dotiki z isto nogo: notranji, zunanji, ustavitev s podplatom; nato druga noga.", poudarek: "Tretji dotik žogo popolnoma umiri.", gib: "b:4:-12 notrZun:D tap:D notrZun:L tap:L notrZun:D tap:D" },
      { id: "B8", naslov: "La Croqueta v gibanju", opis: "Vodenje naprej z zaporednimi croquetami – vsaka spremeni smer za korak vstran.", poudarek: "Dotika hitro eden za drugim, žoga se ne ustavi.", gib: "b:6:-12 croqNaprej:D croqNaprej:L croqNaprej:D croqNaprej:L" },
      { id: "B9", naslov: "Slalom z notranjim in zunanjim", opis: "Slalom med 4 stožci na 1,5 m: zunanji del ven, notranji del noter.", poudarek: "Pri vsakem stožcu največ dva dotika.", gib: "pojdi:14:-30:D:zunanji pojdi:-14:-60:D:notranji pojdi:14:-90:D:zunanji pojdi:-14:-120:D:notranji pojdi:0:-150:L:nart", stozci: [[0, -20], [0, -50], [0, -80], [0, -110]] },
    ],
  },
  {
    crka: "C",
    naslov: "Žongliranje in dvig žoge",
    cilj: "Občutek za žogo v zraku, mehak dotik in sprejem iz zraka.",
    organizacija: "Vsak svojo žogo, prosto v prostoru 20 × 20 m; slabši žonglerji začnejo z enim odbojem od tal.",
    doza: "3 × 2 min z osebnim ciljem; glava največ 10 lahkih dotikov na igralca na trening",
    vaje: [
      { id: "C1", naslov: "Dvig s podplatom in nartom", opis: "S podplatom povleci žogo nazaj na nart in jo dvigni; ujemi z rokami ali nadaljuj.", poudarek: "Prsti navzgor, gleženj trden.", gib: "dvig:D sprejem:D dvig:L sprejem:L" },
      { id: "C2", naslov: "Žongliranje z eno nogo", opis: "Samo desna, nato samo leva noga; žoga do višine pasu.", poudarek: "Dotik s sredino narta, žoga brez vrtenja.", gib: "dvig:D zong:D:nart zong:D:nart zong:D:nart zong:D:nart sprejem:D" },
      { id: "C3", naslov: "Žongliranje izmenično L–D", opis: "Izmenični dotiki z nartom leve in desne noge.", poudarek: "Majhni poskoki na stojni nogi, ritem enakomeren.", gib: "dvig:D zong:L:nart zong:D:nart zong:L:nart zong:D:nart sprejem:D" },
      { id: "C4", naslov: "Nart–stegno–nart", opis: "Zaporedje nart, stegno, nart z isto stranjo; nato druga stran.", poudarek: "Stegno vodoravno, žoga pade nazaj na nart.", gib: "dvig:D zong:D:nart zong:D:stegno zong:D:nart zong:L:nart zong:L:stegno zong:L:nart sprejem:L" },
      { id: "C5", naslov: "Žongliranje z notranjim delom", opis: "Žoga se odbija z notranjim delom stopala pred telesom.", poudarek: "Koleno navzven, stopalo vodoravno.", gib: "dvig:D zong:D:notranji zong:L:notranji zong:D:notranji zong:L:notranji sprejem:D" },
      { id: "C6", naslov: "Visoko–nizko", opis: "En dotik nizko (do kolena), en visoko (do glave), izmenično.", poudarek: "Pri visokem dotiku mehkejši sprejem naslednjega.", gib: "dvig:D zong:D:nart:10 zong:L:nart:34 zong:D:nart:10 zong:L:nart:34 sprejem:D" },
      { id: "C7", naslov: "Dvig z zunanjim delom", opis: "Žogo s podplatom zakotali vstran, z zunanjim delom pod žogo jo dvigni in nadaljuj z nartom.", poudarek: "Hiter kratek gib gležnja navzgor.", gib: "dvigZun:D zong:D:nart zong:L:nart sprejem:L dvigZun:L zong:L:nart zong:D:nart sprejem:D" },
      { id: "C8", naslov: "Žongliranje in sprejem na tla", opis: "Pet dotikov, nato žogo iz zraka umiri s podplatom in jo takoj vodi naprej.", poudarek: "Sprejem: podplat nad žogo v trenutku odboja.", gib: "dvig:D zong:L:nart zong:D:nart zong:L:nart sprejem:D vodi:2" },
      { id: "C9", naslov: "Glava – lahki dotiki", opis: "Žogo vrzi z rokami, z glavo jo odbij navzgor 2–3-krat in ujemi.", poudarek: "Čelo, oči odprte, vrat trden. Največ 10 dotikov z glavo na trening.", gib: "dvig:D zong:D:nart:30 zong:D:glava:20 zong:D:glava:20 zong:D:nart sprejem:D" },
    ],
  },
  {
    crka: "D",
    naslov: "Obrati",
    cilj: "Sprememba smeri za 90–180° z žogo blizu, telo med žogo in namišljenim nasprotnikom.",
    organizacija: "Pari linij 10 m narazen, vsak svojo žogo; obrat ob stožcu na sredini ali na znak trenerja.",
    doza: "6 obratov na vajo, vsak z obema nogama; 2–3 vaje na trening",
    vaje: [
      { id: "D1", naslov: "Obrat s podplatom nazaj", opis: "S podplatom povleci žogo za seboj, obrni se čez ramo noge, ki vleče, in z nartom odvedi.", poudarek: "Povlek dovolj dolg, da je žoga za telesom.", gib: "vodi:2 dragback:D vodi:2 dragback:L vodi:1" },
      { id: "D2", naslov: "Notranji kavelj", opis: "Z notranjim delom zajemi žogo pred telesom in jo obrni nazaj; telo se obrne proti stojni nogi.", poudarek: "Spusti težišče, kratek zadnji korak pred obratom.", gib: "vodi:2 kaveljN:D vodi:2 kaveljN:L vodi:1" },
      { id: "D3", naslov: "Zunanji kavelj", opis: "Z zunanjim delom zajemi žogo in jo obrni proč od stojne noge.", poudarek: "Ramo proti smeri obrata, žoga na zunanji strani.", gib: "vodi:2 kaveljZ:D vodi:2 kaveljZ:L vodi:1" },
      { id: "D4", naslov: "Cruyffov obrat", opis: "Nakaži udarec, nato z notranjim delom potisni žogo za stojno nogo in se obrni za njo.", poudarek: "Zamah mora biti prepričljiv; potisk mehak.", gib: "vodi:2 cruyff:D vodi:2 cruyff:L vodi:1" },
      { id: "D5", naslov: "Obrat za stojno nogo", opis: "Notranji del noge, ki vodi, potisne žogo za stojno nogo v stran; igralec odide za žogo.", poudarek: "Kontakt s sprednjim delom notranjega dela stopala.", gib: "vodi:2 zaStojno:D vodi:2 zaStojno:L vodi:1" },
      { id: "D6", naslov: "Povlek nazaj za 90°", opis: "Povlek s podplatom in obrat za četrt kroga, odvod v stran.", poudarek: "Prvi dotik po obratu daleč od telesa – v prostor.", gib: "vodi:2 dragback90:D vodi:2 dragback90:L vodi:1" },
      { id: "D7", naslov: "Obrat s prestopom", opis: "Prestop z eno nogo, nato zunanji kavelj z drugo in obrat nazaj.", poudarek: "Prestop nizko ob žogi, nato takoj obrat.", gib: "vodi:2 prestop:D kaveljZ:L vodi:2" },
      { id: "D8", naslov: "Vodenje–obrat–vodenje med stožcema", opis: "Vodenje med stožcema na 8 m; ob vsakem stožcu drug obrat (podplat, notranji, zunanji, Cruyff).", poudarek: "Obrat 1 m pred stožcem, nato pospešek.", gib: "vodi:3 dragback:D vodi:4 kaveljN:L vodi:4 kaveljZ:D vodi:4 cruyff:L vodi:2", stozci: [[0, -60], [0, 10]] },
      { id: "D9", naslov: "Obrat na znak", opis: "Vodenje proti trenerju; na dvignjeno roko obrat, na ploskanje pospešek naprej.", poudarek: "Pogled gor med vodenjem – drugače znaka ne vidiš.", gib: "vodi:2 napis:Znak:_obrat! dragback:D napis: vodi:2 napis:Znak:_obrat! kaveljN:L napis: vodi:2" },
    ],
  },
  {
    crka: "E",
    naslov: "Finte z odvodom",
    cilj: "Poteza pred branilcem (stožcem) in odvod v prostor z drugo stranjo stopala.",
    organizacija: "Vrste po 6 igralcev, stožec – »branilec« 8 m pred vrsto, za njim vratca 2 m; izvajalec gre skozi in se vrne po strani.",
    doza: "8–10 ponovitev na potezo, polovica v levo, polovica v desno",
    vaje: [
      { id: "E1", naslov: "Izpad in odvod z zunanjim", opis: "Telesni izpad v eno stran, odvod z zunanjim delom druge noge v drugo stran.", poudarek: "Izpad z ramo in korakom, žoge se ne dotakneš.", gib: "vodi:3 stozec:24 izpad:L odvod:D:1 gate:modra:30 pospesek:3" },
      { id: "E2", naslov: "Prestop in odvod", opis: "Prestop z desno od znotraj navzven, odvod z zunanjim delom leve.", poudarek: "Prestop blizu žoge, telo gre z nogo.", gib: "vodi:3 stozec:24 prestop:D odvod:L:-1 gate:modra:30 pospesek:3" },
      { id: "E3", naslov: "Dvojni prestop", opis: "Prestop z desno, nato z levo, odvod z zunanjim delom desne.", poudarek: "Drugi prestop hitrejši od prvega.", gib: "vodi:3 stozec:24 prestop:D prestop:L odvod:D:1 gate:modra:30 pospesek:3" },
      { id: "E4", naslov: "La Croqueta mimo stožca", opis: "Tik pred stožcem croqueta – žoga gre s stopala na stopalo mimo stožca.", poudarek: "Croqueta na razdalji en korak od stožca.", gib: "vodi:3 stozec:22 b:6:-12 croqNaprej:D gate:modra:36 pospesek:3" },
      { id: "E5", naslov: "Finta strela in rez", opis: "Zamah kot za strel, nato notranji rez v stran mimo stožca.", poudarek: "Zamah z odprtimi rameni – kot pravi strel.", gib: "vodi:3 stozec:26 fintaStrela:D gate:modra:30 pospesek:3" },
      { id: "E6", naslov: "Kotaljenje vstran in pospešek", opis: "S podplatom zakotali žogo vstran mimo stožca in pospeši.", poudarek: "Kotaljenje dolgo en korak, nato takoj nart.", gib: "vodi:3 stozec:22 b:0:-12 rollGib:D gate:modra:30 pospesek:3" },
      { id: "E7", naslov: "Notranji rez mimo stožca", opis: "Vodenje z zunanjim delom proti stožcu, notranji rez pod kotom 90°.", poudarek: "Zadnji korak pred rezom kratek, težišče nizko.", gib: "vodi:3 stozec:24 cut:D gate:modra:30 pospesek:3" },
      { id: "E8", naslov: "Izpad na eno, odvod na isto stran", opis: "Izpad v desno, vrnitev telesa, odvod z zunanjim delom desne v desno (dvojna prevara).", poudarek: "Po izpadu za trenutek počakaj, da se »branilec« premakne.", gib: "vodi:3 stozec:24 izpad:D izpad:L odvod:D:1 gate:modra:30 pospesek:3" },
      { id: "E9", naslov: "Obrnjeni prestop", opis: "Prestop od zunaj navznoter, odvod z zunanjim delom iste noge.", poudarek: "Noga po prestopu pristane in takoj odvede.", gib: "vodi:3 stozec:24 prestopN:D odvod:D:1 gate:modra:30 pospesek:3" },
    ],
  },
  {
    crka: "F",
    naslov: "Kombinacije potez z odvodom",
    cilj: "Povezovanje dveh ali treh potez v tekoče zaporedje in odvod v prostor.",
    organizacija: "Kot sklop E; namesto enega stožca dva zaporedna (»dva branilca«) na 6 m.",
    doza: "6–8 ponovitev na kombinacijo; najprej P1, nato P2",
    vaje: [
      { id: "F1", naslov: "Prestop + odvod + pospešek", opis: "Klasična kombinacija za 1 proti 1 na krilu.", poudarek: "Pospešek takoj po odvodu – prvi dva koraka eksplozivna.", gib: "vodi:3 stozec:24 prestop:D odvod:L:-1 pospesek:2 gate:modra:24 pospesek:2" },
      { id: "F2", naslov: "Izpad + La Croqueta", opis: "Izpad, nato croqueta v smer izpada.", poudarek: "Croqueta v trenutku, ko se telo vrne.", gib: "vodi:3 stozec:26 izpad:L b:6:-12 croqNaprej:D gate:modra:30 pospesek:3" },
      { id: "F3", naslov: "Povlek nazaj + Cruyff", opis: "Povlek nazaj kot da se igralec umika, nato Cruyffov obrat nazaj naprej.", poudarek: "Dva obrata – drugi preseneti.", gib: "vodi:3 dragback:D vodi:1 cruyff:L vodi:3" },
      { id: "F4", naslov: "Kotaljenje + prestop", opis: "Kotaljenje vstran, prestop z nogo, ki je kotalila, odvod z drugo.", poudarek: "Prestop takoj po kotaljenju, brez vmesnega koraka.", gib: "vodi:3 stozec:24 b:0:-12 rollGib:D prestop:L odvod:D:1 gate:modra:30 pospesek:2" },
      { id: "F5", naslov: "Dvojni prestop + notranji rez", opis: "Dva prestopa, nato notranji rez v smer, ki jo je igralec nakazal.", poudarek: "Rez ostro – 90°.", gib: "vodi:3 stozec:26 prestop:D prestop:L cut:D gate:modra:30 pospesek:2" },
      { id: "F6", naslov: "Finta strela + povlek + odvod", opis: "Zamah, povlek nazaj in odvod z zunanjim delom vstran.", poudarek: "Tri dejanja v ritmu 1-2-3.", gib: "vodi:3 stozec:26 zamah:D dragback90:D pospesek:3" },
      { id: "F7", naslov: "Dvojna La Croqueta", opis: "Dve croqueti zaporedoma – mimo dveh stožcev.", poudarek: "Med croquetama en dotik z nartom.", gib: "vodi:2 stozec:22 b:6:-12 croqNaprej:D vodi:1 stozec:22 croqNaprej:L gate:modra:30 pospesek:2" },
      { id: "F8", naslov: "Izpad + notranji kavelj + odvod", opis: "Izpad, notranji kavelj nazaj in takoj odvod v stran.", poudarek: "Po kavlju glava gor – kje je prostor?", gib: "vodi:3 stozec:24 izpad:L kaveljN:D odvod:L:-1 pospesek:3" },
      { id: "F9", naslov: "Prosta kombinacija treh potez", opis: "Igralec sam izbere tri poteze (npr. prestop, croqueta, povlek) in jih poveže.", poudarek: "Vsaka kombinacija se konča z odvodom v prostor.", gib: "vodi:2 prestop:D b:6:-12 croqNaprej:D dragback90:L pospesek:3" },
    ],
  },
  {
    crka: "G",
    naslov: "V paru",
    cilj: "Ball mastery s partnerjem: zrcaljenje, ščitenje žoge, podaja in sprejem, 1 proti 1.",
    organizacija: "Pari v krogu s premerom 5 m ali na razdalji 5–8 m; ena ali dve žogi na par.",
    doza: "4–6 vaj × 45 s, menjava vlog; ščitenje 30 s dela, partner pasiven do polaktiven",
    vaje: [
      { id: "G1", naslov: "Zrcaljenje brez žoge", opis: "Vodja z žogo se premika levo–desno s kotaljenjem, partner brez žoge ga zrcali.", poudarek: "Partner gleda boke vodje, ne žoge.", gib: "zrcali:-40:0 rollGib:L rollGib:L rollGib:D rollGib:D rollGib:D rollGib:L" },
      { id: "G2", naslov: "Zrcaljenje z žogo", opis: "Oba z žogo; vodja izvaja tap, povlek in kotaljenje, partner enako zrcalno.", poudarek: "Najprej počasi, nato vodja spreminja ritem.", gib: "zrcali:-40:1 tap:D tap:L povlek:D rollGib:L rollGib:L tap:D tap:L rollGib:D rollGib:D" },
      { id: "G3", naslov: "Menjava žoge", opis: "Oba z žogo, podaja z notranjim delom istočasno; vsak sprejme partnerjevo žogo.", poudarek: "Podaja na nogo, ki je dlje od partnerjeve žoge.", gib: "zrcali:-40:1 b:0:-14 podajK:D sprejmi:D:podplat tap:L podajK:L sprejmi:L:podplat" },
      { id: "G4", naslov: "Ščitenje v krogu", opis: "Partner pasivno kroži okoli igralca z žogo; igralec se obrača tako, da je telo med žogo in partnerjem.", poudarek: "Široka stoja, roka zaznava partnerja.", gib: "B:0:34:0 scit:180 scit:225 scit:270 scit:315 scit:360 scit:405 scit:450 scit:495 scit:540" },
      { id: "G5", naslov: "Ščitenje in obrat stran od pritiska", opis: "Partner pritisne z ene strani, igralec se obrne na nasprotno stran in odvede.", poudarek: "Obrat stran od partnerjeve noge.", gib: "B:0:34:0 scit:180 scit:225 scit:180 scit:135 kaveljZ:D vodi:2" },
      { id: "G6", naslov: "Podaja in sprejem s podplatom", opis: "Podaja na 8 m, partner sprejme s podplatom in vrne z notranjim delom.", poudarek: "Sprejem: podplat nad žogo, žoga obmiruje pred telesom.", gib: "B:0:-90:180 podajK:D @B sprejmi:D:podplat podajK:D @A sprejmi:D:podplat podajK:L @B sprejmi:L:podplat podajK:L @A sprejmi:L:podplat" },
      { id: "G7", naslov: "Prvi dotik vstran", opis: "Partner poda, igralec s prvim dotikom z notranjim delom preusmeri žogo vstran in poda nazaj.", poudarek: "Prvi dotik stran od namišljenega nasprotnika.", gib: "B:0:-90:180 @B podajK:D @A sprejmiStran:L:1 podajK:D @B sprejmi:D:podplat podajK:L @A sprejmiStran:D:-1 podajK:L" },
      { id: "G8", naslov: "1 proti 1 na črto", opis: "Partner (pasiven branilec) stoji 6 m pred črto; igralec ga preigra s potezo in preči črto z žogo.", poudarek: "Poteza na razdalji 1,5 m od branilca.", gib: "B:0:-70:180 vodi:2 prestop:D Bpojdi:8:-70:250 odvod:L:-1 Bpojdi:0:-66:300 pospesek:3" },
      { id: "G9", naslov: "Hrbet proti partnerju in obrat", opis: "Partner pritiska v hrbet, igralec z žogo ščiti; ko partner pride na eno ramo, igralec se obrne na drugo.", poudarek: "Občuti partnerja s hrbtom, preden se obrneš.", gib: "B:0:30:0 scit:180 scit:200 scit:160 scit:135 kaveljZ:D pospesek:2" },
    ],
  },
  {
    crka: "H",
    naslov: "Poteza pred vratci, pospešek, barvni klic",
    cilj: "Ball mastery v hitrosti: poteza ob pravem trenutku, pospešek skozi vratca, odločitev na klic.",
    organizacija: "Koridor 10 × 30 m, stožec–branilec na 10 m, vratca 2 m (modra, rumena, rdeča) na 18–20 m.",
    doza: "6–8 ponovitev na igralca; odmor med ponovitvami 30 s (hitrost)",
    vaje: [
      { id: "H1", naslov: "Vodenje skozi vratca in pospešek", opis: "Vodenje 10 m, nato pospešek skozi vratca z dolgimi dotiki.", poudarek: "V pospešku dotik vsak drugi do tretji korak.", gib: "vodi:4 gate:modra:56 pospesek:4" },
      { id: "H2", naslov: "Prestop 2 m pred stožcem", opis: "Prestop tik pred stožcem, odvod in pospešek skozi vratca.", poudarek: "Prestop na razdalji 2 m – ne prezgodaj.", gib: "vodi:3 stozec:24 prestop:D odvod:L:-1 gate:rumena:34 pospesek:3" },
      { id: "H3", naslov: "La Croqueta pred stožcem", opis: "Croqueta tik pred stožcem in pospešek skozi vratca.", poudarek: "Po croqueti prvi dotik dolg v prostor.", gib: "vodi:3 stozec:22 b:6:-12 croqNaprej:D gate:rumena:40 pospesek:3" },
      { id: "H4", naslov: "Izpad pred stožcem", opis: "Izpad, odvod z zunanjim delom in pospešek skozi vratca.", poudarek: "Pospešek takoj – branilec se bo vrnil.", gib: "vodi:3 stozec:24 izpad:D odvod:L:-1 gate:rumena:34 pospesek:3" },
      { id: "H5", naslov: "Povlek nazaj in stranska vratca", opis: "Povlek nazaj za 90° pred stožcem in pospešek skozi stranska vratca.", poudarek: "Po obratu glava gor, nato pospešek.", gib: "vodi:3 stozec:22 dragback90:D gate:rdeca:34 pospesek:3" },
      { id: "H6", naslov: "Barvni klic – tri vratca", opis: "Igralec vodi proti stožcu, trener zakliče barvo vratc, igralec pospeši skoznje.", poudarek: "Glava gor med vodenjem, odločitev v enem koraku.", gib: "vodi:2 napis:Klic:_RUMENA! pojdi:-60:-100:D:nart pospesek:2 napis:", vratca: [[-62, -112, 30, "rumena"], [0, -128, 30, "rdeca"], [62, -112, 30, "modra"]] },
      { id: "H7", naslov: "Barvni klic s potezo", opis: "Trener zakliče barvo in potezo (npr. »modra – prestop«); igralec izvede potezo in pospeši.", poudarek: "Poteza mora ustrezati smeri vratc.", gib: "vodi:2 napis:Klic:_MODRA_–_PRESTOP! prestop:L odvod:D:1 pojdi:60:-104:D:nart pospesek:2 napis:", vratca: [[-62, -116, 30, "rumena"], [0, -132, 30, "rdeca"], [62, -116, 30, "modra"]] },
      { id: "H8", naslov: "Dvoboj do vratc", opis: "Dva igralca z žogo vzporedno; na klic potezo in tekma, kdo prej skozi vratca.", poudarek: "Hitrost z žogo – žoga ostane pod nadzorom.", gib: "vzporedno:44 vodi:2 napis:Klic:_ZDAJ! prestop:D pospesek:4 napis:", vratca: [[0, -110, 30, "modra"], [44, -110, 30, "modra"]] },
      { id: "H9", naslov: "Dva klica", opis: "Prvi klic določi potezo, drugi klic (med vodenjem) barvo vratc.", poudarek: "Spremeni načrt, ko slišiš drugi klic.", gib: "napis:Klic_1:_CROQUETA vodi:2 b:6:-12 croqNaprej:D napis:Klic_2:_RDEČA! pojdi:0:-108:L:nart pospesek:2 napis:", vratca: [[-62, -112, 30, "rumena"], [0, -132, 30, "rdeca"], [62, -112, 30, "modra"]] },
    ],
  },
];

export const BM_VSE = BM_SKLOPI.flatMap((s) => s.vaje);
