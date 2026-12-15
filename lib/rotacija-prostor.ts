// Ustvarjanje prostora z rotacijo trikotnika na strani žoge (osmica/desetka – devetka – bočni).
// Lastno besedilo, lasten diagram in vaja za U-15. Brez imen igralcev in virov.
import type { Diagram, Vaja } from "./treningi.ts";

export const ROT_IDEJA =
  "Posest sama ne odloča – odloča prostor, ki ga s posestjo ustvarimo. Prostor nastane, ko naš igralec s tekom izvleče svojega branilca iz položaja, drugi pa v pravem trenutku napade izpraznjeno mesto. Ključ ni en tek, ampak trije igralci, ki se premaknejo skupaj in vedo, kdo vleče, kdo napade in kdo drži širino.";

export const ROT_VLOGE: { kdo: string; kaj: string; zakaj: string }[] = [
  {
    kdo: "Vezist (8 ali 10)",
    kaj: "Se spusti proti žogi ali izstopi iz polprostora.",
    zakaj: "Njegov pokrivalec mu sledi – prostor med linijama, kjer je stal, se izprazni.",
  },
  {
    kdo: "Napadalec (9)",
    kaj: "Pride kratko ali teče za hrbet centralnega branilca – izbere po položaju branilca.",
    zakaj: "Centralni branilec mora izbrati: sledi mu iz linije ali ga spusti. V obeh primerih nastane luknja ali prost igralec.",
  },
  {
    kdo: "Bočni branilec (2 ali 3)",
    kaj: "Gre naprej: zunanji tek mimo krila (2 proti 1 na krilu) ali notranji tek v izpraznjen kanal.",
    zakaj: "Pride kot dodaten igralec, ki ga nihče nima v pokrivanju.",
  },
];

export const ROT_PRAVILA: [string, string][] = [
  ["Eden vleče, drugi napade.", "Ko se en igralec premakne proti žogi, mora drugi teči v prostor, ki ga je izpraznil – sicer je bil tek zaman."],
  ["Eden v notranjost, drugi v širino.", "Ko krilo ali bočni teče noter, drugi ostane na črti. Tako ostane odprt koridor za podajo."],
  ["Prisili branilca, da se odloči.", "Tek mora branilca postaviti pred izbiro (slediti ali ostati). Podaja gre v luknjo, ki jo pusti njegova odločitev."],
  ["Prostor z malo časa zmaga.", "Ko prostor nastane, ga ni dolgo: sprejem v smeri igre in odločitev v 1–2 dotikih."],
  ["Rotiraj skupaj.", "Ko se premakne en del trikotnika, se premakneta tudi druga dva – blok nasprotnika se mora premakniti, struktura ekipe pa ostane."],
];

export const ROT_VZORCI: { ime: string; potek: string; znak: string }[] = [
  {
    ime: "Vzorec 1 · vezist sproži",
    potek: "10 se spusti in potegne pokrivalca s seboj; 9 se pomakne v izpraznjen prostor med linijama in sprejme obrnjen.",
    znak: "Pokrivalec sledi vezistu več kot 5 m.",
  },
  {
    ime: "Vzorec 2 · napadalec tempira",
    potek: "9 pride kratko in izvleče centralnega branilca iz linije; v luknjo za njim teče 10 ali krilo, podaja gre v prostor.",
    znak: "Centralni branilec stopi iz linije za devetko.",
  },
  {
    ime: "Vzorec 3 · bočni daje širino",
    potek: "Krilo se pomakne v polprostor in vzame bočnega branilca nasprotnika; 2 pride pozno v širino (2 proti 1 na krilu) ali pozno preklopi notranji kanal.",
    znak: "Bočni branilec nasprotnika sledi krilu noter.",
  },
];

