// Povezave do PDF dokumentov v Google Drive (mapa "NK Ljubljana U-15 – trenerski dokumenti").
// PDF-je generirata scripts/gen-odmor-pdf.mjs in scripts/gen-treningi-pdf.mjs.
// Po ponovnem generiranju PDF-ja ga je treba v Drive naložiti znova (connector ne more zamenjati
// vsebine obstoječe datoteke), staro premakniti v koš in posodobiti povezavo.

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const DRIVE_MAPA = "https://drive.google.com/drive/folders/1ghZMsJ5efmM7fDyQLKSW-0j-k-ujRsU3";

export const PDF_ODMOR = drive("1YRC8ZaKf-UgU05lHv2HfYWVrcSk9mc_f");

/** PDF za posamezen trening (ključ = id treninga). */
export const PDF_TRENINGI: Record<string, string> = {
  "2026-12-04": drive("1I-jco8Zzdgsr7Y_FEZjlbslZeWplglNt"),
  "2026-12-08": drive("1o5HFSqdlxicwOAvMkAWDrzvuYaD2aUev"),
  "2026-12-09": drive("1Mlu8f-p5zlUlDkz5bB2dTBaKr_NxS6Gu"),
  "2026-12-11": drive("1STvSAmF5NXDenFA-zM7ITcEPtDD8P9cE"),
  "2026-12-15": drive("1BbBytbWtHaCa4de-qHCe1tszm5f8RviC"),
  "2026-12-17": drive("1tNE_p-KUJkDQubynX0CZFI-fSwsxv0YB"),
  "2026-12-18": drive("1g35NRZpAGMzd9TxpeTdQZxWmSr0muBYY"),
  "2027-01-11": drive("1ouNVynbFJSnLf-pqGQbvI_I-JZJBOWg8"),
  "2027-01-13": drive("1vjSxZTaCnNhPisqf4iBp7Fu5z-s8g6hJ"),
  "2027-01-14": drive("1dzJzOiUKKfVXipuevDq2yL4jz0QDdkha"),
  "2027-01-15": drive("1aPokLycIyWTvo_R0afgAKXxVeBGJTtr5"),
  "2027-01-18": drive("1PtbiDdYjvvz7rGy53oxlcUl2NHmVMMpF"),
  "2027-01-20": drive("1JBa9A14cuR3eu3TYl7dK62RFqqUNGCDn"),
  "2027-01-22": drive("1ycPepEkvgxpS9sgpmL-u3-JLyuGdtsw3"),
  "2027-01-23": drive("1mKQhRsiJaptYaya_WIf9gxNDI0nkFN8v"),
  "2027-01-25": drive("1i8NK_va1wG4HThPPmSFhyJeNtjz9T3la"),
  "2027-01-27": drive("1NxIM0AAzBalYjzCZJwsEQpPrDsMX3avA"),
  "2027-01-28": drive("16-s4n8wFciqpLOaeZ-UXPf9OjLgBwI_c"),
  "2027-01-29": drive("1wSDfYaelopgZYJ5mgn8ZACfmheGap9PK"),
  "2027-02-01": drive("1ME19eaNtiQ4ykFZMYOef_RVaggHaoZLo"),
  "2027-02-03": drive("1VXJd6Mxpy2Ua7_vt-zHQ-yEAgxxhIiVW"),
  "2027-02-05": drive("1IXk3ldHyhJW2rU89qNYGl7NhBsB0Qmyz"),
  "2027-02-06": drive("1OqSYLRXErv_SGGfIXO4q2TwjYeAvBfOt"),
  "2027-02-08": drive("1LKstPTWi1NL82g8Zc91aBCgADIhgqe6b"),
  "2027-02-10": drive("1_NjFUel0XfHgVwEu4TlqhwHQWN1VZA7m"),
  "2027-02-11": drive("1-jh0RfpVSNgMnJoPXP6rwjfyhLmLzpWE"),
  "2027-02-12": drive("1IXduTLTNuB5ehLjEzDeNID7Y90uS3VYp"),
  "2027-02-22": drive("1Oi1HltEecjojnueQ7TG1BJY5Fyy4xhRX"),
  "2027-02-24": drive("1r6KjLHIjFqdM1mdFsEsFdpN8M4epJZSi"),
  "2027-02-25": drive("1SVb19uVVgXhFgUdAHhisDTbMP5Z1S-SA"),
  "2027-02-26": drive("1Y0Yjab72L6HQccdAPM4mBn8gFnwLb8zc"),
  "2027-03-01": drive("1LN3rO4hU_xmui_G78Rb8Bah4bHVoAZK3"),
  "2027-03-03": drive("1OJn9sE7ATyg-PMaVdxfudjjeDHY6e6N_"),
  "2027-03-04": drive("160w8y8RJ4HUFh2cL5cyIvevznMd44JPu"),
  "2027-03-05": drive("10E4OmvsNeEr7L_AlTyectjwfWIu94K_n"),
};
