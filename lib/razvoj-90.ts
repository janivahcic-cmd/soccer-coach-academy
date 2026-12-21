// Razvojni program posameznika: 90-dnevni načrt (od začetka priprav 11. 1. 2027), mesečni profil šestih področij,
// pasti pri ocenjevanju potenciala in pet vprašanj, na katera moramo za vsakega igralca znati odgovoriti.
// Trenerjevo gradivo, predelano v naš format in vezano na obstoječa orodja sistema. Brez imen igralcev.

export const PROFIL_PODROCJA: { koda: string; naslov: string; kaj: string }[] = [
  { koda: "TEH", naslov: "Tehnika", kaj: "Podaja, sprejem, vodenje, 1 proti 1" },
  { koda: "TAK", naslov: "Taktika", kaj: "Postavljanje, odkrivanje, izraba prostora" },
  { koda: "KOG", naslov: "Kognicija", kaj: "Skeniranje, odločanje, predvidevanje" },
  { koda: "MOT", naslov: "Motorika", kaj: "Hitrost, koordinacija, moč, vzdržljivost" },
  { koda: "PSI", naslov: "Psihosocialno", kaj: "Odgovornost, zbranost, sodelovanje" },
  { koda: "MOD", naslov: "Model igre", kaj: "Razume in izvaja zahteve 1-4-3-3 na svojem položaju" },
];

export const OKOLISCINE = {
  zrelost: ["zgodaj zrel", "povprečno", "pozno zrel", "v rastnem sunku"],
  polozaj: ["vratar", "centralni branilec", "bočni branilec", "6", "8 / 10", "krilo", "9"],
};

export const PASTI_OCENE: { past: string; namesto: string }[] = [
  { past: "Telesno močnejši avtomatično dobi boljšo oceno.", namesto: "Oceni odločitev in tehniko ločeno od telesa; zapiši zrelost ob vsaki oceni." },
  { past: "Današnji rezultat odloči o dolgoročnem potencialu.", namesto: "Glej trend zadnjih 3 mesecev, ne en posnetek." },
  { past: "Igralca ocenimo samo na enem položaju.", namesto: "Vsaj enkrat na mesec ga opazuj tudi na drugem položaju ali v drugi vlogi." },
  { past: "Ena slaba tekma pokvari celotno oceno.", namesto: "Ocena = vsaj 3 opazovanja (trening, trening, tekma)." },
  { past: "Prezgodaj odpišemo igralca, ki se razvija počasneje.", namesto: "Pozno zrel ali v rastnem sunku → oznaka v profilu in ponovna ocena čez 3 mesece." },
];

export const PET_VPRASANJ = [
  "Kaj igralec trenutno obvlada?",
  "Kje ima največjo razvojno potrebo?",
  "Kaj konkretno trenira za to potrebo (vaja, vloga, naloga)?",
  "S čim merimo napredek (merilo, ki se ponovi)?",
  "Ali se napredek vidi na tekmi?",
];

export const NACRT_90: {
  dni: string;
  od: string;
  do: string;
  naslov: string;
  naloge: { kaj: string; kje?: { href: string; oznaka: string } }[];
  izhod: string;
}[] = [
  {
    dni: "1.–30. dan",
    od: "2027-01-11",
    do: "2027-02-09",
    naslov: "Izhodišče: kdo je kje",
    naloge: [
      { kaj: "Začetne meritve na T1 (šprint, vodenje, skok, vzdržljivost, višina za rast).", kje: { href: "/treningi/2027-01-11", oznaka: "T1 · 11. 1." } },
      { kaj: "Video: 2 tekmi ali 2 igralni obliki na igralca, 10 sprejemov za skeniranje.", kje: { href: "/video", oznaka: "Video studio" } },
      { kaj: "Prvi mesečni profil 6 področij za vseh 31 (spodaj) z oznako zrelosti in položaja." },
      { kaj: "Za vsakega 1 glavna razvojna potreba – prvi IDP zapis z dokazom.", kje: { href: "/razvoj#rz-zapisi", oznaka: "IDP zapisi" } },
    ],
    izhod: "31 profilov, 31 glavnih potreb z dokazom.",
  },
  {
    dni: "31.–60. dan",
    od: "2027-02-10",
    do: "2027-03-11",
    naslov: "Ciljno delo: potreba → naloga",
    naloge: [
      { kaj: "Individualni cilj z merilom za vsakega (isto merilo kot na začetku).", kje: { href: "/razvoj#rz-zapisi", oznaka: "IDP zapisi" } },
      { kaj: "Pozicijske naloge v isti igri (ista igra, različna naloga).", kje: { href: "/razvoj#rz-naloge", oznaka: "Naloge v igri" } },
      { kaj: "Odločanje: učni cikel 6 treningov (24. 2. – 10. 3.) z oceno po številki.", kje: { href: "/moduli#ucni-cikel-6", oznaka: "Modul 11" } },
      { kaj: "Drugi mesečni profil (sredi februarja) – primerjava s prvim." },
      { kaj: "Ponovitev testov (1. 3. in 4. 3.).", kje: { href: "/treningi/2027-03-01", oznaka: "1. 3." } },
    ],
    izhod: "Vsak igralec ima cilj, nalogo in eno ponovljeno meritev.",
  },
  {
    dni: "61.–90. dan",
    od: "2027-03-12",
    do: "2027-04-10",
    naslov: "Preverba v tekmovanju",
    naloge: [
      { kaj: "Analiza prvih prvenstvenih tekem (od 13. 3.) – kazalniki po igralcu.", kje: { href: "/analiza-tekme", oznaka: "Analiza tekme" } },
      { kaj: "Tretji mesečni profil in primerjava 1. → 3. meseca (trend, ne posnetek)." },
      { kaj: "Četrtletni pregled z igralcem: 5 vprašanj (spodaj), video, nov cilj." },
      { kaj: "Nove meritve rasti v aprilu; pozno zreli in igralci v rastnem sunku – ponovna ocena čez 3 mesece." },
    ],
    izhod: "Za vsakega 5 odgovorov in nov razvojni načrt za april–junij.",
  },
];
