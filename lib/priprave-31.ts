// Priprave T2–T9 (18. 1. – 12. 3. 2027) za 31 igralcev (28 v polju + 3 vratarji) na igrišču 65 × 30 m.
// Treningi so sestavljeni iz gradnikov: vsak gradnik pozna organizacijo za 31 igralcev in površino znotraj 65 × 30 m,
// serije in odmore pa preračuna na trajanje vaje (uvod/voda = preostanek). Kontrola: scripts ali lib/teden-t1 (T1_KONTROLA).
// Dnevi so predlog; tekme so iz programa priprav (potrdi termine). Brez imen igralcev.
import type { Diagram, Trening, Vaja } from "./treningi.ts";
import { D_RONDO4, D_INTERVALI, D_RONDO_TROJKA, D_IZHOD, D_TESTI, D_KANAL, D_KOT, D_ZAKLJUCEK, D_IFT } from "./teden-t1.ts";

const VSI = "Vseh 31 (28 + 3 vratarji).";
const POL = "2 polovici 32 × 30 m (1 m razmika), na vsaki prenosni gol 5 × 2 m na čelni črti.";
const POL_IGR = "Na vsaki polovici vratar + 14 igralcev (7 proti 7) = 15; 2 × 15 + 1 vratar v menjavi (vsakih 6–7 min) = 31.";
const n2 = (x: number) => String(Math.round(x * 10) / 10).replace(".", ",");

/** Serije: n × t min z odmorom o min; preostanek do trajanja = uvod (voda, razlaga, postavitev). */
function ser(dur: number, n: number, t: number, o: number) {
  const delo = n * t + (n - 1) * o;
  const uvod = Math.round((dur - delo) * 10) / 10;
  if (uvod < 0 || uvod > 5) throw new Error(`Serije ne ustrezajo trajanju ${dur}: ${n} × ${t} / ${o} → uvod ${uvod}`);
  return { uvod, intervali: `${n} × ${n2(t)} min / ${n2(o)} min`, txt: `${uvod ? `Voda in razlaga (${n2(uvod)} min). ` : ""}${n} serij po ${n2(t)} min, odmor ${n2(o)} min.` };
}

type G = Omit<Vaja, "st" | "zacetek" | "konec"> & { gk: string };
const prazno = { principi: [] as string[], progresija: [] as string[], regresija: [] as string[] };

// ─── Novi diagrami ───
const D_PROGE: Diagram = {
  naslov: "7 prog po 4 m (7 × 4 = 28 m) – 2 para na progo izmenično",
  sirina: 65, visina: 30,
  cone: [0, 4, 8, 12, 16, 20, 24].map((y, i) => ({ x: 5, y: y + 1, s: 40, v: 4, oznaka: i === 0 ? "proga 4 m" : undefined })),
  stozci: [{ x: 5, y: 1 }, { x: 5, y: 29 }, { x: 15, y: 1 }, { x: 25, y: 1 }, { x: 35, y: 1 }, { x: 45, y: 1 }],
  igralci: [{ x: 5, y: 3, ekipa: "A" }, { x: 3, y: 3, ekipa: "B" }, { x: 5, y: 11, ekipa: "A" }, { x: 3, y: 11, ekipa: "B" }, { x: 55, y: 15, ekipa: "N", oznaka: "T" }],
  puscice: [{ od: { x: 5, y: 3 }, do: { x: 25, y: 3 }, vrsta: "tek", oznaka: "šprint" }, { od: { x: 3, y: 3 }, do: { x: 22, y: 3.5 }, vrsta: "tek" }, { od: { x: 5, y: 11 }, do: { x: 20, y: 11 }, vrsta: "tek" }],
  legenda: ["Oznake razdalj 10–15–20–30–40 m", "Iztek do 45 m, hoja nazaj = odmor"],
};
const D_VALOVI: Diagram = {
  naslov: "Valovi 3v2 → protinapad 2+1 na mala vrata (polovica 32 × 30)",
  sirina: 32, visina: 30,
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 32, y: 8, navpicen: true, velikost: 2 }, { x: 32, y: 22, navpicen: true, velikost: 2 }],
  igralci: [{ x: 1, y: 15, ekipa: "GK" }, { x: 28, y: 15, ekipa: "A" }, { x: 26, y: 6, ekipa: "A" }, { x: 26, y: 24, ekipa: "A" }, { x: 14, y: 11, ekipa: "B" }, { x: 14, y: 19, ekipa: "B" }, { x: 31, y: 2, ekipa: "B" }],
  zoge: [{ x: 28, y: 15 }],
  puscice: [{ od: { x: 28, y: 15 }, do: { x: 20, y: 15 }, vrsta: "vodenje" }, { od: { x: 20, y: 15 }, do: { x: 12, y: 24 }, vrsta: "podaja" }, { od: { x: 26, y: 24 }, do: { x: 12, y: 24 }, vrsta: "tek" }, { od: { x: 12, y: 24 }, do: { x: 1, y: 16 }, vrsta: "podaja", oznaka: "strel" }],
  legenda: ["3 vrste napadalcev, 2 branilca, 1 vračajoči (rdeči ob črti)", "Po osvojitvi branilci + vračajoči napadajo 2 mala vrata"],
};
const D_OSVOJI: Diagram = {
  naslov: "Osvoji in zaključi: 4v4 v coni pritiska → napad na velik gol (32 × 30)",
  sirina: 32, visina: 30,
  cone: [{ x: 18, y: 0, s: 14, v: 30, oznaka: "cona pritiska", poudarjena: true }],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }],
  igralci: [{ x: 1, y: 15, ekipa: "GK" }, { x: 20, y: 8, ekipa: "A" }, { x: 22, y: 15, ekipa: "A" }, { x: 20, y: 22, ekipa: "A" }, { x: 27, y: 15, ekipa: "A" }, { x: 24, y: 10, ekipa: "B" }, { x: 25, y: 20, ekipa: "B" }, { x: 29, y: 6, ekipa: "B" }, { x: 29, y: 24, ekipa: "B" }, { x: 9, y: 11, ekipa: "B" }, { x: 9, y: 19, ekipa: "B" }],
  zoge: [{ x: 24, y: 10 }],
  puscice: [{ od: { x: 20, y: 8 }, do: { x: 24, y: 10 }, vrsta: "tek", oznaka: "osvoji" }, { od: { x: 24, y: 10 }, do: { x: 14, y: 20 }, vrsta: "podaja" }, { od: { x: 20, y: 22 }, do: { x: 14, y: 20 }, vrsta: "tek" }, { od: { x: 14, y: 20 }, do: { x: 1, y: 14 }, vrsta: "podaja", oznaka: "strel" }],
  legenda: ["Modri osvojijo v coni → v 10 s zaključijo proti 2 branilcema", "Rdeči v coni po osvojitvi: 3 podaje = točka"],
};
const D_KRILO: Diagram = {
  naslov: "Krilo in bočni 2v1 → 3v2 s predložkom (polovica 32 × 30)",
  sirina: 32, visina: 30,
  cone: [{ x: 0, y: 7, s: 12, v: 16, oznaka: "kazenski (stožci)" }],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }],
  igralci: [{ x: 1, y: 15, ekipa: "GK" }, { x: 24, y: 26, ekipa: "A", oznaka: "7" }, { x: 30, y: 27, ekipa: "A", oznaka: "2" }, { x: 20, y: 14, ekipa: "A", oznaka: "9" }, { x: 17, y: 25, ekipa: "B" }, { x: 8, y: 14, ekipa: "B" }, { x: 8, y: 19, ekipa: "B" }],
  zoge: [{ x: 30, y: 27 }],
  puscice: [{ od: { x: 30, y: 27 }, do: { x: 24, y: 26 }, vrsta: "podaja" }, { od: { x: 30, y: 27 }, do: { x: 12, y: 29 }, vrsta: "tek", oznaka: "prekrivanje" }, { od: { x: 24, y: 26 }, do: { x: 12, y: 29 }, vrsta: "podaja" }, { od: { x: 20, y: 14 }, do: { x: 5, y: 13 }, vrsta: "tek", oznaka: "1. vratnica" }, { od: { x: 12, y: 29 }, do: { x: 5, y: 13 }, vrsta: "podaja", oznaka: "predložek" }],
  legenda: ["Predložek nizek ali srednji – glava največ 10 lahkih na igralca", "Cone: 1. vratnica, 2. vratnica, rez nazaj"],
};
const D_IGRA7: Diagram = {
  naslov: "2 igrišči 32 × 30 m: 4 ekipe po 7 (igrišče 1 – 2 vratarja, igrišče 2 – vratar + 2 mala vrata)",
  sirina: 65, visina: 30,
  cone: [{ x: 0, y: 0, s: 32, v: 30, oznaka: "Igrišče 1" }, { x: 33, y: 0, s: 32, v: 30, oznaka: "Igrišče 2" }],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 32, y: 15, navpicen: true, velikost: 5 }, { x: 65, y: 15, navpicen: true, velikost: 5 }, { x: 33, y: 7, navpicen: true, velikost: 2 }, { x: 33, y: 23, navpicen: true, velikost: 2 }],
  igralci: [
    { x: 1, y: 15, ekipa: "GK" }, { x: 31, y: 15, ekipa: "GK" }, { x: 64, y: 15, ekipa: "GK" },
    { x: 7, y: 8, ekipa: "A" }, { x: 7, y: 22, ekipa: "A" }, { x: 12, y: 15, ekipa: "A", oznaka: "6" }, { x: 18, y: 6, ekipa: "A" }, { x: 18, y: 24, ekipa: "A" }, { x: 22, y: 15, ekipa: "A" }, { x: 26, y: 10, ekipa: "A" },
    { x: 24, y: 19, ekipa: "B" }, { x: 20, y: 12, ekipa: "B" }, { x: 16, y: 19, ekipa: "B" }, { x: 13, y: 9, ekipa: "B" }, { x: 10, y: 24, ekipa: "B" }, { x: 26, y: 26, ekipa: "B" }, { x: 5, y: 15, ekipa: "B" },
    { x: 45, y: 10, ekipa: "A" }, { x: 50, y: 20, ekipa: "B" }, { x: 40, y: 20, ekipa: "A" }, { x: 55, y: 12, ekipa: "B" },
  ],
  zoge: [{ x: 7, y: 8 }],
  puscice: [{ od: { x: 7, y: 8 }, do: { x: 12, y: 15 }, vrsta: "podaja" }, { od: { x: 12, y: 15 }, do: { x: 18, y: 24 }, vrsta: "podaja" }, { od: { x: 22, y: 15 }, do: { x: 27, y: 20 }, vrsta: "tek" }, { od: { x: 18, y: 24 }, do: { x: 27, y: 20 }, vrsta: "podaja" }],
  legenda: ["Po vsaki igri ekipi zamenjata igrišče – vsaka ekipa igra z vratarjem", "Postava 7: 2 branilca, 6, 2 osmici/krili, 10, 9 (1-2-3-1)"],
};
const D_BLOK: Diagram = {
  naslov: "Kompaktni blok: vratar + 4 + 3 proti 7 (polovica 32 × 30)",
  sirina: 32, visina: 30,
  cone: [{ x: 6, y: 3, s: 16, v: 24, oznaka: "≤ 16 m med linijama", poudarjena: true }],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 32, y: 8, navpicen: true, velikost: 2 }, { x: 32, y: 22, navpicen: true, velikost: 2 }],
  igralci: [
    { x: 1, y: 15, ekipa: "GK" }, { x: 7, y: 6, ekipa: "B", oznaka: "2" }, { x: 7, y: 12, ekipa: "B", oznaka: "4" }, { x: 7, y: 18, ekipa: "B", oznaka: "5" }, { x: 7, y: 24, ekipa: "B", oznaka: "3" },
    { x: 15, y: 9, ekipa: "B", oznaka: "8" }, { x: 13, y: 15, ekipa: "B", oznaka: "6" }, { x: 15, y: 21, ekipa: "B", oznaka: "8" },
    { x: 25, y: 4, ekipa: "A" }, { x: 22, y: 12, ekipa: "A" }, { x: 22, y: 18, ekipa: "A" }, { x: 25, y: 26, ekipa: "A" }, { x: 29, y: 15, ekipa: "A" }, { x: 12, y: 3, ekipa: "A" }, { x: 11, y: 27, ekipa: "A" },
  ],
  zoge: [{ x: 25, y: 4 }],
  puscice: [{ od: { x: 25, y: 4 }, do: { x: 12, y: 3 }, vrsta: "podaja" }, { od: { x: 7, y: 6 }, do: { x: 9, y: 4 }, vrsta: "tek", oznaka: "pritisk" }, { od: { x: 7, y: 12 }, do: { x: 8, y: 8 }, vrsta: "tek", oznaka: "kritje" }, { od: { x: 15, y: 9 }, do: { x: 13, y: 6 }, vrsta: "tek" }],
  legenda: ["Rdeči: točka za osvojitev in podajo v mala vrata", "Modri: gol na velik gol"],
};
const D_PRESING: Diagram = {
  naslov: "Visok pritisk: modri pritiskajo gradnjo vratar + 6 (polovica 32 × 30)",
  sirina: 32, visina: 30,
  cone: [{ x: 0, y: 0, s: 14, v: 30, oznaka: "osvojitev = 2 točki", poudarjena: true }],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 32, y: 8, navpicen: true, velikost: 2 }, { x: 32, y: 22, navpicen: true, velikost: 2 }],
  igralci: [
    { x: 1, y: 15, ekipa: "GK" }, { x: 5, y: 8, ekipa: "B", oznaka: "4" }, { x: 5, y: 22, ekipa: "B", oznaka: "5" }, { x: 10, y: 2, ekipa: "B", oznaka: "3" }, { x: 10, y: 28, ekipa: "B", oznaka: "2" }, { x: 12, y: 15, ekipa: "B", oznaka: "6" }, { x: 20, y: 10, ekipa: "B", oznaka: "8" }, { x: 20, y: 20, ekipa: "B", oznaka: "8" },
    { x: 12, y: 10, ekipa: "A", oznaka: "9" }, { x: 15, y: 4, ekipa: "A", oznaka: "7" }, { x: 15, y: 26, ekipa: "A", oznaka: "11" }, { x: 17, y: 15, ekipa: "A", oznaka: "10" }, { x: 24, y: 9, ekipa: "A", oznaka: "8" }, { x: 24, y: 21, ekipa: "A", oznaka: "8" }, { x: 27, y: 15, ekipa: "A", oznaka: "6" },
  ],
  zoge: [{ x: 1, y: 15 }],
  puscice: [{ od: { x: 1, y: 15 }, do: { x: 5, y: 8 }, vrsta: "podaja", oznaka: "sprožilec" }, { od: { x: 12, y: 10 }, do: { x: 7, y: 9 }, vrsta: "tek" }, { od: { x: 15, y: 4 }, do: { x: 10, y: 4 }, vrsta: "tek" }, { od: { x: 17, y: 15 }, do: { x: 13, y: 14 }, vrsta: "tek" }],
  legenda: ["Rdeči: točka, ko z vodenjem ali podajo zadenejo mala vrata", "Modri: osvojitev v coni in gol v 10 s"],
};
const D_POSTAJE4: Diagram = {
  naslov: "4 postaje po individualnih ciljih: 4 površine 32 × 15 m (7 igralcev na postajo)",
  sirina: 65, visina: 30,
  cone: [{ x: 0, y: 0, s: 32, v: 15, oznaka: "1 Sprejem in obrat" }, { x: 33, y: 0, s: 32, v: 15, oznaka: "2 Podaja v tek / dolga" }, { x: 0, y: 15, s: 32, v: 15, oznaka: "3 1v1 in finta" }, { x: 33, y: 15, s: 32, v: 15, oznaka: "4 Zaključek (gol + vratar)" }],
  goli: [{ x: 65, y: 22.5, navpicen: true, velikost: 5 }],
  igralci: [{ x: 8, y: 7, ekipa: "A" }, { x: 20, y: 7, ekipa: "A" }, { x: 40, y: 5, ekipa: "A" }, { x: 55, y: 10, ekipa: "A" }, { x: 8, y: 22, ekipa: "A" }, { x: 18, y: 22, ekipa: "B" }, { x: 50, y: 22, ekipa: "A" }, { x: 64, y: 22.5, ekipa: "GK" }],
  zoge: [{ x: 8, y: 7 }],
  puscice: [{ od: { x: 8, y: 7 }, do: { x: 20, y: 7 }, vrsta: "podaja" }, { od: { x: 40, y: 5 }, do: { x: 55, y: 10 }, vrsta: "podaja" }, { od: { x: 8, y: 22 }, do: { x: 26, y: 24 }, vrsta: "vodenje" }, { od: { x: 50, y: 22 }, do: { x: 64, y: 21 }, vrsta: "podaja", oznaka: "strel" }],
  legenda: ["Menjava postaj vsakih 4 min", "Vsak igralec dela na svojem individualnem cilju"],
};
const D_MALA: Diagram = {
  naslov: "Turnir 4v4 na 4 mala vrata: 3 igrišča 20 × 30 m, 7 ekip po 4",
  sirina: 65, visina: 30,
  cone: [{ x: 0, y: 0, s: 20, v: 30, oznaka: "1" }, { x: 22.5, y: 0, s: 20, v: 30, oznaka: "2" }, { x: 45, y: 0, s: 20, v: 30, oznaka: "3" }],
  goli: [0, 22.5, 45].flatMap((x) => [{ x: x + 4, y: 0, navpicen: false, velikost: 2 }, { x: x + 16, y: 0, navpicen: false, velikost: 2 }, { x: x + 4, y: 30, navpicen: false, velikost: 2 }, { x: x + 16, y: 30, navpicen: false, velikost: 2 }]),
  igralci: [{ x: 6, y: 20, ekipa: "A" }, { x: 14, y: 22, ekipa: "A" }, { x: 10, y: 14, ekipa: "B" }, { x: 5, y: 8, ekipa: "B" }],
  zoge: [{ x: 6, y: 20 }],
  puscice: [{ od: { x: 6, y: 20 }, do: { x: 9, y: 12 }, vrsta: "vodenje", oznaka: "finta" }, { od: { x: 9, y: 12 }, do: { x: 4, y: 1 }, vrsta: "vodenje" }],
  legenda: ["Gol po finti ali preigravanju = 2", "Sedma ekipa en krog počiva (žongliranje ob igrišču)"],
};

