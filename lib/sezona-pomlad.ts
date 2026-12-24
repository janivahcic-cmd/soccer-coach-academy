// Tekmovalno obdobje – spomladanski del 2027 (od prve prvenstvene tekme 13. 3. 2027).
// Lastna zasnova po Game Modelu ekipe (kode N, O, PN, PO iz lib/game-model.ts) in tedenskem urniku:
// torek 16:50–18:00 (MD-4, 70 min), sreda 19:45–21:00 (MD-3, 75 min), petek 18:00–19:00 (MD-1, 60 min), sobota tekma.
// Nasprotniki in točen razpored krogov še niso znani (»še zberi«) – tekme so predvidene na sobote.
// Varnost U-15: igra z glavo največ ~16 udarcev na igralca na trening; drsni start le od strani. Brez imen igralcev.

export type DelTreninga = [vsebina: string, minute: number];
export type NacrtTreninga = { dan: string; md: string; trajanje: number; namen: string; srpe: string; deli: DelTreninga[] };

export type TedenSezone = {
  st: number; // P1 … P13
  od: string; // ISO ponedeljek
  mezocikel: 1 | 2 | 3;
  tema: string; // napad (kode modela igre)
  protitema: string; // obramba / prehod
  obremenitev: number; // % ciljne tekmovalne tedenske obremenitve
  telesno: string;
  tekma: string;
  merilo: string; // kaj merimo na tekmi
  posebnost?: string;
  osnova: { id: string; oznaka: string }[]; // obstoječi podrobni treningi / predloge za izvedbo
  treningi: NacrtTreninga[];
};

export const MEZOCIKLI_POMLAD = [
  {
    st: 1 as const,
    naslov: "Vstop v prvenstvo",
    tedni: "P1–P4 (15. 3. – 10. 4.)",
    cilj: "Prenos priprav v tekmovalni ritem: stabilna gradnja (N1, N2), igralec med linijami, kompakten blok. Moč 1 × na teden (vzdrževanje), hitrost na MD-1.",
  },
  {
    st: 2 as const,
    naslov: "Nadgradnja",
    tedni: "P5–P8 (12. 4. – 8. 5.)",
    cilj: "Zavarovanje med napadom, prehodi v obe smeri, celoten model igre. Moč-hitrost (kontrast) 1 × na teden; P7 razbremenitev med prvomajskimi počitnicami; vmesni testi v P8.",
  },
  {
    st: 3 as const,
    naslov: "Vrh in zaključek sezone",
    tedni: "P9–P13 (10. 5. – 12. 6.)",
    cilj: "Hitrost igre in ostrina v zaključni tretjini, visok pritisk, standardne situacije. Manjši volumen, visoka kakovost; končni testi in evalvacija sezone v P13.",
  },
];

const MOC: Record<1 | 2 | 3, string> = {
  1: "Moč – vzdrževanje (12 min): bolgarski počep 2 × 6, enonožni mrtvi dvig 2 × 6, nordijski upogib 2 × 4, kopenhagenska opora 2 × 20 s",
  2: "Moč-hitrost – kontrast (12 min): skok iz polčepa 3 × 4 + šprint 10 m, šprint z uporom partnerja 2 × 3 × 10 m; nordijski 2 × 4 šele na koncu, po vseh šprintih",
  3: "Moč – vzdrževanje, nizek volumen (10 min): skok v daljino 2 × 4, enonožni odrivi 2 × 5/nogo, nordijski 2 × 4 (na koncu)",
};

type Vsebina = {
  tehnika: string; // torek – tehnično-taktična vaja (ozki prostor)
  igraMala: string; // torek – igralna oblika
  dvoboj: string; // torek – zaključek / dvoboji
  pozicijska: string; // sreda – pozicijska igra
  igraVelika: string; // sreda – igra na večjem prostoru
  igra11: string; // sreda – igra v strukturi tekme
  standardi: string; // petek
  petekIgra: string; // petek – kratka igra
};

