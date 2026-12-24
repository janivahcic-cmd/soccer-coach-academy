// Modul 12 (usmerjena igra proti golu) v pomladnih sredah MD-3.
// Ena vaja modula zamenja drugo vajo srede (15 min); tema tedna, ogrevanje, velike igre in iztek ostanejo.
// Vaje modula so za 2 polji 32 × 30 m, zato delujejo na 65 × 30 m ali na večjem igrišču.
// Termini se potrjujejo tedensko. Brez imen igralcev.
import { dmId } from "./revidirani-datumi.ts";
import type { Trening, Vaja } from "./treningi.ts";
import { VAJE_PROTI_GOLU } from "./modul-proti-golu.ts";

type Vstavek = { id: string; vaja: number; kazalnik: string; sprememba?: Partial<Vaja> };

const VSTAVKI: Vstavek[] = [
  { id: "2027-03-17", vaja: 2, kazalnik: "kombinacije s tretjim, ki prebijejo linijo (cilj ≥ 8)" },
  { id: "2027-03-24", vaja: 5, kazalnik: "obrati in podaje naprej iz sredine (cilj ≥ 15)" },
  { id: "2027-03-31", vaja: 4, kazalnik: "protinapadi s strelom po osvojitvi (cilj ≥ 5) in zavarovane posesti, ko je bila pot zaprta", sprememba: { intervali: "3 × 4 min / 1 min" } },
  { id: "2027-04-07", vaja: 1, kazalnik: "napadi 2 : 1 in 3 : 2 – vsaj polovica s strelom v 6 s", sprememba: { intervali: "3 × 4 min / 1 min" } },
  {
    id: "2027-04-14",
    vaja: 6,
    kazalnik: "napredovanje prek prostega igralca (cilj ≥ 10)",
    sprememba: {
      naslov: "Bočna in globinska prosta – širina in globina",
      prostor: "2 polji 32 × 30 m: polje A 4 mali goli (bočna prosta), polje B cone globine 3 m na končnih črtah (globinska prosta)",
      igralci: "Na vsakem polju 14: A 4 proti 4 + 2 bočna prosta + 4 v menjavi, B 5 proti 5 + 2 globinska prosta + 2 v menjavi = 28; 3 vratarji s trenerjem vratarjev",
      intervali: "2 × 6 min / 1 min – po 7 min skupini zamenjata polji",
      izvedba: [
        "Polje A: 4 proti 4 + 2 bočna prosta ob dolgih črtah na 4 male gole (vaja 6 modula 12).",
        "Polje B: 5 proti 5 + 2 globinska prosta v conah globine na končnih črtah (vaja 7 modula 12).",
        "Na A gol prek prostega = 2; na B podaja v globino = 1, z vtekom in vrnitvijo naprej = 2.",
        "Po 6 min 1 min odmora in skupini zamenjata polji.",
        "Vprašanje med odmorom: »Kje je bila širina, kje globina?«",
      ],
    },
  },
  { id: "2027-04-21", vaja: 3, kazalnik: "protinapadi s strelom po osvojitvi (cilj ≥ 5) in menjave smeri", sprememba: { intervali: "3 × 4 min / 1 min" } },
  { id: "2027-05-05", vaja: 8, kazalnik: "vseh 8 kazalnikov lista »Štetje na tekmi«", sprememba: { intervali: "3 × 4 min / 1 min", prostor: "65 × 30 m ali polovica igrišča, 2 velika gola, srednja tretjina označena" } },
];

const dm = (id: string) => `${dmId(id)}`;
const plus = (id: string, d: number) => {
  const x = new Date(`${id}T12:00:00Z`);
  x.setUTCDate(x.getUTCDate() + d);
  return x.toISOString().slice(0, 10);
};

export function vstaviProtiGolu(treningi: Trening[]) {
  for (const x of VSTAVKI) {
    const t = treningi.find((t) => t.id === x.id);
    const i = t?.vaje.findIndex((v) => v.st === 2) ?? -1;
    if (!t || i < 0) throw new Error(`Usmerjena igra: ni vaje 2 v ${x.id}`);
    const stara = t.vaje[i];
    const m = VAJE_PROTI_GOLU.find((v) => v.st === x.vaja)!;
    const tekma = dm(plus(x.id, 3));
    t.vaje[i] = {
      ...m,
      ...x.sprememba,
      st: stara.st,
      zacetek: stara.zacetek,
      konec: stara.konec,
      del: stara.del,
      naslov: `Usmerjena igra · ${x.sprememba?.naslov ?? m.naslov}`,
      merila: [...(m.merila ?? []), `Na tekmi ${tekma}: štej ${x.kazalnik} (Modul 12 → Štetje na tekmi).`],
      povezavaSTekmo: `${m.povezavaSTekmo} Modul 12, vaja ${x.vaja} – vstavljena v temo tedna.`,
    };
    t.tema = `${t.tema} · usmerjena igra`;
    t.posebnosti = [...(t.posebnosti ?? []), `Vaja 2 je iz Modula 12 (usmerjena igra proti golu). Termin se potrdi tedensko – če se trening premakne, gre vaja z njim.`];
    // Preverba v naslednjem torku MD-4 (če trening obstaja).
    const tor = treningi.find((k) => k.id === plus(x.id, 6));
    if (tor) tor.posebnosti = [...(tor.posebnosti ?? []), `Preverba usmerjene igre (2 min v ogrevanju): ali smo na tekmi ${tekma} dosegli cilj – ${x.kazalnik}?`];
  }
}
