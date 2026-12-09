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
    prioriteta: 5,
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
    prioriteta: 4,
    naslov: "Prejete podaje za našo obrambno linijo",
    kako: "Nasprotnik prejme žogo za hrbtom naših branilcev.",
    smer: "manj",
    vrsta: "stetje",
    principi: ["O4", "O5"],
  },
  {
    id: "protipritisk",
    prioriteta: 2,
    naslov: "Osvojitve v 5 s po izgubi",
    kako: "Žogo osvojimo nazaj v 5 s po izgubi, blizu mesta izgube (protipritisk, PO2).",
    smer: "vec",
    vrsta: "stetje",
    principi: ["PO2"],
  },
  {
    id: "protinapadi",
    prioriteta: 4,
    naslov: "Nasprotnikovi protinapadi do naše tretjine",
    kako: "Po naši izgubi žoge nasprotnik v hitrem napadu pride do naše zadnje tretjine (zavarovanje 3 + 1 in umik, PO1/PO3).",
    smer: "manj",
    vrsta: "stetje",
    principi: ["PO1", "PO3"],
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
  {
    id: "odvzemi-1v1",
    prioriteta: 4,
    naslov: "Uspešni odvzemi zadnje linije v 1v1",
    kako: "Branilec (2, 3, 4, 5) v 1v1 odvzame žogo ali jo izbije brez prekrška; poleg zapiši tudi neuspešne (rezultat v %).",
    smer: "vec",
    vrsta: "stetje",
    principi: ["O4"],
  },
  {
    id: "pred-napadalcem",
    prioriteta: 4,
    naslov: "Branilec na žogi pred napadalcem",
    kako: "Predložek ali prodorna podaja v naš kazenski prostor: branilec prvi na žogi (noga ali glava).",
    smer: "vec",
    vrsta: "stetje",
    principi: ["O6"],
  },
  {
    id: "trojka-akcije",
    prioriteta: 5,
    naslov: "Akcije z vsemi tremi vezisti",
    kako: "Napad, v katerem so žogo igrali 6 in oba 8 in je pripeljal do vstopa v zadnjo tretjino.",
    smer: "vec",
    vrsta: "stetje",
    principi: ["N4", "N6"],
  },
  {
    id: "dva-v-liniji",
    prioriteta: 5,
    naslov: "Dva vezista v isti liniji",
    kako: "Ob gradnji ali progresiji sta dva vezista v isti vodoravni liniji (ni trikotnika) – z videoposnetka.",
    smer: "manj",
    vrsta: "stetje",
    principi: ["N5"],
  },
];

export const postopek = [
  "Kdo: pomočnik ob igrišču (v živo) ali trener iz posnetka. Isti človek in ista metoda na vsaki tekmi – drugače primerjava ni zanesljiva.",
  "Kdaj: vsaka tekma zimske lige (16./17. 1., 30./31. 1., 13./14. 2., 27./28. 2.) in prvenstvene tekme od 13. 3.",
  "Kako: štej po polčasih; dogodek zapiši takoj (obrazec spodaj ali papir). Ob dvomu ne štej.",
  "Prva tekma (16./17. 1.) je izhodišče. Napredek ocenjuj šele po 2–3 tekmah (trend), ne po eni.",
  "Cilj določimo šele po izhodišču (2 tekmi) – brez številk brez definicije in meritve (8.3, pogl. 10 in 18).",
  "Ponovna ocena: po T5 (13./14. 2.), na generalki (6./7. 3.) in nato vsake 4 prvenstvene tekme.",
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
    potem: "Igra s 5 kanali in dvojna točka za gol po menjavi strani (predloga Pozicijska igra kot vzorec).",
  },
  {
    ce: "Veliko podaj med naše linije ali za našo obrambno linijo",
    potem: "Prioriteta 2: kompaktnost in usklajen premik linij; odločitev o višini pritiska (odprto vprašanje modela igre).",
  },
  {
    ce: "Malo osvojitev v 5 s ali več nasprotnikovih protinapadov",
    potem: "Prehod v obrambo: 4v4 + 4 s protipritiskom 5 s (trening 25. 1. kot vzorec), v igri pravilo »3 + 1 za žogo«; po seriji vprašanje »kdaj smo morali preklopiti na umik?«.",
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
