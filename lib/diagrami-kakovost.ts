// Dopolnitve iz Centra kakovosti: diagrami postavitve in progresije/regresije za vaje, ki jih še niso imele.
// Lastni diagrami (smer napada modrih: levo → desno, pri prekinitvah gol zgoraj). Brez imen igralcev.
import type { Diagram, DiagramIgralec, DiagramPuscica, Vaja } from "./treningi.ts";
import { dKotNapad, dKotObramba } from "./treningi-model-igre.ts";

type Goli = "velika" | "mala1" | "mala2" | "brez";

/** Postavitev ekipe po linijah: [branilci, vezni, napadalci …] – brez vratarja. */
function postavi(w: number, h: number, linije: number[], ekipa: "A" | "B"): DiagramIgralec[] {
  // Modri: linije od lastnega gola (levo) naprej. Rdeči: v vrzelih med modrimi linijami (napadalci rdečih pred našimi branilci).
  const out: DiagramIgralec[] = [];
  const n = linije.length;
  const korak = n > 1 ? 0.5 / (n - 1) : 0.25;
  linije.forEach((k, i) => {
    const fx = ekipa === "A" ? 0.15 + korak * i : 0.15 + korak * (n - 1 - i + 0.5);
    for (let j = 0; j < k; j++) {
      const y = (h * (j + 1)) / (k + 1) + (ekipa === "B" ? h * 0.035 : 0);
      out.push({ x: Math.round(fx * w * 10) / 10, y: Math.round(Math.min(h - 1, y) * 10) / 10, ekipa });
    }
  });
  return out;
}

function igra(o: {
  naslov: string;
  w: number;
  h: number;
  a: number[];
  b?: number[];
  goli: Goli;
  gk?: boolean;
  jokerjiStran?: number;
  jokerjiGlob?: number;
  cone?: Diagram["cone"];
  legenda: string[];
}): Diagram {
  const { w, h } = o;
  const goli: NonNullable<Diagram["goli"]> = [];
  if (o.goli === "velika") goli.push({ x: 0, y: h / 2, navpicen: true, velikost: Math.min(7.32, h / 5) }, { x: w, y: h / 2, navpicen: true, velikost: Math.min(7.32, h / 5) });
  if (o.goli === "mala1") goli.push({ x: 0, y: h / 2, navpicen: true, velikost: 2 }, { x: w, y: h / 2, navpicen: true, velikost: 2 });
  if (o.goli === "mala2")
    for (const x of [0, w]) goli.push({ x, y: h * 0.27, navpicen: true, velikost: 2 }, { x, y: h * 0.73, navpicen: true, velikost: 2 });
  const A = postavi(w, h, o.a, "A");
  const B = postavi(w, h, o.b ?? o.a, "B");
  const igralci: DiagramIgralec[] = [...A, ...B];
  if (o.gk) igralci.push({ x: 1.2, y: h / 2, ekipa: "GK" }, { x: w - 1.2, y: h / 2, ekipa: "GK" });
  for (let i = 0; i < (o.jokerjiStran ?? 0); i++) igralci.push({ x: w * 0.62, y: i % 2 ? h - 0.6 : 0.6, ekipa: "N", oznaka: "J" });
  for (let i = 0; i < (o.jokerjiGlob ?? 0); i++) igralci.push({ x: i % 2 ? w - 0.6 : 0.6, y: h / 2, ekipa: "N", oznaka: "J" });
  // Žoga pri srednjem igralcu modrih; podaja naprej in tek v prostor.
  const vezni = A.filter((p) => p.x > 0.3 * w && p.x < 0.5 * w);
  const nos = vezni[0] ?? A[Math.floor(A.length / 2)];
  const spredaj = A.filter((p) => p.x > nos.x + 0.08 * w).sort((p, q) => q.x - p.x);
  const puscice: DiagramPuscica[] = [];
  if (spredaj[0]) puscice.push({ od: { x: nos.x + 0.6, y: nos.y }, do: { x: spredaj[0].x - 0.8, y: spredaj[0].y }, vrsta: "podaja", oznaka: "1" });
  if (spredaj[1]) puscice.push({ od: { x: spredaj[1].x, y: spredaj[1].y }, do: { x: Math.min(w - 3, spredaj[1].x + 0.15 * w), y: (spredaj[1].y + h / 2) / 2 }, vrsta: "tek" });
  return { naslov: o.naslov, sirina: w, visina: h, cone: o.cone, goli, zoge: [{ x: nos.x + 0.6, y: nos.y + 0.6 }], igralci, puscice, legenda: o.legenda };
}

