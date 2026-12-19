// Hitra krila: odmik, tek za hrbet, valovi s širino in 2 proti 1 na boku.
// Lastno besedilo in lastni diagrami. Brez imen igralcev in virov.
// Smer napada: levo → desno; desna stran igrišča je spodaj (2, 4 in 7 spodaj).
import type { Diagram, Vaja } from "./treningi.ts";

export const KR_IDEJA =
  "Hitro krilo je naše najmočnejše orožje le, če dobi žogo v pravem trenutku in v pravem prostoru. Zaporedje je vedno enako: krilo se najprej približa (odmik od branilca), vrne žogo z enim dotikom in v trenutku vrnitve steče za hrbet; podaja pride v tek, ne v noge. V igri krila držijo širino v bočnem pasu, da se trije branilci raztegnejo, in napadejo kazenski prostor, preden se obramba postavi. Na boku z bočnim branilcem ustvarimo 2 proti 1: bočni prekrije ali vteče notri, krilo se odloči – ven ali noter.";

/** Odločitve krila. */
export const KR_ODLOCITEV: { ce: string; potem: string }[] = [
  { ce: "Branilec stoji tik za mano", potem: "Približam se, vrnem z enim dotikom in takoj tečem za njegov hrbet." },
  { ce: "Branilec je daleč, pred mano je prostor", potem: "Obrat s prvim dotikom in vodenje v prostor – brez povratne podaje." },
  { ce: "Bočni prekriva in branilec gre z njim", potem: "Noter – strel ali podaja devetki." },
  { ce: "Branilec ostane na meni", potem: "Podaja bočnemu v prekrivanje – predložek iz globine." },
  { ce: "Sem v coni predložka", potem: "Pogled: rez nazaj (prost igralec na 11 m), prva vratnica (napadalec pred branilcem) ali strel." },
];

/** Klici za krila in bočne branilce. */
export const KR_KLICI: [string, string][] = [
  ["»Za hrbet!«", "krilo steče za branilca v trenutku povratne podaje"],
  ["»V tek!«", "podajalec poda v prostor pred tekača"],
  ["»Široko!«", "krilo ostane v bočnem pasu, dokler žoga ne pride"],
  ["»Grem čez!«", "bočni branilec prekriva po zunanji strani"],
  ["»Noter!«", "bočni vteče v polprostor, krilo ostane zunaj"],
];

export const KR_U15: string[] = [
  "Predložki pomenijo glave: največ ~16 skokov za glavo na igralca na trening; zaključek po predložku šteje tudi z nogo ali z rezom nazaj.",
  "Hitra krila pri U-15 pogosto tečejo prezgodaj – merimo, kolikokrat je tek začel ob vrnitvi (cilj ≥ 3/4).",
  "Valovi so naporni (RPE 7–8): serije kratke, odmor aktiven (čakajoči igralci), drsni start samo s strani.",
];

export const KR_NACRT: { kdaj: string; vaja: string; namen: string }[] = [
  { kdaj: "Pet 5. 2. (T4-3) – vaja 4, 45′–55′", vaja: "Vaja 3 (2 proti 1 na boku → 3 proti 2), 2 × 4 min", namen: "Vstavljeno: zaključek protinapada prek boka po osvojitvi žoge." },
  { kdaj: "Priprave T5–T7", vaja: "Vaja 2 (valovi 5 proti 3)", namen: "Širina v bočnem pasu in napad kazenskega prostora, preden se obramba postavi." },
  { kdaj: "Čet 25. 2. (T7-3, MD-2) – vaja 2, 12′–22′", vaja: "Vaja 1 (sprejmi – vrni – za hrbet) po 2 letečih šprintih", namen: "Vstavljeno: tek za hrbet ob vrnitvi žoge – teki v prostor pred tekmo." },
  { kdaj: "Pomlad, MD-3 / MD-2", vaja: "Vaja 1 ali 3 (10–15 min)", namen: "Ko nasprotnik brani nizko in ozko – napad prek kril." },
];

