// Povezave do PDF dokumentov v Google Drive (mapa "NK Ljubljana U-15 – trenerski dokumenti").
// PDF-je generirata scripts/gen-odmor-pdf.mjs in scripts/gen-treningi-pdf.mjs.
// Po ponovnem generiranju PDF-ja ga je treba v Drive naložiti znova (connector ne more zamenjati
// vsebine obstoječe datoteke), staro premakniti v koš in posodobiti povezavo.

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const DRIVE_MAPA = "https://drive.google.com/drive/folders/1ghZMsJ5efmM7fDyQLKSW-0j-k-ujRsU3";

export const PDF_ODMOR = drive("1YRC8ZaKf-UgU05lHv2HfYWVrcSk9mc_f");

/** PDF za posamezen trening (ključ = id treninga). */
export const PDF_TRENINGI: Record<string, string> = {
  "2026-12-04": drive("1b_ZhPv36pyiKWWZaD9dio8z3eh4apSzq"),
  "2026-12-08": drive("18YOOcRmNrIoGi_7Rqn6IE1DaF-vXqv6t"),
  "2026-12-10": drive("1XZfftTa-Ei3magl-9-oyml9r7OnNq_HQ"),
  "2026-12-11": drive("1deKXBD6LfKERZhPVPP8k8h0bk5Ub5RPP"),
  "2026-12-15": drive("1HmVjdPN1Euv9vlABAA4DhEM2vB2PoBwL"),
  "2026-12-17": drive("19SjS3jtGpTMIuhGei6AsK1bexuaqRx8l"),
  "2026-12-18": drive("1oV2j2eivDLbQqhWFafgidcoiInnKwEWE"),
  "2027-01-11": drive("1hTBngMJA2ZDPXuQfUoetT0CwnQSl3Ksw"),
  "2027-01-13": drive("1EycVC28bObFYbZ9778qCKeILd0mk-lFv"),
  "2027-01-14": drive("1jZlb278CfUOkRR8Ihb0JrLxbQaI_CLPk"),
  "2027-01-15": drive("1eZOnddHmDj1RM1dV4sqIYC-tQiHrp0mi"),
  "2027-01-18": drive("1FO1TZtaroCHeebaot3eLN3w8irp1Q-PB"),
  "2027-01-20": drive("1DLc44ZlvPPTR7IgybCHEgAU7tuFecHZJ"),
  "2027-01-22": drive("1yxBde0HDVH6By5M9U2hQSfdk7Tl1Sc5V"),
  "2027-01-23": drive("1R6xWhr7qYfeOFQoHTyx9uKCFMGb4TfyV"),
  "2027-02-01": drive("1pOpFyTKs0ZZAjLbgcvpb9hgW5sy1BamK"),
  "2027-02-03": drive("1YVWe0u9kylUGnrwSVSE3-Pe0crjcujwd"),
  "2027-02-05": drive("10wYYPe76IlJpwbqbolkgkmE80teT97VS"),
  "2027-02-06": drive("1y5G65xi1yAPRbMOGm8Amr5B4DFZDNMWs"),
};