function rondo(naslov: string, s: number, nA: number, nB: number, legenda: string[], cilj = false): Diagram {
  const igralci: DiagramIgralec[] = [];
  const obod = 4 * s;
  for (let i = 0; i < nA; i++) {
    const d = ((i + 0.5) * obod) / nA;
    const [x, y] = d < s ? [d, 0.4] : d < 2 * s ? [s - 0.4, d - s] : d < 3 * s ? [3 * s - d, s - 0.4] : [0.4, 4 * s - d];
    igralci.push({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, ekipa: "A" });
  }
  const sredina = [[s * 0.42, s * 0.45], [s * 0.6, s * 0.58], [s * 0.5, s * 0.3]];
  for (let i = 0; i < nB; i++) igralci.push({ x: sredina[i][0], y: sredina[i][1], ekipa: "B" });
  const a0 = igralci[0], a1 = igralci[1], a3 = igralci[Math.min(3, nA - 1)];
  return {
    naslov,
    sirina: s,
    visina: s,
    cone: [{ x: 0, y: 0, s, v: s }, ...(cilj ? [{ x: s - 1.5, y: 0, s: 1.5, v: s, oznaka: "ciljna stranica", poudarjena: true }] : [])],
    stozci: [{ x: 0, y: 0 }, { x: s, y: 0 }, { x: 0, y: s }, { x: s, y: s }],
    zoge: [{ x: a0.x + 0.5, y: a0.y + 0.5 }],
    igralci,
    puscice: [
      { od: { x: a0.x, y: a0.y + 0.4 }, do: { x: a1.x - 0.4, y: a1.y + 0.4 }, vrsta: "podaja", oznaka: "1" },
      { od: { x: a1.x - 0.3, y: a1.y + 0.6 }, do: { x: a3.x - 0.6, y: a3.y }, vrsta: "podaja", oznaka: "2" },
    ],
    legenda,
  };
}

const dFinta: Diagram = {
  naslov: "Telesna finta 1v1 na dvoja vrata – eden od 7 prostorov (16 × 15 m)",
  sirina: 16,
  visina: 15,
  cone: [{ x: 0, y: 0, s: 16, v: 15 }],
  goli: [
    { x: 16, y: 3.5, navpicen: true, velikost: 3 },
    { x: 16, y: 11.5, navpicen: true, velikost: 3 },
    { x: 0, y: 7.5, navpicen: true, velikost: 3 },
  ],
  zoge: [{ x: 2.4, y: 5.6 }],
  igralci: [
    { x: 1.4, y: 11.5, ekipa: "B", oznaka: "B" },
    { x: 2, y: 5, ekipa: "A", oznaka: "N" },
    { x: 0.6, y: 13.8, ekipa: "B" },
    { x: 0.6, y: 1.4, ekipa: "A" },
  ],
  puscice: [
    { od: { x: 1.6, y: 10.8 }, do: { x: 2.2, y: 6 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 2, y: 11.2 }, do: { x: 7.5, y: 8 }, vrsta: "tek", oznaka: "napade" },
    { od: { x: 2.8, y: 5.4 }, do: { x: 8.5, y: 6.2 }, vrsta: "vodenje", oznaka: "finta" },
    { od: { x: 8.8, y: 6.6 }, do: { x: 15.4, y: 11 }, vrsta: "vodenje", oznaka: "2" },
  ],
  legenda: [
    "Branilec (B) poda napadalcu (N) in takoj napade; napadalec ima 6 s, da z telesno finto odpre ena od dvojih vrat.",
    "Branilec po osvojitvi prevede žogo skozi začetna vrata = 1 točka. Naslednji par čaka ob začetni črti.",
  ],
};

