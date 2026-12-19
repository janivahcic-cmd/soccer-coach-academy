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
