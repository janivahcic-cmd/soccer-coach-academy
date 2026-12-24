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
      { datum: "2026-12-09", dan: "Sreda, 9. 12.", vrsta: "trening", ura: "19:45–21:00", md: "MD-3", obremenitev: "srednja", namen: "Taktični dan: pozicijska igra, sprejem med linijami, tretji igralec, protipritisk." },
      { datum: "2026-12-10", dan: "Četrtek, 10. 12.", vrsta: "prosto", md: "MD-2", obremenitev: "prosto", namen: "Prost dan – regeneracija po večernem treningu." },
      { datum: "2026-12-11", dan: "Petek, 11. 12.", vrsta: "trening", ura: "18:00–19:00", md: "MD-1", obremenitev: "nizka", namen: "Razvoj igre v globino: tek za linijo, podaja v globino, tretji igralec; kratko standardne situacije in navodila za tekmo." },
      { datum: "2026-12-12", dan: "Sobota, 12. 12.", vrsta: "tekma", ura: "13:00", md: "MD", obremenitev: "tekma", namen: "Gostovanje – zbor in odhod povemo v petek ob 18:57." },
      { datum: "2026-12-13", dan: "Nedelja, 13. 12.", vrsta: "tekma", ura: "8:50 / 10:00", md: "MD+1", obremenitev: "tekma", namen: "Zimska liga: Beli (B) ob 8:50 z NK Komenda, Modri (A) ob 10:00 z NK Fenix. Dan po tekmi v Opatiji – kdor je v soboto igral veliko, v nedeljo igra manj." },
    ],
    poudarki: [
      "Sreda se konča ob 21:00, zato je četrtek prost in petek kratek (60 min, sRPE 3–4).",
      "Petek ne ponavlja sredine pozicijske vsebine – samo aktivacija, standardne situacije in kratka igra.",
      "Obrok 3 h pred tekmo (okoli 10:00), spanje ≥ 9 h; zbor in odhod povemo v petek ob 18:57.",
      "Na tekmi štejemo: prejeme med linijami, akcije prek tretjega igralca, preigravanja prve linije v gradnji.",
      "NK Opatija je močnejši nasprotnik (po zmagi Modrih 6:0 z NK Ihan): igramo disciplinirano in zaprto – pritiskamo skupaj ali se umaknemo skupaj v kompakten blok, po osvojitvi hiter protinapad.",
      "Nedelja 13. 12. sta dve tekmi zimske lige (Beli 8:50 – NK Komenda, Modri 10:00 – NK Fenix), dan po sobotni tekmi: minutažo razdelimo glede na sobotne minute, pred tekmo samo aktivacija (10 min), po tekmi iztek.",
    ],
  },
  {
    id: "2026-12-14",
    od: "14. 12.",
    do: "20. 12. 2026",
    naslov: "Zadnji teden pred odmorom – tema A1 (gradnja) ↔ protitema D3 (visok pritisk)",
    dnevi: [
      { datum: "2026-12-14", dan: "Ponedeljek, 14. 12.", vrsta: "prosto", obremenitev: "prosto", namen: "Prost dan." },
      { datum: "2026-12-15", dan: "Torek, 15. 12.", vrsta: "trening", ura: "17:00–18:00", md: "MD-1 (Modri)", obremenitev: "visoka", namen: "Podtema 1: nasprotnik gradi z dvema centralnima branilcema – sprožilci, lok 9, linija štirih, igra 8v8. Modri (tekma v sredo) krajše serije, v igri največ 2 seriji." },
      { datum: "2026-12-16", dan: "Sreda, 16. 12.", vrsta: "tekma", ura: "19:15", md: "MD", obremenitev: "tekma", namen: "Tekma zimske lige: Modri – NK Črnuče. Ostali prosto." },
      { datum: "2026-12-17", dan: "Četrtek, 17. 12.", vrsta: "trening", ura: "16:30–18:00 MU", md: "MD+1 (Modri)", obremenitev: "srednja", namen: "Zadnji trening pred odmorom. Podtema 2: »salida« in trojka na trojko; kontrolna igra z meritvijo; program za odmor. Modri regeneracija in pogovor o tekmi." },
      { datum: "2026-12-18", dan: "Petek, 18. 12.", vrsta: "prosto", obremenitev: "prosto", namen: "Ni treninga (urnik kluba). Začetek odmora." },
      { datum: "2026-12-19", dan: "Sobota, 19. 12.", vrsta: "prosto", obremenitev: "prosto", namen: "Odmor (do 10. 1.) – ni tekme." },
      { datum: "2026-12-20", dan: "Nedelja, 20. 12.", vrsta: "prosto", obremenitev: "prosto", namen: "Odmor." },
    ],
    poudarki: [
      "Načrt po Prilogi C: ko ena ekipa gradi (A1), druga pritiska (D3) – vlogi se menjata po 2 serijah.",
      "Matrika 12 blokov je pokazala vrzel v obrambi in prehodih – ta teden jih zapolnimo.",
      "Četrtek 17. 12.: kontrolna igra z meritvijo (preigravanja prve linije, osvojitve v napadalni tretjini, nepotrebni dueli) – primerjava po pripravah.",
      "Petek: tehnični izzivi se ponovijo 11. 1.; vsi prejmejo program med odmorom.",
    ],
  },
];

/** Teden, ki na dan `danes` (ISO) še traja ali je naslednji; sicer zadnji vneseni. */
export function aktualniTeden(danes: string): Teden | undefined {
  // Ob nedeljah že pokaži prihodnji teden (trener ga takrat pripravlja).
  const d = new Date(danes + "T12:00:00Z");
  const dan = d.getUTCDay() === 0 ? new Date(d.getTime() + 864e5).toISOString().slice(0, 10) : danes;
  return tedni.find((t) => t.dnevi[t.dnevi.length - 1].datum >= dan) ?? tedni[tedni.length - 1];
}
