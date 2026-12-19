// Izhod zunaj–notri: prva tretjina z zunanjimi igralci, ki dajejo kot, in notranjima, ki se osvobodita iz sence.
// Lastno besedilo in lastni diagrami. Brez imen igralcev in virov.
// Smer napada: levo → desno; desna stran igrišča je spodaj (2, 4 in 7 spodaj).
import type { Diagram, Vaja } from "./treningi.ts";

export const ZN_IDEJA =
  "V prvi tretjini imamo vedno več igralcev kot nasprotnik, ki pritiska – a premoč je samo na robu (vratar, centralna, bočna), v sredini pa smo pogosto v manjšini (6 in 8 proti dvema ali trem). Ideja: zunanji igralci (vratar, centralna, bočna) žogo kroženjem premikajo in s položajem telesa ustvarjajo kot; notranja (6 in 8) se ne skrivata za pritiskom, ampak se s kratkimi premiki osvobodita iz sence. Ko notranji dobi žogo obrnjen, igra naprej na devetko; ko ne, žoga gre ven in znova. Točka ni podaja naprej – točka je podaja naprej v pravem trenutku.";

/** Vloge v izhodu zunaj–notri. */
export const ZN_VLOGE: { kdo: string; naloga: string; klic: string }[] = [
  { kdo: "Vratar (zadaj)", naloga: "Tretji centralni: vedno za žogo, kot za vrnitev; menja stran z eno podajo.", klic: "»Imaš me!«" },
  { kdo: "Centralna (5, 4)", naloga: "Široko, na robu polja; sprejem z zadnjo nogo, vodenje v prostor, dokler ne izstopi napadalec – nato podaja.", klic: "»Vodi!«" },
  { kdo: "Bočna (3, 2)", naloga: "Po črti gor in dol – pod višino žoge, ko jo potrebujemo za kot; visoko, ko je žoga na drugi strani.", klic: "»Črta!«" },
  { kdo: "Notranja (6, 8)", naloga: "Iz sence z dvema korakoma; sprejem polobrnjen; če je obrnjen – naprej, če ne – ven in znova.", klic: "»Obrni!« / »Ven!«" },
  { kdo: "Devetka (spredaj)", naloga: "Na koncu polja, ves čas na črti podaje; sprejem in vrnitev na tretjega, ki pride.", klic: "»Pridi!«" },
];

/** Kako bere notranji igralec. */
export const ZN_ODLOCITEV: { ce: string; potem: string }[] = [
  { ce: "Sem v senci napadalca (za njim gledano od žoge)", potem: "Dva koraka vstran, ne nazaj – odprem črto podaje." },
  { ce: "Dobim žogo, za mano ni nikogar", potem: "Obrnem se s prvim dotikom in igram naprej (devetka ali vodenje čez pas)." },
  { ce: "Dobim žogo, za mano je pritisk", potem: "Ven na zunanjega z enim dotikom (»Ven!«) in se znova osvobodim." },
  { ce: "Ena stran je zaprta (3 pritiskajo na eni strani)", potem: "»Okrog!« – prek vratarja na drugo stran, kjer je bočni prost." },
  { ce: "Žoga je pri devetki", potem: "Najbližji notranji pride kot tretji (gor – nazaj – skozi)." },
];

export const ZN_U15: string[] = [
  "U-15 notranji igralci se radi skrijejo za pritisk – merimo, kolikokrat je bil notranji v senci, ko je imel zunanji žogo (cilj: največ 1 na akcijo).",
  "Polje ne sme biti preveliko: na 40 × 30 m je pritisk treh realen; na večjem polju zunanji podajajo brez pritiska in vaja izgubi smisel.",
  "Vratar je pri izhodu igralec: v tej vaji igra z nogo vsako akcijo – tretji vratar menja po 2 serijah.",
];

export const ZN_NACRT: { kdaj: string; vaja: string; namen: string }[] = [
  { kdaj: "Priprave T3 – pon 25. 1.", vaja: "Vaja 1 (gor – nazaj – skozi, 8 proti 3)", namen: "Učenje: zunanji dajejo kot, notranja iz sence; nadgradnja izhoda z vratarjem in šestico (T1)." },
  { kdaj: "Priprave T5 – pon 8. 2. (vstavljeno, vaja 4)", vaja: "Vaja 2 (izmenjava zunaj–notri)", namen: "Bočni vstopi notri, notranji ven – nasprotnik ne ve, koga pokriti." },
  { kdaj: "Priprave T7 – sre 24. 2. (vstavljeno, vaja 4)", vaja: "Vaja 3 (igra s prvo tretjino)", namen: "Prenos v igro: točka za izhod prek notranjega, protinapad po izgubi." },
  { kdaj: "Pomlad, MD-4", vaja: "Vaja 1 ali 2 (10–12 min)", namen: "Ko nasprotnik pritiska visoko s tremi." },
];