function treningi(mez: 1 | 2 | 3, v: Vsebina, lahek = false): NacrtTreninga[] {
  const tor: NacrtTreninga = {
    dan: "Torek",
    md: "MD-4",
    trajanje: 70,
    namen: "Napetost: majhen prostor, veliko dvobojev in pospeškov",
    srpe: "6–7",
    deli: [
      ["Standardno ogrevanje A + priprava (doskok, sprememba smeri) – brez nordijskega; ta je samo v bloku moči", 10],
      [MOC[mez], mez === 3 ? 10 : 12],
      [v.tehnika, 14],
      [v.igraMala, 20],
      [v.dvoboj, mez === 3 ? 12 : 10],
      ["Iztek, kratek pogovor, vpis sRPE", 4],
    ],
  };
  const sre: NacrtTreninga = {
    dan: "Sreda",
    md: "MD-3",
    trajanje: 75,
    namen: "Prostor: večje igralne oblike, tema tedna v strukturi tekme",
    srpe: "5–6",
    deli: [
      ["Ogrevanje z žogo: podajalni vzorec teme tedna + 3 × 15 m pospešek", 12],
      [v.pozicijska, 15],
      [v.igraVelika, 24],
      [v.igra11, 19],
      ["Iztek; 2 posnetka s tekme na telefonu/tabli (1 dobro, 1 za popraviti)", 5],
    ],
  };
  const pet: NacrtTreninga = {
    dan: "Petek",
    md: "MD-1",
    trajanje: 60,
    namen: "Aktivacija: hitrost, standardne situacije, priprava na nasprotnika",
    srpe: "3–4",
    deli: [
      ["Aktivacija + reakcijski šprinti 5–10 m – 1. serija (3 ponovitve, 2–3 min aktivnega odmora)", 12],
      ["Rondo 5v2 / 6v3 na 2 dotika, nizka intenzivnost (= 7–10 min odmora med serijama)", 8],
      ["Reakcijski šprinti – 2. serija (3 ponovitve, 2–3 min aktivnega odmora)", 5],
      [v.standardi, 13],
      [v.petekIgra, 14],
      ["Postava, naloge za tekmo, ekipni dogovor (3 ključi)", 8],
    ],
  };
  if (!lahek) return [tor, sre, pet];
  return [
    { ...sre, trajanje: 70, namen: "Razbremenitev: tehnika in individualni cilji (IDP), manjši volumen", srpe: "4", deli: [
      ["Ogrevanje z žogo, mobilnost", 12],
      ["Tehnične postaje po individualnih ciljih (IDP): sprejem in obrat, finta 1v1, zaključek, igra z glavo (≤ 10 udarcev)", 25],
      [v.igraVelika, 20],
      ["Igra 7v7 brez omejitev, 2 × 5 min", 10],
      ["Iztek, pogovor o drugem delu sezone", 3],
    ] },
    { ...pet, namen: "Mini turnir in svežina", deli: [
      ["Aktivacija + 1 serija × 4 reakcijski šprinti (2–3 min aktivnega odmora)", 12],
      ["Mini turnir 4 ekip po 7 (6v6 + 1 menjava), tekme po 6 min", 36],
      ["Standardne situacije: 1 različica kota in prostega strela", 8],
      ["Iztek", 4],
    ] },
  ];
}

