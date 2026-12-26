// PRO PROGRAM – spomladanski del 2027 (P1–P13): vsak trening iz načrta lib/sezona-pomlad.ts je izdelan v celoti
// (vse točke MASTER PROMPTA 8.2: cilj, kognitivni cilj, organizacija, intervali, rotacije, položaji, vloge, potek,
// pravila, poudarki, principi, progresija, regresija, napake, A/B/C, merila, prenos, diagram).
// Logika: taktična periodizacija po dnevih tekmovalnega tedna – MD-4 napetost (majhen prostor, moč, dvoboji),
// MD-3 prostor in trajanje (večje igre, struktura tekme), MD-1 hitrost reakcije in svežina (aktivacija, standardi, načrt).
// Tema tedna (napad + obramba/prehod) teče skozi vse tri treninge in se izmeri na tekmi. Brez imen igralcev.
// Varnost U-15: igra z glavo največ ~16 udarcev na igralca na trening, drsni start le od strani, PHV prilagoditve.

import type { Diagram, DiagramPuscica, Trening, Vaja } from "./treningi.ts";
import { sestaviOgrevanje } from "./ogrevanje.ts";
import { tedniPomlad, type TedenSezone } from "./sezona-pomlad.ts";
import { MOC_PO_TEDNIH, RONDO_PO_TEDNIH, SPRINT_PO_TEDNIH, SPRINT_DRAZLJAJI } from "./pomlad-raznolikost.ts";

// --- Diagram iz kratkega opisa -------------------------------------------------------

export type DSpec = {
  s: number; // širina (m)
  v: number; // višina (m)
  /** 2V dva velika gola · 1V velik gol desno · 1L velik gol levo (gradimo od tam) · 4m štirje mini goli · 2m dva mini gola · 0 brez golov */
  g?: "2V" | "1V" | "1L" | "4m" | "2m" | "0";
  /** mini goli na desnem robu (y v metrih) – npr. izhod iz gradnje */
  mini?: number[];
  /** mini goli na levem robu (y v metrih) */
  miniL?: number[];
  A: number;
  B: number;
  N?: number;
  /** nasproti = ekipi vsaka na svoji strani · rondo = modri po obodu, rdeči v sredini */
  lay?: "nasproti" | "rondo";
  /** navpične črte (x v metrih) – cone, koridorji, linije */
  crte?: number[];
  /** vodoravne črte (y v metrih) – koridorji */
  pasovi?: number[];
  cone?: Diagram["cone"];
  pu?: [number, number, number, number, "p" | "t" | "v", string?][];
  leg: string[];
  /** Ročna postavitev igralcev (nadomesti A/B/N/lay). */
  igr?: Diagram["igralci"];
};

function razporedi(n: number, x0: number, x1: number, v: number): { x: number; y: number }[] {
  if (n <= 0) return [];
  const vrst = Math.min(n, 4);
  const stolp = Math.ceil(n / vrst);
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) {
    const c = Math.floor(i / vrst);
    const r = i % vrst;
    const vVrsti = Math.min(vrst, n - c * vrst);
    const x = stolp === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * c) / (stolp - 1);
    const y = (v * (r + 1)) / (vVrsti + 1) + (c % 2 ? v * 0.06 : 0);
    out.push({ x: +x.toFixed(1), y: +Math.min(v - 0.8, y).toFixed(1) });
  }
  return out;
}

function obod(n: number, s: number, v: number): { x: number; y: number }[] {
  const pot = 2 * (s + v);
  return Array.from({ length: n }, (_, i) => {
    let d = ((i + 0.5) * pot) / n;
    if (d < s) return { x: +d.toFixed(1), y: 0.6 };
    d -= s;
    if (d < v) return { x: s - 0.6, y: +d.toFixed(1) };
    d -= v;
    if (d < s) return { x: +(s - d).toFixed(1), y: v - 0.6 };
    d -= s;
    return { x: 0.6, y: +(v - d).toFixed(1) };
  });
}

export function diagram(naslov: string, d: DSpec): Diagram {
  const { s, v } = d;
  const goli: Diagram["goli"] = [];
  const vel = Math.max(3, Math.min(5, s / 12));
  if (d.g === "2V") goli.push({ x: 0, y: v / 2, navpicen: true, velikost: vel }, { x: s, y: v / 2, navpicen: true, velikost: vel });
  if (d.g === "1V") goli.push({ x: s, y: v / 2, navpicen: true, velikost: vel });
  if (d.g === "1L") goli.push({ x: 0, y: v / 2, navpicen: true, velikost: vel });
  for (const y of d.mini ?? []) goli.push({ x: s, y, navpicen: true, velikost: 2 });
  for (const y of d.miniL ?? []) goli.push({ x: 0, y, navpicen: true, velikost: 2 });
  if (d.g === "2m") goli.push({ x: 0, y: v / 2, navpicen: true, velikost: 2 }, { x: s, y: v / 2, navpicen: true, velikost: 2 });
  if (d.g === "4m")
    goli.push(
      { x: 0, y: v / 4, navpicen: true, velikost: 2 }, { x: 0, y: (3 * v) / 4, navpicen: true, velikost: 2 },
      { x: s, y: v / 4, navpicen: true, velikost: 2 }, { x: s, y: (3 * v) / 4, navpicen: true, velikost: 2 },
    );
  const igralci: Diagram["igralci"] = [];
  if (d.igr) {
    igralci.push(...d.igr);
  } else if (d.lay === "rondo") {
    obod(d.A, s, v).forEach((p) => igralci.push({ ...p, ekipa: "A" }));
    razporedi(d.B, s * 0.35, s * 0.65, v).forEach((p) => igralci.push({ ...p, ekipa: "B" }));
    razporedi(d.N ?? 0, s * 0.5, s * 0.5, v).forEach((p) => igralci.push({ ...p, ekipa: "N", oznaka: "J" }));
  } else {
    const rob = d.g === "2V" || d.g === "1V" || d.g === "1L" ? 0.12 : 0.08;
    razporedi(d.A, s * rob, s * 0.44, v).forEach((p) => igralci.push({ ...p, ekipa: "A" }));
    razporedi(d.B, s * 0.56, s * (1 - rob), v).forEach((p) => igralci.push({ ...p, ekipa: "B" }));
    const n = d.N ?? 0;
    for (let i = 0; i < n; i++) igralci.push({ x: +((s * (i + 1)) / (n + 1)).toFixed(1), y: i % 2 ? v - 0.6 : 0.6, ekipa: "N", oznaka: "J" });
  }
  if (d.g === "2V") igralci.push({ x: 0.8, y: v / 2, ekipa: "GK" }, { x: s - 0.8, y: v / 2, ekipa: "GK" });
  if (d.g === "1V") igralci.push({ x: s - 0.8, y: v / 2, ekipa: "GK" });
  if (d.g === "1L") igralci.push({ x: 0.8, y: v / 2, ekipa: "GK" });
  const cone: NonNullable<Diagram["cone"]> = [...(d.cone ?? [])];
  for (const x of d.crte ?? []) cone.push({ x, y: 0, s: 0.01, v });
  for (const y of d.pasovi ?? []) cone.push({ x: 0, y, s, v: 0.01 });
  const prvi = igralci.find((p) => p.ekipa === "A");
  const puscice: DiagramPuscica[] = (d.pu ?? []).map(([x1, y1, x2, y2, t, o]) => ({
    od: { x: x1, y: y1 },
    do: { x: x2, y: y2 },
    vrsta: t === "p" ? "podaja" : t === "t" ? "tek" : "vodenje",
    ...(o ? { oznaka: o } : {}),
  }));
  return {
    naslov,
    sirina: s,
    visina: v,
    ...(cone.length ? { cone } : {}),
    ...(goli.length ? { goli } : {}),
    stozci: [{ x: 0, y: 0 }, { x: s, y: 0 }, { x: 0, y: v }, { x: s, y: v }],
    zoge: prvi ? [{ x: +(prvi.x + 0.7).toFixed(1), y: +(prvi.y + 0.5).toFixed(1) }] : [],
    igralci,
    ...(puscice.length ? { puscice } : {}),
    legenda: d.leg,
  };
}

