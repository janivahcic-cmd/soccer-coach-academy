// Vaje v kvadratih – zunanji in notranji igralci (dinamična tehnika v neprekinjenem toku).
// Povzeto s svojimi besedami in z lastnimi skicami; prilagojeno na 28 + 3 (4 kvadrati po 7) in teden U-15.
// Vstavljeno v program priprav na mesta ponovljenih tehničnih vaj; minute in del treninga ostanejo.
import type { Diagram, Trening, Vaja } from "./treningi.ts";

type Nova = Omit<Vaja, "st" | "zacetek" | "konec">;

const VOGALI = { A: { x: 3, y: 3 }, B: { x: 27, y: 3 }, C: { x: 27, y: 27 }, D: { x: 3, y: 27 } };
const N1 = { x: 12, y: 11 }, N2 = { x: 18, y: 19 };

function kvadrat(naslov: string, puscice: Diagram["puscice"], dodatno: Partial<Diagram> = {}, legenda: string[] = []): Diagram {
  return {
    naslov, sirina: 30, visina: 30,
    cone: [{ x: 2, y: 2, s: 26, v: 26, oznaka: "Kvadrat 14 × 14 m (4 enaki kvadrati za 28 igralcev)" }],
    stozci: [{ x: 14, y: 13 }, { x: 16, y: 17 }, ...(dodatno.stozci ?? [])],
    igralci: [
      { ...VOGALI.A, ekipa: "A", oznaka: "A" }, { ...VOGALI.B, ekipa: "A", oznaka: "B" }, { ...VOGALI.C, ekipa: "A", oznaka: "C" }, { ...VOGALI.D, ekipa: "A", oznaka: "D" },
      { ...N1, ekipa: "B", oznaka: "N1" }, { ...N2, ekipa: "B", oznaka: "N2" }, ...(dodatno.igralci ?? []),
    ],
    zoge: [{ x: 3.6, y: 3.6 }, { x: 27.6, y: 27.6 }],
    goli: dodatno.goli,
    puscice,
    legenda: ["Zunanji A–D na vogalih, notranja N1 in N2 ob stožcih (stožec = senca branilca)", "Vaja teče v obe smeri; notranja se zamenjata z zunanjima po 90 s", ...legenda],
  };
}

const D_OSNOVA = kvadrat("Vaja v kvadratu: povratna podaja, podaja drugemu notranjemu, obrat okrog stožca in podaja ven", [
  { od: VOGALI.A, do: N1, vrsta: "podaja", oznaka: "1" }, { od: N1, do: { x: 4, y: 4.5 }, vrsta: "podaja", oznaka: "2 povratna" },
  { od: VOGALI.A, do: N2, vrsta: "podaja", oznaka: "3" }, { od: N2, do: { x: 20, y: 22 }, vrsta: "vodenje", oznaka: "4 obrat" },
  { od: { x: 20, y: 22 }, do: VOGALI.C, vrsta: "podaja", oznaka: "5 ven" },
], {}, ["2. različica: dvojna povratna – A igra povratno z obema notranjima, šele nato obrat in podaja ven"]);

const D_POVEZAVA = kvadrat("Vaja v kvadratu: notranja se povežeta (N1 → N2) pred podajo ven", [
  { od: VOGALI.A, do: N1, vrsta: "podaja", oznaka: "1" }, { od: N1, do: N2, vrsta: "podaja", oznaka: "2 usmerjen dotik" },
  { od: N2, do: { x: 21, y: 21 }, vrsta: "vodenje", oznaka: "3 obrat" }, { od: { x: 21, y: 21 }, do: VOGALI.C, vrsta: "podaja", oznaka: "4" },
  { od: VOGALI.C, do: N2, vrsta: "podaja", oznaka: "nova serija" },
]);