function osvoji(rdeci: 2 | 3): Diagram {
  const igralci: DiagramIgralec[] = [
    { x: 8, y: 9, ekipa: "B" }, { x: 9, y: 21, ekipa: "B" }, { x: 17, y: 12, ekipa: "B" }, { x: 15.5, y: 22, ekipa: "B" },
    { x: 10.5, y: 11, ekipa: "A" }, { x: 12, y: 19, ekipa: "A" }, { x: 19.5, y: 14, ekipa: "A" }, { x: 18, y: 24, ekipa: "A" },
    { x: 44, y: 10, ekipa: "B" }, { x: 44, y: 20, ekipa: "B" },
    { x: 53.8, y: 15, ekipa: "GK" },
    { x: 12.5, y: 29.3, ekipa: "N", oznaka: "T" },
  ];
  const puscice: DiagramPuscica[] = [
    { od: { x: 18.5, y: 14 }, do: { x: 32, y: 9 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 19.8, y: 14.6 }, do: { x: 33, y: 9.6 }, vrsta: "tek" },
    { od: { x: 18.4, y: 23.4 }, do: { x: 38, y: 20 }, vrsta: "tek", oznaka: "2" },
  ];
  if (rdeci === 3) {
    igralci.push({ x: 22, y: 17, ekipa: "B", oznaka: "3" });
    puscice.push({ od: { x: 22.6, y: 17 }, do: { x: 37, y: 15.5 }, vrsta: "tek", oznaka: "vrača se" });
  }
  return {
    naslov: `Osvoji in zaključi: 4v4 v coni presinga → napad 4v${rdeci} na velik gol (55 × 30 m)`,
    sirina: 55,
    visina: 30,
    cone: [{ x: 0, y: 0, s: 25, v: 30, oznaka: "cona presinga", poudarjena: true }, { x: 25, y: 0, s: 30, v: 30, oznaka: "napadalni prostor" }],
    goli: [{ x: 55, y: 15, navpicen: true, velikost: 7.32 }, { x: 0, y: 15, navpicen: true, velikost: 2 }],
    zoge: [{ x: 17.6, y: 11.4 }],
    igralci,
    puscice,
    legenda: [
      "Trener (T) poda rdečim v coni; modri presingajo. Po osvojitvi podaja naprej in napad z dvema iz cone – zaključek v 10 s.",
      rdeci === 3 ? "Dva rdeča branilca čakata pred golom, tretji se vrača iz cone (4v3)." : "Pred golom čakata dva rdeča branilca (4v2 + vratar).",
      "Rdeči po osvojitvi: točka z vodenjem čez zadnjo črto cone; ob izgubi modri protipritisk 5 s.",
    ],
  };
}

const dTrikotnikTek: Diagram = {
  naslov: "Podaja – povratna – tretji: B po povratni takoj v nov prostor (eden od 9 prostorov 12 × 15 m)",
  sirina: 12,
  visina: 15,
  cone: [{ x: 0, y: 0, s: 12, v: 15 }],
  zoge: [{ x: 2.6, y: 13.2 }],
  igralci: [
    { x: 2, y: 13, ekipa: "A", oznaka: "A" },
    { x: 6, y: 6.5, ekipa: "A", oznaka: "B" },
    { x: 10, y: 2, ekipa: "A", oznaka: "C" },
    { x: 1, y: 14.3, ekipa: "A" },
  ],
  puscice: [
    { od: { x: 1.9, y: 12.2 }, do: { x: 5.1, y: 7 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 6.3, y: 7.4 }, do: { x: 3.1, y: 12.6 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 2.6, y: 12.6 }, do: { x: 9.6, y: 2.6 }, vrsta: "podaja", oznaka: "3" },
    { od: { x: 6.6, y: 6.8 }, do: { x: 10, y: 9.5 }, vrsta: "tek", oznaka: "nov prostor" },
    { od: { x: 10, y: 2.6 }, do: { x: 10, y: 8.8 }, vrsta: "podaja", oznaka: "4" },
  ],
  legenda: ["A → B, B povratna A, A v globino C; B takoj steče v nov prostor in C ga najde v teku. Največ 2 dotika.", "Serija 3: en branilec iz skupine s 4 (rotacija)."],
};

const dZakljucekC: Diagram = {
  naslov: "Zaključek C: kombinacija treh na 2 dotika, globinska podaja, vtek (ena od 4 postaj, 30 × 22 m)",
  sirina: 30,
  visina: 22,
  goli: [{ x: 30, y: 11, navpicen: true, velikost: 7.32 }],
  zoge: [{ x: 6.6, y: 11.6 }],
  igralci: [
    { x: 6, y: 11, ekipa: "A", oznaka: "8" },
    { x: 16, y: 10, ekipa: "A", oznaka: "9" },
    { x: 11, y: 3, ekipa: "A", oznaka: "7" },
    { x: 12, y: 19.5, ekipa: "A", oznaka: "11" },
    { x: 21, y: 11.5, ekipa: "B" },
    { x: 29, y: 11, ekipa: "GK" },
    { x: 2, y: 13, ekipa: "A" },
    { x: 2, y: 15, ekipa: "A" },
  ],
  puscice: [
    { od: { x: 6.6, y: 10.4 }, do: { x: 15.4, y: 9.4 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 15.6, y: 10.8 }, do: { x: 7, y: 12 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 7, y: 12 }, do: { x: 24, y: 17 }, vrsta: "podaja", oznaka: "3 globina" },
    { od: { x: 12.6, y: 19.2 }, do: { x: 24, y: 17.4 }, vrsta: "tek", oznaka: "vtek" },
    { od: { x: 16.4, y: 10.4 }, do: { x: 25, y: 8 }, vrsta: "tek" },
  ],
  legenda: ["1: 8 → 9, 2: povratna na 8, 3: globinska podaja v prostor za branilcem; vteče nasprotno krilo (11) ali 9 – zaključek prosto.", "Branilec najprej pasiven, nato polaktiven. Vsaka akcija ima povratno podajo."],
};

