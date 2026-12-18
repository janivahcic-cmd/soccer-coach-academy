// Prosti pas za zaslonom: igra 4 proti 4 s sprejemalci in zasloni na koncih polja.
// Ideja iz posnetka igre (24 s), zapisana z lastnimi besedami in lastnimi diagrami. Brez imen igralcev in virov.
// Smer: polje je vodoravno, ekipa v posesti napada izmenično oba konca.
import type { Diagram, Vaja } from "./treningi.ts";

export const PL_IDEJA =
  "Na vsakem koncu polja sta dva ozka pasova: zunanji (ciljni) pas za sprejemalca in notranji pas za zaslon. Ekipa z žogo ima na obeh koncih sprejemalca, ekipa brez žoge pa zaslon, ki stoji med žogo in sprejemalcem. Točka je podaja po tleh v ciljni pas – možna le, ko sprejemalec z gibanjem odpre pas mimo zaslona in podajalec to pravočasno vidi. Ob izgubi žoge se vlogi na koncih takoj zamenjata: sprejemalci postanejo zasloni in obratno.";

/** Vloge in naloge (kaj vsak dela). */
export const PL_VLOGE: { vloga: string; kje: string; naloga: string }[] = [
  { vloga: "Sprejemalec (S)", kje: "zunanji pas na koncu, ekipa z žogo", naloga: "Pokaže se na eno stran, nato odpre pas na drugi (zavajanje); ob podaji je že v prostoru, ne čaka na mestu." },
  { vloga: "Zaslon (Z)", kje: "notranji pas pred sprejemalcem, ekipa brez žoge", naloga: "Stoji med žogo in sprejemalcem, bere telo podajalca in zapre pas; iz svojega pasu ne sme." },
  { vloga: "Srednja igralca", kje: "srednji del polja, obe ekipi 2 proti 2", naloga: "Z žogo: ohranita posest in iščeta odprt pas; brez žoge: bereta podajo in stopita v linijo (prestrezanje)." },
];

/** Racionalna odločitev podajalca (če – potem). */
export const PL_ODLOCITEV: { ce: string; potem: string }[] = [
  { ce: "Zaslon stoji v liniji med mano in sprejemalcem", potem: "Ne silim – podaja soigralcu v sredini ali vodenje v širino, da se kot spremeni." },
  { ce: "Sprejemalec je zaslon potegnil na eno stran", potem: "Takoj podaja v pas na drugi strani – žoga gre tja, kamor sprejemalec teče, ne tja, kjer stoji." },
  { ce: "Na tem koncu je pas zaprt, na drugem odprt", potem: "Zamenjam smer: »Sredina!« (prek soigralca v sredini) ali »Okrog!« (nazaj in po strani) in napad na drugi konec." },
  { ce: "Srednji branilec bere mojo podajo", potem: "Zavedem s telesom (pogled ena stran, podaja druga) ali odigram prek soigralca (tretji igralec)." },
  { ce: "Izgubimo žogo", potem: "Sprejemalec takoj v notranji pas (zaslon), srednja igralca zapreta najbližjo podajo." },
];

/** Pravila igre (osnovna oblika). */
export const PL_PRAVILA: [string, string][] = [
  ["Točka:", "podaja po tleh v ciljni pas, ki jo sprejemalec sprejme pod nadzorom."],
  ["Po točki:", "sprejemalec vrne žogo v sredino, ekipa ohrani posest in napade drugi konec (zamenjava smeri)."],
  ["Pasova:", "sprejemalec ne sme iz zunanjega pasu, zaslon ne iz notranjega; zaslon ne sme odvzemati sprejemalcu."],
  ["Prehod:", "ob izgubi se vlogi na koncih zamenjata takoj – kdor je bil sprejemalec, gre v notranji pas in je zaslon."],
  ["Varnost U-15:", "brez drsnih startov v pasovih; podaje samo po tleh (visoka podaja ne šteje)."],
];