// --- Kratek zapis vaje → Vaja -----------------------------------------------------------

export type Spec = {
  n: string; // naslov
  c: string; // cilj
  k: string; // kognitivni cilj
  p: string; // prostor
  i: string; // igralci in organizacija
  o: string[]; // oprema
  int: string; // intervali
  rot: string; // rotacije
  pol: string; // začetni položaji
  vl: string; // vloge
  pot: string[]; // potek
  pr: string[]; // pravila
  pou: string[]; // poudarki (največ 3)
  kode: string[]; // principi modela igre
  prog: string[];
  reg: string[];
  nap: [string, string][];
  abc: [string, string, string];
  mer: string[];
  t: string; // povezava s tekmo
  d?: DSpec;
};

export type Slot = { min: number; del: Vaja["del"]; spec: Spec };

const ura = (h: string, plusMin: number) => {
  const [a, b] = h.split(":").map(Number);
  const m = a * 60 + b + plusMin;
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
};

/** Izvedba korak za korakom (prostor in organizacija sta nad njo): začetni položaj → potek → doza → menjava. */
const piko = (t: string) => (/[.!?…)]$/.test(t.trim()) ? t.trim() : `${t.trim()}.`);
function izvedbaIzSpec(x: Spec): string[] {
  return [
    ...(x.pol ? [`Začetni položaj: ${piko(x.pol)}`] : []),
    ...x.pot,
    ...(x.int ? [`Doza: ${piko(x.int)}`] : []),
    ...(x.rot ? [`Menjava: ${piko(x.rot)}`] : []),
  ];
}

function vaja(st: number, zac: string, kon: string, del: Vaja["del"], x: Spec): Vaja {
  return {
    izvedba: izvedbaIzSpec(x),
    st,
    del,
    naslov: x.n,
    zacetek: zac,
    konec: kon,
    cilj: x.c,
    kognitivniCilj: x.k,
    prostor: x.p,
    igralci: x.i,
    oprema: x.o,
    intervali: x.int,
    rotacije: x.rot,
    zacetniPolozaji: x.pol,
    vloge: x.vl,
    potek: x.pot,
    pravila: x.pr,
    poudarki: x.pou,
    principi: x.kode,
    progresija: x.prog,
    regresija: x.reg,
    napake: x.nap.map(([napaka, popravek]) => ({ napaka, popravek })),
    abc: { A: x.abc[0], B: x.abc[1], C: x.abc[2] },
    merila: x.mer,
    povezavaSTekmo: x.t,
    ...(x.d ? { diagram: diagram(`Vaja ${st}: ${x.n} (${x.d.s} × ${x.d.v} m)`, x.d) } : {}),
  };
}

// --- Teden: meta podatki, ki jih ni v osnovnem načrtu ---------------------------------------

export type ProTeden = {
  st: number;
  /** Trije učni izidi tedna. */
  kaj: string;
  odlocitev: string;
  prenos: string;
  problem: string;
  /** Trije ključi za tekmo (petek). */
  kljuci: [string, string, string];
  /** Podajalni vzorec za ogrevanje v sredo. */
  vzorec: string;
  /** Vratarji: torek, sreda, petek. */
  vratar: [string, string, string];
  /** Torek, sreda, petek – sloti (glavni del); null = ni treninga (praznik). */
  tor: Slot[] | null;
  sre: Slot[];
  pet: Slot[];
  /** Oznaka in namen dneva, kadar teden ni običajen tekmovalni teden (npr. P13: testi, zaključni turnir). */
  dnevi?: Partial<Record<"tor" | "sre" | "pet", { md: string; namen: string }>>;
};

/** Prioriteta treninga po temi tedna (lib/prioritete.ts): 1 posest · 2 obrambna organizacija · 3 tehnična kakovost · 4 zadnja linija · 5 vezna trojka. */
export const PRIORITETA_TEDNA: Record<number, number> = {
  1: 1, // gradnja s številčno prednostjo – racionalnost v posesti
  2: 5, // igralec med linijami, prosti igralec, protipritisk – vezna trojka
  3: 2, // srednji blok, kompaktnost, pritisk–kritje–ravnotežje + prehod
  4: 4, // krilo in kazenski prostor; obramba predložkov – zadnja linija
  5: 1, // širina in globina
  6: 2, // prehodi in umik v zaščito sredine
  7: 3, // IDP in tehnika (razbremenitev)
  8: 1, // povezava 4 trenutkov
  9: 3, // pogled pred sprejemom, hitrost igre – tehnična kakovost
  10: 2, // visok blok, sprožilci in usmerjanje pritiska
  11: 3, // ostrina zaključka – izvedba pod pritiskom
  12: 2, // načrt proti nasprotniku in standardi
  13: 3, // zaključek sezone, končni testi
};

// --- Stalni deli (enaki po strukturi, prilagojeni mezociklu) ----------------------------------

type Napake = [string, string][];
const NAPAKE_MOCI: Record<1 | 2 | 3 | 4, { nap: Napake; pou: string[] }> = {
  1: {
    nap: [["Koleno uhaja navznoter pri bolgarskem počepu.", "»Koleno sledi prstom, potisni skozi peto.«"], ["Nordijski upogib s pregibom v kolku.", "»Ena ravna linija od kolena do glave.«"]],
    pou: ["Trup stabilen, kolk ostane raven.", "Počasen spust pri nordijskem upogibu.", "Tempo 3 s dol – kakovost pred številom."],
  },
  2: {
    nap: [["Trd, glasen doskok pred šprintom (pete, iztegnjena kolena).", "»Tiho na celo stopalo, koleno mehko, takoj naprej.«"], ["Pri šprintu z uporom se trup zlomi v pasu.", "»Nagib iz gležnjev, ravna linija od glave do pete.«"]],
    pou: ["Mehak doskok, takoj prvi korak.", "Nizek prvi korak, roke delajo.", "Nordijski šele po vseh šprintih."],
  },
  3: {
    nap: [["Trd doskok na pete z iztegnjenimi koleni.", "»Mehko na celo stopalo, kolena in kolk se upogneta skupaj.«"], ["Koleno pri enonožnem odrivu uhaja navznoter (kolk–koleno–gleženj ni v liniji).", "»Kolk, koleno in gleženj v eni liniji – koleno nad drugim prstom.«"], ["Trup pri doskoku pade naprej ali vstran.", "»Prsni koš pokonci, trebuh napet – doskok zadrži 2 s.«"], ["Predolg stik s tlemi pri zaporednih odrivih.", "»Tla so vroča – kratek, hiter odriv.«"]],
    pou: ["Mehak doskok na celo stopalo.", "Kolk–koleno–gleženj v liniji, trup stabilen.", "Kratek stik s tlemi pri zaporednih odrivih."],
  },
  4: {
    nap: [["Pri zaustavitvi koleno uhaja navznoter, trup pade naprej.", "»Nizko v kolku, koleno nad prsti, prsni koš pokonci.«"], ["Žoga uide naprej, ker igralec zavira šele v coni.", "»Zadnja 2 dotika pred cono krajša – žoga ostane ob nogi.«"]],
    pou: ["Zaustavitev v 2–3 kratkih korakih, nizka drža.", "Koleno nad prsti, trup pokonci.", "Nordijski upogib na koncu bloka, počasen spust."],
  },
};

