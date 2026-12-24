// Učni cikel 6 treningov (modul 11) v pripravah pred 13. 3. 2027.
// Glavna vaja vsakega treninga cikla zamenja eno taktično vajo v obstoječem treningu priprav; ogrevanje, moč, testi,
// prekinitve in zmanjševanje obremenitve pred tekmo ostanejo. Organizacija prilagojena pripravam:
// 28 igralcev v polju + 3 vratarji = 31, dve polovici ali igrišči 32 × 30 m. Brez imen igralcev.
import type { Diagram, Trening, Vaja } from "./treningi.ts";
import { CIKEL_6, VAJE_CIKEL } from "./modul-ucni-cikel.ts";

/** Sorazmerno pomanjša skico na nov prostor (vse točke ostanejo znotraj). */
function pomanjsaj(d: Diagram, s: number, v: number, naslov: string): Diagram {
  const fx = s / d.sirina, fy = v / d.visina;
  const t = <T extends { x: number; y: number }>(p: T): T => ({ ...p, x: Math.round(p.x * fx * 10) / 10, y: Math.round(p.y * fy * 10) / 10 });
  return {
    ...d,
    naslov,
    sirina: s,
    visina: v,
    cone: d.cone?.map((c) => ({ ...c, x: c.x * fx, y: c.y * fy, s: c.s * fx, v: c.v * fy })),
    goli: d.goli?.map((g) => ({ ...t(g), velikost: g.velikost })),
    stozci: d.stozci?.map(t),
    zoge: d.zoge?.map(t),
    igralci: d.igralci.map(t),
    puscice: d.puscice?.map((p) => ({ ...p, od: t(p.od), do: t(p.do) })),
  };
}

const dVodena7: Diagram = {
  naslov: "Cikel 6/6: vodena igra 7 + vratar proti 7 + vratar – rdeči igrajo način branjenja nasprotnika 13. 3. (eno od 2 igrišč, 32 × 30 m)",
  sirina: 32,
  visina: 30,
  goli: [
    { x: 0, y: 15, navpicen: true, velikost: 5 },
    { x: 32, y: 15, navpicen: true, velikost: 5 },
  ],
  stozci: [{ x: 0, y: 0 }, { x: 32, y: 0 }, { x: 0, y: 30 }, { x: 32, y: 30 }, { x: 16, y: 0 }, { x: 16, y: 30 }],
  zoge: [{ x: 1.8, y: 15.4 }],
  igralci: [
    { x: 1, y: 15, ekipa: "GK" },
    { x: 5, y: 8, ekipa: "A", oznaka: "4" },
    { x: 5, y: 22, ekipa: "A", oznaka: "5" },
    { x: 9, y: 15, ekipa: "A", oznaka: "6" },
    { x: 15, y: 9, ekipa: "A", oznaka: "8" },
    { x: 16, y: 26, ekipa: "A", oznaka: "7" },
    { x: 21, y: 4, ekipa: "A", oznaka: "11" },
    { x: 24, y: 15, ekipa: "A", oznaka: "9" },
    { x: 31, y: 15, ekipa: "GK" },
    { x: 7.5, y: 10.5, ekipa: "B" },
    { x: 7.5, y: 19.5, ekipa: "B" },
    { x: 11, y: 5, ekipa: "B" },
    { x: 12, y: 15, ekipa: "B" },
    { x: 12, y: 24, ekipa: "B" },
    { x: 20, y: 12, ekipa: "B" },
    { x: 20, y: 19, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 1.8, y: 15.4 }, do: { x: 4.6, y: 21.2 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 5.6, y: 21.4 }, do: { x: 15.4, y: 25.6 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 5.4, y: 7.6 }, do: { x: 23.4, y: 14.6 }, vrsta: "podaja", oznaka: "3" },
  ],
  legenda: [
    "Rdeči na trenerjev znak menjajo A (človek na človeka → dolgo na 9 ali vtek za hrbet, 3), B (usmerjanje na stran → menjava strani prek 6) in C (blok v sredini → centralna vodita naprej)",
    "Prvi interval rdeči igrajo način, ki ga pričakujemo 13. 3.; kapetan modrih na glas pove, kateri način je prepoznal",
  ],
};

