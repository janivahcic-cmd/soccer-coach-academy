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
};

export const EKIPA_U15 = "NK Ljubljana U-15 Jani Vahčič";

export const koledarTekem: TekmaKoledar[] = [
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
];