const MOC_VAJE: Record<1 | 2 | 3 | 4, { n: string; pot: string[]; int: string; abc: [string, string, string] }> = {
  1: {
    n: "Moč – vzdrževanje: enonožna moč in preventiva zadnje lože / primikalk",
    pot: [
      "Postaja 1: bolgarski počep (zadnja noga na klopi ali na kolenu partnerja) 2 × 6 na nogo, tempo 3 s dol.",
      "Postaja 2: enonožni mrtvi dvig z dotikom stožca 2 × 6 na nogo.",
      "Postaja 3: nordijski upogib s partnerjem 2 × 4 (počasen spust, roke ujamejo) – edini odmerek dneva.",
      "Postaja 4: kopenhagenska opora (koleno na klopi/partnerju) 2 × 20 s na stran.",
    ],
    int: "4 postaje × 2 seriji; 40 s dela / 20 s menjava, 1 min med krogoma.",
    abc: ["Polni obseg, bolgarski počep z dodatnim zadržkom 2 s spodaj.", "Polni obseg po zapisu.", "Bolgarski počep brez klopi (izpad na mestu), nordijski 2 × 3, kopenhagenska opora s kolenom (krajša ročica)."],
  },
  2: {
    n: "Moč-hitrost – kontrastni par: skok + šprint, upor partnerja + šprint",
    pot: [
      "Kontrast 1: skok iz polčepa z zaustavitvijo doskoka × 4 → takoj šprint 10 m.",
      "Kontrast 2: šprint z uporom partnerja (majica okoli bokov) 10 m → spust partnerja → prost šprint 10 m.",
      "Kontrast 3: bočni enonožni odriv × 3 na nogo → pospešek 5 m s spremembo smeri.",
      "Na koncu bloka, po vseh šprintih: nordijski upogib 2 × 4 (edini ekscentrični odmerek dneva; po njem ni več maksimalnih šprintov).",
    ],
    int: "3 kontrasti × 3 ponovitve; polni odmor 60–90 s (kakovost hitrosti, ne utrujenost).",
    abc: ["3 × 3 kontrasti, šprint na znak (reakcija).", "3 × 3 kontrasti po zapisu.", "2 × 3, brez upora partnerja (samo skok + šprint)."],
  },
  4: {
    n: "Moč – zaviranje in trup: zaustavitev z žogo, bočni izpad, nordijski, bočna opora",
    pot: [
      "Postaja 1: hitri koraki čez 4 palice → vodenje z žogo s pospeškom 12 m → v coni 3 m (krožniki) zaustavitev žoge s podplatom in telesa v nizki drži v 2–3 korakih → obrat in vodenje nazaj 5 m (2 × 4).",
      "Postaja 2: bočni izpad z zaustavitvijo in odrivom nazaj 2 × 5 na nogo.",
      "Postaja 3: nordijski upogib s partnerjem 2 × 4 (počasen spust) – edini ekscentrični odmerek dneva.",
      "Postaja 4: bočna opora z dvigom zgornje noge 2 × 20 s na stran.",
    ],
    int: "4 postaje × 2 seriji; 40 s dela / 20 s menjava, 1 min med krogoma.",
    abc: ["Zaustavitev z žogo na znak partnerja (levo ali desno) in takoj vodenje v to smer.", "Po zapisu.", "Zaustavitev brez žoge po teku 8 m, bočni izpad brez odriva, opora na kolenu."],
  },
  3: {
    n: "Moč – nizek volumen, visoka kakovost: skok v daljino, enonožni odrivi, nordijski",
    pot: [
      "Skok v daljino z zaustavitvijo doskoka 2 × 4 (merimo najboljši skok – motivacija).",
      "Enonožni odrivi naprej 2 × 5 na nogo, mehak doskok.",
      "Nordijski upogib 2 × 4 (edini odmerek dneva, na koncu bloka).",
      "Kopenhagenska opora 1 × 20 s na stran.",
    ],
    int: "Nizek volumen (≈ 40 dotikov pliometrije), polni odmori 60 s.",
    abc: ["Skok v daljino + takoj pospešek 5 m.", "Po zapisu.", "Skok v daljino 2 × 3, enonožno brez zaporedja (posamični odrivi)."],
  },
};

function ogrevanjeTorek(): Spec {
  return {
    n: "Ogrevanje A + priprava: sprememba smeri",
    c: "Telo pripraviti na dvoboje, pospeške in spremembe smeri v majhnem prostoru; preventiva kolena in gležnja (zadnja loža je v bloku moči).",
    k: "Igralec sam vodi zaporedje A (po 2–3 tednih ga zna na pamet) in pri doskoku sam preveri položaj kolena.",
    p: "Polovica velikega igrišča, 4 proge po 20 m.",
    i: "28 igralcev v 4 skupinah po 7; vratarji s trenerjem vratarjev.",
    o: ["16 stožcev"],
    int: "Neprekinjeno: segrevanje 3′ · mobilnost 2′ · aktivacija in preventiva 3′ · priprava 2′.",
    rot: "Kapetani skupin vodijo; trener popravlja doskoke.",
    pol: "4 skupine v vrstah na začetku prog.",
    vl: "Vodja skupine kaže gibanje; ostali sledijo.",
    // Nordijski upogib je samo v bloku moči (en odmerek na dan) – v ogrevanju ga ni.
    pot: sestaviOgrevanje("A", "Sprememba smeri", true).map((x) => x.replace(/; preventiva: nordijski upogib[^.]*/, "; preventiva zadnje lože in dimelj je samo v bloku moči (en odmerek na dan)")),
    pr: ["Brez statičnega raztezanja.", "Kdor ima bolečino, javi pred začetkom – nadomestna vaja."],
    pou: ["Koleno nad prsti pri doskoku in rezu.", "Nizko težišče pri spremembi smeri.", "Vsi isti tempo – nihče ne stoji."],
    kode: [],
    prog: ["Rez na znak trenerja (vizualni signal)."],
    reg: ["Igralci v hitri rasti: polovica poskokov, brez zaporednih skokov."],
    nap: [["Koleno pade navznoter pri doskoku.", "»Koleno nad drugim prstom, tiho na tla.«"], ["Rez z iztegnjeno nogo.", "»Spusti boke, zunanja noga pod telesom.«"]],
    abc: ["Polno zaporedje A z višjimi skoki.", "Zaporedje A po zapisu.", "Zaporedje A z nižjimi poskoki, poudarek na tehniki doskoka."],
    mer: ["Vsi igralci izvedejo vse 4 dele.", "≥ 90 % doskokov s kolenom nad prsti (opazovanje)."],
    t: "Ista priprava kot pred tekmo – dueli in rezi brez poškodb.",
  };
}

function mocTorek(m: 1 | 2 | 3 | 4): Spec {
  const x = MOC_VAJE[m];
  return {
    n: x.n,
    c: m === 2 ? "Prenos moči v hitrost prvega koraka (kontrast) – vzdrževanje iz priprav." : m === 4 ? "Zaviranje in sprememba smeri brez poškodb; moč trupa za dvoboj – vzdrževanje z majhnim volumnom." : "Vzdrževati moč iz priprav z majhnim volumnom; preventiva zadnje lože in dimelj.",
    k: m === 3 ? "Igralec oceni kakovost doskoka (tiho, mehko, v liniji) in sam prekine serijo, ko doskok postane trd." : "Igralec oceni kakovost ponovitve (tehnika pred številom) in sam prekine serijo, ko tehnika pade.",
    p: "Rob igrišča, 4 postaje (ali 4 proge po 15 m za kontrast).",
    i: "28 igralcev v parih na 4 postajah (7 igralcev = 3–4 pari na postajo); vratarji s trenerjem vratarjev.",
    o: ["4 klopi ali blazine", "16 stožcev", "Štoparica"],
    int: x.int,
    rot: "Pari menjajo vlogo (izvajalec / opazovalec), nato postajo v smeri urinega kazalca.",
    pol: "Pari razporejeni po postajah, na vsaki listek s sliko vaje.",
    vl: "Izvajalec; partner drži, šteje in popravlja.",
    pot: x.pot,
    pr: ["Tehnika pred številom – ob napaki serija konča.", "Partner da povratno informacijo po vsaki seriji."],
    pou: NAPAKE_MOCI[m].pou,
    kode: [],
    prog: ["Dodaj zadržek ali reakcijo na znak (kontrast)."],
    reg: ["Igralci v hitri rasti (PHV): polovični volumen, brez skokov; namesto skokov izometrična opora."],
    nap: NAPAKE_MOCI[m].nap,
    abc: x.abc,
    mer: ["Vsi pari opravijo predpisan volumen s pravilno tehniko.", "Brez bolečin v kolenu ali dimljah (vprašaj na koncu)."],
    t: "Moč v duelu in pri pospešku; manj poškodb zadnje lože v drugem delu sezone.",
  };
}

