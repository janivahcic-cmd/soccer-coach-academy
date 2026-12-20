// Rdeča oznaka »NOVO« v artifaktu (trenerjeva želja, 20. 12. 2026): vse, kar na novo ustvarimo, označimo z rdečo.
// Za vsako novost vpiši id elementa na strani (sidro, npr. "visok-pritisk" ali "2027-02-08-vaja-4") in datum.
// scripts/build-artifact.mjs element obrobi z rdečo, doda značko »NOVO« in rdečo piko v meni pri strani, kjer je.
// Oznaka izgine sama po DNI_NOVO dneh (po uri naprave).
export const DNI_NOVO = 7;

export const NOVO: { id: string; datum: string; opis: string }[] = [
  { id: "visok-pritisk", datum: "2026-12-20", opis: "Modul 9: Gradnja proti visokemu pritisku (s PDF)" },
  { id: "gradnja-napada", datum: "2026-12-20", opis: "Modul 10: Gradnja napada glede na obrambo nasprotnika (s PDF)" },
  { id: "vz-preizkusi", datum: "2026-12-20", opis: "Evidenca preizkusov v karticah z opažanji" },
  { id: "2027-02-08-vaja-4", datum: "2026-12-19", opis: "Izmenjava zunaj–notri (T5)" },
  { id: "2027-02-24-vaja-4", datum: "2026-12-19", opis: "Igra s prvo tretjino – izhod prek notranjega (T7)" },
  { id: "vr-porocilo-tisk", datum: "2026-12-19", opis: "Video studio: poročilo za tisk / PDF" },
];