export const tedniPomlad: TedenSezone[] = [
  {
    st: 1, od: "2027-03-15", mezocikel: 1, obremenitev: 90,
    tema: "N1 Številčna prednost pri gradnji · N2 Privabi in preigraj",
    protitema: "O1 Skupni sprožilci pritiska",
    telesno: "Vzdrževanje moči; hitrost na MD-1; spremljanje sRPE po prvem krogu",
    tekma: "Sobota 20. 3. – prvenstvo (nasprotnik: še zberi)",
    merilo: "Število uspešnih izhodov iz prve tretjine po tleh; izgube v prvi tretjini (cilj ≤ 3)",
    posebnost: "Analiza tekme 13. 3. v torek (10 min pred treningom).",
    osnova: [{ id: "predloga-pozicijska-igra", oznaka: "Predloga – pozicijska igra (gradnja)" }, { id: "2027-03-10", oznaka: "T9-2 Gradnja proti pritisku" }],
    treningi: treningi(1, {
      tehnika: "Gradnja 3 + V proti 2 v 30 × 25 m: izhod na mini gola na sredinski črti; po 4 izhodih menjava branilcev",
      igraMala: "5v5 + 2 nevtralna (25 × 30 m), točka za podajo skozi linijo dveh; 4 × 4 min / 1,5 min",
      dvoboj: "1v1 iz obrata v kanalu 10 × 20 m na mini gol (drsni start le od strani)",
      pozicijska: "Pozicijska igra 6v4 + 2 v 35 × 30 m: centralni branilec privabi in odigra mimo prve linije",
      igraVelika: "8v8 + V na 3 cone (55 × 45 m): gradnja iz zadnje tretjine; gol velja dvojno po izhodu po tleh",
      igra11: "10v10 na ¾ igrišča: gradnja proti visokemu pritisku, 2 × 8 min",
      standardi: "Koti v napadu (2 različici) + obramba kotov (cona + 2 človek-človek)",
      petekIgra: "7v7 na pol igrišča, 2 × 5 min nizka intenzivnost: sprožilci pritiska proti gradnji nasprotnika",
    }),
  },
  {
    st: 2, od: "2027-03-22", mezocikel: 1, obremenitev: 95,
    tema: "N4 Igralec med linijami · N6 Najdi prostega igralca",
    protitema: "PO2 Protipritisk 5 sekund",
    telesno: "Vzdrževanje moči; ponavljajoči pospeški v igralnih oblikah",
    tekma: "Sobota 27. 3. – prvenstvo (še zberi)",
    merilo: "Sprejemi med linijami z obratom naprej (cilj ≥ 8); osvojene žoge v 5 s po izgubi",
    osnova: [{ id: "2026-12-09", oznaka: "Pozicijska igra in vertikalno napredovanje (9. 12.)" }, { id: "predloga-tretji-igralec", oznaka: "Predloga – tretji igralec" }],
    treningi: treningi(1, {
      tehnika: "Sprejem med linijami: 4 prostori 20 × 15 m, podaja v noge → obrat ali odložitev tretjemu",
      igraMala: "Rondo 4v2 + 1 med linijami (20 × 20 m), po izgubi 5 s protipritiska; 5 × 3 min",
      dvoboj: "2v1 + zaključek iz sprejema med linijami, 2 gola z vratarjem",
      pozicijska: "6v4 + 2 nevtralna s sredinsko cono 9 × 9 m: točka za sprejem v coni in podajo naprej",
      igraVelika: "7v7 + 3 jokerji na 3 cone: napredovanje skozi igralca med linijami; po izgubi 5 s pritiska",
      igra11: "11v11 (ali 10v10) z vodenjem: gol po kombinaciji skozi sredino velja 2",
      standardi: "Prosti streli z boka (2 različici) + obramba prostih strelov",
      petekIgra: "8v8 pol igrišča, 2 × 5 min: hitro preigravanje proti srednjemu bloku nasprotnika",
    }),
  },
  {
    st: 3, od: "2027-03-29", mezocikel: 1, obremenitev: 85,
    tema: "PN1 Prvi pogled naprej · PN2 Protinapad ali varovanje posesti",
    protitema: "O3 Kompaktnost · O4 Pritisk – kritje – ravnotežje",
    telesno: "Velikonočni ponedeljek 29. 3. ne vpliva na urnik; obremenitev nekoliko nižja po dveh polnih tednih",
    tekma: "Sobota 3. 4. – prvenstvo (še zberi)",
    merilo: "Razdalja med linijami v obrambi ≤ 35 m; protinapadi z zaključkom v 10 s",
    osnova: [{ id: "2026-12-11", oznaka: "Igra v globino in standardne situacije (11. 12.)" }, { id: "2027-02-25", oznaka: "T7-3 Prehod obramba → napad" }],
    treningi: treningi(1, {
      tehnika: "Obramba v četvorki brez žoge in z žogo: premik po strani žoge, kritje, ravnotežje (4 v vrsti proti 4 podajalcem)",
      igraMala: "4v4 + 2 na 4 mini gole: po osvojitvi prvi pogled naprej, gol v 6 s velja 2; 5 × 3 min",
      dvoboj: "Valovi 3v2 → 2v1 na velik gol, branilci se vračajo",
      pozicijska: "Igra 6v6 + 3 v 40 × 35 m: po osvojitvi podaja v globino ali varovanje posesti (odločitev v 2 s)",
      igraVelika: "8v8 na 2 velika gola: srednji blok 4-4 (kompakten), po osvojitvi protinapad",
      igra11: "11v11: obramba v srednjem bloku 1-4-3-3 → 1-4-5-1, 2 × 8 min",
      standardi: "Koti v obrambi + izhod v protinapad po izbiti žogi",
      petekIgra: "Pol igrišča 8v8, 2 × 5 min: kompaktnost proti nasprotnikovi gradnji",
    }),
  },
  {
    st: 4, od: "2027-04-05", mezocikel: 1, obremenitev: 95,
    tema: "N7 1v1 in 2v1 na krilu · N8 Napad kazenskega prostora",
    protitema: "O6 Obramba predložkov",
    telesno: "Vzdrževanje moči; igra z glavo največ ~16 udarcev na igralca na trening",
    tekma: "Sobota 10. 4. – prvenstvo (še zberi)",
    merilo: "Prodori do osnovne črte in vrnjene podaje (cilj ≥ 6); zasedba 3 con v kazenskem prostoru",
    osnova: [{ id: "2027-03-08", oznaka: "T9-1 2v1 na krilu" }, { id: "predloga-central-overload", oznaka: "Centralna premoč + zaključek" }],
    treningi: treningi(1, {
      tehnika: "2v1 na krilu (prekrivanje / podkrivanje) + predložek na 3 cone v kazenskem prostoru",
      igraMala: "5v5 + 2 bočna jokerja: gol po predložku velja 2; 4 × 4 min",
      dvoboj: "1v1 krilo proti bočnemu branilcu + zaključek (drsni start le od strani)",
      pozicijska: "Pozicijska igra 7v5 s prenosom na šibkejšo stran: točka za menjavo strani v 3 podajah",
      igraVelika: "9v9 s koridorji: v bočnem koridorju 2v1, napad kazenskega prostora s 3 igralci",
      igra11: "11v11: napad kazenskega prostora in obramba predložkov, 2 × 8 min",
      standardi: "Prosti streli od daleč + izvajanje autov blizu kazenskega prostora",
      petekIgra: "7v7 + bočni jokerji, 2 × 5 min, nizka intenzivnost",
    }),
  },
  {
    st: 5, od: "2027-04-12", mezocikel: 2, obremenitev: 100,
    tema: "N5 Širina in globina (pozicijska pravila)",
    protitema: "PO1 Zavarovanje med napadom 3 + 1",
    telesno: "Moč-hitrost (kontrast); najvišja tedenska obremenitev mezocikla",
    tekma: "Sobota 17. 4. – prvenstvo (še zberi)",
    merilo: "Nasprotnikovi protinapadi po naši izgubi (cilj ≤ 2 z zaključkom)",
    osnova: [{ id: "2027-02-24", oznaka: "T7-2 Organiziran napad – vezna trojka" }],
    treningi: treningi(2, {
      tehnika: "Pet koridorjev: vzorec podaj z zasedbo širine in globine (polprostori), 2 skupini",
      igraMala: "6v6 na 4 koridorje: največ 2 igralca v koridorju; po izgubi 3 + 1 zavaruje; 4 × 4 min",
      dvoboj: "Protinapad 3v2 proti zavarovanju + vračanje (valovi)",
      pozicijska: "Igra 7v7 + 2 s pravili koridorjev: točka za prenos skozi polprostor",
      igraVelika: "9v9 s 5 koridorji: ob napadu vedno 3 + 1 za žogo; nasprotnik po osvojitvi napada mini gola",
      igra11: "11v11: struktura napada 2-3-5 in zavarovanje 3 + 1, 2 × 9 min",
      standardi: "Koti v napadu (nova različica) + zavarovanje proti protinapadu po kotu",
      petekIgra: "8v8, 2 × 5 min: širina in globina proti nasprotnikovemu bloku",
    }),
  },
  {
    st: 6, od: "2027-04-19", mezocikel: 2, obremenitev: 95,
    tema: "PN3 Izhod iz cone pritiska · PN4 Vključevanje v protinapad",
    protitema: "PO3 Preklop na umik in zaščito sredine",
    telesno: "Moč-hitrost; ponavljajoči šprinti v igralnih oblikah (6–8 ponovitev)",
    tekma: "Sobota 24. 4. – prvenstvo (še zberi)",
    merilo: "Izhod iz cone pritiska po osvojitvi (cilj ≥ 60 %); pravočasen umik (brez preigravanja skozi sredino)",
    osnova: [{ id: "2027-02-05", oznaka: "T4-3 Hitrost in prehod v napad" }],
    treningi: treningi(2, {
      tehnika: "Osvojitev → izhod: 3v3 v coni 15 × 15 m, po osvojitvi podaja ven k tretjemu igralcu",
      igraMala: "5v5 + 1 s tremi conami: po osvojitvi izhod iz cone v 3 s; 5 × 3 min",
      dvoboj: "Prehodi v valovih 4v3 z vključevanjem 2 igralcev od zadaj",
      pozicijska: "Igra 6v6 + 2: po izgubi takoj umik v sredino (ali 5 s pritiska – odločitev igralcev)",
      igraVelika: "9v9: po osvojitvi v obrambni tretjini izhod in protinapad na 2 velika gola",
      igra11: "11v11: prehodi v obe smeri, trener poda novo žogo ob prekinitvi, 2 × 8 min",
      standardi: "Obramba prostih strelov + hiter izvedeni prosti strel v napadu",
      petekIgra: "7v7, 2 × 5 min: protinapad po nasprotnikovi gradnji",
    }),
  },
  {
    st: 7, od: "2027-04-26", mezocikel: 2, obremenitev: 65,
    tema: "Individualni cilji (IDP) · tehnika",
    protitema: "Svežina",
    telesno: "Razbremenitev: volumen −35 %, intenzivnost kratko ohranimo (leteči šprinti)",
    tekma: "Prvomajske počitnice – preveri razpored (27. 4. praznik, 1. in 2. 5. praznika); verjetno prost krog",
    merilo: "Prisotnost in počutje (Počutje) – priprava na zadnjo tretjino sezone",
    posebnost: "Torek 27. 4. (MD-4) je praznik in prost dan razbremenitve – v P7 sta samo 2 treninga (sreda MD-3, petek MD-1), zato ima pomlad skupaj 38 treningov (12 tednov × 3 + 2). Če je v soboto 1. 5. tekma, petek izvedemo kot MD-1.",
    osnova: [{ id: "2027-02-17", oznaka: "T6-2 Tehnične postaje po IDP" }],
    treningi: treningi(2, {
      tehnika: "",
      igraMala: "",
      dvoboj: "",
      pozicijska: "",
      igraVelika: "Igra 8v8 s prostimi dotiki, gol po kombinaciji 3 igralcev velja 2",
      igra11: "",
      standardi: "",
      petekIgra: "",
    }, true),
  },
  {
    st: 8, od: "2027-05-03", mezocikel: 2, obremenitev: 100,
    tema: "Celoten model igre: povezava 4 trenutkov",
    protitema: "Standardne situacije – pregled vseh različic",
    telesno: "Vmesni testi v torek (CMJ, šprint 30 m z vmesnim 10 m) – po popolnem ogrevanju; moč-hitrost",
    tekma: "Sobota 8. 5. – prvenstvo (še zberi)",
    merilo: "Primerjava testov s T1 in T8 priprav; tekma: goli iz igre v posesti in po prehodu",
    osnova: [{ id: "2027-03-03", oznaka: "T8-2 Celoten model igre" }],
    treningi: treningi(2, {
      tehnika: "Testi: CMJ (3 skoki) in šprint 30 m (2 poskusa) – nadomesti tehnično vajo",
      igraMala: "6v6 + 2: vsaka faza igre ima svojo točko (gradnja, prehod, protipritisk), 4 × 4 min",
      dvoboj: "Zaključki v valovih 2v1 / 3v2 na 2 gola",
      pozicijska: "Igra 8v6 v strukturi napada proti srednjemu bloku",
      igraVelika: "10v10 na ¾ igrišča: igra s štirimi trenutki, trener ustavi ob ključnih trenutkih (največ 3 ×)",
      igra11: "11v11 brez prekinitev 2 × 9 min",
      standardi: "Pregled vseh različic: koti, prosti streli, auti – napad in obramba",
      petekIgra: "8v8, 2 × 5 min nizka intenzivnost",
    }),
  },
  {
    st: 9, od: "2027-05-10", mezocikel: 3, obremenitev: 95,
    tema: "N3 Pogled pred sprejemom in orientacija telesa · hitrost igre (1–2 dotika)",
    protitema: "O5 Odprta in zaprta žoga",
    telesno: "Moč – vzdrževanje (nizek volumen); hitrost v igri",
    tekma: "Sobota 15. 5. – prvenstvo (še zberi)",
    merilo: "Podaje naprej po 1–2 dotikih; pravočasen premik linije ob odprti/zaprti žogi",
    osnova: [{ id: "program-co-6", oznaka: "Program CO 6/8 – hitrost igre" }],
    treningi: treningi(3, {
      tehnika: "Pogled pred sprejemom: barvni signali za igralcem pred sprejemom, sprejem v smeri igre (4 skupine)",
      igraMala: "Rondo 6v3 na 2 dotika + 5v5 + 2 na 2 dotika; 4 × 3 min",
      dvoboj: "1v1 z obratom po pogledu čez ramo + zaključek",
      pozicijska: "6v4 + 4 jokerji na 1 dotik za jokerje: hitrost igre",
      igraVelika: "8v8 + 2 na 2 dotika: linija se premika naprej ob zaprti, nazaj ob odprti žogi",
      igra11: "11v11 na največ 3 dotike, 2 × 8 min",
      standardi: "Koti in prosti streli v napadu – 2 najboljši različici sezone",
      petekIgra: "7v7, 2 × 5 min na 2 dotika",
    }),
  },
  {
    st: 10, od: "2027-05-17", mezocikel: 3, obremenitev: 100,
    tema: "O1 Sprožilci pritiska · O2 Usmerjanje pritiska (visok blok)",
    protitema: "N2 Privabi in preigraj (proti visokemu pritisku)",
    telesno: "Moč – vzdrževanje; zadnji teden z najvišjo obremenitvijo",
    tekma: "Sobota 22. 5. – prvenstvo (še zberi)",
    merilo: "Osvojene žoge na nasprotnikovi polovici (cilj ≥ 8); prisiljene dolge žoge nasprotnika",
    osnova: [{ id: "predloga-visok-pritisk", oznaka: "Predloga – visok pritisk D3" }, { id: "2027-02-03", oznaka: "T4-2 Visok presing 1-4-3-3" }],
    treningi: treningi(3, {
      tehnika: "Sprožilci pritiska v trojkah: slaba podaja, žoga na boku, obrnjen igralec (brez nasprotnika → z njim)",
      igraMala: "6v6 + V v 40 × 35 m: usmerjanje na bok, točka za osvojitev v 6 s; 5 × 3 min",
      dvoboj: "1v1 branjenje iz pritiska (usmeri na šibkejšo nogo), drsni start le od strani",
      pozicijska: "Gradnja 6 + V proti 4 v pritisku: igralci se učijo obeh strani (pritisk in izhod)",
      igraVelika: "9v9: visok blok z jasnim sprožilcem; nasprotnik gradi s 3 + V",
      igra11: "11v11: visok pritisk prvih 5 min vsakega dela, nato srednji blok, 2 × 9 min",
      standardi: "Obramba kotov in prostih strelov (prilagoditev nasprotniku)",
      petekIgra: "8v8, 2 × 5 min: sprožilci proti nasprotnikovi gradnji",
    }),
  },
  {
    st: 11, od: "2027-05-24", mezocikel: 3, obremenitev: 90,
    tema: "N8 Napad kazenskega prostora · ostrina zaključka",
    protitema: "PO2 Protipritisk po izgubi v zaključni tretjini",
    telesno: "Moč – vzdrževanje; igra z glavo največ ~16 udarcev na igralca na trening",
    tekma: "Sobota 29. 5. – prvenstvo (še zberi)",
    merilo: "Strel v okvir / vsi streli (cilj ≥ 50 %); druga žoga po strelu",
    osnova: [{ id: "program-trikotniki-4", oznaka: "Program 4/4 – trikotniki in zaključevanje" }],
    treningi: treningi(3, {
      tehnika: "Zaključki na 4 postajah: povratna podaja, strel po prvem dotiku, predložek po tleh, druga žoga",
      igraMala: "4v4 + 4 bočni na 2 gola z vratarjema; gol iz prve velja 2; 5 × 3 min",
      dvoboj: "2v2 + zaključek v kazenskem prostoru, protipritisk po izgubi",
      pozicijska: "7v5 v zadnji tretjini: preigravanje do strela v 20 s",
      igraVelika: "8v8 na 2 velika gola v skrajšanem igrišču (50 × 45 m): po izgubi 5 s protipritiska",
      igra11: "11v11: napad kazenskega prostora, 2 × 8 min",
      standardi: "Napad kotov in prostih strelov – vloge za drugo žogo",
      petekIgra: "7v7 z vratarjema, 2 × 5 min",
    }),
  },
  {
    st: 12, od: "2027-05-31", mezocikel: 3, obremenitev: 85,
    tema: "Model igre proti nasprotniku (načrt za tekmo)",
    protitema: "Standardne situacije – obramba in napad",
    telesno: "Zmanjšan volumen (−10–15 %), svežina pred zadnjima krogoma",
    tekma: "Sobota 5. 6. – prvenstvo (še zberi)",
    merilo: "Izvedba načrta za tekmo (3 ključi) – ocena po tekmi 1–5",
    osnova: [{ id: "2027-03-10", oznaka: "T9-2 Priprava na nasprotnika" }],
    treningi: treningi(3, {
      tehnika: "Naša gradnja proti nasprotnikovemu pritisku (rezervisti igrajo nasprotnika)",
      igraMala: "6v6 + 2 po pravilih nasprotnikove igre; 4 × 3 min",
      dvoboj: "Zaključki v valovih 3v2",
      pozicijska: "Igra 8v6 proti nasprotnikovemu bloku",
      igraVelika: "10v10: naš napad proti nasprotnikovi postavitvi",
      igra11: "11v11: naš pritisk proti nasprotnikovi gradnji, 2 × 7 min",
      standardi: "Standardne situacije proti nasprotniku – 1 nova različica",
      petekIgra: "Pol igrišča 7v7, 2 × 5 min",
    }),
  },
  {
    st: 13, od: "2027-06-07", mezocikel: 3, obremenitev: 70,
    tema: "Zaključek sezone: igra in užitek, končni testi",
    protitema: "Evalvacija sezone in individualni pogovori (IDP)",
    telesno: "Končni testi v torek (CMJ, šprint 30 m, višina in masa); nato nizek volumen",
    tekma: "Sobota 12. 6. – zadnji krog še ni potrjen (preveri razpored); teden je zato zgrajen kot testi + zaključna igra + zaključni turnir",
    merilo: "Napredek testov od januarja; ocena principov modela igre (1–5) za sezono",
    posebnost: "Oznake dni v P13: torek 8. 6. = končni testi + turnir 4v4, sreda 9. 6. = zaključna igra, petek 11. 6. = zaključni turnir sezone (če se tekma 12. 6. potrdi, petek izvedemo kot MD-1 brez turnirskega finala). Po zadnji tekmi: individualni pogovori in poletni program (prehodno obdobje od 13. 6.).",
    osnova: [{ id: "2027-03-12", oznaka: "T9-4 Aktivacija pred tekmo" }],
    treningi: treningi(3, {
      tehnika: "Končni testi: CMJ in šprint 30 m (z vmesnim 10 m), višina in masa",
      igraMala: "Turnir 4v4 na 4 igriščih, tekme po 4 min",
      dvoboj: "Tekmovanje v zaključevanju (ekipe po 4)",
      pozicijska: "Rondo turnir 5v2",
      igraVelika: "8v8 s prostimi dotiki – igralci izberejo pravilo",
      igra11: "11v11 brez prekinitev 2 × 8 min",
      standardi: "Zaključna igra: skupinski del turnirja 7v7 (1-3-2-1), 4 ekipe po 7",
      petekIgra: "Finale in tekma za 3. mesto 7v7 (1-3-2-1) – razpored 28 + 3",
    }),
  },
];