function ohlajanjeTorek(w: TedenSezone): Spec {
  return {
    n: "Iztek, kratek pogovor in sRPE",
    c: "Umiritev; igralec poimenuje odločitev tedna in odda oceno napora (sRPE).",
    k: "Igralec z lastnimi besedami pove, kdaj je na treningu prepoznal situacijo teme tedna.",
    p: "Ob igrišču.",
    i: "Vsi (28 igralcev + 3 vratarji).",
    o: ["Seznam ali aplikacija za sRPE"],
    int: "2 min lahek tek in hoja, 2 min pogovor in sRPE.",
    rot: "Brez rotacij.",
    pol: "Krog ob igrišču.",
    vl: "2 igralca odgovorita, trener povzame.",
    pot: ["Lahek tek in hoja.", `Vprašanje: »Kdaj si danes prepoznal situacijo: ${w.tema.split("·")[0].trim()}?«`, "sRPE (0–10) za vsakega igralca."],
    pr: ["Najprej govorijo igralci."],
    pou: ["Konkreten primer s treninga."],
    kode: [],
    prog: [],
    reg: [],
    nap: [["Splošen odgovor »dobro je bilo«.", "»Katera situacija, kaj si videl, kaj si izbral?«"]],
    abc: ["Odgovor s primerom in povezavo s tekmo.", "Odgovor s primerom.", "Odgovor s pomočjo podvprašanja."],
    mer: ["sRPE oddajo vsi igralci.", "Vsaj 2 konkretna primera."],
    t: "Isti jezik kot pri analizi tekme.",
  };
}

function ogrevanjeSreda(p: ProTeden): Spec {
  return {
    n: "Ogrevanje B z žogo: podajalni vzorec teme tedna + priprava za vzdržljivost",
    c: "Ogreti telo s podajalnim vzorcem, ki ga potrebujemo v glavnem delu; tehnika podaje in sprejema pod časovnim pritiskom.",
    k: "Igralec pred sprejemom pogleda čez ramo in sprejme v smeri naslednje podaje.",
    p: "Polovica igrišča: 4 podajalni liki po 20 × 15 m.",
    i: "28 igralcev v 4 skupinah po 7; vratarji s trenerjem vratarjev.",
    o: ["16 stožcev", "8 žog"],
    int: "Vzorec 2 × 3 min (menjava smeri), mobilnost in aktivacija 3 min, 3 × 15 m pospešek, priprava 2 min.",
    rot: "Po vsaki podaji igralec teče na naslednjo postajo.",
    pol: "Igralci na 4–5 stožcih lika, 2 žogi na lik.",
    vl: "Vse vloge v vzorcu se menjajo.",
    pot: [`Vzorec: ${p.vzorec}`, ...sestaviOgrevanje("B", "Vzdržljivost", true).slice(1)],
    pr: ["Največ 2 dotika.", "Pred sprejemom pogled čez ramo."],
    pou: ["Podaja na pravo nogo (stran stran od nasprotnika).", "Odprt položaj telesa pri sprejemu.", "Glasna komunikacija (»obrni«, »tretji«)."],
    kode: ["N3"],
    prog: ["En dotik na drugi postaji.", "Dodaj pasivnega »nasprotnika« ob sprejemalcu."],
    reg: ["Prosti dotiki, krajše razdalje (12 m)."],
    nap: [["Sprejem z zaprtim telesom (s hrbtom proti smeri igre).", "»Odpri boke, sprejmi z dalnjo nogo.«"], ["Podaja v noge namesto na pravo stran.", "»Podaja na nogo stran od pritiska.«"]],
    abc: ["En dotik, kjer je mogoče; dodatna rotacija.", "2 dotika.", "Prosti dotiki, krajše razdalje."],
    mer: ["≥ 85 % točnih podaj v vzorcu.", "Pogled čez ramo pred ≥ 2/3 sprejemov (opazovanje)."],
    t: "Isti podajalni vzorec igramo v sredini igre in na tekmi.",
  };
}

function ohlajanjeSreda(w: TedenSezone): Spec {
  return {
    n: "Iztek, 2 posnetka s tekme (1 dobro, 1 za popraviti) in sRPE",
    c: "Povezati trening s tekmo: igralci na posnetku prepoznajo temo tedna.",
    k: "Igralec opiše, kaj je igralec na posnetku videl in katero odločitev bi izbral.",
    p: "Ob igrišču (telefon / tablica).",
    i: "Vsi (28 igralcev + 3 vratarji).",
    o: ["Tablica s 2 posnetkoma (po 10–15 s)", "Seznam za sRPE"],
    int: "1 min lahek tek, 3 min posnetka in pogovor, 1 min sRPE.",
    rot: "Brez rotacij.",
    pol: "Polkrog pred trenerjem.",
    vl: "Igralci razložijo, trener potrdi.",
    pot: ["Lahek tek in hoja.", `Posnetek 1 (dobro) in posnetek 2 (za popraviti) – tema: ${w.tema}.`, "sRPE (0–10)."],
    pr: ["Posnetek pokaže situacijo, ne krivca – brez imen."],
    pou: ["Kaj je videl, kaj je izbral, kaj bi izbral drugače."],
    kode: [],
    prog: [],
    reg: [],
    nap: [["Pogovor o krivcu.", "»Kaj je ekipa videla? Kaj je naslednji korak?«"]],
    abc: ["Igralec sam predlaga rešitev.", "Igralec prepozna situacijo.", "Igralec odgovori na izbirno vprašanje (A ali B)."],
    mer: ["Igralci prepoznajo situacijo na obeh posnetkih.", "sRPE oddajo vsi."],
    t: "Neposredna povezava med tekmo, treningom in naslednjo tekmo.",
  };
}

/** Reakcijski šprinti MD-1: ponavljalna metoda – 2–3 min aktivnega odmora med ponovitvami, 7–10 min med serijama. */
export const SPRINT_MD1 = {
  ponovitve: (m: 1 | 2 | 3) => (m === 3 ? "2–3" : "3"),
  odmor: "2–3 min aktivnega odmora (hoja nazaj, lahke podaje v paru)",
  medSerijama: "7–10 min (rondo z nizko intenzivnostjo)",
};

function aktivacijaPetek(m: 1 | 2 | 3, serije: 1 | 2 = 2, st = 1): Spec {
  const n = serije === 1 ? "4" : SPRINT_MD1.ponovitve(m);
  const dr = SPRINT_DRAZLJAJI[SPRINT_PO_TEDNIH[st] ?? 1];
  return {
    n: `Aktivacija B (skrajšana) + reakcijski šprinti: ${dr.ime}${serije === 1 ? " (1 serija)" : " – 1. serija"}`,
    c: "Svežina in hitrost reakcije dan pred tekmo; največja hitrost, zelo majhen volumen, popolna obnova med ponovitvami.",
    k: `Igralec reagira na dražljaj, kot ga ponudi tekma: ${dr.signal.toLowerCase()}.`,
    p: "Polovica igrišča, 4 proge po 10 m.",
    i: "28 igralcev v 4 skupinah po 7; vratarji s trenerjem vratarjev.",
    o: ["16 stožcev", "Barvni stožci (2 barvi)", "Žoge za podaje v odmoru"],
    int: `Ogrevanje 5–6′, nato ${serije === 1 ? "1 serija" : "1. serija"} × ${n} reakcijskih šprintov (5–10 m, ≈ 2 s, ≥ 95 %); med ponovitvami ${SPRINT_MD1.odmor}.${serije === 2 ? ` 2. serija sledi po ${SPRINT_MD1.medSerijama}.` : ""}`,
    rot: "Pari tekmujejo; v odmoru par hodi nazaj in si lahko podaja (brez teka).",
    pol: `Pari na startni črti, trener 10 m pred njimi – dražljaj tedna: ${dr.signal.toLowerCase()}.`,
    vl: "Tekmovalca; zadnji v vrsti kliče rezultat.",
    pot: [
      ...sestaviOgrevanje("B", "Pred igro (praksa)", true).slice(0, 3),
      `Reakcijski šprinti (${dr.ime}): ${dr.opis}`,
      `Med ponovitvami ${SPRINT_MD1.odmor} – naslednji šprint šele, ko je igralec spočit.`,
      "Zadnji šprint serije: start iz hrbta ali sede.",
    ],
    pr: ["Popolna obnova: 2–3 min med ponovitvami – vsak šprint ≥ 95 %.", "Pari po hitrosti (enakovredni).", "Ko hitrost pade (opazno počasnejši), serija konča."],
    pou: ["Prvi korak v pravo smer.", "Nizek start, roke delajo.", "Tekmovalnost brez utrujenosti."],
    kode: [],
    prog: [dr.abc[0]],
    reg: ["PHV: 1 serija × 2–3 šprinti, brez starta s tal."],
    nap: [dr.napaka, ["Igralec začne naslednji šprint, preden je spočit.", "»Počakaj 2–3 min – vsak šprint polno.«"]],
    abc: dr.abc,
    mer: ["Vsi šprinti s polno hitrostjo (opazovanje).", "≥ 80 % pravilnih prvih korakov.", "Odmor med ponovitvami ≥ 2 min (trener meri s štoparico)."],
    t: "Hitrost reakcije ob izgubi in osvojitvi žoge – sveže noge za soboto.",
  };
}