// ---------- Vaja 1: sprejmi – vrni – za hrbet ----------
const d1: Diagram = {
  naslov: "Polje 32 × 24 m · romb iz 4 stožcev v sredini, 2 stožca ob straneh · 9–10 igralcev na postajo",
  sirina: 36,
  visina: 28,
  cone: [{ x: 2, y: 2, s: 32, v: 24 }],
  stozci: [
    { x: 15, y: 14 }, { x: 19, y: 10.5 }, { x: 23, y: 14 }, { x: 19, y: 17.5 },
    { x: 13, y: 22 }, { x: 13, y: 6 },
  ],
  zoge: [{ x: 6.4, y: 14.6 }],
  igralci: [
    { x: 5, y: 14, ekipa: "A", oznaka: "8" },
    { x: 9, y: 23, ekipa: "A", oznaka: "7" },
    { x: 9, y: 5, ekipa: "A", oznaka: "11" },
    { x: 32, y: 14, ekipa: "A", oznaka: "10" },
  ],
  puscice: [
    { od: { x: 6.6, y: 14.8 }, do: { x: 9.8, y: 21.8 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 8.2, y: 22.4 }, do: { x: 4.8, y: 15.6 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 10, y: 23.4 }, do: { x: 24, y: 23.4 }, vrsta: "tek", oznaka: "za hrbet" },
    { od: { x: 6.2, y: 14 }, do: { x: 24, y: 22 }, vrsta: "podaja", oznaka: "3 v tek" },
    { od: { x: 25, y: 22.4 }, do: { x: 31, y: 15.2 }, vrsta: "podaja", oznaka: "4" },
  ],
  legenda: [
    "8 poda krilu 7, ki se približa k stožcu; 7 vrne z enim dotikom in v trenutku vrnitve steče za stranski stožec (»hrbet branilca«); 8 poda skozi romb v tek.",
    "7 poda 10 na vrhu, ki enako začne na drugo stran s krilom 11. Vsak sledi svoji podaji na naslednje mesto.",
  ],
};

export const VAJA_KR_1: Vaja = {
  st: 1,
  naslov: "Sprejmi – vrni – za hrbet: krilo v romb (2 žogi kot nadgradnja)",
  del: "uvodni",
  zacetek: "0′",
  konec: "14′",
  cilj: "Avtomatizirati odmik krila, povratno podajo z enim dotikom in tek za hrbet v pravem trenutku; podaja skozi sredino v tek.",
  kognitivniCilj: "Krilo pred približanjem pogleda čez ramo; tek začne ob vrnitvi žoge, ne prej. Podajalec bere hitrost teka in poda v prostor.",
  zacetniPolozaji: "8 na začetku (levo), 7 spodaj ob stranskem stožcu, 11 zgoraj, 10 na vrhu (desno); po 2–3 igralci na vsakem mestu.",
  vloge: "8 in 10: odpreta igro, podaja skozi romb. Krili: približanje, vrnitev, tek za hrbet, podaja na vrh. Vsak sledi svoji podaji.",
  prostor: "Polje 32 × 24 m: romb iz 4 stožcev v sredini (razdalja ~7 m), stranska stožca 8 m od roba za »hrbet branilca«.",
  igralci: "4 postaje po 9 igralcev (36); vratarji s trenerjem vratarjev (igra z nogo, nato na vrhu postaje).",
  oprema: ["24 stožcev (6 na postajo)", "12 žog", "Majice za krila (neobvezno)"],
  intervali: "Serija 1: 5 min ena žoga. Serija 2: 5 min dve žogi hkrati (8 in 10 začneta istočasno). 2 min mobilnost in stopnjevanje vmes.",
  rotacije: "Vsak sledi svoji podaji: 8 → 7 → 10 → 11 → 8; vsi igrajo krilo.",
  potek: [
    "8 poda krilu 7, ki se približa k stožcu (odmik od »branilca«).",
    "7 vrne z enim dotikom in v trenutku vrnitve steče za stranski stožec.",
    "8 poda skozi romb v tek – krilo ne upočasni.",
    "7 poda 10 na vrhu; 10 začne isto zaporedje z 11 na drugi strani.",
    "Nadgradnja: dve žogi hkrati – 8 in 10 začneta istočasno, glasna komunikacija.",
  ],
  pravila: ["Krilo vrne z enim dotikom.", "Podaja v tek: krilo ne sme upočasniti.", "Pri dveh žogah: klic pred vsako podajo."],
  poudarki: ["»Za hrbet!« – tek ob vrnitvi, ne prej.", "»V tek!« – podaja pred tekača.", "Pogled čez ramo pred približanjem."],
  principi: ["N3", "N4", "N6"],
  progresija: ["Dve žogi hkrati.", "Krilo konča s strelom na mali gol na vrhu namesto podaje 10."],
  regresija: ["Krilo sme sprejeti z dvema dotikoma.", "Krajše razdalje (romb 5 m)."],
  napake: [
    { napaka: "Krilo čaka žogo pri stožcu – ni odmika.", popravek: "Pristopi k žogi; tek nazaj šele po vrnitvi." },
    { napaka: "Tek se začne pred vrnitvijo – podaja pride za hrbet tekača.", popravek: "Vrni, nato pospeši; podajalec počaka na prvi korak." },
  ],
  abc: {
    A: "Dve žogi, krilo vrne z nogo, ki je dlje od stožca.",
    B: "Ena žoga, osnovna pravila.",
    C: "Ena žoga, krilo 2 dotika.",
  },
  merila: ["Teki ob vrnitvi (pravi trenutek) ≥ 3/4.", "Podaje v tek brez ustavitve krila ≥ 7/10."],
  povezavaSTekmo: "Krilo dobi žogo v tek za branilcem – najhitrejša pot v zadnjo tretjino.",
  diagram: d1,
};