const D_MALI_GOLI = kvadrat("Vaja v kvadratu z malimi vrati: po obratu okrog lutke zaključek ali podaja ven", [
  { od: VOGALI.A, do: N1, vrsta: "podaja", oznaka: "1" }, { od: N1, do: { x: 4, y: 4.5 }, vrsta: "podaja", oznaka: "2" },
  { od: VOGALI.A, do: N2, vrsta: "podaja", oznaka: "3" }, { od: N2, do: { x: 20, y: 22 }, vrsta: "vodenje", oznaka: "obrat" },
  { od: { x: 20, y: 22 }, do: { x: 28, y: 15 }, vrsta: "podaja", oznaka: "zaključek" },
], { goli: [{ x: 28, y: 15, navpicen: true, velikost: 2 }, { x: 15, y: 28, navpicen: false, velikost: 2 }] }, ["Dvoje malih vrat ob robu: zaključek v odprta vrata ali podaja ven, če je pot zaprta"]);

const D_OBRAT_GLAVA = kvadrat("Vaja v kvadratu: usmerjen prvi dotik okrog stožca (noga) in povratna z glavo (met v loku)", [
  { od: VOGALI.A, do: N1, vrsta: "podaja", oznaka: "po tleh → noga" }, { od: N1, do: { x: 16, y: 6 }, vrsta: "vodenje", oznaka: "obrat" },
  { od: { x: 16, y: 6 }, do: VOGALI.B, vrsta: "podaja" },
  { od: VOGALI.D, do: N2, vrsta: "podaja", oznaka: "met v loku → glava" }, { od: N2, do: { x: 4, y: 25.5 }, vrsta: "podaja", oznaka: "povratna z glavo" },
], { stozci: [{ x: 12, y: 7 }, { x: 18, y: 23 }] }, ["Glava: največ 8 udarcev na igralca v vaji (U-15), mehka povratna, ne moč"]);

const SKUPNO = {
  prostor: "4 kvadrati 14 × 14 m na igrišču 65 × 30 m (2 × 2), med kvadrati 3 m.",
  igralci: "4 skupine po 7 = 28: 4 zunanji + 2 notranja + 1 rezerva na vogalu (vstopi po podaji). Vratarji s trenerjem vratarjev; tretji vratar kot zunanji z nogo.",
  zacetniPolozaji: "Zunanji na vogalih z žogo pri A in C, notranja v sredini ob stožcih.",
  oprema: ["16 stožcev za vogale", "8 stožcev ali lutk za sredino", "12 žog", "Ovratnice za notranja"],
  rotacije: "Notranja se zamenjata z dvema zunanjima po 90 s; smer kroženja se menja po vsaki seriji.",
} as const;

