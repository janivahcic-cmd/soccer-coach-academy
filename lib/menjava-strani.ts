// Menjava strani: igra 6 proti 5 na dva poševna mala gola – potegni na eno stran, zaključi na drugi.
// Lastno besedilo in lastni diagram. Brez imen igralcev in virov.
// Smer napada: levo → desno; desna stran igrišča je spodaj (2, 4 in 7 spodaj).
import type { Diagram, Vaja } from "./treningi.ts";

export const MS_IDEJA =
  "Ko nasprotnik zapre stran z žogo, je najhitrejša pot do gola na drugi strani. Menjava strani ima dva dela: najprej nasprotnika namerno potegnemo na eno stran (kratke podaje, vodenje, dva igralca pri žogi), nato žogo v 1–2 podajah prenesemo na drugo stran – neposredno z dolgo diagonalo ali prek šestice in centralnega. Bistvo ni podaja sama, ampak trenutek: menjamo, ko se je blok premaknil, in igralec na drugi strani je že obrnjen naprej.";

export const MS_ODLOCITEV: { ce: string; potem: string }[] = [
  { ce: "Blok je na naši strani, na drugi strani je igralec sam", potem: "Neposredna menjava – dolga diagonala v prostor pred njega." },
  { ce: "Dolga podaja ni varna (napadalec zapira diagonalo)", potem: "»Sredina!« – prek šestice; ali »Okrog!« – prek centralnega/vratarja." },
  { ce: "Blok se ni premaknil", potem: "Ne menjaj – še ena kratka podaja ali vodenje, da ga potegneš." },
  { ce: "Žoga je na drugi strani", potem: "Hitro naprej v 1–2 dotikih, preden se blok prestavi – zaključek v 6 s." },
];

const d: Diagram = {
  naslov: "Polje 50 × 46 m · 6 proti 5 · 2 poševna mala gola na desni, 3 vratca na levi za protinapad",
  sirina: 54,
  visina: 50,
  cone: [
    { x: 2, y: 2, s: 50, v: 23, oznaka: "zgornja stran" },
    { x: 2, y: 25, s: 50, v: 23, oznaka: "spodnja stran" },
  ],
  goli: [
    { x: 52, y: 8, navpicen: true, velikost: 3 },
    { x: 52, y: 42, navpicen: true, velikost: 3 },
  ],
  stozci: [
    { x: 2, y: 11 }, { x: 2, y: 15 },
    { x: 2, y: 23 }, { x: 2, y: 27 },
    { x: 2, y: 35 }, { x: 2, y: 39 },
  ],
  zoge: [{ x: 15.4, y: 8.6 }],
  igralci: [
    { x: 14, y: 8, ekipa: "A", oznaka: "3" },
    { x: 23, y: 14, ekipa: "A", oznaka: "8" },
    { x: 15, y: 24, ekipa: "A", oznaka: "6" },
    { x: 29, y: 31, ekipa: "A", oznaka: "10" },
    { x: 16, y: 42, ekipa: "A", oznaka: "2" },
    { x: 38, y: 24, ekipa: "A", oznaka: "9" },
    { x: 30, y: 9, ekipa: "B" },
    { x: 33, y: 16, ekipa: "B" },
    { x: 26, y: 20, ekipa: "B" },
    { x: 42, y: 15, ekipa: "B" },
    { x: 40, y: 29, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 15.4, y: 8.4 }, do: { x: 22, y: 13.2 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 22, y: 14.8 }, do: { x: 16, y: 23 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 15.4, y: 25.2 }, do: { x: 16, y: 40.8 }, vrsta: "podaja", oznaka: "3 menjava" },
    { od: { x: 17.2, y: 42 }, do: { x: 38, y: 42 }, vrsta: "vodenje" },
    { od: { x: 29.8, y: 32 }, do: { x: 44, y: 38 }, vrsta: "tek", oznaka: "10" },
    { od: { x: 39, y: 41.8 }, do: { x: 51.4, y: 42 }, vrsta: "podaja", oznaka: "zaključek" },
  ],
  legenda: [
    "Modri potegnejo blok na zgornjo stran (3–8), nato prek šestice (»Sredina!«) menjajo na spodnjo stran k bočnemu 2, ki je visoko in sam.",
    "2 vodi v prostor, 10 vteče; zaključek v spodnji mali gol. Rdeči po osvojitvi vodijo skozi enega od 3 vratc na levi.",
  ],
};