// ---------- Vaja 2: valovi 5 proti 3 s širino ----------
const d2: Diagram = {
  naslov: "Polje 44 × 36 m · bočna pasova 5 m · 5 proti 3 + vratar, val v obe smeri",
  sirina: 48,
  visina: 40,
  cone: [
    { x: 2, y: 2, s: 44, v: 36 },
    { x: 2, y: 2, s: 44, v: 5, oznaka: "bočni pas", poudarjena: true },
    { x: 2, y: 33, s: 44, v: 5, oznaka: "bočni pas", poudarjena: true },
  ],
  goli: [
    { x: 46, y: 20, navpicen: true, velikost: 5 },
    { x: 2, y: 20, navpicen: true, velikost: 5 },
  ],
  zoge: [{ x: 5.4, y: 39 }],
  igralci: [
    { x: 4, y: 39.2, ekipa: "N", oznaka: "T" },
    { x: 15, y: 4.5, ekipa: "A", oznaka: "11" },
    { x: 15, y: 35.5, ekipa: "A", oznaka: "7" },
    { x: 20, y: 20, ekipa: "A", oznaka: "9" },
    { x: 12, y: 14, ekipa: "A", oznaka: "8" },
    { x: 12, y: 26, ekipa: "A", oznaka: "10" },
    { x: 30, y: 12.5, ekipa: "B" },
    { x: 33.5, y: 22, ekipa: "B" },
    { x: 30.5, y: 24, ekipa: "B" },
    { x: 44.5, y: 20, ekipa: "GK" },
    { x: 3.5, y: 20, ekipa: "GK" },
  ],
  puscice: [
    { od: { x: 5.6, y: 38.4 }, do: { x: 14.6, y: 5.8 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 16.2, y: 4.5 }, do: { x: 31, y: 4.5 }, vrsta: "vodenje", oznaka: "11 v pasu" },
    { od: { x: 20.8, y: 19.8 }, do: { x: 39, y: 17.4 }, vrsta: "tek", oznaka: "prva vratnica" },
    { od: { x: 16.2, y: 35 }, do: { x: 37, y: 26 }, vrsta: "tek", oznaka: "druga vratnica" },
    { od: { x: 32, y: 5.6 }, do: { x: 36.6, y: 25.2 }, vrsta: "podaja", oznaka: "2 predložek" },
  ],
  legenda: [
    "Trener poda diagonalno na krilo v bočnem pasu na daljši strani; krili držita širino, 9 napade prvo vratnico, nasprotno krilo drugo vratnico.",
    "Po zaključku val takoj v drugo smer: čakajoča krila druge ekipe vstopita, dva napadalca prejšnjega vala izstopita. Branilci po osvojitvi takoj v protinapad.",
  ],
};

