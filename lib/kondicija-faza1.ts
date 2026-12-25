// 1. del priprav (T1–T5, 11. 1.–14. 2. 2027): specifična kondicijska priprava z žogo.
// Po kondicijskem priročniku za 1. fazo pripravljalnega obdobja:
// – vzdržljivost postopno: 145–160 → 155–170 → 160–175 → (konec faze) 165–180 utripov/min;
// – moč po vrstnem redu: osnovna (OM, ~50 %) → repetitivna (RM, ~30 %) → eksplozivna (EM, ~20 %, šele proti koncu faze);
// – hitrost od 2. tedna: malo šprintov, malo serij, dolg odmor; nato 1–2 na teden z več šprinti in krajšim odmorom;
// – koordinacija vedno pred hitrostjo in močjo; v odmorih raztezanje; ideje igre že v igralnih oblikah.
// Vse vsebine so z žogo. Zamenja kondicijsko vajo v vsakem treningu T1–T5 (isti časovni okvir).
// Brez imen igralcev.
import type { Diagram, Trening, Vaja } from "./treningi.ts";
import { D_OBHOD_ZOGA } from "./teden-t1.ts";

export const ID_KONDICIJA_FAZA1 = "kondicija-faza1";

/** Kondicijski načrt: [dan, id treninga, teden, utrip, metoda, kondicija z žogo, moč, hitrost] */
export const NACRT_FAZA1: [string, string, string, string, string, string, string, string][] = [
  ["Pon 11. 1.", "2027-01-11", "T1", "145–160", "variabilna + kontinuirana", "Fartlek z vodenjem, koordinacijski poligon, igralna oblika 7 : 7 na troje vrat 2 × 11 min", "OM: 8 postaj, 2 obhoda 30/30", "—"],
  ["Tor 12. 1.", "2027-01-12", "T1", "145–160", "kontinuirana igralna oblika", "Posest 6v6 + 2 (osnovna vzdržljivost skozi igro)", "—", "—"],
  ["Čet 14. 1.", "2027-01-14", "T1", "145–160", "—", "Testne postaje (šprint, vodenje, CMJ), igra 6v6 + 2", "OM: 8 postaj, 1 obhod 30/30", "samo test"],
  ["Sob 16. 1.", "2027-01-16-b", "T1", "test, nato 145–160", "test 30-15 IFT", "Rondo 5v2, igra 7v7 z vratarji 2 × 12 min", "—", "—"],
  ["Pon 18. 1.", "2027-01-18", "T2", "155–170", "—", "Igra 7v7 (tretji igralec)", "OM + RM: 8 postaj, 35/35", "—"],
  ["Tor 19. 1.", "2027-01-19", "T2", "155–170", "variabilna", "Kontinuirani poligon z žogo 2 × 7 min (vodenje, odbojna podaja, dolga podaja)", "—", "—"],
  ["Čet 21. 1.", "2027-01-21", "T2", "—", "hitrost (1. trening)", "Prehodi 3v2, rondo", "—", "2 × 4 × 15 m z žogo, odmor 75 s (popoln)"],
  ["Sob 23. 1.", "2027-01-23", "T2", "160–175", "igra", "Interni turnir 4 ekip po 7", "—", "—"],
  ["Pon 25. 1.", "2027-01-25", "T3", "160–175", "—", "Gor – nazaj – skozi s protipritiskom", "RM: 8 postaj, 40/40, hitrejše ponovitve", "—"],
  ["Tor 26. 1.", "2027-01-26", "T3", "170–180", "ponavljalna (prvič)", "4 : 4 na 4 mala vrata 2 × 3,5 min / 2 min", "—", "—"],
  ["Čet 28. 1.", "2027-01-28", "T3", "—", "hitrost", "Prehodi 3v2 → 4v3, predložek", "—", "3 × 4 × 15 m z žogo, odmor 60 s"],
  ["Pon 1. 2.", "2027-02-01", "T4", "160–175", "—", "Moštvo v obrambi 10 : 10 + 2", "RM + začetek EM: 40/40", "—"],
  ["Tor 2. 2.", "2027-02-02", "T4", "170–180", "ponavljalna", "3 + 3 : 3 posest 2 × 4 min / 2 min", "—", "—"],
  ["Čet 4. 2.", "2027-02-04", "T4", "—", "hitrost", "Osvoji in zaključi 4v4 → 4v2", "—", "3 × 5 × 15–20 m z zaključkom, odmor 45 s"],
  ["Sob 6. 2.", "2027-02-06", "T4", "160–175", "igra", "Interni turnir z visokim pritiskom", "—", "—"],
  ["Pon 8. 2.", "2027-02-08", "T5", "165–180", "—", "Izmenjava zunaj–notri", "RM + EM: 45/45 (največji volumen)", "—"],
  ["Tor 9. 2.", "2027-02-09", "T5", "> 175 (kratko)", "specialna (prehod v 2. fazo)", "1 + 1 : 1 v omejenem prostoru 3 × 2 min / 2 min", "—", "—"],
  ["Čet 11. 2.", "2027-02-11", "T5", "—", "hitrost", "Osvoji in zaključi 4v3, predložek", "—", "3 × 5 × 20 m z zaključkom, odmor 40 s"],
];

export const OPOMBE_FAZA1 = [
  "Utrip igralci merijo sami takoj po seriji: 15 s na vratu × 4. Nad zgornjo mejo cone = upočasni, pod spodnjo = dodaj tempo.",
  "Prvi teden brez dvobojev s telesnim stikom in brez šprintov (razen testa); od 2. tedna en trening hitrosti, od 3. tedna dva.",
  "Moč: T1 osnovna (OM), T2 OM + repetitivna (RM), T3 RM, T4–T5 RM + eksplozivna (EM). Razmerje v fazi ≈ 50 : 30 : 20.",
  "Ponavljalna metoda (170–180, 3–5 min dela, 2–3 min odmora) prvič v T3, intervalna (nad 180, kratko) šele v 2. fazi.",
  "Igralci v hitri rasti: pri skokih in eksplozivni moči polovica ponovitev, enak čas dela; pri hitrosti ena serija manj.",
  "Vratarji delajo isto moč in koordinacijo s trenerjem vratarjev (padci na stran ≤ 10 na vajo), pri igralnih oblikah v golih.",
];

