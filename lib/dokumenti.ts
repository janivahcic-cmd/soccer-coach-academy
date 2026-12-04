// Povezave do PDF dokumentov v Google Drive (mapa "NK Ljubljana U-15 – trenerski dokumenti").
// PDF-je generirata scripts/gen-odmor-pdf.mjs in scripts/gen-treningi-pdf.mjs.
// Po ponovnem generiranju PDF-ja ga je treba v Drive naložiti znova (connector ne more zamenjati
// vsebine obstoječe datoteke), staro premakniti v koš in posodobiti povezavo.

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const DRIVE_MAPA = "https://drive.google.com/drive/folders/1ghZMsJ5efmM7fDyQLKSW-0j-k-ujRsU3";

export const PDF_ODMOR = drive("1YRC8ZaKf-UgU05lHv2HfYWVrcSk9mc_f");

/** PDF za posamezen trening (ključ = id treninga). */
export const PDF_TRENINGI: Record<string, string> = {
  "2026-12-04": drive("1h3JTwQZANCetSnZaNmtiM6ywxePfH49t"),
  "2026-12-08": drive("1Uo10KR52kzGEQRtDcuGYKIAlkLey2AEK"),
  "2026-12-09": drive("1q9JihZVhgbf7bYUMto92dgRPvuzOKLJb"),
  "2026-12-11": drive("1M7YFzP5isfRI8-LsQmSyNASckUxmH6M2"),
  "2026-12-15": drive("1TAm89kduqH-0aVYz2m1QmvkECrLxFjNv"),
  "2026-12-17": drive("1QsLnQKk22ZgeUazbxD-ORk62xSLcoYBy"),
  "2026-12-18": drive("1WNyWnHv_EL7r_wPkD28Gk5kcL7WZOicf"),
  "2027-01-11": drive("1OCfYtBEMdWZFWOC8laCsrBG5w1vQ_C-i"),
  "2027-01-13": drive("1ceIQqvlU7xZj84CwLUKdLZIb3_MJfwLa"),
  "2027-01-14": drive("1TXHjNDW59OBSX477lCk6zVaIU_l059q6"),
  "2027-01-15": drive("1VO9_n9oj5b3J-ITC0lr16u-MKG1DizWo"),
  "2027-01-18": drive("1N-Pc7UNxhhvKrFaKVT_jqe8laouX5huU"),
  "2027-01-20": drive("1WDKGohVbVsN9wk9SmRZaht3ca5Jxv5Wp"),
  "2027-01-22": drive("1QdbGJ15k33ojTKUD0mrnQQcP8AKMOzyV"),
  "2027-01-23": drive("1IBn7K-LapAMPDzy0FaWqpijTmgYZg5Mx"),
  "2027-01-25": drive("17M3XFBh4eU_41k_FqnuQfKbtZfYlHODF"),
  "2027-01-27": drive("1LDCCmoznKtAhxA22_ufBEjUFbqfBHaOd"),
  "2027-01-28": drive("1MRm_gf8c24pUGIoifcsKe_cZarjxL_Yz"),
  "2027-01-29": drive("1u03TxH_XAzP5uUka1VGK8xNTqavTOj1q"),
  "2027-02-01": drive("1in4bRYcR6TPhMUIgr5IhZDP3o9vwhhgT"),
  "2027-02-03": drive("1aJn2jQNc7p_MdNUl4DrE-63N62hlC5tk"),
  "2027-02-05": drive("19vG1JfyFY7xaWZxD2_EutOEbwZ2mARNS"),
  "2027-02-06": drive("1uxH9_h9floa5E8EhBAVW0yfYaOdGXFPq"),
  "2027-02-08": drive("1BsQHii4wgZe1zQZP4xbNGn4V27mD7U89"),
  "2027-02-10": drive("1FG1rQunJW_J7kXa_7NrgLHxqp1MxCU0f"),
  "2027-02-11": drive("1CnaOXj-zaTBjIhLqNPIpFj80vbJkPG0A"),
  "2027-02-12": drive("1GoRrGMIHiIxsdJUDUAdfmlei5Drnt8Bv"),
};
