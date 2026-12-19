// Obremenitev tekme – kaj tekma »stane« in kako to ujamemo s 5 preprostimi podatki.
// Lastno besedilo za U-15; brez zunanjih virov in imen.

export const TEKMA_UVOD =
  "Minute povedo le, koliko časa je igralec igral – ne pa, koliko ga je tekma stala. Pri 14–15 letih isti 70 minut za enega pomeni rutino, za drugega (rast, šola, slab spanec, nova vloga) pa največjo obremenitev tedna. Zato tekmo beremo v šestih plasteh in jo primerjamo s treningi.";

export const DIMENZIJE_TEKME: { ime: string; kaj: string; znak: string }[] = [
  { ime: "Telesna", kaj: "Pretečeni metri, šprinti, skoki, dvoboji.", znak: "Težke noge, krajši koraki v zadnjih 15 minutah." },
  { ime: "Živčno-mišična", kaj: "Zaviranja, spremembe smeri, ekscentrične obremenitve.", znak: "Bolečina v stegnih/mečih 24–48 h po tekmi, slabši odriv." },
  { ime: "Presnovna", kaj: "Ponovljeni visoki napori brez polnega odmora.", znak: "Počasno vračanje po šprintih, »prazen« na koncu polčasa." },
  { ime: "Taktična", kaj: "Nova vloga, drugačen sistem, močnejši nasprotnik.", znak: "Napake pri postavljanju, kasno odločanje proti koncu." },
  { ime: "Kognitivna", kaj: "Stalno branje igre, komunikacija, odločanje pod pritiskom.", znak: "Raztresenost dan po tekmi, počasnejše učenje novega." },
  { ime: "Psihična", kaj: "Pomen tekme, starši, napake, menjava, poraz.", znak: "Slab spanec, razdražljivost, umik v skupini." },
];

export const PET_PODATKOV: { podatek: string; kdaj: string; zakaj: string }[] = [
  { podatek: "Minute", kdaj: "Takoj po tekmi (zapis v Tekme)", zakaj: "Osnova za AU in za omejitve minut po tednih." },
  { podatek: "RPE tekme (0–10)", kdaj: "~30 minut po tekmi, vsak zase", zakaj: "Pove, koliko je tekma stala prav njega. AU = minute × RPE." },
  { podatek: "Kratko počutje (1–5)", kdaj: "MD+1 zjutraj ali pred treningom", zakaj: "Spanje, utrujenost, bolečine, razpoloženje – 4 številke v 20 sekundah." },
  { podatek: "Višina enkrat na mesec", kdaj: "Prvi trening v mesecu", zakaj: "Hitra rast (> 0,5 cm/mesec) = previdnost pri skokih, šprintih in minutah." },
  { podatek: "Vloga na tekmi", kdaj: "Ob zapisu minut", zakaj: "Nova/neznana vloga ali igranje za starejše = večja taktična in psihična cena." },
];

export const PO_TEKMI: { dan: string; kdo: string; kaj: string }[] = [
  { dan: "MD+1", kdo: "Igrali ≥ 45 min", kaj: "Regeneracija 30–40 min: lahek tek, mobilnost, rondo brez pritiska, pogovor o tekmi. RPE ≤ 3." },
  { dan: "MD+1", kdo: "Igrali < 30 min ali niso igrali", kaj: "Nadomestni trening 45–60 min: igra v manjših prostorih (npr. 6 proti 6 v dveh prostorih), 2–3 visoki teki, RPE 6–7. Natančneje po gostoti: tabela Minute × gostota." },
  { dan: "MD+2", kdo: "Vsi", kaj: "Prost dan ali zelo lahko. Če počutje ≤ 2 v dveh postavkah: prost dan obvezno." },
  { dan: "MD-4 / MD-3", kdo: "Vsi", kaj: "Najbolj tekmovalni trening tedna – da tekma ni edini dan z visokim naporom." },
];

export const OPOZORILO_TEKMA_TRENING = {
  pravilo:
    "Aplikacija samodejno opozori, ko je RPE tekme vsaj 3 točke višji od povprečnega RPE igralčevih treningov v zadnjih 4 tednih (vsaj 2 treninga z RPE).",
  pomen:
    "Tekma ga stane bistveno več, kot ga treningi pripravijo – trening je prelahek ali ga je tekma zaradi vloge, pritiska ali utrujenosti izčrpala.",
  ukrepi: [
    "MD+1: samo regeneracija, preveri počutje (spanje, bolečine).",
    "Naslednji teden: MD-4/MD-3 bolj tekmovalen (manjši prostor, več dvobojev, krajši odmori).",
    "Pogovor: je bila vloga nova, tekma posebno pomembna, je bil bolan ali v šoli pod pritiskom?",
    "Če se ponovi 2× zapored: zmanjšaj minute na naslednji tekmi in preveri rast.",
  ],
};

/** Minute same ne zadoščajo: kratek vstop je lahko zelo gost. Gostota brez GPS-a. */
export const GOSTOTA_UVOD =
  "Igralec, ki vstopi za zadnjih 12 minut, ima lahko na minuto dvakrat več šprintov kot tisti, ki igra 70 minut – tekma je bila zanj kratka, a gosta. Zato po tekmi poleg minut ocenimo še gostoto. Brez GPS-a jo dobimo na dva načina: RPE igralca (»kako naporno je bilo, ko si igral«) in štetje šprintov pomočnika za igralce, ki vstopijo (poln tek > 15 m = 1).";

export const GOSTOTA_MERILO: { gostota: string; kako: string }[] = [
  { gostota: "Visoka", kako: "RPE ≥ 7 ali ≥ 3 šprinti na 10 minut igre" },
  { gostota: "Srednja", kako: "RPE 5–6 ali 1–2 šprinta na 10 minut" },
  { gostota: "Nizka", kako: "RPE ≤ 4 ali brez šprintov" },
];

export const MINUTE_GOSTOTA: { minute: string; gostota: string; md1: string }[] = [
  { minute: "≥ 60 min", gostota: "katera koli", md1: "Regeneracija 30–40 min (RPE ≤ 3)." },
  { minute: "30–59 min", gostota: "visoka", md1: "Regeneracija kot ≥ 60 min." },
  { minute: "30–59 min", gostota: "srednja / nizka", md1: "Regeneracija + 1 serija 3 × 20 m pospeškov in kratek rondo – ohrani hitrost." },
  { minute: "< 30 min", gostota: "visoka", md1: "Skrajšan nadomestni trening 30–40 min: igra v manjšem prostoru 2 × 5 min, brez dodatnih visokih tekov." },
  { minute: "< 30 min", gostota: "srednja / nizka", md1: "Nadomestni trening 45–60 min: igra 6 proti 6 v dveh prostorih, 2–3 visoki teki, RPE 6–7." },
  { minute: "0 min", gostota: "—", md1: "Polni nadomestni trening 60 min + 1 serija hitrosti (4 × 20 m leteči) – manjka mu tekmovalni napor tedna." },
];

export const GOSTOTA_OPOMBE: string[] = [
  "Ob rasti (> 0,5 cm/mesec) ali počutju ≤ 2 v dveh postavkah: vedno ena stopnja nižje.",
  "Štetje šprintov: pomočnik šteje samo igralce, ki vstopijo (2–4 na tekmo) – zadostuje list in svinčnik.",
  "Če ima isti igralec 2 tekmi zapored visoko gostoto v kratkem vstopu, mu naslednjič daj več minut – zmore več, kot igra.",
];
