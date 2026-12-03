// Ekipe A, B, C – orodje za organizacijo treningov in analizo tekem.
// Imena igralcev se NE shranjujejo v repozitorij ali na stran: trener jih vpiše v
// orodje, ki jih hrani samo v njegovi napravi (localStorage).

export const EKIPE = ["A", "B", "C"] as const;

/** Položaji v 1-4-3-3 (vrstni red = razvrščanje in delitev v skupine). */
export const POLOZAJI = [
  { koda: "GK", naziv: "Vratar" },
  { koda: "CB", naziv: "Centralni branilec" },
  { koda: "FB", naziv: "Bočni branilec" },
  { koda: "6", naziv: "Zadnji vezni (6)" },
  { koda: "8", naziv: "Vezni (8)" },
  { koda: "10", naziv: "Ofenzivni vezni (10)" },
  { koda: "W", naziv: "Krilo (7/11)" },
  { koda: "9", naziv: "Napadalec (9)" },
] as const;

export const BARVE_SKUPIN = [
  { ime: "Modri", razred: "border-blue-500 bg-blue-950/40" },
  { ime: "Rdeči", razred: "border-red-500 bg-red-950/40" },
  { ime: "Rumeni", razred: "border-yellow-400 bg-yellow-950/30" },
  { ime: "Zeleni", razred: "border-green-500 bg-green-950/40" },
];

export const navodilaEkipe = [
  "Začetek: na seznamu so prazna mesta (3 vratarji + 28 igralcev). Prepiši imena, izberi položaj in ekipo A, B ali C.",
  "Igralca lahko dodaš tudi posamezno ali prilepiš seznam (ena vrstica na igralca: Ime Priimek; položaj; ekipa A/B/C).",
  "Pred treningom označi odsotne in poškodovane – delitev v skupine upošteva samo prisotne.",
  "Delitev »mešano« sestavi uravnotežene skupine po položajih (vratarji najprej, nato branilci, vezni, napadalci) in meša ekipe A, B, C.",
  "Delitev »po ekipah« ohrani ekipe A, B, C – za tekmovalne igre med ekipami.",
  "Podatki ostanejo samo v tej napravi in brskalniku. Z »Varnostna kopija« jih preneseš na drug telefon ali računalnik.",
];