const brez = { principi: [] as string[], progresija: [] as string[], regresija: [] as string[] };

// ── Diagrami ──
const D_KROG_ZOGA: Diagram = {
  naslov: "Kontinuirani poligon z žogo – 4 skupine po 7 na krogu 60 × 26 m",
  sirina: 65, visina: 30,
  cone: [{ x: 3, y: 2, s: 59, v: 26, oznaka: "Krog (v smeri urinega kazalca)" }],
  stozci: [{ x: 8, y: 6 }, { x: 11, y: 6 }, { x: 14, y: 6 }, { x: 17, y: 6 }, { x: 30, y: 4 }, { x: 34, y: 4 }, { x: 57, y: 8 }, { x: 57, y: 22 }, { x: 32, y: 26 }, { x: 8, y: 24 }],
  igralci: [
    { x: 5, y: 6, ekipa: "A" }, { x: 32, y: 8, ekipa: "B", oznaka: "O" }, { x: 46, y: 6, ekipa: "A" }, { x: 57, y: 15, ekipa: "B", oznaka: "D" },
    { x: 40, y: 24, ekipa: "A" }, { x: 12, y: 24, ekipa: "A" },
  ],
  zoge: [{ x: 6, y: 6.6 }, { x: 47, y: 6.6 }],
  puscice: [
    { od: { x: 6, y: 6 }, do: { x: 18, y: 6 }, vrsta: "vodenje", oznaka: "slalom 15 m" },
    { od: { x: 20, y: 6 }, do: { x: 32, y: 8 }, vrsta: "podaja", oznaka: "odbojna" },
    { od: { x: 32, y: 8 }, do: { x: 38, y: 5 }, vrsta: "podaja" },
    { od: { x: 38, y: 5 }, do: { x: 54, y: 6 }, vrsta: "vodenje", oznaka: "srednje hitro 20 m" },
    { od: { x: 55, y: 8 }, do: { x: 57, y: 15 }, vrsta: "podaja", oznaka: "dolga 25 m" },
    { od: { x: 55, y: 22 }, do: { x: 10, y: 24 }, vrsta: "tek", oznaka: "lahkotno + nizki poskoki" },
  ],
  legenda: ["O = odbojni igralec, D = sprejemnik dolge podaje (menjava po 1 min)", "Ves krog brez ustavljanja; 4 skupine začnejo na 4 mestih kroga", "Cilj 155–170 utripov/min"],
};

const D_44_MALA: Diagram = {
  naslov: "4 : 4 na 4 mala vrata – 3 polja 15 × 14 m (ponavljalna metoda)",
  sirina: 65, visina: 30,
  cone: [
    { x: 1, y: 1, s: 15, v: 14, oznaka: "4 : 4" }, { x: 17, y: 1, s: 15, v: 14, oznaka: "4 : 4" }, { x: 33, y: 1, s: 15, v: 14, oznaka: "4 : 4" },
    { x: 1, y: 17, s: 47, v: 12, oznaka: "Menjave (4) + odmor: hoja, raztezanje" },
    { x: 50, y: 1, s: 14, v: 28, oznaka: "Vratarji", poudarjena: true },
  ],
  goli: [{ x: 1.5, y: 4, navpicen: true, velikost: 2 }, { x: 1.5, y: 12, navpicen: true, velikost: 2 }, { x: 15.5, y: 4, navpicen: true, velikost: 2 }, { x: 15.5, y: 12, navpicen: true, velikost: 2 }],
  igralci: [
    { x: 5, y: 5, ekipa: "A" }, { x: 5, y: 11, ekipa: "A" }, { x: 9, y: 8, ekipa: "A" }, { x: 12, y: 3, ekipa: "A" },
    { x: 7, y: 8, ekipa: "B" }, { x: 11, y: 6, ekipa: "B" }, { x: 11, y: 11, ekipa: "B" }, { x: 13, y: 9, ekipa: "B" },
    { x: 56, y: 10, ekipa: "GK" }, { x: 56, y: 20, ekipa: "GK" },
  ],
  zoge: [{ x: 9.6, y: 8.6 }],
  puscice: [{ od: { x: 9, y: 8 }, do: { x: 12, y: 3 }, vrsta: "podaja" }, { od: { x: 12, y: 3 }, do: { x: 15, y: 4 }, vrsta: "vodenje", oznaka: "gol" }],
  legenda: ["28 igralcev = 3 polja v igri (24) + 4 menjave – menjava po seriji", "Trener ob vsakem polju z rezervnimi žogami", "Serija 3,5 min, 2 min odmora (hoja, raztezanje)"],
};

const D_333: Diagram = {
  naslov: "3 + 3 : 3 – posest s prostimi igralci na robu, 2 polja 25 × 20 m",
  sirina: 65, visina: 30,
  cone: [{ x: 2, y: 5, s: 25, v: 20, oznaka: "Polje 1" }, { x: 31, y: 5, s: 25, v: 20, oznaka: "Polje 2" }, { x: 58, y: 2, s: 6, v: 26, oznaka: "GK", poudarjena: true }],
  igralci: [
    { x: 8, y: 11, ekipa: "A" }, { x: 20, y: 12, ekipa: "A" }, { x: 14, y: 20, ekipa: "A" },
    { x: 11, y: 15, ekipa: "B" }, { x: 17, y: 16, ekipa: "B" }, { x: 15, y: 10, ekipa: "B" },
    { x: 2, y: 14, ekipa: "N" }, { x: 27, y: 16, ekipa: "N" }, { x: 14, y: 5, ekipa: "N" },
    { x: 61, y: 10, ekipa: "GK" }, { x: 61, y: 20, ekipa: "GK" },
  ],
  zoge: [{ x: 8.6, y: 11.6 }],
  puscice: [
    { od: { x: 8, y: 11 }, do: { x: 2, y: 14 }, vrsta: "podaja" }, { od: { x: 2, y: 14 }, do: { x: 20, y: 12 }, vrsta: "podaja" },
    { od: { x: 14, y: 5 }, do: { x: 24, y: 5 }, vrsta: "tek", oznaka: "menjava strani" },
  ],
  legenda: ["Notranji 3 : 3, zunanji 3 prosti igralci hitro menjajo stran (neprekinjeno odkrivanje)", "Po vsaki seriji trojke zamenjajo vloge (notri ↔ zunaj)", "Rezervne žoge ob vseh straneh"],
};

