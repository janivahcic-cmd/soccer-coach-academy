// Standardne (podporne) vaje priprav: ogrevanja, aktivacije, moč, meritve, ohlajanje, postava.
// Vsaka dobi skico v merilu (65 × 30 m), opis izvedbe korak za korakom in tipične napake.
// Uporabi se v lib/treningi.ts za vse treninge od 11. 1. 2027 (dopolni le, kar manjka).
import type { Diagram, DiagramIgralec, DiagramPuscica, Tocka, Vaja } from "./treningi.ts";
import { D_RONDO4 } from "./teden-t1.ts";
import { OPISI_T1_T2 } from "./izvedba-t1-t2.ts";

type Napaka = { napaka: string; popravek: string };
type Standard = { re: RegExp; diagram?: Diagram; izvedba: string[]; napake: Napaka[] };

const r1 = (n: number) => Math.round(n * 10) / 10;

// ---------- generatorji skic ----------

/** Vzporedne proge (vzdolž dolžine igrišča) + prostor za vratarje desno. */
function proge(o: {
  naslov: string; n: number; dolzina: number; oznaka: string; par?: boolean; rez?: boolean; bocno?: boolean; legenda: string[];
}): Diagram {
  const h = 28 / o.n, x0 = 5, x1 = x0 + o.dolzina;
  const cone: NonNullable<Diagram["cone"]> = [], stozci: Tocka[] = [], igralci: DiagramIgralec[] = [], puscice: DiagramPuscica[] = [];
  for (let i = 0; i < o.n; i++) {
    const y = 1 + i * h, c = r1(y + h / 2);
    cone.push({ x: x0, y: r1(y), s: o.dolzina, v: r1(h), oznaka: i === 0 ? o.oznaka : undefined });
    stozci.push({ x: x0, y: r1(y) }, { x: x0, y: r1(y + h) }, { x: x1, y: r1(y) }, { x: x1, y: r1(y + h) });
    if (o.par) {
      igralci.push({ x: x0 + 1, y: c, ekipa: "B", oznaka: i === 0 ? "L" : undefined }, { x: x0 + 3, y: c, ekipa: "A", oznaka: i === 0 ? "B" : undefined });
    } else {
      igralci.push({ x: 1.5, y: c, ekipa: "A" }, { x: 3.3, y: c, ekipa: "A" });
    }
    if (o.rez) {
      const m = r1(x0 + o.dolzina / 2), g = r1(Math.min(h / 3, 2));
      stozci.push({ x: m, y: r1(c - g) });
      puscice.push({ od: { x: x0 + 4, y: c }, do: { x: m, y: r1(c - g) }, vrsta: "tek" }, { od: { x: m, y: r1(c - g) }, do: { x: x1 - 1, y: r1(c + g) }, vrsta: "tek", oznaka: i === 0 ? "rez" : undefined });
    } else if (o.bocno) {
      puscice.push({ od: { x: x0 + 4, y: c }, do: { x: x1 - 1, y: c }, vrsta: "tek", oznaka: i === 0 ? "bočno" : undefined });
    } else {
      puscice.push({ od: { x: x0 + 4, y: c }, do: { x: x1 - 1, y: c }, vrsta: "tek" });
    }
  }
  cone.push({ x: 50, y: 2, s: 13, v: 26, oznaka: "Vratarji", poudarjena: true });
  igralci.push({ x: 54, y: 10, ekipa: "GK" }, { x: 57, y: 15, ekipa: "GK" }, { x: 54, y: 20, ekipa: "GK" }, { x: 60, y: 15, ekipa: "N", oznaka: "TV" }, { x: x1 + 2.5, y: 15, ekipa: "N", oznaka: "T" });
  return { naslov: o.naslov, sirina: 65, visina: 30, cone, stozci, igralci, puscice, legenda: o.legenda };
}

/** Krog vseh 31 ob igrišču – ohlajanje, iztek, pogovor. */
function krog(naslov: string, legenda: string[]): Diagram {
  const igralci: DiagramIgralec[] = [];
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * 2 * Math.PI;
    igralci.push({ x: r1(32.5 + 13 * Math.cos(a)), y: r1(15 + 11 * Math.sin(a)), ekipa: i % 10 === 0 ? "GK" : "A" });
  }
  igralci.push({ x: 32.5, y: 15, ekipa: "N", oznaka: "T" });
  return {
    naslov, sirina: 65, visina: 30,
    cone: [{ x: 17, y: 2, s: 31, v: 26, oznaka: "Krog ~26 m" }],
    igralci,
    puscice: [{ od: { x: 46, y: 9 }, do: { x: 46, y: 21 }, vrsta: "tek", oznaka: "lahek tek" }],
    legenda,
  };
}

/** Dve polovici 31 × 30 m, vsak z žogo (vodenje) ali v parih / trojkah (podaje). */
function polovici(naslov: string, nacin: "vodenje" | "pari" | "trojke", legenda: string[]): Diagram {
  const igralci: DiagramIgralec[] = [], puscice: DiagramPuscica[] = [], zoge: Tocka[] = [];
  for (const [dx, ek] of [[0, "A"], [33.5, "B"]] as const) {
    if (nacin === "vodenje") {
      const t: [number, number][] = [[6, 6], [16, 5], [25, 8], [8, 15], [19, 14], [26, 20], [7, 24], [17, 24]];
      t.forEach(([x, y], i) => {
        igralci.push({ x: x + dx, y, ekipa: ek });
        zoge.push({ x: x + dx + 1, y: y + 0.6 });
        if (i % 2 === 0) puscice.push({ od: { x: x + dx + 1, y }, do: { x: x + dx + 4, y: y + 3 }, vrsta: "vodenje" });
      });
    } else if (nacin === "pari") {
      const t: [number, number][] = [[4, 5], [18, 6], [6, 15], [20, 16], [5, 24], [19, 24]];
      t.forEach(([x, y], i) => {
        igralci.push({ x: x + dx, y, ekipa: ek }, { x: x + dx + 8, y: y + 1, ekipa: ek });
        zoge.push({ x: x + dx + 1, y: y + 0.6 });
        puscice.push({ od: { x: x + dx + 1, y }, do: { x: x + dx + 7.5, y: y + 1 }, vrsta: "podaja" });
        if (i === 0) puscice.push({ od: { x: x + dx, y: y + 1 }, do: { x: x + dx + 5, y: y + 3.5 }, vrsta: "tek", oznaka: "5 m" });
      });
    } else {
      [5, 15, 25].forEach((y) => {
        igralci.push({ x: dx + 3, y, ekipa: ek }, { x: dx + 13, y, ekipa: ek, oznaka: "S" }, { x: dx + 23, y, ekipa: ek });
        zoge.push({ x: dx + 4, y: y + 0.6 });
        puscice.push({ od: { x: dx + 4, y }, do: { x: dx + 12, y }, vrsta: "podaja" }, { od: { x: dx + 14, y }, do: { x: dx + 22, y }, vrsta: "podaja" });
      });
    }
  }
  igralci.push({ x: 32.5, y: 2, ekipa: "N", oznaka: "T" }, { x: 31.5, y: 27, ekipa: "GK" }, { x: 32.5, y: 28.5, ekipa: "GK" }, { x: 33.5, y: 27, ekipa: "GK" });
  return {
    naslov, sirina: 65, visina: 30,
    cone: [{ x: 1, y: 1, s: 30, v: 28, oznaka: "Skupini 1 + 2" }, { x: 34, y: 1, s: 30, v: 28, oznaka: "Skupini 3 + 4" }],
    igralci, puscice, zoge, legenda,
  };
}

