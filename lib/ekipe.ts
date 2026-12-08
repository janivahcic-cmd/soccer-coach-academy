// Ekipe A, B, C – orodje za organizacijo treningov in analizo tekem.
// Imena igralcev se NE shranjujejo v repozitorij ali na stran: trener jih vpiše v
// orodje, ki jih hrani samo v njegovi napravi (localStorage).

export const EKIPE = ["A", "B", "C"] as const;

/**
 * Ekipe za tekme. »U15« = cela ekipa NK Ljubljana U-15 Jani Vahčič (tekme izven zimske lige).
 * Zimska liga: A ekipa nastopa kot »Modri«, B in C skupaj kot »Beli« (vsaka ekipa svojo tekmo).
 */
export const EKIPE_TEKME = [
  { koda: "U15", naziv: "NK Ljubljana U-15 Jani Vahčič" },
  { koda: "A", naziv: "Modri (A ekipa) – zimska liga" },
  { koda: "BC", naziv: "Beli (B + C) – zimska liga" },
  { koda: "B", naziv: "B ekipa" },
  { koda: "C", naziv: "C ekipa" },
] as const;

/** Ime ekipe v zimski ligi. */
export const IME_V_LIGI: Record<string, string> = { A: "Modri", B: "Beli", C: "Beli" };

/** Pozicije v 1-4-3-3 (vrstni red = razvrščanje). `linija` se uporablja za uravnoteženo delitev v skupine. */
export const POLOZAJI = [
  { koda: "GK", naziv: "Vratar (1)", linija: "GK" },
  { koda: "DB", naziv: "Desni bočni branilec (2)", linija: "FB" },
  { koda: "LB", naziv: "Levi bočni branilec (3)", linija: "FB" },
  { koda: "CB", naziv: "Centralni branilec (4/5)", linija: "CB" },
  { koda: "6", naziv: "Zadnji vezni (6)", linija: "6" },
  { koda: "8", naziv: "Notranji vezni (8)", linija: "8" },
  { koda: "10", naziv: "Ofenzivni vezni (10)", linija: "8" },
  { koda: "DK", naziv: "Desno krilo (7)", linija: "W" },
  { koda: "LK", naziv: "Levo krilo (11)", linija: "W" },
  { koda: "9", naziv: "Napadalec (9)", linija: "9" },
] as const;

/** Lestvica ocen igralca na tekmi (1–10). */
export const LESTVICA_OCEN = [
  { ocena: "9–10", opis: "Izjemno – odločilen za igro ekipe." },
  { ocena: "8", opis: "Zelo dobro – nadpovprečno v več fazah igre." },
  { ocena: "7", opis: "Dobro – v celoti izpolnil vlogo." },
  { ocena: "6", opis: "Zadostno – vlogo izpolnil z napakami." },
  { ocena: "5", opis: "Pod pričakovanji." },
  { ocena: "1–4", opis: "Slabo – vloga ni bila izpolnjena." },
];

export const kriterijiOcene = [
  "Ocenjuj glede na vlogo in pozicijo na tekmi, ne glede na rezultat ali gol.",
  "Posest: odločanje (racionalnost – prioriteta 1), sprejem in podaja pod pritiskom (prioriteta 3).",
  "Brez žoge: postavljanje, kompaktnost, pritisk in kritje (prioriteta 2).",
  "Prehodi: odziv v 5 sekundah po izgubi in osvojitvi žoge.",
  "Odnos: komunikacija, trud, odziv na napako.",
  "Ocene so delovno orodje trenerja, ne za objavo. Igralcu daj raje konkretno povratno informacijo (1 dobra stvar + 1 izboljšava).",
];

export const BARVE_SKUPIN = [
  { ime: "Modri", razred: "border-blue-500 bg-blue-950/40" },
  { ime: "Rdeči", razred: "border-red-500 bg-red-950/40" },
  { ime: "Rumeni", razred: "border-yellow-400 bg-yellow-950/30" },
  { ime: "Zeleni", razred: "border-green-500 bg-green-950/40" },
];

export const navodilaEkipe = [
  "Seznam je že naložen (A, B, C). Za vsakega igralca izberi pozicijo v ekipi (in po želji 2. pozicijo); ime popraviš s klikom nanj.",
  "Ocene na tekmi vpisuješ na strani Tekme (skupaj s kazalniki prioritet). Povprečje se pokaže pri igralcu tukaj.",
  "Igralca lahko dodaš tudi posamezno ali prilepiš seznam (ena vrstica na igralca: Ime Priimek; položaj; ekipa A/B/C).",
  "Vratarji imajo polje »Liga«: za katero ekipo v zimski ligi branijo (Modri ali Beli), ne glede na skupino A/B/C. Tako se na strani Tekme pokažejo pri pravi ekipi.",
  "Pred treningom označi odsotne in poškodovane – delitev v skupine upošteva samo prisotne.",
  "Delitev »mešano« sestavi uravnotežene skupine po položajih (vratarji najprej, nato branilci, vezni, napadalci) in meša ekipe A, B, C.",
  "Delitev »po ekipah« ohrani ekipe A, B, C – za tekmovalne igre med ekipami.",
  "V artifaktu na claude.ai se podatki shranijo v tvojo zasebno shrambo (vidiš jih samo ti, enaki na telefonu in računalniku). Varnostno kopijo vseeno naredi po vsakem večjem vnosu.",
];

/** Organizacija skupnega treninga A + B + C (36 igralcev + 3 vratarji). */
export const organizacijaSkupaj = [
  "A, B in C trenirajo skupaj: 36 igralcev + 3 vratarji. Vaje so preračunane: rondo 5v2 na 5 mrežah, postaje 6 skupin po 6, igre 3 ekipe po 12 na 3 igriščih.",
  "Diagram prikazuje eno postajo/igrišče – pri 36 igralcih enako postavitev ponoviš (6 mrež, 3 igrišča …).",
  "Trenerji: 3 (en na igrišče) + trener vratarjev. Če je trenerjev manj, tretje igrišče vodi kapetan po jasnih pravilih, trener kroži.",
  "Skupine: v orodju Ekipe »Razdeli« – mešano (uravnoteženo po položajih) za učenje, po ekipah A, B, C za tekmovalne igre.",
  "Oprema: 40 žog, ~60 stožcev, majice v 4 barvah (po 10), 6 mini golov.",
  "Ob manj prisotnih (pod 30) uporabi 4 skupine po 7 ali 3 ekipe po 9–10 in 2 igrišči.",
];
