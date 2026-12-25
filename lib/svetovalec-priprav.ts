// Svetovalec priprav T1–T9: kaj mora periodizacija narediti v vsakem tednu in katere vaje so najboljše za izbrani cilj.
// Vse vsebine so lastne; številke so ciljne vrednosti za U-15 (kader 28 + 3, 65 × 30 m).

export type Status = "G" | "P" | "N"; // glavni / podporni / ni primeren

export const ZACETKI_TEDNOV = ["2027-01-11", "2027-01-18", "2027-01-25", "2027-02-01", "2027-02-08", "2027-02-15", "2027-02-22", "2027-03-01", "2027-03-08", "2027-03-15"];

export type NalogaTedna = {
  t: string;
  faza: "osnovna" | "specialna" | "situacijska";
  naslov: string;
  cilj: string;
  obvezno: string[];
  kpi: string[];
  izogibaj: string[];
  pogoj: string;
};

export const NALOGE_TEDNOV: NalogaTedna[] = [
  {
    t: "T1", faza: "osnovna", naslov: "Vstop in izhodiščni testi",
    cilj: "Varna vrnitev po odmoru, izhodiščne meritve in individualne cone za vse nadaljnje tedne.",
    obvezno: ["30-15 IFT (sob 16. 1., po prvem tednu osnovne priprave) → VIFT vsakega igralca v kalkulator", "Šprint 10/30 m in CMJ (čet 14. 1.) po 72 h brez visokih hitrosti", "1 × aerobna moč 15/15 pri 85 % VIFT (sre, dan pred testi: RPE ≤ 6)", "2 × osnovna moč z lastno težo (tehnika gibanja, 2 × 8–10)", "Preventivno ogrevanje na vsakem treningu (nordijski upogib, kopenhagenska opora)"],
    kpi: ["Testiranih 100 % igralcev in vratarjev (oba testa)", "Tekma zimske lige 16./17. 1.: ≤ 45 min na igralca", "Tedenska obremenitev ≈ 60 % ciljne (sRPE)", "Seznam igralcev v hitri rasti (PHV) – po številkah"],
    izogibaj: ["Maksimalni šprinti pred testi", "Male igre z visokim pritiskom dan pred testi", "Visoka pliometrija (pred oceno pristajanja)"],
    pogoj: "V T2 greš, ko so izračunane osebne razdalje (85/90 % VIFT) in ima vsak igralec svojo skupino hitrosti.",
  },
  {
    t: "T2", faza: "osnovna", naslov: "Aerobna moč in struktura gradnje",
    cilj: "Dvig aerobne moči (90 % VIFT) in prve stalne vsebine modela igre brez tekmovalnega pritiska.",
    obvezno: ["2 × aerobna moč: 15/15 pri 90 % VIFT ali posest 7v7 z jokerjem (4 × 4 min)", "2 × moč stopnja 1–2 (MD-4 / MD-3 pri interni igri)", "1 × pospešek 10–20 m z dolgimi odmori (2–3 min)", "Interna igra v soboto kot tekma (60 min)"],
    kpi: ["≥ 80 % igralcev doseže stožec v vseh ponovitvah 15/15", "Utrip v aerobnih igrah 155–170 / min", "Tedenska obremenitev ≈ 75 % ciljne"],
    izogibaj: ["Ponavljajoči šprinti (prezgodaj)", "Dve visoki obremenitvi zapored"],
    pogoj: "Napreduj, ko je povprečni RPE glavnega dela ≤ 7 pri enakem odmerku – telo je dražljaj sprejelo.",
  },
  {
    t: "T3", faza: "osnovna", naslov: "Prehod v specialno vzdržljivost",
    cilj: "Iz aerobne osnove v prve male igre; druga tekma zimske lige (30./31. 1., do 60 min) brez preutrujenosti.",
    obvezno: ["1 × male igre 3v3 + joker (3 × 2 min / 1,5 min)", "1 × aerobna moč z žogo (posest ali krog podaj)", "2 × moč stopnja 2", "MD-3 zadnji visoki dražljaj, MD-1 brez kondicije"],
    kpi: ["Utrip v malih igrah 160–175 / min", "Tekma: 60 min na igralca, brez mišičnih poškodb", "Tedenska obremenitev ≈ 85 % ciljne"],
    izogibaj: ["Male igre na MD-2 ali MD-1", "Novi taktični vzorci v tednu tekme brez ponovitve"],
    pogoj: "V specialno fazo greš, ko tekma 30./31. 1. ne pokaže padca intenzivnosti po 45. minuti (opazovanje + RPE ≤ 8).",
  },
  {
    t: "T4", faza: "specialna", naslov: "Specialna vzdržljivost in usklajen pritisk",
    cilj: "Ponavljajoči napori visoke intenzivnosti v igri in usklajen pritisk celotne ekipe.",
    obvezno: ["1 × ponavljajoči šprinti z zaključkom (2 × 6 × 15 m / 20 s)", "1–2 × male igre (3v3, 2v2 s podajalci)", "2 × moč stopnja 3 + pliometrija (do 90 kontaktov / teden)", "Interna igra s pravilom visokega pritiska"],
    kpi: ["Padec hitrosti v ponavljajočih šprintih ≤ 8 % (prvi proti zadnjemu)", "Osvojitev žoge v 6 s po izgubi ≥ 40 % (štetje v igri)", "Tedenska obremenitev ≈ 95 % ciljne"],
    izogibaj: ["Ponavljajoči šprinti dan pred hitrostjo ali tekmo", "Pliometrija pri PHV brez −10 % volumna"],
    pogoj: "Naprej v T5, ko igralci ponavljajoče šprinte opravijo brez bolečin v zadnji loži ali dimljah.",
  },
  {
    t: "T5", faza: "specialna", naslov: "Vrhunec obremenitve 1",
    cilj: "Največji volumen priprav (100 %) in tekma do 70 min.",
    obvezno: ["1 × ponavljajoči šprinti 2 × 6 × 20 m", "1 × 4v4 na 4 mala vrata ali 5v5 z vratarjema", "2 × moč stopnja 3", "Tekma 13./14. 2. do 70 min"],
    kpi: ["Tedenska obremenitev = 100 % ciljne (največ v pripravah)", "Utrip v igrah > 170 / min v ≥ 60 % časa serije", "Počutje (1–5) povprečje ≥ 3 do konca tedna"],
    izogibaj: ["Dodajanje vsebin nad načrtom", "Igralec z oceno počutja ≤ 2 dva dni zapored v polni obremenitvi"],
    pogoj: "Obvezna razbremenitev v T6 – tudi če ekipa deluje sveže.",
  },
  {
    t: "T6", faza: "specialna", naslov: "Razbremenitev in individualni cilji",
    cilj: "Superkompenzacija: −30 % volumna, intenzivnost ostane v kratkih serijah; tehnični individualni cilji.",
    obvezno: ["Volumen −30 % (krajše serije, manj ponovitev)", "1 × 5v5 z vratarjema 3 × 3 min (kratko, intenzivno)", "1 × obnovitveni krog z žogo", "Tehnične postaje po individualnih ciljih"],
    kpi: ["Tedenska obremenitev ≈ 70 % ciljne", "Počutje povprečje ≥ 4 ob koncu tedna", "Brez novih preobremenitvenih težav"],
    izogibaj: ["Ponavljajoči šprinti", "Nadomeščanje izgubljenih treningov z dodatnimi enotami"],
    pogoj: "V T7 greš, ko je počutje ekipe ≥ 4 – sicer prvi dan T7 izvedeš kot T6.",
  },
  {
    t: "T7", faza: "situacijska", naslov: "Vrhunec 2: hitrostna vzdržljivost in hitrost",
    cilj: "Tekmovalno specifični napori: kratki maksimalni napori z dolgimi odmori, največja hitrost, tekma do 80 min.",
    obvezno: ["1 × valovi 3v2 s povratkom ali tek za hrbet (napor ≤ 10 s, odmor 40–50 s)", "1 × največja hitrost: leteči šprinti 20–30 m", "1 × igra 7v7 z oknom pritiska", "Tekma 27./28. 2. do 80 min"],
    kpi: ["Najvišja hitrost na letečem šprintu ≥ 95 % osebnega rekorda", "Tedenska obremenitev ≈ 100 % ciljne", "Tekma: intenzivnost v zadnjih 15 min brez padca (opazovanje)"],
    izogibaj: ["Dolge serije v coni mlečne kisline (> 60 s)", "Največja hitrost po utrujajočem delu treninga"],
    pogoj: "V T8 greš s ponovnim testom; če so pokazatelji slabši od T1, T8 skrajšaj za 20 %.",
  },
  {
    t: "T8", faza: "situacijska", naslov: "Ponovni testi in generalka",
    cilj: "Izmeriti napredek (30-15 IFT, šprint, CMJ) in generalka v strukturi prvenstvene tekme (priporočena prijateljska tekma 6./7. 3., potrdi termin).",
    obvezno: ["30-15 IFT (pon 1. 3.)", "Sre 3. 3. dan pred testi: RPE ≤ 5, brez anaerobnih iger", "Šprint 10/30 m in CMJ (čet 4. 3.)", "Generalka 6./7. 3. (potrdi termin) – prva postava v strukturi prvenstvene tekme"],
    kpi: ["VIFT +0,5–1,0 km/h proti T1 (povprečje ekipe)", "Šprint 30 m brez poslabšanja; CMJ ≥ izhodišče", "Generalka: model igre v vseh 4 trenutkih (ocena štaba ≥ 4/5)"],
    izogibaj: ["Visoka obremenitev v 48 h pred testi", "Novi taktični vzorci po generalki"],
    pogoj: "V T9 greš z vnaprej določeno postavo in vlogami – zadnji teden se samo brusi.",
  },
  {
    t: "T9", faza: "situacijska", naslov: "Brušenje forme (taper) – prvenstvo 13. 3.",
    cilj: "Svežina: volumen −40–50 %, intenzivnost ostane; samozavest in avtomatizmi.",
    obvezno: ["Volumen −40–50 %, kratke intenzivne serije (7v7 2 × 4 min)", "Hitrost kratka in sveža (reakcijski šprinti 5–10 m)", "Standardne situacije v napadu in obrambi", "MD-1 brez kondicije: aktivacija, standardne, kratka igra"],
    kpi: ["Počutje ≥ 4 pri ≥ 90 % igralcev na MD-1", "Tedenska obremenitev ≈ 60 % ciljne", "Brez novih vsebin – samo ponovitev"],
    izogibaj: ["Dodatni kondicijski blok »za vsak slučaj«", "Testi ali maksimalni napori po MD-3"],
    pogoj: "Prvenstvena tekma 13. 3. – cilj priprav.",
  },
];

