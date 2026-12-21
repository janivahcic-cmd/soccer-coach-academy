// Vzorec tekmovalnega tedna (od 15. 3. 2027): vsebine dni iz trenerjevega tedenskega programa, razporejene na naš
// dejanski urnik (torek MD-4 70 min, sreda MD-3 75 min, petek MD-1 60 min, sobota tekma; ponedeljek in četrtek brez
// treninga). Za vsak dan: postajni krog P1–P4 v glavnem delu, merilo za vsak del in različica za 18–22 igralcev.
// Lastne besede; brez imen igralcev.

export type DelDneva = { del: string; min: number; kaj: string; merilo: string };
export type DanTedna = {
  id: string;
  dan: string;
  md: string;
  trajanje: number;
  tema: string;
  postaje?: string[];
  deli: DelDneva[];
  manjsa?: string;
  pozor?: string;
};

export const TEKMOVALNI_TEDEN: DanTedna[] = [
  {
    id: "tor",
    dan: "Torek",
    md: "MD-4",
    trajanje: 70,
    tema: "Gradnja napada + individualna kakovost (prvi dotik, odprto telo, 1 proti 1 in 2 proti 1)",
    postaje: [
      "P1 Vratar + 2 centralna proti 1: širina do roba kazenskega prostora",
      "P2 Privabi pritisk 4 proti 2: počakaj, da napadalec stopi, nato mimo",
      "P3 Najdi 6: 5 proti 3, 6 v senci za napadalcem",
      "P4 1 proti 1 → 2 proti 1 na mali gol z vratarjem (8 s do strela)",
    ],
    deli: [
      { del: "Ogrevanje + preventivni program", min: 10, kaj: "Rondo 5 proti 2 v 4 skupinah, vmes doskoki, nordijski upogib, kopenhagenska opora", merilo: "8 zaporednih podaj; po podaji vedno premik" },
      { del: "Moč (vzdrževanje)", min: 12, kaj: "Po mezociklu (glej teden)", merilo: "Tehnika pred obremenitvijo – brez bolečine" },
      { del: "Postajni krog P1–P4", min: 20, kaj: "4 skupine po 7, menjava na 5 min, vratarji na P1 in P4", merilo: "P2/P3: prehod linije v 5 od 10 napadov; P4: 4 od 10 uspešnih 2 proti 1" },
      { del: "Igralna oblika gradnje", min: 20, kaj: "Vratar + 6 proti 5 na polovici: točka za podajo 6 ali 8 v odprto telo in prehod v cono; po odvzemu napad na mali gol", merilo: "5 prehodov linije na 3 min" },
      { del: "Iztek + sRPE", min: 4, kaj: "Eno vprašanje: »Kje je bil tretji igralec?«", merilo: "Igralci opišejo vzorec 1 → 4 → 6 → 8" },
      { del: "Na tekmi preverimo", min: 4, kaj: "Kratek pogled na tekmo prejšnjega tedna (2 posnetka)", merilo: "1 dobro + 1 za popraviti" },
    ],
    manjsa: "3 skupine po 6–7, 3 postaje (P3 in P4 združeni: 5 proti 3 s strelom na mali gol); igralna oblika vratar + 5 proti 4.",
    pozor: "1 proti 1 in drsni start le od strani; P4 je najbolj intenzivna postaja – menjava vratarjev na 2 min.",
  },
  {
    id: "sre",
    dan: "Sreda",
    md: "MD-3",
    trajanje: 75,
    tema: "Napredovanje in priložnosti: medprostori, kombinacije na boku, vtek za linijo, povratna podaja, zaključek",
    postaje: [
      "P1 Sprejem med linijama 3 proti 2 z obratom",
      "P2 Kombinacija na boku: bočni – krilo – 8 (prekrivanje ali polprostor)",
      "P3 Vtek za linijo: podaja v korak, ko ima podajalec glavo gor",
      "P4 Povratna podaja z roba + zaključek na gol z vratarjem",
    ],
    deli: [
      { del: "Ogrevanje z žogo", min: 12, kaj: "Podaja – vtek – povratna v parih + 3 × 15 m pospešek", merilo: "Vse skupine končajo v času, brez ustavljanja" },
      { del: "Postajni krog P1–P4", min: 20, kaj: "4 skupine po 7, menjava na 5 min", merilo: "P1: obrat v 5 od 10; P2: 7 od 10 pravilnih kombinacij; P4: 6 kakovostnih zaključkov od 10" },
      { del: "Igralna oblika v zadnji tretjini", min: 20, kaj: "6 proti 4 + vratar: gol po povratni podaji = 2; 10 s za zaključek", merilo: "3 zaključki iz kazenskega prostora na 3 min" },
      { del: "Igra v strukturi tekme", min: 18, kaj: "Gol po kombinaciji na boku = 2; krilo drži širino do trenutka vteka", merilo: "4 kakovostne priložnosti na ekipo" },
      { del: "Iztek", min: 5, kaj: "»Kateri gol je bil najboljši in zakaj?« – igralci določijo 1 cilj za petek", merilo: "Vsak napadalec pove 1 izboljšavo" },
    ],
    manjsa: "3 skupine, 3 postaje (P3 + P4 skupaj); igralna oblika 5 proti 3 + vratar; igra 8 + V proti 8 + V.",
  },
  {
    id: "cet",
    dan: "Četrtek",
    md: "MD-2",
    trajanje: 0,
    tema: "Brez treninga: regeneracija doma in razvojni pogovori",
    deli: [
      { del: "Lahko gibanje (doma, neobvezno)", min: 10, kaj: "Lahek tek ali kolo, pogovorna hitrost", merilo: "Brez zadihanosti" },
      { del: "Mobilnost", min: 15, kaj: "Kolki, gležnji, prsni del hrbtenice", merilo: "Brez bolečine" },
      { del: "Valjanje in raztezanje", min: 10, kaj: "Stegna, meča, zadnjica", merilo: "—" },
      { del: "Video (trener)", min: 15, kaj: "3 dobre + 2 učni situaciji s tekme za sredin ali petkov pogovor", merilo: "Izbrani posnetki pred petkom" },
      { del: "Razvojni pogovori", min: 15, kaj: "2–3 igralci na teden (IDP: cilj, dokaz, naslednji korak) – vsak pride na vrsto v 10 tednih", merilo: "Zapis v IDP isti dan" },
    ],
  },
  {
    id: "pet",
    dan: "Petek",
    md: "MD-1",
    trajanje: 60,
    tema: "Priprava na tekmo: prehodi, standardne situacije, organizacija linij – nizek volumen",
    postaje: [
      "P1 Po izgubi 5 s: prvi napade, drugi zapre linijo",
      "P2 Po osvojitvi: prvi pogled naprej – protinapad ali umiritev",
      "P3 Standardne situacije: vsak vzorec 3 × s kartico vlog",
      "P4 Organizacija linij 1-4-3-3 brez žoge (razdalje)",
    ],
    deli: [
      { del: "Aktivacija + reakcijski šprinti", min: 12, kaj: "Rondo z reakcijo: po izgubi 5 s pritiska; 6–8 šprintov 5–10 m s popolnim odmorom", merilo: "Osvojitev v 5 s v polovici primerov" },
      { del: "Postajni krog P1–P4", min: 20, kaj: "4 skupine po 7, menjava na 5 min, nizka intenzivnost (P1 in P2 brez kontakta)", merilo: "P3: vsak igralec pozna svojo vlogo (vprašaj 3 naključne); P4: razdalja med linijami ≤ 12 m" },
      { del: "Kratka igra", min: 15, kaj: "Rezervisti igrajo način nasprotnika (2 × 5 min); scenarij rezultata (vodimo / zaostajamo)", merilo: "Ekipa ohrani obliko – razdalja med linijami ≤ 12 m" },
      { del: "Plan za tekmo", min: 8, kaj: "Postava in največ 3 naloge na tabli; kapetan jih ponovi", merilo: "Vsi poznajo 3 naloge" },
      { del: "Iztek", min: 5, kaj: "Raztezanje, dogovor o zboru", merilo: "—" },
    ],
    manjsa: "Postaje P1 + P2 skupaj (prehodi), P3 in P4 ločeno; kratka igra 7 proti 7.",
    pozor: "Dan pred tekmo: brez dolgih serij igre 8 proti 8, brez skokov in kontakta v prehodih.",
  },
];