export const ROT_U15: string[] = [
  "Najprej en vzorec na teden; ko ga igralci prepoznajo sami, dodaj drugega. Trije vzorci hkrati so za U-15 preveč.",
  "Vprašanje po akciji namesto razlage: »Kdo je vlekel? Kdo je napadel prostor?«",
  "Bočni gre naprej le, ko 6 in centralni branilec pokrivata prostor za njim (zaščita ob izgubi).",
  "Merilo ni število tekov, ampak število podaj v prostor, ki ga je izpraznil soigralec.",
  "Primerno za MD-3 in MD-2 (srednja do visoka intenzivnost); na MD-1 le hoja skozi vzorec.",
];

export const ROT_UPORABA =
  "V pripravah: T5–T7 kot igralna oblika (raven B → A), ko izhod iz cone 1 že deluje. Pomladi proti nasprotniku, ki brani s 4 v liniji in osebno pokriva naše vezne igralce.";

const dRotacija: Diagram = {
  naslov: "Polovica igrišča ~50 × 45 m · 7 modrih proti 6 rdečim + vratar · 2 mala gola na sredini za protinapad",
  sirina: 54,
  visina: 49,
  cone: [{ x: 2, y: 2, s: 50, v: 45 }],
  goli: [
    { x: 52, y: 24.5, navpicen: true, velikost: 6 },
    { x: 2, y: 12, navpicen: true, velikost: 2 },
    { x: 2, y: 37, navpicen: true, velikost: 2 },
  ],
  zoge: [{ x: 16.4, y: 23.3 }],
  igralci: [
    { x: 8, y: 30, ekipa: "A", oznaka: "5" },
    { x: 15, y: 22, ekipa: "A", oznaka: "6" },
    { x: 26, y: 13, ekipa: "A", oznaka: "8" },
    { x: 29, y: 31, ekipa: "A", oznaka: "10" },
    { x: 40, y: 24, ekipa: "A", oznaka: "9" },
    { x: 18, y: 42, ekipa: "A", oznaka: "2" },
    { x: 37, y: 44, ekipa: "A", oznaka: "7" },
    { x: 50, y: 24.5, ekipa: "GK" },
    { x: 44, y: 10, ekipa: "B" },
    { x: 44, y: 20, ekipa: "B" },
    { x: 44, y: 29, ekipa: "B" },
    { x: 44, y: 39, ekipa: "B" },
    { x: 32, y: 17, ekipa: "B" },
    { x: 32, y: 34, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 28.4, y: 31.8 }, do: { x: 24, y: 37 }, vrsta: "tek", oznaka: "10 se spusti" },
    { od: { x: 39.4, y: 25 }, do: { x: 34, y: 30 }, vrsta: "tek", oznaka: "9 v prostor" },
    { od: { x: 18.8, y: 42.4 }, do: { x: 41, y: 35 }, vrsta: "tek", oznaka: "2 v luknjo" },
    { od: { x: 17, y: 22.4 }, do: { x: 33.4, y: 29.2 }, vrsta: "podaja" },
  ],
  legenda: [
    "Modri napadajo velik gol (desno). Rdeči: 4 branilci + 2 vezna, ki osebno pokrivata 8 in 10",
    "Vzorec 1: 6 ima žogo; 10 se spusti in potegne pokrivalca → 9 sprejme v izpraznjenem prostoru → 2 napade luknjo med bočnim in centralnim branilcem",
    "Rdeči po osvojitvi napadajo 2 mala gola na sredinski črti (8 s)",
  ],
};

