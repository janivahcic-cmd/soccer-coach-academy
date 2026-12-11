// Tekmovalna aktivacija: podajanje z enim dotikom čez polje (štafeta podaj).
// Opisano s svojimi besedami in prilagojeno U-15 (A/B/C, MD-1).
import type { Diagram, Vaja } from "./treningi.ts";

const dStafeta: Diagram = {
  naslov: "Štafeta podaj z enim dotikom · 2 polji 14 × 4 m, na sredini cona 6 m (brez dotika)",
  sirina: 14,
  visina: 12,
  cone: [
    { x: 4, y: 1, s: 6, v: 4, oznaka: "cona (brez dotika)", poudarjena: true },
    { x: 4, y: 7, s: 6, v: 4, oznaka: "cona", poudarjena: true },
  ],
  stozci: [{ x: 4, y: 1 }, { x: 10, y: 1 }, { x: 4, y: 5 }, { x: 10, y: 5 }, { x: 4, y: 7 }, { x: 10, y: 7 }, { x: 4, y: 11 }, { x: 10, y: 11 }],
  zoge: [{ x: 3.2, y: 3.4 }],
  igralci: [
    { x: 2.6, y: 3, ekipa: "A", oznaka: "1" },
    { x: 1.4, y: 3, ekipa: "A", oznaka: "3" },
    { x: 0.4, y: 3, ekipa: "A", oznaka: "5" },
    { x: 11.4, y: 3, ekipa: "A", oznaka: "2" },
    { x: 12.6, y: 3, ekipa: "A", oznaka: "4" },
    { x: 2.6, y: 9, ekipa: "B" },
    { x: 1.4, y: 9, ekipa: "B" },
    { x: 0.4, y: 9, ekipa: "B" },
    { x: 11.4, y: 9, ekipa: "B" },
    { x: 12.6, y: 9, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 3.2, y: 3 }, do: { x: 10.8, y: 3 }, vrsta: "podaja", oznaka: "1 dotik" },
    { od: { x: 2.6, y: 3.8 }, do: { x: 13.4, y: 4.2 }, vrsta: "tek", oznaka: "na konec vrste" },
  ],
  legenda: [
    "Prvi poda na drugo stran in steče za žogo na konec nasprotne vrste; sprejemalec vrne z enim dotikom in tudi steče čez",
    "Žoge se v coni ne sme nihče dotakniti; glasno štejemo podaje",
    "Dve ekipi tekmujeta vzporedno – kdo ima več podaj v času ali prva doseže dogovorjeno število",
  ],
};

export const VAJA_STAFETA: Vaja = {
  st: 1,
  naslov: "Tekmovalna aktivacija: štafeta podaj z enim dotikom čez polje",
  del: "uvodni",
  zacetek: "0′",
  konec: "6′",
  cilj: "Kakovostna podaja po tleh z enim dotikom pod časovnim pritiskom; prebuditev in tekmovalnost brez velike obremenitve.",
  kognitivniCilj: "Ekipa sama najde ravnotežje med hitrostjo in natančnostjo (napaka = ponovno štetje).",
  zacetniPolozaji: "Dve polji (po ekipi) dolžine ~10 m, na sredini cona 6 m, ki se je žoga ne sme dotakniti iz igre (podaja čez cono). Na eni strani 3 igralci z žogo, na drugi 2.",
  vloge: "Podajalec, sprejemalec (vrne z enim dotikom), števec (en igralec vsake ekipe glasno šteje).",
  prostor: "2 × (14 × 4 m), razmak 2 m.",
  igralci: "Ekipe po 5 (pri 28: 5–6 ekip, tekmujejo v parih ali vse hkrati).",
  oprema: ["8 stožcev na par ekip", "1 žoga na ekipo + rezervne"],
  intervali: "4–6 krogov: 20 s (hitrost) ali 1–2 min (natančnost); odmor 30–45 s.",
  rotacije: "Po vsakem krogu nova ekipa nasproti; zmagovalci ostanejo.",
  potek: [
    "Prvi krog prosto (brez točk) – trener daje navodila samo v odmoru.",
    "Krog na čas: koliko podaj v 1 minuti.",
    "Krog na število: prva ekipa do 20 (ali 40) podaj; ob napaki štetje od začetka.",
  ],
  pravila: [
    "En dotik; podaja čez cono po tleh.",
    "Napaka (dva dotika, prepočasna žoga, žoga iz polja, poskakujoča žoga) = pri igri na čas krog izgubljen, pri igri na število štetje od začetka.",
    "Po podaji vsak steče na konec nasprotne vrste.",
  ],
  poudarki: [
    "Notranji del stopala, žoga po tleh (ne poskakuje).",
    "Stojna noga ob žogi, telo nad žogo, pogled na soigralca.",
    "Prvi dotik je hkrati podaja – pripravljen na prstih, preden žoga pride.",
  ],
  principi: ["N1", "N6"],
  progresija: ["Ožje polje ali daljša cona (težje).", "Krajši krog 20 s (poudarek hitrost).", "Podaja s šibkejšo nogo."],
  regresija: ["Širše polje, krajša cona.", "Dva dotika."],
  napake: [
    { napaka: "Žoga poskakuje, sprejemalec ne more z enim dotikom.", popravek: "»Gleženj trd, sredina žoge – po tleh.«" },
    { napaka: "Po podaji igralec stoji in gleda.", popravek: "»Podaj in steci – vrsta mora biti polna.«" },
  ],
  abc: {
    A: "Cona 8 m, šibkejša noga v vsakem drugem krogu.",
    B: "Cona 6 m, ena noga po izbiri.",
    C: "Cona 5 m, en krog z dvema dotikoma za ogrevanje.",
  },
  merila: ["≥ 25 podaj v 1 minuti brez napake (B).", "Brez poskakujočih podaj v zadnjem krogu."],
  povezavaSTekmo: "Hitra in čista podaja po tleh je osnova gradnje (N1) in igre z enim dotikom; na MD-1 prebudi brez utrujanja.",
  diagram: dStafeta,
};

export const UPORABA_STAFETE = "Petek (MD-1): 6 min po delu z žogo v ogrevanju (namesto ene postaje aktivacije). Torek/sreda: lahko kot tekmovalni uvod pred rondom. Število igralcev se prilagodi (3 ekipe po 4, 2 po 6 …).";
