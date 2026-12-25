// Primerjava našega načrta priprav T1–T9 (35 treningov) s trenerjevim 9-tedenskim programom s 36 enotami
// (4 enote na teden, glavni problem in 3 opazni izidi na enoto). Naš načrt ostane; prevzeto je, kar je manjkalo.

export type Primerjava36 = { teden: string; datum: string; program: string; nas: string; ocena: "enako" | "drugače" | "odloči"; opomba: string };

export const PRIMERJAVA_36: Primerjava36[] = [
  { teden: "T1", datum: "11.–17. 1.", program: "Vrnitev in opazovanje; nizka–zmerna, brez maksimalnih testov", nas: "11. 1. kondicija z žogo (1. faza), 30-15 IFT 16. 1., testi 14. 1. (šprint 30 m, vodenje, CMJ), osnovna moč, kratki šprinti", ocena: "odloči", opomba: "30-15 IFT potrebujemo za VIFT (intervali 13. 1. in 20. 1.) in za primerjavo v T8. Šprint in CMJ bi lahko prestavili v T2 (22. 1.)." },
  { teden: "T2", datum: "18.–24. 1.", program: "Aerobna osnova z žogo; posest, podpora, menjava strani", nas: "Aerobna moč (intervali 90 % VIFT), moč st. 2, prosti branilec, menjava strani", ocena: "enako", opomba: "Pri nas aerobni del z intervali in igrami; KO-7 (posest 4v4 + jokerji) je enakovredna zamenjava." },
  { teden: "T3", datum: "25.–31. 1.", program: "Moč gibanja in koordinacija; zaviranje, doskok, male igre", nas: "Enonožna moč, sprememba smeri 90°, vezna trojka, prehodi", ocena: "enako", opomba: "Isti poudarek; doskoki so pri nas v KO-6 (največ 20 doskokov)." },
  { teden: "T4", datum: "1.–7. 2.", program: "Pospeševanje in hitrostna tehnika; prvi koraki, reakcija", nas: "Visok pritisk, ponavljajoči šprinti, 5-10-5 in leteči šprinti, hitra krila", ocena: "drugače", opomba: "Pospeševanje je pri nas razporejeno čez vse tedne (KO-1 vsak MD-1), v T4 pa že ponavljajoči šprinti v obliki pritiska." },
  { teden: "T5", datum: "8.–14. 2.", program: "Nogometno specifična vzdržljivost; prehodi, pritisk po izgubi", nas: "Vrh obremenitve: moč, linija štirih, zunaj–notri, pritisk z varovanjem globine", ocena: "enako", opomba: "Oba: najvišja specifična obremenitev." },
  { teden: "T6", datum: "15.–21. 2.", program: "Višja kakovostna intenzivnost, taktična organizacija (pritisk, izhod, kompaktnost)", nas: "Razbremenitev 3 × 75 min, individualni cilji, finta, turnir 4v4", ocena: "drugače", opomba: "Po vrhu T5 načelo 3 : 1 – razbremenitev je načrtovana; izhod iz pritiska in kompaktnost sta v T7–T8 (TA-1, TA-5). Če želiš v T6 več intenzivnosti, lahko treninge podaljšam na 90 min z enakim volumnom teka." },
  { teden: "T7", datum: "22.–28. 2.", program: "Tekme in analiza; dan po tekmi regeneracija in dopolnilna igra za igralce z malo minutami", nas: "Moč-hitrost, prehodi, izhod prek notranjega, hitra krila, koti; tekma 27./28. 2.", ocena: "enako", opomba: "Prevzeto: pravilo za dan po tekmi (doza po minutah) pri 1. 2., 15. 2. in 1. 3." },
  { teden: "T8", datum: "1.–7. 3.", program: "Utrjevanje modela igre, povezava faz", nas: "Ponovni testi (IFT 1. 3., šprint in CMJ 4. 3.), blok, model igre, generalka", ocena: "odloči", opomba: "Če je tekma 28. 2. v nedeljo, je 1. 3. dan po tekmi – test IFT ni veljaven. Dodano pravilo: test se prestavi na 3. 3." },
  { teden: "T9", datum: "8.–13. 3.", program: "Svežina pred tekmovanjem; manjši obseg, ohranjena kakovost", nas: "Zmanjševanje volumna (75–60 min), plan za nasprotnika, svežina", ocena: "enako", opomba: "Enako." },
];

export const PREVZETO_36: string[] = [
  "Po vsakem treningu T1–T9 ocena treh učnih izidov (1 = ne, 2 = delno, 3 = da) – na strani treninga, shrani se v napravi.",
  "Dan po tekmi: doza po igralnih minutah (več kot 45 min → regeneracija ≈ 35 min, ≤ 45 min → ves trening) pri 1. 2., 15. 2. in 1. 3.",
  "Ponovni test 30-15 IFT samo spočiti – pravilo za prestavitev na 3. 3., če je tekma v nedeljo 28. 2.",
  "Kondicijski, tehnični in taktični modul (KO, TE, TA) z glavnim problemom in tremi opaznimi izidi pri vsaki vaji.",
];

export const NE_PREVZETO_36: string[] = [
  "Dnevi PON–TOR–ČET–SOB: naši treningi so po dnevih do tekme (in dnevi so predlog) – ostanejo, dokler ne potrdiš urnika.",
  "36 enot s standardno strukturo 12 + 10 + 20 + 20 + 20 + 8 min: naši treningi so že izdelani do vaje natančno (razdelitev 31, površine, serije, merila).",
  "Igre 8v8 / 9v9: na 65 × 30 m premalo prostora – pri nas 2 × 7v7 na polovicah ali turnir 4 ekip.",
];