const D_ZUNAJ: Diagram = {
  naslov: "Izmenjava zunaj–notri: notranji gre ven, bočni noter (polovica 32 × 30)",
  sirina: 32, visina: 30,
  cone: [{ x: 27, y: 0, s: 5, v: 30, oznaka: "ciljna cona", poudarjena: true }],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }],
  igralci: [{ x: 1, y: 15, ekipa: "GK" }, { x: 6, y: 9, ekipa: "A", oznaka: "4" }, { x: 6, y: 21, ekipa: "A", oznaka: "5" }, { x: 12, y: 15, ekipa: "A", oznaka: "6" },
    { x: 14, y: 3, ekipa: "A", oznaka: "8" }, { x: 13, y: 27, ekipa: "A", oznaka: "2" }, { x: 20, y: 22, ekipa: "A", oznaka: "10" },
    { x: 15, y: 5, ekipa: "B" }, { x: 15, y: 25, ekipa: "B" }, { x: 10, y: 12, ekipa: "B" }, { x: 17, y: 15, ekipa: "B" }, { x: 22, y: 20, ekipa: "B" }, { x: 29, y: 12, ekipa: "B" }],
  zoge: [{ x: 6, y: 21 }],
  puscice: [{ od: { x: 14, y: 3 }, do: { x: 22, y: 1.5 }, vrsta: "tek", oznaka: "8 ven" }, { od: { x: 13, y: 27 }, do: { x: 19, y: 18 }, vrsta: "tek", oznaka: "2 noter" }, { od: { x: 6, y: 21 }, do: { x: 19, y: 18 }, vrsta: "podaja" }],
  legenda: ["Izmenjava na pogled, ne na klic", "Branilca, ki pokrivata človeka, sledita – odpre se prostor"],
};
const D_ZAVAR: Diagram = {
  naslov: "Zavarovanje 3 + 1 med napadom → prehod v obrambo (polovica 32 × 30)",
  sirina: 32, visina: 30,
  cone: [{ x: 0, y: 0, s: 12, v: 30, oznaka: "zavarovanje 3 + 1", poudarjena: true }],
  goli: [{ x: 32, y: 15, navpicen: true, velikost: 5 }, { x: 0, y: 15, navpicen: true, velikost: 2 }],
  igralci: [{ x: 5, y: 8, ekipa: "A", oznaka: "4" }, { x: 5, y: 15, ekipa: "A", oznaka: "3" }, { x: 5, y: 22, ekipa: "A", oznaka: "5" }, { x: 10, y: 15, ekipa: "A", oznaka: "6" },
    { x: 21, y: 6, ekipa: "A", oznaka: "8" }, { x: 23, y: 22, ekipa: "A", oznaka: "10" }, { x: 26, y: 12, ekipa: "A", oznaka: "9" },
    { x: 9, y: 11, ekipa: "B" }, { x: 9, y: 20, ekipa: "B" }, { x: 22, y: 14, ekipa: "B" }, { x: 27, y: 20, ekipa: "B" }, { x: 31, y: 15, ekipa: "GK" }],
  zoge: [{ x: 23, y: 22 }],
  puscice: [{ od: { x: 23, y: 22 }, do: { x: 22, y: 15 }, vrsta: "podaja", oznaka: "izguba" }, { od: { x: 10, y: 15 }, do: { x: 14, y: 14 }, vrsta: "tek", oznaka: "6 zapre" }, { od: { x: 21, y: 6 }, do: { x: 21, y: 12 }, vrsta: "tek", oznaka: "5 s" }],
  legenda: ["Rdeča napadalca čakata – po izgubi napadeta mali gol", "Po izgubi: najbližji pritisne v 5 s, 3 + 1 zapre sredino"],
};
const D_NOTRANJI: Diagram = {
  naslov: "Izhod prek notranjega: 8 med linijama na polobratu (polovica 32 × 30)",
  sirina: 32, visina: 30,
  cone: [{ x: 15, y: 0, s: 6, v: 30, oznaka: "med linijama", poudarjena: true }, { x: 27, y: 0, s: 5, v: 30, oznaka: "ciljna cona" }],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }],
  igralci: [{ x: 1, y: 15, ekipa: "GK" }, { x: 6, y: 9, ekipa: "A", oznaka: "4" }, { x: 6, y: 21, ekipa: "A", oznaka: "5" }, { x: 11, y: 15, ekipa: "A", oznaka: "6" },
    { x: 17, y: 8, ekipa: "A", oznaka: "8" }, { x: 18, y: 22, ekipa: "A", oznaka: "10" }, { x: 12, y: 2, ekipa: "A", oznaka: "3" },
    { x: 10, y: 10, ekipa: "B" }, { x: 10, y: 20, ekipa: "B" }, { x: 13, y: 15, ekipa: "B" }, { x: 22, y: 10, ekipa: "B" }, { x: 22, y: 20, ekipa: "B" }, { x: 29, y: 15, ekipa: "B" }],
  zoge: [{ x: 6, y: 9 }],
  puscice: [{ od: { x: 6, y: 9 }, do: { x: 17, y: 8 }, vrsta: "podaja", oznaka: "skozi linijo" }, { od: { x: 17, y: 8 }, do: { x: 26, y: 12 }, vrsta: "vodenje", oznaka: "polobrat" }],
  legenda: ["Točka = sprejem 8 ali 10 med linijama in obrat naprej", "Osmica se ne pokaže v liniji z napadalcem"],
};
const D_PROSTI: Diagram = {
  naslov: "Prosti strel ob strani: 2 različici + hitro izvajanje (konec igrišča, širina 30 m)",
  sirina: 30, visina: 22,
  cone: [{ x: 2, y: 0, s: 26, v: 16, oznaka: "kazenski prostor (s stožci)" }],
  goli: [{ x: 15, y: 0, navpicen: false, velikost: 5 }],
  igralci: [{ x: 27, y: 19, ekipa: "A", oznaka: "izv." }, { x: 12, y: 12, ekipa: "A" }, { x: 16, y: 13, ekipa: "A" }, { x: 20, y: 12, ekipa: "A" }, { x: 9, y: 17, ekipa: "A", oznaka: "odbita" },
    { x: 24, y: 15, ekipa: "B", oznaka: "zid" }, { x: 13, y: 8, ekipa: "B" }, { x: 17, y: 8, ekipa: "B" }, { x: 15, y: 1, ekipa: "GK" }],
  zoge: [{ x: 27, y: 19 }],
  puscice: [{ od: { x: 27, y: 19 }, do: { x: 14, y: 5 }, vrsta: "podaja", oznaka: "A: v prostor" }, { od: { x: 16, y: 13 }, do: { x: 15, y: 5 }, vrsta: "tek" }, { od: { x: 27, y: 19 }, do: { x: 22, y: 21 }, vrsta: "podaja", oznaka: "hitro" }],
  legenda: ["A: predložek v prostor med vratarja in linijo; B: kratko in predložek", "Hitro izvajanje: najbližji izvede, drugi varuje"],
};

// ─── Opisi izvedbe: tipične napake ───
type Nap = { napaka: string; popravek: string };
const N_RONDO: Nap[] = [
  { napaka: "Zunanji stojijo v kotu mreže in zaprejo svojo podajno linijo.", popravek: "Premik po stranici, da je med tabo in nosilcem žoge vedno odprta linija." },
  { napaka: "Branilca pritiskata vsak zase.", popravek: "Prvi pritisne nosilca žoge, drugi zapre razcepno podajo v sredino." },
];
const N_HITROST: Nap[] = [
  { napaka: "Premalo odmora – šprinti postanejo vzdržljivostni tek.", popravek: "Med ponovitvami 2–3 min aktivnega odmora (hoja, podaje v paru), med serijama 7–10 min; naslednji val začne, ko so vsi spočiti." },
  { napaka: "Pokončen prvi korak, »skok« iz starta.", popravek: "Nagib naprej, prvi trije koraki kratki in močni, roke aktivno." },
];
const N_IGRA: Nap[] = [
  { napaka: "Igralci se zgrnejo okoli žoge, ni širine.", popravek: "Bočni in krili na črtah, ko ima ekipa žogo; trener zakliče »široko«." },
  { napaka: "Pravilo tedna se pozabi, igra postane prosta.", popravek: "Točke za pravilo se štejejo na glas, rezultat na tabli po vsaki igri." },
];
const N_USTAVLJANJE: Nap = { napaka: "Trener ustavlja prepogosto – igra nima ritma.", popravek: "Največ 3 ustavitve na serijo, vsaka ≤ 20 s s pokazano rešitvijo." };
const NAP_POLV: Record<string, Nap> = {
  izhod: { napaka: "Šestica se skrije za napadalca.", popravek: "Šestica se pokaže med napadalcema z odprtim telesom." },
  izhodNizka: { napaka: "Igralci stojijo v vzorcu brez gibanja.", popravek: "Vsak se premakne, ko žoga potuje – ne čakaj žoge na mestu." },
  prostiCB: { napaka: "Prosti branilec poda takoj, brez vodenja.", popravek: "Vodi, dokler te nihče ne napade; podaj, ko pride vezist." },
  menjava: { napaka: "Šestica sprejme z zaprtim telesom in se mora obrniti.", popravek: "Sprejem na stran, kamor bo podala – en dotik manj." },
  blokTrojka: { napaka: "Vezisti se razpotegnejo, sredina je odprta.", popravek: "Vezisti ≤ 10 m pred branilci, šestica zapira podajo v napadalca." },
  blok: { napaka: "Linija se ne premakne skupaj s stranjo žoge.", popravek: "Klic »stran« – vsi en korak proti žogi hkrati." },
  linija: { napaka: "En branilec ostane zadaj in podre linijo.", popravek: "Skupni klici »gor – stoj – nazaj«; en branilec vodi linijo." },
  izbijanje: { napaka: "Branilec čaka žogo za napadalcem.", popravek: "Prvi korak pred napadalca, pogled žoga–napadalec." },
  presing: { napaka: "Napadalec teče naravnost na branilca in pusti podajo na drugega.", popravek: "Tek v krivulji, ki zapre podajo na drugega branilca." },
  presingDolgo: { napaka: "Zadnja linija se spusti prezgodaj, razdalja do veznih je prevelika.", popravek: "Ostani, dokler podajalec ne dvigne glave; šestica pobira drugo žogo." },
  zunajNotri: { napaka: "Izmenjava na klic – nasprotnik jo vidi vnaprej.", popravek: "Izmenjava na pogled: notranji gre ven, ko ga pokriva branilec." },
  skoziLinijo: { napaka: "Podaja okoli linije namesto skozi.", popravek: "Telo odprto, podaja na pravo nogo med dva igralca prve linije." },
  prekNotranjega: { napaka: "Osmica se pokaže v liniji z napadalcem.", popravek: "Pokaži se med linijama in sprejmi na polobratu." },
  zavarovanje: { napaka: "Preveč igralcev pred žogo, zadaj ostaneta dva.", popravek: "Vedno 3 + 1 za žogo; šestica za žogo, ne v liniji z njo." },
  gradnjaNasp: { napaka: "Ekipa ne prepozna različice pritiska.", popravek: "V prvih 3 s pogled na napadalce: 2 napadalca = spust šestice, napadalec + krilo = spust osmice." },
  pritiskNasp: { napaka: "Vsak pritiska zase, brez sprožilca.", popravek: "Napadalec določi stran, ostali sledijo v isti sekundi." },
};