export const VAJA_KR_2: Vaja = {
  st: 2,
  naslov: "Valovi 5 proti 3 – krila v bočnem pasu raztegnejo obrambo",
  del: "glavni",
  zacetek: "0′",
  konec: "24′",
  cilj: "Z dvema kriloma v bočnem pasu raztegniti tri branilce in napasti kazenski prostor, preden se obramba postavi; po izgubi takoj prehod.",
  kognitivniCilj: "Krilo ve, kdaj ostati v pasu (žoga na drugi strani) in kdaj napasti kazenski prostor (žoga pri nasprotnem krilu); v coni predložka izbere med rezom nazaj, predložkom in strelom.",
  zacetniPolozaji: "Napad: 11 in 7 v bočnih pasovih, 9 v sredini, 8 in 10 za njim. Obramba: 3 branilci in vratar. Za vsakim golom čakata 2 krila druge ekipe.",
  vloge: "Krili: širina in napad kazenskega prostora; 9: prva vratnica, veže centralne; 8 in 10: podpora in rez nazaj. Branilci: zapirajo sredino, po osvojitvi protinapad na nasprotni gol.",
  prostor: "Polje 44 × 36 m, velik gol z vratarjem na vsakem koncu, bočna pasova 5 m ob obeh straneh.",
  igralci: "2 polji po 14 (2 ekipi po 7: 5 v napadu, 2 krila čakata; 3 branilci iz druge ekipe) + vratarja; na drugem polju en velik gol in 2 mala gola. Preostalih 8: postaja z vajo 1, menjava po 2 serijah.",
  oprema: ["2–3 veliki goli", "2 mala gola", "Stožci za bočne pasove", "Majice v 2 barvah", "Žoge pri trenerjih na obeh koncih"],
  intervali: "4 × 4 min, 2 min odmora (aktivno: čakajoči igralci, voda).",
  rotacije: "Po vsakem valu 2 napadalca izstopita, čakajoči krili vstopita; po 2 serijah menjava s postajo.",
  potek: [
    "Trener poda diagonalno na krilo v bočnem pasu na daljši strani.",
    "Krilo napade po pasu; 9 napade prvo vratnico, nasprotno krilo drugo vratnico, 8 ali 10 rez nazaj na 11 m.",
    "Zaključek v 10 s; po zaključku drugi trener takoj začne val v drugo smer s kriloma, ki čakata.",
    "Branilci po osvojitvi takoj na nasprotni gol (protinapad 3 proti 2).",
    "Nadgradnja: ob prvi podaji trenerja 2 branilca stečeta nazaj z golove črte – manj časa za odločitev.",
  ],
  pravila: [
    "Gol po podaji iz bočnega pasu = 2, drugi gol = 1.",
    "Gol v 10 s od prve podaje = +1.",
    "V bočnem pasu ne sme braniti nihče (v osnovni različici).",
    "Glave: največ ~16 na igralca na trening.",
  ],
  poudarki: ["»Široko!« – krilo v pasu, dokler žoga ne pride.", "Zasedi 3 cone: prva vratnica, druga vratnica, rez nazaj.", "Hitreje kot obramba: zaključek v 3–4 podajah."],
  principi: ["N5", "N6", "N8"],
  progresija: ["2 branilca stečeta nazaj z golove črte ob prvi podaji.", "Branilec sme v bočni pas."],
  regresija: ["5 proti 2.", "Zaključek v 15 s."],
  napake: [
    { napaka: "Krili zapustita pas prezgodaj – obramba ostane ozka.", popravek: "V pasu, dokler žoga ni na tvoji strani ali pri nasprotnem krilu." },
    { napaka: "Vsi tečejo na isto mesto v kazenskem prostoru.", popravek: "Tri cone: prva vratnica (9), druga vratnica (krilo), rez nazaj (8/10)." },
  ],
  abc: {
    A: "Povratek dveh branilcev, zaključek v 8 s.",
    B: "Osnovna pravila.",
    C: "5 proti 2, zaključek v 15 s.",
  },
  merila: ["Zaključki po podaji iz bočnega pasu ≥ 2 na serijo.", "Zasedene 3 cone ob predložku ≥ 3/5 akcij."],
  povezavaSTekmo: "Proti nizki obrambi: krila široko, napad kazenskega prostora v treh conah, preden se obramba postavi.",
  diagram: d2,
};

