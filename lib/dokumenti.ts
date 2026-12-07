// Povezave do PDF dokumentov v Google Drive (mapa "NK Ljubljana U-15 – trenerski dokumenti").
// PDF-je generirata scripts/gen-odmor-pdf.mjs in scripts/gen-treningi-pdf.mjs.
// Po ponovnem generiranju PDF-ja ga je treba v Drive naložiti znova (connector ne more zamenjati
// vsebine obstoječe datoteke), staro premakniti v koš in posodobiti povezavo.

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const DRIVE_MAPA = "https://drive.google.com/drive/folders/1ghZMsJ5efmM7fDyQLKSW-0j-k-ujRsU3";

export const PDF_ODMOR = drive("1YRC8ZaKf-UgU05lHv2HfYWVrcSk9mc_f");
/** Priročnik programa Third Man & Triangle Play (uvod + 4 treningi), npm run gen:prirocnik-pdf. */
export const PDF_PRIROCNIK_TRIKOTNIKI = drive("1F7cNthSZEHXjrv0u7O2P8w1goItEL0sG");
/** Priročnik Central Overload & Third Man Development U-15 (npm run gen:prirocnik-co-pdf); povezava po nalaganju na Drive. */
export const PDF_PRIROCNIK_CO = drive("1FzgpU1wfWf23RAPkBdEeBP-YZZMaPfh-");

/** PDF za posamezen trening (ključ = id treninga). */
/** Kartice za igrišče (1 list A4 na trening), po delih zaradi omejitve velikosti. Datumi: prvi in zadnji vključeni trening. */
export const PDF_KARTICE: { oznaka: string; href: string; od: string; do: string }[] = [
  { oznaka: "Kartice 1 – december in priprave T1–T3", href: drive("1HEKJsp6NAVWdGiVaxFOac5zib2Yjqf33"), od: "2026-12-07", do: "2027-01-31" },
];

/** Del kartic, ki vsebuje trening (predloge so v zadnjem delu). */
export function karticaZa(id: string) {
  const datum = /^\d{4}-\d{2}-\d{2}$/.test(id) ? id : "predloga";
  return PDF_KARTICE.find((k) => (datum === "predloga" ? k.do === "9999" : datum >= k.od && datum <= k.do));
}