// ─── Gradniki ───
type Zap = "A" | "B" | "C";
const PRIPRAVA: Record<string, string> = {
  smer: "sprememba smeri: 4 × 10 m z rezom 45° in 90°",
  vzdrz: "vzdržljivost: podaje v trikotniku 12 m s tekom za žogo",
  pospesek: "pospešek: 4 × 10 m iz različnih začetnih položajev",
  hitrost: "največja hitrost: 3 stopnjevani teki 30 m (70–80–90 %)",
};
const og = (dur: number, zap: Zap, prip: keyof typeof PRIPRAVA): G => ({
  del: "uvodni", naslov: `Ogrevanje ${zap} + priprava (${PRIPRAVA[prip].split(":")[0]})`,
  cilj: "Segrevanje, mobilnost in aktivacija po sistemu ogrevanja ter priprava na glavni del.",
  prostor: "Celo igrišče 65 × 30 m.", igralci: `${VSI} Vratarji zadnje 4 min s trenerjem vratarjev.`, oprema: ["Stožci", "Žoge"],
  potek: [`Segrevanje 3 min, mobilnost 3 min, aktivacija 4 min (zaporedje ${zap}).`, `Priprava ${dur - 10} min – ${PRIPRAVA[prip]}.`],
  pravila: ["V mrazu segrevanje +2 min, nihče ne stoji."], poudarki: ["Doskok mehko, koleno nad prsti."],
  ...prazno, povezavaSTekmo: "Ogrevanje A/B/C – igralci ga po nekaj tednih izvajajo sami.", gk: "ogrevanje z ekipo, zadnje 4 min lovljenje in padci s trenerjem vratarjev",
});
const ogR = (dur: number): G => ({
  del: "uvodni", izvedba: [
    "Postavi 4 mreže 12 × 12 m v vrsti na eni polovici širine; druga polovica je za vratarje.",
    "Segrevanje in mobilnost B (7 min) ob mrežah: lahek tek, bočni korak, kroženje kolka, poskoki.",
    "Razdeli 4 × 7 v mreže: 5 zunanjih na stranicah, 2 branilca v sredini.",
    `Rondo 5v2: serije po 2 min, 40 s odmora (${dur - 7} min); kdor izgubi žogo, gre v sredino.`,
    "Razcepna podaja med branilcema = točka; zadnja serija v tempu tekme.",
  ], napake: N_RONDO,
  naslov: "Ogrevanje B (skrajšano) + rondo 5v2",
  cilj: "Segrevanje in hiter stik z žogo pred tekmo.",
  prostor: "4 mreže 12 × 12 m v vrsti; druga polovica širine za vratarje.", igralci: "4 × 7 = 28 igralcev v polju + 3 vratarji s trenerjem vratarjev = 31.", oprema: ["16 stožcev", "8 žog"],
  potek: ["Segrevanje in mobilnost (zaporedje B, 7 min).", `Rondo 5v2: serije po 2 min, 40 s odmora (${dur - 7} min).`],
  pravila: ["2 dotika, razcepna podaja = točka."], poudarki: ["Pogled pred sprejemom."], principi: ["N3"], progresija: [], regresija: [],
  povezavaSTekmo: "Enako kot ogrevanje pred tekmo.", diagram: D_RONDO4, gk: "ogrevanje vratarjev (lovljenje, padci)",
});
const rondo = (dur: number): G => ({
  del: "glavni", izvedba: [
    "Postavi 4 mreže 12 × 12 m v vrsti (razmik 4 m), ob vsaki mreži 2 rezervni žogi.",
    "V vsaki mreži 5 zunanjih na stranicah (na vsaki stranici vsaj eden), 2 branilca v sredini.",
    "Zunanji igrajo z 2 dotikoma; pred sprejemom pogled, kje sta branilca.",
    "Razcepna podaja med branilcema = točka; trener šteje točke po mrežah.",
    `Serije po 2 min, v 1 min odmora menjava branilcev (skupaj ${dur} min).`,
    "Vratarji na drugi polovici s trenerjem vratarjev: podaje z nogo in nizke žoge.",
  ], napake: N_RONDO,
  naslov: "Rondo 5v2 – sproščeno",
  cilj: "Veliko dotikov pri nizki intenzivnosti, pogled pred sprejemom.",
  prostor: "4 mreže 12 × 12 m v vrsti (60 m); druga polovica širine za vratarje.", igralci: "4 × 7 = 28 igralcev v polju + 3 vratarji s trenerjem vratarjev = 31.", oprema: ["16 stožcev", "8 žog"],
  potek: [`Serije po 2 min, 1 min odmora z menjavo branilcev (${dur} min skupaj).`],
  pravila: ["2 dotika; razcepna podaja = točka."], poudarki: ["Odprto telo (N3), gibanje za odprto linijo (N6)."], principi: ["N3", "N6"], progresija: ["1 dotik."], regresija: ["3 dotiki."],
  merila: ["Vsaka skupina ≥ 2 razcepni podaji na serijo"], povezavaSTekmo: "Kakovost prvega dotika pod pritiskom.", diagram: D_RONDO4, gk: "podaje z nogo in lovljenje nizkih žog s trenerjem vratarjev",
});
function intervali(dur: number, pct: number, n: number, t: number, o: number): G {
  const s = ser(dur, n, t, o);
  const raz = [16, 17, 18, 19, 20, 21].map((v) => `${v} → ${n2(Math.round((((v / 3.6) * 15 * pct) / 100 / 2 - 1) * 2) / 2)} m`).join(" · ");
  return {
    del: "glavni", izvedba: [
    "Celo igrišče: 3 proge 65 × 10 m; start na 5 m, obrat vsakega igralca označi barvni stožec po njegovem VIFT.",
    "Igralci so po VIFT razdeljeni v 3 skupine; v vsaki skupini 2 vala.",
    "Val 1 na pisk teče 15 s do svojega stožca in nazaj, val 2 hodi; po 15 s zamenjata.",
    `${n} serij po ${n2(t)} min, med serijami ${n2(o)} min hoje in voda.`,
    "Kdor dvakrat ne pride na start v 15 s, se premakne na krajšo razdaljo.",
    "Trener na sredini daje pisk in spremlja čas; vratarji tečejo v skupini 1.",
  ], napake: [
    { napaka: "Prvih 5 s prehitro, nato hoja.", popravek: "Enakomeren tempo: na obratu mora biti polovica časa (7–8 s)." },
    { napaka: "Obrat širok in z ustavljanjem.", popravek: "Nizko težišče, dotik črte z nogo, obrat na zunanji nogi." },
  ],
  naslov: `Intervali 15/15 po VIFT (${pct} %)`,
    cilj: "Aerobna moč z individualno razdaljo (vsak na svoji ravni).",
    prostor: "Celo igrišče: 3 proge 65 × 10 m, start na 5 m, obrat na individualni razdalji.", igralci: "3 skupine po VIFT ~10 + 10 + 11 = 31 (vratarji v skupini 1); v vsaki skupini 2 vala.", oprema: ["Barvni stožci po VIFT", "Piščalka"],
    potek: [s.txt, "Val 1 teče 15 s tja in nazaj, val 2 počiva 15 s, nato zamenjata."],
    pravila: [`Obrat (VIFT km/h → m): ${raz}.`, "Kdor dvakrat ne pride na start v 15 s, gre na krajšo razdaljo.", ...(pct === 90 ? ["Prehod s T1: v T1 85 % VIFT (ponovni vstop, teden testov), v T2 90 % – razdalje so daljše za ≈ 6 %, cona ≈ 160–175 utripov/min."] : [])],
    poudarki: ["Enakomeren tempo, obrat z nizkim težiščem.", "Pasivni počitek (hoja)."], ...prazno,
    intervali: s.intervali, merila: ["≥ 80 % igralcev pride na start v 15 s pri vseh tekih"],
    povezavaSTekmo: "Ponavljanje intenzivnih tekov s kratkim odmorom (pritisk, vračanje).", diagram: D_INTERVALI, gk: "intervali v skupini 1",
  };
}
const rsa = (dur: number, serije: number, pon: number, m: number): G => ({
  del: "glavni", izvedba: [
    `7 prog po 4 m vzdolž igrišča; stožci na startu in na ${m} m, na koncu stožec za krivuljo.`,
    "Na vsaki progi 2 para izmenično: ko prvi par konča, štarta drugi.",
    `Šprint ${m} m, na koncu krivulja okoli stožca in zaustavitev v obrambni drži – kot pritisk na branilca.`,
    `${serije} seriji × ${pon} šprintov, 20 s med šprinti (hoja nazaj), 3 min med serijama.`,
    "Trener na eni progi meri prvi in zadnji šprint (padec ≤ 10 %).",
  ], napake: [
    { napaka: "Krivulja prepozno – igralec preteče stožec in se ustavi naravnost.", popravek: "Krivulja začne 3 m pred stožcem, zadnji koraki kratki." },
    { napaka: "Igralci varčujejo moč za naslednje šprinte.", popravek: "Vsak šprint na polno; ko čas pade več kot 10 %, igralec konča serijo." },
  ],
  naslov: `RSA – ponavljajoči šprinti v obliki pritiska (${serije} × ${pon} × ${m} m)`,
  cilj: "Sposobnost ponavljanja šprintov s kratkim odmorom, v gibu pritiska (krivulja, zaustavitev).",
  prostor: "7 prog po 4 m (28 m širine) vzdolž igrišča.", igralci: "14 parov igralcev v polju (2 para na progo izmenično) + 3 vratarji s trenerjem vratarjev = 31.", oprema: ["28 stožcev", "Štoparica"],
  potek: [`${serije} seriji × ${pon} šprintov ${m} m z zaustavitvijo in krivuljo na koncu (kot pritisk na branilca), 20 s med šprinti, 3 min med serijama.`, `Ostanek do ${dur} min: razlaga in voda.`],
  pravila: ["Vsak šprint maksimalno; čas zadnjega ≤ 110 % najboljšega.", "RSA (ponavljajoči šprinti) je specialna vzdržljivost, ne trening največje hitrosti – zato kratek odmor 20 s.", "Ciljna cona: > 175 utripov/min v drugi polovici serije; obnova 48–72 h."], poudarki: ["Krivulja pred zaustavitvijo zapre notranjo podajo."], ...prazno,
  intervali: `RSA ${serije} × ${pon} × ${m} m · 20 s med šprinti · 3 min med serijama · ≈ ${serije * pon * m} m`, merila: ["Padec hitrosti ≤ 10 % v seriji (izmeri trener na eni progi)"],
  povezavaSTekmo: "Ponavljajoči šprinti v fazi pritiska.", diagram: D_PROGE, gk: "odrivi in reakcija na strel od blizu s trenerjem vratarjev",
});
// Moč: lastna teža + v paru (U-15 metodološka odločitev: brez zunanjih bremen), tempo 3-1-1, 30 s med vajami, 2 min med krogi.
// Struktura priprav: osnovna moč ≈ 50 %, repetitivna ≈ 30 %, eksplozivna ≈ 20 %. Pliometrija: T1–T2 40–60, T3–T5 80–100, T7–T9 60–80 kontaktov.
const MOC: Record<string, [string, string[], string, number]> = {
  osnovni: ["Osnovni program moči (lastna teža, v paru)", ["2 kroga: počep 10 · izpadni korak 6/nogo · nordijski upogib 4 · kopenhagenska opora 2 × 15 s/stran · deska 30 s.", "Pliometrija – tehnika doskoka: 2 × 8 sonožnih poskokov + 2 × 6 doskokov s stožca + 2 × 5 enonožnih doskokov/nogo = 48 kontaktov (okvir 40–60)."], "T1–T2: tehnika pred obremenitvijo.", 2],
  st2: ["Program moči – stopnja 2 (lastna teža, v paru)", ["3 krogi: počep 12 · bočni izpad 6/stran · enonožni mrtvi dvig 6/nogo · nordijski upogib 5 · kopenhagenska opora 2 × 20 s · deska z dvigom noge 30 s.", "Pliometrija (nizka): 3 × 6 skokov iz polčepa z mehkim doskokom + 3 × 5 enonožnih doskokov/nogo = 48 kontaktov (okvir 40–60)."], "Več ponovitev, ista tehnika (repetitivna moč).", 3],
  enonoz: ["Program moči – razvoj (enonožna moč)", ["3 krogi: bolgarski počep 6/nogo · enonožni most 8/nogo · stopanje na klop 6/nogo · nordijski upogib 5 · kopenhagenska opora 2 × 20 s.", "Pliometrija (nizka → srednja): 3 × 10 sonožnih poskokov na mestu + 3 × 6 enonožnih poskokov/nogo + 3 × 6 skokov v daljino z doskokom = 84 kontaktov (okvir 80–100)."], "Enonožno = bližje gibom v igri.", 3],
  st3: ["Program moči – razvoj (stopnja 3: specialna in enonožna moč + srednja pliometrija)", ["3 krogi: počep s skokom 6 · bolgarski počep 8/nogo · enonožni mrtvi dvig 8/nogo · nordijski upogib 6 · kopenhagenska opora 2 × 25 s · bočna deska 30 s.", "Pliometrija (srednja), po krogih: 3 × 6 skokov čez nizke ovire (30 cm) + 3 × 6 enonožnih poskokov/nogo + 3 × 6 skokov v daljino = 72 kontaktov + 18 skokov iz počepa s skokom = 90 kontaktov (okvir 80–100)."], "Hitrost izvedbe navzgor, kontrola navzdol.", 3],
  max: ["Program moči – največji volumen priprav (T5)", ["4 krogi: počep s skokom 6 · bolgarski počep 8/nogo · stopanje na klop 8/nogo · nordijski upogib 6 · kopenhagenska opora 2 × 25 s · deska 40 s.", "Pliometrija (srednja): 24 skokov iz počepa s skokom + 4 × 4 enonožnih poskokov/nogo + 4 × 6 skokov v daljino = 80 kontaktov (okvir 80–100)."], "Najvišji volumen; naslednji teden razbremenitev.", 4],
  razb: ["Program moči – razbremenitev (−40 % volumna)", ["2 kroga (namesto 4) brez utrujanja: počep s skokom 4 · bolgarski počep 6/nogo · stopanje na klop 6/nogo · nordijski upogib 4 · kopenhagenska opora 2 × 20 s · deska 30 s.", "Pliometrija: le 8 skokov iz počepa s skokom + 2 × 6 sonožnih poskokov = 20 kontaktov. RPE vaje ≤ 5 – nihče ne gre do utrujenosti."], "Volumen dol, kakovost in hitrost izvedbe ostaneta.", 2],
  vzdr: ["Program moči – vzdrževanje (T8)", ["2 kroga: počep s skokom 6 · skok v daljino 6 · enonožni poskoki 6/nogo · bolgarski počep 6/nogo · kopenhagenska opora 2 × 20 s (nordijski upogib 4 samo v 1. krogu).", "Pliometrija: 2 × (6 + 6 + 12) + 2 × 6 sonožnih poskokov čez ovire = 60 kontaktov (okvir 60–80)."], "Ohranimo moč brez utrujenosti – 48 h pred generalko.", 2],
};
const moc = (dur: number, k: keyof typeof MOC): G => ({
  del: "glavni", naslov: MOC[k][0], cilj: `Moč spodnjih okončin in preventiva (zadnja loža, primikalke, trup) – ${MOC[k][2].replace(/\.$/, "").toLowerCase()}.`,
  prostor: "Polovica igrišča 32 × 30 m, pari v 3 vrstah.", igralci: "14 parov igralcev v polju + 3 vratarji kot trojica = 31.", oprema: ["Podloge", "Klopi ali stožci za stopanje", "Nizke ovire ali stožci"],
  potek: [...MOC[k][1], "Tempo 3-1-1 (3 s navzdol, 1 s zadrži, 1 s navzgor); pri skokih hitro navzgor, mehek doskok.", `Med vajami 30 s menjava v paru, med krogi 2 min (skupaj ${dur} min).`],
  pravila: ["Partner popravlja tehniko: koleno nad prsti, raven hrbet.", "Lastna teža in partner (U-15) – brez zunanjih bremen in brez dela do odpovedi."],
  poudarki: [MOC[k][2], "Nordijski upogib: 3 s navzdol, padec ujemi z rokami.", "Struktura moči v pripravah: osnovna ≈ 50 % · repetitivna ≈ 30 % · eksplozivna ≈ 20 %."], principi: [], progresija: [],
  regresija: ["Igralec v hitri rasti (PHV): −10 % volumna (en krog manj ali −2 ponovitvi), −10 % pliometrije, brez skokov ob bolečini v kolenu ali peti."],
  intervali: `${MOC[k][3]} ${MOC[k][3] === 2 ? "kroga" : "krogi"} · 30 s med vajami · 2 min med krogi · tempo 3-1-1 · ${MOC[k][1][1].match(/= (\d+) kontaktov/g)?.pop()?.replace("= ", "") ?? "pliometrija po zapisu"}`,
  merila: ["Trener preveri tehniko vsakega para pri dveh vajah"], povezavaSTekmo: "Preventiva poškodb in osnova za hitrost.", gk: "program moči kot trojica",
});
const kontrast = (dur: number, pol: boolean): G => ({
  del: "glavni", izvedba: [
    "7 prog po 4 m; na vsaki progi ovire (ali stožci) na 2 m in nato proga 10 m za šprint.",
    "Igralec naredi 5 počepov s partnerjem na hrbtu ali 5 počasnih bolgarskih počepov.",
    "Takoj 3 sonožni skoki čez ovire z mehkim doskokom.",
    "Takoj šprint 10 m – partner opazuje prvi korak.",
    `${pol ? 2 : 4} serije, med serijami 2–3 min aktivnega odmora; vloge v paru se menjajo.`,
  ], napake: [
    { napaka: "Pri skokih dolg stik s tlemi (»sedenje« v doskoku).", popravek: "Kratek, odziven stik – »tla so vroča«." },
    { napaka: "Predolg premor med močjo in šprintom.", popravek: "Prehod v 3 s – kontrast deluje le takoj." },
  ],
  naslov: `Moč-hitrost: kontrastne vaje${pol ? " (polovica volumna)" : ""}`,
  cilj: "Prenos moči v hitrost: počep → skok → šprint 10 m.",
  prostor: "7 prog po 4 m vzdolž igrišča.", igralci: "14 parov igralcev v polju + 3 vratarji (skoki in odrivi s trenerjem vratarjev) = 31.", oprema: ["Stožci", "Ovire 30 cm (neobvezno)"],
  potek: [`Pliometrija pred kontrastom: ${pol ? "2 × 6 sonožnih poskokov + 2 × 4 enonožnih/nogo = 28" : "3 × 8 sonožnih poskokov + 3 × 4 enonožnih/nogo = 48"} kontaktov.`, `${pol ? 2 : 4} serije: 5 počepov s partnerjem na hrbtu ali počasnih bolgarskih počepov → 3 sonožni skoki čez ovire → šprint 10 m (skupaj ${pol ? 34 : 60} kontaktov, okvir ${pol ? "T9: polovica, ≈ 30–40" : "T7: 60–80"}).`, `Med serijami 2–3 min aktivnega odmora (hoja, podaje v paru) – šprint vedno spočit (skupaj ${dur} min).`],
  pravila: ["Šprint maksimalno, skoki z mehkim doskokom.", "Edini blok moči v tednu (T6–T9: moč 1 × na teden)."], poudarki: ["Čim krajši stik s tlemi pri skokih."], principi: [], progresija: [], regresija: ["Igralec v hitri rasti: brez ovir, 2 skoka, −10 % volumna."],
  intervali: `${pol ? 2 : 4} serije · 2–3 min aktivnega odmora · ${pol ? 34 : 60} kontaktov · ≈ ${pol ? 20 : 40} m šprinta`,
  merila: ["Vsak šprint 10 m maksimalno (trener opazuje prvi korak)"], povezavaSTekmo: "Eksplozivnost v prvih korakih dvoboja.", diagram: D_PROGE, gk: "odrivi v stran in padci s trenerjem vratarjev",
});
// Hitrost po ponavljalni metodi: ≥ 95 %, šprint do ~6 s (15–30 m), 2–3 min aktivnega odmora med ponovitvami,
// 7–10 min med serijami. [naslov, vsebina serije 1, vsebina serije 2 (ali null = 1 serija), ponovitev v seriji, metri skupaj]
const HITROST: Record<string, [string, string, string | null, number, number]> = {
  vodenje: ["Pospešek, reakcija in hitrost z žogo", "2 × pospešek 10 m iz različnih položajev + 1 × vodenje 15 m na signal", "1 × pospešek 10 m + 1 × prvi dotik v prostor in šprint 10 m + 1 × vodenje 15 m", 3, 90],
  cod: ["Pospešek in sprememba smeri 90°", "1 × 5-10-5 + 1 × rez 90° (10 + 10 m) + 1 × leteči 15 m (zalet 15 m)", "isto kot serija 1", 3, 140],
  codLeteci: ["Pospešek, sprememba smeri in leteči šprinti", "1 × 5-10-5 + 1 × rez 90° (10 + 10 m) + 2 × leteči 20 m (zalet 15 m)", "isto kot serija 1", 4, 220],
  leteci: ["Največja hitrost: leteči šprinti", "2 × zalet 15 m + leteči 20 m + 1 × krivuljni šprint 20 m", "isto kot serija 1", 3, 180],
  reakcija: ["Kratki šprinti z reakcijo (5–15 m)", "lovljenje v paru na signal (roka, barva, zvok), ulovi partnerja v 10–15 m", null, 4, 40],
  razb: ["Hitrost (razbremenitev): prvi koraki in ena serija letečih", "3 × prvi trije koraki (5 m) + 3 × leteči 15 m (zalet 15 m)", null, 6, 105],
  svezina: ["Hitrost (svežina): reakcijski šprinti 5–10 m in 2 leteča", "2 × reakcija 5–10 m na signal", "2 × leteči 15 m (zalet 15 m)", 2, 80],
  zahrbet: ["Leteči šprinti + sprejmi – vrni – tek za hrbet", "1 × leteči 15 m (zalet 15 m) + 2 × v paru: sprejmi, vrni, takoj tek 15 m v prostor za podajo", "isto kot serija 1", 3, 120],
};
const PAVZA = {
  moc: "Moč B – trup in preventiva (osnovna moč, nizka intenzivnost): deska 30 s · bočna deska 20 s/stran · dvig medenice 10 · kopenhagenska opora 15 s/stran; brez skokov in brez nordijskega upogiba",
  tehnika: "tehnika z žogo nizke intenzivnosti: podaje in sprejem v paru na 10 m, žongliranje",
};
/** Hitrost; pavza = kaj igralci delajo 7 min med serijama (T1–T5 moč B, od T6 tehnika). */
const hitrost = (dur: number, k: keyof typeof HITROST, pavza: keyof typeof PAVZA = "tehnika"): G => {
  const [naslov, s1, s2, pon, m] = HITROST[k];
  const dve = s2 !== null;
  const n = k === "reakcija" ? Math.max(2, Math.min(4, Math.floor((dur - 2) / 2.5))) : pon;
  const metri = k === "reakcija" ? n * 10 : m;
  const serija1 = k === "reakcija" ? `${n} × ${s1}` : s1;
  const intervali = `${dve ? "2 seriji" : "1 serija"} × ${n} šprinti (≥ 95 %) · 2–3 min aktivnega odmora med ponovitvami${dve ? " · 7 min med serijama" : ""} · ≈ ${metri} m`;
  return {
    del: "glavni", izvedba: [
      "7 prog po 4 m vzdolž igrišča; stožci na startu, pri 5, 10, 15 (20, 30) m in na koncu izteka.",
      "Na vsaki progi 2 para izmenično; vratarji delajo reakcijo s trenerjem vratarjev.",
      `Serija 1: ${serija1}.`,
      "Vsaka ponovitev ≥ 95 %; med ponovitvami 2–3 min aktivnega odmora (hoja nazaj, podaje v paru ob progi).",
      dve ? `Med serijama 7 min: ${PAVZA[pavza]}. Serija 2: ${s2 === "isto kot serija 1" ? s1 : s2}.` : "Ena serija – kakovost pred številom.",
      "Ko igralec opazno upočasni, zanj končamo.",
    ], napake: N_HITROST,
    naslov, cilj: `${naslov.replace(/^Hitrost \((razbremenitev|svežina)\): /, "")} po ponavljalni metodi: ≥ 95 %, malo ponovitev, 2–3 min odmora${k === "reakcija" ? " – svežina pred tekmo" : ""}.`,
    prostor: "7 prog po 4 m (28 m) vzdolž igrišča, 15–30 m šprinta + iztek.", igralci: "14 parov igralcev v polju (2 para na progo) + 3 vratarji reakcija s trenerjem vratarjev = 31.", oprema: ["28 stožcev", ...(k === "vodenje" ? ["Žoge"] : []), ...(dve && pavza === "moc" ? ["Podloge"] : [])],
    potek: [
      `Serija 1: ${serija1} – med ponovitvami 2–3 min aktivnega odmora (hoja nazaj, podaje v paru).`,
      ...(dve ? [`Med serijama 7 min: ${PAVZA[pavza]}.`, `Serija 2: ${s2 === "isto kot serija 1" ? s1 : s2}.`] : [k === "reakcija" ? "Dan pred tekmo samo 1 serija – svežina." : "Ena serija (razbremenitev)."]),
      `Volumen šprintov: ≈ ${metri} m (šprint do ~6 s, 15–30 m). Skupaj ${dur} min z razlago.`,
    ],
    pravila: ["Intenzivnost ≥ 95 %; med ponovitvami 2–3 min, med serijama 7–10 min – ko igralec upočasni, končamo."],
    poudarki: ["Nagib naprej v prvih korakih, sproščena ramena pri največji hitrosti."], principi: [], progresija: [], regresija: ["−1 ponovitev ob utrujenosti; igralec v hitri rasti −10 % razdalje."],
    intervali, merila: ["Vsaka ponovitev maksimalno (brez upočasnjevanja na koncu)"], povezavaSTekmo: "Hitrost v prehodih in dvobojih.", diagram: D_PROGE, gk: "reakcija na strele od blizu s trenerjem vratarjev (malo ponovitev)",
  };
};
const KANAL: Record<string, [string, string, string]> = {
  osnovni: ["1v1 v kanalu: usmeri in odvzemi", "Brez drsnega starta.", "Kanal 10 m → 12 m."],
  drsni: ["1v1 v kanalu: pokrivanje, usmerjanje in odvzem (drsni start na koncu)", "Drsni start samo od strani, na koncu kanala in le na mehki podlagi.", "Brez drsnega starta."],
  finta: ["Finta in 1v1 v kanalu na 2 mala vrata", "Napadalec zadene eno od 2 malih vrat na koncu kanala; gol po finti = 2.", "Branilec pasiven 2 s."],
};
function kanal(dur: number, k: keyof typeof KANAL, n: number, t: number, o: number): G {
  const s = ser(dur, n, t, o);
  return {
    del: "glavni", izvedba: [
    "Postavi 7 kanalov 20 × 10 m (3 vzdolž × 3 počez, 2 prosta za vratarje); v vsakem kanalu 4 igralci.",
    "Branilec poda žogo napadalcu na drugi strani kanala in takoj steče proti njemu.",
    "Zadnje 3 m kratki koraki, bočna drža; napadalec skuša z vodenjem prečkati črto (največ 8 s).",
    KANAL[k][1],
    `${n} serij po ${n2(t)} min, odmor ${n2(o)} min; po seriji menjava vlog.`,
  ], napake: [
    { napaka: "Branilec prileti s polno hitrostjo in ga napadalec preigra.", popravek: "Zadnje 3 m zaviraj s kratkimi koraki; ustavi se na 1,5 m." },
    { napaka: "Branilec stoji naravnost in pusti obe strani.", popravek: "Bočna drža, notranjost zaprta – napadalca usmeri ven." },
  ],
  naslov: KANAL[k][0], cilj: "Branilec zapre notranjost in odvzame v pravem trenutku; napadalec napade s hitrostjo.",
    prostor: "7 kanalov 20 × 10 m (3 vzdolž × 3 počez, 2 prosta za vratarje).", igralci: "7 × 4 = 28 igralcev v polju + 3 vratarji v 2 prostih kanalih = 31.", oprema: ["28 stožcev", "14 žog", k === "finta" ? "14 malih vrat" : "—"],
    potek: [s.txt, "Branilec poda in zapira; napadalec prečka črto z vodenjem.", KANAL[k][1]], pravila: ["Akcija največ 8 s.", "Po seriji menjava vlog."],
    poudarki: ["Zadnje 3 m kratki koraki, bočna drža, sprednja noga zapira notranjost."], principi: ["O2"], progresija: ["Napadalec dobi podporo za povratno podajo."], regresija: [KANAL[k][2]],
    intervali: s.intervali, merila: ["Branilec usmeri napadalca ven v ≥ 6 od 10 akcij"], povezavaSTekmo: "Dvoboji 1v1 na boku in v sredini.", diagram: D_KANAL, gk: "izhodi pod noge iz hoje, padci na mehko",
  };
}
const TROJKA: Record<string, [string, string, string[]]> = {
  osnovni: ["Pozicijski rondo: vezna trojka + 4 zunanji proti 3", "Točka: podaja od zunanjega skozi sredino do zunanjega.", ["N2", "N3", "N4"]],
  gns: ["Gor – nazaj – skozi: vezna trojka + 4 zunanji proti 3 s protipritiskom 5 s", "Točka: gor (v trojko) – nazaj – skozi (do nasprotnega zunanjega); po izgubi trojka 5 s pritiska.", ["N6", "PO2"]],
  struktura: ["Vezna trojka v strukturi 3-5: širina, globina, koridorji", "Zunanji stojijo v 5 koridorjih; točka za podajo v koridor, ki ga ni zasedel noben branilec.", ["N4", "N5"]],
};
function trojka(dur: number, k: keyof typeof TROJKA, n: number, t: number, o: number): G {
  const s = ser(dur, n, t, o);
  return {
    del: "glavni", izvedba: [
    "Postavi 3 mreže 20 × 24 m v vrsti (2,5 m razmika).",
    "V vsaki mreži 4 zunanji na stranicah (eden je vratar), v sredini vezna trojka (6, 8, 8) proti 3 branilcem.",
    "Trojka se postavi v trikotnik: šestica ni v liniji z osmicama in žogo.",
    TROJKA[k][1],
    `${n} serij po ${n2(t)} min, odmor ${n2(o)} min; po vsaki seriji 3 branilci zamenjajo trojko.`,
  ], napake: [
    { napaka: "Trojka stoji v ravni liniji, podaja ne gre skozi.", popravek: "Trikotnik: eden globoko, dva med branilci – vedno dve podajni liniji." },
    { napaka: "Sprejem z zaprtim telesom, igralec se mora obrniti.", popravek: "Sprejem z odprtim telesom v smer naslednje podaje." },
  ],
  naslov: TROJKA[k][0], cilj: "Vezna trojka (6, 8, 8) se postavlja v trikotnik; igra skozi sredino.",
    prostor: "3 mreže 20 × 24 m v vrsti (3 × 20 + 2 × 2,5 = 65 m).", igralci: "10 + 10 + 11 (3 + 4 proti 3; v vsaki mreži en zunanji = vratar, v tretji dodaten joker) = 31.", oprema: ["12 stožcev", "9 žog", "3 barve majic"],
    potek: [s.txt, "Po vsaki seriji 3 branilci ↔ vezna trojka."], pravila: ["Zunanji 2 dotika, trojka prosto.", TROJKA[k][1]],
    poudarki: ["Šestica ni v isti liniji kot žoga in osmica.", "Sprejem z odprtim telesom v smer igre."], principi: TROJKA[k][2], progresija: ["Trojka 2 dotika."], regresija: ["Branilca 2."],
    intervali: s.intervali, rotacije: "Branilci ↔ trojka po vsaki seriji.", merila: ["Vsaka mreža ≥ 3 točke na serijo"], povezavaSTekmo: "Ista postavitev trojke kot na tekmi.", diagram: D_RONDO_TROJKA, gk: "zunanji igralec v rondu (podaje z nogo)",
  };
}
// Polovici: vratar + 7 proti 7 na dveh polovicah (z različicami vsebine)
const POLV: Record<string, { naslov: string; cilj: string; pravila: string[]; poudarki: string[]; principi: string[]; merila: string[]; tekma: string; diagram: Diagram; pro: string; reg: string }> = {
  izhod: { naslov: "Izhod z vratarjem in šestico proti pritisku", cilj: "Vratar → branilec → šestica → napredovanje v ciljno cono.", pravila: ["Modri: točka v ciljni coni (5 m ob sredini).", "Rdeči: 5 pritiska, 2 v ciljni coni; po osvojitvi napadajo gol (2 točki)."], poudarki: ["Branilca razprta do bočnih črt.", "Šestica med napadalcema, odprto telo."], principi: ["N1", "N2", "N3"], merila: ["Modri v ciljno cono v ≥ 4 od 10 začetkov"], tekma: "Izhodi skozi šestico na tekmi.", diagram: D_IZHOD, pro: "Rdeči pritiskajo s 6.", reg: "Rdeči pritiskajo s 4." },
  izhodNizka: { naslov: "Struktura gradnje (nizka intenzivnost)", cilj: "Ponoviti vzorec izhoda pred tekmo.", pravila: ["Rdeči pritiskajo v kasu (3, nato 5); po osvojitvi vrnejo žogo vratarju."], poudarki: ["Trener ustavi največ 3-krat na serijo in pokaže rešitev."], principi: ["N1", "N2"], merila: ["≥ 3 izhodi skozi šestico na serijo"], tekma: "Vzorec za tekmo.", diagram: D_IZHOD, pro: "—", reg: "—" },
  prostiCB: { naslov: "Prosti centralni branilec: vstop z vodenjem", cilj: "Ko napadalec ne pritiska, branilec z vodenjem vstopi v prostor in pritegne vezista.", pravila: ["Rdeči: 1 napadalec za 2 branilca – eden je vedno prost.", "Točka: vodenje čez 10 m + podaja naprej."], poudarki: ["Vodi, dokler te nihče ne napade; ko pride vezist – podaj, kamor je odšel."], principi: ["N2", "N6"], merila: ["Prosti branilec vstopi z vodenjem v ≥ 5 od 10 začetkov"], tekma: "Število vstopov z vodenjem na tekmi.", diagram: D_IZHOD, pro: "Rdeči pritiskajo z 2.", reg: "Rdeči samo zapirajo." },
  menjava: { naslov: "Menjava strani prek šestice", cilj: "Pritegniti nasprotnika na eno stran in prek šestice preigrati na drugo.", pravila: ["Gol velja samo po menjavi strani (žoga prečka sredino širine).", "Šestica največ 2 dotika."], poudarki: ["Šestica sprejme na stran, kamor bo podala.", "Bočni na drugi strani širok in visok."], principi: ["N5", "N2"], merila: ["≥ 3 menjave strani prek šestice na igro"], tekma: "Menjave strani na tekmi.", diagram: D_IZHOD, pro: "Šestica 1 dotik.", reg: "Gol velja tudi brez menjave (dvojno po njej)." },
  blokTrojka: { naslov: "Vezna trojka v fazi branjenja: vratar + 4 + 3 proti 7", cilj: "Zapreti sredino in nasprotnika usmeriti na stran.", pravila: ["Rdeči (blok): osvojitev in podaja v mala vrata = točka.", "Modri: gol na velik gol."], poudarki: ["Vezisti ≤ 10 m pred branilci, šestica zapira podajo v napadalca."], principi: ["O3", "O4"], merila: ["Nasprotnik pride skozi sredino ≤ 2-krat na igro"], tekma: "Podaje nasprotnika skozi sredino na tekmi.", diagram: D_BLOK, pro: "Modri imajo jokerja.", reg: "Modri 6." },
  blok: { naslov: "Srednji blok: kompaktnost in usmerjanje na stran", cilj: "Razdalja med linijama ≤ 16 m (na polovici), usmerjanje na bok in osvojitev.", pravila: ["Rdeči: osvojitev + podaja v mala vrata = točka.", "Modri: gol na velik gol."], poudarki: ["Klic »stran«: vsi en korak proti žogi.", "Branilci držijo linijo, vezisti zapirajo sredino."], principi: ["O3", "O2", "O1"], merila: ["Linijska razdalja ≤ 16 m (trener preveri ob ustavitvah)", "≥ 3 osvojitve na igro"], tekma: "Kompaktnost ≤ 35 m na tekmi.", diagram: D_BLOK, pro: "Skupni znak »ZDAJ« za pritisk.", reg: "Modri 6." },
  linija: { naslov: "Linija štirih: zaprta in odprta žoga, pritisk – kritje – ravnotežje", cilj: "Obrambna linija se na zaprto žogo dvigne, na odprto spusti; ena bližnja – pritisk, ostali kritje.", pravila: ["Rdeči: 4 + 6 + vratar (+ 8 kot 7. igralec) brani, modri 7 napadajo.", "Ko trener zakliče »zaprta/odprta«, linija reagira."], poudarki: ["Klici: »gor«, »stoj«, »nazaj«.", "Razdalja med branilci 8–10 m."], principi: ["O3", "O4"], merila: ["Linija pravilno reagira na ≥ 8 od 10 klicev"], tekma: "Prepovedani prostori za obrambno linijo na tekmi.", diagram: D_BLOK, pro: "Brez klicev trenerja.", reg: "Hoja v prvi seriji." },
  izbijanje: { naslov: "Izbijanje pred napadalcem: predložki in prodorne podaje", cilj: "Branilec pride pred napadalca in izbije z nogo ali glavo v širino.", pravila: ["3 branilci + vratar proti 3 napadalcem, servis s krila in iz sredine.", "Glava: največ 8 lahkih na igralca."], poudarki: ["Pogled žoga–napadalec, prvi korak pred napadalca."], principi: ["O6", "O5"], merila: ["≥ 7 od 10 žog izbitih ali ujetih"], tekma: "Prejeti predložki na tekmi.", diagram: D_KRILO, pro: "4 napadalci.", reg: "Žoge z roko." },
  presing: { naslov: "Visok pritisk 1-4-3-3 proti gradnji", cilj: "Usklajen pritisk na sprožilec (podaja na branilca, slab sprejem, podaja nazaj).", pravila: ["Modri pritiskajo, rdeči gradijo z vratarjem (vratar + 7).", "Osvojitev v coni 14 m = 2 točki, gol v 10 s = 3."], poudarki: ["Napadalec teče v krivulji in zapre podajo na drugega branilca.", "Krilo pritisne bočnega, ko je žoga pri branilcu."], principi: ["O1", "O2"], merila: ["≥ 3 osvojitve v coni na igro"], tekma: "Osvojitve na nasprotnikovi polovici.", diagram: D_PRESING, pro: "Rdeči smejo igrati dolgo.", reg: "Rdeči 6." },
  presingDolgo: { naslov: "Visok pritisk proti gradnji, ki igra tudi dolgo", cilj: "Pritisk + varovanje globine: ko nasprotnik igra dolgo, zadnja linija zmaga drugo žogo.", pravila: ["Rdeči smejo igrati dolgo čez pritisk.", "Modri: točka za osvojitev druge žoge."], poudarki: ["Zadnja linija se ne spusti prezgodaj, šestica pobira drugo žogo."], principi: ["O1", "O2", "O5"], merila: ["Modri zmagajo ≥ 6 od 10 drugih žog"], tekma: "Druge žoge na tekmi.", diagram: D_PRESING, pro: "Rdeči imajo jokerja.", reg: "Rdeči le kratko." },
  zunajNotri: { naslov: "Izmenjava zunaj–notri proti pokrivanju človek na človeka", cilj: "Notranji gre ven, bočni vstopi noter – ustvarimo prostega igralca.", pravila: ["Rdeči pokrivajo človek na človeka in pritiskajo na sprožilec.", "Točka: podaja v igralca, ki je vstopil v notranji prostor."], poudarki: ["Izmenjava na pogled, ne na klic."], principi: ["N4", "N5"], merila: ["≥ 3 uspešne izmenjave na igro"], tekma: "Izhod zunaj–notri na tekmi (T5, T7).", diagram: D_ZUNAJ, pro: "Rdeči 7 + joker.", reg: "Rdeči le zapirajo." },
  skoziLinijo: { naslov: "Gradnja od zadaj: podaja skozi linijo", cilj: "Vratar + 7 proti 6 – podaja skozi prvo linijo pritiska v vezista ali napadalca.", pravila: ["Modri: točka za podajo skozi linijo in vodenje v cono.", "Rdeči po osvojitvi napadajo gol."], poudarki: ["Telo odprto, podaja na pravo nogo."], principi: ["N1", "N4"], merila: ["≥ 4 podaje skozi linijo na igro"], tekma: "Podaje skozi prvo linijo.", diagram: D_IZHOD, pro: "Rdeči 7.", reg: "Rdeči 5." },
  prekNotranjega: { naslov: "Igra s prvo tretjino: izhod prek notranjega šteje", cilj: "Izhod prek notranjega vezista (8) in 5 s pritiska po izgubi.", pravila: ["Izhod prek notranjega = 2 točki, prek boka = 1.", "Po izgubi 5 s protipritiska."], poudarki: ["Osmica se pokaže med linijama, sprejme na polobratu."], principi: ["N4", "PO2"], merila: ["≥ 2 izhoda prek notranjega na igro"], tekma: "Izhodi prek notranjega na tekmi.", diagram: D_NOTRANJI, pro: "Rdeči 7.", reg: "Rdeči 5." },
  zavarovanje: { naslov: "Zavarovanje 3 + 1 in prehod v obrambo", cilj: "Med napadom ostanejo 3 branilci + šestica za žogo; po izgubi takoj pritisk ali umik.", pravila: ["Modri napadajo z največ 4 igralci pred žogo.", "Rdeči po osvojitvi protinapad na mala vrata."], poudarki: ["Šestica za žogo, ne v liniji z njo."], principi: ["PO1", "PO3"], merila: ["Rdeči v protinapadu zadenejo ≤ 2-krat na igro"], tekma: "Prejeti protinapadi.", diagram: D_ZAVAR, pro: "—", reg: "—" },
  gradnjaNasp: { naslov: "Naša gradnja proti pritisku nasprotnika (različici A/B)", cilj: "Izbrati pravo rešitev glede na pritisk nasprotnika: spust šestice ali osmice.", pravila: ["Rdeči posnemajo pritisk nasprotnika (A: 2 napadalca, B: napadalec + krilo).", "Točka v ciljni coni."], poudarki: ["Prepoznaj različico v prvih 3 s."], principi: ["N1", "N2"], merila: ["Pravilna rešitev v ≥ 7 od 10 začetkov"], tekma: "Plan za 13. 3.", diagram: D_IZHOD, pro: "—", reg: "—" },
  pritiskNasp: { naslov: "Naš pritisk proti gradnji nasprotnika (različici A/B)", cilj: "Skupni sprožilec glede na gradnjo nasprotnika.", pravila: ["Rdeči gradijo kot nasprotnik (A: s tremi, B: s štirimi).", "Osvojitev v coni = 2 točki."], poudarki: ["Napadalec določi stran, ostali sledijo."], principi: ["O1", "O2"], merila: ["≥ 3 osvojitve v coni na igro"], tekma: "Plan za 13. 3.", diagram: D_PRESING, pro: "—", reg: "—" },
};
function polovici(dur: number, k: keyof typeof POLV, n: number, t: number, o: number): G {
  const v = POLV[k]; const s = ser(dur, n, t, o);
  return {
    del: "glavni", izvedba: [
      "Razdeli igrišče na 2 polovici 32 × 30 m; na čelni črti vsake prenosni gol, na sredini 2 mala vrata ali ciljna cona (glej skico).",
      "Na vsaki polovici vratar + 7 modrih proti 7 rdečim; tretji vratar menja po seriji.",
      `Pravilo: ${v.pravila[0]}`,
      "Vsak začetek pri vratarju ali trenerju; akcija teče do gola, osvojitve ali izhoda žoge.",
      `Poudarek: ${v.poudarki[0]}`,
      `${n} serij po ${n2(t)} min, odmor ${n2(o)} min; po 2. seriji ekipi zamenjata vlogi.`,
    ], napake: [NAP_POLV[k], N_USTAVLJANJE],
    naslov: v.naslov, cilj: v.cilj, prostor: POL, igralci: POL_IGR, oprema: ["2 prenosna gola", "4 mala vrata", "16 stožcev", "12 žog", "Majice"],
    potek: [s.txt, "Vsak začetek pri vratarju ali trenerju; po 2. seriji zamenjata vlogi."], pravila: v.pravila, poudarki: v.poudarki, principi: v.principi,
    progresija: v.pro === "—" ? [] : [v.pro], regresija: v.reg === "—" ? [] : [v.reg], intervali: s.intervali, rotacije: "Tretji vratar zamenja enega od vratarjev po vsaki seriji.",
    merila: v.merila, povezavaSTekmo: v.tekma, diagram: v.diagram, gk: "v golu na polovici (menjava tretjega vratarja po seriji), med menjavo podaje z nogo",
  };
}
const IGRA: Record<string, [string, string, string[], string[], string]> = {
  vtek: ["Igra 7v7: končna cona – pravočasen vtek in tretji igralec", "Na igrišču 2 namesto velikega gola končna cona 4 m: točka, ko igralec z vtekom sprejme v coni.", ["N6", "N8"], ["≥ 2 točki z vtekom na igro"], "Vtek v kazenski prostor."],
  tretji: ["Igra 7v7: tretji igralec in prehod v obrambo", "Gol po kombinaciji s tretjim igralcem = 2; po izgubi 5 s pritiska.", ["N6", "PO2"], ["≥ 2 akciji s tretjim igralcem na igro"], "Kombinacije s tretjim igralcem."],
  protipritisk: ["Igra 7v7: pravilo 5 sekund in zapiranje sredine", "Po izgubi 5 s pritiska najbližjih treh; nato umik za žogo.", ["PO2", "PO1"], ["≥ 3 osvojitve v 5 s na igro"], "Osvojitve takoj po izgubi."],
  sprozilec: ["Igra 7v7: pritisk na sprožilec in prehod v napad", "Osvojitev po skupnem pritisku in gol v 10 s = 2.", ["O1", "PN1"], ["≥ 2 osvojitvi po sprožilcu na igro"], "Pritisk na sprožilec na tekmi."],
  pozicije: ["Igra 7v7 po pozicijah: tretji igralec in pritisk", "Igralci na svojih položajih; gol po tretjem igralcu ali osvojitvi v pritisku = 2.", ["N6", "O1"], ["≥ 2 dvojna gola na igro"], "Prioriteti 1 + 2 v igri."],
  sprozilciNizka: ["Igra 7v7 nizke intenzivnosti: sprožilci pritiska v ekipah za tekmo", "Igra v kasu; trener ustavi ob sprožilcu in preveri, ali so vsi reagirali.", ["O1", "O2"], ["Ob ustavitvi vsi na pravih mestih"], "Ekipe in naloge za tekmo."],
  idp: ["Igra 7v7 brez točkovanja – individualni cilji v igri", "Brez rezultata; vsak igralec ima nalogo iz svojega individualnega cilja.", ["N3"], ["Vsak igralec pokaže svojo nalogo ≥ 2-krat"], "Individualni razvoj."],
  pravila: ["Igra 7v7 s pravili, ki jih izberejo igralci", "Kapetana izbereta po eno pravilo (npr. gol z glavo ni dovoljen, gol po menjavi strani dvojno).", ["N5"], ["Igralci razložijo, zakaj so izbrali pravilo"], "Odgovornost igralcev."],
  stirjeTrenutki: ["Igra štirih trenutkov 7v7", "Trener zakliče trenutek (napad, izguba, obramba, osvojitev) – ekipa pokaže dogovorjeno vedenje.", ["N1", "PO2", "O3", "PN1"], ["Ekipa pravilno reagira na ≥ 4 od 5 klicev"], "Model igre v vseh trenutkih."],
  tekma: ["Igra 7v7 v strukturi tekme", "Igra brez omejitev; trener beleži izhode, osvojitve in prehode.", ["N1", "O1", "PN1", "PO2"], ["Ekipa doseže ≥ 1 gol iz vsakega trenutka v treh igrah"], "Model igre v strukturi tekme."],
  petTrenutkov: ["Igra 7v7: pet trenutkov v 5 minutah (klic trenerja)", "Vsako minuto trener zakliče trenutek (tudi prekinitev); ekipa ga izvede.", ["N1", "O1", "PN1", "PO2", "O6"], ["Vseh 5 trenutkov izvedenih pravilno"], "Generalka modela igre."],
  visoka: ["Igra 7v7: kratke serije visoke intenzivnosti, zavarovanje 3 + 1", "Kratke igre; ekipa v napadu vedno pusti 3 + 1 za žogo.", ["PO1", "N6"], ["Brez prejetega gola iz protinapada v seriji"], "Svežina pred tekmo."],
  plan13: ["Igra 7v7 v strukturi tekme – plan za 13. 3.", "Ekipe za tekmo, naloge iz plana; trener ustavlja le pri ključnih slikah.", ["N1", "O1"], ["Vsak igralec ponovi svojo nalogo iz plana"], "Prvenstvena tekma 13. 3."],
};
function igra7(dur: number, k: keyof typeof IGRA, n: number, t: number, o: number): G {
  const v = IGRA[k]; const s = ser(dur, n, t, o);
  return {
    del: "glavni", izvedba: [
      "2 igrišči 32 × 30 m: igrišče 1 z 2 prenosnima goloma, igrišče 2 z golom in 2 malima vratoma.",
      "4 ekipe po 7 v postavi 1-2-3-1 (2 branilca, 6, 2 osmici/krili, 9), vsaka v svoji barvi.",
      `Pravilo igre: ${v[1]}`,
      `${n} iger po ${n2(t)} min, odmor ${n2(o)} min; po vsaki igri ekipi zamenjata igrišče.`,
      `Trener na vsakem igrišču spremlja merilo: ${v[3][0]}.`,
    ], napake: N_IGRA,
    naslov: v[0], cilj: v[4] + " – prenos vsebine treninga v igro.",
    prostor: "2 igrišči 32 × 30 m: igrišče 1 z 2 prenosnima goloma, igrišče 2 z golom in 2 malima vratoma.", igralci: "4 ekipe po 7 (2 + 6 + 2 + 10 + 9 ali 1-2-3-1) = 28 igralcev v polju + 3 vratarji = 31.",
    oprema: ["3 prenosni goli", "2 mala vrata", "Majice 4 barv", "12 žog"],
    potek: [s.txt, "Po vsaki igri ekipi zamenjata igrišče, da vsaka igra z vratarjem."], pravila: [v[1]], poudarki: ["Trener na vsakem igrišču opazuje eno merilo."], principi: v[2],
    progresija: ["Omejitev 2 dotikov v zadnji igri."], regresija: ["Brez omejitev dotikov."], intervali: s.intervali, rotacije: "Ekipe zamenjajo igrišče po vsaki igri.",
    merila: v[3], povezavaSTekmo: v[4], diagram: D_IGRA7, gk: "v golu (igrišče 1 dva vratarja, igrišče 2 tretji vratar)",
  };
}
const VAL: Record<string, [string, string, string[]]> = {
  "3v2": ["Prehodi v valovih 3v2 na 2 gola", "3 napadalci proti 2 branilcema; po osvojitvi branilca + vračajoči napadajo 2 mala vrata.", ["PN1", "PN4"]],
  "4v3": ["Prehodi v valovih 3v2 → 4v3 s protipritiskom", "3v2 na gol; po izgubi napadalci 5 s pritiska, nato pride četrti branilec (4v3 v drugo smer).", ["PN1", "PO2"]],
  vracanje: ["Protinapad 4v3 z vračanjem branilcev in zaključek", "4 napadalci proti 2 + 1 vračajoči (začne 5 m za napadalci).", ["PN1", "PN4"]],
};
function valovi(dur: number, k: keyof typeof VAL, n: number, t: number, o: number): G {
  const v = VAL[k]; const s = ser(dur, n, t, o);
  return {
    del: "glavni", izvedba: [
      "Na vsaki polovici 3 vrste: napadalci ob sredinski črti, branilci pred golom, vračajoči ob strani.",
      `Akcija: ${v[1]}`,
      "Nosilec žoge vodi naravnost na branilca, da se ta odloči; druga dva dajeta širino in globino.",
      "Akcija največ 10 s; nov val vsakih 20–25 s.",
      `${n} serij po ${n2(t)} min, odmor ${n2(o)} min; vrste se menjajo po seriji.`,
    ], napake: [
      { napaka: "Nosilec žoge poda prezgodaj, branilec se ne odloči.", popravek: "Vodi, dokler branilec ne stopi proti tebi, nato podaj." },
      { napaka: "Napadalci tečejo v isti liniji.", popravek: "Eden v širino, eden v globino – trikotnik na branilca." },
    ],
    naslov: v[0], cilj: "Hitra in pravilna odločitev v številčni premoči; reakcija po izgubi.", prostor: POL + " Na sredini 2 mala vrata.",
    igralci: "Na vsaki polovici vratar + 14 igralcev v 3 vrstah (napadalci, branilci, vračajoči) = 15; 2 × 15 + 1 vratar v menjavi = 31.", oprema: ["2 prenosna gola", "4 mala vrata", "12 žog", "Majice"],
    potek: [s.txt, "Nov val vsakih 20–25 s; vsak igralec v seriji 4–5 akcij."], pravila: [v[1], "Akcija največ 10 s."], poudarki: ["Z žogo napadi branilca, da se odloči; brez žoge širina in globina."], principi: v[2],
    kognitivniCilj: "Nosilec žoge pred podajo vidi, kaj naredi drugi branilec: če pride nanj, je soigralec prost; če zapira podajo, je prostor za vodenje do strela.",
    progresija: ["Akcija največ 8 s."], regresija: ["Branilec pasiven."], intervali: s.intervali, merila: ["≥ 50 % akcij konča s strelom v 10 s"], povezavaSTekmo: "Protinapadi in vračanje na tekmi.", diagram: D_VALOVI, gk: "v golu, tretji vratar menjava po seriji",
  };
}
const OSV: Record<string, [string, string]> = {
  "4v2": ["Osvoji in zaključi: 4v4 v coni pritiska → napad 4v2 na velik gol", "Po osvojitvi v coni modri napadajo proti 2 branilcema."],
  "4v3": ["Osvoji in zaključi: pritisk 4v4 → protinapad 4v3 na velik gol", "Po osvojitvi pride tretji branilec iz cone."],
  teki: ["Prehod 4v4 → 4v3: prva podaja ven in 3 teki v prostor", "Po osvojitvi prva podaja ven iz pritiska in 3 teki v prostor v 5 s."],
};
function osvoji(dur: number, k: keyof typeof OSV, n: number, t: number, o: number): G {
  const s = ser(dur, n, t, o);
  return {
    del: "glavni", izvedba: [
      "Na vsaki polovici cona pritiska 14 m ob sredinski črti; v njej 4 modri proti 4 rdečim.",
      "Rdeči v coni skušajo narediti 3 podaje (točka); modri pritiskajo.",
      `Po osvojitvi: ${OSV[k][1]}`,
      "Gol v 10 s po osvojitvi = 2; po akciji vstopi naslednja četverka.",
      `${n} serij po ${n2(t)} min, odmor ${n2(o)} min.`,
    ], napake: [
      { napaka: "Po osvojitvi prva podaja nazaj v pritisk.", popravek: "Prvi pogled naprej; prva podaja stran od pritiska ali v globino." },
      { napaka: "Po osvojitvi predolgo vodenje.", popravek: "V 10 s do strela: največ 2 podaji ali vodenje + strel." },
    ],
    naslov: OSV[k][0], cilj: "Po osvojitvi prvi pogled naprej in zaključek v 10 s.", prostor: POL + " Cona pritiska 14 m ob sredini.",
    igralci: "Na vsaki polovici vratar + 4 + 4 v coni + 2 branilca + 4 čakajo (zamenjava po akciji) = 15; 2 × 15 + 1 vratar v menjavi = 31.", oprema: ["2 prenosna gola", "16 stožcev", "12 žog", "Majice"],
    potek: [s.txt, OSV[k][1]], pravila: ["Gol v 10 s po osvojitvi = 2.", "Rdeči v coni: 3 podaje = točka."], poudarki: ["Prvi pogled naprej, prva podaja stran od pritiska."], principi: ["PN1", "PN2", "O2"],
    progresija: ["Gol v 8 s."], regresija: ["Branilca 1."], intervali: s.intervali, merila: ["≥ 40 % osvojitev konča s strelom v 10 s"], povezavaSTekmo: "Gol v 10 s po osvojitvi.", diagram: D_OSVOJI, gk: "v golu, tretji vratar menjava po seriji",
  };
}
const KRILO: Record<string, [string, string, string]> = {
  "2v1": ["2 proti 1 na boku → 3 proti 2: prekrivanje bočnega in odločitev krila", "Krilo in bočni proti branilcu; ko podata v sredino, pride napadalec in drugi branilec (3v2).", "Hitra krila: 1v1 ali podaja v prekrivanje."],
  predlozek: ["Predložek proti branilcem: rez nazaj, prva vratnica ali strel – zasedenost 3 con", "Krilo prodre in izbere: rez nazaj, predložek na 1. vratnico ali strel; v sredini 2 napadalca proti 2.", "Zasedenost 3 con v kazenskem prostoru."],
  zadnja: ["2v1 na krilu + napadalec proti centralnemu – zadnja linija brani predložek", "Napad 3 proti 2 branilcema in vratarju; branilci branijo predložek.", "Obramba predložkov pred tekmo."],
};
const krilo = (dur: number, k: keyof typeof KRILO): G => ({
  del: "glavni", izvedba: [
    "Na vsaki polovici napad z obeh bokov izmenično; v kazenskem prostoru stožci za 3 cone (1. vratnica, 2. vratnica, rez nazaj).",
    "Vrste: krila in bočni ob stranski črti, napadalci pri sredini, branilci pred golom.",
    `Akcija: ${KRILO[k][1]}`,
    "Predložki nizki ali srednji; glava največ 10 lahkih dotikov na igralca v vaji.",
    `Akcija vsakih 20 s, izmenično levo in desno (skupaj ${dur} min).`,
  ], napake: [
    { napaka: "Krilo predloži z glavo dol, brez cilja.", popravek: "Dvig glave pred predložkom: katera cona je prosta?" },
    { napaka: "Napadalci čakajo v kazenskem prostoru na mestu.", popravek: "Tek iz zaostanka – v cono prideš, ko je krilo pripravljeno za predložek." },
  ],
  naslov: KRILO[k][0], cilj: KRILO[k][2], prostor: POL + " Na vsaki polovici napad z obeh bokov izmenično.",
  igralci: "Na vsaki polovici vratar + 14 igralcev v vrstah (krila, bočni, napadalci, branilci) = 15; 2 × 15 + 1 vratar v menjavi = 31.", oprema: ["2 prenosna gola", "16 stožcev", "16 žog"],
  potek: [KRILO[k][1], `Akcija vsakih 20 s, izmenično levo in desno (skupaj ${dur} min).`], pravila: ["Glava: največ 10 lahkih na igralca v vaji; predložki nizki in srednji.", "Akcija največ 10 s."],
  poudarki: ["Krilo: dvig glave pred predložkom.", "Napadalec: tek iz zaostanka na prvo vratnico."], principi: ["N7", "N8"], progresija: ["Dodaten branilec."], regresija: ["Brez branilcev v sredini."],
  merila: ["≥ 50 % akcij konča s strelom ali uporabnim predložkom"], povezavaSTekmo: "Napad po boku in zaključek.", diagram: D_KRILO, gk: "v golu – predložki (tretji vratar menjava vsakih 4 min)",
});
const ZAK: Record<string, [string, string]> = {
  zid: ["Zaključek po zidu", "Podaja zidu, tek, povratna podaja, strel iz 14–16 m."],
  kombinacija: ["Zaključek po kombinaciji: stena, prvi dotik in odbitek", "Stena z napadalcem, prvi dotik v smer strela, nato vtek na odbitek."],
  hrbet: ["Zaključek po prehodu: napadalec s hrbtom proti golu – obrat, tretji igralec ali vtek", "Napadalec sprejme s hrbtom, izbere obrat, odložitev tretjemu ali podajo v vtek; branilec pol-aktiven."],
};
const zakljucek = (dur: number, k: keyof typeof ZAK): G => ({
  del: "glavni", izvedba: [
    "Na vsaki polovici gol na čelni črti, 2 vrsti na 26 m (levo in desno), zid pred kazenskim prostorom.",
    `Akcija: ${ZAK[k][1]}`,
    "Največ 2 dotika do strela; strel v kot, telo nad žogo.",
    `Vrsti izmenično levo in desno, vsakih 20 s en strel (skupaj ${dur} min).`,
    "Zid menjaj vsake 2 min, vratar menja po 4 min (≤ 25 strelov).",
  ], napake: [
    { napaka: "Strel s telesom nazaj – žoga gre čez gol.", popravek: "Stojna noga ob žogi, koleno nad žogo, udarec z nartom." },
    { napaka: "Prvi dotik v napačno smer, potreben tretji dotik.", popravek: "Prvi dotik v smer strela, stran od branilca." },
  ],
  naslov: ZAK[k][0], cilj: { zid: "Strel po zidu v 2 dotikih: podaja, tek v prostor, strel v kot.", kombinacija: "Prvi dotik v smer strela po steni in vtek na odbitek – največ 2 dotika do strela.", hrbet: "Napadalec s hrbtom proti golu izbere obrat, tretjega igralca ali vtek in zaključi v 2 dotikih." }[k as "zid"] ?? "", prostor: "2 polovici 32 × 30 m, gol na čelni črti, 2 vrsti na 26 m.",
  igralci: "Na vsaki polovici 14 igralcev (2 vrsti po 6 + 2 zida) + vratar; tretji vratar menjava vsake 4 min = 31.", oprema: ["2 gola", "4 stožci", "20 žog"],
  potek: [ZAK[k][1], `Vrsti izmenično levo in desno, vsakih 20 s en strel na gol (skupaj ${dur} min).`, "Zid menjaj vsake 2 min."], pravila: ["Vratar: največ ~25 strelov v vaji."],
  poudarki: ["Telo nad žogo, strel v kot."], principi: ["N8"], progresija: ["Strel z 1 dotikom."], regresija: [], merila: ["≥ 50 % strelov v okvir vrat"],
  povezavaSTekmo: "Zaključek akcij na tekmi.", diagram: D_ZAKLJUCEK, gk: "v golu – največ ~25 strelov, menjava vsake 4 min",
});
const STD: Record<string, [string, string[], string[]]> = {
  osnovna: ["Standardne situacije – osnovna organizacija", ["Kot v obrambi: 3 v liniji, 3 za igralcem, 1 za odbito.", "Kot v napadu: teki na 1., srednjo, 2. vratnico, 1 za odbito, 1 varovanje.", "Prosti strel ob strani – isti teki."], ["O6", "N8"]],
  druga: ["Standardne situacije – 2. različica", ["Kot v napadu: blok za tekačem na 1. vratnico.", "Kot v obrambi: cona na 1. vratnici + pokrivanje dveh najmočnejših v zraku.", "Hitri met iz avta v napad."], ["O6", "N8"]],
  obramba: ["Standardne situacije – ponovitev in prosti udarci v obrambi", ["Ponovitev kotov (napad in obramba).", "Prosti udarci v obrambi: živi zid, linija na višini 16 m, izpad na drugo žogo."], ["O6"]],
  kotiNapad: ["Koti v napadu: 3 različice (prva vratnica, druga vratnica, kratko)", ["A: tek na prvo vratnico in podaljšanje.", "B: zaplet na drugo vratnico.", "C: kratki kot in predložek iz kota kazenskega prostora."], ["N8"]],
  prosti: ["Prosti streli in hitro izvajanje", ["Prosti strel ob strani: 2 različici.", "Hitro izvajanje: kdo je najbližji, kdo varuje.", "Neposredni strel: zid nasprotnika – kam stoji naš igralec."], ["N8"]],
  obrambaKomb: ["Koti in prosti streli v obrambi: cona na prvi vratnici + pokrivanje", ["Cona: 3 igralci na vratarjevem prostoru (1. vratnica, sredina, 2. vratnica).", "Pokrivanje: 4 ključni nasprotniki.", "Izpad: 2 na drugo žogo."], ["O6"]],
  ponovitev: ["Prekinitve: ponovitev kotov A–C v napadu in kombinirane obrambe", ["Koti A, B, C v napadu po 3-krat.", "Kombinirana obramba 6-krat.", "Prosti strel ob strani 2-krat."], ["O6", "N8"]],
  kotiKratko: ["Koti v napadu: 3 različice – ponovitev", ["A, B, C po 2-krat, vloge zapisane."], ["N8"]],
  obrambaKratko: ["Kot v obrambi: cona na prvi vratnici + pokrivanje – ponovitev", ["6 izvedb, menjava izvajalca levo/desno."], ["O6"]],
};
const standardne = (dur: number, k: keyof typeof STD): G => ({
  del: "glavni", izvedba: [
    "Na vsakem koncu označi kazenski prostor s stožci (16 × 26 m) in postavi gol.",
    "Trener na tabli pokaže postavitev in vloge (po številkah); prva izvedba v hoji.",
    "Različice izvajaj po vrsti (glej potek): vsako najprej počasi, nato v hitrosti tekme.",
    "Napadalci tečejo iz zaostanka na znak izvajalca; obramba gleda žogo in igralca.",
    `Na polovici časa menjava napad ↔ obramba (skupaj ${dur} min); na koncu vsak pove svojo nalogo.`,
  ], napake: [
    { napaka: "Igralci pridejo na mesto prezgodaj in stojijo.", popravek: "Tek na znak izvajalca (dvignjena roka) – prihod v cono ob udarcu." },
    { napaka: "V obrambi gledajo samo žogo.", popravek: "Pogled žoga–igralec, roka na nasprotniku, prvi dotik stran od gola." },
  ],
  naslov: STD[k][0], cilj: `${STD[k][0].split(":")[0]}: vsak igralec pozna svojo nalogo (${STD[k][1][0].replace(/\.$/, "").toLowerCase()}) in jo izvede v hitrosti tekme.`,
  prostor: "Oba konca igrišča (30 m širine): kazenski prostor označen s stožci (16 × 26 m), prenosni gol.", igralci: "Na vsakem koncu 7 napadalcev + 7 branilcev + vratar = 15; 2 × 15 + 1 vratar v menjavi = 31.",
  oprema: ["2 gola", "20 stožcev", "10 žog", "Tabla"], potek: ["Postavitev na tabli in v hoji (3–4 min).", ...STD[k][1], `Menjava napad ↔ obramba na polovici (skupaj ${dur} min).`],
  pravila: ["Glava: največ 6–8 skokov na igralca, žoge nizke in srednje.", "Vloge zapisane na listu (številke)."], poudarki: ["Obramba: pogled na žogo in igralca, prvi dotik stran od gola.", "Napad: tek iz zaostanka na znak izvajalca."],
  principi: STD[k][2], progresija: [], regresija: [], merila: ["Ob koncu vsak igralec pove svojo nalogo (100 %)"], povezavaSTekmo: "Prekinitve na tekmi (≈ 30 % golov v mladinskem nogometu pade po prekinitvah – preveri na naših tekmah).",
  diagram: k === "prosti" ? D_PROSTI : D_KOT, gk: "v golu pri prekinitvah (menjava tretjega vratarja na polovici)",
});
const glava = (dur: number): G => ({
  del: "glavni", naslov: "Odriv in skok na žogo: tehnika igre z glavo v obrambi", cilj: "Varna tehnika: odriv z ene noge, roke za zaščito, vrat napet, žoga v širino.",
  prostor: "Polovica igrišča 32 × 30 m, pari na 10 m.", igralci: "14 parov igralcev v polju + 3 vratarji (izhodi na visoke žoge s trenerjem vratarjev) = 31.", oprema: ["Mehkejše žoge (nižji tlak)", "14 žog"],
  potek: ["Met z roko iz 6–8 m: odriv in usmerjanje v širino (2 × 4).", "Skok v duelu s pasivnim partnerjem (2 × 3).", `Skupaj ${dur} min, med serijami hoja.`], pravila: ["Največ 10 lahkih dotikov z glavo na igralca v vaji (U-15).", "Igralec z glavobolom ali po udarcu v glavo ne sodeluje."],
  poudarki: ["Udari s čelom, oči odprte."], principi: ["O6"], progresija: [], regresija: ["Brez skoka (stoje)."], intervali: "2 × 4 odrivi + 2 × 3 skoki v duelu · hoja med serijami · ≤ 10 dotikov z glavo na igralca", merila: ["Trener preveri tehniko vsakega para", "≤ 10 dotikov z glavo na igralca"],
  povezavaSTekmo: "Obramba predložkov in prekinitev.", gk: "izhodi na visoke žoge (malo ponovitev)",
});
const testi = (dur: number): G => ({
  del: "glavni", izvedba: [
    "Razdeli ekipo v 3 skupine (11/10/10); vsaka postaja ima svojega merilca.",
    "Šprint: 2 progi 30 m + 10 m izteka, 2 poskusa, štart iz visokega položaja.",
    "Vodenje: 2 progi 20 m s 3 rezi, 2 poskusa.",
    "CMJ: 3 skoki z rokami na bokih, šteje najboljši.",
    "Rezultat se zapiše pod številko igralca in primerja s T1.",
  ], napake: [
    { napaka: "Drugačen štart ali proga kot v T1.", popravek: "Isti štart, ista proga, isti merilec – drugače rezultat ni primerljiv." },
    { napaka: "Premalo odmora med poskusoma.", popravek: "Med poskusoma vsaj 2 min hoje." },
  ],
  naslov: "Testne postaje: šprint 30 m · vodenje 20 m s 3 rezi · CMJ (ponovitev T1)", cilj: "Primerjava s T1 po enaki metodi.",
  prostor: "Šprint: 2 progi 30 m + 10 m izteka · vodenje: 2 progi 20 m · CMJ: 14 × 12 m ob strani.", igralci: "3 skupine 11 + 10 + 10 = 31; vsaka postaja ima merilca.", oprema: ["Fotocelice ali 2 štoparici", "Podloga / aplikacija za CMJ", "20 stožcev", "4 žoge"],
  potek: ["Razlaga (2 min).", `3 postaje × ${Math.round((dur - 2) / 3)} min.`, "Šprint in vodenje 2 poskusa, CMJ 3 skoki (najboljši)."], pravila: ["Enaka metoda kot v T1."], poudarki: ["Primerjaj z rezultatom T1 – razlika v razvojnem kartonu."],
  principi: [], progresija: [], regresija: ["Igralec z bolečino ne teče."], rotacije: "Šprint → vodenje → CMJ.", merila: ["Vsaka številka ima 3 rezultate in razliko s T1"], povezavaSTekmo: "Preverjanje učinka priprav.", diagram: D_TESTI, gk: "testi kot igralci",
});
const ift = (dur: number): G => ({
  del: "glavni", izvedba: [
    "3 vzporedne proge po 40 m, vsaka 10 m široka; na vsaki progi en merilec s seznamom številk.",
    "Igralci stojijo na startu z razmikom ~1 m, vsak teče po svoji liniji.",
    "Posnetek daje ritem: 30 s teka v ritmu signala, 15 s hoje do najbližje črte.",
    "Hitrost se po vsaki stopnji poveča; zamuda = igralec ob signalu ni v 3-m coni.",
    "Po tretji zamudi igralec izstopi; merilec zapiše zadnjo dokončano stopnjo (VIFT).",
  ], napake: [
    { napaka: "Igralci na začetku tečejo pred signalom.", popravek: "Teci v ritmu signala – prehitevanje prinese le utrujenost." },
    { napaka: "Merilec zamud ne šteje dosledno.", popravek: "Vsako zamudo takoj zapiši; tretja = izstop, brez izjem." },
  ],
  naslov: "30-15 Intermittent Fitness Test (ponovitev T1)", cilj: "Ponovno izmeriti VIFT po enaki metodi kot v T1.",
  prostor: "3 vzporedne proge po 40 m, vsaka 10 m široka.", igralci: "Proga A 10, B 10, C 11 (na vsaki en vratar) = 31; na vsaki progi en merilec.", oprema: ["Zvočnik + posnetek", "36 stožcev", "3 seznami"],
  potek: ["Standardizirano ogrevanje je že opravljeno (enako kot v T1).", `Test do izstopa zadnjega (≈ 15–20 min, skupaj ${dur} min z razlago).`], pravila: ["Izstop po tretji zamudi.", "Enaka proga in posnetek kot v T1."],
  poudarki: ["Primerjaj VIFT s T1 – nove razdalje za intervale niso več potrebne (konec priprav)."], principi: [], progresija: [], regresija: ["Igralec z bolečino ne teče."], merila: ["VIFT zapisan in primerjan s T1"],
  povezavaSTekmo: "Učinek priprav na vzdržljivost.", diagram: D_IFT, gk: "test kot igralci",
});
const postajeIdp = (dur: number): G => ({
  del: "glavni", izvedba: [
    "4 površine 32 × 15 m (2 × 2): 1 sprejem in obrat, 2 podaja v tek in dolga, 3 1v1 in finta, 4 zaključek z vratarjem.",
    "4 skupine po 7; vsak igralec pred začetkom pove svoj individualni cilj.",
    "Na postaji si igralec izbere težavnost (razdalja, pritisk, noga) glede na svoj cilj.",
    `Menjava postaj na pisk vsakih ${Math.floor(dur / 4)} min.`,
    "Ob koncu vsak pove, kaj je napredovalo.",
  ], napake: [
    { napaka: "Vsi delajo isto, ne glede na svoj cilj.", popravek: "Trener na vsaki postaji vpraša »kaj je tvoj cilj?« in prilagodi nalogo." },
    { napaka: "Prehiter tempo in slaba kakovost.", popravek: "Razbremenitev: kakovost pred hitrostjo, polni odmor med ponovitvami." },
  ],
  naslov: "4 tehnične postaje po individualnih ciljih", cilj: "Vsak igralec dela na svojem individualnem cilju (razvojni karton).",
  prostor: "4 površine 32 × 15 m (2 × 2).", igralci: "4 × 7 = 28 igralcev v polju; vratarji na postaji 4 (zaključek) z vratarskim delom = 31.", oprema: ["Stožci", "Mala vrata", "Gol", "16 žog"],
  potek: ["1 Sprejem in obrat pod pritiskom · 2 Podaja v tek in dolga podaja · 3 1v1 in finta · 4 Zaključek.", `Menjava postaj vsakih ${Math.floor(dur / 4)} min (skupaj ${dur} min).`], pravila: ["Igralec si izbere težavnost glede na svoj cilj."],
  poudarki: ["Kakovost pred hitrostjo (razbremenitev)."], principi: ["N3"], progresija: [], regresija: [], merila: ["Vsak igralec ob koncu pove napredek pri svojem cilju"], povezavaSTekmo: "Individualni razvoj.", diagram: D_POSTAJE4, gk: "postaja 4 (zaključek), med menjavami vratarsko delo",
});
function turnir(dur: number, presing: boolean): G {
  const s = ser(dur, 3, 18, 4);
  return {
    del: "glavni", izvedba: [
      "2 igrišči 32 × 30 m: igrišče 1 z 2 goloma in vratarjema, igrišče 2 z golom in 2 malima vratoma.",
      "4 ekipe po 7 v barvah; razpored: krog 1 A–B, C–D · krog 2 A–C, B–D · krog 3 A–D, B–C.",
      `Pravilo: ${presing ? "osvojitev v napadalni tretjini in gol v 10 s = 2" : "gol po kombinaciji s tretjim igralcem = 2"}.`,
      "3 krogi po 18 min, 4 min odmora; ekipi zamenjata igrišče po vsakem krogu.",
      "Trener beleži merilo tedna za vsako ekipo; rezultat na tabli.",
    ], napake: N_IGRA,
    naslov: `Interna igra – turnir 4 ekip po 7${presing ? " z visokim pritiskom 1-4-3-3" : ""}`, cilj: "Tekmovalna igra namesto tekme: prenos vsebine tedna.",
    prostor: "2 igrišči 32 × 30 m (igrišče 1 – 2 gola z vratarjema, igrišče 2 – gol z vratarjem in 2 mala vrata).", igralci: "4 ekipe po 7 = 28 + 3 vratarji = 31.", oprema: ["3 prenosni goli", "2 mala vrata", "Majice 4 barv"],
    potek: [s.txt, "Vsaka ekipa igra z vsako (3 krogi), ekipi zamenjata igrišče po vsakem krogu."], pravila: [presing ? "Osvojitev v napadalni tretjini in gol v 10 s = 2." : "Gol po kombinaciji s tretjim igralcem = 2."],
    poudarki: ["Trener beleži merilo tedna za vsako ekipo."], principi: presing ? ["O1", "O2", "PN1"] : ["N6", "N5"], progresija: [], regresija: [], intervali: s.intervali,
    rotacije: "Krog 1: A–B, C–D · krog 2: A–C, B–D · krog 3: A–D, B–C.", merila: ["Vsaka ekipa ≥ 1 gol iz merila tedna"], povezavaSTekmo: "Nadomestilo za tekmo (≈ 54 min igre na igralca).", diagram: D_IGRA7, gk: "v golu (2 na igrišču 1, 1 na igrišču 2), menjava po krogu",
  };
}
const mala = (dur: number): G => ({
  del: "glavni", izvedba: [
    "3 igrišča 20 × 30 m, na vsakem 4 mala vrata (2 na vsaki čelni črti).",
    "7 ekip po 4; ena ekipa en krog počiva in žonglira ob igrišču.",
    "Gol po finti ali preigravanju = 2; vsak poskusi finto, ko je branilec blizu.",
    `Krogi po 3 min, 1 min menjava (skupaj ${dur} min).`,
    "Po vsakem krogu se ekipe zamenjajo: zmagovalci igrišče gor, poraženci dol.",
  ], napake: [
    { napaka: "Igralci podajajo, da se izognejo 1v1.", popravek: "Gol po finti šteje dvojno – trener pohvali poskus, tudi neuspešen." },
    { napaka: "Finta predaleč od branilca.", popravek: "Finta na 1–2 m, ko branilec prenese težo." },
  ],
  naslov: "Turnir 4v4 na 4 mala vrata – gol po finti dvojno", cilj: "Veselje do igre, 1v1 in finta pri nizkem volumnu.",
  prostor: "3 igrišča 20 × 30 m (3 × 20 + 2 × 2,5 = 65 m), na vsakem 4 mala vrata.", igralci: "7 ekip po 4 = 28 (ena ekipa en krog počiva) + 3 vratarji s trenerjem vratarjev = 31.", oprema: ["12 malih vrat", "Majice", "8 žog"],
  potek: [`Krogi po 3 min, 1 min menjava (skupaj ${dur} min).`], pravila: ["Gol po finti ali preigravanju = 2."], poudarki: ["Poskusi finto, ko je branilec blizu."], principi: ["N7"], progresija: [], regresija: [],
  merila: ["Vsak igralec ≥ 3 poskusi finte"], povezavaSTekmo: "Ustvarjalnost v 1v1.", diagram: D_MALA, gk: "vratarsko delo s trenerjem vratarjev (lovljenje, padci)",
});
const OHL: Record<string, string> = {
  rpe: "Lahek tek, mobilnost na tleh, RPE.",
  odlocitev: "Lahek tek, mobilnost; igralci povedo ključno odločitev dneva, RPE.",
  idp: "Lahek tek, mobilnost; vsak zapiše napredek pri individualnem cilju, RPE.",
  analiza: "Lahek tek; kratka analiza merila tedna po ekipah, RPE.",
};
const ohl = (dur: number, k: keyof typeof OHL): G => ({
  del: "zakljucni", naslov: "Ohlajanje in povratna informacija", cilj: "Umirjanje in zapis obremenitve.", prostor: "Ob igrišču.", igralci: VSI, oprema: ["—"],
  potek: [OHL[k], `Skupaj ${dur} min.`], pravila: [], poudarki: ["En dober primer dneva – kdo, kje, zakaj."], ...prazno, povezavaSTekmo: "Spremljanje obremenitve (sRPE).", gk: "ohlajanje z ekipo",
});
const plan = (dur: number, minute: string): G => ({
  del: "zakljucni", naslov: "Ohlajanje in plan za tekmo", cilj: "Igralci poznajo postavo, minute in eno nalogo.", prostor: "Ob igrišču / garderoba.", igralci: VSI, oprema: ["Tabla"],
  potek: ["Hoja in mobilnost (3 min).", `Plan minut (${minute}), naloge v izhodu, pritisku in pri prekinitvah.`, "RPE.", `Skupaj ${dur} min.`], pravila: [], poudarki: ["Vsak ve, kdaj igra in kaj je njegova ena naloga."], ...prazno,
  povezavaSTekmo: "Priprava na tekmo.", gk: "plan z ekipo",
});

