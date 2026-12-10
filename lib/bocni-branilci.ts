// Sodobna vloga bočnega branilca – povzeto s svojimi besedami po analizi
// mednarodnega mladinskega turnirja U-17 (2026) in preneseno na naš model igre
// (1-4-3-3, N5/N7/N8, PN1–PN2, PO1) ter na U-15.
import type { Diagram } from "./treningi.ts";

export const BB_UVOD =
  "Bočni branilec ni več igralec, ki brani in občasno preteče po zunanji strani. Na najvišji mladinski ravni se iz globine pridruži napadu z namenom: teče notranje (med bočnim in središčnim branilcem nasprotnika), zunanje ali po osvojitvi sam prodre. Vrednost bočnega ne merimo samo s predložki in asistencami, ampak s prostorom in možnostmi, ki jih s tekom ustvari soigralcem.";

/** Kaj se je spremenilo (primerjava zadnjih dveh let na turnirju U-17). */
export const BB_OPAZANJA: { naslov: string; opis: string }[] = [
  { naslov: "Višje in širše", opis: "Brez žoge bočni stoji višje in širše, da lahko teče navznoter – iz obrambne linije odide prej." },
  { naslov: "Namen, ne podpora", opis: "Teki v zadnji tretjini se začnejo z višjega izhodišča; bočni hoče biti v akciji (sprejem, zaključek), ne samo »za podporo«." },
  { naslov: "Notranji tek +34 %", opis: "Notranjih tekov (skozi notranji koridor) je bilo za 34 % več kot leto prej; zunanjih tekov enako. Oba ostaneta – izbira je odvisna od situacije." },
  { naslov: "Hitrost iz globine", opis: "Bočni preteče soigralca z žogo z bistveno višjo hitrostjo (≈ 15 km/h hitreje), ko je žoga na njegovi strani že čez prvo tretjino." },
  { naslov: "Ekipe, ki ga vključijo, so uspešne", opis: "6 od 8 četrtfinalistov je bočne branilce neposredno vključevalo v akcije do strela (izjema je ekipa s krilnimi branilci); trije polfinalisti so jih uporabljali aktivno." },
  { naslov: "Ni enega recepta", opis: "Od 26 ekip, ki so igrale oba turnirja, je 12 povečalo število sprejemov bočnih v zadnji tretjini, 14 zmanjšalo. Način je odvisen od igralcev in zamisli trenerja – trend ni pravilo za vse." },
];

export type BBVzorec = {
  id: string;
  naslov: string;
  sprozilec: string;
  kako: string[];
  ustvari: string;
  napake: string[];
  kode: string[];
  diagram: Diagram;
};

const dNotranji: Diagram = {
  naslov: "Notranji tek bočnega branilca (desna stran, napad v desno)",
  sirina: 40,
  visina: 30,
  cone: [{ x: 18, y: 6, s: 22, v: 6, oznaka: "notranji koridor", poudarjena: true }],
  goli: [{ x: 40, y: 15, navpicen: true, velikost: 6 }],
  stozci: [{ x: 0, y: 0 }, { x: 40, y: 0 }, { x: 0, y: 30 }, { x: 40, y: 30 }],
  zoge: [{ x: 24.6, y: 3.6 }],
  igralci: [
    { x: 39, y: 15, ekipa: "GK" },
    { x: 9, y: 5, ekipa: "A", oznaka: "2" },
    { x: 24, y: 3, ekipa: "A", oznaka: "7" },
    { x: 29, y: 14, ekipa: "A", oznaka: "9" },
    { x: 16, y: 11, ekipa: "A", oznaka: "8" },
    { x: 27.5, y: 4.5, ekipa: "B" },
    { x: 32, y: 11, ekipa: "B" },
    { x: 32, y: 19, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 9.6, y: 5.6 }, do: { x: 34, y: 9 }, vrsta: "tek" },
    { od: { x: 29, y: 14 }, do: { x: 31, y: 16.5 }, vrsta: "tek" },
    { od: { x: 24.8, y: 4 }, do: { x: 33.4, y: 8.6 }, vrsta: "podaja" },
  ],
  legenda: [
    "2 je podal na krilo 7 in takoj nadaljuje tek iz globine skozi notranji koridor",
    "Nasprotnikov bočni mora napasti 7, središčnega branilca veže 9 – med njima nastane prostor",
    "7 poda v tek; 2 prebije obrambno linijo in zaključi ali poda nizko pred gol",
  ],
};

