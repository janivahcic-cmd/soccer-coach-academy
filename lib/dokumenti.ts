// Povezave do PDF dokumentov v Google Drive (mapa "NK Ljubljana U-15 – trenerski dokumenti").
// PDF-je generirata scripts/gen-odmor-pdf.mjs in scripts/gen-treningi-pdf.mjs.
// Po ponovnem generiranju PDF-ja ga je treba v Drive naložiti znova (connector ne more zamenjati
// vsebine obstoječe datoteke), staro premakniti v koš in posodobiti povezavo.

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const DRIVE_MAPA = "https://drive.google.com/drive/folders/1ghZMsJ5efmM7fDyQLKSW-0j-k-ujRsU3";

export const PDF_ODMOR = drive("1YRC8ZaKf-UgU05lHv2HfYWVrcSk9mc_f");

/** PDF za posamezen trening (ključ = id treninga). */
export const PDF_TRENINGI: Record<string, string> = {
  "2026-12-04": drive("1sW6IGNhtxNWuFoH6SymIjGBgML9ZZjI9"),
  "2026-12-08": drive("1yLJXiFAjhsrX8VdEXqMRSR3_IG0Yu7iF"),
  "2026-12-10": drive("183s5Xm7vT6FKPGg4Uyvp5518AH3RZz1-"),
  "2026-12-11": drive("1FK2Lf1v-ezIHG91uFPjrKWW5t-hWH5oX"),
  "2026-12-15": drive("15rRjTuBlvunckcJqteFu1bwZVZleeS1M"),
  "2026-12-17": drive("1WdiXUt9cWgzYp19AogpXigmyKsmB9fa4"),
  "2026-12-18": drive("1Tk7wW_6otoNNZvMgd3RyB_67WE7X-qju"),
  "2027-01-11": drive("1rilJSxSGDAw_fZ8KSsgOF3h0AjLo3KQN"),
  "2027-01-13": drive("154dMtlKj7sfYANvU0h8Nut07E9oEpB8_"),
  "2027-01-14": drive("1ckOd5kQEgs5gaf6FnNCCoSYiDvYH3315"),
  "2027-01-15": drive("1bABKHxZ7vwU6R_Fa3_aE1KrDC_Dlpj_8"),
  "2027-01-18": drive("1GZjDkb6me1koHzNsPiYhKVIYnUwSyQfL"),
  "2027-01-20": drive("1jGCpkERKhqqOmY19G_Duu-NI8mEFmUch"),
  "2027-01-22": drive("1vBBf4RJcSQq-OBIQgU0n2yuQgwum_mRC"),
  "2027-01-23": drive("16oqtiZhUIWoR70aB2yZADFLZJoANBk8M"),
};
