// Povezave do PDF dokumentov v Google Drive (mapa "NK Ljubljana U-15 – trenerski dokumenti").
// PDF-je generirata scripts/gen-odmor-pdf.mjs in scripts/gen-treningi-pdf.mjs.
// Po ponovnem generiranju PDF-ja ga je treba v Drive naložiti znova (connector ne more zamenjati
// vsebine obstoječe datoteke), staro premakniti v koš in posodobiti povezavo.

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const DRIVE_MAPA = "https://drive.google.com/drive/folders/1ghZMsJ5efmM7fDyQLKSW-0j-k-ujRsU3";

export const PDF_ODMOR = drive("1YRC8ZaKf-UgU05lHv2HfYWVrcSk9mc_f");
/** Priročnik programa Tretji igralec in igra v trikotnikih (uvod + 4 treningi), npm run gen:prirocnik-pdf. */
export const PDF_PRIROCNIK_TRIKOTNIKI = drive("1F7cNthSZEHXjrv0u7O2P8w1goItEL0sG");
/** Priročnik Centralna premoč in tretji igralec Development U-15 (npm run gen:prirocnik-co-pdf); povezava po nalaganju na Drive. */
export const PDF_PRIROCNIK_CO = drive("1FzgpU1wfWf23RAPkBdEeBP-YZZMaPfh-");

/** PDF za posamezen trening (ključ = id treninga). */
/** Kartice za igrišče (1 list A4 na trening), po delih zaradi omejitve velikosti. Datumi: prvi in zadnji vključeni trening. */
export const PDF_KARTICE: { oznaka: string; href: string; od: string; do: string }[] = [
  { oznaka: "Kartice 1 – 8. 12.–23. 1.", href: drive("1uM4qxFIPZr-GanQTUPXEWZIvp_psc4Hi"), od: "2026-12-07", do: "2027-01-23" },
  { oznaka: "Kartice 2 – 25. 1.–8. 2.", href: drive("1VBkkHAmu-5k9X0DHslLwlD6HU0gE36N7"), od: "2027-01-24", do: "2027-02-08" },
  { oznaka: "Kartice 3 – 10. 2.–12. 3.", href: drive("1MHXihVVquEZwrsVophaPvxY-wT2l8FTg"), od: "2027-02-09", do: "2027-03-31" },
  { oznaka: "Kartice 4 – predloge", href: drive("1Tnn8RUk69Fk5T_LlJ7t5wED5sgEsXxR9"), od: "9999", do: "9999" },
];

/** Del kartic, ki vsebuje trening (predloge so v zadnjem delu). */
export function karticaZa(id: string) {
  const datum = /^\d{4}-\d{2}-\d{2}$/.test(id) ? id : "predloga";
  return PDF_KARTICE.find((k) => (datum === "predloga" ? k.do === "9999" : datum >= k.od && datum <= k.do));
}

/** PDF treningov so v artifaktu (dokumenti/treningi/<id>.pdf → pdf/treningi/<id>.pdf). */
export const PDF_TRENINGI: Record<string, string> = Object.fromEntries(
  [
    "2026-12-04",
    "2026-12-08",
    "2026-12-09",
    "2026-12-11",
    "2026-12-15",
    "2026-12-18",
    "2027-01-11",
    "2027-01-12",
    "rezerva-2027-01-12-b",
    "rezerva-2027-01-14-b",
    "2027-01-16-b",
    "rezerva-2027-01-13",
    "2027-01-14",
    "rezerva-2027-01-15",
    "2027-01-18",
    "rezerva-2027-01-18-b",
    "rezerva-2027-01-19-b",
    "rezerva-2027-01-21-b",
    "rezerva-2027-01-23-b",
    "2027-01-19",
    "2027-01-21",
    "2027-01-23",
    "2027-01-25",
    "2027-01-26",
    "2027-01-28",
    "rezerva-2027-01-29",
    "2027-02-01",
    "2027-02-02",
    "2027-02-04",
    "2027-02-06",
    "2027-02-08",
    "2027-02-09",
    "2027-02-11",
    "rezerva-2027-02-12",
    "2027-02-15",
    "2027-02-16",
    "2027-02-18",
    "2027-02-22",
    "2027-02-23",
    "2027-02-25",
    "rezerva-2027-02-26",
    "2027-03-01",
    "2027-03-02",
    "2027-03-04",
    "rezerva-2027-03-05",
    "2027-03-08",
    "2027-03-09",
    "2027-03-11",
    "2027-03-12",
    "2027-03-16",
    "2027-03-17",
    "2027-03-19",
    "2027-03-23",
    "2027-03-24",
    "2027-03-26",
    "2027-03-30",
    "2027-03-31",
    "2027-04-02",
    "2027-04-06",
    "2027-04-07",
    "2027-04-09",
    "2027-04-13",
    "2027-04-14",
    "2027-04-16",
    "2027-04-20",
    "2027-04-21",
    "2027-04-23",
    "2027-04-28",
    "2027-04-30",
    "2027-05-04",
    "2027-05-05",
    "2027-05-07",
    "2027-05-11",
    "2027-05-12",
    "2027-05-14",
    "2027-05-18",
    "2027-05-19",
    "2027-05-21",
    "2027-05-25",
    "2027-05-26",
    "2027-05-28",
    "2027-06-01",
    "2027-06-02",
    "2027-06-04",
    "2027-06-08",
    "2027-06-09",
    "2027-06-11",
  ].map((id) => [id, `/pdf/treningi/${id}.pdf`]),
);

/** PDF razvojnih modulov (npm run gen:moduli-pdf) – datoteke so v artifaktu (pdf/moduli/), ne na Drivu, ker ne vsebujejo osebnih podatkov. */
export const PDF_MODULI: Record<string, string> = Object.fromEntries(
  ["med-linijami", "pozicijska-igra-vertikalno", "Protipritisk-obramba", "smerni-rondo", "lazna-9", "zadnja-linija", "vezna-trojka", "zakljucek", "visok-pritisk", "gradnja-napada", "ucni-cikel-6", "proti-golu", "obramba-1v1", "standardne", "vratarji", "krogi", "rondi", "skeniranje", "blok"].map((id) => [id, `/pdf/moduli/${id}.pdf`]),
);
