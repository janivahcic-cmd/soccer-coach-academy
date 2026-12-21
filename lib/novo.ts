// Rdeča oznaka »NOVO« v artifaktu (trenerjeva želja, 20. 12. 2026): vse, kar na novo ustvarimo, označimo z rdečo.
// Za vsako novost vpiši id elementa na strani (sidro, npr. "visok-pritisk" ali "2027-02-08-vaja-4") in datum.
// scripts/build-artifact.mjs element obrobi z rdečo, doda značko »NOVO« in rdečo piko v meni pri strani, kjer je.
// Oznaka izgine sama po DNI_NOVO dneh (po uri naprave).
export const DNI_NOVO = 7;

export const NOVO: { id: string; datum: string; opis: string }[] = [
  { id: "rb-postaje", datum: "2026-12-21", opis: "Trening Pozicijski razvoj – 4 postaje (90 min)" },
  { id: "rb-karton", datum: "2026-12-21", opis: "Razvojni karton igralca (1–5, po poziciji)" },
  { id: "rb-cilj", datum: "2026-12-21", opis: "Stanje baze – cilj 79 vaj, strokovna presoja" },
  { id: "rb-CM-7", datum: "2026-12-21", opis: "CM-7 Sprejem na polobratu" },
  { id: "rb-CM-8", datum: "2026-12-21", opis: "CM-8 Igra med linijami 3v3 + 2" },
  { id: "rb-CM-9", datum: "2026-12-21", opis: "CM-9 Prehod 3v2 in nazaj" },
  { id: "rb-CM-10", datum: "2026-12-21", opis: "CM-10 Šestica" },
  { id: "rb-GK-7", datum: "2026-12-21", opis: "GK-7 1v1 – zmanjšaj kot" },
  { id: "rb-vrh", datum: "2026-12-21", opis: "Razvojni model U-15 – baza vaj po pozicijah" },
  { id: "rb-skeniranje", datum: "2026-12-21", opis: "Trening Skeniranje in odločanje (31 igralcev, 4 postaje)" },
  { id: "rb-blok", datum: "2026-12-21", opis: "4-tedenski razvojni blok" },
  { id: "rb-profil", datum: "2026-12-21", opis: "Razvojni profil igralca – 9 kazalnikov" },
  { id: "pdf-ball-mastery", datum: "2026-12-21", opis: "PDF vseh 72 vaj Ball Mastery" },
  { id: "bm-predvajalnik", datum: "2026-12-21", opis: "Ball Mastery: predvajalnik z izbiro vaje in faze ter razlago" },
  { id: "bm-vrh", datum: "2026-12-21", opis: "Ball Mastery – animacije vseh 72 vaj (8 sklopov)" },
  { id: "pdf-med-linijami", datum: "2026-12-20", opis: "PDF modula Sprejem med linijami" },
  { id: "pdf-pozicijska-igra-vertikalno", datum: "2026-12-20", opis: "PDF modula Pozicijska igra in vertikalno" },
  { id: "pdf-Protipritisk-obramba", datum: "2026-12-20", opis: "PDF modula Protipritisk in obramba" },
  { id: "pdf-smerni-rondo", datum: "2026-12-20", opis: "PDF modula Smerni rondo – menjava strani" },
  { id: "pdf-lazna-9", datum: "2026-12-20", opis: "PDF modula Lažna 9" },
  { id: "pdf-zadnja-linija", datum: "2026-12-20", opis: "PDF modula Zadnja linija" },
  { id: "pdf-vezna-trojka", datum: "2026-12-20", opis: "PDF modula Vezna trojka" },
  { id: "pdf-zakljucek", datum: "2026-12-20", opis: "PDF modula Zaključek" },
  { id: "pdf-trening-2027-01-11", datum: "2026-12-20", opis: "PDF treninga 11. 1. (vratarji v testu, 3 proge)" },
  { id: "vr-sled-auto", datum: "2026-12-20", opis: "Video studio: samodejno sledenje 2.0" },
  { id: "vr-sledenje", datum: "2026-12-20", opis: "Video studio: sledenje igralcev z začasnim ID, sled in smer na videu" },
  { id: "vr-casovnica", datum: "2026-12-20", opis: "Video studio: časovnica dogodkov" },
  { id: "vr-zanesljivost-blok", datum: "2026-12-20", opis: "Video studio: zanesljivost ocene" },
  { id: "vr-korektivno", datum: "2026-12-20", opis: "Video studio: korektivna vaja in merilo uspeha" },
  { id: "visok-pritisk", datum: "2026-12-20", opis: "Modul 9: Gradnja proti visokemu pritisku (s PDF)" },
  { id: "gradnja-napada", datum: "2026-12-20", opis: "Modul 10: Gradnja napada glede na obrambo nasprotnika (s PDF)" },
  { id: "vz-preizkusi", datum: "2026-12-20", opis: "Evidenca preizkusov v karticah z opažanji" },
  { id: "2027-02-08-vaja-4", datum: "2026-12-19", opis: "Izmenjava zunaj–notri (T5)" },
  { id: "2027-02-24-vaja-4", datum: "2026-12-19", opis: "Igra s prvo tretjino – izhod prek notranjega (T7)" },
  { id: "vr-porocilo-tisk", datum: "2026-12-19", opis: "Video studio: poročilo za tisk / PDF" },
];
