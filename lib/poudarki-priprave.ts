// Razvojna poudarka (Priloga D) v zimskih pripravah: vsak teden en trening z zadnjo linijo (moč in napetost, MD-4 /
// trening 1) in en z vezno trojko (vzdržljivost, MD-3 / trening 2).
// Vaje so vzete iz razvojnih modulov (lib/modul-zadnja-linija.ts, lib/modul-vezna-trojka.ts) in prilagojene na
// 36 igralcev + 3 vratarje ter na minute obstoječega treninga. Kjer trening že vsebuje vsebino poudarka,
// dodamo le pravilo in poudarke (brez menjave vaje). Brez imen igralcev.
import type { Trening, Vaja } from "./treningi.ts";
import { modulZadnjaLinija } from "./modul-zadnja-linija.ts";
import { modulVeznaTrojka } from "./modul-vezna-trojka.ts";
import { modulZakljucek } from "./modul-zakljucek.ts";

type Poudarek = "zadnja-linija" | "vezna-trojka" | "zakljucek";

type Vnos = {
  poudarek: Poudarek;
  /** Številka vaje v treningu, ki se zamenja ali dopolni. */
  st: number;
  /** Vaja iz modula, ki nadomesti vajo treninga (minute ostanejo iz treninga). */
  izModula?: number;
  /** Prilagoditve vaje iz modula (36 igralcev, krajši čas). */
  prilagoditev?: Partial<Vaja>;
  /** Le dopolnitev obstoječe vaje (pravilo in poudarki). */
  dodajPravila?: string[];
  dodajPoudarke?: string[];
  opomba: string;
};

/** Nova tema treninga, kjer je glavna vaja zamenjana. */
const TEME: Record<string, string> = {
  "2027-01-13": "Vzdržljivost: intervalni tek po VIFT, pozicijski rondo vezne trojke, igra 1-4-3-3 na 2 gola",
  "2027-01-14": "Testi CMJ in šprint 30 m, osnovni program moči, 1v1 v kanalu (pokrivanje in odvzem)",
  "2027-01-18": "Moč in napetost: aktivacija zadnje linije (drža, koraki, izbijanje z glavo), program moči (stopnja 2), 3v3 + 1",
  "2027-01-25": "Moč in napetost: 1v1 v kanalu z drsnim startom, enonožna moč, 4v4 + 4 jokerji s protipritiskom",
  "2027-01-27": "Vzdržljivost: vezna trojka v fazi branjenja, gradnja proti pritisku s protipritiskom, igra 10v10",
  "2027-02-01": "Moč in napetost: izbijanje pred napadalcem z nogo in glavo, program moči (razvoj), 5v5 + 2 s presingom na sprožilec",
  "2027-02-08": "Moč in napetost: linija štirih (zaprta in odprta žoga), program moči (največji volumen), 5v5 + 2 s presingom",
  "2027-02-24": "Trenutek 1 – organizirani napad: vezna trojka v strukturi 3-5 (širina, globina, koridorji), gradnja od zadaj, igra 10v10"
};

const OZNAKA: Record<Poudarek, string> = {
  "zadnja-linija": "Poudarek 1 – zadnja linija",
  "vezna-trojka": "Poudarek 2 – vezna trojka 6-8-8",
  zakljucek: "Modul 8 – zaključek v realnih slikah",
};

const PRAVILO_TROJKA = "Gol po akciji, v kateri so sodelovali vsi trije vezisti (6, 8, 8), šteje dvojno.";
const POUDARKI_TROJKA = ["Trojka v trikotniku, nikoli v liniji.", "Širina in globina: en vezist med linijami, eden pod žogo."];