/** Umestitev v načrt. */
export const PL_NACRT: { kdaj: string; vaja: string; namen: string }[] = [
  { kdaj: "Priprave T2–T3 (januar)", vaja: "Vaja 1, 15–18′ v glavnem delu", namen: "Pregled pred podajo, zavajanje s telesom, pravočasno odpiranje pasu." },
  { kdaj: "Priprave T4–T5", vaja: "Vaja 2 (zavajanje in zamenjava smeri)", namen: "Potegni zaslon in zamenjaj stran – povezava z menjavo strani prek šestice." },
  { kdaj: "Priprave T6–T8", vaja: "Vaja 3 (prenos v igro z goloma)", namen: "Podaja skozi linijo k devetki v pasu za vezno linijo nasprotnika." },
  { kdaj: "Pomlad, MD-4 / MD-3", vaja: "Vaja 1 ali 2 kot uvodna igra (12′)", namen: "Visoka kognitivna zahteva, kratki napori; vzdrževanje." },
];

// ---------- Diagram 1: osnovna igra ----------
// Polje 40 × 24 m (x 2–42, y 2–26); zunanji pas 4 m, notranji pas 3 m.
const pasovi = [
  { x: 2, y: 2, s: 4, v: 24, oznaka: "S", poudarjena: true },
  { x: 6, y: 2, s: 3, v: 24, oznaka: "Z" },
  { x: 35, y: 2, s: 3, v: 24, oznaka: "Z" },
  { x: 38, y: 2, s: 4, v: 24, oznaka: "S", poudarjena: true },
];

const dOsnova: Diagram = {
  naslov: "Polje 40 × 24 m · 4 proti 4: 2 + 2 v sredini, sprejemalca (modra) in zaslona (rdeča) na koncih",
  sirina: 44,
  visina: 28,
  cone: [{ x: 2, y: 2, s: 40, v: 24 }, ...pasovi],
  zoge: [{ x: 18.8, y: 11 }],
  igralci: [
    { x: 4, y: 12, ekipa: "A", oznaka: "S" },
    { x: 40, y: 15, ekipa: "A", oznaka: "S" },
    { x: 18, y: 10.5, ekipa: "A" },
    { x: 25, y: 20, ekipa: "A" },
    { x: 7.5, y: 12, ekipa: "B", oznaka: "Z" },
    { x: 36.5, y: 16, ekipa: "B", oznaka: "Z" },
    { x: 22, y: 14, ekipa: "B" },
    { x: 15, y: 20, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 40.6, y: 16.2 }, do: { x: 40.6, y: 23.5 }, vrsta: "tek", oznaka: "1 pokaži" },
    { od: { x: 39.4, y: 13.8 }, do: { x: 39.4, y: 7.5 }, vrsta: "tek", oznaka: "2 odpri" },
    { od: { x: 19, y: 10.2 }, do: { x: 39.4, y: 7.5 }, vrsta: "podaja", oznaka: "točka" },
  ],
  legenda: [
    "Sprejemalec se pokaže dol, zaslon mu sledi – nato odpre pas zgoraj in prejme podajo mimo zaslona.",
    "Po točki žogo vrne v sredino; ekipa napade levi konec.",
  ],
};