const D_111: Diagram = {
  naslov: "1 + 1 : 1 – 7 polj 12 × 8 m (specialna vzdržljivost)",
  sirina: 65, visina: 30,
  cone: [
    { x: 1, y: 2, s: 12, v: 8, oznaka: "1" }, { x: 15, y: 2, s: 12, v: 8, oznaka: "2" }, { x: 29, y: 2, s: 12, v: 8, oznaka: "3" }, { x: 43, y: 2, s: 12, v: 8, oznaka: "4" },
    { x: 1, y: 14, s: 12, v: 8, oznaka: "5" }, { x: 15, y: 14, s: 12, v: 8, oznaka: "6" }, { x: 29, y: 14, s: 12, v: 8, oznaka: "7" },
    { x: 45, y: 14, s: 19, v: 14, oznaka: "Vratarji", poudarjena: true },
  ],
  igralci: [{ x: 4, y: 5, ekipa: "A" }, { x: 8, y: 7, ekipa: "B" }, { x: 13, y: 6, ekipa: "N", oznaka: "+1" }, { x: 1, y: 6, ekipa: "A", oznaka: "4." }, { x: 52, y: 20, ekipa: "GK" }, { x: 58, y: 24, ekipa: "GK" }],
  zoge: [{ x: 4.6, y: 5.6 }, { x: 13, y: 9.5 }],
  puscice: [{ od: { x: 4, y: 5 }, do: { x: 13, y: 6 }, vrsta: "podaja", oznaka: "s +1" }, { od: { x: 13, y: 6 }, do: { x: 10, y: 3 }, vrsta: "podaja" }],
  legenda: ["V vsakem polju 4 igralci: napadalec + prosti igralec (+1) proti branilcu, četrti počiva in podaja rezervne žoge", "Serija 2 min, nato menjava vlog", "Odvzem stoje, brez drsnih startov"],
};

const D_HITROST: Diagram = {
  naslov: "Hitrost z žogo – 4 proge po 20 m, 2 gola z vratarji",
  sirina: 65, visina: 30,
  cone: [
    { x: 2, y: 2, s: 12, v: 26, oznaka: "Koordinacija (lestve, ovire)" },
    ...[3, 9.5, 16, 22.5].map((y, i) => ({ x: 18, y, s: 30, v: 5, oznaka: `Proga ${i + 1}` })),
  ],
  goli: [{ x: 63, y: 9, navpicen: true, velikost: 5 }, { x: 63, y: 22, navpicen: true, velikost: 5 }],
  stozci: [3, 9.5, 16, 22.5].flatMap((y) => [{ x: 18, y: y + 2.5 }, { x: 23, y: y + 2.5 }, { x: 38, y: y + 2.5 }]),
  igralci: [
    { x: 16, y: 5.5, ekipa: "A" }, { x: 16, y: 12, ekipa: "A" }, { x: 16, y: 18.5, ekipa: "A" }, { x: 16, y: 25, ekipa: "A" },
    { x: 62, y: 9, ekipa: "GK" }, { x: 62, y: 22, ekipa: "GK" }, { x: 30, y: 1, ekipa: "N", oznaka: "T" },
  ],
  zoge: [{ x: 17, y: 6.2 }, { x: 17, y: 12.7 }],
  puscice: [
    { od: { x: 16, y: 5.5 }, do: { x: 23, y: 5.5 }, vrsta: "vodenje", oznaka: "5 m" },
    { od: { x: 23, y: 5.5 }, do: { x: 38, y: 5.5 }, vrsta: "vodenje", oznaka: "šprint z žogo" },
    { od: { x: 39, y: 5.5 }, do: { x: 62, y: 8.5 }, vrsta: "podaja", oznaka: "zaključek" },
    { od: { x: 16, y: 25 }, do: { x: 38, y: 25 }, vrsta: "tek" },
  ],
  legenda: ["Start na znak trenerja (zvok, barva, smer) iz različnih položajev", "Prve 5 m vodenje za ritem, nato šprint z žogo; od T4 zaključek na gol", "Odmor: žongliranje ali podaje v paru (aktiven, ne pa naporen)"],
};