const KO_OSNOVA: Nova = {
  ...SKUPNO, del: "glavni",
  naslov: "Vaja v kvadratu: povratna podaja, obrat okrog stožca in podaja ven (osnovni tok → dvojna povratna)",
  cilj: "Kakovost prvega dotika, povratne podaje in tehničnega obrata pod tempom; notranji igralec sprejema z odprtim telesom in poveže igro skozi sredino.",
  kognitivniCilj: "Notranji pogleda čez ramo, preden prejme žogo, in ve, kam bo obrnil.",
  oprema: [...SKUPNO.oprema],
  intervali: "2 × 6 min (1. serija osnovni tok, 2. serija dvojna povratna), 90 s odmora",
  potek: [
    "A poda N1, N1 z enim dotikom vrne povratno podajo A.",
    "A poda mimo N1 drugemu notranjemu N2.",
    "N2 ob stožcu izvede obrat (podplat, notranji ali zunanji del stopala, obrat s petjo za stojno nogo) in poda ven na C.",
    "C takoj začne novo serijo v drugo smer.",
    "2. serija: A igra povratno najprej z N1, nato z N2 – šele tretja podaja gre v obrat in ven.",
  ],
  izvedba: [
    "Trener postavi 4 kvadrate in pokaže tok počasi, brez žoge in nato z žogo.",
    "1. serija (6 min): osnovni tok v obe smeri, obrat se menja po 90 s.",
    "Po 90 s notranja zamenjata z dvema zunanjima.",
    "90 s odmora: trener pove en popravek na kvadrat.",
    "2. serija (6 min): dvojna povratna podaja, zunanji največ 2 dotika.",
  ],
  pravila: ["Povratna z 1 dotikom.", "Obrat vedno okrog stožca – kot bi obšel branilca.", "Žoga po tleh, v noge."],
  poudarki: ["Odpri telo pred sprejemom.", "Prvi dotik stran od stožca, nikoli pod telo.", "Oba notranja stalno v gibanju."],
  napake: [
    { napaka: "Notranji stoji in čaka žogo s hrbtom proti smeri igre.", popravek: "Korak stran od stožca in odprto telo – pokaži, kam boš igral." },
    { napaka: "Povratna podaja je prepočasna ali v napačno nogo.", popravek: "Povratna v nogo, ki je dlje od branilca – trener pokaže na nogo." },
  ],
  merila: ["≥ 80 % povratnih podaj v nogo", "Vsak notranji vsaj 3 različni obrati"],
  principi: ["N1", "N2"],
  progresija: ["Zunanji 1 dotik; obrat izbere trener s klicem."],
  regresija: ["Kvadrat 16 × 16 m, 2 dotika za povratno."],
  abc: { A: "Obrat in podaja ven z 2 dotikoma.", B: "Kot zapisano.", C: "Brez obrata – sprejem in podaja ven." },
  povezavaSTekmo: "Šestica in osmici v 1-4-3-3: povratna podaja na branilca in preboj v naslednjo linijo z obratom.",
  diagram: D_OSNOVA,
};

const KO_POVEZAVA: Nova = {
  ...SKUPNO, del: "glavni",
  naslov: "Vaja v kvadratu: notranja se povežeta (N1 → N2), obrat in podaja ven",
  cilj: "Neposredna povezava dveh veznih igralcev skozi sredino: usmerjen prvi dotik N1 proti N2 in ponujanje N2 pod kotom.",
  kognitivniCilj: "N2 se postavi pod kotom (ne v isto linijo kot N1) in prejme na nogo, ki je dlje.",
  oprema: [...SKUPNO.oprema],
  intervali: "2 × 4 min, 1 min odmora",
  potek: [
    "A poda N1; N1 ne vrne, ampak s prvim dotikom poda drugemu notranjemu N2.",
    "N2 se ponudi pod kotom, sprejme, obrne okrog stožca in poda ven na C.",
    "C začne novo serijo v drugo smer.",
    "Napredek: N1 in N2 izmenjata 2 podaji, preden gre žoga ven.",
  ],
  izvedba: [
    "Trener pokaže tok enkrat počasi.",
    "1. serija 4 min: osnovno, menjava smeri po 2 min.",
    "1 min odmora, menjava notranjih.",
    "2. serija 4 min: N1 1 dotik, izmenjava N1 ↔ N2 pred izhodom.",
  ],
  pravila: ["N1 ne sme vrniti povratne – vedno igra N2.", "N2 nikoli v isti liniji z N1."],
  poudarki: ["Pogled čez ramo pred sprejemom.", "Usmerjen prvi dotik proti soigralcu."],
  napake: [
    { napaka: "N2 stoji za N1 in podaje ni mogoče odigrati.", popravek: "Premik v kot – »Pokaži se pod kotom!«" },
    { napaka: "N1 sprejme pod telo in porabi 3 dotike.", popravek: "Sprejem z notranjim delom proti N2, telo že obrnjeno." },
  ],
  merila: ["≥ 6 povezav N1 → N2 na minuto v kvadratu"],
  principi: ["N2"],
  progresija: ["Pasiven lovec v sredini kvadrata."],
  regresija: ["N1 2 dotika."],
  abc: { A: "Vse z 1 dotikom.", B: "Kot zapisano.", C: "N1 sme 2 dotika." },
  povezavaSTekmo: "Povezava 6 → 8 ali 8 → 8 skozi sredino za preboj vezne linije nasprotnika.",
  diagram: D_POVEZAVA,
};

