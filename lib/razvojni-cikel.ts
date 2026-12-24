// Štiritedenski taktični razvojni cikel: moduli M1–M3 v prvem mezociklu zimskih priprav (11. 1. – 7. 2. 2027).
// Trenerjeva odločitev: cikel začne 11. 1. 2027. Brez imen igralcev.

export type TedenCikla = {
  /** Oznaka tedna priprav (T1 … T4). */
  teden: string;
  datumi: string;
  /** ID modula iz lib/moduli.ts; undefined = integracijski teden (vsi trije). */
  modul?: string;
  naslov: string;
  zakaj: string;
  /** Kako modul vključimo v treninge tedna. */
  vkljucitev: string[];
  /** ID-ji treningov tega tedna (lib/treningi.ts). */
  treningi: string[];
  /** Merilo napredka ob koncu tedna. */
  merilo: string;
};

export const RAZVOJNI_CIKEL = {
  naslov: "Štiritedenski taktični razvojni cikel",
  obdobje: "11. 1. – 7. 2. 2027 (mezocikel 1 zimskih priprav)",
  logika:
    "Od posesti k napredovanju in nazaj: najprej struktura in posest (M2), nato sprejem med linijami (M1), nato reakcija po izgubi in obrambna organizacija (M3), na koncu vse skupaj v igri. Vsak teden ima en modul kot rdečo nit – ne nadomesti telesne priprave, ampak določi nogometni del treningov.",
  po: "Po ciklu: rezultati ocenjevanja v T4 določijo, kateri modul ponovimo z večjo zahtevnostjo v mezociklu 2 (od 8. 2.).",
};

export const razvojniCikel: TedenCikla[] = [
  {
    teden: "T1",
    datumi: "11.–17. 1.",
    modul: "pozicijska-igra-vertikalno",
    naslov: "Struktura in posest",
    zakaj: "Ponovni vstop po odmoru: veliko dotikov, osnovna razporeditev in rondo kot skupni jezik ekipe.",
    vkljucitev: [
      "Vsak trening: rondo iz M2 (osnovni 5v2 → pozicijski 4v4 + 3) kot del ogrevanja ali uvodni del.",
      "Sreda (vzdržljivost): igra v posesti po pravilih pozicijske igre 7v7 + 3 (točka prek centralnega jokerja).",
      "Pred tekmo (petek): samo osnovni rondo 5v2.",
    ],
    treningi: ["2027-01-11", "rezerva-2027-01-13", "2027-01-14", "rezerva-2027-01-15"],
    merilo: "Pozicijski rondo 4v4 + 3: vsaj 2 točki prek centralnega jokerja na serijo (A), 1 (B/C).",
  },
  {
    teden: "T2",
    datumi: "18.–24. 1.",
    modul: "med-linijami",
    naslov: "Sprejem med linijami",
    zakaj: "Ko struktura stoji, vezisti 6/8/10 iščejo prostor za vezno linijo nasprotnika in se pred sprejemom odločijo.",
    vkljucitev: [
      "Ponedeljek (moč in napetost): sprejem pod pritiskom – vaje 1–2 iz M1 (iskanje prostora, rondo 4v2 + 1 med linijami).",
      "Sreda: 6v4 + 2 in sektorska gradnja 1-4-3 do igralca med linijami (vaji 3–4 iz M1).",
      "Opazovalni list M1 (6 kriterijev) za 4 veziste v sredini igri.",
    ],
    treningi: ["2027-01-18", "2027-01-19", "2027-01-21", "2027-01-23"],
    merilo: "Opazovalni list M1: ≥ 60 % sprejemov med linijami z napredovanjem (obrat, odložitev tretjemu, podaja naprej).",
  },
  {
    teden: "T3",
    datumi: "25.–31. 1.",
    modul: "Protipritisk-obramba",
    naslov: "Tretji igralec in reakcija po izgubi",
    zakaj: "Več igre skozi sredino pomeni več izgub v sredini – ekipa se nauči, da je reakcija po izgubi del napada.",
    vkljucitev: [
      "Ponedeljek: tretji igralec pod pritiskom (M2) + 4v4 + 4 jokerji s protipritiskom (vloge 1–2–3 iz M3).",
      "Sreda: pozicijska igra s tretjim igralcem in pravilo 5 s protipritiska; ne uspe → umik v strukturo.",
      "Četrtek: prehodi 3v2 → 4v3 s protipritiskom (postaja A iz M3 v skrajšani obliki).",
    ],
    treningi: ["2027-01-25", "2027-01-26", "2027-01-28", "rezerva-2027-01-29"],
    merilo: "Osvojitve v 5 s po izgubi: ≥ 3 na 10 min igre; organiziran umik, ko prvi pritisk ne uspe.",
  },
  {
    teden: "T4",
    datumi: "1.–7. 2.",
    naslov: "Integracija in obrambna organizacija",
    zakaj: "Obrambna organizacija (pritisk – kritje – ravnotežje, zadnja linija) in povezava vseh treh modulov v igri z ocenjevanjem.",
    vkljucitev: [
      "Ponedeljek: pritisk – kritje, postaji B in C iz M3 (bočni kanal, zaprta/odprta žoga).",
      "Sreda: visok presing + integrirana igra (po vzoru treninga 9. 12.): rondo → med linijami → tretji igralec → igra z protipritiskom.",
      "Sobota: interna igra – ocena 7 principov (1–3) kot zaključek cikla.",
    ],
    treningi: ["2027-02-01", "2027-02-02", "2027-02-04", "2027-02-06"],
    merilo: "Ocena 7 principov (1 nezadostno · 2 v razvoju · 3 dobro): cilj povprečje ≥ 2, noben princip z oceno 1.",
  },
];

/** Teden cikla, v katerem je trening (za oznako na strani treninga). */
export function tedenCiklaZaTrening(id: string) {
  return razvojniCikel.find((t) => t.treningi.includes(id));
}