const dZunanji: Diagram = {
  naslov: "Zunanji tek bočnega branilca (krilo vodi navznoter)",
  sirina: 40,
  visina: 30,
  goli: [{ x: 40, y: 15, navpicen: true, velikost: 6 }],
  stozci: [{ x: 0, y: 0 }, { x: 40, y: 0 }, { x: 0, y: 30 }, { x: 40, y: 30 }],
  zoge: [{ x: 24.6, y: 4.6 }],
  igralci: [
    { x: 39, y: 15, ekipa: "GK" },
    { x: 10, y: 3, ekipa: "A", oznaka: "3" },
    { x: 24, y: 4, ekipa: "A", oznaka: "11" },
    { x: 28, y: 15, ekipa: "A", oznaka: "9" },
    { x: 22, y: 21, ekipa: "A", oznaka: "7" },
    { x: 28, y: 6, ekipa: "B" },
    { x: 32, y: 12, ekipa: "B" },
    { x: 32, y: 19, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 24.6, y: 4.8 }, do: { x: 28.5, y: 10 }, vrsta: "vodenje" },
    { od: { x: 10.6, y: 2.6 }, do: { x: 34, y: 2 }, vrsta: "tek", oznaka: "zunanji tek" },
    { od: { x: 28.5, y: 10 }, do: { x: 33.6, y: 2.6 }, vrsta: "podaja" },
    { od: { x: 34, y: 2.4 }, do: { x: 36.5, y: 17 }, vrsta: "podaja", oznaka: "1. dotik" },
    { od: { x: 28, y: 15 }, do: { x: 36, y: 16.5 }, vrsta: "tek" },
  ],
  legenda: [
    "3 se odloči zgodaj in teče iz globine, še preden krilo 11 dobi žogo",
    "11 vodi navznoter in potegne nasprotnikovega bočnega s seboj – zunaj nastane premoč",
    "3 sprejme za linijo in poda pred gol s prvim dotikom; 9 in 7 napadeta prvo in drugo vratnico",
  ],
};

const dPrehod: Diagram = {
  naslov: "Obramba → napad: bočni prestreže in prodre v prazen prostor",
  sirina: 40,
  visina: 30,
  goli: [{ x: 40, y: 15, navpicen: true, velikost: 6 }],
  stozci: [{ x: 0, y: 0 }, { x: 40, y: 0 }, { x: 0, y: 30 }, { x: 40, y: 30 }],
  zoge: [{ x: 9.4, y: 5.6 }],
  igralci: [
    { x: 39, y: 15, ekipa: "GK" },
    { x: 8, y: 7, ekipa: "A", oznaka: "2" },
    { x: 22, y: 13, ekipa: "A", oznaka: "9" },
    { x: 20, y: 24, ekipa: "A", oznaka: "11" },
    { x: 3, y: 13, ekipa: "B" },
    { x: 12, y: 3, ekipa: "B" },
    { x: 20, y: 2.5, ekipa: "B", oznaka: "BB" },
    { x: 34, y: 11, ekipa: "B" },
    { x: 31, y: 19, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 3.6, y: 12.4 }, do: { x: 9, y: 6 }, vrsta: "podaja", oznaka: "prestreženo" },
    { od: { x: 9.6, y: 6.2 }, do: { x: 29, y: 8 }, vrsta: "vodenje", oznaka: "prodor" },
    { od: { x: 29.4, y: 8.6 }, do: { x: 36.5, y: 21 }, vrsta: "podaja" },
    { od: { x: 20, y: 24 }, do: { x: 36, y: 22 }, vrsta: "tek", oznaka: "druga vratnica" },
    { od: { x: 22, y: 13 }, do: { x: 34, y: 14 }, vrsta: "tek" },
  ],
  legenda: [
    "2 bere podajo na krilo, pravočasno stopi pred napadalca in prestreže",
    "Nasprotnikov bočni (BB) je bil visoko – za njim je prazen prostor, 2 brez oklevanja vodi naprej",
    "Nizka podaja čez vratarjev prostor; 11 zaključi na drugi vratnici, 9 na prvi",
  ],
};