export const VAJA_MS: Vaja = {
  st: 1,
  naslov: "Igra 6 proti 5 na dva poševna mala gola – potegni na eno stran, zaključi na drugi",
  del: "glavni",
  zacetek: "0′",
  konec: "22′",
  cilj: "Nasprotnikov blok namerno potegniti na eno stran, nato žogo v 1–2 podajah prenesti na drugo stran in zaključiti, preden se blok prestavi.",
  kognitivniCilj: "Igralci prepoznajo, kdaj se je blok premaknil (4–5 rdečih na eni strani), in kdo je na drugi strani prost; podajalec izbere neposredno ali prek šestice.",
  zacetniPolozaji: "Modri: 3, 8, 6, 10, 2, 9 – bočna široko, 9 spredaj. Rdeči: blok 5 v sredini. Trener z žogami ob levi končni črti.",
  vloge: "Modri: 3 ali 2 in 8 potegneta blok, 6 menja, bočni na drugi strani visoko in širok, 9 in 10 napadata prostor pred golom. Rdeči: premik bloka in po osvojitvi protinapad skozi vratca.",
  prostor: "Polje 50 × 46 m, razdeljeno po dolžini na dve strani; 2 mala gola v desnih kotih obrnjena poševno proti sredini, 3 vratca (4 m) na levi končni črti.",
  igralci: "2 polji: na vsakem 6 modrih proti 5 rdečim + 1 čaka (menjava vsake 2 min) = 24. Preostalih 12 + vratarji: postaja (gor – nazaj – skozi), menjava po 2 serijah.",
  oprema: ["4 mali goli", "12 stožcev za vratca", "Stožci za polja in sredinsko črto po dolžini", "Majice", "Žoge pri trenerjih"],
  intervali: "4 × 4 min, 1 min 30 s odmora.",
  rotacije: "Po vsaki seriji 2 modra in 2 rdeča zamenjata vlogi; po 2 serijah menjava s postajo.",
  potek: [
    "Trener poda modrim; ti s kratkimi podajami potegnejo blok na eno stran.",
    "Ko so 4–5 rdečih na eni strani: menjava – dolga diagonala ali prek šestice (»Sredina!«).",
    "Igralec na drugi strani (bočni, krilo) napade prostor; 9 in 10 vtečeta – zaključek v 6 s po menjavi.",
    "Rdeči po osvojitvi: vodenje skozi eno od 3 vratc na levi.",
    "Trener po seriji: »Kdaj je bil blok premaknjen – in ali smo menjali takrat?«",
  ],
  pravila: [
    "Gol po menjavi strani (žoga je prečkala sredinsko črto po dolžini v zadnjih 3 podajah) = 2.",
    "Gol brez menjave = 1.",
    "Gol v 6 s po menjavi = +1.",
    "Rdeči: vodenje skozi vratca = 1.",
  ],
  poudarki: [
    "»Potegni, nato menjaj!« – menjava ni prva rešitev, ampak druga.",
    "Bočni na drugi strani: »Visoko in široko – obrnjen naprej, preden pride žoga.«",
    "»Sredina!« / »Okrog!« – ko dolga diagonala ni varna.",
  ],
  principi: ["N4", "N5", "N6"],
  progresija: ["6 proti 6 (dodaten rdeči).", "Modri 2 dotika na strani žoge."],
  regresija: ["6 proti 4.", "Zaključek v 10 s po menjavi."],
  napake: [
    { napaka: "Menjava takoj, blok se še ni premaknil – na drugi strani ni prostora.", popravek: "Še 1–2 podaji na isti strani, dokler blok ne pride." },
    { napaka: "Igralec na drugi strani sprejme s hrbtom – blok se medtem prestavi.", popravek: "Pred podajo se obrni naprej; sprejem v prostor." },
  ],
  abc: {
    A: "6 proti 6, 2 dotika na strani žoge.",
    B: "Osnovna pravila.",
    C: "6 proti 4, zaključek v 10 s.",
  },
  merila: ["Goli po menjavi strani ≥ 2 na serijo.", "Menjave v pravem trenutku (blok premaknjen) ≥ 3/4."],
  povezavaSTekmo: "Proti nasprotniku, ki zapre stran z žogo: potegni ga na eno stran in zaključi na drugi.",
  diagram: d,
};

export const MS_NACRT: { kdaj: string; namen: string }[] = [
  { kdaj: "Priprave T5–T7 (MD-3)", namen: "Po menjavi prek šestice (tekmovalna vaja) – zdaj z zaključkom in protinapadom." },
  { kdaj: "Pomlad, MD-4 / MD-3", namen: "Proti nasprotniku, ki brani v ozkem bloku in zapira stran z žogo." },
];