const dPovezavaCB: Diagram = {
  naslov: "Povezava centralnih branilcev s 6 in nižjim 8 proti prvi liniji (eden od 4 prostorov 30 × 15 m)",
  sirina: 30,
  visina: 15,
  cone: [{ x: 0, y: 0, s: 30, v: 15 }, { x: 21, y: 0, s: 9, v: 15, oznaka: "za prvo linijo", poudarjena: true }],
  zoge: [{ x: 3.4, y: 12.4 }],
  igralci: [
    { x: 0.8, y: 7.5, ekipa: "GK" },
    { x: 3, y: 2.5, ekipa: "A", oznaka: "5" },
    { x: 3, y: 12, ekipa: "A", oznaka: "4" },
    { x: 9, y: 7.5, ekipa: "A", oznaka: "6" },
    { x: 15, y: 10.5, ekipa: "A", oznaka: "8" },
    { x: 25, y: 7, ekipa: "A", oznaka: "10" },
    { x: 12, y: 4.5, ekipa: "B" },
    { x: 12, y: 10, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 3.6, y: 11.6 }, do: { x: 8.6, y: 8.2 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 9.4, y: 7.8 }, do: { x: 14.6, y: 10 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 15.4, y: 10 }, do: { x: 24.4, y: 7.4 }, vrsta: "podaja", oznaka: "3" },
    { od: { x: 16, y: 11 }, do: { x: 18, y: 12.8 }, vrsta: "tek", oznaka: "iz sence" },
  ],
  legenda: ["Akcija se začne pri 4 ali 5 (vratar začne). Točka: 10 sprejme za prvo linijo obrnjen. V boxu največ 2 dotika."],
};

const dKoridor: Diagram = igra({
  naslov: "Pozicijska igra skozi centralni koridor 7v7 + 3 (32 × 30 m, koridor 12 m)",
  w: 32,
  h: 30,
  a: [3, 3, 1],
  goli: "brez",
  cone: [{ x: 0, y: 9, s: 32, v: 12, oznaka: "centralni koridor", poudarjena: true }],
  legenda: [
    "Točka: prehod koridorja do končne črte s tretjim igralcem; v koridorju 2 dotika.",
    "3 nevtralni (položaji CB, 6, 9) igrajo z ekipo v posesti.",
  ],
});
dKoridor.igralci.push({ x: 1.5, y: 15, ekipa: "N", oznaka: "CB" }, { x: 10.6, y: 12.2, ekipa: "N", oznaka: "6" }, { x: 30.3, y: 15, ekipa: "N", oznaka: "9" });