// ── Postaje moči po vrsti moči ──
const POSTAJE: Record<"OM" | "OMRM" | "RM" | "RMEM", string[]> = {
  OM: [
    "P1 noge: sonožni poskoki čez 6 nizkih ovir (15–20 cm), pred vsako 2 vmesna poskoka; na koncu sprejem podaje partnerja.",
    "P2 hrbet: leža na trebuhu, dvig rok in prsi z žogo v iztegnjenih rokah; partner kotali žogo, vadeči jo ujame in vrne.",
    "P3 trebuh: dvig trupa, kolena 90°, partner drži stopala; na vrhu lovljenje in vračanje žoge z rokami nad glavo.",
    "P4 noge in ramena: sonožni skoki iz polčepa naprej in gor z medicinko 2 kg (od prsi nad glavo), 10 m, nazaj hoja.",
    "P5 stranske trebušne: sed, stopala drži partner, zasuki trupa z žogo – dotik tal levo in desno.",
    "P6 noge: enonožni poskoki cik-cak čez 3 ležeče stožce levo + 3 desno; na koncu podaja s prvim dotikom.",
    "P7 roke in ramena: sklece s široko oporo, ena roka na žogi, po vsaki skleci žoga v drugo roko.",
    "P8 zadnja loža: leža na hrbtu, peti na žogi – dvig bokov in privlek žoge; boki ves čas nad tlemi.",
  ],
  OMRM: [
    "P1 noge: sonožni poskoki čez 6 nizkih ovir brez vmesnih poskokov (tekoči ritem), na koncu podaja s prvim dotikom.",
    "P2 hrbet: »plavanje« leže na trebuhu z žogo – žoga iz rok v roke za glavo in pred glavo, noge dvignjene.",
    "P3 trebuh: dvig trupa z metom žoge partnerju na vrhu (3 m), lovljenje in spust – tekoče.",
    "P4 noge: počep z žogo nad glavo → izstop v izpadni korak naprej, izmenično levo/desno (lastna teža).",
    "P5 trup: opora na podlakteh, partner kotali žogo pod telesom – vadeči jo z eno roko vrne (izmenično).",
    "P6 noge: enonožni poskoki naprej 5 m in nazaj, na koncu sprejem in podaja z isto nogo (izmenično noge).",
    "P7 roke: sklece z obema rokama na žogi (kolena po potrebi), med ponovitvami žoga ostane pod prsmi.",
    "P8 zadnja loža: most na eni nogi s peto na žogi – dvig bokov, 10 ponovitev L, nato D.",
  ],
  RM: [
    "P1 noge: sonožni preskoki ovir naprej-nazaj (2 naprej, 1 nazaj) – hitre ponovitve, kratki stiki s tlemi.",
    "P2 hrbet: leža na trebuhu, met žoge partnerju iz dviga (z obema rokama izpred glave), lovljenje – hitro.",
    "P3 trebuh: »škarje« leže na hrbtu z žogo med gležnji – dvig nog do 90° in spust do 10 cm od tal.",
    "P4 noge in ramena: skoki iz polčepa z medicinko 2 kg in metom naprej ob doskoku (partner pobere), 8 m.",
    "P5 trup: stranska opora s podajo – zgornja roka kotali žogo partnerju in jo sprejme nazaj.",
    "P6 noge: bočni enonožni odrivi (»drsalec«) čez 3 stožce, po 3. stožcu sprejem in podaja s prvim dotikom.",
    "P7 roke: sklece z menjavo rok na žogi (žoga se kotali pod telesom od roke do roke).",
    "P8 zadnja loža: dvig bokov s petama na žogi in privlek žoge, hitro gor, počasi dol.",
  ],
  RMEM: [
    "P1 noge (EM): sonožni preskoki 5 ovir 30 cm z najkrajšim stikom s tlemi, po zadnji oviri šprint 5 m z žogo.",
    "P2 hrbet: leža na trebuhu, met žoge partnerju iz dviga, takoj nazaj v dvig (hitro).",
    "P3 trebuh: dvig trupa z metom medicinke 2 kg partnerju na vrhu (kot met outa), lovljenje.",
    "P4 noge (EM): globok polčep → sonožni skok gor z dotikom žoge, ki jo partner drži nad glavo (2 m), mehak doskok.",
    "P5 trup: opora na podlakteh, menjava v stransko oporo z žogo v zgornji roki – izmenično.",
    "P6 noge (EM): enonožni skoki čez 3 nizke ovire (L in D), po skokih udarec po žogi v mala vrata 8 m.",
    "P7 roke in ramena: met medicinke 2 kg iz kleka nad glavo naprej (kot met outa), partner vrača po tleh.",
    "P8 zadnja loža: nordijski upogib s partnerjem – počasen spust, 4–6 ponovitev, nato most z žogo do konca časa.",
  ],
};

function moc(tip: keyof typeof POSTAJE, delo: number, oznaka: string, teden: string, opis: string): Omit<Vaja, "st" | "zacetek" | "konec"> {
  const ime = { OM: "osnovna moč", OMRM: "osnovna + repetitivna moč", RM: "repetitivna moč", RMEM: "repetitivna + eksplozivna moč" }[tip];
  const obhod = Math.round((8 * (2 * delo + 15)) / 60);
  return {
    del: "glavni",
    naslov: `Moč z žogo – ${ime} (obhodna vadba v parih, ${oznaka})`,
    cilj: `${opis} Metoda ponavljajočih naprezanj: ${delo} s dela, ${delo} s odmora z raztezanjem obremenjene mišice (partner pomaga).`,
    kognitivniCilj: "Igralec nadzira gib in tempo: tekoče, brez ustavljanja v skrajnih legah; ve, katero mišico krepi in kako jo raztegne.",
    prostor: "8 postaj (14 × 13 m) v dveh vrstah na igrišču 65 × 30 m.",
    igralci: "14 parov = 28: postaje 1–6 po 2 para, 7 in 8 po 1 par. Vratarji isti program pri trenerju vratarjev (brez medicinke).",
    zacetniPolozaji: "Vsak par na svoji postaji, A vadi, B pomaga (drži stopala, podaja žogo).",
    oprema: ["12 ovir (15–30 cm)", "8 stožcev", "4 medicinke 2 kg", "14 žog", "2 mala vrata", "Štoparica"],
    intervali: `1 obhod × 8 postaj × (${delo} s A + ${delo} s B), prehod 15 s (≈ ${obhod} min) + razlaga in raztezanje`,
    rotacije: `A ${delo} s, B ${delo} s; prehod v smeri urinega kazalca.`,
    potek: POSTAJE[tip],
    izvedba: [
      "Trener pokaže 8 postaj (2 min) – pri novih postajah pokaže pravilno držo.",
      `Pisk: A vadi ${delo} s, B pomaga; pisk: zamenjata, A se razteza in nato pomaga.`,
      "Po vsaki postaji 15 s prehoda na naslednjo postajo v smeri urinega kazalca.",
      "Po obhodu 3–4 min raztezanja (stegna, zadnja loža, kolk, hrbet) in podaje v hoji.",
      "Vsak pove trenerju ponovitve na P3 in P7 (primerjava s prejšnjim tednom).",
    ],
    pravila: ["Brez ustavljanja v skrajnih legah.", "Pravilna drža pred številom ponovitev.", "Doskok mehko, kolena nad prsti."],
    poudarki: ["Trup napet pri vsaki postaji.", "Izdih pri naporu.", tip === "RMEM" ? "Pri eksplozivnih postajah kakovost pred številom: vsak skok najvišji, ko utrujenost zniža kakovost – stop." : "Ritem enakomeren od prve do zadnje sekunde."],
    napake: [
      { napaka: "Pri skokih trd doskok na pete, kolena gredo noter.", popravek: "Tih doskok na prednji del stopala, kolena nad prsti; manj višine, več nadzora." },
      { napaka: "Pomočnik stoji in ne razteza obremenjene mišice.", popravek: "Odmor je aktiven: 15 s raztezanja, nato pomoč partnerju." },
    ],
    merila: ["Vsaka številka opravi vseh 8 postaj", "Ponovitve P3 in P7 zapisane", "Nobene postaje brez pravilne drže"],
    ...brez,
    progresija: [teden === "T5" ? "2. faza: eksplozivna moč v povezavi s hitrostjo." : "Naslednji teden +5 s dela ali težja različica postaj."],
    regresija: [`${delo - 5} s dela; igralci v hitri rasti polovica skokov.`],
    abc: { A: `${delo + 5} s dela, medicinka 3 kg (po vrhu rasti).`, B: `${delo} s dela.`, C: `${delo - 5} s dela, skoki polovica ponovitev.` },
    povezavaSTekmo: "Moč nog in trupa je podlaga za starte, skoke, dvoboje in zaščito pred poškodbami.",
    diagram: { ...D_OBHOD_ZOGA, naslov: `Moč z žogo – ${ime}, 8 postaj v parih (${delo}/${delo})` },
  };
}