const dm = (d?: string) => { if (!d) return ""; const r = d.startsWith("rezerva-"), x = d.replace("rezerva-", ""); return `${Number(x.slice(8, 10))}. ${Number(x.slice(5, 7))}.${r ? " – rezerva" : ""}`; };

type Vstavek = {
  id: string;
  st: number; // vaja v treningu, ki jo zamenjamo
  cikel: number; // trening cikla 1–6
  vaja: number; // vaja modula
  sprememba: Partial<Vaja>;
};

const VSTAVKI: Vstavek[] = [
  {
    id: "2027-02-23",
    st: 3,
    cikel: 1,
    vaja: 3,
    sprememba: {
      izvedba: [
        "Na vsaki polovici 32 × 30 m postavi postajo 21 × 30 m: prenosni gol z vratarjem in ciljno cono 5 m na nasprotni strani.",
        "V igri modri (4, 5, 2, 3, 6) + vratar proti 3 rdečim; 6 čakajočih podaja v parih ob strani postaje.",
        "Vratar začne vsak napad; prvi 2 seriji rdeči polaktivno, nato popolnoma aktivno.",
        "Točka = vodenje ali podaja v ciljno cono; rdeči po odvzemu 6 s za strel na gol.",
        "Po vsaki seriji druga postava modrih vstopi; med odmorom vprašanje »Koga je zaprl napadalec?«",
      ],
      prostor: "2 polovici 32 × 30 m: na vsaki postaja 21 × 30 m s ciljno cono 5 m in prenosnim golom; preostalih 11 m za čakajoče (podaje v parih).",
      igralci: "Na vsaki polovici vratar + 14: v igri 5 modrih (4, 5, 2, 3, 6) proti 3 rdečim, 6 čakajočih (druga postava modrih + 1 rdeči) podaja ob strani. 3. vratar menja na 6–7 min. 2 × 15 + 1 = 31.",
      intervali: "4 × 4 min / 1 min (+ 3 min postavitev)",
      rotacije: "Po vsaki seriji druga postava modrih zamenja prvo, en rdeči se zamenja s čakajočim; vloge rdečih in modrih menjaj po 2 serijah.",
    },
  },
  {
    id: "rezerva-2027-02-26",
    st: 5,
    cikel: 2,
    vaja: 6,
    sprememba: {
      izvedba: [
        "Vsako polovico razdeli na 2 postaji 16 × 15 m; na eni strani 2 vratca 3 m, na drugi 1 vratca.",
        "6, 8 in 10 proti 2 branilcema; 2 čakata in vstopita po vsaki akciji.",
        "Trener poda 6; 8 in 10 se postavita na različni višini, modri iščejo prostega in podajo skozi vratca.",
        "Branilca samo zapirata linije – dan pred tekmo brez kontakta in brez šprintov.",
        "Po 3 min menjava vlog; štejte akcije, v katerih je bila prednost izkoriščena.",
      ],
      naslov: "3 proti 2 v sredini – nizka intenzivnost pred tekmo",
      prostor: "4 postaje 16 × 15 m (vsaka polovica 32 × 30 m razdeljena na 2), na eni strani 2 vratca 3 m, na drugi 1 vratca.",
      igralci: "4 postaje po 7 (3 proti 2 + 2 čakata) = 28; 3 vratarji s trenerjem vratarjev (podaje z nogo).",
      intervali: "3 × 3 min / 1 min (+ 2 min postavitev) – dan pred tekmo: branilca polaktivna, brez šprintov v protinapadu",
      pravila: ["Točka = podaja ali vodenje skozi vratca.", "Branilca samo zapirata linije, ne odvzemata s kontaktom (dan pred tekmo).", "Po 3 min menjava vlog."],
    },
  },
  {
    id: "2027-03-02",
    st: 4,
    cikel: 3,
    vaja: 7,
    sprememba: {
      izvedba: [
        "Na vsakem igrišču 32 × 30 m označi polje 30 × 25 m z golom in cono 8 m za prvo linijo.",
        "Modri: vratar, 4, 5, 6, bočni, 8 in 9 v coni (6 + V); rdeči 3. Ostalih 10 na postaji podaje in sprejema.",
        "Centralni z žogo vodi proti napadalcu in počaka na njegovo odločitev.",
        "Glede na pritisk izbere A (kratko), B (medprostor) ali C (dolgo za hrbet).",
        "Med odmorom igralec pove, kakšen pritisk je videl – isto sliko je v vaji 3 videl iz vloge pritiska.",
      ],
      prostor: "2 igrišči 32 × 30 m, igra na 30 × 25 m z golom in cono 8 m za prvo linijo.",
      igralci: "2 × (vratar + 6 proti 3) = 18 v polju + 2 vratarja; 10 igralcev na postaji podaje in sprejema ob strani; 3. vratar menja.",
      intervali: "4 × 4 min / 1 min (+ 4 min postavitev)",
      rotacije: "Po vsaki seriji 3 s postaje zamenjajo rdeče, rdeči gredo na postajo. Nadaljevanje vaje 3: rdeči pritiskajo tako, kot so se pravkar naučili – modri ta pritisk izigrajo.",
    },
  },
  {
    id: "rezerva-2027-03-05",
    st: 5,
    cikel: 4,
    vaja: 8,
    sprememba: {
      izvedba: [
        "Na vsakem igrišču 32 × 30 m gol z vratarjem in označeno nevarno območje pred golom.",
        "Modri: 6, 8, krili 7 in 11, 9; rdeči: 3 branilci + vratar; 2 senčna v rumenem. 8 igralcev na postaji zaključevanja.",
        "Trener poda 6, modri izvedejo spust 9, vtek krila za hrbet, vtek 8 in širino nasprotnega krila.",
        "Po vsakem napadu nov začetek pri trenerju; štej prodore v nevarno območje.",
        "Po 2 serijah senčna postaneta aktivna (5 proti 5 + vratar).",
      ],
      naslov: "5 proti 3 + 2 senčna – napad proti bloku (nizka intenzivnost pred generalko)",
      igralci: "2 × (5 proti 3 + 2 senčna + vratar) = 20 v polju + 2 vratarja; 8 igralcev na postaji zaključevanja (podaja s strani in strel na mali gol); 3. vratar menja.",
      intervali: "2 × 4 min / 1 min (+ 2 min postavitev) – dan pred generalko: branilci samo zapirajo, brez kontakta",
      rotacije: "Po 1. seriji 4 s postaje zamenjajo 3 branilce in 1 senčnega.",
      progresija: ["Po generalki: senčna postaneta aktivna (5 proti 5 + vratar)."],
    },
  },
  {
    id: "2027-03-08",
    st: 3,
    cikel: 5,
    vaja: 9,
    sprememba: {
      izvedba: [
        "Na vsaki polovici 32 × 30 m prenosni gol z vratarjem in označen kazenski prostor.",
        "Napad: krilo z žogo, bočni, 8, 9, nasprotno krilo proti 4 branilcem; 5 čakajočih na nasprotnem boku.",
        "Trener poda krilu; bočni in 8 izbereta vtek, 9 in nasprotno krilo napadeta vratnici.",
        "Krilo izbere: podaja za hrbet, povratna podaja na rob ali prodor in strel.",
        "Naslednja akcija z nasprotnega boka; štej kakovostne zaključke.",
      ],
      igralci: "Na vsaki polovici vratar + 14: 5 napadalcev (krilo, bočni, 8, 9, nasprotno krilo) proti 4 branilcem, 5 čakajočih napade naslednjo akcijo z nasprotnega boka. 2 × 15 + 1 vratar v menjavi = 31.",
      intervali: "3 × 4 min / 1 min (+ 3 min postavitev) – teden tekme, krajši volumen",
      rotacije: "Napad izmenično z levega in desnega boka; branilci se zamenjajo s čakajočimi po vsaki seriji.",
      pravila: ["Kakovosten zaključek = nadzorovan strel iz smiselnega položaja.", "Gol po podaji za hrbet ali povratni podaji = 2.", "Branilci: odbit predložek ali osvojena žoga = 1 točka za rdeče (obramba predložka ostane cilj dneva)."],
    },
  },
  {
    id: "2027-03-09",
    st: 4,
    cikel: 6,
    vaja: 10,
    sprememba: {
      izvedba: [
        "Na vsakem igrišču 32 × 30 m 7 + vratar proti 7 + vratar; 3. vratar menja.",
        "Pred intervalom trener rdečim pove način, ki ga pričakujemo 13. 3. (A, B ali C); modri ga ne vedo.",
        "Modri gradijo od vratarja, kapetan v 60 s na glas pove prepoznani način.",
        "Sredi intervala trener rdečim pokaže drug način – modri se morajo prilagoditi.",
        "Po intervalu vprašanje »Kateri način je bil in kaj je delovalo?« – odgovor gre v plan za 13. 3.",
      ],
      naslov: "Vodena igra proti trem načinom branjenja – plan za 13. 3.",
      prostor: "2 igrišči 32 × 30 m, na vsakem 2 gola.",
      igralci: "4 ekipe po 7 = 28 + 3 vratarji: na vsakem igrišču 7 + vratar proti 7 + vratar; 3. vratar menja.",
      intervali: "4 × 4 min / 1 min",
      rotacije: "Vsaka ekipa 2-krat brani kot nasprotnik 13. 3. in 2-krat napada; po vsakem intervalu zamenjaj nasprotnika.",
      potek: [
        "Rdeči igrajo način branjenja, ki ga pričakujemo 13. 3.; trener jim sredi intervala pokaže drug način (A, B ali C).",
        "Modri morajo v 60 s prepoznati način in ga izigrati.",
      ],
      diagram: dVodena7,
    },
  },
];