// ---------- Vaja 1: gor – nazaj – skozi, 8 proti 3 ----------
const d1: Diagram = {
  naslov: "Polje 32 × 18 m · dve polovici 14 m + pas 4 m · 6 zunanjih + 2 notranja proti 3 · 4 mali goli v kotih",
  sirina: 44,
  visina: 30,
  cone: [
    { x: 6, y: 6, s: 32, v: 18 },
    { x: 20, y: 6, s: 4, v: 18, oznaka: "pas", poudarjena: true },
  ],
  goli: [
    { x: 6, y: 7.5, navpicen: true, velikost: 2 },
    { x: 6, y: 22.5, navpicen: true, velikost: 2 },
    { x: 38, y: 7.5, navpicen: true, velikost: 2 },
    { x: 38, y: 22.5, navpicen: true, velikost: 2 },
  ],
  zoge: [{ x: 13.8, y: 25.6 }],
  igralci: [
    { x: 3, y: 15, ekipa: "GK" },
    { x: 41, y: 15, ekipa: "A", oznaka: "9" },
    { x: 13, y: 3.2, ekipa: "A", oznaka: "5" },
    { x: 31, y: 3.2, ekipa: "A", oznaka: "3" },
    { x: 13, y: 26.8, ekipa: "A", oznaka: "4" },
    { x: 30, y: 26.8, ekipa: "A", oznaka: "2" },
    { x: 12, y: 12, ekipa: "A", oznaka: "6" },
    { x: 22, y: 10, ekipa: "A", oznaka: "8" },
    { x: 15.5, y: 8.5, ekipa: "B" },
    { x: 10.5, y: 19.5, ekipa: "B" },
    { x: 30, y: 13, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 13.6, y: 25.8 }, do: { x: 21.6, y: 11.2 }, vrsta: "podaja", oznaka: "1 gor" },
    { od: { x: 21, y: 10.4 }, do: { x: 13.2, y: 11.8 }, vrsta: "podaja", oznaka: "2 nazaj" },
    { od: { x: 30.6, y: 26 }, do: { x: 34, y: 20.5 }, vrsta: "tek" },
    { od: { x: 13, y: 12.8 }, do: { x: 33.6, y: 20.2 }, vrsta: "podaja", oznaka: "3 skozi" },
  ],
  legenda: [
    "Gor: 4 poda 8 v pas. Nazaj: 8 z enim dotikom vrne 6. Skozi: 6 poda pred bočnega (2), ki je začel tek v trenutku vrnitve, v drugo polovico.",
    "Ko 2 sprejme, modri obdržijo žogo in ponovijo v drugo smer (proti vratarju). Rdeči se gibljejo po vseh treh conah; po osvojitvi takoj na katerikoli mali gol, modri takoj pritisnejo.",
  ],
};

