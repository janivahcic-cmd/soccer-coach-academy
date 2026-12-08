// Arhiv preteklih treningov (avg.–okt. 2026) iz trenerjeve mape na Drive in knjižnica vaj iz njih.
// Povzetki so napisani na novo (lastne besede), brez imen igralcev in brez virov iz literature.
// Povezava kaže na zadnjo različico PDF-ja za posamezen dan; datoteke ostanejo v izvirnih mapah.

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export type ArhivTrening = {
  datum: string; // ISO
  dan: string;
  kraj: string;
  trajanje: number;
  tema: string;
  oznaka?: string; // MD-1, teden 1 …
  deli: [string, number][]; // vsebina, minute
  pdf: string;
  dodatni?: { oznaka: string; href: string }[];
};

export const ARHIV_PROGRAMI: { oznaka: string; href: string }[] = [
  { oznaka: "Celostni predsezonski program 2026-27", href: drive("13H6UgY4fmA4NJpipeGJgVOlMeZN4tp3T") },
  { oznaka: "Predsezona 2026 – končna", href: drive("1S1ekMObPlxkT9hfTfbxbjmZflHKXSIw3") },
  { oznaka: "Tekmovalna sezona 2026-27 – končna", href: drive("1y6v_v0XdaprTNpocKdMS2IGMa_ehfN6p") },
  { oznaka: "Tekmovalni del – okvir", href: drive("1BK4-0MQR6Hj9L8x8jdP624LUS19bT_kp") },
  { oznaka: "Stopnjevanje zahtevnosti", href: drive("1Cdnbp2XB09eSGNn8yKoM-BhI4oOOu3fa") },
  { oznaka: "Obramba – postopni program", href: drive("1Rg_V0O0GufWzWPsbEERTlt_o721dfCGF") },
  { oznaka: "Oktober 2026 – treningi in tekme", href: drive("181OhNYItiIboWU4D5CqGzjnTYB9QgSA_") },
  { oznaka: "Mapa: treningi po tednih", href: "https://drive.google.com/drive/folders/13dDbGKj_4ukTBj85_OddWiBEtNHAQ6Au" },
];