export const SPLOSNO_POMLAD = {
  mikrocikel: [
    "Nedelja (MD+1): prosto ali individualni iztek; igralci z manj kot 45 min igranja doma 20 min lahkega teka + mobilnost.",
    "Torek MD-4 (70 min): napetost – majhni prostori, dvoboji, moč. sRPE 6–7.",
    "Sreda MD-3 (75 min): prostor – večje igre, tema tedna v strukturi tekme. sRPE 5–6.",
    "Petek MD-1 (60 min): aktivacija – hitrost, standardne situacije, priprava na nasprotnika. sRPE 3–4.",
    "Sobota: tekma. Po tekmi kratek iztek in obrok v 60 min.",
  ],
  pravila: [
    "Tema tedna se drži celega tedna (torek → sreda → petek) in se oceni na tekmi z merilom tedna.",
    "Igralci z manj kot 30 min igranja v soboto: dodatna igralna oblika (2 × 4 min) na torkovem treningu.",
    "Igra z glavo: največ ~16 udarcev na igralca na trening; drsni start le od strani.",
    "Igralci v obdobju hitre rasti (PHV): manj skokov in šprintov, več tehnike – po spremljanju višine vsak mesec.",
    "Tedenska obremenitev (sRPE × minute) ne naraste več kot ~10 % glede na povprečje zadnjih 4 tednov.",
  ],
  testi: [
    "P8 (torek 4. 5.): vmesni testi – CMJ, šprint 30 m (10 m vmesni čas).",
    "P13 (torek 8. 6.): končni testi – CMJ, šprint 30 m, telesna višina in masa; primerjava z januarjem in marcem.",
    "Vsak mesec: telesna višina (PHV) – prvi torek v mesecu.",
  ],
};