/** 4 podajni liki (trikotnik) – ogrevanje B z žogo. */
function trikotniki(naslov: string, legenda: string[]): Diagram {
  const cone: NonNullable<Diagram["cone"]> = [], stozci: Tocka[] = [], igralci: DiagramIgralec[] = [], puscice: DiagramPuscica[] = [], zoge: Tocka[] = [];
  [2, 18, 34, 50].forEach((x, i) => {
    cone.push({ x, y: 2, s: 13, v: 20, oznaka: `Lik ${i + 1} (7)` });
    const a = { x: x + 1.5, y: 20 }, b = { x: x + 11.5, y: 20 }, c = { x: x + 6.5, y: 5 };
    stozci.push(a, b, c);
    igralci.push({ ...a, ekipa: "A" }, { x: a.x, y: 17.5, ekipa: "A" }, { ...b, ekipa: "A" }, { x: b.x, y: 17.5, ekipa: "A" }, { ...c, ekipa: "A" }, { x: c.x - 2, y: c.y, ekipa: "A" }, { x: c.x + 2, y: c.y, ekipa: "A" });
    zoge.push({ x: a.x + 0.8, y: a.y - 0.6 });
    puscice.push({ od: { x: a.x + 0.8, y: a.y - 1 }, do: { x: c.x - 0.5, y: c.y + 1 }, vrsta: "podaja" }, { od: { x: c.x + 0.5, y: c.y + 1 }, do: { x: b.x - 0.8, y: b.y - 1 }, vrsta: "podaja" }, { od: { x: a.x, y: a.y + 0.8 }, do: { x: c.x - 1.5, y: c.y + 2 }, vrsta: "tek" });
  });
  cone.push({ x: 2, y: 24, s: 61, v: 5, oznaka: "Vratarji s trenerjem vratarjev", poudarjena: true });
  igralci.push({ x: 26, y: 26.5, ekipa: "GK" }, { x: 32.5, y: 26.5, ekipa: "GK" }, { x: 39, y: 26.5, ekipa: "GK" });
  return { naslov, sirina: 65, visina: 30, cone, stozci, igralci, puscice, zoge, legenda };
}

/** Moč v parih: 14 parov v 3 vrstah na polovici + vratarji kot trojica. */
function mocPari(naslov: string, legenda: string[]): Diagram {
  const igralci: DiagramIgralec[] = [];
  const vrste: [number, number][] = [[6, 5], [15, 5], [24, 4]];
  for (const [y, n] of vrste) for (let i = 0; i < n; i++) {
    const x = 4 + i * 6;
    igralci.push({ x, y, ekipa: "A", oznaka: y === 6 && i === 0 ? "1" : undefined }, { x: x + 2, y, ekipa: "B", oznaka: y === 6 && i === 0 ? "2" : undefined });
  }
  igralci.push({ x: 44, y: 13, ekipa: "GK" }, { x: 47, y: 17, ekipa: "GK" }, { x: 50, y: 13, ekipa: "GK" });
  return {
    naslov, sirina: 65, visina: 30,
    cone: [{ x: 1, y: 2, s: 31, v: 26, oznaka: "Polovica 32 × 30" }, { x: 40, y: 8, s: 14, v: 14, oznaka: "Vratarji – trojica", poudarjena: true }],
    stozci: [{ x: 1, y: 2 }, { x: 32, y: 2 }, { x: 1, y: 28 }, { x: 32, y: 28 }],
    igralci,
    puscice: [{ od: { x: 8, y: 9 }, do: { x: 8, y: 13 }, vrsta: "tek", oznaka: "menjava" }],
    legenda,
  };
}

/** Moč na 4 postajah ob robu igrišča (7 igralcev = 3–4 pari na postajo). */
function mocPostaje(naslov: string, oznake: [string, string, string, string], legenda: string[]): Diagram {
  const igralci: DiagramIgralec[] = [], puscice: DiagramPuscica[] = [];
  const cone = [2, 18, 34, 50].map((x, i) => ({ x, y: 2, s: 13, v: 26, oznaka: oznake[i] }));
  [2, 18, 34, 50].forEach((x, i) => {
    for (let k = 0; k < 4; k++) {
      const y = 6 + k * 6;
      igralci.push({ x: x + 4, y, ekipa: "A" });
      if (k < 3) igralci.push({ x: x + 8, y, ekipa: "B" });
    }
    if (i < 3) puscice.push({ od: { x: x + 11, y: 28.5 }, do: { x: x + 17, y: 28.5 }, vrsta: "tek", oznaka: i === 0 ? "rotacija" : undefined });
  });
  igralci.push({ x: 32.5, y: 1, ekipa: "N", oznaka: "T" });
  return { naslov, sirina: 65, visina: 30, cone, igralci, puscice, legenda };
}

// ---------- skice ----------