export const VAJA_ROTACIJA: Vaja = {
  st: 1,
  naslov: "Rotacija trikotnika: eden vleče, drugi napade prostor",
  del: "glavni",
  zacetek: "0′",
  konec: "22′",
  cilj: "Ustvariti in izkoristiti prostor s sinhroniziranim gibanjem vezista, napadalca in bočnega branilca na strani žoge.",
  kognitivniCilj: "Pred podajo prepoznati, kateri branilec je zapustil položaj, in podati v prostor, ki ga je izpraznil – ne igralcu, ki je vlekel.",
  zacetniPolozaji: "Akcija se začne pri centralnem branilcu (5) ali šestici; rdeči v obrambni liniji 4 in z dvema veznima, ki pokrivata 8 in 10.",
  vloge: "Vlečni igralec (10 ali 9), napadalec prostora (9, 10 ali 2), igralec širine (7 ali 2). 6 in 5 varujeta za žogo.",
  prostor: "Polovica igrišča ~50 × 45 m, velik gol z vratarjem, 2 mala gola na sredinski črti.",
  igralci: "2 polji: na vsakem 7 modrih (5, 6, 8, 10, 9, 2, 7) proti 4 branilcem + 2 veznima + vratar (14). Ostalih 8: rondo 6 proti 2 ob strani, menjava po seriji. Tretji vratar s trenerjem vratarjev.",
  oprema: ["2 velika gola", "4 mali goli", "Majice v 2 barvah", "Žoge pri začetnem igralcu"],
  intervali: "4 serije × 4 min, 1,5 min odmora s kratko korekcijo.",
  rotacije: "Po 2 serijah modri in rdeči zamenjajo vlogi; rondo skupina vstopi po vsaki seriji namesto ene četverice.",
  potek: [
    "Trener pred serijo določi vzorec (1, 2 ali 3); v zadnji seriji igralci vzorec izberejo sami.",
    "Akcija se začne s podajo 5 ali 6; vlečni igralec se premakne, ko ima soigralec žogo in pogled naprej.",
    "Podaja gre v izpraznjen prostor ali igralcu, ki ga je napadel; sledi zaključek na velik gol.",
    "Ob izgubi rdeči napadajo mala gola (8 s), modri takoj protipritisk.",
  ],
  pravila: [
    "Gol po podaji v prostor, ki ga je izpraznil soigralec = 2 točki; ostali goli = 1.",
    "Rdeča vezna osebno pokrivata 8 in 10 (to ustvari vlečni učinek).",
    "Največ 2 dotika na sredini igrišča (pod pritiskom brez driblinga).",
  ],
  poudarki: [
    "»Eden vleče, drugi napade!«",
    "»Eden noter, drugi na črto« – koridor ostane odprt.",
    "»Kdo je zapustil položaj?« – pogled pred podajo.",
  ],
  principi: ["N2", "N3", "N4", "N5", "N6"],
  progresija: ["Rdeči branijo consko (brez osebnega pokrivanja) – iskanje vrzeli med conami.", "Dodaj rdečega tretjega veznega (6 proti 7 → 7 proti 7)."],
  regresija: ["Rdeči le 3 branilci in 1 vezni.", "Najprej 2 min hoje skozi vzorec brez nasprotnika."],
  napake: [
    { napaka: "Vsi trije tečejo hkrati proti žogi – prostor ostane zaprt.", popravek: "Dogovor: eden vleče, drugi čaka in napade šele, ko branilec sledi." },
    { napaka: "Podaja gre vlečnemu igralcu namesto v prostor.", popravek: "Po akciji vprašaj, kdo je bil prost za njim; nagradi podajo v prostor z 2 točkama." },
  ],
  abc: {
    A: "Brez določenega vzorca – igralci sami izberejo rotacijo; 2 dotika povsod.",
    B: "Trener določi vzorec, rdeči igrajo polno.",
    C: "En vzorec vso vajo, rdeči na pol hitrosti prvi 2 seriji.",
  },
  merila: ["Podaje v izpraznjen prostor na serijo (cilj ≥ 3 na polje).", "Zaključki po rotaciji / vsi napadi.", "Izgube žoge med rotacijo (cilj: manj kot podaj v prostor)."],
  povezavaSTekmo: "Proti ekipi, ki osebno pokriva naše vezne, isti trikotnik na strani žoge ustvari prostor med linijami in za bočnim branilcem.",
  diagram: dRotacija,
};