export function vstaviUcniCikel(treningi: Trening[]) {
  for (const x of VSTAVKI) {
    const t = treningi.find((t) => t.id === x.id);
    const i = t?.vaje.findIndex((v) => v.st === x.st) ?? -1;
    if (!t || i < 0) throw new Error(`Učni cikel: ni vaje ${x.st} v ${x.id}`);
    const stara = t.vaje[i];
    const m = VAJE_CIKEL.find((v) => v.st === x.vaja)!;
    const c = CIKEL_6.find((c) => c.st === x.cikel)!;
    const prej = CIKEL_6.find((c) => c.st === x.cikel - 1);
    const naslov = (x.sprememba.naslov ?? m.naslov).replace(/^T\d · /, "");
    const d = x.sprememba.diagram ?? m.diagram;
    t.vaje[i] = {
      ...m,
      ...x.sprememba,
      st: stara.st,
      zacetek: stara.zacetek,
      konec: stara.konec,
      del: stara.del,
      naslov: `Učni cikel ${x.cikel}/6 · ${naslov}`,
      diagram:
        x.cikel === 2 && d
          ? pomanjsaj(d, 16, 15, "Cikel 2/6: 3 proti 2 v sredini – podaja skozi ena od dveh vratc (16 × 15 m, ena od 4 postaj)")
          : d && { ...d, naslov: d.naslov.replace(/^T\d · /, `Cikel ${x.cikel}/6 · `) },
      poudarki: [
        ...(prej ? [`Preveri rezultat cikla ${prej.st}/6 (${dm(prej.datum)}): ${prej.cilj}`] : []),
        `Problem: ${c.problem}`,
        ...m.poudarki,
      ],
      merila: [...(m.merila ?? []), `Rezultat zapiši – preveri ga ${x.cikel < 6 ? `v ciklu ${x.cikel + 1}/6 (${dm(CIKEL_6.find((k) => k.st === x.cikel + 1)?.datum)})` : "na tekmi 13. 3. (kontrolni list prenosa)"}.`],
      povezavaSTekmo: `${m.povezavaSTekmo} Učni cikel 6 treningov (modul 11), trening ${x.cikel}: ${c.naslov.toLowerCase()}.`,
    };
    if (x.cikel === 5) t.vaje[i].poudarki.push("Rdeči (zadnja linija): kdo napade žogo, kdo varuje prvo in drugo vratnico – cilj dneva je obramba predložka.");
    const kratko = stara.naslov.split(/[:–(]/)[0].trim();
    t.tema = `${t.tema} · učni cikel ${x.cikel}/6`;
    t.kontrolaKakovosti = t.kontrolaKakovosti?.map((k) => ({ ...k, cilj: k.cilj.replace(kratko, `Učni cikel ${x.cikel}/6 (${naslov.split(" – ")[0]})`) }));
  }
}

export const VSTAVKI_CIKEL = VSTAVKI.map((x) => ({ id: x.id, st: x.st, cikel: x.cikel }));