export const PRILAGODITEV_TEDNA: { kdaj: string; kaj: string }[] = [
  { kdaj: "Tekma v soboto (običajno)", kaj: "Torek MD-4, sreda MD-3, četrtek prost, petek MD-1." },
  { kdaj: "Tekma v nedeljo", kaj: "Četrtek prost; petek kot MD-2 (krajši postajni krog brez P4), sobota ni treninga – ali kratka aktivacija, če je urnik kluba drugačen." },
  { kdaj: "Tekma med tednom (sreda)", kaj: "Torek = MD-1 (petkov program), četrtek prost, petek MD-2 nizka intenzivnost; sobota tekma." },
  { kdaj: "Po tekmi", kaj: "Igralci z > 60 min: naslednji dan regeneracija; ostali: dodatna igralna oblika na torkovem treningu." },
];

export const POPRAVKI_TEDNA = [
  "Igra 11 proti 11 na 65 × 30 m pri 31 igralcih ni izvedljiva (premalo prostora za širino 1-4-3-3, 9 igralcev ob strani) – v tekmovalnem delu igramo na večjem prostoru po načrtu tedna, sicer 9 + V proti 9 + V.",
  "Ponedeljek nima treninga – vsebine ponedeljka (prvi dotik, odprto telo, 1 proti 1 in 2 proti 1) so v torkovem postajnem krogu (P4) in v ogrevanju.",
  "Petek je dan pred tekmo: 90 minut in 5 serij igre 8 proti 8 je preveč – petek ostane 60 min z nizko intenzivnostjo.",
  "Profil igralca in izvoz vodimo samo po številki dresa (mesečni profil v Razvoju igralcev), ne z imeni.",
];
