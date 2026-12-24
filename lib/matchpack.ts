// Matchpack proti nasprotniku, sklop 12 taktičnih in situacijskih tem ter enajstmetrovke po conah.
// Lastno besedilo; vaje so povezave na obstoječe vaje v aplikaciji (moduli, metodika). Brez imen igralcev in virov.

export type Povezava = { naslov: string; href: string };

/** Sklop 12 taktičnih in situacijskih tem za naš 1-4-3-3 – vsaka tema kaže na vaje, ki jih že imamo. */
export const SKLOP_12: { st: number; tema: string; kaj: string; vaje: Povezava[] }[] = [
  { st: 1, tema: "Sodobni centralni branilec", kaj: "3 proti 2 z vratarjem v prvi liniji, vodenje v prostor, ko ga nihče ne napade, in »eden napade – drugi pokriva« brez žoge.", vaje: [
    { naslov: "Gradnja 7 + vratar proti 6: 3 proti 2 v prvi liniji", href: "/moduli#m-visok-pritisk-vaja-3" },
    { naslov: "Prosti centralni branilec, ko pritiska samo devetka", href: "/metodika#p343-2" },
    { naslov: "Linija štirih: pritisk – kritje – ravnotežje", href: "/moduli#m-zadnja-linija-vaja-4" },
  ] },
  { st: 2, tema: "Sodobni bočni branilec", kaj: "Vstop v sredino ob šestico (zadaj 3 + 2 za žogo) ali visoko po črti – nikoli oba bočna visoko hkrati; povratni tek po izgubi.", vaje: [
    { naslov: "Vezna trojka v strukturi 3-5: širina, globina, koridorji", href: "/moduli#m-vezna-trojka-vaja-4" },
    { naslov: "Zavarovanje 3 + 1 v fazi napadanja", href: "/moduli#m-zadnja-linija-vaja-5" },
  ] },
  { st: 3, tema: "Gradnja s štirimi spredaj in visok pritisk", kaj: "V gradnji krili visoko in široko, devetka in osmica napadata zadnjo linijo; po izgubi takoj pritisk, sicer krili nazaj v linijo veznih.", vaje: [
    { naslov: "Gradnja 7 + vratar proti pritisku treh – igraj po sprožilcu", href: "/moduli#m-gradnja-napada-vaja-2" },
    { naslov: "Igra 11 + vratar na 2/3 igrišča z izzivom gradnje", href: "/moduli#m-visok-pritisk-vaja-4" },
  ] },
  { st: 4, tema: "Ravnotežje vezne trojke", kaj: "Šestica drži prostor pred branilcema, ena osmica prenaša žogo, druga išče prostor med linijama; trije vezisti nikoli v isti liniji.", vaje: [
    { naslov: "Pozicijski rondo: vezna trojka + 4 zunanji proti 3", href: "/moduli#m-vezna-trojka-vaja-2" },
    { naslov: "Igra 8v8: gol dvojno, če sodelujejo vsi trije vezisti", href: "/moduli#m-vezna-trojka-vaja-5" },
  ] },
  { st: 5, tema: "Dva kota podaje proti pritisku (spust osmice ob šestico)", kaj: "Ko nasprotnik pritiska z dvema, se osmica spusti ob šestico – centralni ima dve možnosti podaje; trikotniki na boku.", vaje: [
    { naslov: "Diamant 5 proti 3 + napadalec v ciljni coni", href: "/moduli#m-gradnja-napada-vaja-1" },
    { naslov: "Kombinacija tretjega igralca (6 → 8 → 10 → 7)", href: "/moduli#m-pozicijska-igra-vertikalno-vaja-3" },
  ] },
  { st: 6, tema: "Proti 1-4-4-2", kaj: "V sredini 3 proti 2 – ena osmica za hrbtom njunih veznih; proti dvema napadalcema vedno trije zadaj.", vaje: [
    { naslov: "Gradnja 7 + vratar proti 6 proti dvema spredaj (1-4-4-2)", href: "/moduli#m-visok-pritisk-vaja-3" },
  ] },
  { st: 7, tema: "Proti 1-3-5-2", kaj: "Pribij ali kaznuj bočna veziste: ko skočita na naš bok, je za njima prostor.", vaje: [{ naslov: "Naš 1-4-3-3 proti 1-3-5-2 (3 vaje)", href: "/metodika#proti-352" }] },
  { st: 8, tema: "Proti rombu 1-4-1-2-1-2", kaj: "Vabi na močni strani, menjava po tleh, 2 proti 1 na šibki; šestica zapre njihovo desetko.", vaje: [{ naslov: "Menjava strani – 2 proti 1 na šibki strani", href: "/metodika#proti-romb" }] },
  { st: 9, tema: "Proti 1-3-4-3", kaj: "Premoč v sredini proti dvema veznima, hiter prenos na bok za tri centralne.", vaje: [{ naslov: "Naš 1-4-3-3 proti 1-3-4-3 (3 situacije)", href: "/metodika#proti-343" }] },
  { st: 10, tema: "Proti 1-5-3-2 v nizkem bloku", kaj: "Krili pribijeta bočna, osmica vteče v polprostor, trije zadaj proti dvema napadalcema.", vaje: [{ naslov: "Prebijanje nizkega bloka", href: "/metodika#proti-532" }] },
  { st: 11, tema: "Proti 1-3-4-2-1", kaj: "Desetko v polprostoru prevzame 6 ali bočni, centralni ostane v liniji; po osvojitvi za bočnega.", vaje: [{ naslov: "Obramba proti dvema desetkama", href: "/metodika#proti-3421" }] },
  { st: 12, tema: "Enajstmetrovke in cone zaključka", kaj: "Rutina pred strelom, izbira cone pred zaletom in beleženje uspešnosti po conah na treningu.", vaje: [{ naslov: "Enajstmetrovke po conah (beleženje)", href: "/metodika#enajstmetrovke" }] },
];

