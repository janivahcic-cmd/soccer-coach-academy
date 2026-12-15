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
  { dan: "MD+1", kdo: "Igrali < 30 min ali niso igrali", kaj: "Nadomestni trening 45–60 min: igra v manjših prostorih (npr. 6 proti 6 v dveh prostorih), 2–3 visoki teki, RPE 6–7." },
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