export const BB_VZORCI: BBVzorec[] = [
  {
    id: "notranji",
    naslov: "Notranji tek (skozi notranji koridor)",
    sprozilec: "Krilo dobi žogo široko, nasprotnikov bočni ga napade, naš 9 veže središčnega branilca.",
    kako: [
      "Takoj ob osvojitvi se premakne naprej in ponudi kot za prvo podajo naprej.",
      "Poda na krilo in ne obstane – nadaljuje tek med bočnim in središčnim branilcem.",
      "Tek diagonalno navznoter, s polno hitrostjo, tako da sprejme za linijo.",
    ],
    ustvari: "Središčni branilec mora izbrati: ostane pri 9 ali pokrije bočnega. Vsaka izbira odpre prostor.",
    napake: ["Po podaji obstane in gleda.", "Teče v isti prostor kot 8 ali 9 (dva igralca v enem koridorju)."],
    kode: ["N5", "N7", "N8", "N4"],
    diagram: dNotranji,
  },
  {
    id: "zunanji",
    naslov: "Zunanji tek (za krilom)",
    sprozilec: "Krilo vodi navznoter in potegne nasprotnikovega bočnega s seboj; zunaj ostane prazen pas.",
    kako: [
      "Odločitev zgodaj – tek se začne, preden krilo sprejme žogo.",
      "Tek iz globine z namenom (sprejem in predložek), ne samo za odvračanje.",
      "Sprejem za linijo in predložek ali nizka podaja s prvim dotikom.",
    ],
    ustvari: "Premoč 2 proti 1 na krilu; nasprotnikov bočni ne more kriti obeh.",
    napake: ["Tek prepozno – krilo že izgubi žogo.", "Predložek »na slepo« brez pogleda na vratnici."],
    kode: ["N5", "N7", "N8"],
    diagram: dZunanji,
  },
  {
    id: "prehod",
    naslov: "Obramba → napad (prestrezanje in prodor)",
    sprozilec: "Podaja na nasprotnikovo krilo je počasna ali predvidljiva; nasprotnikov bočni je visoko.",
    kako: [
      "Pravilen obrambni položaj: vidi žogo in krilo, razdalja za prestrezanje.",
      "Prestreže pred napadalcem – ne čaka sprejema.",
      "Brez oklevanja vodi v prostor za nasprotnikovim bočnim, nato nizka podaja pred gol.",
    ],
    ustvari: "Napad v trenutku, ko nasprotnik še ni organiziran – njegov bočni je izven položaja.",
    napake: ["Po osvojitvi prva podaja nazaj, čeprav je pred njim prazen prostor.", "Prestrezanje »na srečo« – če ne dobi žoge, je krilo prosto (zato samo z varovanjem)."],
    kode: ["O5", "PN1", "PN2"],
    diagram: dPrehod,
  },
];

/** Kdaj kateri tek – odločitev bočnega. */
export const BB_ODLOCITVE: [string, string][] = [
  ["Nasprotnikov bočni napade naše krilo, ki je široko", "notranji tek"],
  ["Krilo vodi ali se obrne navznoter", "zunanji tek"],
  ["Pred bočnim je prazen prostor po osvojitvi", "vodenje naprej (prodor)"],
  ["Drugi bočni je že v napadu ali 6 ni za žogo", "ostani – zavaruj (3 + 1 za žogo)"],
  ["Krilo je pod pritiskom in nima časa", "ponudi se za podajo nazaj / v stran, tek pozneje"],
];

/** Prenos na naš model igre in U-15. */
export const BB_U15: string[] = [
  "Pravilo zavarovanja: ko en bočni gre v napad, drugi ostane v liniji s središčnima branilcema, 6 pred njimi (3 + 1). Nikoli oba bočna hkrati brez dogovora.",
  "Bočni preteče največ – pri U-15 spremljaj število šprintov (teki iz globine) in pri igralcih v hitri rasti razporedi obremenitev (menjave, vloge).",
  "Vrednotenje: štej teke, ki vežejo nasprotnika (notranji/zunanji), sprejeme v zadnji tretjini in pravočasna zavarovanja – ne samo predložkov in asistenc.",
  "Ni enega načina: izberi poudarek po igralcu (hiter in močan v 1v1 → zunanji tek; dober v kombinaciji in zaključku → notranji tek).",
  "Najprej obramba: bočni je najprej dober branilec (O1–O5, 1v1 od strani, drsni start samo od strani); napad gradimo na tem.",
  "Povezava z globino: notranji tek je ena od oblik teka za linijo – isti pogoji (podajalec brez pritiska, tek pred linijo, prostor za linijo).",
];