/** Matchpack: formacija nasprotnika → 3 sprožilci pritiska, 2 ključna prostora za napad, 2 vaji iz baze. */
export const MATCHPACK: { id: string; formacija: string; sprozilci: string[]; prostori: string[]; vaje: Povezava[] }[] = [
  { id: "442", formacija: "1-4-4-2", sprozilci: [
    "Podaja centralnega na bočnega – krilo napade, osmica zapre šestico.",
    "Slab sprejem ali sprejem s hrbtom pri njihovem veznem – takoj dva na žogo.",
    "Povratna podaja vratarju – devetka teče v lok in zapre stran.",
  ], prostori: ["Za hrbtom njunih dveh veznih (osmica med linijama).", "Prostor za bočnim, ko krilo skoči v pritisk."], vaje: [
    { naslov: "3 proti 2 v prvi liniji proti dvema spredaj", href: "/moduli#m-visok-pritisk-vaja-3" },
    { naslov: "Pozicijski rondo vezne trojke", href: "/moduli#m-vezna-trojka-vaja-2" },
  ] },
  { id: "4231", formacija: "1-4-2-3-1", sprozilci: [
    "Podaja na enega od dveh veznih s hrbtom proti nam.",
    "Podaja centralnega na bočnega ob črti – črta je dodatni branilec.",
    "Dolga podaja na napadalca – centralni pred napadalcem, druga žoga naša.",
  ], prostori: ["Polprostor med njihovim bočnim in centralnim.", "Prostor pred njuno dvojno šestico, ko desetka pritiska."], vaje: [
    { naslov: "Preobremenitev boka 3 proti 2 → 5 proti 4", href: "/moduli#m-gradnja-napada-vaja-3" },
    { naslov: "Visok pritisk proti gradnji", href: "/moduli#m-visok-pritisk-vaja-4" },
  ] },
  { id: "433", formacija: "1-4-3-3", sprozilci: [
    "Podaja na njihovo šestico – naša desetka/osmica ji takoj stopi v hrbet.",
    "Podaja centralnega na bočnega – krilo v loku, da zapre podajo nazaj.",
    "Prevzem žoge vratarja z nogo pod pritiskom – trije spredaj zaprejo kratke podaje.",
  ], prostori: ["Prostor med njihovim bočnim in krilom, ko bočni gre visoko.", "Za njihovo šestico, ko se spusti med centralna."], vaje: [
    { naslov: "Gradnja 7 + vratar proti pritisku treh", href: "/moduli#m-gradnja-napada-vaja-2" },
    { naslov: "Igra 7v7 + 3 jokerji – igralec med linijami", href: "/moduli#m-med-linijami-vaja-4" },
  ] },
  { id: "352", formacija: "1-3-5-2", sprozilci: [
    "Podaja na bočnega veziste ob črti – naš bočni skoči, krilo zapre notranjo podajo.",
    "Podaja zunanjega centralnega naprej v sredino – osmica in šestica stisneta.",
    "Dolga žoga na dva napadalca – trije naši zadaj, šestica pobere drugo žogo.",
  ], prostori: ["Za visokim bočnim vezistom (krilo v kanal).", "Polprostor med zunanjim centralnim in bočnim vezistom."], vaje: [
    { naslov: "Izhod proti dvema napadalcema (3 proti 2)", href: "/metodika#p352-1" },
    { naslov: "V hrbet bočnega vezista", href: "/metodika#p352-2" },
  ] },
  { id: "343", formacija: "1-3-4-3", sprozilci: [
    "Podaja zunanjemu centralnemu, ki vodi v sredino – osmica skoči, krilo zapre črto.",
    "Podaja na enega od dveh centralnih veznih – 3 proti 2 v sredini.",
    "Slab sprejem bočnega veziste pod pritiskom našega bočnega.",
  ], prostori: ["Bok za tremi centralnimi (hiter prenos po osvojitvi).", "Sredina, kjer imamo tri proti dvema."], vaje: [
    { naslov: "Izhod z vratarjem in šestico proti pritisku treh", href: "/metodika#p343-1" },
    { naslov: "Prosti centralni branilec", href: "/metodika#p343-2" },
  ] },
  { id: "532", formacija: "1-5-3-2 (nizek blok)", sprozilci: [
    "Ko gradijo, pritisni podajo na zunanjega centralnega – bočni ne sme ven.",
    "Podaja na napadalca s hrbtom – centralni in šestica od zadaj, takoj dva.",
    "Po naši izgubi v zadnji tretjini: najbližji trije 5 s, ostali zaprejo protinapad.",
  ], prostori: ["Polprostor med zunanjim centralnim in bočnim (vtek osmice).", "Povratna podaja z gol-avt črte na drugi plan."], vaje: [
    { naslov: "Prebijanje nizkega bloka 1-5-3-2", href: "/metodika#proti-532" },
    { naslov: "Igra 8 proti 7 + vratar proti nizkemu bloku", href: "/moduli#m-gradnja-napada-vaja-4" },
  ] },
  { id: "41212", formacija: "1-4-1-2-1-2 (romb)", sprozilci: [
    "Podaja njihovega bočnega naprej ob črti – edini širok igralec, naše krilo in osmica ga zapreta.",
    "Podaja na desetko s hrbtom – šestica od zadaj, osmica od spredaj.",
    "Podaja nazaj na njihovo šestico – desetka/osmica skoči, romb je ločen.",
  ], prostori: ["Šibka stran po menjavi – 2 proti 1 proti bočnemu.", "Prostor ob njuni šestici, ko osmici pritiskata naprej."], vaje: [
    { naslov: "Menjava strani proti rombu – 2 proti 1", href: "/metodika#proti-romb" },
    { naslov: "Preobremenitev boka 3 proti 2", href: "/moduli#m-gradnja-napada-vaja-3" },
  ] },
  { id: "3421", formacija: "1-3-4-2-1", sprozilci: [
    "Diagonalna podaja v polprostor na desetko – 6 ali bočni napade, centralni ostane.",
    "Podaja na bočnega veziste ob črti – naš bočni skoči, krilo se vrne.",
    "Podaja zunanjega centralnega, ki vodi naprej – osmica skoči nanj.",
  ], prostori: ["Za visokim bočnim vezistom (prva podaja po osvojitvi).", "Sredina 3 proti 2 proti dvema centralnima veznima."], vaje: [
    { naslov: "Obramba proti dvema desetkama", href: "/metodika#proti-3421" },
    { naslov: "Vezna trojka v fazi branjenja – zapiranje sredine", href: "/moduli#m-vezna-trojka-vaja-3" },
  ] },
];