export const VAJA_ZN_1: Vaja = {
  st: 1,
  naslov: "Gor – nazaj – skozi: 8 proti 3 – zunanji dajejo kot, notranja iz sence",
  del: "glavni",
  zacetek: "0′",
  konec: "18′",
  cilj: "Z zaporedjem gor – nazaj – skozi prenesti žogo iz ene polovice v drugo do zunanjega, ki vteče – in nato ponoviti v drugo smer.",
  kognitivniCilj: "Notranji v pasu prepozna, da ga pritisk lovi, in žogo vrne (nazaj); tretji igralec že pred vrnitvijo vidi tek zunanjega; zunanji začne tek v trenutku vrnitve, ne prej in ne pozneje.",
  zacetniPolozaji: "Modri: vratar za levo končno črto, 9 za desno; 5 in 3 zgoraj zunaj polja, 4 in 2 spodaj zunaj polja (vsak ob svoji polovici); 6 in 8 v polju. Rdeči: 3 v polju, prosto po vseh treh conah.",
  vloge: "Zunanji (vratar, 5, 4, 3, 2, 9): kroženje žoge, kot in tek v polje na »skozi«. Notranja (6, 8): iz sence, sprejem v pasu, vrnitev z enim dotikom in podaja skozi. Rdeči: pritisk in zapiranje senc; po osvojitvi gol v katerikoli mali gol.",
  prostor: "Polje 32 × 18 m: dve polovici 14 × 18 m, med njima pas 4 m; mali gol v vsakem kotu (4).",
  igralci: "2 polji × (8 modrih + 3 rdeči) = 22; 2 v rotaciji z rdečimi (menjava vsake serije); vratarja kot zunanja igralca, tretji vratar menja po 2 serijah.",
  oprema: ["4 mali goli na polje", "Stožci za polovici in pas", "Majice za rdeče", "Žoge pri vratarju in devetki"],
  intervali: "4 × 3 min, 1 min odmora; rdeči menjajo po vsaki seriji (pritisk je naporen).",
  rotacije: "Rdeči trojka se zamenja vsako serijo; modri zamenjajo vloge po 2 serijah (zunanji ↔ notranji, vratar ↔ 9).",
  potek: [
    "Žoga začne pri zunanjem v eni polovici (npr. 4). Gor: podaja notranjemu v pas.",
    "Nazaj: notranji v pasu vrne z enim dotikom igralcu, ki je obrnjen (drugi notranji ali zunanji).",
    "Skozi: podaja v prostor pred zunanjega v drugi polovici, ki je začel tek v trenutku vrnitve.",
    "Ko zunanji sprejme v polju, se vrne na črto, žoga ostane – ista pot v drugo smer.",
    "Trener po seriji: »Kdaj je 2 začel teči – ob vrnitvi ali po podaji?«",
  ],
  pravila: [
    "Točka = celotno zaporedje gor – nazaj – skozi, zunanji sprejme v drugi polovici.",
    "Dvojna točka, če zunanji po sprejemu takoj zaključi v mali gol na svoji strani.",
    "Zunanji ne smejo v polje, razen na tek »skozi«; notranja ne smeta ven.",
    "Rdeči se gibljejo prosto; po osvojitvi takoj na katerikoli od 4 malih golov (gol = 1), modri takoj pritisnejo za vrnitev žoge.",
  ],
  poudarki: [
    "Zunanji: »Teci, ko se žoga vrača – ne prej!«",
    "Podajalec skozi: »Pred tekača, ne v noge.«",
    "Notranji: »Dva koraka vstran – ne nazaj!« (iz sence); »Obrni!« / »Ven!« ob sprejemu.",
    "Ko je ena stran zaprta: »Okrog!« prek vratarja ali devetke.",
  ],
  principi: ["N1", "N2", "N3"],
  progresija: ["Notranja 1 dotik.", "Rdeči 4 – zaporedje mora biti hitrejše.", "Točka samo, če je zaporedje končano v 6 s."],
  regresija: ["Rdeči 2.", "Notranja 2 dotika; zunanji smejo podati tudi neposredno skozi."],
  napake: [
    { napaka: "Zunanji začne teči prezgodaj – ko pride podaja, je že ustavljen ali v ofsajdni senci branilca.", popravek: "Tek se začne v trenutku vrnitve (»nazaj«), podaja pride v tek." },
    { napaka: "Notranji v pasu se skuša obrniti s pritiskom za hrbtom – izguba v sredini.", popravek: "Če nisi obrnjen, vrni z enim dotikom; skozi igra tisti, ki je obrnjen." },
  ],
  abc: {
    A: "Rdeči 4, notranja 1 dotik, zaporedje v 6 s.",
    B: "Osnovna pravila.",
    C: "Rdeči 2, notranja 2 dotika.",
  },
  merila: ["Končana zaporedja gor – nazaj – skozi ≥ 3 na serijo.", "Izgube v pasu ≤ 1 na serijo.", "Teki zunanjega v pravem trenutku (ob vrnitvi) ≥ 3/4."],
  povezavaSTekmo: "Ko nasprotnik zapre igro naprej, je pot naprej prek tretjega igralca: gor do veznega, nazaj do obrnjenega, skozi do tekača na boku.",
  diagram: d1,
};