const D_SSG: Diagram = {
  naslov: "SSG 3v3 + joker: 4 polja 15 × 15 m, na vsakem 2 mala vrata",
  sirina: 65, visina: 30,
  cone: [{ x: 0, y: 0, s: 15, v: 15, oznaka: "1" }, { x: 16.5, y: 0, s: 15, v: 15, oznaka: "2" }, { x: 33, y: 0, s: 15, v: 15, oznaka: "3" }, { x: 49.5, y: 0, s: 15, v: 15, oznaka: "4" }],
  goli: [0, 16.5, 33, 49.5].flatMap((x) => [{ x, y: 7.5, navpicen: true, velikost: 2 }, { x: x + 15, y: 7.5, navpicen: true, velikost: 2 }]),
  igralci: [{ x: 4, y: 4, ekipa: "A" }, { x: 5, y: 11, ekipa: "A" }, { x: 9, y: 7, ekipa: "A" }, { x: 11, y: 4, ekipa: "B" }, { x: 10, y: 11, ekipa: "B" }, { x: 7, y: 8, ekipa: "B" }, { x: 7.5, y: 14, ekipa: "N", oznaka: "J" }],
  zoge: [{ x: 4, y: 4 }],
  puscice: [{ od: { x: 4, y: 4 }, do: { x: 7.5, y: 13.5 }, vrsta: "podaja" }, { od: { x: 7.5, y: 14 }, do: { x: 9, y: 7 }, vrsta: "podaja" }, { od: { x: 9, y: 7 }, do: { x: 14, y: 7.5 }, vrsta: "vodenje", oznaka: "gol" }],
  legenda: ["J = joker igra z ekipo v posesti", "Spodnja polovica igrišča: vratarji s trenerjem vratarjev"],
};
/** Specialna vzdržljivost prek malih iger (SSG) z merljivim delom in odmorom. */
const ssg = (dur: number): G => ({
  del: "glavni", izvedba: [
    "4 polja 15 × 15 m v vrsti na zgornji polovici širine; na vsakem 2 mala vrata na čelnih črtah.",
    "Na vsakem polju 3 proti 3 + 1 joker v barvi (7 igralcev) – 4 × 7 = 28.",
    "Joker igra z ekipo v posesti; gol v mala vrata, največ 3 dotiki.",
    `Serije: 3 × 2 min dela / 1,5 min aktivnega odmora (hoja, voda) – skupaj ${dur} min z razlago.`,
    "Po vsaki seriji nov joker; trener na sredini kliče »tempo« – nihče ne stoji.",
  ], napake: [
    { napaka: "Igra se umiri v počasno posest – utrip pade.", popravek: "Največ 3 dotiki in 10 s za napad; žoga v igri takoj iz rok trenerja." },
    { napaka: "Odmor postane stanje na mestu.", popravek: "Aktivni odmor: hoja okoli polja, voda – brez sedenja." },
  ],
  naslov: "Specialna vzdržljivost – SSG 3v3 + joker na mala vrata", cilj: "Specialna vzdržljivost z žogo pri merljivi obremenitvi (delo 2 min / odmor 1,5 min).",
  prostor: "4 polja 15 × 15 m na zgornji polovici širine (4 × 15 + 3 × 1,5 = 64,5 m).", igralci: "4 polja × (3 v 3 + 1 joker) = 28 igralcev + 3 vratarji s trenerjem vratarjev na spodnji polovici = 31.", oprema: ["8 malih vrat", "16 stožcev", "Majice 3 barv", "12 žog"],
  potek: ["Razlaga (1 min).", "3 serije × 2 min dela / 1,5 min aktivnega odmora (≈ 9 min).", "Ciljna cona: 160–175 utripov/min (≈ 90–95 % VIFT) – trener preveri 2 igralca na polje (utrip ali RPE ≥ 7)."],
  pravila: ["Največ 3 dotiki; gol v mala vrata.", "Ciljna cona: 160–175 utripov/min (≈ 90–95 % VIFT); obnova po takem bloku 48–72 h."],
  poudarki: ["Hiter prehod po izgubi – pritisk v 3 s."], principi: ["PO2", "N6"], progresija: ["T4–T5: 4 × 2,5 min / 1,5 min."], regresija: ["Polje 18 × 15 m ali 4 dotiki."],
  intervali: "3 × 2 min / 1,5 min · cona 160–175 utripov/min", merila: ["Vsak igralec ≥ 3 dotike na napad, nihče ne stoji v odmoru"], povezavaSTekmo: "Ponavljanje intenzivnih akcij v kratkih napadih in prehodih.", diagram: D_SSG,
  gk: "vratarsko delo na spodnji polovici s trenerjem vratarjev",
});
/** Standardizirano testno ogrevanje – enako kot v T1-1 (primerljivost testov T1 in T8). */
const ogTest = (dur: number): G => ({
  del: "uvodni", naslov: "Standardizirano ogrevanje pred testom (enako kot T1)",
  cilj: "Popolna priprava na maksimalen test; enako ogrevanje kot 11. 1., da sta testa primerljiva.",
  prostor: "Celo igrišče 65 × 30 m, 3 vrste po progah testa.", igralci: "Vseh 31 v 3 vrstah (11, 10, 10).", oprema: ["Stožci prog testa"],
  potek: ["Segrevanje in mobilnost po sistemu ogrevanja (zaporedje A – preventivno ogrevanje, 7 min).", "Aktivacija: doskok, enonožna stabilnost (4 min).", `3 progresivni teki 40 m (60 %, 75 %, 85 %), med njimi hoja nazaj (${dur - 11} min).`],
  pravila: ["Vsak trener vodi po istem zapisu kot v T1-1 (11. 1.)."], poudarki: ["Brez maksimalnih šprintov pred testom."], ...prazno,
  povezavaSTekmo: "Primerljiv rezultat testa T1 → T8.", gk: "ogrevanje z ekipo (test tečejo kot igralci)",
});

