// Koledar tekem (javni podatki: datum, ura, nasprotnik). Brez imen igralcev.
// ekipa: "U15" = cela ekipa NK Ljubljana U-15 Jani Vahčič (ni zimska liga); "A"/"BC" = Modri/Beli v zimski ligi.

export type TekmaKoledar = {
  /** ISO datum – razvrščanje med treninge. */
  datum: string;
  dan: string;
  ura: string;
  domaci: string;
  gostje: string;
  ekipa: "U15" | "A" | "BC";
  tekmovanje: string;
  /** Sklop na strani Treningi. */
  sklop: string;
  /** Končni rezultat (domači:gostje), ko je tekma odigrana. */
  rezultat?: string;
  /** Kratka analiza po tekmi (trenerjevi podatki) in priporočila. Brez imen igralcev. */
  analiza?: { goli: string; dobro: string; popraviti: string; priporocila: string[] };
  /** Tekma iz programa priprav – datum in nasprotnik še nista potrjena. */
  potrdi?: boolean;
};

export const EKIPA_U15 = "NK Ljubljana U-15 Jani Vahčič";

export const koledarTekem: TekmaKoledar[] = [
  {
    datum: "2026-12-06",
    dan: "Nedelja, 6. 12. 2026",
    ura: "—",
    domaci: "NK Ljubljana U-15 Modri (A)",
    gostje: "NK Ihan",
    ekipa: "A",
    tekmovanje: "Zimska liga – Modri (A ekipa)",
    sklop: "December · prioriteta 1",
    rezultat: "6:0",
    analiza: {
      goli: "2 po kombinaciji, 2 po odvzemu žoge, 2 iz standardnih situacij.",
      dobro: "Uravnotežen napad: presing in prvi pogled naprej po osvojitvi delujeta, standardne situacije so prednost; rotacije igralcev.",
      popraviti: "Le tretjina golov iz igre v posesti (prioriteta 1). Proti močnejšemu nasprotniku moramo igrati bolj disciplinirano in zaprto.",
      priporocila: [
        "Sreda 9. 12.: integriran pozicijski trening ostane – več golov iz igre v posesti.",
        "Petek 11. 12.: standardne situacije ponovimo (različice, ki delujejo); kratka igra s kompaktnim blokom in protinapadom.",
        "Sobota z NK Opatija: disciplinirano in zaprto – pritiskamo skupaj ali se umaknemo skupaj, po osvojitvi prvi pogled naprej.",
      ],
    },
  },
  {
    datum: "2026-12-12",
    dan: "Sobota, 12. 12. 2026",
    ura: "13:00",
    domaci: "NK Opatija",
    gostje: EKIPA_U15,
    ekipa: "U15",
    tekmovanje: "Tekma cele ekipe (ni zimska liga)",
    sklop: "December · prioriteta 1",
  },
  {
    datum: "2026-12-13",
    dan: "Nedelja, 13. 12. 2026",
    ura: "08:50",
    domaci: "NK Ljubljana U-15 Beli (B)",
    gostje: "NK Komenda",
    ekipa: "BC",
    tekmovanje: "Zimska liga – Beli (B ekipa), skupina C, 2. krog",
    sklop: "December · prioriteta 1",
  },
  {
    datum: "2026-12-13",
    dan: "Nedelja, 13. 12. 2026",
    ura: "10:00",
    domaci: "NK Ljubljana U-15 Modri (A)",
    gostje: "NK Fenix",
    ekipa: "A",
    tekmovanje: "Zimska liga – Modri (A ekipa), 2. krog",
    sklop: "December · prioriteta 1",
  },
  {
    datum: "2026-12-16",
    dan: "Sreda, 16. 12. 2026",
    ura: "19:15",
    domaci: "NK Ljubljana U-15 Modri (A)",
    gostje: "NK Črnuče",
    ekipa: "A",
    tekmovanje: "Zimska liga – Modri (A ekipa)",
    rezultat: "6:2",
    sklop: "December · teden 14.–20. 12. (Priloga C)",
  },
];

/** Tekme iz programa priprav 11. 1. – 13. 3. (datumi vikendov iz programa; termin in nasprotnika potrdi trener). */
export const tekmeProgram: TekmaKoledar[] = [
  ["2027-01-16", "Sob/ned 16./17. 1. 2027", "Zimska liga – T1 (do 45 min na igralca)"],
  ["2027-01-30", "Sob/ned 30./31. 1. 2027", "Zimska liga – T3 (do 60 min na igralca)"],
  ["2027-02-13", "Sob/ned 13./14. 2. 2027", "Zimska liga – T5 (do 70 min na igralca)"],
  ["2027-02-27", "Sob/ned 27./28. 2. 2027", "Zimska liga – T7"],
  ["2027-03-06", "Sob/ned 6./7. 3. 2027", "Generalka – T8 (2 × 40 min za predvideno začetno enajsterico)"],
  ["2027-03-13", "Sobota, 13. 3. 2027", "Prvenstvo – prva tekma"],
].map(([datum, dan, tekmovanje]) => ({
  datum, dan, ura: "potrdi termin", domaci: EKIPA_U15, gostje: "nasprotnik (potrdi)", ekipa: "U15" as const,
  tekmovanje: `${tekmovanje} · po programu priprav`, sklop: "Priprave 11. 1. – 13. 3.", potrdi: true,
}));

/** Enoten vir tekem za Domov, Urnik, Tekme in Razvoj: koledar (odigrane in potrjene) + program priprav.
 *  Tekma iz programa se ne podvoji, če je v koledarju že tekma isti vikend. */
export const vseTekme: TekmaKoledar[] = [
  ...koledarTekem,
  ...tekmeProgram.filter((p) => !koledarTekem.some((k) => Math.abs(Date.parse(k.datum) - Date.parse(p.datum)) <= 864e5)),
].sort((a, b) => a.datum.localeCompare(b.datum) || a.ura.localeCompare(b.ura));