// ---------- Vaja 2: izmenjava zunaj–notri ----------
const d2: Diagram = {
  naslov: "Polje 40 × 44 m · vratar + 7 proti 4 + 1 napadalec rdečih · ciljna cona 6 m z devetko",
  sirina: 46,
  visina: 50,
  cone: [
    { x: 3, y: 3, s: 40, v: 44 },
    { x: 37, y: 3, s: 6, v: 44, oznaka: "ciljna cona", poudarjena: true },
  ],
  goli: [{ x: 3, y: 25, navpicen: true, velikost: 7.32 }],
  zoge: [{ x: 13.2, y: 40.8 }],
  igralci: [
    { x: 5, y: 25, ekipa: "GK" },
    { x: 12, y: 15, ekipa: "A", oznaka: "5" },
    { x: 12, y: 41, ekipa: "A", oznaka: "4" },
    { x: 22, y: 6, ekipa: "A", oznaka: "3" },
    { x: 19, y: 45, ekipa: "A", oznaka: "2" },
    { x: 20, y: 24, ekipa: "A", oznaka: "6" },
    { x: 27, y: 33, ekipa: "A", oznaka: "8" },
    { x: 40, y: 25, ekipa: "A", oznaka: "9" },
    { x: 15, y: 35, ekipa: "B" },
    { x: 17, y: 19, ekipa: "B" },
    { x: 25, y: 29, ekipa: "B" },
    { x: 30.5, y: 35, ekipa: "B" },
    { x: 29, y: 15, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 27.4, y: 34.4 }, do: { x: 29, y: 44.5 }, vrsta: "tek", oznaka: "8 ven" },
    { od: { x: 19.6, y: 43.8 }, do: { x: 22.8, y: 36.2 }, vrsta: "tek", oznaka: "2 noter" },
    { od: { x: 13.2, y: 40.2 }, do: { x: 22.2, y: 35.6 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 23.6, y: 34.6 }, do: { x: 38.6, y: 26 }, vrsta: "podaja", oznaka: "2" },
  ],
  legenda: [
    "8 gre ven na črto in odpelje svojega pokrivalca; bočni (2) vstopi v prostor, ki ga je 8 izpraznil, in sprejme od centralnega obrnjen.",
    "Rdeči: 2 napadalca pritiskata centralna, 2 vezna pokrivata 6 in 8, 1 pokriva bočnega. Po osvojitvi 6 s za gol.",
  ],
};

export const VAJA_ZN_2: Vaja = {
  st: 2,
  naslov: "Izmenjava zunaj–notri – notranji gre ven, bočni vstopi",
  del: "glavni",
  zacetek: "0′",
  konec: "20′",
  cilj: "Z izmenjavo notranjega in bočnega ustvariti prostega igralca v sredini, ko nasprotnik pokriva človek na človeka.",
  kognitivniCilj: "Notranji prepozna, da mu pokrivalec sledi, in ga odpelje ven; bočni prepozna izpraznjen prostor in vstopi v pravem trenutku (ne prej).",
  zacetniPolozaji: "Modri: vratar, 5, 4, 3, 2, 6, 8, 9 v ciljni coni. Rdeči: 2 napadalca pred centralnima, 2 vezna na 6 in 8, 1 na strani žoge pri bočnem.",
  vloge: "Modri – centralna vodita in podajata; 6 ali 8 odpelje pokrivalca ven; bočni vstopi notri; 9 sprejme v ciljni coni. Rdeči – pokrivanje in pritisk, po osvojitvi gol na velika vrata.",
  prostor: "Polje 40 × 44 m: velik gol z vratarjem modrih na levi, ciljna cona 6 m na desni.",
  igralci: "2 polji × (vratar + 7 proti 5) = 24 + 2 vratarja; 2 v rotaciji, tretji vratar menja po 2 serijah.",
  oprema: ["2 velika gola", "Stožci za ciljni coni", "Majice", "Žoge pri vratarjih"],
  intervali: "4 × 4 min, 1 min odmora; po 2 serijah menjava vlog.",
  rotacije: "Po vsaki seriji 2 rdeča menjata z rotacijo; po 2 serijah modri in rdeči zamenjajo.",
  potek: [
    "Vsaka akcija se začne pri vratarju modrih.",
    "Serija 1: izmenjava na trenerjev klic (»Zamenjaj!«) – vsi vidijo, kaj se zgodi s pokrivalcem.",
    "Serija 2: izmenjava samo na strani žoge, sami izbirajo trenutek.",
    "Serije 3–4: izmenjava na obeh straneh; 6 sme z vratarjem tvoriti trojko zadaj (»Dva spredaj – šest dol!«).",
    "Trener po seriji: »Kdo je bil prost, ko je 8 šel ven – in ali smo ga videli?«",
  ],
  pravila: [
    "Točka = žoga pod nadzorom v ciljni coni.",
    "Dvojna točka, če je žogo v ciljno cono podal igralec, ki je vstopil od zunaj.",
    "Rdeči po osvojitvi 6 s za gol; gol = 2.",
  ],
  poudarki: [
    "Notranji: »Odpelji ga ven – nato ga ni v sredini.«",
    "Bočni: »Noter, ko je prostor prazen – ne prej.«",
    "Centralni: »Glej, kdo je ostal brez pokrivalca.«",
  ],
  principi: ["N2", "N3", "N5"],
  progresija: ["Rdeči 6 (dodan vezni) – izmenjava mora biti hitrejša.", "Modri 2 dotika razen vodenja centralnega."],
  regresija: ["Rdeči 4 (brez pokrivalca bočnega).", "Izmenjava vedno na klic trenerja."],
  napake: [
    { napaka: "Bočni vstopi, preden je notranji odšel – oba v istem prostoru.", popravek: "Najprej gre notranji ven, šele ko pokrivalec sledi, bočni noter." },
    { napaka: "Centralni ne vidi prostega bočnega in igra na zaprtega notranjega.", popravek: "Pred sprejemom pogled čez ramo: kje je prost igralec?" },
  ],
  abc: {
    A: "Rdeči 6, modri 2 dotika.",
    B: "Osnovna pravila.",
    C: "Rdeči 4, izmenjava na klic.",
  },
  merila: ["Točke po izmenjavi ≥ 2 na serijo.", "Izgube v prvi tretjini ≤ 1 na serijo."],
  povezavaSTekmo: "Ko nasprotnik pokriva naše vezne človek na človeka, izmenjava zunaj–notri ustvari prostega igralca.",
  diagram: d2,
};