export const poudarkiPriprave: Record<string, Vnos[]> = {
  // T1
  "2027-01-13": [
    {
      poudarek: "vezna-trojka",
      st: 3,
      izModula: 2,
      prilagoditev: {
        igralci: "36 v 3 mrežah po 12: trojka + 4 zunanji proti 3, 2 čakata in po seriji zamenjata branilca; vratarji s trenerjem vratarjev.",
        prostor: "3 mreže 24 × 20 m.",
        intervali: "5 × 3 min, 45 s odmora (T1: brez tekmovanja v točkah prvi 2 seriji); vključno z 2 min prehoda.",
      },
      opomba: "Vaja 3 je pozicijski rondo vezne trojke iz razvojnega modula (prej pozicijska igra 6v6 + 4).",
    },
  ],
  "2027-01-14": [
    {
      poudarek: "zadnja-linija",
      st: 4,
      izModula: 2,
      prilagoditev: {
        naslov: "1v1 v kanalu: pokrivanje, usmerjanje in odvzem (T1 – brez drsnega starta)",
        igralci: "36 v 9 kanalih po 4 (napadalec, branilec, 2 čakata); vratarji s trenerjem vratarjev.",
        prostor: "9 kanalov 20 × 10 m (lahko na progah testa šprinta).",
        intervali: "3 serije × 2,5 min, 1 min odmora; akcija največ 6 s. T1: brez drsnega starta.",
      },
      opomba: "Vaja 4 je 1v1 v kanalu (pokrivanje, usmerjanje, odvzem) – v T1 brez drsnega starta.",
    },
  ],
  // T2
  "2027-01-18": [
    {
      poudarek: "zadnja-linija",
      st: 2,
      izModula: 1,
      prilagoditev: {
        igralci: "36 v 9 kanalih po 4; vratarji s trenerjem vratarjev (izhodi pri predložkih).",
        prostor: "9 kanalov 20 × 10 m.",
        intervali: "4 min obrambni koraki (zrcaljenje partnerja) + 4 min odvzem v hoji in teku + 4 min izbijanje z glavo (2 × 5 na igralca).",
      },
      opomba: "Vaja 2 je aktivacija zadnje linije: obrambna drža, koraki, izbijanje z glavo (10 udarcev z glavo na igralca).",
    },
  ],
  "2027-01-20": [
    {
      poudarek: "vezna-trojka",
      st: 4,
      dodajPravila: ["Vezna trojka gradi v trikotniku: 6 pod žogo, 8 v polprostorih na različni višini; podaja skozi linijo šteje točko."],
      dodajPoudarke: POUDARKI_TROJKA,
      opomba: "Sektorska gradnja 1-4-3: dodano pravilo trikotnika in višine vezistov.",
    },
  ],
  // T3
  "2027-01-25": [
    {
      poudarek: "zadnja-linija",
      st: 2,
      izModula: 2,
      prilagoditev: {
        igralci: "36 v 9 kanalih po 4 (napadalec, branilec, 2 čakata); vratarji s trenerjem vratarjev.",
        prostor: "9 kanalov 20 × 10 m.",
        intervali: "4 serije × 2,5 min, 30 s odmora; akcija največ 6 s; drsni start le od strani, v žogo, 2 ponovitvi na igralca na koncu.",
      },
      opomba: "Vaja 2 je 1v1 v kanalu z drsnim startom na koncu (prej tretji igralec Y).",
    },
  ],
  "2027-01-27": [
    {
      poudarek: "vezna-trojka",
      st: 2,
      izModula: 3,
      prilagoditev: {
        igralci: "2 polji po 18: 8 + vratar proti 7, 3 v rotaciji (menjava po vsaki seriji); tretji vratar menja po 2 serijah.",
        prostor: "2 polji 32 × 30 m; cona med linijami označena.",
        intervali: "5 × 3 min, 45 s odmora; vključno z 2 min prehoda.",
      },
      opomba: "Vaja 2 je vezna trojka v fazi branjenja – zapiranje sredine (prej pozicijska igra 5v5 + 2).",
    },
  ],
  // T4
  "2027-02-01": [
    {
      poudarek: "zadnja-linija",
      st: 2,
      izModula: 3,
      prilagoditev: {
        igralci: "3 polja po 12: 3 + vratar proti 3, podajalci in rotacija; vsak vratar v svojem polju.",
        prostor: "3 polja 32 × 30 m (ali 2 polji + postaja pritisk–kritje 1v1); koridorja za predložek 16 × 6 m.",
        intervali: "3 × 3 min, 30 s menjave; akcija vsakih ~25 s; največ 6 udarcev z glavo na igralca.",
      },
      opomba: "Vaja 2 je izbijanje pred napadalcem z nogo in glavo (predložki in prodorne podaje).",
    },
  ],
  "2027-02-03": [
    {
      poudarek: "vezna-trojka",
      st: 4,
      dodajPravila: [PRAVILO_TROJKA],
      dodajPoudarke: POUDARKI_TROJKA,
      opomba: "Igra 10v10: gol po akciji vseh treh vezistov šteje dvojno.",
    },
  ],
  // T5
  "2027-02-08": [
    {
      poudarek: "zadnja-linija",
      st: 2,
      izModula: 4,
      prilagoditev: {
        igralci: "2 polji po 18: 4 + vratar + 8 proti 6; tretji vratar menja po 2 serijah.",
        prostor: "2 polji 32 × 30 m; pas »višina linije« 6 m označen s stožci.",
        intervali: "3 × 3 min, 45 s odmora.",
      },
      opomba: "Vaja 2 je linija štirih: zaprta in odprta žoga, pritisk–kritje–ravnotežje (prej 3v2 v sektorju).",
    },
  ],
  "2027-02-10": [
    {
      poudarek: "vezna-trojka",
      st: 4,
      dodajPravila: [PRAVILO_TROJKA],
      dodajPoudarke: POUDARKI_TROJKA,
      opomba: "Igra 11v11: gol po akciji vseh treh vezistov šteje dvojno.",
    },
  ],
  // T7
  "2027-02-22": [
    {
      poudarek: "zadnja-linija",
      st: 4,
      dodajPravila: ["Zadnja linija v fazi napadanja: 2 centralna + 6 vedno za žogo (3 + 1), bočni branilec na strani žoge se ne vključi hkrati s krilom."],
      dodajPoudarke: ["Postavitev obrambne linije v fazi napadanja.", "Ob izgubi: najbližji pritisk, linija stopi naprej ali umik skupaj."],
      opomba: "Igra 9v9: postavitev zadnje linije v fazi napadanja (3 + 1).",
    },
  ],
  "2027-02-24": [
    {
      poudarek: "vezna-trojka",
      st: 2,
      izModula: 4,
      prilagoditev: {
        igralci: "2 polji po 18: 8v6 + vratar, 4 v rotaciji (menjava po vsaki seriji).",
        prostor: "2 polji 32 × 30 m; polprostora označena.",
        intervali: "4 × 3,5 min, 45 s odmora; vključno z 2 min prehoda.",
      },
      opomba: "Vaja 2 je 8v6 – vezna trojka v strukturi 3-5: širina, globina in pet koridorjev.",
    },
  ],
  // T8
  "2027-03-01": [
    {
      poudarek: "zadnja-linija",
      st: 2,
      dodajPravila: ["Klici zadnje linije: »GOR« (zaprta žoga), »DOL« (odprta žoga), »SKUPAJ« – linija se premika kot celota."],
      dodajPoudarke: ["Zaprta / odprta žoga.", "Pritisk – kritje – ravnotežje."],
      opomba: "Obrambna linija + 6: dodani klici zaprte in odprte žoge.",
    },
  ],
  "2027-03-03": [
    {
      poudarek: "vezna-trojka",
      st: 2,
      dodajPravila: [PRAVILO_TROJKA],
      dodajPoudarke: POUDARKI_TROJKA,
      opomba: "Igra 8v8 + 2: gol po akciji vseh treh vezistov šteje dvojno.",
    },
  ],
  // Modul 8 – zaključek v realnih slikah: kratki zaključki MD-2 (vaja 4) zamenjani z vajo 2 ali 3 iz modula.
  "2027-01-28": [
    {
      poudarek: "zakljucek",
      st: 4,
      izModula: 3,
      prilagoditev: {
        intervali: "3 serije × 3 min, 20 s odmora; akcija največ 8 s.",
        potek: [
          "Serija 1: krilo začne neoviran, 2 branilca aktivna.",
          "Serija 2: bočni s prekrivanjem (2v1 na robu).",
          "Serija 3: tretji branilec iz ozadja po 3 s.",
        ],
      },
      opomba: "Vaja 4: predložek proti branilcem s 3 conami (prej krilo 1v1 + predložek brez branilcev v kazenskem prostoru).",
    },
  ],
  "2027-02-05": [
    {
      poudarek: "zakljucek",
      st: 4,
      izModula: 2,
      prilagoditev: {
        intervali: "3 serije × 3 min, 20 s odmora; akcija največ 6 s.",
        potek: [
          "Serija 1: drugi branilec pasiven – 9 izbira med obratom in tretjim igralcem.",
          "Serija 2: oba branilca aktivna, 3 proti 2 + vratar.",
          "Serija 3: po osvojitvi branilca 4 s za podajo podajalcu (prehod).",
        ],
      },
      opomba: "Vaja 4: zaključek po prehodu – 9 s hrbtom proti golu, obrat / tretji igralec / vtek (prej 2v1 in 3v2).",
    },
  ],
  "2027-02-11": [
    {
      poudarek: "zakljucek",
      st: 4,
      izModula: 3,
      prilagoditev: {
        intervali: "3 serije × 3 min, 20 s odmora; akcija največ 7 s (progresija od 28. 1.).",
        potek: [
          "Serija 1: 4 proti 2 + vratar, krilo največ 3 dotike.",
          "Serija 2: tretji branilec po 2 s.",
          "Serija 3: 4 proti 3 od začetka; po zaključku branilci 6 s za prehod.",
        ],
      },
      opomba: "Vaja 4: predložek proti branilcem, progresija (tretji branilec, 7 s).",
    },
  ],
  "2027-02-25": [
    {
      poudarek: "zakljucek",
      st: 4,
      izModula: 2,
      prilagoditev: {
        igralci: "36 v 3 postajah po 12: 2 vala po 3 napadalce, 2 para branilcev, 2 podajalca; 3 vratarji.",
        intervali: "3 serije × 3 min, 20 s odmora; akcija največ 5 s (progresija od 5. 2.).",
        potek: [
          "Serija 1: oba branilca aktivna, branilec začne 2 m za 9.",
          "Serija 2: gol s prvim dotikom = 3.",
          "Serija 3: po osvojitvi branilca 4 s za podajo podajalcu (prehod).",
        ],
      },
      opomba: "Vaja 4: zaključek po prehodu, progresija (5 s, pritisk že ob podaji).",
    },
  ],
};