function sprintiSerija2(m: 1 | 2 | 3, st = 1): Spec {
  const n = SPRINT_MD1.ponovitve(m);
  const dr = SPRINT_DRAZLJAJI[SPRINT_PO_TEDNIH[st] ?? 1];
  return {
    n: `Reakcijski šprinti: ${dr.ime} – 2. serija (po 7–10 min odmora)`,
    c: "Druga serija največje hitrosti po popolni obnovi; enaka kakovost kot v 1. seriji.",
    k: `Igralec reagira na dražljaj soigralca (${dr.signal.toLowerCase()}), ne trenerja.`,
    p: "Iste 4 proge po 10 m.",
    i: "28 igralcev v istih parih (4 skupine po 7); vratarji s trenerjem vratarjev (odrivi in izhodi).",
    o: ["Barvni stožci (2 barvi)", "Štoparica"],
    int: `${n} reakcijski šprinti (≈ 2 s, ≥ 95 %); med ponovitvami ${SPRINT_MD1.odmor}. Odmor pred serijo: ${SPRINT_MD1.medSerijama}.`,
    rot: "Dražljaj da partner; po vsakem šprintu zamenjata vlogi.",
    pol: "Pari na startni črti, partner 10 m pred njim.",
    vl: "Tekmovalec in signalist.",
    pot: [dr.partner, `Med ponovitvami ${SPRINT_MD1.odmor}.`, "Tedenski volumen šprintov MD-1: skupaj ≈ 50–60 m na igralca."],
    pr: ["Popolna obnova med ponovitvami.", "Ko hitrost pade, igralec konča."],
    pou: ["Prvi korak v pravo smer.", "Polna hitrost, nato sprostitev."],
    kode: [],
    prog: [dr.abc[0]],
    reg: ["PHV ali bolečina: brez 2. serije – podaje v paru."],
    nap: [["Igralec teče pod polno hitrostjo.", "»Raje 1 šprint manj, a vsak polno.«"], ["Odmor prekratek.", "»2–3 min – hodi, podajaj, nato znova.«"]],
    abc: [dr.abc[0], dr.abc[1], "2 šprinta, " + dr.abc[2].charAt(0).toLowerCase() + dr.abc[2].slice(1)],
    mer: ["Vsi šprinti ≥ 95 % (opazovanje).", "Odmor med serijama 7–10 min."],
    t: "Sveža hitrost za soboto.",
    d: { s: 12, v: 12, g: "0", A: 2, B: 0, cone: [{ x: 10, y: 1, s: 1.5, v: 1.5, oznaka: "L" }, { x: 10, y: 9.5, s: 1.5, v: 1.5, oznaka: "D" }], pu: [[1.5, 6, 6, 2, "t"], [6, 2, 10.5, 1.8, "t", "5 + 5 m"]], leg: [`${dr.ime[0].toUpperCase()}${dr.ime.slice(1)}: dražljaj da partner`, "Med ponovitvami 2–3 min aktivnega odmora"] },
  };
}

