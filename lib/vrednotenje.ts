// Vrednotenje tekme (faza EVALUATE → ADAPT razvojnega cikla).
// Kazalniki izhajajo iz razvojnih prioritet (lib/prioritete.ts). Štejejo se na vsaki
// tekmi (zimska liga vsakih 14 dni), da dobimo izhodišče in nato trend.

export type Kazalnik = {
  id: string;
  prioriteta: number;
  naslov: string;
  kako: string;
  /** "vec" = več je bolje, "manj" = manj je bolje. */
  smer: "vec" | "manj";
  /** Vrsta vnosa: štetje dogodkov ali ocena 1–5. */
  vrsta: "stetje" | "ocena";
  principi: string[];
};

export const kazalniki: Kazalnik[] = [
  {
    id: "dueli",
    prioriteta: 1,
    naslov: "Nepotrebni dueli",
    kako: "Izguba žoge v preigravanju, ko je bil soigralec prost za podajo.",
    smer: "manj",
    vrsta: "stetje",
    principi: ["N6", "N2"],
  },
  {
    id: "kombinacije",
    prioriteta: 1,
    naslov: "Kombinacije do obrnjenega igralca",
    kako: "Dvojna podaja ali tretji igralec, po kateri soigralec prejme žogo obrnjen naprej.",
    smer: "vec",
    vrsta: "stetje",
    principi: ["N2", "N3", "N6"],
  },
  {
    id: "kanali",
    prioriteta: 1,
    naslov: "Zasedenost 5 kanalov",
    kako: "Ocena ob vstopih v srednjo tretjino: 1 = vsi na eni strani, 5 = vseh 5 kanalov zasedenih.",
    smer: "vec",
    vrsta: "ocena",
    principi: ["N5"],
  },
  {
    id: "med-linijami",
    prioriteta: 2,
    naslov: "Podaje nasprotnika med naše linije",
    kako: "Nasprotnik prejme žogo med našo vezno in obrambno linijo.",
    smer: "manj",
    vrsta: "stetje",
    principi: ["O3", "O5"],
  },
  {
    id: "osvojene",
    prioriteta: 2,
    naslov: "Osvojene žoge na nasprotnikovi polovici",
    kako: "Po skupnem sprožilcu pritiska (ne naključno).",
    smer: "vec",
    vrsta: "stetje",
    principi: ["O1", "O2"],
  },
  {
    id: "za-linijo",
    prioriteta: 2,
    naslov: "Prejete podaje za našo obrambno linijo",
    kako: "Nasprotnik prejme žogo za hrbtom naših branilcev.",
    smer: "manj",
    vrsta: "stetje",
    principi: ["O4", "O5"],
  },
  {
    id: "podaje-pritisk",
    prioriteta: 3,
    naslov: "Natančne podaje pod pritiskom",
    kako: "Šteje se uspešne in neuspešne podaje, ko je nasprotnik bližje kot ~2 m (rezultat v %).",
    smer: "vec",
    vrsta: "stetje",
    principi: ["N3"],
  },
];

export const postopek = [
  "Kdo: pomočnik ob igrišču (v živo) ali trener iz posnetka. Isti človek in ista metoda na vsaki tekmi – drugače primerjava ni zanesljiva.",
  "Kdaj: vsaka tekma zimske lige (16./17. 1., 30./31. 1., 13./14. 2., 27./28. 2.) in prvenstvene tekme od 13. 3.",
  "Kako: štej po polčasih; dogodek zapiši takoj (obrazec spodaj ali papir). Ob dvomu ne štej.",
  "Prva tekma (16./17. 1.) je izhodišče. Napredek ocenjuj šele po 2–3 tekmah (trend), ne po eni.",
  "Upoštevaj nasprotnika: močnejši nasprotnik = več pritiska = slabši kazalniki. Zapiši oceno nasprotnika (slabši / enak / močnejši).",
];

/** Pravila prilagoditve (ADAPT): kaj spremenimo v naslednjem mikrociklu. */
export const prilagoditve = [
  {
    ce: "Nepotrebnih duelov ni manj ali jih je več kot na prejšnji tekmi",
    potem: "Naslednji teden: pozicijske igre z omejitvijo preigravanja v srednji coni in pravilom »kdo je bil prost?« (trening 8. 12. kot vzorec).",
  },
  {
    ce: "Malo kombinacij do obrnjenega igralca",
    potem: "Vzorec tretjega igralca (Y) v ogrevanju + sektorska gradnja do 8-ke med linijami (trening 11. 12. kot vzorec).",
  },
  {
    ce: "Zasedenost kanalov ≤ 3",
    potem: "Igra s 5 kanali in dvojna točka za gol po menjavi strani (trening 15. 12. kot vzorec).",
  },
  {
    ce: "Veliko podaj med naše linije ali za našo obrambno linijo",
    potem: "Prioriteta 2: kompaktnost in usklajen premik linij; odločitev o višini pritiska (odprto vprašanje Game Modela).",
  },
  {
    ce: "Natančnost podaj pod pritiskom < 65 %",
    potem: "Več reprezentativnih rondov (2 dotika) in sprejema pod pritiskom 1 + 1 v ogrevanju.",
  },
  {
    ce: "Kazalnik se izboljša 2 tekmi zapored",
    potem: "Ohrani vsebino v manjšem obsegu (vzdrževanje) in poudarek prestavi na naslednjo prioriteto.",
  },
];
