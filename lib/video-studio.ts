// Video Review Studio 1.0 – vrste dogodkov, orodja za risanje in principi za povezavo z modelom igre.
// Posnetek ostane v napravi (brskalnik ga predvaja lokalno); shranijo se le zapisi in risbe.
import { fazeIgre } from "./game-model.ts";

export const VS_VERZIJA = "1.0";

export const VS_VRSTE: { id: string; naslov: string; dober?: boolean }[] = [
  { id: "orientacija", naslov: "Napačna orientacija telesa" },
  { id: "pogled", naslov: "Brez pogleda pred sprejemom" },
  { id: "izbira", naslov: "Napačna izbira podaje" },
  { id: "tempo", naslov: "Prepozna / prepočasna podaja" },
  { id: "ponudba", naslov: "Ni ponudbe (kot, razdalja)" },
  { id: "kritje", naslov: "Prepozen premik v kritje" },
  { id: "pritisk", naslov: "Pritisk brez sprožilca / sam" },
  { id: "protipritisk", naslov: "Ni protipritiska po izgubi" },
  { id: "linija", naslov: "Neusklajena linija (globina, razdalja)" },
  { id: "tek", naslov: "Tek v prostor prezgodaj / ga ni" },
  { id: "zakljucek", naslov: "Slab zaključek / izbira zaključka" },
  { id: "nejasno", naslov: "? Nejasno – potrebna ponovna ocena" },
  { id: "dober", naslov: "★ Dober primer (pravilna izvedba)", dober: true },
];

export const VS_ORODJA: { id: string; naslov: string; barva: string; vlecenje: boolean }[] = [
  { id: "igralec", naslov: "Označi igralca", barva: "#3b82f6", vlecenje: false },
  { id: "nasprotnik", naslov: "Označi nasprotnika", barva: "#ef4444", vlecenje: false },
  { id: "prostor", naslov: "Označi prostor", barva: "#facc15", vlecenje: true },
  { id: "gibanje", naslov: "Puščica gibanja", barva: "#e2e8f0", vlecenje: true },
  { id: "podaja", naslov: "Puščica podaje", barva: "#fbbf24", vlecenje: true },
  { id: "napaka", naslov: "Krog okoli napake", barva: "#f43f5e", vlecenje: false },
  { id: "pravilno", naslov: "Pravilna smer", barva: "#22c55e", vlecenje: true },
  { id: "kljucni", naslov: "Ključni trenutek", barva: "#f97316", vlecenje: false },
  { id: "prosto", naslov: "Prosto risanje", barva: "#c084fc", vlecenje: true },
  { id: "besedilo", naslov: "Besedilo", barva: "#ffffff", vlecenje: false },
];

/** Vseh 21 principov modela igre s fazo – za povezavo in pravilno rešitev. */
export const VS_PRINCIPI = fazeIgre.flatMap((f) =>
  f.podfaze.flatMap((p) =>
    p.principi.map((x) => ({ koda: x.koda, naslov: x.naslov, faza: f.naslov, opis: x.opis, vedenja: x.vedenja, kazalnik: x.kazalnik })),
  ),
);

/** Ločeno vrednotenje: odločitev ≠ izvedba ≠ izid (dober izid lahko skrije slabo odločitev in obratno). */
export const VS_OCENE = ["ustrezna", "delno ustrezna", "neustrezna", "ni mogoče oceniti"];
export const VS_POTRDITEV = ["čaka na potrditev", "potrjeno", "popravljeno", "zavrnjeno"];
export const VS_IZIDI = ["uspešna", "neuspešna", "nevtralna"];

/** Kolektivna kontrola: pred oceno posameznika preveri ekipo. Vprašanja po fazi igre (predpona kode principa). */
export const VS_KOLEKTIV: Record<string, string[]> = {
  N: [
    "Ponudba: je imel nosilec žoge vsaj dve možnosti podaje (naprej in ob strani)?",
    "Širina in globina: sta krilo in napadalec raztegnila obrambo?",
    "Zavarovanje: je za žogo ostalo 3 + 1 za primer izgube?",
    "Gibanje brez žoge: je kdo pravočasno stekel v prostor za hrbet?",
    "Komunikacija: je soigralec pomagal z informacijo (»čas«, »obrni«, »za tabo«)?",
  ],
  O: [
    "Pritisk na žogo: je kdo napadel nosilca in ga usmeril?",
    "Kompaktnost: je bila razdalja med linijami kratka (okoli 10–15 m)?",
    "Kritje: je bil najbližji soigralec v kritju za igralcem v pritisku?",
    "Oddaljena stran: so se igralci na nasprotni strani zožili proti žogi?",
    "Komunikacija: je bilo slišati, kdo pritiska in kdo pokriva?",
  ],
  PN: [
    "Prva podaja: je bila možna podaja naprej in je bila izbrana?",
    "Teki v globino: je ob osvojitvi takoj stekel vsaj en igralec?",
    "Podpora: je bil igralec ob/za žogo za varno podajo?",
    "Zavarovanje: je ob protinapadu nekdo ostal za žogo?",
    "Skupno branje: je ekipa skupaj presodila »hitro naprej« ali »zadrži«?",
  ],
  PO: [
    "Prvi pritisk: je kdo v 5 sekundah napadel nosilca žoge?",
    "Zaščita sredine: sta št. 6 in najbližji vezist zaprla osrednji koridor?",
    "Zadnja linija: je bila razdalja do vezne linije primerna?",
    "Oddaljena stran: sta krilna igralca zožila prostor in pokrila notranje podaje?",
    "Skupna reakcija: je ekipa reagirala usklajeno ali vsak zase?",
  ],
};
export const VS_KOLEKTIV_OCENE = ["da", "delno", "ne", "ni vidno"];
export const VS_ODGOVORNOST = ["še ni določeno", "posameznik", "skupina (več igralcev)", "organizacija ekipe"];