export const VAJA_PL_1: Vaja = {
  st: 1,
  naslov: "Prosti pas za zaslonom – igra 4 proti 4",
  del: "glavni",
  zacetek: "0′",
  konec: "18′",
  cilj: "Najti prost pas mimo zaslona: pregled pred podajo, pravočasno odpiranje pasu in podaja v prostor, kamor sprejemalec teče.",
  kognitivniCilj: "Podajalec pred sprejemom ve, na katerem koncu je pas odprt; sprejemalec ve, kam stoji zaslon, in odpre drugo stran.",
  zacetniPolozaji: "V sredini 2 modra in 2 rdeča; na vsakem koncu modri sprejemalec v zunanjem pasu in rdeči zaslon v notranjem pasu pred njim.",
  vloge: "Modri z žogo: srednja igralca ohranjata posest, sprejemalca odpirata pas. Rdeči: zaslona zapirata pas, srednja igralca pritiskata in bereta podajo.",
  prostor: "Polje 40 × 24 m: na vsakem koncu zunanji pas 4 m (sprejemalec) in notranji pas 3 m (zaslon), sredina 26 m.",
  igralci: "8 na polje (4 proti 4). 28 = 3 polja po 8 + 4 v menjavi (vstopijo v sredino po vsaki seriji). Vratarji s trenerjem vratarjev.",
  oprema: ["Stožci za 3 polja (pasovi v drugi barvi)", "Majice v 2 barvah na polje", "6 žog na polje ob strani"],
  intervali: "4 × 3 min, 1 min odmora (aktivni počitek, menjava srednjih igralcev).",
  rotacije: "Po vsaki seriji srednja igralca zamenjata vlogo s končnima (sprejemalec/zaslon); igralci v menjavi vstopijo v sredino.",
  potek: [
    "Uvod (1 serija, polovična hitrost): zaslon samo stoji v pasu, sprejemalec vadi »pokaži – odpri«.",
    "Igra: modri iščejo podajo v ciljni pas; po točki vrnejo žogo v sredino in napadejo drugi konec.",
    "Ob izgubi se vlogi na koncih takoj zamenjata (sprejemalec ↔ zaslon); nova ekipa napada takoj.",
    "Trener po vsaki seriji vpraša: »Kje je bil pas odprt in kdaj si ga videl?«",
  ],
  pravila: [
    "Točka = podaja po tleh v ciljni pas, sprejeta pod nadzorom.",
    "Po točki ekipa obdrži žogo in napade drugi konec.",
    "Sprejemalec ne sme iz zunanjega pasu, zaslon ne iz notranjega in ne odvzema sprejemalcu.",
    "Ob izgubi se sprejemalci in zasloni takoj zamenjajo.",
    "Srednji igralci največ 3 dotiki.",
  ],
  poudarki: [
    "»Pokaži eno stran, odpri drugo.«",
    "»Igraj tja, kamor teče, ne tja, kjer stoji.«",
    "Zaslon: »Med žogo in njim – beri telo podajalca.«",
    "Srednji branilec: »Beri podajo in stopi v linijo.«",
  ],
  principi: ["N2", "N3", "N4"],
  progresija: ["Srednji igralci 2 dotika.", "Točka velja dvojno, če je bil prej zaslon potegnjen na drugo stran (vaja 2)."],
  regresija: ["Polje 44 × 28 m (več časa).", "Zaslon prve 2 minuti serije samo stoji, ne prestreza."],
  napake: [
    { napaka: "Sprejemalec stoji na mestu in čaka žogo – zaslon ga mirno pokriva.", popravek: "Gibanje v dveh korakih: najprej pokaži eno stran, ob dvigu glave podajalca odpri drugo." },
    { napaka: "Podajalec sili podajo skozi zaslon.", popravek: "Ko je pas zaprt, zamenjaj kot (vodenje v širino) ali napadi drugi konec." },
  ],
  abc: {
    A: "2 dotika v sredini; zaslon sme prestrezati takoj.",
    B: "3 dotiki; osnovna pravila.",
    C: "Prosto število dotikov; zaslon prve 2 minuti samo stoji.",
  },
  merila: ["Točke na ekipo v seriji (cilj ≥ 3).", "Delež podaj v pas, ki jih zaslon prestreže (cilj ≤ 1 od 3)."],
  povezavaSTekmo: "Podaja skozi linijo k igralcu za hrbtom vezista ali branilca: sprejemalec je naša 9 ali 10, zaslon je njihov vezist.",
  diagram: dOsnova,
};