const D_OGR_A = proge({
  naslov: "Ogrevanje A – 4 proge po 20 m + rez 45°/90° (65 × 30)", n: 4, dolzina: 20, oznaka: "4 × 7 igralcev", rez: true,
  legenda: ["Vsaka skupina (7) na svoji progi, naprej v valu, nazaj s hojo", "Priprava: tek do sredinskega stožca, rez in pospešek", "Vratarji zadnje minute s trenerjem vratarjev (TV)"],
});
const D_OGR_B_PROGE = proge({
  naslov: "Ogrevanje B – 4 proge po 20 m (65 × 30)", n: 4, dolzina: 20, oznaka: "4 × 7 igralcev",
  legenda: ["Segrevanje in mobilnost B po progah", "Priprava za vzdržljivost: podaje v trikotniku s tekom za žogo", "Vratarji s trenerjem vratarjev (TV)"],
});
const D_OGR_C = proge({
  naslov: "Ogrevanje C – 4 proge po 30 m za pospeške (65 × 30)", n: 4, dolzina: 30, oznaka: "pospešek 10 m + iztek",
  legenda: ["Segrevanje in aktivacija C po progah", "Pospeški/stopnjevani teki iz različnih začetnih položajev", "Nazaj vedno hoja – popoln počitek med ponovitvami"],
});
const D_REAKCIJA7 = proge({
  naslov: "Reakcijski šprint v paru – 7 prog po 4 m, 15 m (65 × 30)", n: 7, dolzina: 18, oznaka: "15 m + iztek", par: true,
  legenda: ["L = lovilec, B = bežeči (2 m pred njim)", "Signal: roka, barva ali zvok – bežeči starta, lovilec lovi", "Po vsakem šprintu menjava vlog, 2–3 min aktivnega odmora"],
});
const D_REAKCIJA4 = proge({
  naslov: "Aktivacija B + reakcijski šprinti – 4 proge po 10 m (65 × 30)", n: 4, dolzina: 14, oznaka: "5–10 m", par: true,
  legenda: ["Skrajšana aktivacija B, nato šprinti v paru na signal", "L = lovilec, B = bežeči", "Vratarji s trenerjem vratarjev (TV)"],
});
const D_BOCNO = proge({
  naslov: "Bočno ogrevanje – 4 proge po 30 m (65 × 30)", n: 4, dolzina: 30, oznaka: "skupine 8/8/8/7", bocno: true,
  legenda: ["Prisunski in križni korak, obrat 180° na sredini", "Preventivni del ob progi", "Vratarji v skupinah z igralci"],
});
const D_ZRCALO = proge({
  naslov: "Obrambna drža v parih – 7 prog 9 × 4 m (65 × 30)", n: 7, dolzina: 9, oznaka: "9 × 4 m", par: true, bocno: true,
  legenda: ["B = napadalec, L = branilec (pred njim, 1,5–2 m)", "Napadalec spreminja smer, branilec ostaja med njim in golom", "Vsak par: 3 × 2 × 1 min, vloge se menjajo"],
});
const D_PRED_TESTOM = proge({
  naslov: "Standardizirano ogrevanje pred testom – 3 proge po 40 m (65 × 30)", n: 3, dolzina: 40, oznaka: "vrsta 11 / 10 / 10",
  legenda: ["Vsi v isti progi kot pri testu", "3 progresivni teki 40 m (60 – 75 – 85 %), nazaj hoja", "Enako zaporedje pred vsakim testom (primerljivost)"],
});

const D_OGR_B_TRIK = trikotniki("Ogrevanje B z žogo – 4 podajni liki (trikotnik 12 m)", [
  "Podaja in tek za žogo – vsak gre na mesto, kamor je podal", "Smer kroženja menjaj vsakih 90 s", "Vratarji ob strani s trenerjem vratarjev",
]);
const D_POL_VOD = polovici("Ogrevanje z žogo – dve polovici 31 × 30 m, vsak z žogo", "vodenje", [
  "Prosto vodenje po polovici z obema nogama", "Na dvignjeno roko trenerja (T): menjava smeri in glasno število prstov", "Glava gor – pogled na trenerja med vodenjem",
]);
const D_POL_PARI = polovici("Ogrevanje s podajami v parih – dve polovici 31 × 30 m", "pari", [
  "Par se giblje po prostoru in si podaja (8–10 m)", "Po podaji podajalec preteče 5 m mimo soigralca", "Pred sprejemom pogled čez ramo",
]);
const D_POL_TROJKE = polovici("Ogrevanje – trojke v liniji (10 m) na dveh polovicah", "trojke", [
  "S = sredinski: pogled čez ramo, sprejem v odprto držo, podaja v naslednjo linijo", "Po 60 s menjava sredinskega", "Nato preventivno ogrevanje ob progi",
]);

const D_KROG = krog("Ohlajanje – krog vseh 31 ob igrišču", ["Lahek tek in hoja po krogu", "Mobilnost na tleh v krogu", "Trener (T) v sredini: povzetek in RPE"]);
const D_KROG_POSNETEK = krog("Iztek in 2 posnetka s tekme – krog ob tablici", ["Lahek tek in hoja", "Posnetek 1 (dobro), posnetek 2 (za popraviti) – T s tablico v sredini", "sRPE vsakega igralca"]);

const D_MOC_PARI = mocPari("Moč z lastno težo – 14 parov v 3 vrstah na polovici + vratarji kot trojica", [
  "1 izvaja, 2 nadzira tehniko in drži gležnje pri nordijskem upogibu", "Po vsaki vaji 30 s menjava v paru", "Trener pred vrstami – vsi delajo hkrati na znak",
]);
const D_MOC_POSTAJE = mocPostaje("Moč – 4 postaje ob robu igrišča (7 igralcev na postajo)", ["P1 bolgarski počep", "P2 enonožni mrtvi dvig", "P3 nordijski upogib", "P4 kopenhagenska opora"], [
  "Vsaka postaja 2 seriji, nato rotacija v smeri puščice", "V paru: eden izvaja, drugi šteje in popravlja", "Vratarji s trenerjem vratarjev",
]);
const D_MOC_KONTRAST = mocPostaje("Moč-hitrost – kontrastne postaje (skok/upor → šprint 10 m)", ["K1 skok → šprint", "K2 upor partnerja", "K3 bočni odriv", "Nordijski upogib"], [
  "Najprej moč (skok ali upor), takoj nato prost šprint 10 m", "Nazaj hoja, med serijami 90 s", "Kakovost pred količino – počasen šprint ustavimo",
]);
const D_MOC_ZAVIRANJE = mocPostaje("Moč – zaviranje in trup: 4 postaje ob robu igrišča", ["P1 z žogo: pospešek → zaustavitev", "P2 bočni izpad", "P3 nordijski upogib", "P4 bočna opora"], [
  "Postaja 1: palice → vodenje 12 m → zaustavitev žoge in telesa v coni 3 m → obrat", "Na pisk rotacija v smeri urinega kazalca",
]);
const D_MOC_NIZEK = mocPostaje("Moč – nizek volumen: 4 postaje", ["Skok v daljino", "Enonožni odrivi", "Nordijski upogib", "Kopenhagenska opora"], [
  "Malo ponovitev, največja kakovost", "Pri skoku v daljino merimo najboljši skok", "Mehak, zaustavljen doskok na vsaki ponovitvi",
]);