// ---------- Vaja 3: 2 proti 1 na boku → 3 proti 2 ----------
const d3: Diagram = {
  naslov: "Polje 40 × 35 m · bočna kanala 10 m · bočni + krilo proti branilcu, 9 v sredini",
  sirina: 44,
  visina: 39,
  cone: [
    { x: 2, y: 2, s: 40, v: 35 },
    { x: 2, y: 2, s: 40, v: 10, oznaka: "kanal" },
    { x: 2, y: 27, s: 40, v: 10, oznaka: "kanal", poudarjena: true },
  ],
  goli: [
    { x: 42, y: 19.5, navpicen: true, velikost: 5 },
    { x: 2, y: 19.5, navpicen: true, velikost: 5 },
  ],
  stozci: [{ x: 31, y: 16 }, { x: 31, y: 23 }],
  zoge: [{ x: 4.6, y: 20.4 }],
  igralci: [
    { x: 3.5, y: 19.5, ekipa: "GK" },
    { x: 10, y: 31, ekipa: "A", oznaka: "2" },
    { x: 18, y: 30.5, ekipa: "A", oznaka: "7" },
    { x: 24, y: 19.5, ekipa: "A", oznaka: "9" },
    { x: 26, y: 30.5, ekipa: "B" },
    { x: 36.5, y: 16.5, ekipa: "B" },
    { x: 40.5, y: 19.5, ekipa: "GK" },
  ],
  puscice: [
    { od: { x: 4.8, y: 21 }, do: { x: 9.4, y: 30 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 11.2, y: 30.8 }, do: { x: 17, y: 30.6 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 10.6, y: 32.2 }, do: { x: 36, y: 35.6 }, vrsta: "tek", oznaka: "prekrivanje" },
    { od: { x: 19, y: 29.8 }, do: { x: 28, y: 25 }, vrsta: "vodenje", oznaka: "noter" },
    { od: { x: 25, y: 19.8 }, do: { x: 34, y: 21 }, vrsta: "tek", oznaka: "vtek" },
  ],
  legenda: [
    "Vratar poda bočnemu (2), ta krilu (7) pred branilcem. Bočni prekriva po zunanji strani: če branilec gre z njim, krilo noter (strel ali podaja 9); če ostane na krilu, podaja bočnemu v globino in predložek.",
    "9 vteče med stožca pozno, pred centralnega branilca. Po zaključku napad v drugo smer po drugem kanalu.",
  ],
};

