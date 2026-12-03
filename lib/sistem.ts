// Enoten razvojni sistem NK Ljubljana U-15.
// MASTER PROMPT 4.1 je glavni sistem, MATCH ANALYSIS 4.1 je njegov
// specializirani analitični modul. Vsebina je ena sama "resnica" za
// strani v aplikaciji in za prompt dokumente v mapi /prompts.

export const VERZIJA = "4.1";
export const EKIPA = "NK Ljubljana U-15";

export type Podrocje = {
  id: string;
  naslov: string;
  opis: string;
};

/** Področja, ki jih pokriva MASTER PROMPT 4.1 (glavni sistem). */
export const masterPodrocja: Podrocje[] = [
  {
    id: "game-model",
    naslov: "Game Model",
    opis: "Razvoj in nadgradnja modela igre: principi, podprincipi in vedenja v vseh štirih fazah igre.",
  },
  {
    id: "treningi",
    naslov: "Načrtovanje treningov U-15",
    opis: "Tedenski mikrocikel, cilji treninga in izbira vaj, usklajenih z Game Modelom.",
  },
  {
    id: "takticno-tehnicni",
    naslov: "Taktični in tehnični razvoj",
    opis: "Razvoj igralcev v kontekstu igre: odločanje, orientacija, tehnika pod pritiskom.",
  },
  {
    id: "idp",
    naslov: "Individualni razvojni načrti (IDP)",
    opis: "Cilji po igralcu, merljivi kazalniki, roki in povezava z vlogo v Game Modelu.",
  },
  {
    id: "periodizacija",
    naslov: "Periodizacija in obremenitve",
    opis: "Doziranje obremenitev glede na starost, biološko zrelost in tekmovalni koledar.",
  },
  {
    id: "identiteta",
    naslov: "Igralna identiteta NK Ljubljana",
    opis: "Prepoznaven način igre kluba, ki povezuje vse selekcije in razvojne odločitve.",
  },
  {
    id: "coach-intelligence",
    naslov: "Coach Intelligence in evalvacija",
    opis: "Refleksija trenerja, strokovna evalvacija procesa in nenehno izboljševanje sistema.",
  },
];

export type KorakAnalize = {
  st: number;
  naslov: string;
  kljucnaVprasanja: string[];
};

/** Koraki modula MATCH ANALYSIS 4.1 (analiza in diagnoza igre). */
export const korakiAnalize: KorakAnalize[] = [
  {
    st: 1,
    naslov: "Igra v posesti",
    kljucnaVprasanja: [
      "Kako gradimo napad iz prve tretjine in ali premagamo prvo linijo pritiska?",
      "Ali ustvarjamo širino, globino in igralce med linijami?",
      "Kako pridemo v zadnjo tretjino in koliko kakovostnih priložnosti ustvarimo?",
    ],
  },
  {
    st: 2,
    naslov: "Igra brez posesti",
    kljucnaVprasanja: [
      "Kje in kdaj sprožimo pritisk ter ali je ekipa pri tem povezana?",
      "Kako zapiramo sredino, prostor za obrambno linijo in strani?",
      "Kako branimo kazenski prostor in predložke?",
    ],
  },
  {
    st: 3,
    naslov: "Prehod iz obrambe v napad",
    kljucnaVprasanja: [
      "Ali po osvojeni žogi prvi pogled usmerimo naprej?",
      "Kdaj izberemo hiter protinapad in kdaj zavarovanje posesti?",
      "Koliko igralcev se vključi v napad v prvih sekundah?",
    ],
  },
  {
    st: 4,
    naslov: "Prehod iz napada v obrambo",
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
      "Kateri 2–3 problemi so najbolj vplivali na igro?",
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
      "Kaj je delovalo v skladu z Game Modelom?",
      "Kateri igralci so pokazali napredek glede na svoj IDP?",
      "Kaj želimo ohraniti in okrepiti?",
    ],
  },
  {
    st: 8,
    naslov: "Določitev razvojnih prioritet",
    kljucnaVprasanja: [
      "Katera 1–2 prioriteti obdelamo v naslednjem mikrociklu?",
      "Kako sta povezani s principi Game Modela?",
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

export type FazaCikla = {
  id: string;
  naslov: string;
  vloga: string;
  izhod: string;
};

/** Zaprt razvojni cikel: sistem → analiza → trening → evalvacija → sistem. */
export const razvojniCikel: FazaCikla[] = [
  {
    id: "master",
    naslov: "MASTER PROMPT 4.1",
    vloga: "Celoten strokovni sistem",
    izhod: "Game Model, identiteta, cilji sezone in kriteriji, po katerih ocenjujemo igro.",
  },
  {
    id: "analiza",
    naslov: "MATCH ANALYSIS 4.1",
    vloga: "Analiza in diagnoza igre",
    izhod: "Ključni problemi, vzroki, pozitivni elementi in 1–2 razvojni prioriteti.",
  },
  {
    id: "trening",
    naslov: "TRAINING DESIGN",
    vloga: "Prenos problemov v trening",
    izhod: "Mikrocikel in vaje s coaching točkami, usklajene z obremenitvijo.",
  },
  {
    id: "evalvacija",
    naslov: "EVALUATION",
    vloga: "Preverjanje napredka na naslednji tekmi",
    izhod: "Ocena kazalnikov; ugotovitve se vrnejo v MASTER PROMPT kot nadgradnja sistema.",
  },
];