export const arhivTreningov: ArhivTrening[] = [
  {
    datum: "2026-08-03", dan: "pon", kraj: "MU", trajanje: 90, oznaka: "predsezona, 1. trening",
    tema: "Aerobna baza z žogo",
    deli: [["Nagovor – tri pravila ekipe", 5], ["Aktivacija z žogo na barvne signale + preventiva (izpadni z zasukom, nordijske, primikalke)", 15], ["Rondo 8v4 20×20, podaja skozi sredino šteje dvojno", 12], ["Vzdržljivostni krog s 4 postajami z žogo (sprejem, slalom, podaja + šprint 15 m)", 18], ["Pozicijska igra 6v6+2 40×35, 10 podaj = točka, 5 s pritiska po izgubi", 18], ["Igra 7v7 50×40", 15], ["Iztek, krog, RPE", 7]],
    pdf: drive("1ZGSfttESImZHUc9I58MIgzr0HLruNWW_"),
  },
  {
    datum: "2026-08-05", dan: "sre", kraj: "VU", trajanje: 90, oznaka: "teden 1, vročina",
    tema: "Poteza, odkrivanje, 1v1, 3v3",
    deli: [["Atletsko ogrevanje + preventiva", 12], ["Ball mastery – podplat ter notranji/zunanji del stopala", 15], ["Poteza v koridorjih + odkrivanje in sprejem z obratom", 25], ["1v1 z vodenjem skozi troje vratc", 15], ["Igra 3v3 + vratar: velika vrata proti dvema malima", 18], ["Iztek", 5]],
    pdf: drive("1Uk1J_lvyppnJBV9XqsYhAZ_n4rAjKvqA"),
  },
  {
    datum: "2026-08-06", dan: "čet", kraj: "½ MU", trajanje: 90, oznaka: "teden 1",
    tema: "Varanje – brez nasprotnika, z njim, v igri",
    deli: [["Atletsko ogrevanje brez poskokov", 10], ["Ball mastery – obrati in žongliranje", 14], ["Dvojna poteza → varanje pred stožcem → izbira strani na trenerjev korak", 22], ["1v1 na dvoje malih vrat", 14], ["Igra 2v2 na 4 mala vrata v vogalih", 18], ["Iztek", 6]],
    pdf: drive("1FXY98N5xALuQyoY5Mjm_h8B87J3D2f4k"),
  },
  {
    datum: "2026-08-07", dan: "pet", kraj: "VU", trajanje: 90, oznaka: "konec tedna 1",
    tema: "Od poteze do zadetka + meritev žongliranja",
    deli: [["Atletsko ogrevanje", 10], ["Hitrostni koridor s petimi vratci in potezo pred vsakimi", 10], ["Meritev žongliranja (3 poskusi)", 12], ["Zaključki s strani + 1v1 z vratarjem z 20 m", 22], ["1v1 čez linijo, branilec usmerja v slabšo nogo", 13], ["Igra 3v3 + vratar z bočnima koridorjema", 18]],
    pdf: drive("18AfB8wuQ3ToKv92MPp-9zT9OWidNWzwu"),
  },
  {
    datum: "2026-08-10", dan: "pon", kraj: "½ MU", trajanje: 90, oznaka: "teden 2",
    tema: "Moč + par v vzporedni postavitvi",
    deli: [["Atletsko ogrevanje", 10], ["Krožna vadba moči, 8 postaj 60/45 s", 14], ["Par vzporedno: menjava mest po podaji v prostor / v noge", 26], ["Obramba v paru – oblika L, prevzemanje in varovanje", 16], ["Igra 3v3 + vratar, zadetek po menjavi mest dvojno", 19], ["Iztek", 5]],
    pdf: drive("1uSp6L_bE0DbHgh61qbyOLaS767fxPXle"),
  },
  {
    datum: "2026-08-11", dan: "tor", kraj: "½ VU", trajanje: 75, oznaka: "MD-1",
    tema: "Čist dotik in zaključek",
    deli: [["Ogrevanje s štarti iz 4 položajev", 12], ["Stabilizacija MD-1", 6], ["Tehnika v parih: po tleh, iz zraka, stegno, prsi, glava, dolge podaje", 18], ["Posest 5v5 + 2 jokerja zunaj", 18], ["Zaključki preko boka in skozi sredino", 15], ["Iztek + sestanek za tekmo", 6]],
    pdf: drive("168EoTPmcAfTv270UR4zCpNYhFWllaBtQ"),
  },
  {
    datum: "2026-08-13", dan: "čet", kraj: "MU", trajanje: 75, oznaka: "MD+1",
    tema: "Par poševno naprej, dvojna podaja",
    deli: [["Ogrevanje + regeneracija", 12], ["Ball mastery počasi", 12], ["Par poševno: dvojna podaja brez/z menjavo mest, vtek za hrbet", 24], ["Igra 3v3 + vratar, zmeren utrip, brez drsečih in zračnih dvobojev", 20], ["Iztek + pogovor o tekmi", 7]],
    pdf: drive("195Y2WS7mlNottBMOJNPgcvuuExOvdGya"),
  },
  {
    datum: "2026-08-14", dan: "pet", kraj: "MU", trajanje: 90, oznaka: "MD+2",
    tema: "Par navpično – povratna podaja in globina",
    deli: [["Atletsko ogrevanje", 10], ["Eksploziven blok: nizke ovire + pospešek, štarti iz različnih položajev", 14], ["Par navpično: podaja v globino, povratna + sprejem poševno naprej", 32], ["Obramba v paru – oblika U", 16], ["Igra 3v3 + vratar, zadetek po povratni + globinski dvojno", 19], ["Iztek + pregled tedna", 5]],
    pdf: drive("1qmCXGZuKzmB1KfabXltcNiUClA1WSh1K"),
  },
  {
    datum: "2026-08-27", dan: "čet", kraj: "½ VU", trajanje: 90, oznaka: "vrh tedna",
    tema: "Ponudba pri visokem tempu – podaja v gibanje",
    deli: [["Trije rondi 5v2 + dinamika", 8], ["Krog moči v parih 45/30 s", 10], ["Trojke (branilec–vezni–napadalec) proti 2 branilcema na dvoje vratc", 18], ["Posest 5v5 + 2 jokerja, podaja stoječemu ne šteje", 18], ["Igra 8v8 z vratarjema, stopnjevanje pravil", 28], ["Iztek + zapis", 8]],
    pdf: drive("1tgm75cytBNRtzjO1aJ-zMvxhGHDywYFA"),
  },
  {
    datum: "2026-09-04", dan: "pet", kraj: "VU", trajanje: 60, oznaka: "MD-1, ~30 igralcev",
    tema: "Posest, izbijanja, prevzemanja, zaključki",
    deli: [["Ogrevanje + rondo 6v2 v 4 kvadratih", 10], ["Stabilizacija MD-1", 5], ["Kvadrati 6v2 s prehodom v sosednji kvadrat", 14], ["Dve postaji: izbijanje visokih žog / prevzem iz zraka v trojkah", 14], ["Dve igri 7v7, točka po drugi žogi ali prevzemu", 12], ["Iztek + naloga za tekmo", 5]],
    pdf: drive("1Ilf5iw84NSalXHYu98Bm44HjXYMfGADy"),
    dodatni: [{ oznaka: "enostavna postavitev", href: drive("1tC14Xf-SeNMWHFDuGHxyr2VhbueXMWTq") }],
  },
  {
    datum: "2026-09-08", dan: "tor", kraj: "½ VU", trajanje: 60, oznaka: "MD-1, ~30 igralcev",
    tema: "Rondo, igralne oblike, zaključki, prekinitve",
    deli: [["Pet rondov 5v1 + dinamika + štarti", 16], ["Stabilizacija MD-1", 4], ["Igralne oblike 7v7 na dvoje vratc, takojšen pritisk po izgubi", 16], ["Zaključki: podaja v globino / predložek po tleh", 12], ["Prekinitve v hoji: koti in avt", 8], ["Iztek + sestanek", 4]],
    pdf: drive("1Sfpo67iEWoHY7aFNiRM5963Y_bPv5kOM"),
    dodatni: [{ oznaka: "različica za 30 igralcev", href: drive("1QmIaY2BBTGJf8o4ELHwnHPs6HTFLTXn2") }],
  },
  {
    datum: "2026-09-14", dan: "pon", kraj: "MU", trajanje: 90, oznaka: "skupina B, MD-5",
    tema: "Podaja in prvi dotik pod časovnim pritiskom",
    deli: [["Osmerokotnik: vodenje skozi sredino, podaja in sledenje, dvojna podaja", 14], ["Trikotnik z odkritjem pred lutko, en in dva dotika", 16], ["Usklajenost gibanja okoli lutk, nato s pasivnim pritiskom", 22], ["Igra 7v7 na 4 mala vrata", 28], ["Iztek", 10]],
    pdf: drive("1J0HpSWtX3ozLQltkepQmZ6sqikM2dyCB"),
  },
  {
    datum: "2026-09-15", dan: "tor", kraj: "MU", trajanje: 60, oznaka: "skupina A, MD-4",
    tema: "Hitrost in globina",
    deli: [["Kanal: hitre noge, servis, šprint 10 m", 10], ["Poligon hitrosti s 4 postajami", 12], ["Prebijanje linij od konca do konca s tretjim igralcem", 22], ["Igra 4v4+2 z globinskima conama", 13]],
    pdf: drive("1tTT2Gfjv96WTZMV-uhmkSBp4yJzRPLi9"),
  },
  {
    datum: "2026-09-18", dan: "pet", kraj: "½ VU", trajanje: 60, oznaka: "MD-1",
    tema: "Odločnost pred golom",
    deli: [["Vodenje, rondo 5v2, stabilizacija, pospeški", 10], ["Igra 6v4 + vratar na en gol, točke po načinu zaključka, protinapad na mini gola", 18], ["Zaključki v treh skupinah (sredina, levi, desni bok)", 14], ["Prekinitve: koti v napadu in obrambi", 10], ["Pogovor o sistemih + iztek", 8]],
    pdf: drive("1NrspiTTiUrhTslaD56jf37Te_PbO0lb7"),
  },
  {
    datum: "2026-10-01", dan: "čet", kraj: "MU", trajanje: 90, oznaka: "MD-2, skupaj z U-17",
    tema: "Posest, hitra odločitev pri zaključku, prehod",
    deli: [["Rondo 4v2 v 6 kvadratih", 12], ["Opori + reakcijski šprint + poskok", 10], ["Posest 8v8 + 2 vratarja jokerja", 18], ["Zaključki 2v1 + vratar, branilec po osvojitvi skozi vratca", 16], ["Igra 8+V proti 8 na dvoje vratc", 27], ["Iztek", 7]],
    pdf: drive("1lf7PWwbNT8LoE4e3lgCJBeT_okYFZxJP"),
  },
  {
    datum: "2026-10-05", dan: "pon", kraj: "zunaj + ½ VU", trajanje: 75, oznaka: "skupina A, pred turnirjem",
    tema: "Prehod v obrambo – reakcija v 5 s",
    deli: [["Ogrevanje zunaj + stabilizacija z žogo", 15], ["Rondo treh ekip v dveh conah + šprinti", 14], ["Prehodni rondo 4v2 → pritisk 5 s → 6v4", 18], ["Igra 8v8 + vratar, hiter začetek in osvojitev v 5 s", 22], ["Iztek", 6]],
    pdf: drive("1Y-NKYNljJcagZKbfO23uX5lWlcv6heE3"),
  },
  {
    datum: "2026-10-05", dan: "pon", kraj: "MU", trajanje: 75, oznaka: "skupina B",
    tema: "Podaja in sprejem po tleh in iz zraka, igra z glavo",
    deli: [["Tek, abeceda, obrat na klic, moč v 2 krogih", 23], ["Dinamična tehnika v kvadratu: podaj in sledi", 15], ["Tehnika v parih: po tleh, iz zraka, stegno, prsi, glava", 17], ["Igra 6v6 + vratar: prvi dotik iz zraka", 15], ["Iztek", 5]],
    pdf: drive("1R6yUif5b0E-rLk7Yjq7LDXeXptzAz-Jk"),
  },
  {
    datum: "2026-10-06", dan: "tor", kraj: "zunaj ½", trajanje: 75, oznaka: "skupina A, pred turnirjem",
    tema: "Branjenje in izbijanje",
    deli: [["Abeceda, obrat + šprint, štafeta, udarci iz zraka, eksplozivna moč", 23], ["Branjenje 2v2 → 3v3 v kanalih", 12], ["Branjenje v kazenskem prostoru z dodajanjem branilcev", 16], ["Igra 9v8 + vratar s protinapadom na mala vrata", 18], ["Iztek", 6]],
    pdf: drive("1AWyQVsiQNGeosweye9yu5rBgxxBaxFEm"),
    dodatni: [
      { oznaka: "atletska različica", href: drive("12DtBVkWfMrcQ34bYw_0u80-CngVZ6jFG") },
      { oznaka: "različica VU", href: drive("1oJX6fpnzyYNTw_wNhPfFXoc3AHm9XO6B") },
    ],
  },
  {
    datum: "2026-10-07", dan: "sre", kraj: "MU", trajanje: 90, oznaka: "skupina A, pred turnirjem",
    tema: "Napad v globino in zaključek",
    deli: [["Vodenje v parih, gimnastika, reakcijski šprint v rombu", 18], ["Dinamična tehnika v rombu s 3 polaktivnimi branilci", 16], ["5v1 → 5v3 z zaključkom, napad ≤ 12 s", 22], ["Vodena in prosta igra 9v9 + vratar", 26], ["Iztek", 8]],
    pdf: drive("1K0jMQM_nysUj5-4WOTzP4Nvb4O1KSHMa"),
    dodatni: [{ oznaka: "turnirska različica", href: drive("1es4_jfAI5-TU4VuU4VIXUufaynG5WpFj") }],
  },
  {
    datum: "2026-10-08", dan: "čet", kraj: "MU + zunaj", trajanje: 75, oznaka: "zadnji pred turnirjem",
    tema: "Zaključki, prekinitve, hiter začetek",
    deli: [["T-postaje, koordinacija, stabilizacija", 12], ["Tek tretjega za linijo + zaključek", 14], ["Postavitev v hoji + koti v napadu in obrambi", 12], ["Igra 8v8 + vratar: hiter začetek", 16], ["Iztek + tri pravila za turnir", 15]],
    pdf: drive("1cOXNl9yDFxKwIbnCQ-EEu7TLa5UKaMz1"),
    dodatni: [{ oznaka: "zaključki in prekinitve", href: drive("1MeI0C2rUyLPSpgm6WRcYjkcDNCvOeJ1Q") }],
  },
  {
    datum: "2026-10-13", dan: "tor", kraj: "MU", trajanje: 90, oznaka: "~32 igralcev, 4 skupine",
    tema: "Tehnika v parih, dinamična tehnika, igra z jokerji",
    deli: [["Tek + vodenje", 7], ["Gimnastika, dinamika, koordinacija", 10], ["Reakcijski štarti v parih na vidni znak", 8], ["Tehnika v parih na 4 postajah (štejejo uspešne)", 24], ["Dinamična tehnika v kvadratu z ovirama", 18], ["Igra 7v7 + 2 jokerja na bokih", 18], ["Iztek", 5]],
    pdf: drive("1_l8jxD1uyplbjMKf4N68HlLb7nFaN7yc"),
  },
  {
    datum: "2026-10-23", dan: "pet", kraj: "zunaj + VU", trajanje: 75, oznaka: "MD-2",
    tema: "Izhod iz prvega pritiska, zaključki z drugo žogo, koti",
    deli: [["Ogrevanje na stezi + dinamika", 9], ["Stabilizacija + 3 pospeški", 6], ["Posest 6:3 → 5:4 v dveh poljih", 15], ["Tek tretjega za linijo + druga žoga", 17], ["Koti v napadu in obrambi", 8], ["Igra 9v9 + vratar s protinapadom na vratca", 15], ["Iztek + naloge za tekmo", 5]],
    pdf: drive("1yo9PfO6IU9KAC9sSM11shEQgnmABHzVz"),
  },
];