// ---------- Vaja 2: zavedi zaslon in zamenjaj stran ----------
const dZamenjava: Diagram = {
  naslov: "Isto polje 40 × 24 m · sprejemalec potegne zaslon gor, podaja gre v pas spodaj",
  sirina: 44,
  visina: 28,
  cone: [{ x: 2, y: 2, s: 40, v: 24 }, ...pasovi],
  zoge: [{ x: 15.8, y: 19.6 }],
  igralci: [
    { x: 4, y: 11, ekipa: "A", oznaka: "S" },
    { x: 40, y: 14, ekipa: "A", oznaka: "S" },
    { x: 15, y: 19, ekipa: "A" },
    { x: 21, y: 8, ekipa: "A" },
    { x: 7.5, y: 8, ekipa: "B", oznaka: "Z" },
    { x: 36.5, y: 13, ekipa: "B", oznaka: "Z" },
    { x: 18, y: 13, ekipa: "B" },
    { x: 11, y: 15, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 3.4, y: 9.8 }, do: { x: 3.4, y: 4.5 }, vrsta: "tek", oznaka: "1" },
    { od: { x: 4.6, y: 12.2 }, do: { x: 4.6, y: 21.5 }, vrsta: "tek", oznaka: "2" },
    { od: { x: 14.4, y: 19.4 }, do: { x: 5.2, y: 21.6 }, vrsta: "podaja", oznaka: "3" },
  ],
  legenda: [
    "Sprejemalec najprej potegne zaslon gor (1), nato odpre pas spodaj (2) – podaja pride v pas, ko zaslon še zamuja (3).",
    "Točka velja dvojno, če je bila pred njo zamenjava smeri v sredini.",
  ],
};

export const VAJA_PL_2: Vaja = {
  st: 2,
  naslov: "Zavedi zaslon in zamenjaj stran – 4 proti 4 z dvojno točko",
  del: "glavni",
  zacetek: "0′",
  konec: "18′",
  cilj: "Uskladiti gibanje sprejemalca in podajalca: zaslon najprej potegniti stran, nato igrati v prostor, ki ga je zapustil.",
  kognitivniCilj: "Podajalec prepozna trenutek, ko zaslon prestavi težo, in poda v pas, ki se je odprl; ob zaprtem pasu zamenja smer napada.",
  zacetniPolozaji: "Kot vaja 1: 2 + 2 v sredini, na koncih sprejemalca in zaslona.",
  vloge: "Kot vaja 1; sprejemalec mora pred vsako točko narediti dvojno gibanje (potegni – odpri).",
  prostor: "Isto polje 40 × 24 m s pasovoma na obeh koncih – nič ne prestavljaš.",
  igralci: "8 na polje; 28 = 3 polja po 8 + 4 v menjavi.",
  oprema: ["Stožci iz vaje 1", "Majice", "6 žog na polje"],
  intervali: "4 × 3 min, 1 min odmora.",
  rotacije: "Po vsaki seriji menjava vlog sredina ↔ konca; menjave vstopijo v sredino.",
  potek: [
    "Serija 1: točka samo po dvojnem gibanju sprejemalca (potegni – odpri); trener glasno potrdi.",
    "Serija 2: dvojna točka, če je ekipa pred točko zamenjala smer (žoga je bila najprej igrana proti enemu koncu).",
    "Seriji 3–4: tekmovanje – štejejo vse točke, srednji igralci 2 dotika (raven A in B).",
    "Po seriji: »Kdaj si podal – ko je zaslon stal ali ko se je premikal?«",
  ],
  pravila: [
    "Točka = podaja po tleh v ciljni pas po dvojnem gibanju sprejemalca.",
    "Dvojna točka po zamenjavi smeri v sredini.",
    "Zaslon ostane v svojem pasu in ne odvzema.",
    "Ob izgubi takojšnja zamenjava sprejemalcev in zaslonov.",
  ],
  poudarki: ["»Potegni – odpri – zdaj!«", "Podajalec: »Ne glej sprejemalca – glej zaslon.«", "»Zaprto tu? Drugi konec.«", "Klica za zamenjavo smeri: »Sredina!« – prek soigralca v sredini; »Okrog!« – nazaj in po strani na drugi konec."],
  principi: ["N3", "N4", "N5"],
  progresija: ["Zaslon sme v obeh pasovih na svojem koncu (težje).", "Sredina 3 proti 2 za ekipo brez žoge v zadnji seriji."],
  regresija: ["Brez dvojne točke; dovolj je ena smer.", "Srednji igralci prosto število dotikov."],
  napake: [
    { napaka: "Sprejemalec naredi oba giba prehitro – zaslon ostane na sredini pasu.", popravek: "Prvi gib je dovolj dolg, da zaslon prestavi težo; drugi je eksploziven." },
    { napaka: "Podajalec zamuja – podaja pride, ko je zaslon že nazaj.", popravek: "Glava gor pred sprejemom; podaja ob drugem gibu, ne po njem." },
  ],
  abc: {
    A: "2 dotika v sredini; zaslon sme v obeh pasovih.",
    B: "3 dotiki; osnovna pravila vaje 2.",
    C: "Prosto število dotikov; dvojna točka že po enem poskusu zamenjave.",
  },
  merila: ["Točke po dvojnem gibanju (cilj ≥ 2 na serijo).", "Zamenjave smeri pred točko (štej na seriji)."],
  povezavaSTekmo: "Napadalec potegne branilca ven, podaja gre v prostor za njim; menjava strani, ko je ena stran zaprta.",
  diagram: dZamenjava,
};