// ---------- Vaja 3: igra s prvo tretjino ----------
const d3: Diagram = {
  naslov: "Polje 64 × 46 m · vratar + 8 proti 8 + vratar · prva tretjina 18 m na vsaki strani",
  sirina: 68,
  visina: 50,
  cone: [
    { x: 2, y: 2, s: 64, v: 46 },
    { x: 2, y: 2, s: 18, v: 46, oznaka: "prva tretjina", poudarjena: true },
    { x: 48, y: 2, s: 18, v: 46, oznaka: "prva tretjina" },
  ],
  goli: [
    { x: 2, y: 25, navpicen: true, velikost: 7.32 },
    { x: 66, y: 25, navpicen: true, velikost: 7.32 },
  ],
  zoge: [{ x: 5.4, y: 25.8 }],
  igralci: [
    { x: 4, y: 25, ekipa: "GK" },
    { x: 12, y: 15, ekipa: "A", oznaka: "5" },
    { x: 12, y: 35, ekipa: "A", oznaka: "4" },
    { x: 20, y: 5, ekipa: "A", oznaka: "3" },
    { x: 20, y: 45, ekipa: "A", oznaka: "2" },
    { x: 19, y: 25, ekipa: "A", oznaka: "6" },
    { x: 28, y: 32, ekipa: "A", oznaka: "8" },
    { x: 31, y: 13, ekipa: "A", oznaka: "10" },
    { x: 44, y: 25, ekipa: "A", oznaka: "9" },
    { x: 64, y: 25, ekipa: "GK" },
    { x: 15, y: 21, ekipa: "B" },
    { x: 16, y: 31, ekipa: "B" },
    { x: 24, y: 25, ekipa: "B" },
    { x: 26, y: 38, ekipa: "B" },
    { x: 35, y: 8, ekipa: "B" },
    { x: 40, y: 20, ekipa: "B" },
    { x: 40, y: 30, ekipa: "B" },
    { x: 36, y: 25, ekipa: "B" },
  ],
  puscice: [
    { od: { x: 5.4, y: 24.4 }, do: { x: 11.4, y: 16 }, vrsta: "podaja", oznaka: "1" },
    { od: { x: 30.4, y: 14.4 }, do: { x: 27.4, y: 19.2 }, vrsta: "tek", oznaka: "iz sence" },
    { od: { x: 12.8, y: 15.4 }, do: { x: 26.4, y: 20 }, vrsta: "podaja", oznaka: "2" },
    { od: { x: 27.6, y: 20.4 }, do: { x: 43, y: 24.4 }, vrsta: "podaja", oznaka: "3" },
  ],
  legenda: [
    "Vsak izhod se začne pri vratarju; rdeči pritiskajo s tremi. Bonus točka, ko žoga zapusti prvo tretjino prek notranjega (6, 8, 10), ki je sprejel obrnjen.",
    "Rdeči: enaka pravila v drugo smer – igra je obojestranska.",
  ],
};