const KO_MALI_GOLI: Nova = {
  ...SKUPNO, del: "glavni",
  naslov: "Vaja v kvadratu z malimi vrati: obrat okrog lutke in zaključek ali podaja ven (tekmovanje)",
  cilj: "Tehnični obrat pod tempom povezati z odločitvijo: zaključek v odprta mala vrata ali podaja ven, če je pot zaprta.",
  kognitivniCilj: "Igralec po obratu v trenutku presodi: vrata odprta – zaključek, zaprta – podaja ven.",
  prostor: "4 kvadrati 14 × 14 m, ob vsakem kvadratu 2 mala vrata (2 m) na dveh robovih; lutke ali stožci kot senca branilca.",
  oprema: ["8 malih vrat", "8 lutk ali visokih stožcev", "16 stožcev", "16 žog"],
  intervali: "3 serije po 90 s (tekmovanje med notranjima), 45 s odmora",
  potek: [
    "Tok kot pri osnovni vaji: A → N1 → povratna → A → N2.",
    "N2 obrne okrog lutke in zaključi v mala vrata, ki jih pokaže trener (ali v odprta vrata, če je eno zaprto s stožcem).",
    "Če trener zapre obe vrata (dvignjena roka), N2 poda ven na C.",
    "Šteje se zadetke notranjih v 90 s; nato menjava notranjih.",
  ],
  izvedba: [
    "Trener postavi mala vrata ob dveh robovih vsakega kvadrata.",
    "Prvi krog 90 s brez tekmovanja – ritem in čist obrat.",
    "Drugi in tretji krog: zadetki se štejejo, trener z roko zapira vrata.",
    "Po vsakem krogu menjava notranjih (45 s).",
  ],
  pravila: ["Zaključek z notranjim delom, placirano.", "Brez obrata ni zaključka.", "Zaprta vrata = podaja ven."],
  poudarki: ["Obrat ostane čist – ne hiti zaradi gola.", "Kratek pogled na vrata pred zaključkom."],
  napake: [
    { napaka: "Igralec preskoči obrat in strelja takoj.", popravek: "Zadetek brez obrata ne šteje; trener pokaže obrat še enkrat." },
    { napaka: "Strel na silo mimo vrat.", popravek: "Placiran strel z notranjim delom, 2 m vrata so dovolj blizu." },
  ],
  merila: ["≥ 50 % zaključkov v vrata", "Pravilna odločitev (zaključek ali podaja) ≥ 80 %"],
  principi: ["N3"],
  progresija: ["Pasiven branilec pred malimi vrati."],
  regresija: ["Brez zapiranja vrat – vedno zaključek."],
  abc: { A: "Zaključek s slabšo nogo.", B: "Kot zapisano.", C: "Vrata vedno odprta." },
  povezavaSTekmo: "Osmici in napadalec na robu kazenskega prostora: obrat v sredini in nato zaključek ali zadnja podaja.",
  diagram: D_MALI_GOLI,
};