// ─── Sestava treninga ───
type Kos = [number, G];
function sestavi(id: string, datum: string, rpe: number, tema: string, cilj: string, ucni: [string, string, string], kosi: Kos[], pred: string[] = [], pos: string[] = []): Trening {
  let t = 0;
  const vaje: Vaja[] = kosi.map(([dur, g], i) => {
    const { gk: _gk, ...v } = g;
    const z = t; t += dur;
    return { ...v, st: i + 1, zacetek: `${z}'`, konec: `${t}'` };
  });
  const vratarji = kosi.map(([dur, g], i) => { const z = kosi.slice(0, i).reduce((s, k) => s + k[0], 0); return `${z}'–${z + dur}': ${g.gk}.`; });
  const glavne = vaje.filter((v) => v.del === "glavni");
  return {
    id, sklop: `Priprave · ${datum.match(/\((T\d)/)?.[1] ?? ""}`, datum, ura: "po urniku", trajanje: t, lokacija: "Igrišče 65 × 30 m", vreme: "Zima – predvidoma hladno",
    igralci: "31 igralcev: 28 v polju + 3 vratarji", prioriteta: 1, tema, ciljTreninga: cilj,
    predpostavke: ["Dan je predlog; tekme in termini iz programa priprav – potrdi.", "Oprema: 3 prenosni goli 5 × 2 m, 4–14 malih vrat, 40 stožcev, 20 žog, majice 4 barv.", ...pred],
    posebnosti: [`Ciljni RPE dneva ≈ ${rpe} (sRPE ≈ ${rpe * t} AU).`, "Glava: največ 10 lahkih dotikov na vajo, drsni start samo od strani.", ...pos],
    ucniIzidi: { kaj: ucni[0], odlocitev: ucni[1], prenos: ucni[2] },
    vaje, vratarji,
    kontrolaKakovosti: [
      { kriterij: "Povezanost s ciljem", cilj: `Glavni del: ${glavne.map((v) => v.naslov.split(":")[0]).slice(0, 3).join("; ")}.` },
      { kriterij: "Reprezentativnost igre", cilj: "Vsaj ena vaja z nasprotnikom, smerjo in golom." },
      { kriterij: "Intenzivnost", cilj: `RPE dneva ≈ ${rpe}.` },
      { kriterij: "Aktivni čas igralcev", cilj: "Organizacija za 31 brez vrst daljših od 3 igralcev." },
      { kriterij: "Število ponovitev", cilj: "Vsaka glavna vaja ima serije in odmore v okviru." },
      { kriterij: "Kakovost odločanja", cilj: ucni[1] },
      { kriterij: "Individualna vključenost", cilj: "Merila vaj zapisana po številkah igralcev." },
      { kriterij: "Prenos v tekmo", cilj: ucni[2] },
    ],
  };
}

