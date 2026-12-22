// Nove vaje modulov 17, 18 in 19 (22. 12. 2026), vstavljene v program priprav 11. 1. – 13. 3.
// Vsaka vaja zamenja vajo, ki se v programu ponovi tudi drugje; minute, del treninga in tema dneva ostanejo.
// Kliče se za vsemi drugimi zamenjavami (lib/treningi.ts), zato je ne prepiše nobena kasnejša različica.
// Brez imen igralcev.
import type { Trening, Vaja } from "./treningi.ts";
import { modulRondi } from "./modul-rondi.ts";
import { modulSkeniranje } from "./modul-skeniranje.ts";
import { modulBlok } from "./modul-blok.ts";
import type { Modul } from "./moduli.ts";

type Vstavek = {
  id: string;
  /** Številka vaje v treningu, ki se zamenja. */
  st: number;
  /** Del naslova vaje, ki se zamenja (varovalo, da ne zamenjamo napačne vaje). */
  prej: string;
  modul: Modul;
  stModul: number;
  oznaka: string;
  sprememba?: Partial<Vaja>;
  opomba: string;
  /** Zamenjava v temi dneva [staro, novo]. */
  tema?: [string, string];
};

export const VSTAVKI_NOVE: Vstavek[] = [
  {
    id: "2027-01-22",
    tema: ["rondo vezne trojke", "rondo 5 + 2 proti 3 v peterokotniku"],
    st: 4,
    prej: "Pozicijski rondo",
    modul: modulRondi,
    stModul: 9,
    oznaka: "Modul 17, vaja 9",
    sprememba: {
      intervali: "4 × 3,5 min / 1 min (vključno s prehodom 20 min)",
      igralci: "28 igralcev: 2 skupini po 10 (5 + 2 proti 3) in 1 skupina po 8 (5 + 1 proti 2); vratarji s trenerjem vratarjev.",
    },
    opomba: "Vaja 4 je rondo 5 + 2 proti 3 v peterokotniku (prej pozicijski rondo vezne trojke, ki je že 13. 1.): igra skozi sredino in protipritisk 5 s.",
  },
  {
    id: "2027-01-27",
    tema: ["igra 7v7 s tretjim igralcem in prehodom v obrambo", "igra 6 proti 6 + 1 v štirih kvadratih s protipritiskom"],
    st: 4,
    prej: "Igra 7v7",
    modul: modulRondi,
    stModul: 10,
    oznaka: "Modul 17, vaja 10",
    sprememba: {
      intervali: "5 × 4 min / 1 min (vključno s prehodom 27 min)",
      progresija: ["Ekipa en dotik v kvadratu z žogo.", "Osvojitev v 5 s po izgubi = 1 točka (prehod v obrambo kot v temi dneva)."],
    },
    opomba: "Vaja 4 je igra 6 proti 6 + 1 v štirih kvadratih (prej igra 7v7 s tretjim igralcem, ki je že 18. 1.): zasedenost prostora, diagonalna podaja, protipritisk.",
  },
  {
    id: "2027-02-19",
    tema: ["zaključek, igra 7v7", "klic »SAM« ali »HRBET«, igra 7v7"],
    st: 3,
    prej: "Zaključek po kombinaciji",
    modul: modulSkeniranje,
    stModul: 6,
    oznaka: "Modul 18, vaja 6",
    sprememba: {
      intervali: "3 stopnje × 3,5 min / 0,5 min (vključno s prehodom 14 min); nizka intenzivnost (razbremenitev)",
      potek: [
        "1. stopnja – lutka za igralcem v sredini (»HRBET«) ali 3 m stran (»SAM«); trener jo premakne pred vsako ponovitvijo.",
        "2. stopnja – pasiven branilec sam izbere položaj; ne odvzema.",
        "3. stopnja – aktiven branilec le, če sta prvi dve zanesljivi; sicer ostani na 2. stopnji (teden razbremenitve).",
        "»SAM«: sprejem z oddaljeno nogo, obrat skozi vratca, podaja v nasprotno kolono.",
        "»HRBET«: povratna podaja z zunanjim delom stopala, podajalec z enim dotikom v globino na tretjega.",
      ],
    },
    opomba: "Vaja 3 je klic »SAM« ali »HRBET« z lutko in pasivnim branilcem (prej zaključek po kombinaciji, ki je še 5. 2., 17. 2., 11. 3.): odločitev pred sprejemom pri nizki obremenitvi.",
  },
  {
    id: "2027-02-22",
    tema: ["zavarovanje 3 + 1, 1v1", "zavarovanje 3 + 1, obramba v rombu"],
    st: 5,
    prej: "1v1 v kanalu",
    modul: modulBlok,
    stModul: 5,
    oznaka: "Modul 19, vaja 5",
    sprememba: {
      intervali: "3 × 2,5 min / 1 min (vključno s prehodom 12 min)",
      povezavaSTekmo: "Nadaljevanje teme dneva: po izgubi zapremo sredino – romb ožanja okoli igralca, ki vstopi med linije.",
    },
    opomba: "Vaja 5 je obramba v rombu proti jokerju (prej 1v1 v kanalu, ki je še 14. 1., 25. 1. in 8. 2.): zapiranje sredine, klic »MOJ«.",
  },
];

// Moduli prikažejo treninge, v katere so vstavljene njihove vaje.
for (const x of VSTAVKI_NOVE) {
  x.modul.povezaniTreningi = [...(x.modul.povezaniTreningi ?? []), { id: x.id, opis: `${x.oznaka} → ${x.opomba}` }];
}

/** Vstavi nove vaje v treninge priprav (kliče lib/treningi.ts na koncu zamenjav). */
export function vstaviNoveVaje(treningi: Trening[]) {
  for (const x of VSTAVKI_NOVE) {
    const t = treningi.find((k) => k.id === x.id);
    const i = t?.vaje.findIndex((v) => v.st === x.st) ?? -1;
    if (!t || i < 0) throw new Error(`Nove vaje: ni vaje ${x.st} v ${x.id}`);
    const stara = t.vaje[i];
    if (!stara.naslov.includes(x.prej)) throw new Error(`Nove vaje: ${x.id} vaja ${x.st} je »${stara.naslov}«, pričakovano »${x.prej}«`);
    const iz = x.modul.vaje?.find((v) => v.st === x.stModul);
    if (!iz) throw new Error(`Nove vaje: ni vaje ${x.stModul} v modulu ${x.modul.id}`);
    const kopija = structuredClone(iz);
    if (kopija.diagram) kopija.diagram.naslov = kopija.diagram.naslov.replace(/^Vaja \d+/, `Vaja ${stara.st}`);
    t.vaje[i] = {
      ...kopija,
      ...x.sprememba,
      st: stara.st,
      zacetek: stara.zacetek,
      konec: stara.konec,
      del: stara.del ?? iz.del,
      povezavaSTekmo: `${x.sprememba?.povezavaSTekmo ?? iz.povezavaSTekmo} ${x.oznaka} – vstavljena v program priprav.`,
    };
    if (x.tema) {
      if (!t.tema.includes(x.tema[0])) throw new Error(`Nove vaje: tema ${x.id} ne vsebuje »${x.tema[0]}«`);
      t.tema = t.tema.replace(x.tema[0], x.tema[1]);
    }
    t.posebnosti = [...(t.posebnosti ?? []), `${x.oznaka}: ${x.opomba}`];
  }
}
