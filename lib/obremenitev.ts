// Prisotnost in notranja obremenitev (sRPE = RPE × minute, Foster 2001).
import { tedni } from "./priprave";

/** Prvi dan priprav (ponedeljek T1). */
export const ZACETEK_PRIPRAV = "2027-01-11";

/** Načrtovani indeks obremenitve po tednih priprav (T1 = 11. 1.). */
export const NACRT_TEDNOV = tedni.map((t) => ({ st: t.st, indeks: t.obremenitev, tekma: t.tekma }));

/** Največ minut na tekmi po tednih (pravilo iz priprav). */
export const OMEJITVE_MINUT = [
  { od: "2027-01-11", do: "2027-01-17", max: 45, teden: "T1" },
  { od: "2027-01-25", do: "2027-01-31", max: 60, teden: "T3" },
  { od: "2027-02-08", do: "2027-02-14", max: 70, teden: "T5" },
];

/** Tekme nimajo vpisanega RPE – za obremenitev štejemo privzeto vrednost. */
export const RPE_TEKME = 7;

/** Dovoljen tedenski porast nad načrtovanim (odstotne točke). */
export const PRAG_PORASTA = 15;

export const LESTVICA_RPE = [
  { rpe: 0, opis: "počitek" },
  { rpe: 1, opis: "zelo, zelo lahko" },
  { rpe: 2, opis: "lahko" },
  { rpe: 3, opis: "zmerno" },
  { rpe: 4, opis: "nekoliko težko" },
  { rpe: 5, opis: "težko" },
  { rpe: 7, opis: "zelo težko" },
  { rpe: 10, opis: "maksimalno" },
];

export const navodilaObremenitve = [
  "Na začetku treninga dodaj trening – prisotnost se prepiše iz statusa na strani Ekipe (odsotni, poškodovani). Popravi, kdor je manjkal.",
  "Približno 30 minut po treningu vsak igralec pove, kako naporen je bil trening (RPE 0–10, lestvica CR-10). Vpiši številko; minute popravi samo, če je igralec treniral manj.",
  "Obremenitev = RPE × minute (AU). Tekme se štejejo samodejno iz strani Tekme (minute × RPE " + RPE_TEKME + ").",
  "Opozorilo »porast« se prižge, ko igralčeva tedenska obremenitev zraste za več kot " + PRAG_PORASTA + " odstotnih točk nad načrtovanim porastom tedna (npr. načrt T4 → T5 je +5 %, opozorilo nad +20 %).",
  "Opozorilo »minute« se prižge, ko igralec na tekmi preseže omejitev tedna (T1 največ 45 min, T3 največ 60 min, T5 največ 70 min).",
  "Prisotnost pod 80 % pomeni, da igralec ne dobi načrtovane vsebine – pogovor z igralcem/staršema in dopolnilni del.",
];