function rondoPetek(w: TedenSezone, omejitev: string): Spec {
  const r = RONDO_PO_TEDNIH[w.st] ?? 1;
  const tema = w.tema.split("·")[0].trim();
  const skupno = { o: ["16 stožcev", "8 žog", "Majice v 3 barvah"], int: "3 × 2 min / 30 s – nizka intenzivnost (hkrati aktivni odmor 7–10 min med serijama šprintov)." };
  if (r === 2) return {
    n: "Rondo 4 + 4 : 2 s prehodom – po osvojitvi izhod v sosednji kvadrat – hitrost igre",
    c: "Hitrost igre in prvi odziv po menjavi posesti: kdor osvoji, žogo takoj spravi iz pritiska; kdor izgubi, takoj pritisne.",
    k: "Igralec ob osvojitvi najprej pogleda proti sosednjemu kvadratu (izhod), šele nato kratko podajo.",
    p: "2 kvadrata po 12 × 12 m drug ob drugem (skupaj 24 × 12 m); na igrišču 3 taki pari.",
    i: "28 igralcev: 3 skupine po 9–10 (4 + 4 : 2, pri 10 igralcih en prosti igralec); vratarji s trenerjem vratarjev.",
    ...skupno,
    rot: "Kdor izgubi žogo, gre z enim soigralcem v sredino; po 2 min menjava branilcev.",
    pol: "Ekipa v posesti 4 po robu kvadrata A, 2 branilca v sredini; ekipa 4 čaka v kvadratu B.",
    vl: "Napadalci: posest na 2 dotika. Branilca: po osvojitvi podaja v kvadrat B (izhod), nato se ekipi zamenjata.",
    pot: ["4 : 2 v kvadratu A na 2 dotika.", "Branilca osvojita → takoj podaja v kvadrat B, kjer čaka 4; tisti dva, ki sta izgubila, gresta pritiskat v B.", `Omejitev tedna: ${omejitev}`],
    pr: ["2 dotika.", "8 podaj = točka; izhod v B v ≤ 3 s po osvojitvi = točka branilcem."],
    pou: ["Po osvojitvi prvi pogled v B.", "Po izgubi takoj pritisk (5 s).", "Telo odprto proti naslednji podaji."],
    kode: ["PO2", "PN1", "N3"],
    prog: ["Izhod samo z dolgo podajo po tleh v B."],
    reg: ["Večja kvadrata (14 × 14 m), 3 dotiki."],
    nap: [["Po osvojitvi branilec vodi žogo namesto podaje v B.", "»Prva misel – ven iz pritiska!«"], ["Po izgubi igralec obstane.", "»Izguba = 5 s pritiska.«"]],
    abc: ["1 dotik v A, izhod v 2 s.", "2 dotika, izhod v 3 s.", "3 dotiki, kvadrata 14 × 14 m."],
    mer: ["≥ 6 izhodov v B na serijo za skupino.", "Po izgubi pritisk v ≤ 2 s (opazovanje)."],
    t: `Prvi odziv po menjavi posesti na tekmi; povezava s temo tedna (${tema}).`,
    d: { s: 24, v: 12, g: "0", A: 4, B: 2, igr: [{ x: 1, y: 1, ekipa: "A" }, { x: 11, y: 1, ekipa: "A" }, { x: 1, y: 11, ekipa: "A" }, { x: 11, y: 11, ekipa: "A" }, { x: 5, y: 5, ekipa: "B" }, { x: 7, y: 7, ekipa: "B" }, { x: 13, y: 2, ekipa: "N" }, { x: 23, y: 2, ekipa: "N" }, { x: 13, y: 10, ekipa: "N" }, { x: 23, y: 10, ekipa: "N" }], crte: [12], pu: [[6, 6, 18, 6, "p", "izhod v B"]], leg: ["Kvadrat A (levo): 4 modri po robu, 2 rdeča v sredini", "Kvadrat B (desno): 4 zeleni – soigralci rdečih, čakajo izhod", "Rdeča osvojita → podaja v B; modra, ki izgubita, gresta pritiskat v B"] },
  };
  if (r === 3) return {
    n: "Rondo 6v3 s ciljnim igralcem – podaja skozi linijo – hitrost igre",
    c: "Hitrost igre z namenom: posest, ki išče podajo skozi linijo do ciljnega igralca na drugi strani.",
    k: "Igralec pred sprejemom preveri, ali je odprta podaja skozi linijo do ciljnega igralca.",
    p: "3 polja po 18 × 12 m; na krajši stranici vsakega polja ciljna cona 3 m z igralcem.",
    i: "28 igralcev: 3 skupine po 9 (6 + ciljni igralec : 3 – ciljni je eden od šestih po vrsti) + 1 igralec menja branilca; vratarji s trenerjem vratarjev.",
    ...skupno,
    rot: "Po vsaki seriji 3 nova branilca; ciljni igralec se menja po vsaki točki.",
    pol: "5 napadalcev po robu, ciljni igralec v coni na drugi strani, 3 branilci v liniji med njimi.",
    vl: "Napadalci: premakniti branilce in najti režo. Branilci: zapirajo sredino, eden pritisne.",
    pot: ["Posest 5 : 3 na 2 dotika.", "Podaja skozi linijo branilcev do ciljnega igralca = točka; ciljni žogo vrne in vstopi, podajalec gre v cono.", `Omejitev tedna: ${omejitev}`],
    pr: ["2 dotika.", "Podaja skozi linijo = 2 točki; 8 podaj = 1 točka."],
    pou: ["Premakni branilce z 2–3 hitrimi podajami, nato skozi.", "Ciljni igralec se odpre med branilcema.", "Branilci: kompaktno, brez reže v sredini."],
    kode: ["N2", "N4", "O3"],
    prog: ["Ciljni igralec sme žogo sprejeti samo z obratom (1 dotik naprej)."],
    reg: ["Polje 20 × 14 m, 3 dotiki."],
    nap: [["Hitenje: podaja skozi linijo, ko je zaprta.", "»Najprej premakni, nato skozi.«"], ["Ciljni igralec stoji za branilcem.", "»Med dva branilca – v režo.«"]],
    abc: ["1 dotik, polje 16 × 10 m.", "2 dotika.", "3 dotiki, polje 20 × 14 m."],
    mer: ["≥ 3 podaje skozi linijo na serijo.", "Branilci osvojijo žogo v ≤ 20 s povprečno."],
    t: `Igra skozi linijo na tekmi; povezava s temo tedna (${tema}).`,
    d: { s: 18, v: 12, g: "0", A: 6, B: 3, igr: [{ x: 0.6, y: 1, ekipa: "A" }, { x: 0.6, y: 11, ekipa: "A" }, { x: 7, y: 0.6, ekipa: "A" }, { x: 7, y: 11.4, ekipa: "A" }, { x: 1, y: 6, ekipa: "A" }, { x: 11, y: 3, ekipa: "B" }, { x: 11, y: 6, ekipa: "B" }, { x: 11, y: 9, ekipa: "B" }, { x: 16.5, y: 6, ekipa: "A", oznaka: "C" }], crte: [15], cone: [{ x: 15, y: 0, s: 3, v: 12, oznaka: "cilj" }], pu: [[3, 6, 16.5, 6, "p", "skozi linijo = 2"]], leg: ["5 modrih po robu, 3 rdeči v liniji", "Ciljni igralec v coni (desno)", "Podaja skozi linijo do ciljnega = 2 točki"] },
  };
  if (r === 4) return {
    n: "Rondo tri barve 4 + 4 : 4 na 2 dotika – hitrost igre",
    c: "Varovanje posesti in menjava strani: dve barvi držita žogo proti tretji; kdor izgubi, brani.",
    k: "Igralec pred sprejemom ve, kje je stran z manj branilci (menjava strani).",
    p: "2 polja po 20 × 20 m (ali 3 po 16 × 16 m pri 3 skupinah po 9–10).",
    i: "28 igralcev: 2 skupini po 12 (3 barve po 4) + 4 menjave (po seriji zamenjajo 4 igralce); vratarji s trenerjem vratarjev.",
    ...skupno,
    rot: "Barva, ki izgubi žogo, postane branilna barva.",
    pol: "Dve barvi v posesti razporejeni po polju (širina), branilna barva v sredini.",
    vl: "V posesti: širina in globina, menjava strani. Branilci: skupni pritisk, zapiranje sredine.",
    pot: ["Dve barvi proti tretji na 2 dotika.", "Barva, ki izgubi, brani; kdor osvoji, s svojo barvo takoj igra z drugo barvo.", `Omejitev tedna: ${omejitev}`],
    pr: ["2 dotika.", "10 podaj = točka; menjava strani (podaja z ene polovice polja na drugo) = 2 točki."],
    pou: ["Široko – polje je veliko.", "Menjaj stran, ko branilci pritisnejo na eno stran.", "Po izgubi takoj pritisk."],
    kode: ["N5", "N6", "PN2"],
    prog: ["Igralec, ki poda menjavo strani, ima nato 1 dotik."],
    reg: ["3 dotiki, branilci samo 3."],
    nap: [["Vsi se zberejo okoli žoge.", "»Široko – en igralec vedno na drugi strani.«"], ["Po izgubi barva počasi preide v obrambo.", "»Izguba = takoj pritisk.«"]],
    abc: ["1 dotik, polje 16 × 16 m.", "2 dotika.", "3 dotiki, polje 22 × 22 m."],
    mer: ["≥ 2 niza po 10 podaj na serijo.", "≥ 3 menjave strani na serijo."],
    t: `Varovanje posesti in menjava strani na tekmi; povezava s temo tedna (${tema}).`,
    d: { s: 20, v: 20, g: "0", A: 4, B: 4, igr: [{ x: 1, y: 1, ekipa: "A" }, { x: 19, y: 1, ekipa: "A" }, { x: 1, y: 19, ekipa: "A" }, { x: 19, y: 19, ekipa: "A" }, { x: 10, y: 0.8, ekipa: "N" }, { x: 10, y: 19.2, ekipa: "N" }, { x: 0.8, y: 10, ekipa: "N" }, { x: 19.2, y: 10, ekipa: "N" }, { x: 8, y: 8, ekipa: "B" }, { x: 12, y: 8, ekipa: "B" }, { x: 8, y: 12, ekipa: "B" }, { x: 12, y: 12, ekipa: "B" }], pu: [[1, 1, 19, 19, "p", "menjava strani = 2"]], leg: ["Modri 4 v kotih in zeleni 4 na sredinah stranic držita žogo", "Rdeči 4 v sredini branijo", "Barva, ki izgubi žogo, brani"] },
  };
  return {
    n: "Rondo 5v2 / 6v3 na 2 dotika – hitrost igre",
    c: "Hitrost odločitve in podaje; protipritisk dveh po izgubi.",
    k: "Igralec pred sprejemom ve, kam bo podal (pogled pred žogo).",
    p: "4 kvadrati po 12 × 12 m (5v2) ali 15 × 15 m (6v3).",
    i: "28 igralcev: 4 kvadrati × 7 (5v2) – pri 6v3 3 kvadrati × 9 + 1 igralec menja branilca po seriji; vratarji s trenerjem vratarjev.",
    o: ["16 stožcev", "8 žog", "Majice"],
    int: "3 × 2 min / 30 s – nizka intenzivnost (hkrati aktivni odmor 7–10 min med serijama šprintov).",
    rot: "Kdor izgubi žogo, gre v sredino; po 2 min menjava branilcev.",
    pol: "Napadalci po robu kvadrata, branilca v sredini.",
    vl: "Napadalci: podpora pod kotom. Branilca: eden pritisk, drugi zapre podajo skozi sredino.",
    pot: ["5v2 na 2 dotika.", `Omejitev tedna: ${omejitev}`, "Zadnja serija: tekmovanje – število podaj v nizu."],
    pr: ["2 dotika.", "10 podaj = točka; razcepna podaja = 2 točki."],
    pou: ["Pogled pred sprejemom.", "Telo odprto proti naslednji podaji.", "Branilca: usklajen pritisk."],
    kode: ["N3", "N6", "PO2"],
    prog: ["1 dotik za igralca, ki je ravno podal razcepno."],
    reg: ["Večji kvadrat, 3 dotiki."],
    nap: [["Sprejem s hrbtom proti branilcu.", "»Odpri se, sprejmi z dalnjo nogo.«"], ["Oba branilca na žogo.", "»Eden pritisne, drugi zapre sredino.«"]],
    abc: ["1 dotik, 6v3 v 12 × 12 m.", "2 dotika.", "3 dotiki, 15 × 15 m."],
    mer: ["≥ 2 niza po 10 podaj na serijo.", "Branilca osvojita žogo v ≤ 15 s povprečno."],
    t: `Hitrost igre na tekmi; povezava s temo tedna (${tema}).`,
    d: { s: 12, v: 12, g: "0", lay: "rondo", A: 5, B: 2, pu: [[0.6, 6, 11.4, 6, "p", "razcepna = 2"]], leg: ["Modri 5 po robu, rdeča 2 v sredini", "Razcepna podaja med branilcema = 2 točki"] },
  };
}