export const VAJA_KR_3: Vaja = {
  st: 3,
  naslov: "2 proti 1 na boku – prekrivanje bočnega in odločitev krila (nadgradnja 3 proti 2)",
  del: "glavni",
  zacetek: "0′",
  konec: "24′",
  cilj: "Ustvariti 2 proti 1 na boku s prekrivanjem ali notranjim tekom bočnega; krilo se odloči ven ali noter, 9 pozno napade prostor pred branilcem.",
  kognitivniCilj: "Krilo bere branilca: gre z bočnim → noter; ostane na krilu → podaja v prekrivanje. 9 ne teče prezgodaj – vtek ob pogledu krila.",
  zacetniPolozaji: "Na vsaki strani: bočni in krilo v kanalu, branilec v kanalu; 9 v sredini, centralni branilec pred golom; vratarja na obeh golih.",
  vloge: "Bočni: prekrivanje ali notranji tek ob pravem trenutku. Krilo: 1 proti 1 napade branilca, nato odločitev. 9: pozni vtek med stožca. Branilci: branijo kanal in sredino.",
  prostor: "Polje 40 × 35 m, velik gol z vratarjem na vsakem koncu, bočna kanala 10 m; 2 stožca 7 m pred golom označita prostor za vtek.",
  igralci: "2 polji po 14 + vratar (tretji vratar menja po 2 serijah): na vsakem polju 4 trojke (bočni, krilo, 9) in 2 branilca na kanal, menjava vlog po seriji. Preostalih 8: postaja z vajo 1.",
  oprema: ["2–3 veliki goli", "Stožci za kanale in prostor vteka", "Majice", "Žoge pri vratarjih"],
  intervali: "4 × 4 min, 1 min 30 s odmora; akcija vsakih ~25 s izmenično z obeh strani.",
  rotacije: "Trojke izmenično z leve in desne; po vsaki seriji branilci zamenjajo z eno trojko; po 2 serijah menjava s postajo.",
  potek: [
    "Vratar poda bočnemu, bočni krilu pred branilcem v kanalu.",
    "Krilo napade branilca 1 proti 1; bočni prekriva po zunanji strani (»Grem čez!«) ali vteče notri (»Noter!«).",
    "Branilec gre z bočnim → krilo noter (strel ali 9); branilec ostane → podaja bočnemu v globino, predložek.",
    "9 vteče pozno med stožca; zaključek v 8 s. Nato napad z druge strani v drugo smer.",
    "Nadgradnja 3 proti 2: drugi branilec pomaga v kanalu – prosta postane podaja na 9 v sredini.",
  ],
  pravila: [
    "Gol po prekrivanju ali notranjem teku bočnega = 2.",
    "Gol iz predložka z nogo ali po rezu nazaj = 2, z glavo = 1 (manj glav).",
    "Branilci po osvojitvi: podaja vratarju ali čez sredinsko črto = 1.",
  ],
  poudarki: ["Krilo: »Napadi branilca – prisili ga v odločitev.«", "Bočni: »Teci, ko krilo sprejme – ne prej.«", "9: »Pozno – pred branilca.«"],
  principi: ["N6", "N7", "N8"],
  progresija: ["3 proti 2: drugi branilec pomaga na boku.", "Zaključek v 6 s."],
  regresija: ["Branilec v kanalu polaktiven.", "Brez centralnega branilca."],
  napake: [
    { napaka: "Krilo poda bočnemu, preden je napadlo branilca – branilec ostane med njima.", popravek: "Najprej vodenje proti branilcu; ko se odloči, podaja ali noter." },
    { napaka: "9 je v kazenskem prostoru prezgodaj in stoji.", popravek: "Vtek med stožca ob pogledu krila – pred branilca." },
  ],
  abc: {
    A: "3 proti 2, zaključek v 6 s.",
    B: "Osnovna pravila (2 proti 1 + 9 proti centralnemu).",
    C: "Branilec v kanalu polaktiven.",
  },
  merila: ["Pravilne odločitve krila (ven/noter) ≥ 4/5.", "Zaključki iz 2 proti 1 ≥ 3 na serijo na polje."],
  povezavaSTekmo: "Ko branilec zapre krilo, bočni ustvari 2 proti 1 – krilo izbere stran, kjer branilca ni.",
  diagram: d3,
};

export const KR_VAJE: Vaja[] = [VAJA_KR_1, VAJA_KR_2, VAJA_KR_3];
