// Sezonski plan (periodizacija) za mlajšo kategorijo (U-13 do U-17) v sistemu 1-4-3-3.
// Trajanja so okvirna in se prilagodijo koledarju tekmovanja.

export type Obdobje = {
  id: string;
  ime: string;
  cas: string;
  trajanje: string;
  cilji: string[];
  taktika: string[];
  fizicno: string[];
  // Poudarki za vsako pozicijo (ključ = slug pozicije).
  poPozicijah: Record<string, string>;
  // Ali se v tem obdobju opravi ocenjevanje igralcev (id ocenjevalne točke).
  ocenjevanje?: string;
};

export const OCENJEVALNE_TOCKE = [
  { id: "zacetek", ime: "Začetek sezone", cas: "konec letnih priprav (avgust)" },
  { id: "zima", ime: "Zimska ocena", cas: "zimski odmor (december)" },
  { id: "konec", ime: "Konec sezone", cas: "zadnje tekme (junij)" },
];

export const OBDOBJA: Obdobje[] = [
  {
    id: "letne-priprave",
    ime: "Letne priprave",
    cas: "julij – avgust",
    trajanje: "5–6 tednov",
    cilji: [
      "Postopna vrnitev v trenažni proces in aerobna osnova.",
      "Postavitev sistema 1-4-3-3 in razdelitev vlog po pozicijah.",
      "Začetna ocena vseh igralcev po merilih pozicije.",
    ],
    taktika: [
      "Osnovna postavitev in razdalje med linijami.",
      "Gradnja igre od vratarja (vratar + 2 CB + šestica).",
      "Ekipni pritisk in premikanje bloka 1-4-5-1.",
    ],
    fizicno: [
      "Aerobna vzdržljivost pretežno z žogo (igralne oblike).",
      "Preventiva poškodb: stabilizacija trupa, gibljivost, ravnotežje.",
      "Postopno uvajanje hitrosti v drugi polovici priprav.",
    ],
    poPozicijah: {
      vratar: "Tehnika lovljenja in padcev, igra z nogo v gradnji, postavitev za visoko linijo.",
      "bocni-branilec": "Obrambna drža 1 na 1, pozicija v liniji štirih, osnovni predložki.",
      "centralni-branilec": "Vodenje linije, razmik v gradnji, prva podaja skozi linijo.",
      "zadnji-vezni": "Skeniranje in orientiran sprejem v rondih, spust med CB.",
      "vezni-osmica": "Aerobna osnova z žogo, gibanje v polprostor, ravnotežje s 6 in 10.",
      "ofenzivni-vezni": "Prejem med linijami in obrat, igra z enim dotikom.",
      krilo: "Širina in globina, 1 na 1 z zaključkom, vračanje v blok.",
      napadalec: "Gibanje v kazenskem prostoru, zadrževanje žoge, vodenje pritiska.",
    },
    ocenjevanje: "zacetek",
  },
  {
    id: "jesenski-del",
    ime: "Jesenski del prvenstva",
    cas: "avgust – november",
    trajanje: "12–14 tednov",
    cilji: [
      "Stabilizacija igre v 1-4-3-3 na tekmah.",
      "Individualni razvoj po pozicijah (pozicijski blok enkrat tedensko).",
      "Spremljanje minutaže in obremenitve.",
    ],
    taktika: [
      "Mesečne teme: september – gradnja, oktober – napad in zadnja tretjina, november – prehodi.",
      "Prekinitve (kotni udarci, prosti streli) v napadu in obrambi.",
      "Analiza tekme z videom (2–3 izseki na teden).",
    ],
    fizicno: [
      "Vzdrževanje aerobne kapacitete z igralnimi oblikami.",
      "Hitrost in agilnost 1× tedensko (spočiti igralci).",
      "Moč z lastno težo 2× tedensko po 15–20 min.",
    ],
    poPozicijah: {
      vratar: "Odločanje ven/ostani, predložki v gneči, dolga podaja pod pritiskom.",
      "bocni-branilec": "Timing preklopa, predložek iz teka, pokrivanje zadnje palice.",
      "centralni-branilec": "Igra z glavo, obramba kazenskega prostora, vodenje z žogo naprej.",
      "zadnji-vezni": "Zaščita obrambe, menjava strani igre, ritem igre.",
      "vezni-osmica": "Vstop v kazenski prostor iz drugega vala, protipritisk.",
      "ofenzivni-vezni": "Podaja v globino, kombinacije s 9 in krilom, strel z roba.",
      krilo: "Preigravanje v obe smeri, zadnja palica, učinek (goli + asistence).",
      napadalec: "Zaključek z enim dotikom, teki za linijo, pritisk na CB.",
    },
  },
  {
    id: "zimski-odmor",
    ime: "Zimski odmor in zimske priprave",
    cas: "december – februar",
    trajanje: "2 tedna odmora + 6–8 tednov priprav",
    cilji: [
      "Aktivni počitek, nato ponovna izgradnja osnove.",
      "Zimska ocena igralcev in individualni razgovori.",
      "Nadgradnja: igralci preizkusijo tudi drugo pozicijo.",
    ],
    taktika: [
      "Ponovitev principov gradnje in pritiska.",
      "Nadgradnja: alternativna gradnja (bočni v notranjost, trojka zadaj).",
      "Igra proti različnim sistemom nasprotnika (1-4-4-2, 1-3-5-2).",
    ],
    fizicno: [
      "Moč in stabilnost (v dvorani ali na umetni travi).",
      "Koordinacija in tehnika teka.",
      "Postopen dvig intenzivnosti pred začetkom prvenstva.",
    ],
    poPozicijah: {
      vratar: "Eksplozivnost in odrivi, ukrepanje 1 na 1, komunikacija.",
      "bocni-branilec": "Slabša noga pri predložku, vstop v notranjost (invertirani bočni).",
      "centralni-branilec": "Moč v dvoboju, dolga podaja, organizacija prekinitev.",
      "zadnji-vezni": "Igra z obema nogama, taktični prekršek, vodenje sredine.",
      "vezni-osmica": "Strel z razdalje, aerobna moč, pomoč bočnemu v obrambi.",
      "ofenzivni-vezni": "Igra v tesnem prostoru, delo v obrambi (pritisk na šestico).",
      krilo: "Hitrost (kratki šprinti), zaključek s slabšo nogo, predložek po tleh.",
      napadalec: "Igra s hrbtom proti golu, igra z glavo, eksplozivnost.",
    },
    ocenjevanje: "zima",
  },
  {
    id: "spomladanski-del",
    ime: "Spomladanski del prvenstva",
    cas: "marec – junij",
    trajanje: "12–14 tednov",
    cilji: [
      "Nadgradnja igre in več samostojnih odločitev igralcev.",
      "Razvoj vodij na igrišču (vratar, CB, šestica, 9).",
      "Končna ocena igralcev in priporočila za naslednjo sezono.",
    ],
    taktika: [
      "Prilagajanje načrta igre glede na nasprotnika.",
      "Visoki pritisk in hitri prehodi v napad.",
      "Upravljanje rezultata (vodstvo / zaostanek).",
    ],
    fizicno: [
      "Hitrost in ponavljajoči se šprinti.",
      "Vzdrževanje moči.",
      "Regeneracija med tekmami (spanje, prehrana, raztezanje).",
    ],
    poPozicijah: {
      vratar: "Hitro nadaljevanje igre (izmet, izbijanje) za protinapad.",
      "bocni-branilec": "Ponavljajoči šprinti, kakovost zadnje podaje pod utrujenostjo.",
      "centralni-branilec": "Odločitev izstop / ostani, vodenje linije pri visokem pritisku.",
      "zadnji-vezni": "Hitre odločitve z 1–2 dotikoma, vodenje pritiska ekipe.",
      "vezni-osmica": "Odločanje v zadnjih 15 minutah, prehodi v obe smeri.",
      "ofenzivni-vezni": "Ključni igralec v protinapadu, ustvarjanje priložnosti.",
      krilo: "Teki v globino v prehodu, delo v obrambi do konca tekme.",
      napadalec: "Zaključek pod pritiskom, gibanje proti nizkemu bloku.",
    },
    ocenjevanje: "konec",
  },
  {
    id: "prehodno",
    ime: "Prehodno obdobje",
    cas: "junij – julij",
    trajanje: "3–4 tedne",
    cilji: [
      "Počitek in regeneracija.",
      "Individualni načrt za poletje (na podlagi končne ocene).",
      "Druge športne aktivnosti za splošno gibalno razvitost.",
    ],
    taktika: [
      "Ni organiziranega taktičnega dela.",
      "Igralci si ogledajo tekme na svoji poziciji (opazovalne naloge).",
    ],
    fizicno: [
      "Lahek aerobni tek, kolo, plavanje.",
      "Preventivne vaje (trup, gibljivost) 2× tedensko.",
    ],
    poPozicijah: {
      vratar: "Lahka koordinacija in reakcija, žoga ob steni.",
      "bocni-branilec": "Individualni predložki z obeh nog.",
      "centralni-branilec": "Dolge podaje ob steni, igra z glavo.",
      "zadnji-vezni": "Žongliranje in sprejemi z obema nogama.",
      "vezni-osmica": "Lahek tek in streli na gol.",
      "ofenzivni-vezni": "Tehnika v tesnem prostoru, streli.",
      krilo: "Vodenje in preigravanje z obema nogama.",
      napadalec: "Zaključki z obeh nog, streli z enim dotikom.",
    },
  },
];

// Primer tedenskega mikrocikla v tekmovalnem obdobju (tekma v soboto).
export const MIKROCIKEL = [
  { dan: "Ponedeljek", vsebina: "Prost dan ali regeneracija (igralci, ki so igrali veliko minut)." },
  { dan: "Torek", vsebina: "Tehnika + pozicijski blok: vratarji, branilci, vezni, napadalci v ločenih skupinah (30 min), nato igralne oblike." },
  { dan: "Sreda", vsebina: "Najvišja intenzivnost: ekipna taktika 1-4-3-3 (tema tedna), igra na večjem prostoru." },
  { dan: "Četrtek", vsebina: "Hitrost in moč (spočiti), zaključek, prekinitve." },
  { dan: "Petek", vsebina: "Aktivacija: kratki rondi, postavitev za tekmo, prekinitve. Kratek trening." },
  { dan: "Sobota", vsebina: "Tekma." },
  { dan: "Nedelja", vsebina: "Prost dan." },
];