// Razvojna modula prikažeta treninge priprav, v katerih se pojavita.
for (const [id, vnosi] of Object.entries(poudarkiPriprave)) {
  for (const p of vnosi) {
    const m = p.poudarek === "zadnja-linija" ? modulZadnjaLinija : p.poudarek === "zakljucek" ? modulZakljucek : modulVeznaTrojka;
    m.povezaniTreningi = [...(m.povezaniTreningi ?? []), { id, opis: p.opomba }];
  }
}

/** Uporabi poudarke na seznamu treningov (kliče lib/treningi.ts). */
export function uporabiPoudarke(treningi: Trening[]) {
  const moduli: Record<Poudarek, Vaja[]> = {
    "zadnja-linija": modulZadnjaLinija.vaje ?? [],
    "vezna-trojka": modulVeznaTrojka.vaje ?? [],
    zakljucek: modulZakljucek.vaje ?? [],
  };
  for (const t of treningi) {
    const vnosi = poudarkiPriprave[t.id];
    if (!vnosi) continue;
    for (const p of vnosi) {
      const i = t.vaje.findIndex((v) => v.st === p.st);
      if (i < 0) continue;
      const stara = t.vaje[i];
      if (p.izModula) {
        const iz = moduli[p.poudarek].find((v) => v.st === p.izModula);
        if (!iz) continue;
        const kopija = structuredClone(iz);
        if (kopija.diagram) {
          kopija.diagram.naslov = kopija.diagram.naslov.replace(/^Vaja \d+/, `Vaja ${stara.st}`).replace("od 7 kanalov", "od 9 kanalov");
        }
        t.vaje[i] = {
          ...kopija,
          ...p.prilagoditev,
          st: stara.st,
          zacetek: stara.zacetek,
          konec: stara.konec,
          del: stara.del ?? iz.del,
          rotacije: p.prilagoditev?.rotacije ?? iz.rotacije,
        };
      } else {
        stara.pravila = [...stara.pravila, ...(p.dodajPravila ?? [])];
        stara.poudarki = [...stara.poudarki, ...(p.dodajPoudarke ?? [])];
      }
      t.posebnosti = [...t.posebnosti, `${OZNAKA[p.poudarek]}: ${p.opomba}`];
    }
    const oznake = [...new Set(vnosi.map((p) => OZNAKA[p.poudarek]))];
    if (!t.tema.includes("Poudarek")) t.tema = `${TEME[t.id] ?? t.tema} · ${oznake.join(" · ")}`;
  }
}
