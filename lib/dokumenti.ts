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

export const PDF_TRENINGI: Record<string, string> = {
  "2026-12-04": drive("1kArwKS9czJw9m_PqRiS2v-_K163FXJvD"),
  "2026-12-08": drive("1fnmfItd0o06KQPww_Sq32keT-JTOqiz4"),
  "2026-12-09": drive("1CVH0PBVOxuebvqQkijW7-dYzin06YYhw"),
  "2026-12-11": drive("1m_qiw7ZR9qKuhc8v0lbQ5tY-ngME0tcA"),
  "2026-12-15": drive("13ovHvvfG6ZFWGSzzele9P_htOj6GO8Me"),
  "2026-12-18": drive("12DwKGHP6S4DMf-AB_tirHQeRUpTw-4cb"),
  "2027-01-11": drive("1Lk0x24tKuc8JVniPUJGZazqVLBzwcmdw"),
  "2027-01-13": drive("1tb47iCZbhiygd75T442h2nry5hlul_-8"),
  "2027-01-14": drive("1Jx1Ay_Z-Jzt3bON3IN4MKqiTf8Koqij8"),
  "2027-01-15": drive("1Ro8h_ORUn8YYd0WORh3emhMrB6s8f-x6"),
  "2027-01-18": drive("1YrPPl5bGdR4GOmgf4luYiKj502CluyMy"),
  "2027-01-20": drive("1gnrPQH8pk-oZlzO91LNij-tNGv5GsLeU"),
  "2027-01-22": drive("1ITrqyhZZpoE_kh9T5kfSHElfzliAWqE9"),
  "2027-01-23": drive("138TwaSFuFsWN-YVg_gYJtdF5Bl1n1hnj"),
  "2027-01-25": drive("1awFSKRCTCOZZTYlV-_jxfzAd8-cQEDR7"),
  "2027-01-27": drive("1J-Un0xy-hdDDfv2BC0PcajCPXr5rWy9d"),
  "2027-01-28": drive("1Dmf5fU9l-LjdwAdDTK4FNAISgxShY-YL"),
  "2027-01-29": drive("1QSrAk1Hiqv8_tq86DVqrt1AXdyJfho0o"),
  "2027-02-01": drive("17feqe8kVNzgOtL1E6yuFY1D1RobjLJat"),
  "2027-02-03": drive("10Ti5kVc58ylEx-ba0Hfat1GoPWgDJxIx"),
  "2027-02-05": drive("1vMk-BM-Cpyfdsy55hEfQJHE06crxt-wy"),
  "2027-02-06": drive("1otfTVAUJNys_fwDycTfPmun0Jko6T9oa"),
  "2027-02-08": drive("1IH106lRvIY0ctmE_ZB99OBkjMmOjHlqf"),
  "2027-02-10": drive("1BxWcEijNV8b22mrNiRPGSw2Jz3N-Ytcm"),
  "2027-02-11": drive("1ZmF4ADRl-kMRkRfkz5_t5YpEYlCa5b_2"),
  "2027-02-12": drive("13TEjhfrcuK0Ih59czGO00xQNqk2aBauq"),
  "2027-02-15": drive("1-E23NuLKXa-hknF_tUJtVT5t34hXn5fF"),
  "2027-02-17": drive("1z_JRGQubfjIxO2nFjCRbZgW2uCfqFxg3"),
  "2027-02-19": drive("1LGIoH-hDnF9-2gDR1SWk0dVArcNpGPEy"),
  "2027-02-22": drive("1dTauTbGFUMFiEQqs3Dsp6PO3GrjoB-2_"),
  "2027-02-24": drive("1ZmgCya3Qd7Wy0d4YpST5Jsm2N8jihAMY"),
  "2027-02-25": drive("1Gvih3GO2LCRSk1vK4qrF_r4atpyrTvMV"),
  "2027-02-26": drive("15yX_LmJXR0vyt1OmzwokF2r5R9LlDcmJ"),
  "2027-03-01": drive("1uoqpBU9wl0TacW4a15pTA8K4nor27u7I"),
  "2027-03-03": drive("1Ks0m1z6PPkEHBUesKKht-F-2NuAu2Jc8"),
  "2027-03-04": drive("1iDehFqRIeAT-TX3fWNLssemX1PbVTHtF"),
  "2027-03-05": drive("1Mqd-twWhLsHfoZhDjtKsUw9EI3iZqv3W"),
  "2027-03-08": drive("1fsYjT1mtPQq2sith-c-SFW9lNamVGz33"),
  "2027-03-10": drive("1VifPmcibOFj0rHBvBQW6xlWexRt98D5A"),
  "2027-03-11": drive("1wv-9M730pdH1XlgKtW_yy8MtvGWA9iwy"),
  "2027-03-12": drive("1rThDaww1XW_NaDr8bNgWvCBW8Y-WUgp5"),
  "predloga-tretji-igralec": drive("1f4CF2onJdApnjkywSFU3fEQwm45aTjrC"),
  "predloga-pozicijska-igra": drive("15t3Yyzqyg8zwECmiR_Ljq4z7eSyv8fFR"),
  "predloga-visok-pritisk": drive("1fM9yNdqEOfv8hAEU9S1uS_r5DS9VzjMB"),
  "predloga-hitrost": drive("1b7XOI0GbuyQ8mRuxEmI7xPKPQqzzWnNq"),
  "program-trikotniki-1": drive("1bcnCDVgBUVLDlhyZP3dmiq2EPQ6Lnwss"),
  "program-trikotniki-2": drive("1dFBE7cPBQsjTClWQHtuf1UyVg4LVP-rJ"),
  "program-trikotniki-3": drive("1pJVB-Am4MxdEXd12sfm4ws-Ku3rPxIr1"),
  "program-trikotniki-4": drive("1-q8Uq5D7DQhREKnjzzw9HkZ6wu9jhyEJ"),
  "predloga-central-overload": drive("14k8sS6pGkZqhUtc1cWgIPjYuULSrS4gK"),
  "program-co-4": drive("1Y4U9xau1-pcHEQeGNBYJfLvYoBc6VYAB"),
  "program-co-6": drive("1x64LQO78QGw3MVs73hBcn-FNBrSaHOuX"),
  "program-co-7": drive("1XbkR-B1WjnyUEn40k6kDPP9-g_f67dod"),
};

/** PDF razvojnih modulov (npm run gen:moduli-pdf) – datoteke so v artifaktu (pdf/moduli/), ne na Drivu, ker ne vsebujejo osebnih podatkov. */
export const PDF_MODULI: Record<string, string> = Object.fromEntries(
  ["med-linijami", "pozicijska-igra-vertikalno", "Protipritisk-obramba", "smerni-rondo", "lazna-9", "zadnja-linija", "vezna-trojka", "zakljucek", "visok-pritisk", "gradnja-napada"].map((id) => [id, `/pdf/moduli/${id}.pdf`]),
);
