// Trenutne razvojne prioritete NK Ljubljana U-15 (hierarhija, ki jo določi trener).
// Faza PRIORITIZE v razvojnem ciklu. Vsaka prioriteta je vezana na principe
// Game Modela (lib/game-model.ts) in ima merljive kazalnike.

export const PRIORITETE_SISTEM = "1-4-3-3";
export const PRIORITETE_VIR = "Določil trener (hierarhija). Glavni razvojni poudarek od 7. 12. 2026: zadnja linija in vezna trojka. Kazalniki so predlog – izhodišče izmerimo na kontrolni igri 16. 12.";

export type Prioriteta = {
  rang: number;
  naslov: string;
  vsebine: string[];
  cilj: string;
  /** Kode principov modela igre. */
  principi: string[];
  kazalniki: string[];
  opomba?: string;
  /** Glavni razvojni poudarek (prikazan prvi, z oznako namesto ranga). */
  oznaka?: string;
  /** Razvojni modul s celotnim treningom za to prioriteto. */
  modul?: string;
};

export const prioritete: Prioriteta[] = [
  {
    rang: 4,
    oznaka: "Poudarek 1",
    modul: "zadnja-linija",
    naslov: "Zadnja linija – individualna in linijska obramba",
    vsebine: [
      "Pokrivanje",
      "Odvzemanje žoge",
      "Izbijanje pred napadalcem (noga, glava)",
      "Drsni start",
      "Postavitev v fazi branjenja",
      "Postavitev obrambne linije v fazi napadanja",
    ],
    cilj: "Branilci zanesljivo zmagujejo 1v1 in so na žogi pred napadalcem; linija se premika skupaj v obrambi in ščiti ekipo med napadom (3 + 1).",
    principi: ["O4", "O5", "O6", "PO1", "O3"],
    kazalniki: [
      "Uspešni odvzemi zadnje linije v 1v1 na polčas (% uspeha).",
      "Prejete podaje za našo obrambno linijo, ki pripeljejo do strela.",
      "Žoge v kazenskem prostoru, kjer je branilec na žogi pred napadalcem.",
      "Prejeti protinapadi po izgubi v napadu (ali je bila postavitev 3 + 1).",
    ],
    opomba:
      "Določil trener 7. 12. 2026. Igra z glavo: največ ~16 udarcev na igralca na trening (smernice za mlade). Drsni start le od strani in v žogo, kot zadnja rešitev.",
  },
  {
    rang: 5,
    oznaka: "Poudarek 2",
    modul: "vezna-trojka",
    naslov: "Vezna trojka 6-8-8",
    vsebine: ["Pozicioniranje", "Faza branjenja", "Faza napadanja", "Trikotniki", "Širina", "Globina"],
    cilj: "Trojka je v napadu vedno trikotnik na treh višinah z ekipno širino in globino; v obrambi skupaj zapira sredino s pritiskom, kritjem in ravnotežjem.",
    principi: ["N4", "N5", "N6", "O3", "O4", "PO2"],
    kazalniki: [
      "Prejemi 8 med linijami ali v polprostoru na polčas.",
      "Podaje nasprotnika med našo vezno in zadnjo linijo na polčas.",
      "Akcije, v katerih sodelujejo vsi trije vezisti.",
      "Situacije, ko sta dva vezista v isti liniji (posnetek).",
    ],
    opomba: "Določil trener 7. 12. 2026. Vsak vezist vadi vlogo 6 in 8 (rotacija).",
  },
  {
    rang: 1,
    naslov: "Racionalnost igre v posesti",
    vsebine: ["Povratna podaja", "Dvojna podaja", "Tretji igralec", "Širina in globina"],
    cilj: "Manj nepotrebnih duelov in več kakovostnih kombinacij.",
    principi: ["N2", "N5", "N6", "N3"],
    kazalniki: [
      "Število nepotrebnih duelov na polčas: izguba žoge v preigravanju, ko je bila na voljo prosta podajna opcija (posnetek).",
      "Število kombinacij s tretjim igralcem ali dvojno podajo, ki pripeljejo do obrnjenega igralca.",
      "Zasedenost 5 kanalov ob vstopu v srednjo tretjino (lestvica 1–5).",
    ],
    opomba:
      "Povratna in dvojna podaja ter tretji igralec so sredstva, ne cilj. Merimo, ali vodijo do napredovanja (obrnjen igralec, preigrana linija), ne števila podaj.",
  },
  {
    rang: 2,
    naslov: "Obrambna organizacija",
    vsebine: ["Agresivnost pri pokrivanju", "Pozicioniranje", "Kompaktnost", "Usklajen presing"],
    cilj: "Stabilnejša obrambna organizacija.",
    principi: ["O1", "O2", "O3", "O4", "O5"],
    kazalniki: [
      "Število podaj, ki jih nasprotnik prejme med našimi linijami.",
      "Število osvojenih žog na nasprotnikovi polovici po skupnem sprožilcu.",
      "Število prejetih podaj za našo obrambno linijo.",
    ],
    opomba:
      "Odločeno: visok presing v 1-4-3-3 – napadalci na zadnjo linijo, vezni pritisk v sredini, obrambna linija visoko pokriva proste igralce in zgosti sredino (O1, O2). Agresivnost pri pokrivanju brez kritja (O4) poveča tveganje – učimo ju skupaj; za visoko linijo vratar pokriva prostor.",
  },
  {
    rang: 3,
    naslov: "Tehnična kakovost",
    vsebine: ["Natančnost podaj", "Sprejem", "Igra z glavo", "Izvedba pod pritiskom"],
    cilj: "Večja zanesljivost tehnične izvedbe.",
    principi: ["N3"],
    kazalniki: [
      "% natančnih podaj pod pritiskom (nasprotnik bližje kot ~2 m).",
      "% sprejemov, po katerih igralec obdrži žogo in nadaljuje igro.",
    ],
    opomba:
      "Tehniko razvijamo predvsem znotraj vsebin prioritete 1 (reprezentativne vaje), izolirano le v ogrevanju/tehničnem bloku. Pri igri z glavo upoštevaj veljavne smernice NZS/UEFA za omejevanje števila udarcev z glavo na treningu pri mladih.",
  },
];

export const usmeritveZaMikrocikel = [
  "Glavni poudarek (zadnja linija, vezna trojka) je v vsakem tednu: torek – zadnja linija (MD-4, intenzivni dueli in izbijanje), sreda – vezna trojka (MD-3); prioritete 1–3 se vgrajujejo vanju.",
  "Hierarhija velja za mezocikel (4–6 tednov), ne za en trening: vsak teden ima en glavni poudarek.",
  "Predlog: 2 tedna poudarek na prioriteti 1, 1 teden na prioriteti 2, prioriteta 3 je vgrajena v vsak trening.",
  "Pred začetkom izmeri izhodiščne vrednosti kazalnikov na naslednji tekmi – brez njih napredka ni mogoče oceniti.",
];

/** Enotna oznaka prioritete povsod (»Poudarek 1/2« za glavna poudarka, sicer »Prioriteta N«). */
export function oznakaPrioritete(rang: number): string {
  const p = prioritete.find((x) => x.rang === rang);
  return p?.oznaka ?? `Prioriteta ${rang}`;
}
