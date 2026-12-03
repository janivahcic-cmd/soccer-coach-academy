// Trenutne razvojne prioritete NK Ljubljana U-15 (hierarhija, ki jo določi trener).
// Faza PRIORITIZE v razvojnem ciklu. Vsaka prioriteta je vezana na principe
// Game Modela (lib/game-model.ts) in ima merljive kazalnike.

export const PRIORITETE_SISTEM = "1-4-3-3";
export const PRIORITETE_VIR = "Določil trener (hierarhija). Kazalniki so predlog – še brez izhodiščnih meritev.";

export type Prioriteta = {
  rang: number;
  naslov: string;
  vsebine: string[];
  cilj: string;
  /** Kode principov Game Modela. */
  principi: string[];
  kazalniki: string[];
  opomba?: string;
};

export const prioritete: Prioriteta[] = [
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
  "Hierarhija velja za mezocikel (4–6 tednov), ne za en trening: vsak teden ima en glavni poudarek.",
  "Predlog: 2 tedna poudarek na prioriteti 1, 1 teden na prioriteti 2, prioriteta 3 je vgrajena v vsak trening.",
  "Pred začetkom izmeri izhodiščne vrednosti kazalnikov na naslednji tekmi – brez njih napredka ni mogoče oceniti.",
];