// ─── Tedni T2–T9 ───
export const treningiPriprave31: Trening[] = [
  // T2 – 18.–24. 1. (75 %): aerobna moč, moč stopnja 2, N5/N6, O3/O4; sobota interna igra
  sestavi("2027-01-18", "Ponedeljek, 18. 1. 2027 (T2-1, predlog)", 6, "Moč in napetost: obrambna drža in izbijanje, program moči (stopnja 2), prosti centralni branilec, menjava strani",
    "Okrepiti zadnjo linijo (drža, izbijanje) in moč, v igri pa naučiti vstop prostega branilca z vodenjem.", ["Kdaj je centralni branilec prost in kako vstopi z vodenjem.", "Vodi ali podaj, ko pride vezist.", "Vstopi z vodenjem na tekmi."],
    [[15, og(15, "A", "smer")], [12, polovici(12, "izbijanje", 2, 5, 1.5)], [18, moc(18, "st2")], [25, polovici(25, "prostiCB", 3, 6, 1.5)], [14, igra7(14, "tretji", 2, 5.5, 1.5)], [6, ohl(6, "rpe")]]),
  sestavi("2027-01-19", "Sreda, 20. 1. 2027 (T2-2, predlog)", 7, "Vzdržljivost: intervali 15/15 (90 % VIFT), igra 7v7 na končno cono z vtekom, menjava strani prek šestice",
    "Aerobna moč in igra v posesti z menjavo strani in pravočasnim vtekom.", ["Šestica sprejme z odprtim telesom na stran, kamor bo podala, in v 2 dotikih preigra na šibko stran; tretji igralec vteče v končno cono, ko je žoga na poti.", "Ko se nasprotnik premakne na stran žoge (3 ali več igralcev), menjaj stran prek šestice; če šestica ni prosta, prek centralnega branilca.", "Na interni igri v soboto štejemo menjave strani prek šestice, ki pripeljejo do prodora na šibki strani."],
    [[15, og(15, "B", "vzdrz")], [18, intervali(18, 90, 3, 4, 2)], [24, igra7(24, "vtek", 3, 6, 1.5)], [25, polovici(25, "menjava", 3, 7, 1.5)], [8, ohl(8, "odlocitev")]]),
  sestavi("2027-01-21", "Petek, 22. 1. 2027 (T2-3, predlog)", 6, "Hitrost: pospešek in hitrost z žogo, prehodi v valovih 3v2, rondo vezne trojke, zaključek",
    "Hitrost v prvih korakih in odločitev v številčni premoči.", ["Nosilec žoge z vodenjem napade branilca naravnost, da ga prisili v odločitev; podaja pride v tek soigralca, ki je širok.", "V 3v2: če drugi branilec pride na nosilca, podaj prostemu; če zapira podajo, vodi do strela – odločitev v ≤ 3 s.", "Na interni igri v soboto štejemo protinapade v številčni premoči, ki se končajo s strelom v 10 s."],
    [[15, og(15, "C", "pospesek")], [20, hitrost(20, "vodenje", "moc")], [20, valovi(20, "3v2", 3, 5.5, 1.5)], [20, trojka(20, "osnovni", 4, 3.5, 1)], [10, zakljucek(10, "zid")], [5, ohl(5, "rpe")]]),
  sestavi("2027-01-23", "Sobota, 23. 1. 2027 (T2-4, predlog)", 7, "Interna igra – turnir 4 ekip po 7 (nadomesti tekmo)",
    "Tekmovalna igra z merilom tedna (tretji igralec, menjava strani).", ["Uporaba tretjega igralca v igri.", "Kdaj tretji igralec, kdaj menjava strani.", "Merilo tedna v vsaki ekipi."],
    [[15, ogR(15)], [66, turnir(66, false)], [9, ohl(9, "analiza")]]),

  // T3 – 25.–31. 1. (85 %): SSG, enonožna moč, tretji igralec pod pritiskom, PO2; tekma 30./31. 1. (do 60 min)
  sestavi("2027-01-25", "Ponedeljek, 25. 1. 2027 (T3-1 · MD-5, predlog)", 7, "Moč in napetost: 1v1 v kanalu z drsnim startom, enonožna moč, gor – nazaj – skozi s protipritiskom, predložek",
    "Dvoboji in moč na najtežji dan tedna, v igri tretji igralec in reakcija po izgubi.", ["Gor – nazaj – skozi.", "Po izgubi: pritisk 5 s ali umik.", "Reakcija po izgubi na tekmi."],
    [[15, og(15, "A", "smer")], [15, kanal(15, "drsni", 5, 2, 0.6)], [20, moc(20, "enonoz")], [24, trojka(24, "gns", 5, 3.5, 1)], [10, krilo(10, "predlozek")], [6, ohl(6, "odlocitev")]]),
  sestavi("2027-01-26", "Sreda, 27. 1. 2027 (T3-2 · MD-3, predlog)", 7, "Vezna trojka v fazi branjenja, izhod proti pritisku 6, igra 7v7 s tretjim igralcem in prehodom v obrambo, specialna vzdržljivost SSG 3v3 + joker",
    "Specialna vzdržljivost z igro: zapiranje sredine, izhod in tretji igralec.", ["Zapri sredino, usmeri na stran.", "Kratko ali čez prvo linijo.", "Podaje nasprotnika skozi sredino."],
    [[15, og(15, "B", "vzdrz")], [18, polovici(18, "blokTrojka", 3, 5, 1.5)], [14, polovici(14, "izhod", 2, 5, 1.5)], [27, igra7(27, "tretji", 3, 7, 2)], [10, ssg(10)], [6, ohl(6, "odlocitev")]]),
  sestavi("2027-01-28", "Četrtek, 28. 1. 2027 (T3-3 · MD-2, predlog)", 5, "Hitrost: pospešek in sprememba smeri, prehodi 3v2 → 4v3, predložek s krila, zaključek, sproščen rondo",
    "Hitrost in prehodi pri srednji obremenitvi, zaključek v realnih slikah.", ["Zasedenost 3 con v kazenskem prostoru.", "Rez nazaj, 1. vratnica ali strel.", "Streli iz kazenskega prostora na tekmi."],
    [[15, og(15, "C", "hitrost")], [20, hitrost(20, "cod", "moc")], [18, valovi(18, "4v3", 3, 5, 1.5)], [11, krilo(11, "predlozek")], [10, zakljucek(10, "kombinacija")], [10, rondo(10)], [6, ohl(6, "rpe")]]),
  sestavi("rezerva-2027-01-29", "Petek, 29. 1. 2027 (T3-4 · MD-1, predlog)", 3, "Dan pred tekmo: struktura gradnje, standardne situacije (2. različica), kratki šprinti (2–3 min odmora), zaključek, plan minut (do 60 min)",
    "Ponoviti vzorce za tekmo pri nizki intenzivnosti.", ["Svojo nalogo pri prekinitvi (2. različica).", "Kratko ali čez prvo linijo.", "Brez prejetega gola iz prekinitve."],
    [[15, ogR(15)], [20, polovici(20, "izhodNizka", 2, 8, 2)], [23, standardne(23, "druga")], [12, hitrost(12, "reakcija")], [12, zakljucek(12, "zid")], [8, plan(8, "največ 60 min na igralca")]], ["Tekma 30./31. 1. po programu priprav (potrdi)."]),

  // T4 – 1.–7. 2. (95 %): ponavljajoči šprinti, pliometrija srednja, usklajen pritisk O1/O2, prehod v napad; sobota interna igra
  sestavi("2027-02-01", "Ponedeljek, 1. 2. 2027 (T4-1, predlog)", 7, "Moč in napetost: izbijanje pred napadalcem, program moči (stopnja 3), igra 7v7 s pritiskom na sprožilec",
    "Moč in obramba kazenskega prostora, v igri usklajen pritisk.", ["Kdaj sprožiti pritisk.", "Napadalec zapre podajo na drugega branilca.", "Osvojitve na nasprotnikovi polovici."],
    [[15, og(15, "A", "smer")], [13, polovici(13, "izbijanje", 2, 5, 1.5)], [20, moc(20, "st3")], [24, igra7(24, "sprozilec", 3, 6, 1.5)], [12, rondo(12)], [6, ohl(6, "rpe")]], [], ["Dan po tekmi (MD+1, če je bila tekma v nedeljo): igralci z več kot 45 min na tekmi delajo samo ogrevanje, rondo in ohlajanje (≈ 35 min, RPE ≤ 3), nato raztezanje; igralci z ≤ 45 min ves trening. Če je bila tekma v soboto (MD+2), trening za vse."]),
  sestavi("2027-02-02", "Sreda, 3. 2. 2027 (T4-2, predlog)", 8, "Visok pritisk 1-4-3-3 proti gradnji, RSA 2 × 6 × 15 m, igra 7v7: pritisk in prehod v napad",
    "Najtežji dan tedna: usklajen visok pritisk in prehod v napad.", ["Krivulja napadalca zapre podajo.", "Pritisni ali zapri.", "Osvojitve v napadalni tretjini."],
    [[15, og(15, "B", "vzdrz")], [12, rsa(12, 2, 6, 15)], [28, polovici(28, "presing", 3, 7, 2)], [29, igra7(29, "sprozilec", 3, 8, 2)], [6, ohl(6, "odlocitev")]]),
  sestavi("2027-02-04", "Petek, 5. 2. 2027 (T4-3, predlog)", 6, "Hitrost in prehod v napad: 5-10-5 in leteči šprinti, osvoji in zaključi 4v4 → 4v2, hitra krila 2v1 → 3v2",
    "Hitrost in gol v 10 s po osvojitvi; hitra krila.", ["Prvi pogled naprej po osvojitvi.", "Krilo: 1v1 ali podaja v prekrivanje.", "Gol v 10 s po osvojitvi."],
    [[15, og(15, "C", "hitrost")], [24, hitrost(24, "codLeteci", "moc")], [20, osvoji(20, "4v2", 3, 5.5, 1.5)], [12, krilo(12, "2v1")], [8, zakljucek(8, "kombinacija")], [5, rondo(5)], [6, ohl(6, "rpe")]]),
  sestavi("2027-02-06", "Sobota, 6. 2. 2027 (T4-4, predlog)", 7, "Interna igra – turnir 4 ekip z visokim pritiskom (nadomesti tekmo)",
    "Tekmovalna igra z merilom tedna (osvojitve v napadalni tretjini).", ["Usklajen pritisk v igri.", "Kdaj pritisk, kdaj blok.", "Merilo tedna v vsaki ekipi."],
    [[15, ogR(15)], [66, turnir(66, true)], [9, ohl(9, "analiza")]]),

  // T5 – 8.–14. 2. (100 %): največja obremenitev, prioriteti 1 + 2; tekma 13./14. 2. (do 70 min)
  sestavi("2027-02-08", "Ponedeljek, 8. 2. 2027 (T5-1 · MD-5, predlog)", 8, "Moč in napetost: linija štirih, program moči (največji volumen), izmenjava zunaj–notri, 1v1 z drsnim startom",
    "Največji volumen moči in obrambna organizacija; v napadu izmenjava zunaj–notri.", ["Zaprta/odprta žoga: dvigni ali spusti linijo.", "Notranji ven, bočni noter.", "Izhod zunaj–notri na tekmi."],
    [[15, og(15, "A", "smer")], [13, polovici(13, "linija", 2, 5, 1.5)], [20, moc(20, "max")], [24, polovici(24, "zunajNotri", 3, 6, 1.5)], [12, kanal(12, "drsni", 4, 2, 0.6)], [6, ohl(6, "odlocitev")]]),
  sestavi("2027-02-09", "Sreda, 10. 2. 2027 (T5-2 · MD-3, predlog)", 8, "Visok pritisk proti gradnji, ki igra tudi dolgo; ponavljajoči šprinti 2 × 6 × 20 m; igra 7v7 po pozicijah",
    "Pritisk z varovanjem globine in igra po pozicijah (prioriteti 1 + 2).", ["Zadnja linija zmaga drugo žogo.", "Pritisni ali varuj globino.", "Druge žoge na tekmi."],
    [[15, og(15, "B", "vzdrz")], [12, rsa(12, 2, 6, 20)], [26, polovici(26, "presingDolgo", 3, 7, 1.5)], [31, igra7(31, "pozicije", 3, 8.5, 2)], [6, ohl(6, "odlocitev")]]),
  sestavi("2027-02-11", "Četrtek, 11. 2. 2027 (T5-3 · MD-2, predlog)", 5, "Hitrost: leteči šprinti (največja hitrost), osvoji in zaključi 4v3, predložek, zaključek",
    "Največja hitrost in zaključek v realnih slikah.", ["Po osvojitvi zaključi v 10 s.", "Rez nazaj ali strel.", "Streli po osvojitvi na tekmi."],
    [[15, og(15, "C", "hitrost")], [20, hitrost(20, "leteci", "moc")], [18, osvoji(18, "4v3", 3, 5, 1.5)], [12, krilo(12, "predlozek")], [10, zakljucek(10, "zid")], [9, rondo(9)], [6, ohl(6, "rpe")]]),
  sestavi("rezerva-2027-02-12", "Petek, 12. 2. 2027 (T5-4 · MD-1, predlog)", 3, "Dan pred tekmo: sprožilci pritiska v ekipah za tekmo, prekinitve, kratki šprinti, zaključek, plan minut (do 70 min)",
    "Ponoviti pritisk in prekinitve pri nizki intenzivnosti.", ["Sprožilci pritiska v ekipi za tekmo.", "Vsi reagirajo hkrati.", "Osvojitve po sprožilcu na tekmi."],
    [[15, ogR(15)], [20, igra7(20, "sprozilciNizka", 2, 8, 2)], [23, standardne(23, "obramba")], [12, hitrost(12, "reakcija")], [12, zakljucek(12, "zid")], [8, plan(8, "največ 70 min na igralca")]], ["Tekma 13./14. 2. po programu priprav (potrdi)."]),

  // T6 – 15.–21. 2. (70 %): razbremenitev – 3 treningi po 75 min, prost vikend
  sestavi("2027-02-15", "Ponedeljek, 15. 2. 2027 (T6-1, razbremenitev, predlog)", 5, "Razbremenitev: finta in 1v1, moč −40 % volumna, turnir 4v4 na mala vrata",
    "Volumen dol (−30–40 %), kakovost in veselje do igre ostaneta.", ["Finta v pravem trenutku.", "Kdaj finta, kdaj podaja.", "Poskusi 1v1 na tekmi."],
    [[15, og(15, "A", "smer")], [14, kanal(14, "finta", 5, 1.5, 0.6)], [12, moc(12, "razb")], [27, mala(27)], [7, ohl(7, "idp")]], ["Razbremenilni teden: 3 treningi po 75 min (namesto 4 × 90) – načrtovano zmanjšanje volumna."], ["Dan po tekmi (MD+1, če je bila tekma v nedeljo): igralci z več kot 45 min na tekmi delajo samo ogrevanje, rondo in ohlajanje (≈ 35 min, RPE ≤ 3), nato raztezanje; igralci z ≤ 45 min ves trening. Če je bila tekma v soboto (MD+2), trening za vse."]),
  sestavi("2027-02-16", "Sreda, 17. 2. 2027 (T6-2, razbremenitev, predlog)", 5, "Razbremenitev: tehnične postaje po individualnih ciljih, zaključek, igra 7v7 brez točkovanja",
    "Individualni cilji pri nizki obremenitvi.", ["Svoj individualni cilj.", "Izberi težavnost glede na cilj.", "Napredek v razvojnem kartonu."],
    [[15, og(15, "B", "vzdrz")], [20, postajeIdp(20)], [15, zakljucek(15, "kombinacija")], [20, igra7(20, "idp", 2, 8, 2)], [5, ohl(5, "idp")]]),
  sestavi("2027-02-18", "Petek, 19. 2. 2027 (T6-3, razbremenitev, predlog)", 5, "Razbremenitev: prvi koraki in leteči šprinti, zaključek, igra 7v7 s pravili igralcev",
    "Svežina in odgovornost igralcev; prost vikend.", ["Pravila igre izberejo igralci.", "Zakaj to pravilo.", "Samostojnost na tekmi."],
    [[15, og(15, "C", "pospesek")], [12, hitrost(12, "razb")], [14, zakljucek(14, "kombinacija")], [27, igra7(27, "pravila", 3, 7, 2)], [7, ohl(7, "idp")]]),

  // T7 – 22.–28. 2. (100 %): moč-hitrost, celoten model; tekma 27./28. 2.
  sestavi("2027-02-22", "Ponedeljek, 22. 2. 2027 (T7-1 · MD-5, predlog)", 7, "Prehod napad → obramba: kontrastne vaje, pravilo 5 sekund, zavarovanje 3 + 1, 1v1",
    "Moč-hitrost in reakcija po izgubi.", ["Pravilo 5 sekund.", "Pritisk ali umik po izgubi.", "Osvojitve v 5 s na tekmi."],
    [[15, og(15, "A", "smer")], [15, kontrast(15, false)], [22, igra7(22, "protipritisk", 3, 6, 1.5)], [20, polovici(20, "zavarovanje", 3, 5, 1.5)], [12, kanal(12, "drsni", 4, 2, 0.6)], [6, ohl(6, "odlocitev")]]),
  sestavi("2027-02-23", "Sreda, 24. 2. 2027 (T7-2 · MD-3, predlog)", 8, "Organiziran napad: vezna trojka v strukturi 3-5, gradnja skozi linijo, igra s prvo tretjino (izhod prek notranjega)",
    "Gradnja od zadaj in izhod prek notranjega vezista.", ["Osmica med linijama na polobratu.", "Skozi linijo ali prek boka.", "Izhodi prek notranjega na tekmi."],
    [[15, og(15, "B", "vzdrz")], [20, trojka(20, "struktura", 4, 3.5, 1)], [23, polovici(23, "skoziLinijo", 3, 6, 1.5)], [26, polovici(26, "prekNotranjega", 3, 7, 1.5)], [6, ohl(6, "odlocitev")]]),
  sestavi("2027-02-25", "Četrtek, 25. 2. 2027 (T7-3 · MD-2, predlog)", 5, "Prehod obramba → napad: leteči šprinti in tek za hrbet, prehod 4v4 → 4v3, hitra krila 2v1 → 3v2, zaključek",
    "Po osvojitvi prvi pogled naprej in 3 teki v prostor; hitra krila.", ["Prva podaja ven iz pritiska.", "Kdo teče v prostor.", "Gol v 10 s po osvojitvi."],
    [[15, og(15, "C", "pospesek")], [20, hitrost(20, "zahrbet")], [20, osvoji(20, "teki", 3, 5.5, 1.5)], [12, krilo(12, "2v1")], [10, zakljucek(10, "hrbet")], [7, rondo(7)], [6, ohl(6, "rpe")]]),
  sestavi("rezerva-2027-02-26", "Petek, 26. 2. 2027 (T7-4 · MD-1, predlog)", 3, "Prekinitve v napadu: 3 različice kotov, prosti streli in hitro izvajanje, kratki šprinti, struktura gradnje (minute do 80)",
    "Zapisane vloge pri prekinitvah v napadu.", ["Svoja vloga pri kotih A, B, C.", "Hitro izvajanje: kdo in kdaj.", "Gol iz prekinitve na tekmi."],
    [[15, ogR(15)], [23, standardne(23, "kotiNapad")], [18, standardne(18, "prosti")], [12, hitrost(12, "reakcija")], [14, polovici(14, "izhodNizka", 2, 6, 1)], [8, plan(8, "največ 80 min na igralca")]], ["Tekma 27./28. 2. po programu priprav (potrdi)."]),

  // T8 – 1.–7. 3. (90 %): ponovno testiranje, vzdrževanje moči; generalka 6./7. 3. (potrdi)
  sestavi("2027-03-01", "Ponedeljek, 1. 3. 2027 (T8-1, predlog)", 6, "Ponovni test 30-15 IFT, obrambna linija + 6 (premik, kritje, klici), srednji blok",
    "Preveriti vzdržljivost (primerjava s T1) in organizirano obrambo.", ["Klici in premik linije.", "Pritisk ali kritje.", "Kompaktnost ≤ 35 m na tekmi."],
    [[15, ogTest(15)], [25, ift(25)], [18, polovici(18, "linija", 3, 4.5, 1.5)], [22, polovici(22, "blok", 3, 6, 1.5)], [10, ohl(10, "odlocitev")]], ["Ogrevanje pred testom enako kot v T1 (zaporedje A + 3 progresivni teki)."], ["Obnova: po maksimalnem testu 30-15 IFT torek 2. 3. prost (48–72 h do naslednjega intenzivnega dne); moč šele v četrtek 4. 3. po testih hitrosti.", "Test 30-15 IFT samo spočiti: če je bila tekma 28. 2. (nedelja), test izvedi v sredo 3. 3. namesto igre 7v7 v strukturi tekme, danes pa samo obrambna linija in srednji blok (RPE ≤ 5); če je bila tekma 27. 2. (sobota), test danes.", "Igralci z več kot 60 min na tekmi testa ne tečejo, če ga ni mogoče prestaviti – zanje velja vrednost iz T1 + ocena trenerja."]),
  sestavi("2027-03-02", "Sreda, 3. 3. 2027 (T8-2, predlog)", 5, "Celoten model igre pri srednji intenzivnosti: štirje trenutki v kratkih serijah, struktura gradnje, učni cikel 3/6 – dan pred testi",
    "Povezati vse 4 trenutke igre brez utrujanja pred četrtkovimi testi.", ["Vedenje v vsakem trenutku.", "Kateri trenutek je zdaj.", "Model igre na generalki."],
    [[15, og(15, "B", "vzdrz")], [20, igra7(20, "stirjeTrenutki", 4, 3, 2)], [23, polovici(23, "izhodNizka", 3, 6, 1.5)], [24, igra7(24, "tekma", 3, 6.5, 1.5)], [8, ohl(8, "odlocitev")]], [], ["Obnova pred testi: jutri (čet 4. 3.) maksimalni testi šprint 30 m in CMJ – danes RPE ≤ 5, kratke serije (4 × 3 min), brez šprintov nad 20 m, brez moči in pliometrije. Anaerobni napori potrebujejo 48–72 h, zato visok pritisk ostane za T9."]),
  sestavi("2027-03-04", "Četrtek, 4. 3. 2027 (T8-3, predlog)", 5, "Ponovni testi (šprint 30 m, vodenje, CMJ) na spočite noge, igra z glavo v obrambi, prekinitve v obrambi, moč – vzdrževanje",
    "Preveriti hitrost in moč (primerjava s T1) ter obrambo prekinitev.", ["Svoja naloga pri obrambi kota.", "Cona ali pokrivanje.", "Brez prejetega gola iz prekinitve."],
    [[15, og(15, "C", "pospesek")], [26, testi(26)], [12, glava(12)], [23, standardne(23, "obrambaKomb")], [10, moc(10, "vzdr")], [4, ohl(4, "rpe")]], [], ["Obnova v T8: test 30-15 IFT (pon 1. 3.) → testi hitrosti in CMJ danes po 72 h, na spočite noge; moč (vzdrževanje) šele po testih, 48 h pred generalko. Torek 2. 3. prosto, sreda 3. 3. brez moči in brez maksimalnih šprintov."]),
  sestavi("rezerva-2027-03-05", "Petek, 5. 3. 2027 (T8-4 · MD-1, predlog)", 3, "Pred generalko: pet trenutkov v igri, prekinitve A–C, kratki šprinti, zaključek, plan",
    "Generalka modela igre pri nizki intenzivnosti.", ["Pet trenutkov na klic.", "Prepoznaj trenutek v 2 s.", "Generalka 6./7. 3."],
    [[15, ogR(15)], [20, igra7(20, "petTrenutkov", 2, 8, 2)], [23, standardne(23, "ponovitev")], [12, hitrost(12, "reakcija")], [12, zakljucek(12, "zid")], [8, plan(8, "generalka – vsi igrajo")]], ["Generalka 6./7. 3.: interna ali prijateljska tekma, ko jo potrdiš."]),

  // T9 – 8.–13. 3. (60 %): zmanjševanje volumna −40–50 %, intenzivnost ostane; PRVENSTVO 13. 3.
  sestavi("2027-03-08", "Ponedeljek, 8. 3. 2027 (T9-1 · MD-5, predlog)", 5, "Zmanjševanje obremenitve: moč-hitrost (pol volumna), zadnja linija brani predložek, igra 7v7 kratke serije",
    "Svežina pred prvenstvom: intenzivnost ostane, volumen pol.", ["Obramba predložka.", "Kdo napade žogo, kdo varuje.", "Brez prejetega gola po predložku."],
    [[15, og(15, "A", "smer")], [12, kontrast(12, true)], [18, krilo(18, "zadnja")], [23, igra7(23, "visoka", 4, 4, 1.5)], [7, ohl(7, "odlocitev")]], ["Teden zmanjševanja: treningi 75–60 min (namesto 90) – volumen −40–50 %, intenzivnost ostane."]),
  sestavi("2027-03-09", "Sreda, 10. 3. 2027 (T9-2 · MD-3, predlog)", 6, "Priprava na nasprotnika: naša gradnja proti njihovemu pritisku, naš pritisk proti njihovi gradnji, igra 7v7 – plan za 13. 3.",
    "Plan za prvo prvenstveno tekmo.", ["Različici A/B v gradnji in pritisku.", "Prepoznaj različico v 3 s.", "Plan za 13. 3."],
    [[15, og(15, "B", "vzdrz")], [18, polovici(18, "gradnjaNasp", 3, 5, 1)], [17, polovici(17, "pritiskNasp", 3, 4.5, 1)], [20, igra7(20, "plan13", 2, 8, 2)], [5, ohl(5, "odlocitev")]]),
  sestavi("2027-03-11", "Četrtek, 11. 3. 2027 (T9-3 · MD-2, predlog)", 4, "Svežina: reakcijski in leteči šprinti, protinapad 4v3 z vračanjem, zaključek",
    "Hitrost in zaključek brez utrujenosti.", ["Protinapad v 10 s.", "Podaj ali strel.", "Protinapadi 13. 3."],
    [[12, og(12, "C", "pospesek")], [16, hitrost(16, "svezina")], [14, valovi(14, "vracanje", 3, 4, 1)], [10, zakljucek(10, "kombinacija")], [8, ohl(8, "odlocitev")]]),
  sestavi("2027-03-12", "Petek, 12. 3. 2027 (T9-4 · MD-1, predlog)", 3, "Dan pred prvenstvom: rondo, koti v napadu in obrambi, igra 7v7 nizke intenzivnosti, plan za tekmo",
    "Zaupanje in jasne vloge za 13. 3.", ["Svoja vloga pri prekinitvah.", "Tri sporočila za tekmo.", "PRVENSTVO 13. 3."],
    [[12, ogR(12)], [12, standardne(12, "kotiKratko")], [10, standardne(10, "obrambaKratko")], [10, igra7(10, "sprozilciNizka", 2, 4, 1)], [8, hitrost(8, "reakcija")], [8, plan(8, "postava za 13. 3.")]], ["PRVENSTVO 13. 3."]),
];