function prosti(obramba: boolean): Diagram {
  // Gol zgoraj (y = 0); žoga ~22 m od gola. Modri (A) so naša ekipa.
  const zid = [13.2, 15.1, 17.0, 18.9].map((x) => ({ x, y: 13.8, ekipa: (obramba ? "A" : "B") as "A" | "B" }));
  const napad: DiagramIgralec[] = [
    { x: 13, y: 22.6, ekipa: obramba ? "B" : "A", oznaka: obramba ? undefined : "I" },
    { x: 16.4, y: 23.6, ekipa: obramba ? "B" : "A", oznaka: obramba ? undefined : "2" },
    { x: 11, y: 16, ekipa: obramba ? "B" : "A" },
    { x: 25, y: 16.5, ekipa: obramba ? "B" : "A" },
    { x: 29, y: 14, ekipa: obramba ? "B" : "A" },
    { x: 21, y: 29, ekipa: obramba ? "B" : "A", oznaka: obramba ? undefined : "3+1" },
  ];
  const branilci: DiagramIgralec[] = [
    { x: 12, y: 13.5, ekipa: obramba ? "A" : "B" },
    { x: 24.5, y: 12.5, ekipa: obramba ? "A" : "B" },
    { x: 28.5, y: 11.5, ekipa: obramba ? "A" : "B" },
    { x: 21, y: 20, ekipa: obramba ? "A" : "B", oznaka: obramba ? "rob" : undefined },
  ];
  return {
    naslov: obramba ? "Prosti udarec v obrambi: zid (število določi vratar), pokrivanje v prostoru, zavarovanje roba" : "Prosti strel: neposredno, predložek ali kratka kombinacija (2 podaji + strel)",
    sirina: 40,
    visina: 32,
    cone: [{ x: 0, y: 0, s: 40, v: 16.5 }, { x: 14, y: 0, s: 12, v: 5.5 }],
    goli: [{ x: 20, y: 0, navpicen: false, velikost: 7.32 }],
    zoge: [{ x: 13.6, y: 22.4 }],
    igralci: [{ x: 20, y: 1, ekipa: "GK" }, ...zid, ...napad, ...branilci],
    puscice: obramba
      ? [
          { od: { x: 12.4, y: 13.2 }, do: { x: 12.4, y: 10 }, vrsta: "tek", oznaka: "linija nazaj" },
          { od: { x: 21, y: 19.6 }, do: { x: 21, y: 24 }, vrsta: "tek", oznaka: "odbita žoga" },
        ]
      : [
          { od: { x: 13.4, y: 22.6 }, do: { x: 16, y: 23.4 }, vrsta: "podaja", oznaka: "1 kratka" },
          { od: { x: 16.4, y: 23.2 }, do: { x: 22.4, y: 0.8 }, vrsta: "podaja", oznaka: "2 strel" },
          { od: { x: 25, y: 16 }, do: { x: 23, y: 6 }, vrsta: "tek", oznaka: "odbitek" },
          { od: { x: 11, y: 15.6 }, do: { x: 15, y: 6 }, vrsta: "tek" },
        ],
    legenda: obramba
      ? ["Zid postavi vratar (število), en igralec blokira kratko izvedbo; ostali pokrivajo v prostoru med zidom in golom.", "Rob kazenskega prostora vedno zaseden – odbita žoga in prvi tek v protinapad.", "Največ ~5 udarcev z glavo na igralca na trening."]
      : ["Izvajalec (I) in drugi (2): neposredni strel, predložek ali kratka kombinacija – znak pokaže kapetan.", "Dva tečeta na odbitek, za žogo vedno 3 + 1 (zavarovanje proti protinapadu).", "Hitro izvajanje samo, ko ima izvajalec prosto podajo naprej (3 s)."],
  };
}

const dLinija41: Diagram = {
  naslov: "Obrambna linija + 6 proti 6: premik, kritje in klici (eno od 3 polj 40 × 35 m)",
  sirina: 40,
  visina: 35,
  goli: [{ x: 0, y: 17.5, navpicen: true, velikost: 7.32 }],
  cone: [{ x: 0, y: 0, s: 40, v: 35 }],
  zoge: [{ x: 29.4, y: 11.4 }],
  igralci: [
    { x: 1.2, y: 17.5, ekipa: "GK" },
    { x: 14, y: 5, ekipa: "A", oznaka: "2" },
    { x: 13, y: 13.5, ekipa: "A", oznaka: "4" },
    { x: 13, y: 21.5, ekipa: "A", oznaka: "5" },
    { x: 14, y: 30, ekipa: "A", oznaka: "3" },
    { x: 19, y: 15, ekipa: "A", oznaka: "6" },
    { x: 29, y: 11, ekipa: "B" },
    { x: 27, y: 4, ekipa: "B" },
    { x: 25, y: 19, ekipa: "B" },
    { x: 32, y: 24, ekipa: "B" },
    { x: 22, y: 29, ekipa: "B" },
    { x: 20, y: 8, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 14, y: 29.6 }, do: { x: 14, y: 24.5 }, vrsta: "tek", oznaka: "SKUPAJ" },
    { od: { x: 14.4, y: 5.2 }, do: { x: 18, y: 6.4 }, vrsta: "tek", oznaka: "pritisk" },
    { od: { x: 19.2, y: 14.6 }, do: { x: 20.8, y: 11.2 }, vrsta: "tek", oznaka: "zapri" },
    { od: { x: 28.6, y: 11 }, do: { x: 20.6, y: 8.2 }, vrsta: "podaja" },
  ],
  legenda: [
    "Linija 4 + 6 na ~25 m od gola. Žoga na strani: najbližji pritisk, ostali kritje in ravnotežje – linija se premakne kot celota.",
    "Klici: »GOR« (zaprta žoga), »DOL« (odprta žoga), »SKUPAJ«. Po osvojitvi podaja na trenerja = 1 točka.",
  ],
};