const D_MERITVE: Diagram = {
  naslov: "Meritve in aktivacija – 3 postaje v rotaciji (6 min)",
  sirina: 65, visina: 30,
  cone: [
    { x: 2, y: 2, s: 16, v: 26, oznaka: "P1 višina" },
    { x: 21, y: 2, s: 16, v: 26, oznaka: "P2 masa + dnevnik" },
    { x: 41, y: 0, s: 22, v: 30, oznaka: "P3 podaje/žongliranje", poudarjena: true },
  ],
  igralci: [
    ...[6, 10, 14, 18, 22].map((y) => ({ x: 7, y, ekipa: "A" as const })),
    { x: 13, y: 15, ekipa: "N", oznaka: "P" },
    ...[6, 10, 14, 18, 22].map((y) => ({ x: 26, y, ekipa: "B" as const })),
    { x: 32, y: 15, ekipa: "N", oznaka: "P" },
    { x: 45, y: 6, ekipa: "A" }, { x: 53, y: 6, ekipa: "A" }, { x: 45, y: 14, ekipa: "A" }, { x: 53, y: 14, ekipa: "A" }, { x: 45, y: 22, ekipa: "A" }, { x: 53, y: 22, ekipa: "GK" },
    { x: 60, y: 15, ekipa: "N", oznaka: "T" },
  ],
  zoge: [{ x: 46, y: 6.6 }, { x: 46, y: 14.6 }, { x: 46, y: 22.6 }],
  puscice: [
    { od: { x: 46, y: 6 }, do: { x: 52, y: 6 }, vrsta: "podaja" }, { od: { x: 46, y: 14 }, do: { x: 52, y: 14 }, vrsta: "podaja" },
    { od: { x: 18, y: 28.5 }, do: { x: 21, y: 28.5 }, vrsta: "tek", oznaka: "6'" }, { od: { x: 37, y: 28.5 }, do: { x: 41, y: 28.5 }, vrsta: "tek" },
  ],
  legenda: ["3 skupine (11/10/10), vsaka z enim vratarjem", "Menjava na pisk vsakih 6 min (3 × 6 = 18 min)", "P = pomočnik, T = glavni trener"],
};

const D_POSTAVA: Diagram = {
  naslov: "Postava 1-4-3-3 na tabli – 3 ključi za tekmo",
  sirina: 65, visina: 30,
  cone: [{ x: 0, y: 0, s: 22, v: 30, oznaka: "1. tretjina – ključ 1", poudarjena: true }, { x: 22, y: 0, s: 21, v: 30, oznaka: "ključ 2" }, { x: 43, y: 0, s: 22, v: 30, oznaka: "ključ 3 – sprožilec" }],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }],
  igralci: [
    { x: 3, y: 15, ekipa: "GK", oznaka: "1" },
    { x: 13, y: 4, ekipa: "A", oznaka: "2" }, { x: 11, y: 11, ekipa: "A", oznaka: "4" }, { x: 11, y: 19, ekipa: "A", oznaka: "5" }, { x: 13, y: 26, ekipa: "A", oznaka: "3" },
    { x: 20, y: 15, ekipa: "A", oznaka: "6" }, { x: 29, y: 9, ekipa: "A", oznaka: "8" }, { x: 29, y: 21, ekipa: "A", oznaka: "10" },
    { x: 44, y: 4, ekipa: "A", oznaka: "7" }, { x: 48, y: 15, ekipa: "A", oznaka: "9" }, { x: 44, y: 26, ekipa: "A", oznaka: "11" },
    { x: 34, y: 15, ekipa: "B" }, { x: 40, y: 8, ekipa: "B" }, { x: 40, y: 22, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 4, y: 15 }, do: { x: 10.5, y: 18 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 11.5, y: 19 }, do: { x: 17, y: 20 }, vrsta: "vodenje", oznaka: "2" },
    { od: { x: 17.5, y: 20 }, do: { x: 28.5, y: 21 }, vrsta: "podaja" },
    { od: { x: 47, y: 15 }, do: { x: 41, y: 9 }, vrsta: "tek", oznaka: "3" },
  ],
  legenda: ["1 – gradnja po tleh: vratar + 2 centralna + 6, vedno en več", "2 – privabi in preigraj: centralni vodi proti napadalcu, poda ob odločitvi", "3 – skupni sprožilec pritiska: vsi hkrati"],
};

const D_GLAVA: Diagram = {
  naslov: "Odriv in skok na žogo – 14 parov na 10 m (polovica 32 × 30)",
  sirina: 65, visina: 30,
  cone: [{ x: 1, y: 1, s: 31, v: 28, oznaka: "Polovica" }, { x: 44, y: 4, s: 19, v: 22, oznaka: "Vratarji – visoke žoge", poudarjena: true }],
  goli: [{ x: 63, y: 15, navpicen: true, velikost: 5 }],
  igralci: [
    ...[3, 7, 11, 15, 19, 23, 27].flatMap((y) => [
      { x: 3, y, ekipa: "B" as const }, { x: 13, y, ekipa: "A" as const },
      { x: 18, y, ekipa: "B" as const }, { x: 28, y, ekipa: "A" as const },
    ]),
    { x: 50, y: 10, ekipa: "GK" }, { x: 52, y: 20, ekipa: "GK" }, { x: 60, y: 15, ekipa: "GK" },
  ],
  zoge: [{ x: 4, y: 3.6 }, { x: 19, y: 3.6 }],
  puscice: [
    { od: { x: 4, y: 3 }, do: { x: 12, y: 3 }, vrsta: "podaja", oznaka: "met" },
    { od: { x: 12.5, y: 3.5 }, do: { x: 9, y: 5.5 }, vrsta: "podaja", oznaka: "v širino" },
    { od: { x: 19, y: 3 }, do: { x: 27, y: 3 }, vrsta: "podaja" },
  ],
  legenda: ["B meče z roko iz 6–8 m, A se odrine in usmeri žogo v širino", "Največ 10 lahkih dotikov z glavo na igralca v vaji", "Doskok na obe nogi, mehko"],
};

const D_PROSTA_IGRA: Diagram = {
  naslov: "Prosta igra – 2 igrišči 32 × 30 m (7v7 + vratarji)",
  sirina: 65, visina: 30,
  cone: [{ x: 0, y: 0, s: 32, v: 30, oznaka: "Igrišče 1" }, { x: 33, y: 0, s: 32, v: 30, oznaka: "Igrišče 2" }],
  goli: [{ x: 0, y: 15, navpicen: true, velikost: 5 }, { x: 32, y: 15, navpicen: true, velikost: 5 }, { x: 33, y: 15, navpicen: true, velikost: 2 }, { x: 65, y: 15, navpicen: true, velikost: 5 }],
  igralci: [
    { x: 1.5, y: 15, ekipa: "GK" }, { x: 30.5, y: 15, ekipa: "GK" }, { x: 63.5, y: 15, ekipa: "GK" },
    ...[[7, 6], [7, 24], [12, 15], [17, 7], [17, 23], [22, 15]].map(([x, y]) => ({ x, y, ekipa: "A" as const })),
    ...[[10, 9], [10, 21], [15, 15], [20, 4], [20, 26], [25, 15]].map(([x, y]) => ({ x, y, ekipa: "B" as const })),
    ...[[39, 7], [39, 23], [44, 15], [50, 6], [50, 24], [56, 15], [47, 28]].map(([x, y]) => ({ x, y, ekipa: "A" as const })),
    ...[[42, 10], [42, 20], [47, 15], [53, 9], [53, 21], [59, 15], [36, 15]].map(([x, y]) => ({ x, y, ekipa: "B" as const })),
  ],
  puscice: [{ od: { x: 12, y: 15 }, do: { x: 17, y: 8 }, vrsta: "podaja" }, { od: { x: 44, y: 15 }, do: { x: 50, y: 7 }, vrsta: "podaja" }],
  legenda: ["Vsak igralec ima en svoj opazovalni cilj (npr. pogled pred sprejemom)", "Trener ne ustavlja igre – po seriji vsak pove, kolikokrat mu je uspelo", "2 × 6 min, 1 min odmora"],
};