function hitrost(serije: number, pon: number, razdalja: string, odmor: string, medSerijama: string, zakljucek: boolean, teden: string): Omit<Vaja, "st" | "zacetek" | "konec"> {
  return {
    del: "glavni",
    naslov: `Hitrost z žogo: ${serije} × ${pon} × ${razdalja}${zakljucek ? " z zaključkom na gol" : ""} (koordinacija pred hitrostjo)`,
    cilj: `Razvijati hitrost reakcije, starta in hitrost z žogo po koordinacijski pripravi. ${teden === "T2" ? "Prvi trening hitrosti: malo šprintov, malo serij, popoln odmor." : "Postopno več šprintov v seriji in krajši odmor."}`,
    kognitivniCilj: "Igralec se odzove na znak (zvok, barva, smer) in pri polni hitrosti ohrani žogo blizu noge.",
    prostor: "Levi del 14 × 26 m koordinacija; 4 proge po 30 × 5 m; ob koncu prog 2 gola 5 × 2 m z vratarjema.",
    igralci: "4 kolone po 7 = 28 igralcev, 2 vratarja v golih, tretji s trenerjem vratarjev (menja po seriji).",
    zacetniPolozaji: "Kolone na začetku prog, vsak z žogo; trener ob progah daje znak.",
    oprema: ["4 lestve ali 20 klobučkov", "8 nizkih ovir", "12 stožcev", "28 žog", "2 gola 5 × 2 m"],
    intervali: `Koordinacija 4–5 min · ${serije} serije × ${pon} ponovitev, odmor ${odmor} med ponovitvami, ${medSerijama} med serijami`,
    rotacije: "Kolone zamenjajo progo po vsaki seriji (različen start).",
    potek: [
      "Koordinacija (4–5 min): lestev (1 dotik, 2 dotika, bočno), nizke ovire z vmesnim poskokom, nato vodenje skozi stožce.",
      "Serija 1 – start iz stoje na zvok; serija 2 – start iz sedenja ali leže na trebuhu; serija 3 – start po obratu za 180° na barvo, ki jo pokaže trener.",
      `Ponovitev: 5 m vodenja za ritem, nato šprint z žogo do konca razdalje (${razdalja})${zakljucek ? " in zaključek na gol z vratarjem" : ", ustavitev s podplatom in vodenje nazaj ob progi"}.`,
      `Odmor ${odmor} aktiven in zabaven: žongliranje ali podaje v paru ob progi.`,
    ],
    izvedba: [
      "Trener postavi proge in pokaže koordinacijski del – vsi ga opravijo 2-krat.",
      "Prvi v koloni čaka na znak; ob znaku start, 5 m vodenja, šprint z žogo.",
      zakljucek ? "Po šprintu udarec na gol s prvim ali drugim dotikom; vratar vrže žogo nazaj na stran." : "Na koncu ustavitev s podplatom, vodenje nazaj ob progi, ne po progi.",
      `Naslednji v koloni začne po ${odmor}; trener šteje ponovitve.`,
      `Po vsaki seriji ${medSerijama} odmora (hoja, raztezanje mečnih mišic in kolka), kolone zamenjajo progo.`,
    ],
    pravila: ["Vsak šprint z največjo hitrostjo – če hitrost pade, serija se konča.", "Žoga pri šprintu največ 1 m od noge.", "Brez tekmovanja pri utrujenosti – kakovost pred številom."],
    poudarki: ["Prvi koraki kratki in hitri, telo nagnjeno naprej.", "Dotik žoge z zunanjim delom ali vrhnjim delom stopala v teku.", "Pogled dvignjen pred zaključkom."],
    napake: [
      { napaka: "Žoga uide predaleč, igralec jo lovi z dolgimi koraki.", popravek: "Dotik na vsak 2.–3. korak, na začetku 80 % hitrosti in nato stopnjuj." },
      { napaka: "Kratek odmor, igralci tečejo utrujeni – to ni več hitrost.", popravek: "Trener drži odmor s štoparico; kdor je zadihan, počaka eno ponovitev." },
    ],
    merila: [`${serije * pon} šprintov na igralca brez padca hitrosti`, zakljucek ? "≥ 50 % zaključkov v okvir gola" : "Žoga pod nadzorom pri ≥ 80 % šprintov"],
    principi: [],
    progresija: ["Naslednji teden +1 ponovitev v seriji ali krajši odmor."],
    regresija: ["Ena serija manj; igralci v hitri rasti brez starta iz leže."],
    abc: { A: "Start po obratu in zaključek s slabšo nogo.", B: "Kot zapisano.", C: "Ena serija manj, razdalja 10 m." },
    povezavaSTekmo: "Hitri prodori z žogo in prehodi v napad – start na znak kot odziv na izgubo ali osvojitev žoge.",
    diagram: D_HITROST,
  };
}