function navodilaPetek(p: ProTeden, w: TedenSezone): Spec {
  return {
    n: "Postava, naloge za tekmo in ekipni dogovor (3 ključi)",
    c: "Vsak igralec pozna svojo vlogo in 3 ključe tekme; zaupanje in jasnost.",
    k: "Igralec ponovi svoj ključ z lastnimi besedami in ga poveže s svojo pozicijo.",
    p: "Ob igrišču ali v garderobi s tablo.",
    i: "Vsi (28 igralcev + 3 vratarji).",
    o: ["Taktična tabla", "Listek z 3 ključi"],
    int: "8 min: postava (2′), 3 ključi (3′), standardne situacije – vloge (2′), zaključek kapetana (1′).",
    rot: "Brez rotacij.",
    pol: "Polkrog pred tablo.",
    vl: "Trener predstavi, kapetan povzame, igralci po linijah ponovijo ključ.",
    pot: [`Ključ 1: ${p.kljuci[0]}`, `Ključ 2: ${p.kljuci[1]}`, `Ključ 3: ${p.kljuci[2]}`, `Merilo tedna (merimo na tekmi): ${w.merilo}.`, "Zbor, oprema, prehrana in spanec pred tekmo."],
    pr: ["Največ 3 ključi – nič več.", "Vsaka linija ponovi svoj ključ."],
    pou: ["Jasno, kratko, pozitivno."],
    kode: [],
    prog: [],
    reg: [],
    nap: [["Preveč informacij.", "»Samo 3 ključi, ostalo že znamo.«"]],
    abc: ["Igralec razloži ključ soigralcu.", "Igralec ponovi ključ.", "Igralec ponovi ključ s pomočjo slike na tabli."],
    mer: ["Vsak igralec pove svoj ključ.", "Kapetan povzame vse 3."],
    t: "Ključi tekme = merilo tedna; ocenimo jih po tekmi (1–5).",
  };
}

// --- Sestavljanje treninga -------------------------------------------------------------------

const DNI: Record<"tor" | "sre" | "pet", { zamik: number; dan: string; md: string; ura: string; trajanje: number; lokacija: string }> = {
  tor: { zamik: 1, dan: "Torek", md: "MD-4", ura: "16:50", trajanje: 70, lokacija: "VU 1/2 ali MU" },
  sre: { zamik: 2, dan: "Sreda", md: "MD-3", ura: "19:45", trajanje: 75, lokacija: "VU 1/2" },
  pet: { zamik: 4, dan: "Petek", md: "MD-1", ura: "18:00", trajanje: 60, lokacija: "VU 1/2" },
};