// Ciljne cone intenzivnosti po fazah (utrip/min in %VIFT) za kondicijske bloke.
const CONE: Record<string, string> = {
  T2: "Ciljna cona (osnovna faza): 155–170 utripov/min (≈ 85–90 % VIFT) – aerobna osnova z žogo.",
  T3: "Ciljna cona (osnovna faza): 155–170 utripov/min (≈ 85–90 % VIFT) – aerobna osnova z žogo.",
  T4: "Ciljna cona (specialna faza): 160–180 utripov/min (≈ 90–100 % VIFT) – aerobno-anaerobno, serije 2–4 min.",
  T5: "Ciljna cona (specialna faza): 160–180 utripov/min (≈ 90–100 % VIFT) – aerobno-anaerobno, serije 2–4 min.",
  T6: "Ciljna cona (razbremenitev): 150–170 utripov/min – krajše serije, brez utrujanja.",
  T7: "Ciljna cona (situacijska faza): kratki napori > 175 utripov/min (≥ 100 % VIFT), daljši odmori – hitrostna vzdržljivost.",
  T8: "Ciljna cona (situacijska faza): kratki napori > 175 utripov/min (≥ 100 % VIFT), daljši odmori – hitrostna vzdržljivost.",
  T9: "Ciljna cona (brušenje forme): kratke serije > 175 utripov/min, volumen −40–50 %.",
};
const KONDICIJSKA = /^(Igra|Interna igra|Turnir|Intervali|Prehod|Osvoji|Visok pritisk|Protinapad|Specialna vzdržljivost|RSA)/;
for (const t of treningiPriprave31) {
  const T = (t.sklop ?? "").replace("Priprave · ", "");
  for (const v of t.vaje) {
    if (v.del !== "glavni" || !KONDICIJSKA.test(v.naslov) || /nizke intenzivnosti|brez točkovanja/.test(v.naslov)) continue;
    const pred = t.id === "2027-03-02" ? "Ciljna cona (dan pred testi): 150–165 utripov/min (≈ 85 % VIFT), RPE ≤ 5 – brez anaerobnih naporov, obnova do četrtka." : CONE[T];
    if (![...v.pravila, ...v.potek].some((x) => x.startsWith("Ciljna cona") || x.includes("cona ≈"))) v.pravila = [...v.pravila, pred];
  }
}
// Tedenski volumen šprintov (največja hitrost + RSA) – zapisan v vsaki vaji hitrosti.
for (const T of ["T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9"]) {
  const vaje = treningiPriprave31.filter((t) => t.sklop === `Priprave · ${T}`).flatMap((t) => t.vaje);
  const m = (re: RegExp) => vaje.filter((v) => re.test(v.intervali ?? "")).reduce((s, v) => s + Number(v.intervali!.match(/≈ (\d+) m/)?.[1] ?? 0), 0);
  const max = m(/≥ 95 %|šprinta$/), rsaM = m(/^RSA/);
  for (const v of vaje) if (/≥ 95 %/.test(v.intervali ?? "")) v.potek = [...v.potek, `Teden ${T}: ≈ ${max} m šprintov največje hitrosti${rsaM ? ` + ${rsaM} m RSA` : ""} (okvir priprav 80–220 m na teden).`];
}

