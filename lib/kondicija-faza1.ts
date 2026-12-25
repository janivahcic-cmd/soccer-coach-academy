// 1. del priprav (T1–T5, 11. 1.–14. 2. 2027): specifična kondicijska priprava z žogo.
// Po kondicijskem priročniku za 1. fazo pripravljalnega obdobja:
// – vzdržljivost po trenerjevem načrtu priprav: T1 145–160, T2 160–175, T3–T5 175–180 (osnovna + specialna);
// – moč po vrstnem redu: osnovna (OM, ~50 %) → repetitivna (RM, ~30 %) → eksplozivna (EM, ~20 %, šele proti koncu faze);
// – hitrost od 2. tedna: malo šprintov, malo serij, dolg odmor; nato 1–2 na teden z več šprinti in krajšim odmorom;
// – koordinacija vedno pred hitrostjo in močjo; v odmorih raztezanje; ideje igre že v igralnih oblikah.
// Vse vsebine so z žogo. Zamenja kondicijsko vajo v vsakem treningu T1–T5 (isti časovni okvir).
// Brez imen igralcev.
import type { Diagram, Trening, Vaja } from "./treningi.ts";
import { D_OBHOD_ZOGA, D_FARTLEK_ZOGA } from "./teden-t1.ts";
import { D_TRI_KORIDORJI } from "./teden-t1b.ts";

export const ID_KONDICIJA_FAZA1 = "kondicija-faza1";

/** Faze 1. dela priprav (vrstni red kondicijske priprave). */
export const FAZE_FAZA1: [string, string, string][] = [
  ["T1 · 11.–17. 1.", "1. faza – osnovna priprava (uvajanje)", "145–160 utripov/min · moč 2 seriji (OM) · brez šprintov in dvobojev"],
  ["T2 · 18.–24. 1.", "1. faza – osnovna priprava", "160–175 · OM + RM · prvi trening hitrosti (4 šprinti × 6 serij) · ob koncu tedna interna tekma"],
  ["T3–T4 · 25. 1.–7. 2.", "1. faza – osnovna + specialna priprava", "175–180 (ponavljalna metoda) · RM, nato OM + RM · hitrost 5 šprintov × 6 serij"],
  ["T5 · 8.–14. 2.", "Prehod v 2. fazo – specialna priprava", "175–180, kratko > 180 · RM + začetek EM · hitrost 6 šprintov × 5 serij z zaključkom"],
  ["T6 · 15.–21. 2.", "2. faza – specialna priprava (nižji obseg)", "> 180 v kratkih naporih (intervalna 1 : 1 : 1) · moč −40 % · valovitost pred situacijsko"],
  ["T7 · 22.–28. 2.", "2. faza – situacijska priprava + metoda igre (začetek)", "metoda igre: vodena in situacijska igra v pogojih tekme > 180 · eksplozivna moč s kontrastno metodo · hitrost 5 × 6 z zaključkom · prijateljske tekme (potrdi termin)"],
  ["T8 · 1.–7. 3.", "2. faza – situacijska priprava + metoda igre (testi)", "ponovni testi 30-15 in hitrosti · moč OM + RM vzdrževanje · model igre in prekinitve"],
  ["T9 · 8.–13. 3.", "2. faza – situacijska priprava + metoda igre (svežina)", "metoda igre: igra kot tekma > 180, manjši obseg · kontrast pol obsega · hitrost 3 šprinti × 4 serije · prvenstvo 13. 3."],
];

/** Kondicijski načrt: [dan, id, teden, utrip, fartlek, kondicija z žogo (poligon / postaje), igralna oblika, moč, hitrost] */
export const NACRT_FAZA1: [string, string, string, string, string, string, string, string, string][] = [
  ["Pon 11. 1.", "2027-01-11", "T1", "145–160", "12'", "Koordinacijski poligon z žogo 12' · 8 postaj", "7 : 7 na troje vrat 2 × 11'", "OM 2 seriji", "—"],
  ["Tor 12. 1.", "2027-01-12", "T1", "145–160", "12' (vodenje)", "Skeniranje v paru, sprejem skozi vratca", "Rondo 5v2, posest 6v6 + 2 20'", "—", "—"],
  ["Čet 14. 1.", "2027-01-14", "T1", "145–160", "—", "Testne postaje · 8 postaj", "6v6 + 2 10'", "OM 1 serija", "samo test"],
  ["Sob 16. 1.", "2027-01-16-b", "T1", "test → 145–160", "—", "Test 30-15 IFT", "7v7 z vratarji 2 × 12'", "—", "—"],
  ["Pon 18. 1.", "2027-01-18", "T2", "160–175", "10'", "8 postaj 35/35", "7v7 14'", "OM + RM", "—"],
  ["Tor 19. 1.", "2027-01-19", "T2", "160–175", "10'", "Krožni poligon z žogo 2 × 7'", "7v7 na končno cono 24'", "—", "—"],
  ["Čet 21. 1.", "2027-01-21", "T2", "—", "10'", "Koordinacija pred hitrostjo", "Prehodi 3v2 20'", "—", "4 šprinti × 6 serij"],
  ["Sob 23. 1.", "2027-01-23", "T2", "160–175", "—", "—", "Interni turnir 4 ekip po 7", "—", "—"],
  ["Pon 25. 1.", "2027-01-25", "T3", "175–180", "10'", "8 postaj 40/40", "Gor – nazaj – skozi 24'", "RM", "—"],
  ["Tor 26. 1.", "2027-01-26", "T3", "175–180", "10'", "—", "6 : 6 + 1 27' · 4 : 4 2 × 3,5'", "—", "—"],
  ["Čet 28. 1.", "2027-01-28", "T3", "—", "10'", "Koordinacija pred hitrostjo", "Prehodi 3v2 → 4v3 18'", "—", "5 šprintov × 6 serij"],
  ["Pon 1. 2.", "2027-02-01", "T4", "175–180", "10'", "8 postaj 40/40", "10 : 10 + 2 24'", "OM + RM", "—"],
  ["Tor 2. 2.", "2027-02-02", "T4", "175–180", "10'", "—", "3 + 3 : 3 2 × 4' · 7v7 29'", "—", "—"],
  ["Čet 4. 2.", "2027-02-04", "T4", "—", "10'", "Koordinacija pred hitrostjo", "Osvoji in zaključi 4v4 → 4v2 20'", "—", "5 šprintov × 6 serij + zaključek"],
  ["Sob 6. 2.", "2027-02-06", "T4", "175–180", "—", "—", "Interni turnir z visokim pritiskom", "—", "—"],
  ["Pon 8. 2.", "2027-02-08", "T5", "175–180", "10'", "8 postaj 45/45", "Izmenjava zunaj–notri 24'", "RM + EM", "—"],
  ["Tor 9. 2.", "2027-02-09", "T5", "> 180 kratko", "10'", "1 + 1 : 1 3 × 2'", "7v7 po pozicijah 31'", "—", "—"],
  ["Čet 11. 2.", "2027-02-11", "T5", "—", "10'", "Koordinacija pred hitrostjo", "Osvoji in zaključi 4v3 18'", "—", "6 šprintov × 5 serij + zaključek"],
  ["Pon 15. 2.", "2027-02-15", "T6", "160–175", "10'", "Moč −40 %", "Turnir 4v4 na mala vrata 27'", "OM (manj)", "—"],
  ["Tor 16. 2.", "2027-02-16", "T6", "> 180 kratko", "10'", "Tehnične postaje · dinamična tehnika po prostoru", "1 : 1 : 1 intervalna 20'", "—", "—"],
  ["Čet 18. 2.", "2027-02-18", "T6", "—", "10'", "—", "6 + 6 : 6 posest in pritisk po izgubi", "—", "1 serija letečih"],
  ["Pon 22. 2.", "2027-02-22", "T7", "> 180 (situacijska)", "10'", "Kontrast: EM → akcija z žogo (1 krog)", "Situacijska igra 7v7 2 × 9' · 6 : 4 na 4 mala vrata (2 × 6') · trojka in četvorka v obrambi (hoja–tek, razbremenitev)", "EM", "—"],
  ["Tor 23. 2.", "2027-02-23", "T7", "situacijska", "ogrevanje: 4 igralne oblike", "—", "Cirkulacija 7 : 7 + 4 + 2 vratarja · učni cikel 1/6 · vključevanje v napad", "—", "—"],
  ["Čet 25. 2.", "2027-02-25", "T7", "—", "10'", "Koordinacija pred hitrostjo", "Prehod 4v4 → 4v3 20'", "—", "5 šprintov × 6 serij + zaključek"],
  ["Pon 1. 3.", "2027-03-01", "T8", "test", "—", "Test 30-15 IFT", "8 + vratar : 10 v srednjem bloku 22'", "—", "—"],
  ["Tor 2. 3.", "2027-03-02", "T8", "situacijska (srednja)", "ogrevanje: 4 igralne oblike", "—", "1 + 10 : 10 v treh conah · 9 : 9 v štirih prostorih", "—", "—"],
  ["Čet 4. 3.", "2027-03-04", "T8", "—", "—", "Testi hitrosti · 8 postaj 25/25", "Prekinitve v obrambi", "OM + RM vzdrževanje", "samo test"],
  ["Pon 8. 3.", "2027-03-08", "T9", "> 180 (situacijska)", "10'", "Kontrast 1 krog", "Situacijska igra 7v7 v pogojih tekme 2 × 9'", "EM (pol)", "—"],
  ["Tor 9. 3.", "2027-03-09", "T9", "situacijska", "ogrevanje: 4 igralne oblike", "—", "Vodena igra – plan za 13. 3.", "—", "—"],
  ["Čet 11. 3.", "2027-03-11", "T9", "—", "—", "Reakcija", "Protinapad 4v3 14'", "—", "3 šprinti × 4 serije + zaključek"],
];