// ---------- Vaja 3: prenos v igro z goloma ----------
const dIgra: Diagram = {
  naslov: "Polje 56 × 30 m · 7 + vratar proti 7 + vratar · pas za vezno linijo (6 m) na vsaki polovici",
  sirina: 60,
  visina: 34,
  cone: [
    { x: 2, y: 2, s: 56, v: 30 },
    { x: 14, y: 2, s: 6, v: 30, oznaka: "pas", poudarjena: true },
    { x: 40, y: 2, s: 6, v: 30, oznaka: "pas", poudarjena: true },
  ],
  goli: [
    { x: 2, y: 17, navpicen: true, velikost: 5 },
    { x: 58, y: 17, navpicen: true, velikost: 5 },
  ],
  zoge: [{ x: 26.8, y: 10.8 }],
  igralci: [
    { x: 3.5, y: 17, ekipa: "GK" },
    { x: 10, y: 10, ekipa: "A", oznaka: "4" },
    { x: 10, y: 24, ekipa: "A", oznaka: "5" },
    { x: 21, y: 17, ekipa: "A", oznaka: "6" },
    { x: 26, y: 10, ekipa: "A", oznaka: "8" },
    { x: 29, y: 25, ekipa: "A", oznaka: "10" },
    { x: 43, y: 18, ekipa: "A", oznaka: "9" },
    { x: 34, y: 4.5, ekipa: "A", oznaka: "7" },
    { x: 56.5, y: 17, ekipa: "GK" },
    { x: 50, y: 11, ekipa: "B" },
    { x: 50, y: 23, ekipa: "B" },
    { x: 42.3, y: 23, ekipa: "B", oznaka: "Z" },
    { x: 35, y: 13, ekipa: "B" },
    { x: 35, y: 21, ekipa: "B" },
    { x: 18, y: 21, ekipa: "B" },
    { x: 27, y: 29, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 43.6, y: 16.8 }, do: { x: 43.6, y: 12 }, vrsta: "tek", oznaka: "odpri" },
    { od: { x: 26.8, y: 10.4 }, do: { x: 43, y: 11.2 }, vrsta: "podaja", oznaka: "skozi linijo" },
    { od: { x: 29.8, y: 25.6 }, do: { x: 48, y: 28 }, vrsta: "tek", oznaka: "tretji" },
  ],
  legenda: [
    "Gol velja dvojno, če je napad šel skozi pas: sprejem 9 (ali 10) v pasu za vezno linijo nasprotnika.",
    "Njihov 6 je zaslon v pasu: stoji med žogo in 9; 9 se pokaže dol in odpre pas zgoraj.",
  ],
};