/** Pregled tednov T2–T9 za stran Priprave. */
export const PRIPRAVE31_TEDNI: [string, string, string, string][] = [
  ["T2", "18.–24. 1.", "Osnovna faza: aerobna moč (90 % VIFT), moč stopnja 2 + moč B, prva hitrost (2–3 min odmora), prosti branilec", "Sob: interna igra (turnir 4 ekip)"],
  ["T3", "25.–31. 1.", "Osnovna faza: enonožna moč, SSG 3v3 + joker, gor–nazaj–skozi, vezna trojka v obrambi", "Tekma 30./31. 1. (do 60 min)"],
  ["T4", "1.–7. 2.", "Specialna faza: visok pritisk, RSA 2 × 6 × 15 m, moč stopnja 3 + pliometrija 90 kontaktov, osvoji in zaključi", "Sob: interna igra s pritiskom"],
  ["T5", "8.–14. 2.", "Specialna faza – vrh 1 (100 %): največji volumen moči, leteči šprinti, RSA 2 × 6 × 20 m, linija štirih", "Tekma 13./14. 2. (do 70 min)"],
  ["T6", "15.–21. 2.", "Specialna faza – razbremenitev (70 %): 3 × 75 min, moč −40 %, individualni cilji", "Prost vikend"],
  ["T7", "22.–28. 2.", "Situacijska faza – vrh 2: kontrast moč-hitrost, prehodi, izhod prek notranjega, koti", "Tekma 27./28. 2. (do 80 min)"],
  ["T8", "1.–7. 3.", "Situacijska faza: ponovni testi (IFT pon, šprint/CMJ čet po 72 h), tor prosto, moč čet po testih", "Generalka 6./7. 3. (potrdi)"],
  ["T9", "8.–13. 3.", "Brušenje forme: pon 75 · sre 75 · čet 60 · pet 60 min (−40–50 % volumna), plan za nasprotnika", "PRVENSTVO 13. 3."],
];