// ---------- opisi izvedbe in napake ----------

const N_OGREVANJE: Napaka[] = [
  { napaka: "Igralci tečejo v gruči in čakajo drug na drugega.", popravek: "Start v valu: naslednji gre, ko je prejšnji na 5 m; vsak po svoji ravni liniji." },
  { napaka: "Mobilnost in aktivacija »na hitro«, brez polnega obsega.", popravek: "Trener pokaže ponovitev, šteje na glas; raje manj ponovitev, a s polnim gibom." },
];
const N_PREVENTIVA: Napaka = { napaka: "Pri nordijskem upogibu se igralec zlomi v kolku.", popravek: "Telo ravno od kolena do glave, partner trdno drži gležnje, spust počasi 3 s." };
const N_ZOGA: Napaka[] = [
  { napaka: "Sprejem s hrbtom proti igri, brez pogleda.", popravek: "Pogled čez ramo pred vsakim sprejemom; sprejem z oddaljeno nogo v odprto držo." },
  { napaka: "Podaja v noge namesto v prostor pred soigralcem.", popravek: "Podaja na nogo, ki je dlje od branilca, ali 1 m pred soigralca, ki se giblje." },
];
const N_OHLAJANJE: Napaka[] = [
  { napaka: "Ohlajanje se spremeni v sedenje in pogovor z mobilnim telefonom.", popravek: "Telefoni ostanejo v torbi do konca; trener vodi tempo in čas." },
  { napaka: "RPE povedo vsi enako (»5«) ali po soigralcu.", popravek: "Vsak zapiše svojo številko, preden jo pove; vprašamo posamezno, ne v skupini." },
];
const N_MOC: Napaka[] = [
  { napaka: "Koleno pri počepu ali izpadnem koraku pade navznoter.", popravek: "Koleno sledi smeri prstov; partner pokaže z roko, kje mora biti koleno." },
  { napaka: "Hitenje – ponovitve brez nadzora spusta.", popravek: "Tempo 3 s dol, 1 s gor; partner glasno šteje in ustavi slabo ponovitev." },
];
const N_SPRINT: Napaka[] = [
  { napaka: "Šprinti brez dovolj odmora – postanejo vzdržljivostni tek.", popravek: "Nazaj vedno hoja, 2–3 min aktivnega odmora med šprinti; trener začne naslednji val šele, ko so vsi na startu." },
  { napaka: "Pokončen prvi korak in »skok« iz starta.", popravek: "Nagib naprej, prvi trije koraki kratki in močni, roke aktivno." },
];

const OGR_A_IZV = [
  "Postavi 4 proge po 20 m (stožci na začetku in koncu); v vsako progo pride skupina 7 igralcev v vrsti.",
  "Segrevanje A (3 min): poskoki naprej in nazaj, bočni koraki, prekoračni korak – do konca proge naprej, nazaj s hojo.",
  "Mobilnost A (3 min): izpad z dvigom roke, kvadriceps v izpadu, prehod 90/90 – 3–5 ponovitev na stran.",
  "Aktivacija A (4 min): nizki poskoki iz gležnja, obenožni skok z zaustavljenim doskokom.",
  "Priprava – sprememba smeri (5 min): tek do sredinskega stožca, rez 45° (1. in 2. ponovitev) in 90° (3. in 4.), pospešek do konca proge.",
  "Vratarji zadnje 4 min odidejo k trenerju vratarjev na svoje ogrevanje.",
];
const OGR_B_IZV = [
  "Postavi 4 proge po 20 m; skupine po 7 igralcev v vrsti na začetku proge.",
  "Segrevanje B (3 min): lahek tek naprej in nazaj, visok bočni drsni korak z zamahom rok, poskoki za višino in daljino.",
  "Mobilnost B (3 min): kroženje kolka, iztegovanje kolena v predklonu, »letalo« na eni nogi.",
  "Aktivacija B (4 min): nizki poskoki levo–desno, poskoki v višino.",
  "Priprava za vzdržljivost (5 min): trikotnik 12 m – podaja in tek za žogo na mesto, kamor si podal; smer menjaj vsakih 90 s.",
  "Vratarji zadnje 4 min s trenerjem vratarjev.",
];
const OGR_C_IZV = [
  "Postavi 4 proge po 30 m (10 m pospešek + 20 m izteka); skupine po 7 v vrsti.",
  "Segrevanje C (3 min) in mobilnost (3 min) po progah, nazaj s hojo.",
  "Aktivacija C (4 min): skipping, poskoki z ene noge, kratki odrivi.",
  "Priprava (5 min): 4 ponovitve iz različnih začetnih položajev (stoje, bočno, vznak, iz teka) ali 3 stopnjevani teki 30 m (70–80–90 %).",
  "Med ponovitvami hoja nazaj do starta – vsak začne šele, ko je spočit.",
  "Vratarji zadnje 4 min s trenerjem vratarjev.",
];