export type CiljTrenerja = {
  id: string;
  naslov: string;
  zakaj: string;
  status: Status[]; // T1..T9
  odmerek: { osnovna: string; specialna: string; situacijska: string };
  kondicija: string[]; // id vaj kondicije z žogo
  vzorec: string; // regex naslovov vaj v treningih
  merila: string[];
  napake: string[];
};

export const CILJI: CiljTrenerja[] = [
  {
    id: "aerobna", naslov: "Aerobna moč (osnova za ponavljajoče napore)",
    zakaj: "Hitrejša obnova med napori v tekmi; brez nje ne vzdržimo visokega pritiska po 60. minuti.",
    status: ["G", "G", "G", "P", "P", "P", "P", "P", "P"],
    odmerek: { osnovna: "2 × na teden, 12–15 min dela pri 85–90 % VIFT (15/15 ali igre 7v7 4 × 4 min)", specialna: "1 × na teden kot vzdrževanje (8–10 min)", situacijska: "Samo v ogrevanju B in kratkih igrah" },
    kondicija: ["k-vodenje-1515", "k-posest-77", "k-44-zunanji", "k-krog-podaj"], vzorec: "15/15|Rondo 5|Interna igra|6v6|6 proti 6|Pozicijski rondo",
    merila: ["Vsi dosežejo stožec v vsaki ponovitvi", "Utrip 155–170 / min", "RPE glavnega dela 6–7"],
    napake: ["Pretek brez žoge v specialni fazi namesto iger", "Enaka razdalja za vse igralce (brez VIFT)"],
  },
  {
    id: "specialna", naslov: "Specialna vzdržljivost (male igre)",
    zakaj: "Tekmovalno specifični napori: pospeški, zaviranja, dvoboji in odločitve pod utrujenostjo.",
    status: ["N", "N", "P", "G", "G", "P", "P", "P", "N"],
    odmerek: { osnovna: "Od T3: 1 × 3 × 2 min / 1,5 min", specialna: "1–2 × na teden, 4–6 serij po 45 s–3 min, delo : odmor 1 : 1 do 1 : 2", situacijska: "Kratke serije znotraj tekmovalne igre (okno pritiska)" },
    kondicija: ["k-ssg-33j", "k-44-mala-vrata", "k-22-podajalci", "k-55-vratarja"], vzorec: "Specialna vzdržljivost|Turnir 4v4|6 proti 6 \\+ 1|4 \\+ 2 proti 4|kratke serije",
    merila: ["Utrip > 170 / min v ≥ 60 % serije", "Nova žoga v 3 s – igra ne stoji", "Kakovost odločitev ne pade v zadnji seriji"],
    napake: ["Male igre na MD-2 ali MD-1", "Preveliko polje (premalo dvobojev)"],
  },
  {
    id: "hitrost", naslov: "Hitrost in pospešek",
    zakaj: "Odloča dvoboje in prodore; U-15 je občutljivo obdobje za razvoj hitrosti in koordinacije.",
    status: ["P", "P", "P", "P", "P", "P", "G", "G", "G"],
    odmerek: { osnovna: "1 × pospešek 10–20 m, 6–8 ponovitev, 2–3 min odmora", specialna: "1–2 × pospešek in sprememba smeri, 150–250 m na teden", situacijska: "Leteči šprinti 20–30 m in reakcijski šprinti, vedno spočiti (začetek treninga)" },
    kondicija: ["k-tek-za-hrbet", "k-valovi-povratek"], vzorec: "šprint|Pospešek|Hitrost|Leteči",
    merila: ["Popolna sveži – vsak šprint 100 %", "Odmor ≥ 1 min na 10 m šprinta", "Brez padca hitrosti > 3 %"],
    napake: ["Hitrost po utrujajočem delu", "Prekratki odmori (spremeni se v vzdržljivost)"],
  },
  {
    id: "rsa", naslov: "Ponavljajoči šprinti in hitrostna vzdržljivost",
    zakaj: "Ponovitev visokih hitrosti v kratkih presledkih – vzorec pritiska in prehodov v tekmi.",
    status: ["N", "N", "N", "G", "G", "N", "G", "P", "N"],
    odmerek: { osnovna: "Ne (najprej aerobna osnova)", specialna: "1 × na teden, 2 × 6 × 15–20 m / 20 s, 3 min med serijama", situacijska: "Hitrostna vzdržljivost: napor ≤ 10 s, odmor 40–50 s, 6–12 ponovitev" },
    kondicija: ["k-rsa-zakljucek", "k-protipritisk", "k-valovi-povratek", "k-tek-za-hrbet"], vzorec: "RSA|Kratki šprinti z reakcijo|valovih",
    merila: ["Padec hitrosti ≤ 8 %", "Obnova 48–72 h pred naslednjim visokim dražljajem"],
    napake: ["Dan pred tekmo ali testom", "Pri igralcih z bolečino v zadnji loži"],
  },
  {
    id: "moc", naslov: "Moč, pliometrija in preventiva",
    zakaj: "Varovalo pred poškodbami in osnova za hitrost; pri U-15 tehnika pred obremenitvijo.",
    status: ["G", "G", "G", "G", "G", "P", "P", "P", "P"],
    odmerek: { osnovna: "2 × na teden, lastna teža, 2–3 × 8–10, poudarek na tehniki", specialna: "2 × na teden stopnja 3 + pliometrija do 90 kontaktov", situacijska: "1 × na teden vzdrževanje (MD-3 ali prej)" },
    kondicija: [], vzorec: "moči|^Moč|Odriv",
    merila: ["Kakovost izvedbe pred številom ponovitev", "PHV: −10 % volumna", "Obnova 72–84 h pred hitrostjo"],
    napake: ["Moč na MD-2 / MD-1", "Pliometrija na trdi podlagi brez učenja pristajanja"],
  },
  {
    id: "pritisk", naslov: "Visok pritisk in protipritisk",
    zakaj: "Osvojitev žoge visoko = najkrajša pot do gola; zahteva usklajenost in kondicijo.",
    status: ["P", "P", "P", "G", "G", "P", "G", "G", "G"],
    odmerek: { osnovna: "Pravila protipritiska (5 s) v igrah, nizka intenzivnost", specialna: "2 × na teden: sprožilci pritiska, 7v7 in 4v4 s štetjem osvojitev", situacijska: "Naš pritisk proti gradnji nasprotnika; okna pritiska 20 s" },
    kondicija: ["k-protipritisk", "k-77-okna", "k-posest-77"], vzorec: "pritisk|Pritisk|Osvoji",
    merila: ["Osvojitev v 6 s ≥ 40 %", "Razdalja med linijami ≤ 35 m", "Brez prekrška iz zamude"],
    napake: ["Pritisk posameznika brez zavarovanja", "Visok pritisk brez kondicijske osnove (T1–T3)"],
  },
  {
    id: "prehodi", naslov: "Prehodi: protinapad in prehod v obrambo",
    zakaj: "Največ golov v mladinskem nogometu pade v 10 s po menjavi posesti.",
    status: ["P", "P", "P", "G", "G", "P", "G", "G", "P"],
    odmerek: { osnovna: "Prehodi v valovih nizke gostote (3v2)", specialna: "1–2 × na teden, prehod v 8 s, številčne prednosti 3v2 → 4v3", situacijska: "Protinapad z vračanjem branilcev; zaključek pod časom" },
    kondicija: ["k-valovi-povratek", "k-55-vratarja", "k-tek-za-hrbet"], vzorec: "Prehod|Protinapad|valovih|Osvoji in zaključi",
    merila: ["Zaključek v ≤ 8–10 s", "Prvi podaja naprej v ≤ 2 s po osvojitvi", "Vsaj 3 igralci v napadu"],
    napake: ["Prečna podaja po osvojitvi", "Brez povratka v obrambo"],
  },
  {
    id: "gradnja", naslov: "Gradnja igre od vratarja",
    zakaj: "Stabilna posest in izhod iz pritiska – temelj modela igre 1-4-3-3.",
    status: ["G", "G", "G", "P", "P", "G", "P", "G", "G"],
    odmerek: { osnovna: "2 × na teden, struktura brez pritiska → pasiven pritisk", specialna: "1 × na teden proti aktivnemu pritisku", situacijska: "Naša gradnja proti pritisku nasprotnika (plan tekme)" },
    kondicija: ["k-posest-77", "k-44-zunanji"], vzorec: "Struktura gradnje|Izhod z vratarjem|gradnja|prvo tretjino|Prosti centralni|Menjava strani|Vezna trojka|Učni cikel",
    merila: ["Izhod čez prvo linijo ≥ 60 % akcij", "Vratar odigra z nogo pod pritiskom", "Šestica obrnjena proti napadu"],
    napake: ["Gradnja brez rešitve dolge žoge", "Vsi igralci v isti liniji"],
  },
  {
    id: "zakljucek", naslov: "Zaključevanje in igra 1v1",
    zakaj: "Pretvorba priložnosti; samozavest napadalcev pred prvenstvom.",
    status: ["P", "P", "P", "P", "P", "G", "P", "P", "G"],
    odmerek: { osnovna: "Zaključek po zidu in kombinaciji, veliko ponovitev", specialna: "Zaključek po prehodu in 1v1 v kanalu", situacijska: "Kratke serije zaključkov pod pritiskom časa" },
    kondicija: ["k-rsa-zakljucek", "k-tek-za-hrbet"], vzorec: "Zaključ|Predložek|1v1|Finta|2 proti 1",
    merila: ["≥ 50 % strelov v okvir", "Odločitev v ≤ 2 dotikih v kazenskem prostoru"],
    napake: ["Vrste z dolgim čakanjem", "Zaključki brez vratarja"],
  },
  {
    id: "standardne", naslov: "Standardne situacije",
    zakaj: "Do tretjine golov v mladinskih ligah – najhitreje izboljšljiva postavka pred prvenstvom.",
    status: ["P", "P", "P", "P", "P", "P", "G", "G", "G"],
    odmerek: { osnovna: "1 × na teden kratko (15 min), osnovne postavitve", specialna: "1 × na teden, različice kotov in prostih strelov", situacijska: "MD-2 / MD-1: končne različice napad + obramba" },
    kondicija: [], vzorec: "Standardne|Koti|Kot v|Prosti streli|Prekinitve",
    merila: ["Vsak igralec pozna svojo vlogo (preverba z vprašanjem)", "Glava ≤ 10 na vajo"],
    napake: ["Nove različice v tednu prvenstva", "Preveč udarcev z glavo"],
  },
  {
    id: "obnova", naslov: "Obnova in razbremenitev",
    zakaj: "Napredek nastane med obnovo; brez nje ni vrhunca forme.",
    status: ["P", "P", "P", "P", "P", "G", "P", "P", "G"],
    odmerek: { osnovna: "Dan po tekmi/interni igri: 30–40 min, RPE 2–3", specialna: "T6 −30 % volumna; dan po tekmi obnovitveni krog", situacijska: "T9 −40–50 % volumna; MD-1 brez kondicije" },
    kondicija: ["k-obnova", "k-rondo-tek", "k-krog-podaj"], vzorec: "nizke intenzivnosti|brez točkovanja|tehnične postaje|Ohlajanje",
    merila: ["Počutje ≥ 4 pred tekmo", "RPE obnovitvenega treninga ≤ 3"],
    napake: ["Obnova, ki se spremeni v trening", "Razbremenitev izpuščena, ker ekipa »deluje dobro«"],
  },
];

export const STATUS_OPIS: Record<Status, string> = {
  G: "Glavni cilj tega tedna",
  P: "Podporni cilj – vzdrževanje ali manjši odmerek",
  N: "V tem tednu ni primeren",
};