export const VAJA_PL_3: Vaja = {
  st: 3,
  naslov: "Prenos v igro – 7 + vratar proti 7 + vratar s pasom za vezno linijo",
  del: "glavni",
  zacetek: "0′",
  konec: "24′",
  cilj: "Prenesti iskanje prostega pasu v igro na gol: podaja skozi vezno linijo k 9 ali 10 in napad s tretjim igralcem.",
  kognitivniCilj: "Igralec z žogo ve, ali je 9 v pasu prost (zaslon ga ne pokriva); 9 odpira pas glede na položaj njihove šestice.",
  zacetniPolozaji: "Obe ekipi 1-2-3-1 (vratar, 2 branilca, 6, 8, 10, 7, 9). Na vsaki polovici pas 6 m za vezno linijo nasprotnika.",
  vloge: "9 je sprejemalec v pasu na polovici nasprotnika, njihov 6 je zaslon v istem pasu; ostali igrajo prosto.",
  prostor: "Polje 56 × 30 m (polovica VU), velika gola; pasova 6 m med 12. in 18. metrom od vsake gol črte.",
  igralci: "16 na polje (7 + vratar proti 7 + vratar). 28 + 3 vratarji: 2 polji (24 + 2 vratarja), 4 igralci in tretji vratar v menjavi po vsaki tekmi.",
  oprema: ["2 velika gola", "Stožci za pasova (druga barva)", "Majice", "Žoge pri golih"],
  intervali: "4 × 5 min, 1 min odmora.",
  rotacije: "Menjave po vsaki tekmi; 9 in 6 zamenjata vlogo po 2 tekmah.",
  potek: [
    "Tekma 1: gol šteje samo, če je napad šel skozi pas (sprejem 9 ali 10 v pasu).",
    "Tekme 2–4: vsak gol velja; gol po sprejemu v pasu = 2.",
    "Ob izgubi takoj zamenjava vlog: naš 6 postane zaslon v pasu na naši polovici.",
    "Trener med tekmo samo kliče »Pas!«, ko je 9 prost in ga ne vidimo.",
  ],
  pravila: [
    "Gol po sprejemu v pasu = 2, drugače 1.",
    "V pasu sme biti od vsake ekipe samo po en igralec (9 napada, 6 brani).",
    "Brez omejitve dotikov; 9 v pasu največ 2 dotika.",
    "Podaja v pas mora biti po tleh.",
  ],
  poudarki: ["»Pas!« – 9 je prost za njihovo šestico.", "9: »pokaži – odpri«.", "Tretji igralec: 10 ali 7 teče, ko 9 dobi žogo."],
  principi: ["N2", "N4", "N6", "PN1"],
  progresija: ["V pasu sme braniti še en igralec (2 zaslona).", "Gol samo v 8 s po sprejemu v pasu."],
  regresija: ["Pas širši (8 m).", "Njihov 6 v pasu ne sme odvzemati, samo prestreza."],
  napake: [
    { napaka: "9 stoji v pasu za šestico in čaka.", popravek: "Pokaži eno stran, odpri drugo – kot sprejemalec v vaji 1." },
    { napaka: "Po sprejemu v pasu nihče ne teče naprej.", popravek: "Ob podaji v pas 10 ali 7 takoj teče za linijo (tretji igralec)." },
  ],
  abc: {
    A: "Dva zaslona v pasu; gol v 8 s.",
    B: "Osnovna pravila.",
    C: "Pas 8 m; zaslon samo prestreza.",
  },
  merila: ["Sprejemi v pasu na tekmo (cilj ≥ 4 na ekipo).", "Goli po sprejemu v pasu (štej)."],
  povezavaSTekmo: "Preigravanje vezne linije s podajo k 9 med linijama – kazalnik »preigravanja prve linije« se nadaljuje v drugo linijo.",
  diagram: dIgra,
};

export const PL_VAJE: Vaja[] = [VAJA_PL_1, VAJA_PL_2, VAJA_PL_3];