export const OPOMBE_FAZA1 = [
  "Od druge polovice februarja (T7, 22. 2.) situacijska priprava z metodo igre: kondicija se razvija skozi igro s pravili tekme (prekinitve v 5 s, menjave, rezultat, točke za prehod in pritisk), prijateljske tekme pa so del treninga (termine potrdi).",
  "Utrip igralci merijo sami takoj po seriji: 15 s na vratu × 4. Nad zgornjo mejo cone = upočasni, pod spodnjo = dodaj tempo.",
  "Prvi teden brez dvobojev s telesnim stikom in brez šprintov (razen testa); hitrost od 2. tedna: šprinti 10–15 m z žogo, popoln odmor med serijami; število šprintov v seriji raste (4 → 5 → 6).",
  "Fartlek z žogo (8 min) je segrevanje skoraj vsakega treninga 1. dela – osnovna vzdržljivost in ogrevanje hkrati; sledita mobilnost in aktivacija po zaporedju dneva (3 min) in priprava (4 min).",
  "Moč: T1 osnovna (OM, 2 seriji), T2 OM + repetitivna (RM), T3 RM, T4 OM + RM, T5 RM + začetek eksplozivne (EM). Razmerje ≈ 50 : 30 : 20.",
  "Od T3 osnovna + specialna priprava: igralne oblike pri 175–180 (ponavljalna metoda, 3–5 min dela, 2–3 min odmora); nad 180 (intervalna) šele v 2. fazi.",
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
  legenda: ["O = odbojni igralec, D = sprejemnik dolge podaje (menjava po 1 min)", "Ves krog brez ustavljanja; 4 skupine začnejo na 4 mestih kroga", "Cilj 160–175 utripov/min"],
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

function hitrost(pon: number, serije: number, razdalja: string, odmor: string, medSerijama: string, zakljucek: boolean, teden: string): Omit<Vaja, "st" | "zacetek" | "konec"> {
  const skupaj = pon * serije;
  return {
    del: "glavni",
    naslov: `Hitrost z žogo: ${pon} ${pon < 5 ? "šprinti" : "šprintov"} × ${serije} ${serije < 5 ? "serije" : "serij"} po ${razdalja}${zakljucek ? " z zaključkom na gol" : ""} (koordinacija pred hitrostjo)`,
    cilj: `Razvijati hitrost reakcije, starta in hitrost z žogo po kratki koordinacijski pripravi (${skupaj} kratkih šprintov). ${teden === "T2" ? "Prvi trening hitrosti v pripravah: kratke razdalje in popoln odmor med serijami." : "Število šprintov v seriji postopno raste, odmor med serijami ostane dovolj dolg za polno hitrost."}`,
    kognitivniCilj: "Igralec se odzove na znak (zvok, barva, smer) in pri polni hitrosti ohrani žogo blizu noge.",
    prostor: "Levi del 14 × 26 m koordinacija; 4 proge po 30 × 5 m; ob koncu prog 2 gola 5 × 2 m z vratarjema.",
    igralci: "4 kolone po 7 = 28 igralcev, 2 vratarja v golih, tretji s trenerjem vratarjev (menja po 2 serijah).",
    zacetniPolozaji: "Kolone na začetku prog, vsak z žogo; trener ob progah daje znak.",
    oprema: ["4 lestve ali 20 klobučkov", "8 nizkih ovir", "12 stožcev", "28 žog", "2 gola 5 × 2 m"],
    intervali: `Koordinacija 3 min · ${serije} serij × ${pon} šprintov ${razdalja}; med šprinti ${odmor} (vodenje nazaj ob progi), med serijami ${medSerijama} aktivnega odmora`,
    rotacije: "Kolone zamenjajo progo po vsaki seriji (drug start).",
    potek: [
      "Koordinacija (3 min): lestev (1 dotik, 2 dotika, bočno), nizke ovire z vmesnim poskokom.",
      `Serija = ${pon} ${pon < 5 ? "šprinti" : "šprintov"}: start na znak, 5 m vodenja za ritem, nato šprint z žogo do konca razdalje (${razdalja})${zakljucek ? "; zadnji šprint v seriji z zaključkom na gol z vratarjem" : ", ustavitev s podplatom"}.`,
      "Starti se menjajo po serijah: stoja na zvok → sed → leža na trebuhu → obrat za 180° na barvo, ki jo pokaže trener (zaporedje se ponovi).",
      `Med šprinti ${odmor}: lahkotno vodenje nazaj ob progi. Med serijami ${medSerijama}: žongliranje ali podaje v paru (zabaven aktiven odmor).`,
    ],
    izvedba: [
      "Trener postavi proge in pokaže koordinacijski del – vsi ga opravijo 2-krat.",
      "Prvi v koloni čaka na znak; ob znaku start, 5 m vodenja, šprint z žogo.",
      zakljucek ? "Zadnji šprint v seriji konča z udarcem na gol s prvim ali drugim dotikom; vratar vrže žogo nazaj na stran." : "Na koncu ustavitev s podplatom, vodenje nazaj ob progi, ne po progi.",
      `Naslednji v koloni začne, ko je predhodnik na polovici proge; trener šteje šprinte (${pon} v seriji).`,
      `Po vsaki seriji ${medSerijama} odmora, kolone zamenjajo progo in način starta.`,
    ],
    pravila: ["Vsak šprint z največjo hitrostjo – če hitrost pade, igralec izpusti eno ponovitev.", "Žoga pri šprintu največ 1 m od noge.", "Kakovost pred številom."],
    poudarki: ["Prvi koraki kratki in hitri, telo nagnjeno naprej.", "Dotik žoge z zunanjim ali vrhnjim delom stopala v teku.", "Pogled dvignjen pred zaključkom."],
    napake: [
      { napaka: "Žoga uide predaleč, igralec jo lovi z dolgimi koraki.", popravek: "Dotik na vsak 2.–3. korak, na začetku 80 % hitrosti in nato stopnjuj." },
      { napaka: "Prekratek odmor, igralci tečejo utrujeni – to ni več hitrost.", popravek: "Trener drži odmor med serijami s štoparico; kdor je zadihan, izpusti en šprint." },
    ],
    merila: [`${skupaj} šprintov na igralca brez padca hitrosti`, zakljucek ? "≥ 50 % zaključkov v okvir gola" : "Žoga pod nadzorom pri ≥ 80 % šprintov"],
    principi: [],
    progresija: ["Naslednji teden +1 šprint v seriji."],
    regresija: ["Ena serija manj; igralci v hitri rasti brez starta iz leže."],
    abc: { A: "Start po obratu in zaključek s slabšo nogo.", B: "Kot zapisano.", C: "Ena serija manj, razdalja 10 m." },
    povezavaSTekmo: "Hitri prodori z žogo in prehodi v napad – start na znak kot odziv na izgubo ali osvojitev žoge.",
    diagram: D_HITROST,
  };
}

/** Fartlek z žogo na začetku treninga 1. dela (10 min) + priprava za glavni del (5 min). */
function fartlek(utrip: string, priprava: string, korak: string): Omit<Vaja, "st" | "zacetek" | "konec"> {
  return {
    del: "uvodni",
    naslov: `Fartlek z žogo (10') + priprava: ${priprava}`,
    cilj: `Ogrevanje in osnovna vzdržljivost hkrati: neprekinjeno vodenje z igro tempa (utrip proti ${utrip}), nato priprava za glavni del (${priprava}).`,
    kognitivniCilj: "Igralec vodi z dvignjeno glavo, išče prostor in na znak takoj izvede nalogo.",
    prostor: "Celo igrišče 65 × 30 m v 2 polovicah; 6 stožcev kot točke za menjavo smeri.",
    igralci: "28 igralcev, vsak s svojo žogo (14 + 14). Vratarji s trenerjem vratarjev (fartlek z žogo v rokah).",
    zacetniPolozaji: "Igralci razpršeni po polovici, vsak z žogo; trener na sredini.",
    oprema: ["28 žog", "6 stožcev", "Piščalka"],
    intervali: "10 min neprekinjeno (igra tempa) + 5 min priprave",
    potek: [
      "0'–4': lahkotno vodenje, naloge vsakih 30 s (rez za 90°, podplat in obrat, 5 dotikov žongliranja).",
      "4'–10': igra tempa – 20 s lahkotno + 10 s srednje hitro vodenje proti stožcu in rez stran (12 ponovitev).",
      `10'–15': ${korak}`,
    ],
    izvedba: [
      "Trener razdeli igralce na 2 polovici in da znak za začetek.",
      "Naloge kliče glasno, igralci jih izvedejo takoj in vodijo naprej.",
      "Pri igri tempa pisk = srednje hitro (ne šprint), drugi pisk = rez in lahkotno.",
      "Po 10 min žoga ob stožec in priprava za glavni del po zapisu.",
    ],
    pravila: ["Nihče ne stoji.", "Žoga največ en korak od noge.", "V fartleku ni šprinta."],
    poudarki: ["Glava gor med vodenjem.", "Oba nogi enako.", "Tempo enakomeren skozi vseh 10 min."],
    napake: [
      { napaka: "Srednje hitro postane šprint, nato hoja.", popravek: "Trener pokaže tempo 60–70 % in zahteva lahkoten tek takoj po rezu." },
      { napaka: "Gneča in trki med vodenjem.", popravek: "Naloga »pokaži prste« – igralec pove število, ki ga pokaže trener." },
    ],
    merila: [`Utrip po fartleku blizu ${utrip}`, "Vse naloge z obema nogama"],
    principi: ["N3"], progresija: ["Igra tempa 15/15."], regresija: ["Brez igre tempa."],
    abc: { A: "Naloge samo s slabšo nogo.", B: "Kot zapisano.", C: "Igra tempa 25/5." },
    povezavaSTekmo: "Zmerno hiter tek s spremembami smeri in tempa z žogo – osnova gibanja na tekmi.",
    diagram: D_FARTLEK_ZOGA,
  };
}

const PRIPRAVA = {
  A: ["sprememba smeri", "dinamično raztezanje (2 min), nato 4 × 10 m sprememba smeri pri 70–80 % (cik-cak med stožci)."],
  B: ["vzdržljivost", "dinamično raztezanje (2 min) in rondo 5v2 2 × 90 s."],
  C: ["pospešek", "dinamično raztezanje (2 min), skipingi in 3 progresivni teki 20 m (60 %, 75 %, 90 %)."],
} as const;

/** Treningi T2–T5, kjer ogrevanje A/B/C zamenja fartlek z žogo: [id, ključ priprave, utrip tedna]. */
const FARTLEK_DNEVI: [string, keyof typeof PRIPRAVA, string, string?][] = [
  ["2027-01-18", "A", "160–175"], ["2027-01-19", "B", "160–175"], ["2027-01-21", "C", "160–175"],
  ["2027-01-25", "A", "175–180"], ["2027-01-26", "B", "175–180"], ["2027-01-28", "C", "175–180"],
  ["2027-02-01", "A", "175–180"], ["2027-02-02", "B", "175–180"], ["2027-02-04", "C", "175–180"],
  ["2027-02-08", "A", "175–180"], ["2027-02-09", "B", "175–180"], ["2027-02-11", "C", "175–180"],
  // 2. del: T6 valovitost (nižja obremenitev), T7–T9 specialna in situacijska priprava
  ["2027-02-15", "A", "160–175", "T6 · 2. faza – specialna priprava z nižjim obsegom (valovitost)"],
  ["2027-02-16", "B", "160–175", "T6 · specialna priprava: intervalna metoda 1 : 1 : 1 > 180 v kratkih naporih"],
  ["2027-02-18", "C", "160–175", "T6 · specialna priprava z nižjim obsegom (valovitost)"],
  ["2027-02-22", "A", "160–175"], ["2027-02-23", "B", "160–175", "T7 · situacijska priprava: igralne oblike v pogojih tekme"], ["2027-02-25", "C", "160–175"],
  ["2027-03-02", "B", "160–175", "T8 · situacijska priprava, srednja intenzivnost pred testi"],
  ["2027-03-08", "A", "160–175"], ["2027-03-09", "B", "160–175", "T9 · situacijska priprava: igra kot tekma, manjši obseg pred prvenstvom"],
];


// ── 2. del priprav: specialna in situacijska priprava ──
const D_KONTRAST: Diagram = {
  naslov: "Kontrastna metoda z žogo – 4 postaje (eksplozivna moč → takoj akcija z žogo)",
  sirina: 65, visina: 30,
  cone: [
    { x: 1, y: 1, s: 30, v: 13, oznaka: "K1 ovire → šprint z žogo" }, { x: 34, y: 1, s: 30, v: 13, oznaka: "K2 met medicinke → vodenje" },
    { x: 1, y: 16, s: 30, v: 13, oznaka: "K3 bočni odrivi → podaja → šprint" }, { x: 34, y: 16, s: 30, v: 13, oznaka: "K4 izpadni skoki → udarec na mala vrata" },
  ],
  goli: [{ x: 63.5, y: 22.5, navpicen: true, velikost: 2 }],
  stozci: [4, 6, 8, 10].map((x) => ({ x, y: 7 })).concat([{ x: 26, y: 7 }, { x: 5, y: 22 }, { x: 8, y: 25 }, { x: 11, y: 22 }]),
  igralci: [
    { x: 2.5, y: 7, ekipa: "A" }, { x: 37, y: 7, ekipa: "A" }, { x: 48, y: 4, ekipa: "B" }, { x: 3, y: 22, ekipa: "A" }, { x: 18, y: 26, ekipa: "B" },
    { x: 40, y: 22, ekipa: "A" }, { x: 46, y: 25, ekipa: "B" },
  ],
  zoge: [{ x: 13, y: 7 }, { x: 48.6, y: 4.6 }, { x: 18.6, y: 26.6 }, { x: 46.6, y: 25.6 }],
  puscice: [
    { od: { x: 2.5, y: 7 }, do: { x: 11, y: 7 }, vrsta: "tek", oznaka: "preskoki" },
    { od: { x: 13, y: 7 }, do: { x: 26, y: 7 }, vrsta: "vodenje", oznaka: "šprint 10 m" },
    { od: { x: 48, y: 4 }, do: { x: 41, y: 8 }, vrsta: "podaja" },
    { od: { x: 41, y: 8 }, do: { x: 55, y: 8 }, vrsta: "vodenje" },
    { od: { x: 18, y: 26 }, do: { x: 12, y: 23 }, vrsta: "podaja" },
    { od: { x: 46, y: 25 }, do: { x: 63, y: 22.5 }, vrsta: "podaja", oznaka: "udarec" },
  ],
  legenda: ["Najprej eksplozivna vaja (3–6 ponovitev), takoj nato akcija z žogo pri polni hitrosti", "7 igralcev na postaji; delo 1 ponovitev, odmor dokler ne pride spet na vrsto (~60 s)", "Menjava postaje vsake 3 min"],
};

const D_111_VRATA: Diagram = {
  naslov: "1 : 1 : 1 na dvoje vrat – 4 polja 15 × 14 m (intervalna metoda)",
  sirina: 65, visina: 30,
  cone: [{ x: 1, y: 1, s: 15, v: 14, oznaka: "1" }, { x: 17, y: 1, s: 15, v: 14, oznaka: "2" }, { x: 1, y: 16, s: 15, v: 13, oznaka: "3" }, { x: 17, y: 16, s: 15, v: 13, oznaka: "4" }, { x: 34, y: 1, s: 30, v: 28, oznaka: "Polje z vratarji (velika gola)" }],
  goli: [{ x: 1.5, y: 8, navpicen: true, velikost: 3 }, { x: 15.5, y: 8, navpicen: true, velikost: 3 }, { x: 34.5, y: 15, navpicen: true, velikost: 5 }, { x: 63.5, y: 15, navpicen: true, velikost: 5 }],
  igralci: [
    { x: 7, y: 6, ekipa: "A" }, { x: 9, y: 9, ekipa: "B" }, { x: 10, y: 5, ekipa: "N" }, { x: 8.5, y: 14.5, ekipa: "N", oznaka: "T" },
    { x: 35, y: 15, ekipa: "GK" }, { x: 63, y: 15, ekipa: "GK" }, { x: 47, y: 13, ekipa: "A" }, { x: 50, y: 17, ekipa: "B" }, { x: 52, y: 12, ekipa: "N" },
  ],
  zoge: [{ x: 8.5, y: 13.6 }, { x: 49, y: 29 }],
  puscice: [{ od: { x: 8.5, y: 14 }, do: { x: 8.5, y: 8 }, vrsta: "podaja", oznaka: "trener" }, { od: { x: 7, y: 6 }, do: { x: 15, y: 8 }, vrsta: "vodenje", oznaka: "zaključek" }],
  legenda: ["Trener poda žogo v polje, vsi trije se borijo zanjo in igrajo do zaključka (vsak za sebe)", "Napor do 20 s, odmor dokler skupina ne pride spet na vrsto (~60–90 s)", "Odvzem stoje, brez drsnih startov"],
};

function kontrast(krogi: number, teden: string, opis: string): Omit<Vaja, "st" | "zacetek" | "konec"> {
  return {
    del: "glavni",
    naslov: `Specialna moč z žogo – kontrastna metoda (eksplozivna moč → akcija z žogo, ${krogi === 1 ? "1 krog" : `${krogi} kroga`})`,
    cilj: `${opis} Eksplozivna vaja in takoj nato nogometna akcija pri polni hitrosti – prenos moči v start, odriv in udarec.`,
    kognitivniCilj: "Igralec po skoku ali metu takoj preklopi v nogometno akcijo: sprejem, vodenje, udarec – brez zastoja.",
    prostor: "4 postaje 30 × 13 m na igrišču 65 × 30 m.",
    igralci: "4 skupine po 7 = 28; vratarji: kontrastne vaje vratarja s trenerjem vratarjev (odriv → padec, ≤ 10 padcev).",
    zacetniPolozaji: "Skupina v koloni na začetku postaje, podajalec iz skupine ob postaji.",
    oprema: ["8 ovir 30 cm", "4 medicinke 2 kg", "12 stožcev", "2 mala vrata", "16 žog"],
    intervali: `${krogi} × 4 postaje po 3 min; ena ponovitev, nato odmor do naslednje vrste (~60 s); menjava postaje 30 s`,
    rotacije: "Skupina po 3 min na naslednjo postajo v smeri urinega kazalca; podajalec se menja po vsaki ponovitvi.",
    potek: [
      "K1: sonožni preskoki 4 ovir 30 cm z najkrajšim stikom → takoj šprint 10 m z žogo (žoga čaka za zadnjo oviro).",
      "K2: met medicinke 2 kg iz počepa naprej-gor → 2 sonožna skoka → sprejem podaje in vodenje 10 m pri polni hitrosti.",
      "K3: 4 bočni enonožni odrivi (»drsalec«) → podaja s prvim dotikom podajalcu → šprint 5 m v prostor za povratno podajo.",
      "K4: 6 izpadnih skokov z menjavo nog → sprejem podaje in udarec na mala vrata z 2 dotikoma.",
    ],
    izvedba: [
      "Trener pokaže 4 postaje (2 min); poudari: skok ali met z največjo močjo, nato takoj žoga.",
      "Na vsaki postaji igralci delajo eden za drugim; vsak naredi ponovitev, ko pride na vrsto (~4 ponovitve v 3 min).",
      "Po 3 min pisk: menjava postaje (30 s).",
      krogi === 1 ? "En krog (situacijska priprava, manjši obseg pred prvenstvom)." : "Po prvem krogu 2 min raztezanja in podaj v hoji, nato drugi krog.",
      "Trener pazi na kakovost doskoka; ko hitrost pade, igralec izpusti ponovitev.",
    ],
    pravila: ["Vsaka ponovitev z največjo hitrostjo in močjo.", "Doskok mehko, kolena nad prsti.", "Med eksplozivno vajo in žogo ni postanka."],
    poudarki: ["Kratek stik s tlemi pri preskokih.", "Prvi dotik po skoku v smer šprinta.", "Pri udarcu pogled na vrata pred zadnjim korakom."],
    napake: [
      { napaka: "Po skokih igralec obstane in šele nato krene na žogo.", popravek: "Žoga leži 1 m za zadnjo oviro – zadnji doskok je že prvi korak šprinta." },
      { napaka: "Utrujeni skoki brez višine, trd doskok.", popravek: "Manj ponovitev, daljši odmor; kakovost pred številom." },
    ],
    merila: ["Vsak opravi vse 4 postaje", "Šprint po skokih ne počasnejši od šprinta brez skokov (opazovanje)"],
    principi: [],
    progresija: ["T8: + 1 ponovitev eksplozivne vaje."],
    regresija: ["Ovire 20 cm, medicinka 1 kg; igralci v hitri rasti polovica skokov."],
    abc: { A: "Ovire 35 cm, udarec s slabšo nogo.", B: "Kot zapisano.", C: "Ovire 20 cm, brez izpadnih skokov (počep-skok)." },
    povezavaSTekmo: `${teden}: eksplozivna moč v nogometni akciji – start, odriv in udarec v utrujenosti, kot na tekmi.`,
    diagram: D_KONTRAST,
  };
}

const INTERVALNA_111: Omit<Vaja, "st" | "zacetek" | "konec"> = {
  del: "glavni",
  naslov: "Specialna vzdržljivost z žogo – intervalna metoda: 1 : 1 : 1 na dvoje vrat",
  cilj: "Razvijati specialno (hitrostno) vzdržljivost z intervalno metodo: kratek maksimalen napor z žogo (do 20 s, utrip > 180), odmor dokler utrip ne pade na 120–130.",
  kognitivniCilj: "Igralec se v trenutku odloči: osvoji žogo, zaščiti in zaključi – vsak za sebe proti dvema.",
  prostor: "4 polja 15 × 14 m z 2 malima vratoma (3 m) + polje 30 × 28 m z velikima goloma in vratarjema.",
  igralci: "28 igralcev v trojkah: 4 polja po 2 trojki (8 × 3 = 24) + 4 v polju z vratarji (1 : 1 : 1 + podajalec), menjava po 4 min. 2 vratarja v golih, tretji menja.",
  zacetniPolozaji: "Trojka na črti ob polju, druga trojka čaka; trener ali podajalec ob sredini polja z žogami.",
  oprema: ["8 malih vrat 3 m", "2 gola 5 × 2 m", "30 žog", "Ovratnice v 3 barvah"],
  intervali: "Napor 15–20 s, odmor ~60–90 s (druga trojka igra); vsak igralec 6–8 naporov v 20 min",
  rotacije: "Trojki v polju se izmenjujeta; po 4 min ena skupina zamenja polje z vratarji.",
  potek: [
    "Trener poda žogo v polje, trije igralci se borijo zanjo; kdor jo osvoji, napada katerakoli vrata, druga dva branita.",
    "Akcija traja do zaključka ali največ 20 s; nato takoj nova trojka.",
    "V polju z vratarji: ista igra na velika gola, zaključek mora biti v okvir.",
    "Točka za zadetek; po 6 naporih zmagovalec v vsaki trojki.",
  ],
  izvedba: [
    "Trener razdeli trojke v ovratnicah in pokaže pravila (1 min).",
    "Pisk in podaja: igra do zaključka ali 20 s; trojka gre ven, vstopi druga.",
    "Med odmorom igralci hodijo in štejejo utrip (cilj pred naslednjim naporom ≤ 130).",
    "Po 4 min ena skupina zamenja polje z vratarji.",
    "Na koncu vsak pove točke in najvišji utrip.",
  ],
  pravila: ["Vsak za sebe.", "Odvzem stoje, brez drsnih startov.", "Žoga ven = konec akcije."],
  poudarki: ["Prvi na žogi zaščiti s telesom.", "Zaključi hitro – ne čakaj, da se vrneta oba branilca."],
  napake: [
    { napaka: "Igralci se zaletavajo, dvoboj brez nadzora.", popravek: "Trener ustavi: odvzem z boka, telo med nasprotnikom in žogo, brez porivanja." },
    { napaka: "Napor traja predolgo, igralci obstanejo.", popravek: "Strogo 20 s – pisk in nova trojka." },
  ],
  merila: ["Utrip ob koncu napora > 180, pred naslednjim ≤ 130", "6 naporov na igralca"],
  principi: ["N6"], progresija: ["T8: 8 naporov."], regresija: ["15 s napora, 4 napori."],
  abc: { A: "Zaključek z enim dotikom po prevzemu.", B: "Kot zapisano.", C: "Polje 18 × 16 m." },
  povezavaSTekmo: "Ponavljajoči se kratki dvoboji in zaključki pri največji hitrosti – specialna vzdržljivost tekme.",
  diagram: D_111_VRATA,
};

const SITUACIJSKA: Omit<Vaja, "st" | "zacetek" | "konec"> = {
  del: "glavni",
  naslov: "Situacijska priprava – metoda igre: igra 7v7 z vratarji v pogojih tekme (2 × 9 min)",
  cilj: "Metoda igre: kondicijo, tehniko in taktiko razvijamo hkrati v igri, ki je čim bližje tekmi – tekmovalna pravila, hitre izvedbe prekinitev, menjave kot na tekmi in model igre za 13. 3.; v akcijah utrip > 180.",
  kognitivniCilj: "Igralec igra kot na tekmi: prepozna trenutek (napad, obramba, prehoda) in izvede dogovorjeno rešitev v utrujenosti.",
  prostor: "2 igrišči 32 × 30 m; igrišče 1 dva gola 5 × 2 m, igrišče 2 gol 5 × 2 m in 2 mala vrata.",
  igralci: "Igrišče 1: 7v7 + 2 vratarja; igrišče 2: 7v7 + vratar = 28 + 3; ekipe za tekmo skupaj (postava 13. 3.).",
  zacetniPolozaji: "Ekipe v osnovni postavitvi 1-4-3-3 (prilagojeno na 7), začetni udarec kot na tekmi.",
  oprema: ["3 gole 5 × 2 m", "2 mala vrata", "Ovratnice", "20 rezervnih žog", "Piščalka", "Štoparica"],
  intervali: "2 min razlage + 2 × 9 min igre, 3 min odmora (kot polčas: pitje, en popravek na ekipo)",
  rotacije: "Po 1. seriji ekipi zamenjata igrišči; trener po potrebi izvede menjavo kot na tekmi.",
  potek: [
    "Igra po pravilih tekme: out z rokami, kot, prosti strel – vse izvedeno v 5 s (hitro nadaljevanje).",
    "Trener je sodnik; brez ustavljanja za razlago – popravki le v odmoru.",
    "Točke: zadetek 1, zadetek v 8 s po osvojitvi žoge 2 (prehod), osvojitev v 5 s po izgubi 1.",
    "Po vsaki seriji utrip in RPE.",
  ],
  izvedba: [
    "Trener razdeli ekipe po postavi za 13. 3. in pove 2 zahtevi modela igre (npr. izhod prek šestice, pritisk na sprožilec).",
    "1. serija 9 min: igra brez prekinitev za razlago, prekinitve izvedene hitro.",
    "3 min odmora: pitje, en popravek na ekipo, menjave.",
    "2. serija 9 min na drugem igrišču.",
    "Po koncu: utrip, RPE in en stavek vsakega kapetana o igri.",
  ],
  pravila: ["Pravila tekme (brez prepovedanih ofsajdov zaradi majhnega igrišča).", "Brez drsnih startov od spredaj ali zadaj.", "Prekinitev izvedena v 5 s, sicer žoga nasprotniku."],
  poudarki: ["Igraj kot na tekmi – vsak trenutek šteje.", "Po izgubi 5 s pritiska, po osvojitvi prva podaja naprej, če je mogoča."],
  napake: [
    { napaka: "Igralci igrajo počasi, kot na treningu, ker ni »prave« tekme.", popravek: "Točke za prehod in pritisk v 5 s, rezultat zapisan na tablo." },
    { napaka: "Trener ustavlja igro in razlaga.", popravek: "Popravki samo v odmoru – igra teče kot tekma." },
  ],
  merila: ["Utrip v akcijah > 180, ob koncu serije ≥ 170", "≥ 2 točki za prehod ali pritisk na ekipo na serijo"],
  principi: ["N5", "N6", "PO2"],
  progresija: ["Prijateljska tekma: enaka pravila menjav in zahteve."],
  regresija: ["2 × 7 min."],
  abc: { A: "Največ 3 dotiki.", B: "Kot zapisano.", C: "Prehod šteje tudi v 10 s." },
  povezavaSTekmo: "Situacijska priprava: tekmo uporabimo kot trening – obremenitev in vsebina kot 13. 3.",
  diagram: { ...D_TRI_KORIDORJI, naslov: "Situacijska igra 7v7 z vratarji – 2 igrišči 32 × 30 m (pravila tekme)", legenda: ["Igrišče 1: dva gola z vratarjema; igrišče 2: gol z vratarjem proti 2 malima vratoma", "Prekinitve v 5 s, trener je sodnik", "2 × 9 min, 3 min odmora kot polčas"] },
};


// ── Ogrevanje z igralnimi oblikami (4 postaje) – situacijska priprava, metoda igre ──
const D_OGREVANJE_IO: Diagram = {
  naslov: "Ogrevanje z igralnimi oblikami – 4 postaje (1 + 2 : 2 · sredine 4 : 2 · 3 : 1 z menjavo mest · 2 + 2 : 2)",
  sirina: 65, visina: 30,
  cone: [
    { x: 2, y: 1, s: 14, v: 13, oznaka: "P1 1 + 2 : 2" }, { x: 46, y: 1, s: 14, v: 13, oznaka: "P2 sredine 4 : 2 (tri barve)" },
    { x: 2, y: 16, s: 14, v: 13, oznaka: "P3 3 : 1 menjava mest" }, { x: 46, y: 16, s: 14, v: 13, oznaka: "P4 2 + 2 : 2" },
  ],
  stozci: [{ x: 2, y: 1 }, { x: 16, y: 1 }, { x: 2, y: 14 }, { x: 16, y: 14 }, { x: 46, y: 1 }, { x: 60, y: 1 }, { x: 46, y: 14 }, { x: 60, y: 14 },
    { x: 2, y: 16 }, { x: 16, y: 16 }, { x: 2, y: 29 }, { x: 16, y: 29 }, { x: 46, y: 16 }, { x: 60, y: 16 }, { x: 46, y: 29 }, { x: 60, y: 29 }],
  igralci: [
    { x: 4, y: 3, ekipa: "A" }, { x: 14, y: 3, ekipa: "A" }, { x: 9, y: 12, ekipa: "A", oznaka: "1" }, { x: 7, y: 7, ekipa: "B" }, { x: 11, y: 8, ekipa: "B" },
    { x: 48, y: 3, ekipa: "A" }, { x: 58, y: 3, ekipa: "N" }, { x: 48, y: 12, ekipa: "N" }, { x: 58, y: 12, ekipa: "A" }, { x: 52, y: 7, ekipa: "B" }, { x: 55, y: 8, ekipa: "B" },
    { x: 4, y: 18, ekipa: "A" }, { x: 14, y: 27, ekipa: "A" }, { x: 4, y: 27, ekipa: "A" }, { x: 9, y: 22, ekipa: "B" },
    { x: 48, y: 22, ekipa: "N" }, { x: 58, y: 22, ekipa: "N" }, { x: 51, y: 19, ekipa: "A" }, { x: 55, y: 26, ekipa: "A" }, { x: 52, y: 23, ekipa: "B" }, { x: 55, y: 21, ekipa: "B" },
  ],
  zoge: [{ x: 9.6, y: 12.6 }, { x: 48.6, y: 3.6 }, { x: 4.6, y: 18.6 }, { x: 51.6, y: 19.6 }],
  puscice: [
    { od: { x: 9, y: 12 }, do: { x: 4, y: 3 }, vrsta: "podaja" }, { od: { x: 4, y: 3 }, do: { x: 14, y: 3 }, vrsta: "podaja" },
    { od: { x: 48, y: 3 }, do: { x: 58, y: 12 }, vrsta: "podaja" }, { od: { x: 58, y: 3 }, do: { x: 58, y: 7 }, vrsta: "tek" },
    { od: { x: 4, y: 18 }, do: { x: 4, y: 27 }, vrsta: "podaja" }, { od: { x: 14, y: 27 }, do: { x: 14, y: 18 }, vrsta: "tek", oznaka: "menjava mest" },
    { od: { x: 51, y: 19 }, do: { x: 48, y: 22 }, vrsta: "podaja" }, { od: { x: 48, y: 22 }, do: { x: 55, y: 26 }, vrsta: "podaja" },
  ],
  legenda: ["4 postaje 14 × 13 m, po 7 igralcev (5 v igri + 2 čakata, menjava po 45 s)", "Na vsaki postaji 3 min, 30 s menjava – v smeri urinega kazalca", "Brez dvobojev s telesnim stikom v prvem krogu postaj"],
};

const OGREVANJE_IO: Omit<Vaja, "st" | "zacetek" | "konec"> = {
  del: "uvodni",
  naslov: "Ogrevanje z igralnimi oblikami – 4 postaje (metoda igre)",
  cilj: "Ogrevanje skozi igro: posest in odkrivanje v majhnih skupinah (1 + 2 : 2, sredine 4 : 2, 3 : 1 z menjavo mest, 2 + 2 : 2) – telo in glava se pripravita na tekmovalne odločitve.",
  kognitivniCilj: "Igralec pred sprejemom pogleda in najde prostega soigralca; po izgubi takoj preklopi v obrambo.",
  prostor: "4 kvadrati 14 × 13 m na igrišču 65 × 30 m.",
  igralci: "4 skupine po 7 = 28; na postaji 5 v igri, 2 čakata in vstopita po 45 s. Vratarji ogrevanje s trenerjem vratarjev.",
  zacetniPolozaji: "Skupina na svoji postaji; napadalci na stožcih ob robu, branilci v sredini.",
  oprema: ["16 stožcev", "Ovratnice v 3 barvah", "12 žog"],
  intervali: "2 min dinamičnega raztezanja + 4 postaje × 2:30, 30 s menjava = 14–15 min",
  rotacije: "Po vsaki postaji skupina gre naprej v smeri urinega kazalca; v skupini se branilci menjajo po 45 s ali po osvojitvi žoge.",
  potek: [
    "P1 1 + 2 : 2: dva napadalca na stožcih in en v sredini proti dvema branilcema; srednji se odkriva od žoge k žogi, podaja skozi branilca šteje 1 točko.",
    "P2 sredine 4 : 2 (tri barve): štirje na robu, dva v sredini; kdor izgubi žogo, gre v sredino z igralcem, ki je podal.",
    "P3 3 : 1 z menjavo mest: trije na stožcih trikotnika, en branilec; po podaji igralec zamenja mesto s prostim stožcem.",
    "P4 2 + 2 : 2: dva prosta igralca na robu in dva v sredini proti dvema; igralci v sredini iščejo podajo v sredino in obrat.",
  ],
  izvedba: [
    "Trener v 2 min pokaže postaje; igralci se razdelijo v 4 skupine po 7.",
    "2 min dinamičnega raztezanja ob postaji, nato pisk za začetek.",
    "Na vsaki postaji 2:30 igre; branilci se menjajo po 45 s ali ob osvojitvi žoge.",
    "Pisk: menjava postaje v 30 s (v smeri urinega kazalca).",
    "Po 4 postajah kratko pitje in prehod v glavni del.",
  ],
  pravila: ["Največ 2 dotika (P2 in P3 1 dotik v drugem krogu).", "V prvi minuti branilci ne odvzemajo s telesom – samo zapirajo poti podaj.", "Žoga ven = nova žoga od trenerja."],
  poudarki: ["Pogled čez ramo pred sprejemom.", "Odpri telo proti naslednji podaji.", "Po izgubi 3 s pritiska."],
  napake: [
    { napaka: "Igralci na robu stojijo pri stožcu in ne ponudijo kota podaje.", popravek: "Premik v kot podaje ob vsaki podaji – »Pokaži se med branilcema!«" },
    { napaka: "Prehitro tempo v prvih minutah, mišice še niso ogrete.", popravek: "Prva postaja v 70 % tempa in brez odvzema s telesom, nato stopnjuj." },
  ],
  merila: ["≥ 8 zaporednih podaj na P2", "Vsak igralec vsaj 2-krat v sredini"],
  principi: ["N1", "N2"], progresija: ["Ena postaja z 1 dotikom."], regresija: ["Večji kvadrati 16 × 15 m."],
  abc: { A: "1 dotik na vseh postajah.", B: "Kot zapisano.", C: "3 dotiki, branilci samo zapirajo poti." },
  povezavaSTekmo: "Situacijska priprava z metodo igre: že ogrevanje je igra – posest, odkrivanje in pritisk po izgubi kot na tekmi.",
  diagram: D_OGREVANJE_IO,
};

/** Treningi v situacijski pripravi, kjer ogrevanje z igralnimi oblikami zamenja fartlek. */
const IO_DNEVI = new Set(["2027-02-23", "2027-03-02", "2027-03-09"]);

type Zamenjava = { st: number; vaja: Omit<Vaja, "st" | "zacetek" | "konec">; utrip: string };

const ZAMENJAVE: Record<string, Zamenjava> = {
  "2027-02-22": { st: 2, utrip: "T7 · začetek situacijske priprave: igra v pogojih tekme > 180, eksplozivna moč (kontrast)", vaja: kontrast(1, "Situacijska priprava", "Začetek situacijske priprave: specialna moč nogometaša – eksplozivna in odrivna – takoj v nogometni akciji; 1 krog, ker sledita igra v pogojih tekme in 6 : 4.") },
  "2027-02-25": { st: 2, utrip: "T7 · situacijska priprava: hitrost z zaključkom", vaja: hitrost(5, 6, "15–20 m", "~25 s", "75 s", true, "T7") },
  "2027-03-04": { st: 5, utrip: "T8 · moč – vzdrževanje (OM + RM) po testih", vaja: moc("OMRM", 25, "vzdrževanje 25/25", "T8", "Vzdrževanje osnovne in repetitivne moči po testih hitrosti – krajši čas dela.") },
  "2027-03-08": { st: 2, utrip: "T9 · situacijska priprava: kontrast pol volumna", vaja: kontrast(1, "Situacijska priprava", "Situacijska priprava pred prvenstvom: kakovost in hitrost, polovica obsega.") },
  "2027-03-11": { st: 2, utrip: "T9 · svežina: hitrost 3 šprinti × 4 serije", vaja: hitrost(3, 4, "10–15 m", "~30 s", "90 s", true, "T9") },
  "2027-01-14": { st: 3, utrip: "T1 · 145–160 utripov/min, moč OM", vaja: moc("OM", 30, "1 obhod 30/30", "T1", "Nadaljevati osnovno moč celega telesa iz ponedeljka (2. trening moči v tednu)."), },
  "2027-01-18": { st: 3, utrip: "T2 · 160–175 utripov/min, moč OM + RM", vaja: moc("OMRM", 35, "35/35", "T2", "Prehod z osnovne na repetitivno moč: hitrejši tekoči ritem, daljše delo."), },
  "2027-01-25": { st: 3, utrip: "T3 · 175–180 utripov/min, moč RM", vaja: moc("RM", 40, "40/40", "T3", "Repetitivna moč: veliko hitrih ponovitev, kratki stiki s tlemi, met žoge in medicinke."), },
  "2027-02-01": { st: 3, utrip: "T4 · 175–180 utripov/min, moč OM + RM", vaja: moc("OMRM", 40, "40/40", "T4", "Osnovna + repetitivna moč (osnovna + specialna priprava): daljše delo v tekočem ritmu."), },
  "2027-02-08": { st: 3, utrip: "T5 · 175–180 utripov/min, moč RM + začetek EM (največji volumen)", vaja: moc("RMEM", 45, "45/45", "T5", "Največji volumen moči v 1. fazi; eksplozivne postaje z udarcem po žogi in šprintom."), },
  "2027-01-21": { st: 2, utrip: "T2 · prvi trening hitrosti (popoln odmor)", vaja: hitrost(4, 6, "10–15 m", "~30 s", "90 s", false, "T2") },
  "2027-01-28": { st: 2, utrip: "T3 · hitrost 1–2 na teden", vaja: hitrost(5, 6, "10–15 m", "~25 s", "75 s", false, "T3") },
  "2027-02-04": { st: 2, utrip: "T4 · hitrost z zaključkom", vaja: hitrost(5, 6, "15 m", "~25 s", "90 s", true, "T4") },
  "2027-02-11": { st: 2, utrip: "T5 · hitrost z zaključkom (krajši odmor)", vaja: hitrost(6, 5, "15–20 m", "~25 s", "90 s", true, "T5") },
  "2027-01-19": {
    st: 2, utrip: "T2 · 160–175 utripov/min, variabilna metoda",
    vaja: {
      del: "glavni", naslov: "Kontinuirani poligon z žogo – osnovna vzdržljivost z variabilno metodo (2 × 7 min)",
      cilj: "Razvijati osnovno vzdržljivost pri 160–175 utripih/min z neprekinjenim gibanjem z žogo: vodenje, odbojna podaja, dolga podaja, spremembe tempa in smeri.",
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
      merila: ["Utrip po serijah 160–175", "≥ 80 % dolgih podaj sprejetih"],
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
  ["2027-01-19", /intervali 15\/15 \(90 % VIFT\)/, "kontinuirani poligon z žogo (160–175)"],
  ["2027-01-26", /specialna vzdržljivost SSG 3v3 \+ joker/, "ponavljalna metoda 4 : 4 na 4 mala vrata"],
  ["2027-02-02", /RSA 2 × 6 × 15 m/, "ponavljalna metoda 3 + 3 : 3"],
  ["2027-02-09", /ponavljajoči šprinti 2 × 6 × 20 m/, "specialna vzdržljivost 1 + 1 : 1"],
];

/** V treningih T1–T5 zamenja kondicijsko vajo z vajo z žogo po načrtu 1. faze (isti čas). */
/** Dodatne zamenjave (druga vaja v istem treningu). */
const ZAMENJAVE_2: Record<string, { st: number; vaja: Omit<Vaja, "st" | "zacetek" | "konec"> }> = {
  "2027-02-16": { st: 4, vaja: INTERVALNA_111 },
  "2027-02-22": { st: 3, vaja: SITUACIJSKA },
  "2027-03-08": { st: 4, vaja: SITUACIJSKA },
};

export function vstaviKondicijoFaza1(treningi: Trening[]) {
  for (const t of treningi) {
    const z2 = ZAMENJAVE_2[t.id];
    if (z2) {
      const i = t.vaje.findIndex((v) => v.st === z2.st);
      if (i >= 0) t.vaje[i] = { ...z2.vaja, st: t.vaje[i].st, zacetek: t.vaje[i].zacetek, konec: t.vaje[i].konec } as Vaja;
    }
    const z = ZAMENJAVE[t.id];
    const f = FARTLEK_DNEVI.find(([id]) => id === t.id);
    if (z) {
      const i = t.vaje.findIndex((v) => v.st === z.st);
      if (i >= 0) {
        const stara = t.vaje[i];
        t.vaje[i] = { ...z.vaja, st: stara.st, zacetek: stara.zacetek, konec: stara.konec } as Vaja;
      }
    }
    if (f && t.vaje[0]?.st === 1 && /^Ogrevanje [ABC] \+ priprava/.test(t.vaje[0].naslov)) {
      const [ime, korak] = PRIPRAVA[f[1]];
      const ogr = IO_DNEVI.has(t.id) ? OGREVANJE_IO : fartlek(f[2], ime, korak);
      t.vaje[0] = { ...ogr, st: 1, zacetek: t.vaje[0].zacetek, konec: t.vaje[0].konec } as Vaja;
    }
    for (const [id, re, nov] of TEME) if (id === t.id && t.tema) t.tema = t.tema.replace(re, nov);
    const utrip = z?.utrip ?? f?.[3];
    if (utrip) t.posebnosti = [`Kondicija priprav z žogo – ${utrip}. Utrip merijo igralci sami po seriji (15 s × 4).`, ...(t.posebnosti ?? [])];
  }
}