const dIgra4Trenutki = igra({
  naslov: "Igra štirih trenutkov 8v8 + 2 jokerja v treh conah – eno od 2 polj (50 × 40 m)",
  w: 50,
  h: 40,
  a: [1, 3, 3, 1],
  goli: "mala1",
  jokerjiStran: 2,
  cone: [{ x: 16.7, y: 0, s: 16.6, v: 40, oznaka: "srednja cona", poudarjena: true }],
  legenda: [
    "Podaja skozi srednjo cono = 1 (napad); osvojitev v 5 s po izgubi = 1 (prehod v obrambo); gol v 8 s po osvojitvi = 2 (prehod v napad).",
    "Ekipa brez žoge v dveh conah (kompaktno) = 1 točka; gol po akciji 6–8–8 šteje dvojno. Jokerja z ekipo v posesti, 2 dotika.",
  ],
});

/** Dopolnitve po treningu in številki vaje: polje se doda le, če ga vaja še nima. */
export const DOPOLNITVE_KAKOVOST: Record<string, Record<number, Partial<Pick<Vaja, "diagram" | "progresija" | "regresija" | "principi">>>> = {
  "2026-12-08": { 2: { diagram: dFinta } },
  "2026-12-17": {
    4: {
      diagram: igra({ naslov: "Kontrolna igra 8v8 + vratar (48 × 30 m) – tretja ekipa na postaji (rondo 5v2)", w: 48, h: 30, a: [3, 3, 2], goli: "velika", gk: true, legenda: ["Gol = 1; gol po osvojitvi v napadalni tretjini ali po kombinaciji s tretjim igralcem = 2. Vsak začetek pri vratarju.", "Pomožni trener za vsako ekipo šteje preigravanja prve linije, osvojitve v napadalni tretjini in nepotrebne duele."] }),
      progresija: ["Gol po kombinaciji s tretjim igralcem = 3; v srednji tretjini največ 3 dotiki."],
      regresija: ["Menjave na 3 min, igrišče 52 × 34 m; brez dodatnih točk."],
    },
  },
  "rezerva-2027-01-15": {
    2: {
      diagram: igra({ naslov: "Igra 7v7 nizke intenzivnosti – struktura gradnje (postave za tekmo)", w: 50, h: 35, a: [3, 2, 1], goli: "velika", gk: true, legenda: ["Centralna branilca široko, 6 med njima, krila na širini; nasprotnik pritiska s 50 % – cilj je struktura, ne boj.", "2 × 6 min, med njima 2 min."] }),
      progresija: ["Zadnji 2 min pritisk nasprotnika 70 %."],
      regresija: ["Nasprotnik v senci (pasivno) – hoja skozi strukturo gradnje."],
    },
    3: { diagram: dKotObramba, regresija: ["Samo hoja skozi pozicije, brez nasprotnika, ena različica."] },
  },
  "2027-01-21": { 2: { regresija: ["Brez barvnega signala – vodenje skozi vnaprej določena vratca; proga 15 m namesto 20–25 m."] } },
  "2027-01-26": { 4: { progresija: ["V srednji tretjini največ 3 dotiki; gol po osvojitvi v 5 s = 2."] } },
  "rezerva-2027-01-29": {
    2: {
      diagram: igra({ naslov: "Igra 6v6 nizke intenzivnosti – tretji igralec pri gradnji (eno od 3 igrišč 40 × 30 m)", w: 40, h: 30, a: [2, 3, 1], goli: "mala2", legenda: ["Postave za tekmo; nasprotnik pritiska s 50 %. Gradnja s tretjim igralcem: 1 – podaja do vezista, 2 – tek v prostor.", "2 × 5 min, med njima 2 min."] }),
      progresija: ["Zadnja serija: pritisk 70 %, točka za gol po tretjem igralcu."],
      regresija: ["Nasprotnik pasiven; ekipa gre skozi 3 vzorce gradnje."],
    },
    3: { diagram: dKotNapad, regresija: ["Ena različica (kratka izvedba), samo hoja skozi pozicije."] },
  },
  "2027-02-04": { 3: { diagram: osvoji(2) } },
  "2027-02-11": { 3: { diagram: osvoji(3) } },
  "rezerva-2027-02-12": {
    2: {
      diagram: igra({ naslov: "Igra 6v6 nizke intenzivnosti: sprožilci presinga (eno od 2 igrišč 40 × 30 m)", w: 40, h: 30, a: [2, 3, 1], goli: "mala1", gk: true, legenda: ["Začetna postava proti rezervam; trener kliče sprožilec – kdo gre, kdo zapre, kam se pomakne linija.", "Igra na 60 %, brez duelov do konca – cilj je položaj, ne boj."] }),
      progresija: ["Sprožilec brez klica trenerja – ekipa ga prepozna sama."],
      regresija: ["Hoja skozi 3 sprožilce brez igre."],
    },
    3: { diagram: prosti(true), regresija: ["Samo hoja skozi postavitev zidu in pokrivanja, brez izvedbe."] },
  },
  "program-trikotniki-1": {
    3: { diagram: dTrikotnikTek },
    4: { diagram: rondo("Rondo 5v2 + tretji igralec – ena od 4 mrež (15 × 15 m)", 15, 5, 2, ["Največ 2 dotika. Točka: kombinacija tretjega igralca, ki prebije linijo branilcev.", "Branilca zapirata sredino; menjava po 60–90 s."]) },
  },
  "program-trikotniki-2": {
    3: { diagram: rondo("Rondo 5v2 z usmeritvijo – ena od 4 mrež (15 × 15 m)", 15, 5, 2, ["Točka: podaja čez ciljno stranico po kombinaciji tretjega igralca. 2 dotika."], true) },
    5: { diagram: igra({ naslov: "Usmerjena igra 7v7 – ena od 2 površin (32 × 30 m)", w: 32, h: 30, a: [3, 2, 1], goli: "velika", gk: true, legenda: ["Gol = 1; gol po kombinaciji tretjega igralca = 2.", "Skrajšana struktura 1-3-2-1."] }) },
    6: { diagram: dZakljucekC },
  },
  "program-trikotniki-3": {
    3: { diagram: dPovezavaCB },
    4: { diagram: dKoridor },
    5: { diagram: igra({ naslov: "8v8 na dva gola (40 × 30 m); vzporedno 6v6 na 25 × 30 m", w: 40, h: 30, a: [3, 3, 1], goli: "velika", gk: true, legenda: ["Gol po centralni povezavi s tretjim igralcem = 2.", "Na manjši površini 6v6 z vratarjem kot nevtralnim, mala gola."] }) },
  },
  "program-trikotniki-4": {
    3: { diagram: rondo("Rondo 6v3, največ 2 dotika – ena od 3 mrež (18 × 18 m)", 18, 6, 3, ["Točka: 8 podaj ali tretji igralec čez linijo branilcev. Največ 2 dotika."]) },
    5: { diagram: igra({ naslov: "Prilagojena igra 8v8 (40 × 30 m); vzporedno 6v6 na 25 × 30 m", w: 40, h: 30, a: [3, 3, 1], goli: "velika", gk: true, legenda: ["Prosta igra; gol po kombinaciji tretjega igralca = 2.", "Namesto 11v11: več dotikov in odločitev na igralca."] }) },
  },
  "2027-02-16": {
    4: {
      diagram: igra({ naslov: "Igra 9v9 + vratarja – eno od 2 igrišč (55 × 40 m), 1-3-3-2", w: 55, h: 40, a: [3, 3, 2], goli: "velika", gk: true, legenda: ["Brez točkovanja; trener samo pohvali uspel IDP (»to!«), brez popravkov med igro.", "Vratar začne igro z nogo."] }),
      progresija: ["Igralec pred serijo pove svoj IDP cilj; po seriji pove, kolikokrat mu je uspelo."],
    },
  },
  "2027-02-18": {
    4: {
      diagram: igra({ naslov: "Igra 6v6 + vratarja s pravili igralcev – eno od 3 igrišč (40 × 30 m), 1-2-2-1", w: 40, h: 30, a: [2, 2, 1], goli: "velika", gk: true, legenda: ["Pred serijo ekipa izbere eno pravilo (gol po finti, s prvim dotikom ali po tretjem igralcu dvojno; osvojitev v 5 s = točka).", "Po seriji ekipa v 30 s pove, ali je pravilo pomagalo."] }),
      progresija: ["Ekipa izbere dve pravili hkrati."],
    },
  },
  "2027-02-22": { 4: { diagram: igra({ naslov: "Igra 9v9 na velika gola (60 × 50 m): predpogoj 3 + 1 in prehod v obrambo", w: 60, h: 50, a: [3, 3, 2], goli: "velika", gk: true, legenda: ["Gol šteje dvojno, če je imela ekipa ob morebitni izgubi 3 + 1 za žogo (2 centralna + 6 + bočni na drugi strani).", "Protinapad nasprotnika do naše tretjine: trener ustavi in vpraša »kdo je bil 3 + 1?« (največ 3 ustavitve na serijo)."] }) } },
  "rezerva-2027-02-26": { 3: { diagram: prosti(false) } },
  "2027-03-01": {
    2: { diagram: dLinija41 },
    4: { diagram: igra({ naslov: "Igra 9v9 (60 × 50 m): blok in sprožilci v igri, 1-3-3-2", w: 60, h: 50, a: [3, 3, 2], goli: "velika", gk: true, legenda: ["Osvojitev po sprožilcu in gol v 8 s = 3 točke. Vratar začne vsako akcijo.", "Blok: razdalja med linijami kratka, sredina zaprta – stopimo skupaj ob sprožilcu."] }) },
  },
  "2027-03-02": {
    2: { diagram: dIgra4Trenutki },
    3: {
      diagram: igra({ naslov: "Igra 11v11: model igre v strukturi tekme (celo igrišče), 1-4-3-3", w: 100, h: 64, a: [4, 3, 3], goli: "velika", gk: true, legenda: ["2 polčasa × 20 min, brez ustavitev – trener kliče samo ključne besede.", "Pomočnik šteje: podaje skozi linijo, osvojitve v 5 s, protinapade nasprotnika, podaje skozi blok, protinapade z zaključkom."] }),
      progresija: ["Drugi polčas: rezervna ekipa igra sistem prihodnjega tekmeca."],
      regresija: ["3 × 12 min z daljšim odmorom; največ 3 kratke ustavitve za popravek."],
    },
  },
  "rezerva-2027-03-05": {
    2: {
      diagram: igra({ naslov: "6v6 + 2: pet trenutkov v 5 minutah – eno od 3 polj (40 × 30 m)", w: 40, h: 30, a: [2, 3, 1], goli: "mala1", jokerjiStran: 2, legenda: ["Igra na 60 %; trener kliče trenutek (SKOZI, ZDAJ, NAZAJ, SKUPAJ, VEN) in ekipa pokaže prvo odločitev.", "Brez duelov do konca; 3 serije × 5 min."] }),
      progresija: ["Klic brez opozorila in igra na 75 %."],
      regresija: ["Klic 2 s pred izvedbo; prva serija hoja skozi."],
    },
    3: { diagram: dKotNapad, progresija: ["Izvedba proti aktivni obrambi rezervne ekipe."], regresija: ["Samo hoja skozi, po ena različica."] },
  },
  "2027-03-08": {
    2: { progresija: ["Igralci z dobrim odzivom in brez utrujenosti: 3. serija skokov – samo, če ostane kakovost."] },
    4: { diagram: igra({ naslov: "Igra 4v4 + 2 jokerja – eno od 4 igrišč (30 × 25 m), romb, po 2 mala gola", w: 30, h: 25, a: [1, 2, 1], goli: "mala2", jokerjiStran: 2, legenda: ["Gol = 1; gol v 6 s po osvojitvi = 2. Jokerja 2 dotika, ne zabijata.", "Ekipa v napadu ima vsaj enega igralca za žogo (3 + 1 v malem), sicer gol ne šteje."] }) },
  },
  "2027-03-09": {
    4: {
      diagram: igra({ naslov: "Igra 11v11 v strukturi tekme – modri 1-4-3-3, rdeči sistem nasprotnika (npr. 1-4-4-2)", w: 100, h: 64, a: [4, 3, 3], b: [4, 4, 2], goli: "velika", gk: true, legenda: ["Pravila tekme, ofsajd velja; začetek od vratarja po golu.", "V odmoru največ 2 sporočili."] }),
      progresija: ["Zadnjih 10 min s scenarijem (vodimo 1:0, 10 min do konca – kako zadržimo in zaključimo)."],
    },
  },
  "2027-03-11": { 2: { progresija: ["Reakcija na vidni signal namesto zvočnega (svežina ostane – enak volumen)."] } },
  // Prosta igra 7v7: opazujemo vse štiri trenutke (brez dodatnih pravil).
  "2027-04-28": { 4: { principi: ["N4", "O3", "PN1", "PO2"] } },
  "2027-03-12": {
    2: { progresija: ["Izvedba proti aktivni obrambi rezervne ekipe (po 1 izvedba vsake različice)."] },
    3: { progresija: ["Napadalci izvajajo 3 različice brez napovedi – obramba reagira."] },
    4: {
      diagram: igra({ naslov: "Igra 5v5 + 2 jokerja – kratke akcije nizke intenzivnosti (eno od 3 igrišč 30 × 25 m)", w: 30, h: 25, a: [1, 2, 2], goli: "mala1", jokerjiStran: 2, legenda: ["Igra na 2 dotika; gol = 1.", "Kratke akcije, dolgi odmori – svežina pred tekmo."] }),
      progresija: ["Zadnja serija: 1 dotik v zadnji tretjini."],
    },
  },
};

