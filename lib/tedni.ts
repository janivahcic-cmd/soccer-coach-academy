// Tedenski urniki (trenerjev urnik ekipe) – zavihek Urnik. Trener vsak teden pošlje urnik (slika ali besedilo);
// iz njega določimo MD-oznake in obremenitev ter oblikujemo treninge in priprave. Vsebina treningov in tekem se vzame iz treningi.ts in tekme.ts.
// Brez imen igralcev.

export type Obremenitev = "prosto" | "nizka" | "srednja" | "visoka" | "tekma";

export type DanTedna = {
  /** ISO datum. */
  datum: string;
  dan: string;
  vrsta: "prosto" | "trening" | "tekma";
  ura?: string;
  /** Oznaka glede na tekmo (MD-4 … MD, MD+1). */
  md?: string;
  obremenitev: Obremenitev;
  /** Kratek namen dneva (prikaz v pregledu). */
  namen: string;
};

export type Teden = {
  id: string;
  od: string;
  do: string;
  naslov: string;
  dnevi: DanTedna[];
  /** Ključna sporočila tedna za trenerje. */
  poudarki: string[];
};

export const tedni: Teden[] = [
  {
    id: "2026-12-07",
    od: "7. 12.",
    do: "13. 12. 2026",
    naslov: "Teden pred tekmo NK Opatija – NK Ljubljana U-15",
    dnevi: [
      { datum: "2026-12-07", dan: "Ponedeljek, 7. 12.", vrsta: "prosto", obremenitev: "prosto", namen: "Prost dan." },
      { datum: "2026-12-08", dan: "Torek, 8. 12.", vrsta: "trening", ura: "16:50–18:00", md: "MD-4", obremenitev: "visoka", namen: "Intenziven dan: 1v1 (telesna finta), podpora v rondu, gradnja 7v5, igra." },
      { datum: "2026-12-09", dan: "Sreda, 9. 12.", vrsta: "trening", ura: "19:45–21:00", md: "MD-3", obremenitev: "srednja", namen: "Taktični dan: pozicijska igra, sprejem med linijami, tretji igralec, gegenpressing." },
      { datum: "2026-12-10", dan: "Četrtek, 10. 12.", vrsta: "prosto", md: "MD-2", obremenitev: "prosto", namen: "Prost dan – regeneracija po večernem treningu." },
      { datum: "2026-12-11", dan: "Petek, 11. 12.", vrsta: "trening", ura: "18:00–19:00", md: "MD-1", obremenitev: "nizka", namen: "Svežina, kompakten blok in protinapad, standardne situacije, navodila za tekmo." },
      { datum: "2026-12-12", dan: "Sobota, 12. 12.", vrsta: "tekma", ura: "13:00", md: "MD", obremenitev: "tekma", namen: "Gostovanje – zbor in odhod povemo v petek ob 18:57." },
      { datum: "2026-12-13", dan: "Nedelja, 13. 12.", vrsta: "prosto", md: "MD+1", obremenitev: "prosto", namen: "Prost dan." },
    ],
    poudarki: [
      "Sreda se konča ob 21:00, zato je četrtek prost in petek kratek (60 min, sRPE 3–4).",
      "Petek ne ponavlja sredine pozicijske vsebine – samo aktivacija, standardne situacije in kratka igra.",
      "Obrok 3 h pred tekmo (okoli 10:00), spanje ≥ 9 h; zbor in odhod povemo v petek ob 18:57.",
      "Na tekmi štejemo: prejeme med linijami, akcije prek tretjega igralca, preigravanja prve linije v gradnji.",
      "NK Opatija je močnejši nasprotnik (po zmagi Modrih 6:0 z NK Ihan): igramo disciplinirano in zaprto – pritiskamo skupaj ali se umaknemo skupaj v kompakten blok, po osvojitvi hiter protinapad.",
    ],
  },
];

/** Teden, ki na dan `danes` (ISO) še traja ali je naslednji; sicer zadnji vneseni. */
export function aktualniTeden(danes: string): Teden | undefined {
  return tedni.find((t) => t.dnevi[t.dnevi.length - 1].datum >= danes) ?? tedni[tedni.length - 1];
}