/** Cone gola za beleženje zaključkov in enajstmetrovk (pogled iz smeri izvajalca). */
export const CONE_GOLA: { id: string; naziv: string }[] = [
  { id: "zl", naziv: "zgoraj levo" }, { id: "zs", naziv: "zgoraj sredina" }, { id: "zd", naziv: "zgoraj desno" },
  { id: "sl", naziv: "sredina levo" }, { id: "ss", naziv: "sredina" }, { id: "sd", naziv: "sredina desno" },
  { id: "nl", naziv: "spodaj levo" }, { id: "ns", naziv: "spodaj sredina" }, { id: "nd", naziv: "spodaj desno" },
];

export const ENAJSTMETROVKE = {
  ideja:
    "Izvajalec izbere cono pred zaletom in je ne spreminja. Visoki streli v kota so težje ubranljivi, a pogosteje zgrešijo okvir; nizki streli so varnejši za okvir, vratar pa jih lažje doseže. Katera cona je za našega izvajalca najboljša, pokažejo naši podatki – zato beležimo vsak strel po conah.",
  opomba:
    "Odstotki uspešnosti po conah, ki krožijo v analizah strelov odraslih, v aplikaciji niso preverjeni in jih ne uporabljamo kot merilo; merilo so tvoji podatki s treningov in tekem.",
  rutina: [
    "Postavi žogo sam, odmakni se vedno enako (npr. 4 koraki nazaj, 2 vstran).",
    "Globok vdih, izberi cono – odločitev se ne spreminja.",
    "Zalet v enakem ritmu; pogled miren, stojna noga ob žogi.",
    "Po strelu: takoj za odbito žogo (tudi soigralci na robu kazenskega prostora).",
  ],
  vaja: [
    "Zaključni del treninga, 10–12 min: 2 gola, 3 vratarji se menjajo vsakih 6 strelov.",
    "Pred strelom 15 m šprint ali sprejem in vodenje – strel pod povišanim srčnim utripom.",
    "Vsak igralec 2–3 strele; trener ali pomočnik v aplikaciji označi cono in izid.",
    "Tekmovanje dveh ekip: zadnji trije streli štejejo dvojno, ekipa stoji na sredini (pritisk).",
  ],
  u15: [
    "Na tekmi izvajalce določi vnaprej (prvih 5 + rezervni); izbira po podatkih s treningov, ne po razpoloženju.",
    "Vratarji: ostani pokonci do udarca, odriv v smeri, ki jo kaže stojna noga izvajalca.",
  ],
};
