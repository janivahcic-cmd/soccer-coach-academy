// Profili pozicij v 1-4-3-3: kaj opazujemo pri igralcu na posamezni poziciji (U-15).
// Lastna priredba; povezano z vlogami v modelu igre in vajami v aplikaciji.

export const POZ_UVOD =
  "Pri vsaki poziciji opazujemo tri lastnosti, ki odločajo na višji ravni. Vsaka ima vprašanje za opazovanje in preprosto merilo, ki ga zabeležiš na tekmi ali treningu. Profil kaže smer razvoja, ni merilo za izbor.";

export type Ikona = "zoga" | "glava" | "scit" | "tek" | "srce" | "oko" | "tarca" | "graf" | "ljudje";
export type Lastnost = { ime: string; vprasanje: string; merilo: string; ikona: Ikona; igralcu: string };
export type ProfilPozicije = {
  id: string;
  pozicija: string;
  stevilke: string;
  lastnosti: Lastnost[];
  vaje: { href: string; naslov: string }[];
};

export const POZ_PROFILI: ProfilPozicije[] = [
  {
    id: "vratar",
    pozicija: "Vratar",
    stevilke: "1",
    lastnosti: [
      { ime: "Igra z nogo", vprasanje: "Ali z nogo začne napad in izbere pravo podajo (kratko ali čez prvo linijo)?", merilo: "Uspešne podaje z nogo / vse; število napadov, začetih s kratko podajo.", ikona: "zoga", igralcu: "Ali lahko z nogo začneš napad?" },
      { ime: "Odločitev ven ali ostani", vprasanje: "Ali pravočasno prebere globinsko žogo ali predložek in se odloči brez oklevanja?", merilo: "Pravilne odločitve pri izhodu / vse situacije (ocena po posnetku).", ikona: "glava", igralcu: "Kdaj izstopiti in kdaj ostati na mestu?" },
      { ime: "Vodenje obrambe", vprasanje: "Ali s klici postavlja linijo in organizira kazenski prostor?", merilo: "Klici ob prekinitvah in globinskih žogah (da/ne v vsaki situaciji).", ikona: "scit", igralcu: "S klici organiziraš kazenski prostor in vso obrambo." },
    ],
    vaje: [
      { href: "/metodika#racionalno-odlocanje", naslov: "Racionalno odločanje" },
      { href: "/moduli#zadnja-linija", naslov: "Modul zadnja linija" },
    ],
  },
  {
    id: "bocni",
    pozicija: "Bočni (krilni) branilec",
    stevilke: "2, 3",
    lastnosti: [
      { ime: "Obramba 1 proti 1", vprasanje: "Ali sam ustavi krilo, ga usmeri navzven in ne pade na prvo zvijačo?", merilo: "Dobljeni dvoboji 1 proti 1 / vsi; preigravanja, ki vodijo v strel.", ikona: "tek", igralcu: "Ali sam ustaviš krilo nasprotnika?" },
      { ime: "Zadnja podaja", vprasanje: "Ali po prodoru izbere pravo rešitev: predložek, podajo nazaj na rob ali kombinacijo?", merilo: "Zadnje podaje, ki pridejo do soigralca / vse.", ikona: "zoga", igralcu: "Predložek, podaja nazaj ali kombinacija – izberi pravo." },
      { ime: "Ponavljajoči teki", vprasanje: "Ali ob koncu polčasa še vedno prekriva in se pravočasno vrača?", merilo: "Prekrivanja in povratki v zadnjih 15′ v primerjavi s prvimi 15′.", ikona: "srce", igralcu: "Ali celo tekmo pokrivaš svojo stran igrišča?" },
    ],
    vaje: [
      { href: "/metodika#bocni-branilci", naslov: "Bočni branilec – metodika" },
      { href: "/metodika#obramba-metodika", naslov: "Obramba 1:1 do 5:5" },
    ],
  },
  {
    id: "centralni",
    pozicija: "Centralni branilec",
    stevilke: "4, 5",
    lastnosti: [
      { ime: "Branje igre vnaprej", vprasanje: "Ali prestreže podajo ali zapre prostor, preden nastane nevarnost, namesto da samo reagira?", merilo: "Prestrezanja in pravočasni koraki naprej ali nazaj na tekmo.", ikona: "oko", igralcu: "Ne reagiraj – predvidevaj." },
      { ime: "Mirnost z žogo", vprasanje: "Ali pod pritiskom vodi žogo v prostor in poda skozi prvo linijo?", merilo: "Podaje skozi prvo linijo; izgubljene žoge v prvi tretjini (cilj 0).", ikona: "zoga", igralcu: "Z žogo gradiš napad iz zadnje linije." },
      { ime: "Dvoboj brez prekrška", vprasanje: "Ali dobi dvoboj s položajem telesa in časom, ne s prekrškom?", merilo: "Dobljeni dvoboji / vsi; prekrški v zadnji tretjini.", ikona: "scit", igralcu: "Osvoji dvoboj brez prekrška." },
    ],
    vaje: [
      { href: "/moduli#zadnja-linija", naslov: "Modul zadnja linija" },
      { href: "/metodika#obramba-metodika", naslov: "Obramba 1:1 do 5:5" },
    ],
  },
  {
    id: "sestica",
    pozicija: "Zadnji vezist (šestica)",
    stevilke: "6",
    lastnosti: [
      { ime: "Prosti igralec v gradnji", vprasanje: "Ali se postavi tako, da ga štoper vidi in mu lahko poda mimo napadalca (ali se spusti med štoperja, ko sta pokrita)?", merilo: "Sprejemi v gradnji s telesom, obrnjenim naprej; podaje skozi prvo linijo na tekmo.", ikona: "oko", igralcu: "Kje te štoper vidi in ti lahko poda?" },
      { ime: "Menjava strani", vprasanje: "Ali po sprejemu hitro prenese igro na šibko stran, ko je ena stran zaprta?", merilo: "Uspešne menjave strani v 1–2 dotikih / vse poskuse.", ikona: "zoga", igralcu: "Zaprta stran? Prenesi igro na drugo stran." },
      { ime: "Varovanje za žogo", vprasanje: "Ali med našim napadom ostane za žogo, zapre sredino in po izgubi prvi ustavi protinapad?", merilo: "Ustavljeni protinapadi v sredini v 5 s; protinapadi nasprotnika skozi sredino (cilj 0–1).", ikona: "scit", igralcu: "Ko napadamo, si ti ključ zavarovanja." },
    ],
    vaje: [
      { href: "/moduli#vezna-trojka", naslov: "Modul vezna trojka" },
      { href: "/metodika#vaje-odlocanje", naslov: "Vaje za odločanje" },
    ],
  },
  {
    id: "osmica",
    pozicija: "Vezista med linijami (8 in 10)",
    stevilke: "8, 10",
    lastnosti: [
      { ime: "Pogled čez obe rami", vprasanje: "Ali pred sprejemom med linijami pogleda čez obe rami in ve, ali se lahko obrne?", merilo: "Pogledi v zadnjih 3 s pred sprejemom (cilj ≥ 2); sprejemi z obratom / vse sprejeme med linijami.", ikona: "oko", igralcu: "Pred sprejemom že veš: obrat ali odložitev?" },
      { ime: "Obrat ali odložitev", vprasanje: "Ali se obrne, ko je prostor, in odloži tretjemu (ali napadalcu), ko je za njim branilec?", merilo: "Pravilne odločitve med linijami / vse; izgube žoge med linijami.", ikona: "glava", igralcu: "Prostor – obrni se. Branilec za tabo – odloži." },
      { ime: "Vstop v kazenski prostor", vprasanje: "Ali z zamikom vstopi v kazenski prostor ob predložku ali povratni podaji in po izgubi takoj pritisne?", merilo: "Vstopi v kazenski prostor ob zaključni akciji; pritisk v 5 s po izgubi v zadnji tretjini.", ikona: "tarca", igralcu: "Pridi v kazenski z zamikom – in takoj pritisni, ko izgubimo žogo." },
    ],
    vaje: [
      { href: "/moduli#med-linijami", naslov: "Modul sprejem med linijami" },
      { href: "/moduli#vezna-trojka", naslov: "Modul vezna trojka" },
    ],
  },
  {
    id: "krilo",
    pozicija: "Krilni igralec",
    stevilke: "7, 11",
    lastnosti: [
      { ime: "Preigravanje 1 proti 1", vprasanje: "Ali redno premaga svojega branilca in to poskuša znova po neuspehu?", merilo: "Uspešna preigravanja / poskusi (beleži tudi poskuse – pogum šteje).", ikona: "tek", igralcu: "Ali redno premagaš svojega branilca 1 proti 1?" },
      { ime: "Učinek", vprasanje: "Ali njegove akcije pripeljejo do priložnosti?", merilo: "Goli, zadnje podaje, ustvarjene priložnosti na tekmo.", ikona: "graf", igralcu: "Goli, zadnje podaje, ustvarjene priložnosti – to šteje." },
      { ime: "Delo brez žoge", vprasanje: "Ali se po izgubi žoge takoj vrne in pomaga bočnemu branilcu?", merilo: "Povratki v 5 s po izgubi; pritiski na centralnega branilca.", ikona: "tek", igralcu: "Takoj nazaj po izgubi – tako postaneš nepogrešljiv." },
    ],
    vaje: [
      { href: "/metodika#hitrost-z-zogo", naslov: "Hitrost z žogo" },
      { href: "/moduli#zakljucek", naslov: "Modul zaključek" },
    ],
  },
  {
    id: "napadalec",
    pozicija: "Napadalec",
    stevilke: "9",
    lastnosti: [
      { ime: "Gibanje brez žoge", vprasanje: "Ali ustvari prostor, preden žoga pride (tek v globino, odpiranje za soigralca)?", merilo: "Teki v globino na tekmo; teki, ki odprejo prostor drugemu.", ikona: "tek", igralcu: "Ali ustvariš prostor, še preden žoga pride?" },
      { ime: "Zaključek pod pritiskom", vprasanje: "Ali zadene tudi iz težkih položajev, ne le v prazen gol?", merilo: "Strel v okvir / vsi streli; goli iz situacij z branilcem ob sebi.", ikona: "tarca", igralcu: "Ne samo prazen gol – zadeni tudi v težkih situacijah." },
      { ime: "Igra s hrbtom", vprasanje: "Ali žogo zadrži in vključi soigralca, ko je sam proti branilcem?", merilo: "Zadržane žoge in podaje tretjemu / vse žoge s hrbtom proti golu.", ikona: "ljudje", igralcu: "Ko si sam, zadrži žogo in vključi soigralca." },
    ],
    vaje: [
      { href: "/moduli#zakljucek", naslov: "Modul zaključek" },
      { href: "/moduli#lazna-9", naslov: "Modul lažna 9" },
    ],
  },
];

export const POZ_U15: string[] = [
  "Pri 14–15 letih se igralec še razvija: vsak igra vsaj dve poziciji, profil pa kaže smer razvoja, ni oznaka.",
  "Telesne lastnosti (teki do konca, dvoboji) presojaj glede na biološko zrelost: zgodnje razviti so zdaj v prednosti, pozno razviti pogosto dohitijo.",
  "Na eni tekmi opazuj največ 2–3 igralce in eno lastnost na igralca – zapiši število, ne vtisa.",
  "Ugotovitev zapiši v razvojni zapis (IDP) spodaj in jo poveži z nalogo »ista igra, različna naloga«.",
];