type Zamenjava = { st: number; vaja: Omit<Vaja, "st" | "zacetek" | "konec">; utrip: string };

const ZAMENJAVE: Record<string, Zamenjava> = {
  "2027-01-14": { st: 3, utrip: "T1 · 145–160 utripov/min, moč OM", vaja: moc("OM", 30, "1 obhod 30/30", "T1", "Nadaljevati osnovno moč celega telesa iz ponedeljka (2. trening moči v tednu)."), },
  "2027-01-18": { st: 3, utrip: "T2 · 155–170 utripov/min, moč OM + RM", vaja: moc("OMRM", 35, "35/35", "T2", "Prehod z osnovne na repetitivno moč: hitrejši tekoči ritem, daljše delo."), },
  "2027-01-25": { st: 3, utrip: "T3 · 160–175 utripov/min, moč RM", vaja: moc("RM", 40, "40/40", "T3", "Repetitivna moč: veliko hitrih ponovitev, kratki stiki s tlemi, met žoge in medicinke."), },
  "2027-02-01": { st: 3, utrip: "T4 · 160–175 utripov/min, moč RM + začetek EM", vaja: moc("RMEM", 40, "40/40", "T4", "Proti koncu 1. faze začnemo eksplozivno moč: skoki z najkrajšim stikom, meti, takoj nato kratek šprint z žogo."), },
  "2027-02-08": { st: 3, utrip: "T5 · 165–180 utripov/min, moč RM + EM (največji volumen)", vaja: moc("RMEM", 45, "45/45", "T5", "Največji volumen moči v 1. fazi; eksplozivne postaje z udarcem po žogi in šprintom."), },
  "2027-01-21": { st: 2, utrip: "T2 · prvi trening hitrosti (popoln odmor)", vaja: hitrost(2, 4, "15 m", "75 s", "4 min", false, "T2") },
  "2027-01-28": { st: 2, utrip: "T3 · hitrost 1–2 na teden", vaja: hitrost(3, 4, "15 m", "60 s", "3 min", false, "T3") },
  "2027-02-04": { st: 2, utrip: "T4 · hitrost z zaključkom", vaja: hitrost(3, 5, "15–20 m", "45 s", "3 min", true, "T4") },
  "2027-02-11": { st: 2, utrip: "T5 · hitrost z zaključkom (krajši odmor)", vaja: hitrost(3, 5, "20 m", "40 s", "2,5 min", true, "T5") },
  "2027-01-19": {
    st: 2, utrip: "T2 · 155–170 utripov/min, variabilna metoda",
    vaja: {
      del: "glavni", naslov: "Kontinuirani poligon z žogo – osnovna vzdržljivost z variabilno metodo (2 × 7 min)",
      cilj: "Razvijati osnovno vzdržljivost pri 155–170 utripih/min z neprekinjenim gibanjem z žogo: vodenje, odbojna podaja, dolga podaja, spremembe tempa in smeri.",
      kognitivniCilj: "Igralec ves čas vodi z dvignjeno glavo in pravočasno pripravi podajo odbojnemu igralcu in sprejemniku dolge podaje.",
      prostor: "Krog 60 × 26 m po celem igrišču (glej diagram).",
      igralci: "4 skupine po 7 = 28; na vsaki skupini en odbojni (O) in en sprejemnik dolge podaje (D), menjava vsako minuto. Vratarji s trenerjem vratarjev.",
      zacetniPolozaji: "4 skupine začnejo na 4 mestih kroga, vsak druga žoga.",
      oprema: ["10 stožcev", "16 žog", "Štoparica"],
      intervali: "2 × 7 min, 2 min aktivnega odmora (raztezanje) + 2 min razlage = 18 min",
      rotacije: "Odbojni in sprejemnik se zamenjata vsako minuto (pisk).",
      potek: [
        "Vodenje slalom med 4 stožci (15 m), odbojna podaja z O in sprejem v teku.",
        "Vodenje srednje hitro 20 m ob robu kroga, nato dolga podaja 25 m sprejemniku D.",
        "Lahkoten tek z nizkimi poskoki in bočnimi koraki nazaj na začetek, prevzem nove žoge od D.",
        "Po 1. seriji utrip (15 s × 4); 2. serija v nasprotni smeri (druga noga).",
      ],
      izvedba: [
        "Trener postavi krog in pokaže pot ene ponovitve (2 min).",
        "Na pisk skupine začnejo; igralci krenejo s 4 s razmika, da ni gneče.",
        "Vsako minuto pisk: O in D zamenjata z naslednjima v skupini.",
        "Po 7 min 2 min aktivnega odmora: hoja, pitje, raztezanje stegen in kolka.",
        "2. serija v nasprotni smeri; po koncu utrip in RPE.",
      ],
      pravila: ["Nihče ne stoji – tudi O in D se gibljeta.", "Srednje hitro, ne šprint.", "Dolga podaja po tleh ali nizko po zraku."],
      poudarki: ["Glava gor med vodenjem.", "Prvi dotik po odbojni podaji v smer teka.", "Enakomeren tempo celih 7 min."],
      napake: [
        { napaka: "Igralci se zgostijo pri odbojnem in čakajo.", popravek: "Razmik 4 s; kdor čaka, naredi krog lahkotnega vodenja okoli stožca." },
        { napaka: "Dolga podaja brez pogleda, žoga gre izven kroga.", popravek: "Pogled na D pred zadnjim dotikom vodenja, podaja z notranjim delom nart." },
      ],
      merila: ["Utrip po serijah 155–170", "≥ 80 % dolgih podaj sprejetih"],
      ...brez,
      progresija: ["T3: 2 × 9 min ali 3 × 6 min."], regresija: ["2 × 5 min."],
      abc: { A: "Dolga podaja s slabšo nogo, odbojna z enim dotikom.", B: "Kot zapisano.", C: "Brez dolge podaje – vodenje do D." },
      povezavaSTekmo: "Neprekinjen tek z žogo in spremembe tempa kot na tekmi; dolga podaja = menjava strani.",
      diagram: D_KROG_ZOGA,
    },
  },
  "2027-01-26": {
    st: 5, utrip: "T3 · ponavljalna metoda prvič (170–180)",
    vaja: {
      del: "glavni", naslov: "Ponavljalna metoda z žogo: 4 : 4 na 4 mala vrata (2 × 3,5 min / 2 min)",
      cilj: "Prvič v pripravah razvijati specialno vzdržljivost s ponavljalno metodo (170–180 utripov/min) v igri z žogo, z omejenim številom igralcev.",
      kognitivniCilj: "Igralec po izgubi takoj preide v obrambo (5 s) in v napadu izbere manj zastražena mala vrata.",
      prostor: "3 polja 15 × 14 m, na vsakem 4 mala vrata (2 na vsaki strani).",
      igralci: "3 polja × 8 = 24 igralcev v igri + 4 menjave (po seriji zamenjajo igralca, ki je bil najdlje v igri). Vratarji s trenerjem vratarjev.",
      zacetniPolozaji: "Ekipi po 4 na svoji polovici, trener z rezervnimi žogami ob polju.",
      oprema: ["12 malih vrat", "Ovratnice", "15 rezervnih žog"],
      intervali: "2 × 3,5 min, 2 min odmora (hoja, raztezanje) + 1 min razlage = 10 min",
      rotacije: "Po 1. seriji 4 menjave vstopijo, ekipe zamenjajo nasprotnika.",
      potek: ["Igra na 4 mala vrata (napad na 2, obramba 2).", "Žoga ven = trener takoj vrže novo.", "Po izgubi 5 s pritiska na žogo."],
      izvedba: [
        "Trener postavi 3 polja in razdeli ekipe po 4 (ovratnice).",
        "Na pisk 3,5 min igre brez prekinitev, trener vrača žoge.",
        "Odmor 2 min: hoja, pitje, raztezanje; utrip takoj po seriji (cilj 170–180).",
        "2. serija z menjavami in drugim nasprotnikom.",
      ],
      pravila: ["Prosti dotiki.", "Zadetek le s podajo v vrata, ne z udarcem od daleč.", "Odvzem stoje, brez drsnih startov."],
      poudarki: ["Po izgubi takoj pritisk – najbližji napade žogo.", "Napadaj tista vrata, ki jih branilci ne zapirajo."],
      napake: [
        { napaka: "Igralci po zadetku hodijo nazaj.", popravek: "Trener takoj vrže žogo nasprotniku – kdor hodi, je prepozno." },
        { napaka: "Vsi štirje za žogo, vrata nezaščitena.", popravek: "En igralec vedno med žogo in vrati, ki jih branimo." },
      ],
      merila: ["Utrip 170–180 po seriji", "≥ 3 osvojitve v 5 s na ekipo na serijo"],
      principi: ["PO2"], progresija: ["T4: 3 × 3,5 min / 2 min."], regresija: ["2 × 3 min / 2,5 min."],
      abc: { A: "Največ 2 dotika.", B: "Kot zapisano.", C: "Polje 18 × 16 m." },
      povezavaSTekmo: "Ponavljajoče intenzivne akcije s spremembami smeri, pritisk po izgubi.",
      diagram: D_44_MALA,
    },
  },
  "2027-02-02": {
    st: 2, utrip: "T4 · ponavljalna metoda (170–180)",
    vaja: {
      del: "glavni", naslov: "Ponavljalna metoda z žogo: 3 + 3 : 3 – posest s prostimi igralci (2 × 4 min / 2 min)",
      cilj: "Razvijati specialno vzdržljivost s ponavljalno metodo (170–180 utripov/min): igra na čim več podaj, prosti igralci neprekinjeno menjajo mesta na robu.",
      kognitivniCilj: "Igralec v posesti išče prostega igralca, ki se je pravkar premaknil, in igra s čim manj dotiki.",
      prostor: "2 polji 25 × 20 m (glej diagram).",
      igralci: "2 polji × 9 (3 + 3 : 3) = 18 v igri + 10: 2. skupina na drugem polju enako (skupaj 27 + 1 menjava). Vratarji s trenerjem vratarjev.",
      zacetniPolozaji: "V polju 3 : 3, trije prosti igralci na treh straneh polja.",
      oprema: ["Stožci", "Ovratnice v 3 barvah", "20 rezervnih žog ob vseh straneh"],
      intervali: "2 × 4 min, 2 min odmora + 2 min razlage = 12 min",
      rotacije: "Po vsaki seriji trojke zamenjajo vloge: posest → prosti → branilci.",
      potek: ["Ekipa v posesti igra s prostimi igralci; 8 podaj zapored = točka.", "Prosti igralci menjajo stran polja vsakih nekaj sekund (neprekinjeno odkrivanje).", "Branilci po osvojitvi takoj igrajo s prostimi (zamenjata vlogi)."],
      izvedba: [
        "Trener razdeli 3 trojke na polje in pokaže menjavo strani prostih igralcev.",
        "Na pisk 4 min igre; rezervne žoge ob vseh straneh, ni prekinitev.",
        "Odmor 2 min: hoja, raztezanje, utrip (cilj 170–180).",
        "2. serija z zamenjanimi vlogami.",
      ],
      pravila: ["Prosti igralci največ 2 dotika.", "Notranji prosti dotiki, a spodbujamo hitro igro.", "Prosti igralci ne smejo stati dlje od 3 s na istem mestu."],
      poudarki: ["Po podaji takoj v novo linijo.", "Prosti igralci se odkrijejo v trenutku, ko soigralec dvigne glavo."],
      napake: [
        { napaka: "Prosti igralci stojijo na istem mestu.", popravek: "Trener kliče »menjaj«: prosti igralec teče na drugo stran polja." },
        { napaka: "Dolge podaje čez polje brez pogleda.", popravek: "Kratke podaje in tretji igralec; dolga podaja le, ko je prost igralec sam." },
      ],
      merila: ["Utrip 170–180", "≥ 2 točki (8 podaj) na ekipo na serijo"],
      principi: ["N3", "N6"], progresija: ["T5: 3 × 4 min."], regresija: ["2 × 3 min, polje 30 × 22 m."],
      abc: { A: "Notranji 2 dotika.", B: "Kot zapisano.", C: "6 podaj = točka." },
      povezavaSTekmo: "Posest pod pritiskom z neprekinjenim odkrivanjem – osnova igre skozi linije.",
      diagram: D_333,
    },
  },
  "2027-02-09": {
    st: 2, utrip: "T5 · specialna vzdržljivost (prehod v 2. fazo)",
    vaja: {
      del: "glavni", naslov: "Specialna vzdržljivost z žogo: 1 + 1 : 1 v omejenem prostoru (3 × 2 min / 2 min)",
      cilj: "Ob koncu 1. faze razvijati specialno vzdržljivost (kratko nad 175 utripov/min) v igri ena na ena s prostim igralcem: zadrževanje žoge, odkrivanje, pritisk.",
      kognitivniCilj: "Napadalec zazna, kdaj igrati s prostim igralcem in kdaj zadržati žogo; branilec usmeri napadalca stran od prostega igralca.",
      prostor: "7 polj 12 × 8 m (glej diagram).",
      igralci: "7 polj × 4 = 28: napadalec + prosti igralec proti branilcu, četrti počiva in podaja rezervne žoge. Vratarji s trenerjem vratarjev.",
      zacetniPolozaji: "Napadalec z žogo v polju, branilec 2 m od njega, prosti igralec na robu polja.",
      oprema: ["28 stožcev", "14 žog", "Ovratnice"],
      intervali: "3 × 2 min, 2 min odmora + 2 min razlage = 12 min",
      rotacije: "Po vsaki seriji zamenjava vlog: napadalec → branilec → prosti → počitek → napadalec.",
      potek: ["Napadalec čim dlje zadrži žogo, sam ali s podajo prostemu igralcu (ta vrne z 1–2 dotikoma).", "Branilec osvoji žogo in jo takoj vrne četrtemu (nova žoga v igro).", "Točka: 5 podaj s prostim igralcem ali 10 s zadrževanja žoge."],
      izvedba: [
        "Trener razdeli četverke v polja in pokaže vloge.",
        "Pisk: 2 min igre; četrti ob polju takoj vrže novo žogo, ko gre ven.",
        "Pisk: 2 min odmora (hoja, raztezanje), utrip; zamenjava vlog.",
        "Tri serije; vsak igralec je enkrat napadalec, branilec in prosti.",
      ],
      pravila: ["Prosti igralec se giblje samo po robu polja.", "Odvzem stoje, brez drsnih startov.", "Prosti igralec največ 2 dotika."],
      poudarki: ["Napadalec ščiti žogo s telesom med branilcem in žogo.", "Branilec nizko, bočno, ne skoči v napadalca."],
      napake: [
        { napaka: "Napadalec takoj poda in obstane.", popravek: "Po podaji odkrivanje stran od branilca – vrnjeno žogo sprejme v gibanju." },
        { napaka: "Branilec lovi žogo z iztegnjeno nogo in je preigran.", popravek: "Bočna drža, kratki koraki, napad na žogo ob slabem dotiku napadalca." },
      ],
      merila: ["Utrip > 175 ob koncu serije", "Vsak igralec ≥ 2 točki kot napadalec"],
      principi: ["N6"], progresija: ["2. faza: 3 × 3 min ali 1 : 1 na vrata."], regresija: ["3 × 90 s / 2 min."],
      abc: { A: "Prosti igralec 1 dotik.", B: "Kot zapisano.", C: "Polje 14 × 10 m." },
      povezavaSTekmo: "Dvoboj in zadrževanje žoge pod pritiskom z igro s soigralcem – stalna situacija na tekmi.",
      diagram: D_111,
    },
  },
};