export const PDF_TRENINGI: Record<string, string> = {
  "2026-12-04": drive("1mdfIelhZkFIXRsioHMFpV1jQTR4eIf14"),
  "2026-12-08": drive("1OXgrYpegl4qDi58pk0ETRt8y9cOfDxsf"),
  "2026-12-09": drive("1baFs9iDd7q4oqo6XfnRCQsOKBZaAyZaF"),
  "2026-12-11": drive("1_byfRoWfy0XQ_pD3fSl0-wdvD1afRuzh"),
  "2026-12-15": drive("1J9_Maqtf_K0pquigRiAlheAZnGEThmn0"),
  "2026-12-16": drive("1b5fCHx9LPeNSgaVv-b60wigMYkzgecS1"),
  "2026-12-18": drive("1OUSgCCj2g6mqQ-BIaJwAqNv3JcXPFbKW"),
  "2027-01-11": drive("1ohrv1DtMtXw6ZEnDhz80BiNcMZhdAI5_"),
  "2027-01-13": drive("1M0-ZUQE14Dl9-xfZCQMLvj7LJ99NWDL7"),
  "2027-01-14": drive("1UmFppcfhYYWjWv9W0QAvG8_gGGFdbt5d"),
  "2027-01-15": drive("1i7tvuif_UIl1y8uq8cAyroL_WhJ0Sftr"),
  "2027-01-18": drive("1zTRuof7kMmYWy-D3EhC7-NFoY35RVpM6"),
  "2027-01-20": drive("1yxVnKgwoFEqZ055BA4q17rIEOXuNSYdW"),
  "2027-01-22": drive("1UmEtyxYHi_SsGTR3HABho5tdAm7aAG8Q"),
  "2027-01-23": drive("1FVLLb3q7nZhcJJ2g6jxFPhNkAxruOHUD"),
  "2027-01-25": drive("1msOx1Khalac3hMHBhM6UViYimciJXzQZ"),
  "2027-01-27": drive("1auPTBgwhNiZzeRRGEuHUDlJw6Q9WlReC"),
  "2027-01-28": drive("1piQYG1FNi9cTQ6yGcQ3CQ5Mrk8yAxULK"),
  "2027-01-29": drive("1iUbOa_xJdcoqVS9S9srA6lXlGQawkLPz"),
  "2027-02-01": drive("1-Du77JAsphMOzmMl37_TVMCsbI56yltM"),
  "2027-02-03": drive("1pWhgl5h-5JkToXd7UWVICfrNe9aUD3KZ"),
  "2027-02-05": drive("1bLKlLWs-d9OZ3XszixEBy0JWVCnnVOmg"),
  "2027-02-06": drive("1OmzlXJWWulkc94NRdCzGeuMejtzCbqxx"),
  "2027-02-08": drive("1QFw8LV19KKHzrhkOZYKirofUV2eh3ecJ"),
  "2027-02-10": drive("1M09uvd8PQ0dnioEkBeMHUWfQFvAARDzm"),
  "2027-02-11": drive("1hna1niKXhp_5qdt4XKjgqUv6LNL4FDw5"),
  "2027-02-12": drive("1_gNvaV_kXtV62aQsVFTv0jqdXJkUOVck"),
  "2027-02-22": drive("1TC4p2AMo-Q7fmisM9wQlFxNVkXEO060P"),
  "2027-02-24": drive("1nMPN1wRkFpkpHtAngg-oWNcHkSs3jQQK"),
  "2027-02-25": drive("1ATXrmmRV2fuSFDcu8uSm4WrSyVed4pKt"),
  "2027-02-26": drive("1ozWLU9P-EKDywGP12UsmoVArWytLUiJB"),
  "2027-03-01": drive("1xmbMeL5FsJ4Gavza6GGnzl5izvIS2lWE"),
  "2027-03-03": drive("1acmWNKAIEHYUE32mxZdRaNMm7YFpmnD0"),
  "2027-03-04": drive("1zymHsnr2Seol13aAsqQ5ndDary-X4X1T"),
  "2027-03-05": drive("12UZ6dPq_lWvryQ1PEPe4G3Sl0RYRR-Cc"),
  "predloga-tretji-igralec": drive("1YmUIfYwZO-8wZNzOTA8luLX-NQKYC89n"),
  "predloga-pozicijska-igra": drive("1wLSCqsEmlSgGEg6oaDU3ZLf5NMc4_ACY"),
  "predloga-visok-pritisk": drive("1WNUQFyD_aUEOAmNlSyVTMJqpyT-IWrWY"),
  "predloga-hitrost": drive("1q-2I7Z_GXjK9VGEMJmovFrAIb1tELDV4"),
  "program-trikotniki-1": drive("1zeRQqAjUIhZVnF9gCK_OUHUye0w7hyMo"),
  "program-trikotniki-2": drive("1oqBMYX1GpBpslY9QOw3rQlQm5E7Ld2LQ"),
  "program-trikotniki-3": drive("1Qb3gYp4HkuTStwRuCanbKApuNVuYSqn0"),
  "program-trikotniki-4": drive("1og_MLvNIlNUONbSu05UtrWDGYK7tCTrE"),
  "predloga-central-overload": drive("16K8gCtxNDoY-odeW7UDlVIp8MM8jOZgQ"),
  "program-co-4": drive("1Cn9wldQgGduSjt9e-sv7H5uN6Emkv_Ci"),
  "program-co-6": drive("164c9dxINB1Cf3CGpfnAKShUKVTdIiFun"),
  "program-co-7": drive("12XmDX6vHjJxOlhPehic0pZGXg0Ljry_Z"),
};