const STANDARD: Standard[] = [
  // --- ogrevanja ---
  { re: /^Ogrevanje A/, diagram: D_OGR_A, izvedba: OGR_A_IZV, napake: [N_OGREVANJE[0], N_PREVENTIVA] },
  { re: /^Ogrevanje B z žogo – podajni trikotniki/, diagram: D_OGR_B_TRIK, izvedba: [
    "Postavi 7 trikotnikov s stranico 12 m v dveh vrstah; v vsakem 4 igralci, eden z žogo.",
    "Segrevanje, mobilnost in aktivacija po zaporedju B (9 min) ob trikotnikih.",
    "Podaja in tek za žogo: kdor poda, steče na mesto, kamor je podal.",
    "Pred sprejemom pogled čez ramo, sprejem z oddaljeno nogo v smer naslednje podaje.",
    "Na pisk (vsakih 90 s) menjaj smer kroženja.",
    "Vratarji se ogrevajo ob golu s trenerjem vratarjev.",
  ], napake: N_ZOGA },
  { re: /^Ogrevanje B z žogo: podajalni vzorec/, diagram: D_OGR_B_TRIK, izvedba: [
    "Postavi 4 podajne like 20 × 15 m; v vsakem skupina 7 igralcev na stožcih (vratar – centralni – 6 – bočni).",
    "Segrevanje B (3 min) ob likih: lahek tek, bočni drsni korak, poskoki.",
    "Mobilnost B in aktivacija B (6 min) na mestu.",
    "Vzorec tedna: vratar poda centralnemu, ta vodi 3 m proti stožcu (privabi), poda 6, ki sprejme z obratom in poda bočnemu.",
    "Po vsaki podaji igralec steče na naslednji stožec; po 2 min vzorec zrcalno na drugo stran.",
    "Zadnje 3 min tempo do 75 % – priprava za vzdržljivostni del.",
  ], napake: N_ZOGA },
  { re: /^Ogrevanje B/, diagram: D_OGR_B_PROGE, izvedba: OGR_B_IZV, napake: N_OGREVANJE },
  { re: /^Ogrevanje C/, diagram: D_OGR_C, izvedba: OGR_C_IZV, napake: [N_OGREVANJE[0], N_SPRINT[1]] },
  { re: /^Ogrevanje z žogo: vodenje, pregled/, diagram: D_POL_VOD, izvedba: [
    "Razdeli igrišče na dve polovici 31 × 30 m: skupini 1 in 2 levo, 3 in 4 desno; vsak igralec ima žogo.",
    "Prosto vodenje z obema nogama (3 min): notranji, zunanji del stopala, podplat.",
    "Trener dvigne roko s prsti: igralec zamenja smer in glasno pove število prstov (4 min).",
    "Med vodenjem glava gor – pogled vsaj vsake 2 dotika.",
    "Preventivni del v gibanju (5 min): nordijski upogib 1 × 4, kopenhagenska opora 2 × 10 s na stran.",
  ], napake: [{ napaka: "Glava ves čas dol, igralec zamudi znak.", popravek: "Znak samo z roko (brez glasu); kdor zamudi, naredi 2 dodatni menjavi smeri." }, N_PREVENTIVA] },
  { re: /^Ogrevanje z žogo in rondo 5v2/, diagram: D_RONDO4, izvedba: [
    "Postavi 4 mreže 12 × 12 m na zgornji polovici; spodnja polovica je za ogrevanje v gibanju in za vratarje.",
    "Ogrevanje v gibanju (7 min): pari si podajajo v teku, vmes preventivni del (nordijski, kopenhagenska opora).",
    "Razdeli 4 × 7 v mreže: 5 napadalcev na robu, 2 branilca v sredini.",
    "Rondo 5v2: 3 serije po 2 min, 40 s odmora; kdor izgubi žogo, gre v sredino.",
    "Razcepna podaja med branilcema = točka; trener šteje točke po mrežah.",
  ], napake: [{ napaka: "Napadalci stojijo na črti in čakajo žogo.", popravek: "Po vsaki podaji se premakni za 1–2 m, da odpreš podajno linijo." }, N_ZOGA[0]] },
  { re: /^Ogrevanje s podajami v gibanju|^Ogrevanje z žogo in dinamična priprava/, diagram: D_POL_PARI, izvedba: [
    "Dve polovici 31 × 30 m; 14 parov, vsak par z eno žogo.",
    "Pari se gibljejo po prostoru in si podajajo na 8–10 m (4 min); ne stojimo na mestu.",
    "Po podaji podajalec preteče 5 m mimo soigralca in se ponudi na novo (3 min) – ali kratki pospeški 10 m do 80 %.",
    "Pred sprejemom pogled čez ramo; sprejem v smer, kamor je prostor.",
    "Preventivni del ob robu (5 min): nordijski upogib 1 × 5, kopenhagenska opora 2 × 10–12 s, enonožni doskok 2 × 5 ali 3 stopnjevani teki 30 m.",
  ], napake: N_ZOGA },
  { re: /^Dinamično ogrevanje z žogo in orientacija|^Ogrevanje: mobilnost, koordinacija in žoga/, diagram: D_POL_VOD, izvedba: [
    "Dve polovici 31 × 30 m: skupini 1 + 2 levo, 3 + 4 desno; vsak z žogo.",
    "Mobilnost kolkov in gležnjev v gibanju ali vodenje s spremembo smeri na znak (4 min).",
    "Koordinacija z žogo: vodenje s spremembo ritma – počasi, pospešek 5 m, počasi (3 min).",
    "Pari: podaja, pogled čez ramo, sprejem v prostor stran od najbližjega soigralca.",
    "Preventivni del: nordijski upogib 1 × 5, kopenhagenska opora 2 × 12 s, enonožni doskok 2 × 5.",
  ], napake: [{ napaka: "Spremembe ritma ni – vse v istem tempu.", popravek: "Trener zakliče »zdaj«: 3 hitri dotiki in pospešek 5 m, nato spet počasi." }, N_PREVENTIVA] },
  { re: /^Ogrevanje: sprejem v odprto držo/, diagram: D_POL_TROJKE, izvedba: [
    "Dve polovici 31 × 30 m; v vsaki trojke v liniji na 10 m (zunanja – sredinski – zunanja).",
    "Zunanji poda sredinskemu; ta pred sprejemom pogleda čez ramo in sprejme v odprto držo.",
    "Sredinski z drugim dotikom poda naprej k drugemu zunanjemu (naslednja linija).",
    "Po 60 s menjava sredinskega, da so vsi trije na sredini (4 + 3 min).",
    "Preventivni del: nordijski upogib 1 × 5, kopenhagenska opora 2 × 12 s, enonožni doskok 2 × 5.",
  ], napake: [{ napaka: "Sredinski sprejme s hrbtom in vrne žogo nazaj.", popravek: "Bočna drža (»odprta«), sprejem z oddaljeno nogo in podaja naprej v dveh dotikih." }, N_ZOGA[1]] },
  { re: /^Bočno ogrevanje/, diagram: D_BOCNO, izvedba: [
    "4 proge po širini igrišča (30 m), na vsaki ena skupina (8 / 8 / 8 / 7, vratarji z igralci).",
    "Lahek tek z odpiranjem in zapiranjem kolkov do konca proge in nazaj (3 min).",
    "Bočni prisunski korak, križni korak in obrat 180° na sredini proge (4 min).",
    "Preventivni del (5 min): nordijski upogib 1 × 5, kopenhagenska opora 2 × 10 s, enonožni doskok 2 × 5.",
    "Vsak val začne, ko je prejšnji na sredini proge.",
  ], napake: [{ napaka: "Pri bočnem koraku se nogi prekrižata ali stopala zadeneta.", popravek: "Nizka drža, stopala vzporedna, prisun brez stika nog." }, N_PREVENTIVA] },
  { re: /^Standardizirano ogrevanje pred testom/, diagram: D_PRED_TESTOM, izvedba: [
    "Vsi v 3 vrstah (11, 10, 10) na progah, kjer bodo tekli test.",
    "Segrevanje in mobilnost po zaporedju A (7 min) – vedno isto pred vsakim testom.",
    "Aktivacija (4 min): doskok z zaustavitvijo, enonožna stabilnost 2 × 20 s.",
    "3 progresivni teki 40 m (60 %, 75 %, 85 %), nazaj hoja.",
    "Voda in 2 min mirovanja na startu, nato začetek testa.",
  ], napake: [{ napaka: "Nekateri tečejo progresivne teke »na polno« in so pred testom utrujeni.", popravek: "Trener pove odstotek pred vsakim tekom in teče ob vrsti kot tempo." }, N_OGREVANJE[1]] },
  // --- aktivacija, šprinti ---
  { re: /^Kratki šprinti z reakcijo/, diagram: D_REAKCIJA7, izvedba: [
    "7 prog po 4 m širine, 15 m šprinta + iztek; na vsaki progi 2 para izmenično.",
    "Bežeči stoji 2 m pred lovilcem, oba obrnjena naprej.",
    "Trener da signal (roka, barva ali zvok) – bežeči starta, lovilec ga skuša ujeti v 10–15 m.",
    "Po šprintu oba hodita nazaj, vloge se zamenjajo; vsak 8 šprintov (4 lovi, 4 beži).",
    "Med šprinti vsaj 60 s hoje – vsak šprint mora biti na polno.",
  ], napake: N_SPRINT },
  { re: /^Aktivacija B \(skrajšana\)/, diagram: D_REAKCIJA4, izvedba: [
    "Polovica igrišča, 4 proge po 10 m; skupine po 7.",
    "Skrajšano segrevanje B (2 min) in mobilnost B (2 min) po progah.",
    "Aktivacija B: nizki poskoki levo–desno, poskoki v višino (2 min).",
    "Reakcijski šprinti 5–10 m v paru: na signal bežeči starta, lovilec lovi; 4–6 ponovitev na igralca.",
    "Nazaj hoja, menjava vlog; vratarji s trenerjem vratarjev.",
  ], napake: N_SPRINT },
  { re: /^Obrambna drža v parih/, diagram: D_ZRCALO, izvedba: [
    "7 prog 9 × 4 m na zgornji polovici, v vsaki 2 para (izmenično).",
    "Zrcalo brez žoge: napadalec spreminja smer, branilec ostaja pred njim v nizki drži (2 × 1 min za vsakega).",
    "Napadalec z žogo hodi ali teče počasi, branilec drži razdaljo 1,5–2 m (2 × 1 min).",
    "Branilec postavi telo bočno in napadalca usmeri na zunanjo črto.",
    "Pri slabem dotiku napadalca branilec zakorači do žoge in jo zaustavi s podplatom (2 × 1 min).",
  ], napake: [
    { napaka: "Branilec stoji vzporedno (»kvadratno«) in ga napadalec preigra na obe strani.", popravek: "Bočna drža, ena noga pred drugo – notranja pot zaprta, zunanja odprta." },
    { napaka: "Branilec skoči v nogo prezgodaj.", popravek: "Napad na žogo samo ob slabem dotiku; sicer drži razdaljo in čaka." },
  ] },
  // --- moč ---
  { re: /^(Osnovni program moči|Program moči)/, diagram: D_MOC_PARI, izvedba: [
    "Polovica igrišča 32 × 30 m: 14 parov v 3 vrstah (5 + 5 + 4) z razmikom 6 m; vratarji kot trojica ob strani.",
    "Trener pred vrstami pokaže vsako vajo, nato vsi hkrati na znak.",
    "Igralec 1 izvaja, igralec 2 šteje ponovitve, popravlja tehniko in pri nordijskem upogibu drži gležnje.",
    "Po vsaki vaji 30 s – menjava v paru; po krogu 2 min odmora in voda.",
    "Število krogov in ponovitev po zapisu v poteku (stopnja tedna); tempo spusta 3 s.",
    "Kdor čuti bolečino (ne utrujenost), vajo prekine in pove trenerju.",
  ], napake: [N_MOC[0], N_PREVENTIVA] },
  { re: /^Moč – vzdrževanje/, diagram: D_MOC_POSTAJE, izvedba: [
    "4 postaje ob robu igrišča, na vsaki 7 igralcev v parih (bolgarski počep, enonožni mrtvi dvig, nordijski upogib, kopenhagenska opora).",
    "Na vsaki postaji 2 seriji; eden izvaja, partner šteje in drži (klop, koleno, gležnji).",
    "Tempo: 3 s spust, nadzorovan dvig; pri kopenhagenski opori 20 s na stran.",
    "Na pisk rotacija v smeri urinega kazalca na naslednjo postajo.",
    "Vratarji s trenerjem vratarjev.",
  ], napake: N_MOC },
  { re: /^Moč – zaviranje in trup/, diagram: D_MOC_ZAVIRANJE, izvedba: [
    "4 postaje ob robu igrišča, na vsaki 7 igralcev v parih; postaja 1: 4 palice, proga 12 m in cona 3 m iz krožnikov, vsak igralec ima žogo.",
    "Postaja 1: hitri koraki čez palice, vodenje s pospeškom 12 m, v coni zaustavitev žoge s podplatom in telesa v 2–3 kratkih korakih, obrat in vodenje nazaj (2 × 4).",
    "Postaja 2: bočni izpad z zaustavitvijo in odrivom nazaj v začetni položaj (2 × 5 na nogo).",
    "Postaja 3: nordijski upogib s partnerjem 2 × 4, počasen spust; postaja 4: bočna opora z dvigom zgornje noge 2 × 20 s na stran.",
    "40 s dela / 20 s menjava; na pisk rotacija v smeri urinega kazalca. Vratarji s trenerjem vratarjev.",
  ], napake: [{ napaka: "Pri zaustavitvi koleno uhaja navznoter, trup pade naprej.", popravek: "Nizko v kolku, koleno nad prsti, prsni koš pokonci." }, { napaka: "Zaustavitev v enem dolgem koraku (trda peta).", popravek: "Dva do trije kratki koraki – zaviraj postopno." }] },
  { re: /^Moč-hitrost – kontrastni par/, diagram: D_MOC_KONTRAST, izvedba: [
    "4 postaje ob robu igrišča, za vsako proga 15 m za šprint; 7 igralcev (3–4 pari) na postajo.",
    "Kontrast 1: skok iz polčepa z zaustavljenim doskokom × 4, takoj šprint 10 m.",
    "Kontrast 2: šprint z uporom partnerja (majica okoli bokov) 10 m, partner spusti, prost šprint 10 m.",
    "Kontrast 3: bočni enonožni odriv × 3 na nogo, nato pospešek 5 m s spremembo smeri.",
    "Na koncu vsi nordijski upogib 1 × 5; med serijami 90 s hoje.",
  ], napake: [N_SPRINT[0], { napaka: "Partner pri uporu vleče premočno in šprint postane hoja.", popravek: "Upor samo toliko, da igralec ohrani tekalni korak; po 10 m spusti." }] },
  { re: /^Moč – nizek volumen/, diagram: D_MOC_NIZEK, izvedba: [
    "4 postaje ob robu igrišča; 7 igralcev (3–4 pari) na postajo.",
    "Skok v daljino z zaustavljenim doskokom 2 × 4 – partner označi najboljši skok.",
    "Enonožni odrivi naprej 2 × 5 na nogo, mehak doskok.",
    "Nordijski upogib 1 × 5 in kopenhagenska opora 1 × 20 s na stran.",
    "Rotacija na pisk; med serijami popoln počitek – kakovost je pomembnejša od števila.",
  ], napake: [{ napaka: "Doskok na pete in z iztegnjenimi koleni.", popravek: "Doskok na celo stopalo, kolena mehko pokrčena, zadrži 2 s." }, N_PREVENTIVA] },
  // --- glava ---
  { re: /^Odriv in skok na žogo/, diagram: D_GLAVA, izvedba: [
    "Polovica igrišča 32 × 30 m, 14 parov na razdalji 6–8 m (do 10 m).",
    "Podajalec meče žogo z roko v loku; igralec se odrine z ene noge in udari žogo s čelom.",
    "Usmeritev v širino – žoga gre stran od sredine (2 serije po 4).",
    "Skok v duelu s pasivnim partnerjem: partner stoji ob boku, igralec zaščiti prostor z roko, ne udari (2 serije po 3).",
    "Skupaj največ 10 lahkih dotikov z glavo na igralca; med serijami hoja. Vratarji: izhodi na visoke žoge s trenerjem vratarjev.",
  ], napake: [
    { napaka: "Igralec zapre oči in žogo »čaka« na temenu.", popravek: "Oči odprte do stika, udarec s čelom, vrat in trup napeta." },
    { napaka: "Komolec v obraz partnerja v duelu.", popravek: "Roka odprta in nizko za ravnotežje, nikoli komolec v višini glave." },
  ] },
  // --- meritve ---
  { re: /^Meritve in aktivacija v rotaciji/, diagram: D_MERITVE, izvedba: [
    "Razdeli ekipo v 3 skupine (11 + 10 + 10), vsaka z enim vratarjem.",
    "Postaja 1 (pomočnik): telesna in sedna višina – brez čevljev, ob steni, zapis številke igralca.",
    "Postaja 2 (pomočnik): telesna masa in pobiranje dnevnikov odmora.",
    "Postaja 3 (glavni trener): podaje v parih in žongliranje v gibanju na tretjini 22 × 30 m.",
    "Na pisk vsakih 6 min rotacija (3 × 6 = 18 min); podatki se zapisujejo samo pod številko.",
  ], napake: [{ napaka: "Čakanje v vrsti pri merjenju – ostali stojijo.", popravek: "Merimo po 2 hkrati; ostali v skupini vadijo žongliranje ob postaji." }, { napaka: "Merjenje v čevljih ali po različnih postopkih.", popravek: "Vedno brez čevljev, isti merilec, ista podlaga – le tako so meritve primerljive." }] },
  // --- igra ---
  { re: /^Prosta igra z individualnim opazovalnim ciljem/, diagram: D_PROSTA_IGRA, izvedba: [
    "2 igrišči 32 × 30 m, isti razpored ekip kot v glavni igri.",
    "Pred začetkom vsak igralec dobi (ali sam izbere) en cilj: npr. pogled pred sprejemom ali kot podpore po podaji.",
    "Igra brez ustavljanja, 2 seriji po 6 min, 1 min odmora.",
    "V odmoru vsak pove, kolikokrat mu je cilj uspel (ocena 1–3).",
    "Trener opazuje samo cilje, ne komentira drugih stvari.",
  ], napake: [{ napaka: "Igralci pozabijo na svoj cilj po 2 minutah.", popravek: "Ob vsakem odhodu žoge iz igre trener zakliče: »tvoj cilj«." }, { napaka: "Cilj je preširok (»igraj dobro«).", popravek: "Cilj mora biti en, viden in štet – kaj točno naredim in kdaj." }] },
  // --- postava, ohlajanje ---
  { re: /^Postava, naloge za tekmo/, diagram: D_POSTAVA, izvedba: [
    "Ob igrišču ali v garderobi s tablo; igralci sedijo v polkrogu, vsak vidi tablo.",
    "Trener postavi 1-4-3-3 na tablo in pove postavo ter naloge po vrstah.",
    "Ključ 1, 2 in 3 – vsakega pokaže na tabli z eno puščico in eno besedo.",
    "Merilo tedna: kaj merimo na tekmi (npr. uspešni izhodi po tleh, izgube v 1. tretjini).",
    "Na koncu en igralec iz vsake vrste ponovi ključ s svojimi besedami – ekipni dogovor.",
  ], napake: [{ napaka: "Preveč informacij – igralci si ne zapomnijo nič.", popravek: "Največ 3 ključi, vsak v enem stavku; vse drugo počaka do analize." }, { napaka: "Govori samo trener.", popravek: "Vsaka vrsta (obramba, sredina, napad) ponovi svojo nalogo na glas." }] },
  { re: /^Iztek, 2 posnetka/, diagram: D_KROG_POSNETEK, izvedba: [
    "Lahek tek in hoja po krogu (3 min).",
    "Igralci sedejo v krog, trener v sredini s telefonom ali tablico.",
    "Posnetek 1: situacija, ki je uspela – igralci povedo, kaj je bilo dobro.",
    "Posnetek 2: situacija za popraviti – kaj bi naredili drugače (ena rešitev).",
    "sRPE (0–10): vsak zapiše svojo številko pod svojo številko na listu.",
  ], napake: [{ napaka: "Analiza posnetka postane kritika posameznika.", popravek: "Govorimo o situaciji in rešitvi, ne o imenu; najprej vedno dobri posnetek." }, N_OHLAJANJE[1]] },
  { re: /^(Ohlajanje|Iztek|Umirjanje)/, diagram: D_KROG, izvedba: [
    "Lahek tek in hoja po krogu ob igrišču (3–4 min), dihanje skozi nos.",
    "Mobilnost na tleh v krogu: kolki, zadnja loža, meča (3–4 min).",
    "Trener v sredini kroga postavi vprašanje dneva ali poda kratek povzetek (kaj je delovalo, en popravek).",
    "Kjer je v poteku: plan minut ali naloge za tekmo – na kratko, za vse enako jasno.",
    "RPE / sRPE 0–10: vsak zapiše svojo številko, nato jo pove na glas.",
  ], napake: N_OHLAJANJE },
];

/** Dopolni vajo s standardno skico, izvedbo in napakami (samo, kar manjka). */
export function dopolniStandard(v: Vaja): Vaja {
  const o = OPISI_T1_T2[v.naslov];
  if (o) {
    if (!v.izvedba?.length) v.izvedba = o.izvedba;
    if (!v.napake?.length) v.napake = o.napake;
  }
  const s = STANDARD.find((x) => x.re.test(v.naslov));
  if (!s) return v;
  if (!v.diagram && s.diagram) v.diagram = s.diagram;
  if (!v.izvedba?.length) v.izvedba = s.izvedba;
  if (!v.napake?.length) v.napake = s.napake;
  return v;
}