export const VAJA_ZN_3: Vaja = {
  st: 3,
  naslov: "Igra s prvo tretjino – izhod prek notranjega šteje",
  del: "glavni",
  zacetek: "0′",
  konec: "24′",
  cilj: "Prenos izhoda zunaj–notri v igro: v pravi igri izbrati izhod prek notranjega, ko je mogoč, in dolgo žogo samo, ko je prava izbira.",
  kognitivniCilj: "Igralci v igri prepoznajo, ali je notranji prost in obrnjen; po izgubi v prvi tretjini takoj protipritisk.",
  zacetniPolozaji: "Obe ekipi 1-4-3-3 brez krila (vratar + 4 + 3 + 9); vsaka akcija se po golu ali avtu začne pri vratarju.",
  vloge: "Kot v tekmi; poudarek na 6, 8 in 10 (iz sence, sprejem polobrnjen) in na centralnih (vodenje, podaja v notranjega).",
  prostor: "Polje 64 × 46 m (med kazenskima prostoroma), 2 velika gola, prva tretjina 18 m na vsaki strani.",
  igralci: "18 na polju (vratar + 8 proti 8 + vratar); preostalih 8 + 1 vratar na postaji (vaja 1 na manjšem polju), menjava po 2 serijah.",
  oprema: ["2 velika gola", "Stožci za prvi tretjini", "Majice", "Žoge pri vratarjih"],
  intervali: "4 × 5 min, 1 min 30 s odmora.",
  rotacije: "Po 2 serijah menjava s postajo; vloge v sredini po seriji (6 ↔ 8 ↔ 10).",
  potek: [
    "Vsaka akcija se začne pri vratarju; nasprotnik pritiska s tremi v prvi tretjini (drugi ostanejo za črto prve tretjine, dokler žoga ne zapusti cone).",
    "Serija 1: dolga žoga iz prve tretjine prepovedana.",
    "Serija 2: dolga žoga dovoljena, a ne šteje bonus.",
    "Serije 3–4: polna igra; pritisk po izgubi 5 s.",
    "Trener po seriji: »Kdaj je bila dolga žoga prava izbira – in kdaj smo jo igrali iz strahu?«",
  ],
  pravila: [
    "Gol = 1.",
    "Bonus 1 točka, ko žoga zapusti prvo tretjino prek obrnjenega notranjega.",
    "Osvojitev v nasprotnikovi prvi tretjini in gol v 8 s = 2.",
    "Glave: največ ~16 na igralca na trening; drsni start samo s strani.",
  ],
  poudarki: [
    "»Iz sence – dva koraka vstran!«",
    "»Obrni!« / »Ven!« – notranji se odloči ob sprejemu.",
    "Po izgubi: »Takoj nazaj – 5 sekund!«",
  ],
  principi: ["N1", "N3", "PO1"],
  progresija: ["Pritisk s štirimi v prvi tretjini.", "Modri 2 dotika v prvi tretjini."],
  regresija: ["Pritisk z dvema.", "Vratar sme menjati stran z roko."],
  napake: [
    { napaka: "Centralni ob pritisku takoj dolgo – izhod prek notranjega sploh ni bil preverjen.", popravek: "Najprej poglej notranjega; dolgo samo, ko so vsi zaprti in je devetka v boju 1 proti 1." },
    { napaka: "Po izgubi v prvi tretjini vsi stojijo – gol proti nam.", popravek: "Najbližji takoj napade žogo, ostali zaprejo sredino (5 s)." },
  ],
  abc: {
    A: "Pritisk s štirimi, 2 dotika v prvi tretjini.",
    B: "Osnovna pravila.",
    C: "Pritisk z dvema, dolga žoga prepovedana.",
  },
  merila: ["Bonus točke (izhod prek notranjega) ≥ 2 na serijo.", "Izgube v prvi tretjini ≤ 1 na serijo.", "Delež dolgih žog iz prve tretjine ≤ 30 %."],
  povezavaSTekmo: "Izhod prek notranjega je prva izbira; dolga žoga je odločitev, ne beg.",
  diagram: d3,
};

export const ZN_VAJE: Vaja[] = [VAJA_ZN_1, VAJA_ZN_2, VAJA_ZN_3];