const iso = (od: string, n: number) => {
  const d = new Date(od + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const MES = ["", "1.", "2.", "3.", "4.", "5.", "6.", "7.", "8.", "9.", "10.", "11.", "12."];
const lepDatum = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return `${Number(d)}. ${MES[m]} ${y}`;
};

function kontrola(dan: "tor" | "sre" | "pet", w: TedenSezone): Trening["kontrolaKakovosti"] {
  const rpe = dan === "tor" ? "sRPE 6–7; igralne oblike z razmerjem dela in odmora 1 : 0,5–1." : dan === "sre" ? "sRPE 5–6; daljši intervali (4–9 min), večji prostor." : "sRPE 3–4; kratki, hitri intervali, polni odmori.";
  return [
    { kriterij: "Povezanost s ciljem", cilj: `Vse glavne vaje vadijo temo tedna: ${w.tema}.` },
    { kriterij: "Reprezentativnost igre", cilj: "Smer igre, nasprotnik in odločitev v vsaki glavni vaji." },
    { kriterij: "Intenzivnost", cilj: rpe },
    { kriterij: "Aktivni čas igralcev", cilj: "≥ 70 % časa v gibanju z žogo ali v igri; nihče ne čaka > 2 min." },
    { kriterij: "Število ponovitev", cilj: "Vsak igralec ≥ 15 ponovitev ključne situacije teme." },
    { kriterij: "Kakovost odločanja", cilj: "Trener ustavi največ 3 ×; vprašanja namesto navodil." },
    { kriterij: "Individualna vključenost", cilj: "A/B/C ravni v vsaki vaji; igralci z < 30 min na tekmi imajo dodaten blok v torek." },
    { kriterij: "Prenos v tekmo", cilj: `Merilo tedna na tekmi: ${w.merilo}.` },
  ];
}

function sestavi(w: TedenSezone, p: ProTeden, dan: "tor" | "sre" | "pet", sloti: Slot[]): Trening {
  const D = { ...DNI[dan], ...(p.dnevi?.[dan] ? { md: p.dnevi[dan]!.md } : {}) };
  const datum = iso(w.od, D.zamik);
  let t = 0;
  const vaje = sloti.map((s, i) => {
    const v = vaja(i + 1, ura(D.ura, t), ura(D.ura, t + s.min), s.del, s.spec);
    t += s.min;
    return v;
  });
  const lahek = w.obremenitev <= 70;
  const srpe = lahek ? "4" : dan === "tor" ? "6–7" : dan === "sre" ? "5–6" : "3–4";
  const namen = p.dnevi?.[dan]?.namen ?? (dan === "tor" ? "napetost (majhen prostor, moč, dvoboji)" : dan === "sre" ? "prostor in trajanje (večje igre, struktura tekme)" : "hitrost reakcije in svežina (aktivacija, standardi, načrt)");
  return {
    id: datum,
    sklop: `Pro program pomlad · P${w.st} · ${w.tema}`,
    datum: `${D.dan}, ${lepDatum(datum)} (P${w.st} · ${D.md})`,
    ura: `${D.ura}–${ura(D.ura, t)}`,
    trajanje: t,
    lokacija: D.lokacija,
    vreme: "Spomladi – preveri napoved; v dežju krajši postanki, več gibanja.",
    igralci: "31 igralcev: 28 v polju + 3 vratarji (pri manj igralcih zmanjšaj število polj, ne velikosti ekip)",
    prioriteta: PRIORITETA_TEDNA[w.st] ?? 1,
    tema: `${w.tema} · ${w.protitema}`,
    ciljTreninga: `Dan ${D.md}: ${namen}. Tema tedna v napadu: ${w.tema}; v obrambi/prehodu: ${w.protitema}. ${p.kaj}`,
    ucniIzidi: { kaj: p.kaj, odlocitev: p.odlocitev, prenos: p.prenos },
    problem: p.problem,
    predpostavke: [
      `Mezocikel S${w.mezocikel}, teden P${w.st}: načrtovana obremenitev ${w.obremenitev} % tekmovalne tedenske obremenitve; ciljni sRPE ${srpe}.`,
      `Telesno: ${w.telesno}.`,
      `Tekma tedna: ${w.tekma}. Merilo: ${w.merilo}.`,
      "Počutje pred treningom (spanec, utrujenost, bolečina 1–5): igralec z bolečino ≥ 3 ali spancem ≤ 2 → nižja raven ali individualen program.",
      ...(w.posebnost ? [w.posebnost] : []),
    ],
    posebnosti: [
      "Igra z glavo: največ ~16 udarcev na igralca na trening; drsni start le od strani.",
      "Igralci v obdobju hitre rasti (PHV): manj skokov in šprintov, več tehnike (regresije v vajah).",
      ...(dan === "tor" ? ["Igralci z < 30 min igranja v soboto: po treningu dodatna igralna oblika 2 × 4 min (4v4)."] : []),
      ...(dan === "pet" ? ["Po treningu: obrok v 60 min, spanec ≥ 9 h, hidracija; oprema pripravljena zvečer."] : []),
    ],
    vaje,
    kontrolaKakovosti: kontrola(dan, w),
    vratarji: [`Aktivacija s trenerjem vratarjev (prvih 10–12 min).`, p.vratar[dan === "tor" ? 0 : dan === "sre" ? 1 : 2], "Nato v igralnih oblikah z ekipo; tretji vratar menja po 2 serijah."],
    ocenjevanje: [w.tema, w.protitema],
    ocenaDo: 5,
  };
}

// --- Standardni sklopi slotov (uporabijo jih datoteke s tedni) ---------------------------------

export const torek = (w: TedenSezone, teh: Spec, mala: Spec, dvoboj: Spec): Slot[] => {
  const m = w.mezocikel as 1 | 2 | 3;
  return [
    { min: 10, del: "uvodni", spec: ogrevanjeTorek() },
    { min: m === 3 ? 10 : 12, del: "glavni", spec: mocTorek(m === 3 && MOC_PO_TEDNIH[w.st] !== 4 ? 3 : MOC_PO_TEDNIH[w.st] ?? m) },
    { min: 14, del: "glavni", spec: teh },
    { min: 20, del: "glavni", spec: mala },
    { min: m === 3 ? 12 : 10, del: "glavni", spec: dvoboj },
    { min: 4, del: "zakljucni", spec: ohlajanjeTorek(w) },
  ];
};

export const torekTest = (w: TedenSezone, test: Spec, mala: Spec, dvoboj: Spec): Slot[] => {
  // Testi nadomestijo blok moči in tehnično vajo (testi so sami po sebi eksplozivni).
  const s = torek(w, test, mala, dvoboj);
  return [s[0], { ...s[2], min: s[1].min + s[2].min }, ...s.slice(3)];
};

export const sreda = (w: TedenSezone, p: Pick<ProTeden, "vzorec">, poz: Spec, velika: Spec, i11: Spec): Slot[] => [
  { min: 12, del: "uvodni", spec: ogrevanjeSreda(p as ProTeden) },
  { min: 15, del: "glavni", spec: poz },
  { min: 24, del: "glavni", spec: velika },
  { min: 19, del: "glavni", spec: i11 },
  { min: 5, del: "zakljucni", spec: ohlajanjeSreda(w) },
];

// MD-1: 1. serija šprintov v aktivaciji → rondo (8′ = odmor 7–10 min) → 2. serija šprintov → standardi → kratka igra.
export const petek = (w: TedenSezone, p: Pick<ProTeden, "kljuci">, omejitev: string, std: Spec, igra: Spec): Slot[] => [
  { min: 12, del: "uvodni", spec: aktivacijaPetek(w.mezocikel as 1 | 2 | 3, 2, w.st) },
  { min: 8, del: "glavni", spec: rondoPetek(w, omejitev) },
  { min: 5, del: "glavni", spec: sprintiSerija2(w.mezocikel as 1 | 2 | 3, w.st) },
  { min: 13, del: "glavni", spec: { ...std, int: std.int.replace(/^15 min/, "13 min") } },
  { min: 14, del: "glavni", spec: igra },
  { min: 8, del: "zakljucni", spec: navodilaPetek(p as ProTeden, w) },
];

export const stalni = { ogrevanjeTorek, ogrevanjeSreda, aktivacijaPetek, sprintiSerija2, rondoPetek, ohlajanjeSreda, ohlajanjeTorek };

export function treningiTedna(p: ProTeden): Trening[] {
  const w = tedniPomlad.find((x) => x.st === p.st);
  if (!w) throw new Error(`P${p.st} ni v sezona-pomlad`);
  const out: Trening[] = [];
  if (p.tor) out.push(sestavi(w, p, "tor", p.tor));
  out.push(sestavi(w, p, "sre", p.sre));
  out.push(sestavi(w, p, "pet", p.pet));
  return out;
}

export const tedenPo = (st: number): TedenSezone => tedniPomlad.find((x) => x.st === st)!;

// --- Pro standard (prikaz na Periodizaciji) ---------------------------------------------------------

export const PRO_STANDARD = {
  nacela: [
    "Ena tema tedna (napad + obramba/prehod) teče skozi torek, sredo in petek ter se izmeri na tekmi – nič naključnih vaj.",
    "Dan določa vrsto napora: MD-4 napetost (majhen prostor, dvoboji, moč), MD-3 prostor in trajanje (večje igre, struktura tekme), MD-1 hitrost reakcije in svežina.",
    "Vsaka glavna vaja ima smer igre, nasprotnika in odločitev; tehnika se uči v kontekstu igre.",
    "Največ 3 poudarki na vajo; trener ustavi največ 3 × – raje vprašanje kot navodilo.",
    "Vsak trening ima 3 učne izide (kaj, odločitev, prenos), A/B/C ravni in merljiva merila.",
    "Obremenitev se spremlja vsak dan (počutje pred, sRPE po treningu); tedenski porast ≤ ~10 %.",
  ],
  mikrocikel: [
    ["Ned (MD+1)", "Regeneracija", "Prosto; < 45 min igranja → 20 min lahek tek + mobilnost", "—"],
    ["Tor (MD-4)", "Napetost", "Moč 10–12′ (nordijski upogib samo tu, 2 × 4 – ne v ogrevanju; maksimalni šprint ne po njem), igre 4v4–5v5 (20–30 m), dvoboji 1v1–2v2", "sRPE 6–7 · 70 min"],
    ["Sre (MD-3)", "Prostor / trajanje", "Pozicijska igra, 8v8–9v9, 10v10–11v11 na ¾ igrišča", "sRPE 5–6 · 75 min"],
    ["Pet (MD-1)", "Hitrost / svežina", "Reakcijski šprinti 2 serije × 3 (2–3 min aktivnega odmora, 7–10 min med serijama), rondo, standardi, načrt tekme", "sRPE 3–4 · 60 min"],
    ["Sob (MD)", "Tekma", "Isto ogrevanje pred vsako tekmo (C, 20 min z žogo)", "merilo tedna"],
  ] as [string, string, string, string][],
  spremljanje: [
    "Počutje (1–5) pred vsakim treningom: spanec, utrujenost, mišična bolečina, razpoloženje.",
    "sRPE (0–10) × minute po vsakem treningu in tekmi → tedenska obremenitev (AU).",
    "Razmerje akutne in kronične obremenitve: cilj 0,8–1,3; nad 1,5 → zmanjšaj volumen naslednjega dne.",
    "Minute igranja na tekmah: < 30 min → dodaten blok v torek; > 70 min dve tekmi zapored → nižja raven v torek.",
    "Telesna višina vsak prvi torek v mesecu (PHV); testi P8 in P13.",
  ],
  tekma: [
    "Pred tekmo: 3 ključi (petek), ogrevanje C po sistemu, vloge pri standardih.",
    "Med tekmo: v polčasu 1 pohvala + 1 popravek na ključ; menjave po načrtu minut.",
    "Po tekmi: merilo tedna (štetje), ocena 3 ključev 1–5, 2 posnetka za sredo.",
  ],
};