const TEME: [string, RegExp, string][] = [
  ["2027-01-19", /intervali 15\/15 \(90 % VIFT\)/, "kontinuirani poligon z žogo (155–170)"],
  ["2027-01-26", /specialna vzdržljivost SSG 3v3 \+ joker/, "ponavljalna metoda 4 : 4 na 4 mala vrata"],
  ["2027-02-02", /RSA 2 × 6 × 15 m/, "ponavljalna metoda 3 + 3 : 3"],
  ["2027-02-09", /ponavljajoči šprinti 2 × 6 × 20 m/, "specialna vzdržljivost 1 + 1 : 1"],
];

/** V treningih T1–T5 zamenja kondicijsko vajo z vajo z žogo po načrtu 1. faze (isti čas). */
export function vstaviKondicijoFaza1(treningi: Trening[]) {
  for (const t of treningi) {
    const z = ZAMENJAVE[t.id];
    if (!z) continue;
    const i = t.vaje.findIndex((v) => v.st === z.st);
    if (i < 0) continue;
    const stara = t.vaje[i];
    t.vaje[i] = { ...z.vaja, st: stara.st, zacetek: stara.zacetek, konec: stara.konec } as Vaja;
    for (const [id, re, nov] of TEME) if (id === t.id && t.tema) t.tema = t.tema.replace(re, nov);
    t.posebnosti = [`Kondicija 1. faze z žogo – ${z.utrip}. Utrip merijo igralci sami po seriji (15 s × 4).`, ...(t.posebnosti ?? [])];
  }
}
