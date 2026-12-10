// Preverjanje našega 9-tedenskega načrta priprav s 6-tedenskim okvirom obremenitve
// (tedenski sRPE, razbremenitev, vrh, zmanjšanje). Številke okvira so orientacija, ne pravilo.
import { tedni } from "./priprave.ts";

/** 6-tedenski okvir (starejši mladinci/člani): tedenski sRPE v AU in % vrha. */
export const OKVIR_6_TEDNOV: { teden: string; fokus: string; au: number; pct: number }[] = [
  { teden: "1", fokus: "Testiranje, uvod", au: 1365, pct: 68 },
  { teden: "2", fokus: "Aerobna osnova + pritisk", au: 1590, pct: 80 },
  { teden: "3", fokus: "Obremenitev, moč", au: 1980, pct: 99 },
  { teden: "4", fokus: "Razbremenitev", au: 1625, pct: 81 },
  { teden: "5", fokus: "Simulacija tekme (vrh)", au: 2000, pct: 100 },
  { teden: "6", fokus: "Zmanjšanje + ponovni test", au: 1590, pct: 80 },
];

/** Orientacijski vrh za U-15: ~80 % obsega starejših (≈ 1600 AU/teden). */
export const VRH_U15_AU = 1600;

export const NAS_NACRT = tedni.map((t, i) => ({
  teden: `T${t.st}`,
  pct: t.obremenitev,
  au: Math.round((VRH_U15_AU * t.obremenitev) / 1000) * 10,
  porast: i === 0 ? null : t.obremenitev - tedni[i - 1].obremenitev,
}));

export const UGOTOVITVE: { tema: string; okvir: string; mi: string; ocena: "ok" | "pozor" }[] = [
  {
    tema: "Stopnjevanje in razbremenitev",
    okvir: "3 tedni navzgor, 4. teden razbremenitev.",
    mi: "T3–T5 navzgor (85 → 95 → 100 %), T6 razbremenitev (70 %). Enako načelo 3 : 1.",
    ocena: "ok",
  },
  {
    tema: "Velikost tedenskega porasta",
    okvir: "Do +25 % (2. → 3. teden).",
    mi: "Največ +15 točk (T1 → T2), nato +10. Za U-15 in igralce v rasti varneje – ostane naš prag 15 %.",
    ocena: "ok",
  },
  {
    tema: "Globina razbremenitve",
    okvir: "−19 % (na ~81 % vrha); intenzivnost ostane.",
    mi: "−30 % (100 → 70 %). Za U-15 primerno; če ekipa v T6 kaže svežino, lahko gremo na ~80 %.",
    ocena: "ok",
  },
  {
    tema: "Vrh = simulacija tekme",
    okvir: "Vrh v predzadnjem tednu s tekmo v polni strukturi.",
    mi: "Vrh v T5 in T7 (oba s tekmo zimske lige), generalka v T8. Dvojni vrh, ker so priprave 9 tednov.",
    ocena: "ok",
  },
  {
    tema: "Zaključek in ponovni test",
    okvir: "Zadnji teden ~80 %, ponovni test, kratko in hitro pred 1. krogom.",
    mi: "Ponovni test v T8 (90 %), T9 75 % pred 13. 3. Test ni v tednu prve tekme – dobro.",
    ocena: "ok",
  },
  {
    tema: "Absolutne vrednosti (AU)",
    okvir: "Vrh ~2000 AU/teden pri starejših; U-15/U-16 ~80 % obsega.",
    mi: "Naš 100 % še ni določen v AU. Orientacija: ~1600 AU/teden (4 treningi + tekma). Prava vrednost: povprečje prvih dveh tednov tekmovanja ali izmerjeno v T1–T2.",
    ocena: "pozor",
  },
  {
    tema: "Igralci brez minut",
    okvir: "Prijateljska tekma 60–70 min na igralca; kdor igra manj, nadomesti.",
    mi: "Omejitve minut 45/60/70 so v načrtu; dodaj nadomestni blok (npr. igra v dveh prostorih) za igralce z < 30 min.",
    ocena: "pozor",
  },
];

export const VAJA_PRITISK_PRIPRAVE =
  "Za T4 (prioriteta 2 – usklajen pritisk): igra pritiska 5 proti 5 + vratarja na 18 × 23 m, razdeljeno na polovici. Gol po osvojitvi z visokim pritiskom = 2, po gradnji = 1. 4 × 4 min, 2 min odmora (RPE 8–9). Lažje: 23 × 28 m in vsak gol 1. Težje: največ 2 dotika. Vprašanja: »Kdaj gremo v pritisk? Kaj se zgodi, če gre samo eden?«";