export type BBVaja = { naslov: string; organizacija: string; pravila: string[]; poudarki: string[]; napredovanje: string[]; kode: string[]; kdaj: string };

export const BB_VAJE: BBVaja[] = [
  {
    naslov: "1 · Notranji ali zunanji? 4 proti 3 + vratar na krilu",
    organizacija: "Polovica 40 × 30 m z velikim golom, notranji koridor označen s stožci. Modri: bočni (začne na 10 m od sredinske), krilo, 9, 8. Rdeči: bočni, 2 središčna + vratar. Trener poda bočnemu ali 8.",
    pravila: [
      "Rdeči bočni se po signalu trenerja odloči: napade krilo (→ notranji tek) ali ostane notri (→ krilo navznoter, zunanji tek).",
      "Gol po sprejemu bočnega za linijo = 2, drug gol = 1.",
      "Napad ≤ 10 s; rdeči po osvojitvi zaključijo na 2 mala gola na sredinski črti.",
    ],
    poudarki: ["Bočni po podaji ne obstane.", "Odločitev pred sprejemom krila – bere nasprotnikovega bočnega.", "Tek s polno hitrostjo, sprejem za linijo."],
    napredovanje: ["Rdeči dobijo 6, ki lovi bočnega (zaostajalec).", "Obe krili hkrati – drugi bočni mora ostati (zavarovanje)."],
    kode: ["N5", "N7", "N8"],
    kdaj: "MD-3 glavni del (3–4 × 3 min) ali MD-4 krajše",
  },
  {
    naslov: "2 · Bočni iz globine: igra 7 proti 6 + vratar z zavarovanjem",
    organizacija: "65 × 30 m (polovica igrišča po dolžini), velik gol in 2 mala gola na drugi strani. Modri 7 (2 središčna, 2 bočna, 6, 8, 9) napadajo velik gol, rdeči 6 + vratar branijo in protinapadajo na mala gola.",
    pravila: [
      "Gol po sprejemu bočnega v zadnji tretjini = 2.",
      "V trenutku sprejema bočnega v napadu morajo biti za žogo vsaj 3 + 1 (sicer gol ne šteje).",
      "Po izgubi ima rdeča ekipa 8 s za protinapad na mala gola.",
    ],
    poudarki: ["En gre, drugi ostane.", "Tek iz globine s pravim časom (ko je žoga čez prvo tretjino na njegovi strani).", "Po izgubi bočni takoj nazaj ali pritisk (O1)."],
    napredovanje: ["Rdeči dobijo sedmega (7 proti 7).", "Bočni sme v napad samo po podaji naprej (ne po vodenju)."],
    kode: ["N5", "PO1", "PN1", "O1"],
    kdaj: "MD-3 (2 × 6 min) ali igra na koncu MD-4",
  },
  {
    naslov: "3 · Prestrezanje in prodor bočnega: 2 proti 2 → 3 proti 2",
    organizacija: "Pas 40 × 20 m ob stranski črti. Rdeči (središčni + krilo) gradita, naš bočni in krilo branita. Ob osvojitvi vstopita 9 in drugo krilo, napad na velik gol z vratarjem.",
    pravila: [
      "Rdeči morajo podati na krilo v 6 s.",
      "Bočni, ki prestreže in v 8 s ustvari strel, prinese 2 točki.",
      "Prestrezanje šteje samo, če je krilo varovano (drugi branilec diagonalno za njim).",
    ],
    poudarki: ["Položaj: vidi žogo in krilo hkrati.", "Prestrezi pred napadalcem – ne po sprejemu.", "Po osvojitvi prvi pogled naprej, nato vodenje v prazen prostor."],
    napredovanje: ["Rdeči smejo igrati tudi nazaj in čez sredino.", "Zaključek v 6 s."],
    kode: ["O5", "PN1", "PN2"],
    kdaj: "MD-4 dvoboji in prehodi (3 × 3 min)",
  },
];