const KO_OBRAT_GLAVA: Nova = {
  ...SKUPNO, del: "glavni",
  naslov: "Vaja v kvadratu: usmerjen prvi dotik okrog stožca in povratna z glavo (noga + glava)",
  cilj: "Usmerjen prvi dotik stran od sence branilca in prilagodljiv prevzem: žoga po tleh – noga, žoga v loku – glava (povratna, usmeritev).",
  kognitivniCilj: "Notranji pred prevzemom prebere let žoge in prilagodi telo (noga ali glava).",
  oprema: [...SKUPNO.oprema, "Mehkejše žoge za glavo (po potrebi)"],
  intervali: "1. del 2 × 4 min usmerjen dotik z nogo · 2. del 2 × 3 min noga + glava; 1 min odmora",
  potek: [
    "1. del: zunanji poda po tleh, notranji že s prvim dotikom obrne okrog stožca v smer, ki jo kliče trener, in poda naslednjemu zunanjemu.",
    "2. del: zunanji izmenično podaja po tleh ali vrže žogo v loku; notranji odigra po tleh z nogo, žogo v loku vrne z glavo (povratna) ali usmeri na drugega zunanjega.",
    "Obe smeri kroženja, menjava notranjih po 90 s.",
    "Glava: največ 8 udarcev na igralca v vaji.",
  ],
  izvedba: [
    "Trener pokaže usmerjen dotik okrog stožca na obe strani.",
    "1. del: 2 × 4 min, trener kliče smer obrata (»levo«, »desno«).",
    "1 min odmora; trener pokaže udarec s čelom, oči odprte.",
    "2. del: 2 × 3 min noga + glava; vsak notranji prešteje udarce z glavo (do 8).",
    "Na koncu vsak pove, katero smer obrata je izvedel slabše.",
  ],
  pravila: ["Prvi dotik okrog stožca, nikoli pod telo.", "Glava s čelom, mehka povratna.", "Največ 8 udarcev z glavo na igralca."],
  poudarki: ["Pogled čez ramo pred sprejemom.", "Pri glavi gib iz trupa, ne samo z vratom."],
  napake: [
    { napaka: "Prvi dotik pod telo, igralec potrebuje 3 dotike.", popravek: "Sprejem z zunanjim ali notranjim delom stran od stožca v smer klica." },
    { napaka: "Udarec z glavo s temenom, zaprte oči.", popravek: "Met v loku z manjše razdalje; čelo na žogo, oči odprte." },
  ],
  merila: ["Obrat v obe smeri brez izgube žoge ≥ 80 %", "Udarci z glavo ≤ 8 na igralca"],
  principi: ["N1"],
  progresija: ["Klic smeri šele, ko je žoga na poti."],
  regresija: ["Samo noga (brez glave) za igralce v hitri rasti."],
  abc: { A: "Klic smeri pozno, 1 dotik.", B: "Kot zapisano.", C: "Brez glave, 2 dotika." },
  povezavaSTekmo: "Sprejem z obratom proč od branilca med linijami in prevzem druge žoge z glavo (vezni, napadalec).",
  diagram: D_OBRAT_GLAVA,
};

const VSTAVKI: { id: string; st: number; prej: string; vaja: Nova }[] = [
  { id: "2027-01-12", st: 3, prej: "Sprejem skozi vratca", vaja: { ...KO_OSNOVA, intervali: "2 × 8 min (1. serija osnovni tok, 2. serija dvojna povratna), 2 min odmora" } },
  { id: "2027-01-28", st: 5, prej: "Zaključek po kombinaciji", vaja: KO_POVEZAVA },
  { id: "2027-02-11", st: 5, prej: "Zaključek po zidu", vaja: KO_MALI_GOLI },
  { id: "2027-02-16", st: 2, prej: "tehnične postaje", vaja: KO_OBRAT_GLAVA },
];

export function vstaviVajeKvadrat(treningi: Trening[]) {
  for (const x of VSTAVKI) {
    const t = treningi.find((k) => k.id === x.id);
    const i = t?.vaje.findIndex((v) => v.st === x.st) ?? -1;
    if (!t || i < 0) throw new Error(`Kvadrat: ni vaje ${x.st} v ${x.id}`);
    const stara = t.vaje[i];
    if (!stara.naslov.includes(x.prej)) throw new Error(`Kvadrat: ${x.id} vaja ${x.st} je »${stara.naslov}«, pričakovano »${x.prej}«`);
    const diagram = structuredClone(x.vaja.diagram!);
    diagram.naslov = `Vaja ${stara.st}: ${diagram.naslov}`;
    t.vaje[i] = { ...x.vaja, diagram, st: stara.st, zacetek: stara.zacetek, konec: stara.konec, del: stara.del ?? "glavni" } as Vaja;
    t.posebnosti = [...(t.posebnosti ?? []), `Vaja ${stara.st} je vaja v kvadratu (zunanji in notranji igralci) – prej »${stara.naslov}«.`];
  }
}