export type Vaja = {
  naslov: string;
  prostor: string;
  doza: string;
  opis: string;
  poudarki: string[];
  iz: string[]; // datumi arhivskih treningov
};

export type SkupinaVaj = { skupina: string; vaje: Vaja[] };

export const knjiznicaVaj: SkupinaVaj[] = [
  {
    skupina: "Ogrevanje in rondo",
    vaje: [
      {
        naslov: "Aktivacija z žogo na barvne signale",
        prostor: "30×30, vsak svojo žogo",
        doza: "5 × 45 s tehnike + signali",
        opis: "Prosto vodenje po prostoru. Trener pokaže barvo: ena pomeni obrat, druga pospešek na 8 m, tretja ustavitev in pogled gor, četrta menjavo žoge s soigralcem.",
        poudarki: ["glava gor med vodenjem", "obrat z nizkim težiščem"],
        iz: ["2026-08-03"],
      },
      {
        naslov: "Rondo 5v2 / 6v2 v več kvadratih",
        prostor: "10×10 do 12×12, 3–4 kvadrati",
        doza: "3–4 × 2–3 min, menjava branilcev na 45 s",
        opis: "Napadalci na stranicah, dva branilca v sredini. Stopnjevanje dotikov: prosto → 3 → 2 → 1. Ko branilca osvojita žogo, zamenjata tistega, ki jo je izgubil.",
        poudarki: ["telo odprto proti naslednji podaji", "podaja v nogo, ki je dlje od branilca"],
        iz: ["2026-08-27", "2026-09-04", "2026-09-08"],
      },
      {
        naslov: "Rondo treh ekip v dveh conah",
        prostor: "dve coni 20×20, vmes vrzel 3 m",
        doza: "4 × 3 min",
        opis: "V eni coni 5 proti 3. Po 10 podajah gre žoga čez vrzel v drugo cono, kamor steče del branilcev. Kdor osvoji žogo, pokliče dva soigralca; ekipa, ki je izgubila, pošlje dva v pritisk. Četrta ekipa ta čas izvaja šprinte.",
        poudarki: ["vrnitev žoge v 5 s šteje", "glasen klic ob osvojitvi"],
        iz: ["2026-10-05"],
      },
      {
        naslov: "Osmerokotnik – vodenje, podaja, sledenje",
        prostor: "30×30, krog premera ~8 m",
        doza: "2 × 5 min",
        opis: "Igralec vodi skozi sredino, poda prostemu zunanjemu in steče na njegovo mesto. Druga različica: dvojna podaja z zunanjim, nato položi žogo nazaj in menjava vlog.",
        poudarki: ["podaja v korak", "pospešek po podaji"],
        iz: ["2026-09-14"],
      },
    ],
  },
  {
    skupina: "Tehnika in ball mastery",
    vaje: [
      {
        naslov: "Ball mastery po sklopih",
        prostor: "12×12, vsak svojo žogo",
        doza: "60 s dela / 15 s odmora",
        opis: "Sklopi: podplat (tapkanje, povlek-potisk, kotaljenje vstran), notranji/zunanji del stopala (nihalo, osmica), obrati (podplat nazaj, zunanji kavelj, obrat za stojno nogo), nart (žongliranje, dvig s podplata).",
        poudarki: ["obe nogi enako", "najprej natančno, nato hitro"],
        iz: ["2026-08-05", "2026-08-06", "2026-08-13"],
      },
      {
        naslov: "Hitrostni koridor s potezami",
        prostor: "koridor 10×40, 5 vratc 1,5 m na 6 m",
        doza: "10 min",
        opis: "Vodenje skozi vratca, 2 m pred vsakimi poteza in po njih pospešek. Na vsakih vratcih drug del stopala; barva klobučka določi potezo.",
        poudarki: ["poteza blizu ovire", "eksploziven izhod"],
        iz: ["2026-08-07"],
      },
      {
        naslov: "Tehnika v parih na postajah",
        prostor: "4 postaje, pari na 12–18 m",
        doza: "4 × 5 min, štejejo uspešne ponovitve",
        opis: "A: podaja skozi vratca in prvi dotik iz linije. B: pridi po žogo in obrat čez klobuček. C: odbijanje z glavo in udarec iz zraka po metu. D: dolga podaja 18 m in sprejem v označeno cono 2×2.",
        poudarki: ["tekmovalno – štetje uspešnih", "glava največ 10 na igralca"],
        iz: ["2026-10-13", "2026-08-11", "2026-10-05"],
      },
      {
        naslov: "Dinamična tehnika v kvadratu – podaj in sledi",
        prostor: "8×8 do 12×12, igralci na ogliščih (lahko z oviro v sredini)",
        doza: "3–4 × 3–4 min",
        opis: "Podaja po stranici, igralec steče za žogo. Nadgradnje: dvojna podaja in diagonala, notranji igralec se odpre ob oviri in vrne, usmerjen prvi dotik okrog ovire, na koncu en dotik in dve žogi.",
        poudarki: ["sprejem s stopalom, ki je dlje od podajalca", "odpiranje telesa"],
        iz: ["2026-10-13", "2026-10-05"],
      },
      {
        naslov: "Dinamična tehnika v rombu s polaktivnimi branilci",
        prostor: "romb 16×12, 7 na ogliščih, 3 branilci",
        doza: "4 × 3 min",
        opis: "Kroženje žoge po rombu, branilci le zapirajo linije. Prvi dotik stran od branilca, največ dva dotika, igralec sledi svoji podaji.",
        poudarki: ["pogled čez ramo pred sprejemom"],
        iz: ["2026-10-07"],
      },
      {
        naslov: "Trikotnik z odkritjem pred lutko",
        prostor: "trikotnik s stranico 10 m, lutka, nizka ovira",
        doza: "2 × 3 min v vsako smer",
        opis: "Igralec preskoči nizko oviro, se odkrije pred lutko in sprejme. Najprej igra z enim dotikom, nato z dvema – prvi dotik mimo lutke.",
        poudarki: ["usklajenost odkritja s podajo"],
        iz: ["2026-09-14"],
      },
    ],
  },
  {
    skupina: "Moč, hitrost, preventiva",
    vaje: [
      {
        naslov: "Krožna vadba moči",
        prostor: "15×15, 8 postaj",
        doza: "60/45 s ali 45/30 s v parih",
        opis: "Enonožni poskoki čez črto, trebušnjaki, hrbtne, opora spredaj in bočno, sonožni poskoki, počepi, sklece ali vlečenje partnerja. Igralci štejejo ponovitve za kasnejšo primerjavo.",
        poudarki: ["v rasti (PHV) polovica poskokov", "kakovost pred številom"],
        iz: ["2026-08-10", "2026-08-27"],
      },
      {
        naslov: "Stabilizacija pred tekmo (MD-1/MD-2)",
        prostor: "travnati rob ali ob igrišču",
        doza: "4 × 30–40 s / 15–20 s",
        opis: "Opora na podlahteh, bočna opora, most na lopaticah (lahko enonožno), stisk žoge med koleni, enonožno ravnotežje z metom. Brez poskokov dan pred tekmo.",
        poudarki: ["kratko in mirno", "brez utrujanja"],
        iz: ["2026-08-11", "2026-09-04", "2026-10-08", "2026-10-23"],
      },
      {
        naslov: "Reakcijski štarti iz različnih položajev",
        prostor: "10–15 m, v parih",
        doza: "2 × 4 ponovitve, odmor 2–3 min",
        opis: "Štart na vidni znak iz stoje, bočno, s hrbtom, po obratu, iz sedeča. Različica: poklican beži do oglišča romba, drugi lovi.",
        poudarki: ["vidni znak namesto glasu", "polni odmori"],
        iz: ["2026-08-11", "2026-08-14", "2026-10-13", "2026-10-07"],
      },
      {
        naslov: "Poligon hitrosti",
        prostor: "15×15, 4 postaje",
        doza: "4 × 1 min / 30 s",
        opis: "Bočni koraki, nizke ovire, ostra sprememba smeri, zaključni pospešek. V drugem delu podaja tik pred gibanjem.",
        poudarki: ["nizko težišče pri zavoju"],
        iz: ["2026-09-15"],
      },
      {
        naslov: "Preventiva zadnje lože in primikalk",
        prostor: "ob igrišču",
        doza: "nordijske 2 × 4–5, primikalke 2 × 15 s na stran",
        opis: "Izpadni korak z zasukom, nihanje nog, nordijske pregibe kolena, bočna opora z dvignjeno nogo na partnerju.",
        poudarki: ["počasen spust pri nordijskih", "ne dan pred tekmo"],
        iz: ["2026-08-03", "2026-08-05"],
      },
    ],
  },
  {
    skupina: "Par in trojka (sodelovanje)",
    vaje: [
      {
        naslov: "Par v vzporedni postavitvi – menjava mest",
        prostor: "koridorji 20×14",
        doza: "~20 min, zadnjih 6 min s pasivnim branilcem",
        opis: "Dva igralca vzporedno. Po podaji naravnost v prostor ali poševno v noge zamenjata mesti. Signal za podajo je gibanje soigralca, ne klic.",
        poudarki: ["podaja v pravo nogo", "menjava takoj po podaji"],
        iz: ["2026-08-10"],
      },
      {
        naslov: "Par poševno – dvojna podaja",
        prostor: "koridorji 20×14",
        doza: "8 ponovitev na različico",
        opis: "A: dvojna podaja brez menjave mest. B: dvojna podaja z menjavo. C: sprejem z obratom in vtek podajalca za hrbet.",
        poudarki: ["sprememba smeri pred odkritjem"],
        iz: ["2026-08-13"],
      },
      {
        naslov: "Par navpično – povratna podaja in globina",
        prostor: "koridorji 20×14",
        doza: "~25 min",
        opis: "Podaja v loku v globino po spremembi smeri; povratna podaja, odkritje in sprejem poševno naprej; povratna podaja in vtek v globino.",
        poudarki: ["povratna z enim dotikom", "vtek ob pravem trenutku"],
        iz: ["2026-08-14"],
      },
      {
        naslov: "Trojke proti dvema branilcema",
        prostor: "polja 20×18, dvoje vratc 2 m",
        doza: "3 × 4 min / 60 s + finale",
        opis: "Branilec, vezni in napadalec morajo v 12 s priti skozi ena od vratc proti dvema polaktivnima branilcema.",
        poudarki: ["podaja v gibanje, ne v noge, ki stojijo"],
        iz: ["2026-08-27"],
      },
      {
        naslov: "Tek tretjega za linijo + zaključek (+ druga žoga)",
        prostor: "polovica igrišča, lutki na 12 m od gola",
        doza: "2 × 6–7 min, akcija vsakih 15 s",
        opis: "A poda B, ki pride naproti od lutke; B iz prve odigra C; A takoj steče za lutke, C ga zaigra v globino, A zaključi v največ dveh dotikih. Ob strelu trener poda drugo žogo na 11 m za dva vtekajoča. Druga serija z branilcem.",
        poudarki: ["A štarta ob udarcu B (prepovedan položaj)", "strel, ne dribling"],
        iz: ["2026-10-08", "2026-10-23"],
      },
      {
        naslov: "Prebijanje linij od konca do konca",
        prostor: "30×20, ob krajših stranicah coni 5 m",
        doza: "2 × 8 min zrcalno",
        opis: "Postavitev po pozicijah: dvojna podaja, spuščeni igralec položi nazaj, tretji igralec pošlje žogo v globinsko cono.",
        poudarki: ["tretji igralec že gleda naprej"],
        iz: ["2026-09-15"],
      },
    ],
  },
  {
    skupina: "1v1 in obramba",
    vaje: [
      {
        naslov: "Poteza → varanje → izbira strani",
        prostor: "koridor 10×25",
        doza: "~20 min",
        opis: "Najprej poteza brez nasprotnika, nato varanje pred stožcem s pospeškom 8 m, na koncu trener stopi levo ali desno, ko je igralec 5 m pred njim, in ta izbere prosto stran.",
        poudarki: ["pospešek po potezi", "pogled na nasprotnikovo težo"],
        iz: ["2026-08-06", "2026-08-05"],
      },
      {
        naslov: "1v1 na vratca ali čez linijo",
        prostor: "18×14 do 20×15",
        doza: "5–6 × 45–60 s / 75 s",
        opis: "Napadalec vodi proti troje vratcem, dvoje malim vratom ali čez črto. Branilec usmerja v slabšo nogo ali stran od nevarnejšega cilja.",
        poudarki: ["poteza pred vratci", "branilec bočno, ne čelno"],
        iz: ["2026-08-05", "2026-08-06", "2026-08-07"],
      },
      {
        naslov: "Obramba v paru – oblika L / U",
        prostor: "stranice 12 m, 3–4 podajalci",
        doza: "3–4 × 45 s",
        opis: "Podajalci si žogo podajajo (lahko z roko). Bližji branilec gre na žogo, drugi varuje diagonalno 6 m za njim; ob preigravanju zamenjata vlogi.",
        poudarki: ["varovanje pod kotom 45°", "klic IMAM / VARUJEM"],
        iz: ["2026-08-10", "2026-08-14"],
      },
      {
        naslov: "Branjenje 2v2 → 3v3 v kanalih",
        prostor: "kanali 14×20 z vratci",
        doza: "akcija ≤ 8 s, ~12 min",
        opis: "Pristop v loku, ustavitev 1–1,5 m pred napadalcem, soigralec varuje 2–3 m zadaj. Nato dodamo tretjega na vsaki strani.",
        poudarki: ["ne skoči na žogo", "drsni start samo s strani"],
        iz: ["2026-10-06"],
      },
      {
        naslov: "Branjenje v kazenskem prostoru",
        prostor: "16 m z vrati",
        doza: "stopnje A/B/C, ~16 min",
        opis: "Štirje napadalci proti dvema branilcema, nato dodajamo branilce. Izhod na napadalca s hrbtom, premik na stran žoge, obrambne točke ob predložku, izbijanje stran od sredine in skupni dvig linije za 5 m.",
        poudarki: ["izbij v stran, ne v sredino", "vratar ena beseda"],
        iz: ["2026-10-06"],
      },
      {
        naslov: "Izbijanje visokih žog + prevzem iz zraka",
        prostor: "dve postaji",
        doza: "2 × 7 min, glava ≤ 8 na igralca",
        opis: "Postaja 1: štirje branilci in vratar izbijajo servirane visoke žoge v bok, sledi boj za drugo žogo. Postaja 2: v trojkah prevzem z nogo, prsmi ali glavo, obrat in podaja v mala vrata.",
        poudarki: ["omeji število udarcev z glavo"],
        iz: ["2026-09-04"],
      },
    ],
  },
  {
    skupina: "Posest in prehod",
    vaje: [
      {
        naslov: "Posest 5v5 + 2 jokerja zunaj",
        prostor: "25×25 do 32×26",
        doza: "4–5 × 2,5–3 min",
        opis: "8 podaj = točka. Nadgradnja: podaja igralcu, ki stoji, ne šteje; kasneje največ trije dotiki.",
        poudarki: ["gibanje po podaji"],
        iz: ["2026-08-11", "2026-08-27"],
      },
      {
        naslov: "Kvadrati 6v2 s prehodom",
        prostor: "4 kvadrati 12×12",
        doza: "4 × 3 min / 30 s",
        opis: "8 podaj = točka; zaporedje povratna–odložitev–globina = dve točki. Ko branilca osvojita žogo, jo podata v sosednji kvadrat.",
        poudarki: ["en dotik v zadnji seriji"],
        iz: ["2026-09-04"],
      },
      {
        naslov: "Prehodni rondo 4v2 → 6v4",
        prostor: "cona 20×20",
        doza: "~18 min",
        opis: "Branilca po osvojitvi podata ven, šest igralcev pritiska 5 s. Nato 6 proti 4 v coni; manjšina po osvojitvi v 6 s ustavi žogo na zunanji stranici za dve točki.",
        poudarki: ["najbližji takoj na žogo"],
        iz: ["2026-10-05"],
      },
      {
        naslov: "Posest 6:3 → 5:4 – izhod iz prvega pritiska",
        prostor: "dve polji 30×35, vratca na sredinski črti",
        doza: "3 × 4 min / 1 min",
        opis: "Šest igralcev v obliki zadnje linije in dveh veznih proti trem. Po 6 podajah zaključek v vratca; trojka ob osvojitvi zbira 3 podaje. V zadnjem bloku trener pokliče enega iz večine k manjšini.",
        poudarki: ["podaja med linije", "po izgubi takoj nazaj"],
        iz: ["2026-10-23"],
      },
      {
        naslov: "Pozicijska igra 6v6+2 / 8v8 + 2 jokerja",
        prostor: "35×27 do 40×35",
        doza: "3–4 × 3–4 min",
        opis: "10 (ali 8) podaj = točka, osvojitev v 5 s po izgubi = točka. Jokerji igrajo z ekipo v posesti.",
        poudarki: ["širina in globina", "5 s pritiska"],
        iz: ["2026-08-03", "2026-10-01"],
      },
    ],
  },
  {
    skupina: "Zaključki in prekinitve",
    vaje: [
      {
        naslov: "Zaključki s strani in skozi sredino",
        prostor: "polovica igrišča, velika vrata",
        doza: "≤ 40 udarcev skupaj",
        opis: "Predložek z boka za vtekajoča na bližnjo in daljšo vratnico; skozi sredino povratna podaja in strel z roba po tleh.",
        poudarki: ["vtek iz teka, ne iz stoje"],
        iz: ["2026-08-07", "2026-08-11", "2026-09-08"],
      },
      {
        naslov: "Zaključki v treh skupinah",
        prostor: "sredina + oba boka",
        doza: "3 × 3 min, strel v 4 s",
        opis: "Sredina: podaja–vrnitev–strel z 18–20 m. Boka: vodenje do črte, podaja nazaj ali predložek, vtek na obe vratnici.",
        poudarki: ["največ dva dotika"],
        iz: ["2026-09-18"],
      },
      {
        naslov: "2v1 + vratar s protinapadom",
        prostor: "pred velikimi vrati, vratca na sredini",
        doza: "2 × 7 min",
        opis: "Napadalca morata streljati v 4 s; branilec po osvojitvi vodi skozi vratca.",
        poudarki: ["hitra odločitev: podaja ali strel"],
        iz: ["2026-10-01"],
      },
      {
        naslov: "Koti v napadu in obrambi",
        prostor: "kazenski prostor",
        doza: "6 v napadu + 4 v obrambi, ~8–10 min",
        opis: "Napad: znak za prvo vratnico, za drugo vratnico z blokom in za kratki kot; en igralec na robu za odbito žogo, dva varujeta. Obramba: kombinacija cone in osebnega pokrivanja, en igralec na vrhu 16 m, eden ostane za protinapad; vratar uporablja dve dogovorjeni besedi.",
        poudarki: ["pred vsakim kotom: kdo je na drugi vratnici?"],
        iz: ["2026-09-08", "2026-09-18", "2026-10-08", "2026-10-23"],
      },
    ],
  },
  {
    skupina: "Igre",
    vaje: [
      {
        naslov: "3v3 + vratar s točkovnim pravilom",
        prostor: "40×30 do 45×35",
        doza: "4–5 × 2–4 min",
        opis: "Zadetek po izbrani kombinaciji (menjava mest, dvojna, povratna + globinska, podaja iz koridorja) šteje dvojno.",
        poudarki: ["pravilo naj se ujema s temo dneva"],
        iz: ["2026-08-05", "2026-08-07", "2026-08-10", "2026-08-13", "2026-08-14"],
      },
      {
        naslov: "7v7 na 4 mala vrata / z jokerji na bokih",
        prostor: "30×30 ali polovici 20×24",
        doza: "4 × 3,5–6 min",
        opis: "Zadetek po dvojni ali povratni podaji ali po dobljenem dvoboju šteje dvojno; jokerja na bokih igrata z enim dotikom.",
        poudarki: ["zadnji seriji ≤ 3 dotiki"],
        iz: ["2026-09-14", "2026-10-13"],
      },
      {
        naslov: "6v4 + vratar na en gol (valovi)",
        prostor: "sredinski koridor 40 m + boka",
        doza: "3 × 5 min",
        opis: "Napad ima 10 s do strela; točke glede na način zaključka, napad brez strela −1. Branilci po osvojitvi v 5 s napadajo mini gola.",
        poudarki: ["vsaka serija v drugi postavitvi"],
        iz: ["2026-09-18"],
      },
      {
        naslov: "Igra s protinapadom na vratca (8v8 / 9v9 + V)",
        prostor: "polovica velikega igrišča",
        doza: "3–4 × 3,5–6 min",
        opis: "Ena ekipa napada velika vrata, druga brani v bloku in po odvzemu v 6–8 s napada vratca na sredinski črti. Točke za hiter začetek, zadetek v 5 s po odvzemu in pravilno izbijanje z dvigom linije.",
        poudarki: ["zadnja serija brez trenerjevega glasu"],
        iz: ["2026-10-01", "2026-10-06", "2026-10-23"],
      },
      {
        naslov: "Igra 8v8 z vratarjema – stopnjevanje pravil",
        prostor: "50×40 ali 40×30",
        doza: "4–6 × 4 min",
        opis: "Serije zapored dodajajo pravila: največ trije dotiki, zadetek v 10 s po osvojitvi dvojno, zadetek v prvi minuti dvojno ali trojno, zadnja serija brez trenerja.",
        poudarki: ["žoga v igri > 58 min treninga", "malo ustavljanja"],
        iz: ["2026-08-27", "2026-10-05", "2026-10-08"],
      },
      {
        naslov: "Igra 6v6 + V – prvi dotik iz zraka",
        prostor: "40×30",
        doza: "3 × 4 min",
        opis: "Vratar začne vsako akcijo z metom po zraku; zadetek z glavo ali po sprejemu iz zraka šteje dvojno.",
        poudarki: ["glava ≤ 16 na trening"],
        iz: ["2026-10-05"],
      },
    ],
  },
];
