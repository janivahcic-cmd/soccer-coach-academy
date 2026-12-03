// Povezave do PDF dokumentov v Google Drive (mapa "NK Ljubljana U-15 – trenerski dokumenti").
// PDF-je generirata scripts/gen-odmor-pdf.mjs in scripts/gen-treningi-pdf.mjs.
// Po ponovnem generiranju PDF-ja ga je treba v Drive naložiti znova in posodobiti povezavo.

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const DRIVE_MAPA = "https://drive.google.com/drive/folders/1ghZMsJ5efmM7fDyQLKSW-0j-k-ujRsU3";

export const PDF_ODMOR = drive("1L7yP1GFIk7PdTsCccz06hk5I63vpLWNf");

/** PDF za posamezen trening (ključ = id treninga). */
export const PDF_TRENINGI: Record<string, string> = {
  "2026-12-04": drive("1Nmf4UjCLlUuW2UrKF2xWyjxKQHzt8ZOD"),
  "2027-01-11": drive("1Rz5apw2PXc5ooDn7xdmqohH9_4BIWQCO"),
  "2027-01-13": drive("1aobVChvpJPfFQcYqemKB-cCP9XMuYtzB"),
  "2027-01-14": drive("1jofWQ8EEUYWwE6FXcfVBv8aCJ9zNhR7j"),
  "2027-01-15": drive("1gprDUH7jHT0rGoCHRJuM4ocMbnQrSpJv"),
  "2027-01-18": drive("1CQO8nAovDpmWB2L14JtLalv26Go8zcSX"),
  "2027-01-20": drive("13ZpuTcOrnDowVF_tEPUEQhp-I_Zpo9O5"),
  "2027-01-22": drive("1SKV-Vu_RUQ-tBdK-dvk-yCi2leaw-sJv"),
  "2027-01-23": drive("1YflaFWpyXZ3_xZuSYklOxWQV2ac9KURd"),
};
