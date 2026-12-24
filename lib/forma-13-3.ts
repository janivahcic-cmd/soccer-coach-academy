// Pot do vrhunske forme 13. 3. 2027 – val obremenitve, zadnji teden, kazalniki forme, nadzor in pravila.
// Dopolnilo načrta priprav (lib/priprave.ts); usklajeno s koledarjem zimske lige. Brez imen igralcev.

export const FORMA_UVOD =
  "Vrhunska forma 13. 3. pomeni: igralci so zdravi, sveži, hitrejši v odločitvah kot januarja in zmorejo ponavljati intenzivne akcije celo tekmo. Do tja vodi val obremenitve z vrhom v T5 in T7, razbremenitvijo v T6 in zmanjševanjem obremenitve v T9 – ne čim težji trening.";

export const VAL: { t: string; datumi: string; proc: number; faza: string; tekma: string }[] = [
  { t: "T1", datumi: "11.–17. 1.", proc: 60, faza: "Osnovna faza", tekma: "Zimska liga (do 45′)" },
  { t: "T2", datumi: "18.–24. 1.", proc: 75, faza: "Osnovna faza", tekma: "Interna igra – turnir 4 ekip" },
  { t: "T3", datumi: "25.–31. 1.", proc: 85, faza: "Osnovna faza (prehod)", tekma: "Zimska liga (do 60′)" },
  { t: "T4", datumi: "1.–7. 2.", proc: 95, faza: "Specialna faza", tekma: "Interna igra – turnir z visokim pritiskom" },
  { t: "T5", datumi: "8.–14. 2.", proc: 100, faza: "Specialna faza – vrhunec 1", tekma: "Zimska liga (do 70′)" },
  { t: "T6", datumi: "15.–21. 2.", proc: 70, faza: "Specialna faza – razbremenitev", tekma: "Brez tekme, prost vikend" },
  { t: "T7", datumi: "22.–28. 2.", proc: 100, faza: "Situacijska faza – vrhunec 2", tekma: "Zimska liga (do 80′)" },
  { t: "T8", datumi: "1.–7. 3.", proc: 90, faza: "Situacijska faza + testi", tekma: "Generalka 2 × 40′ (potrdi termin)" },
  { t: "T9", datumi: "8.–13. 3.", proc: 60, faza: "Brušenje forme", tekma: "PRVENSTVO 13. 3." },
];

export const PRAVILO_VALA: string[] = [
  "Po dveh težjih tednih sledi lažji. Če tekma, bolezen ali šola porušijo načrt, premakni val – izgubljene obremenitve ne nadoknaduj v enem tednu.",
  "Tedenska obremenitev (sRPE) naj ne zraste za več kot ~10–15 % glede na prejšnji teden; izjema je vrnitev s prostega tedna.",
  "V T6 volumen −30–40 %, intenzivnost ostane (kratki šprinti in igra ostanejo).",
  "V T9 volumen −40–50 % glede na T7, intenzivnost ostane – treningi 75 / 75 / 60 / 60 min; zadnja moč je v ponedeljek 8. 3. (kontrast, pol volumna).",
];

/** Zadnji teden (T9) po dnevih – dneve prilagodi dejanskemu urniku. */
export const ZADNJI_TEDEN: { dan: string; md: string; min: string; vsebina: string }[] = [
  { dan: "Pon 8. 3.", md: "T9-1", min: "75′", vsebina: "Zadnja moč: kontrast moč-hitrost (pol volumna, 34 kontaktov), zadnja linija brani predložek, igra 7v7 kratke serije." },
  { dan: "Tor 9. 3.", md: "prosto", min: "—", vsebina: "Prosto (obnova po moči). Pregled počutja in bolečin." },
  { dan: "Sre 10. 3.", md: "T9-2 · MD-3", min: "75′", vsebina: "Plan za tekmo: naša gradnja proti njihovemu pritisku, naš pritisk proti njihovi gradnji, igra 7v7 (učni cikel 6/6)." },
  { dan: "Čet 11. 3.", md: "T9-3 · MD-2", min: "60′", vsebina: "Aktivacija hitrosti na svežih nogah: 2 × reakcija + 2 leteča (7 min med serijama), protinapad 4v3, zaključek. Brez testov." },
  { dan: "Pet 12. 3.", md: "T9-4 · MD-1", min: "60′", vsebina: "Aktivacija: rondo, koti v napadu in obrambi, igra 7v7 nizke intenzivnosti, 2 reakcijska šprinta, plan za tekmo." },
  { dan: "Sob 13. 3.", md: "MD", min: "tekma", vsebina: "PRVA PRVENSTVENA TEKMA: zajtrk, ogrevanje 25′, jasne vloge, menjave po načrtu minut." },
];

export const MINUTE: string[] = [
  "Zimska liga postopno: T1 do 45′, T3 do 60′, T5 do 70′, T7 do 80′ na igralca; generalka T8 2 × 40′ za predvideno začetno enajsterico.",
  "Igralec po bolezni, bolečini ali daljšem premoru: ena stopnja nižje (npr. 45′ namesto 70′), nato postopno navzgor.",
  "Do T7 mora vsak igralec, ki bo 13. 3. začel, vsaj enkrat odigrati 70–80′ – sicer 13. 3. ne začne polne tekme.",
  "Igralci z manj kot 45′ na tekmi opravijo dopolnilni del na prvem treningu po tekmi (2 × 4′ igre 4 proti 4).",
];

export const KAZALNIKI_FORME: [string, string][] = [
  ["Hitrost", "Šprint 30 m in 10 m v T8 enak ali boljši kot v T1 (ista podlaga, ista obutev, enak posnetek)."],
  ["Eksplozivnost", "Skok iz polčepa (CMJ) v T8 enak ali boljši kot v T1."],
  ["Vzdržljivost", "30-15 IFT v T8 za 0,5–1 km/h boljši kot v T1 (orientacija, ne cilj za vsakega)."],
  ["Svežina", "Povprečno počutje ekipe v T9 ≥ 3,5 / 5; tedenski sRPE T9 ≈ 50–60 % T7; nobene nove bolečine, ki spreminja gibanje."],
  ["Toleranca tekme", "Vsak predvideni začetni igralec je do T7 odigral 70–80′ brez padca kakovosti v zadnjih 15′."],
  ["Igra", "V generalki T8: izgube v prvi tretjini ≤ 3, izhodi skozi 6 ali prostega branilca, osvojitve v 5 s po izgubi – primerjaj s tekmo T1."],
];

export const SIGNALI: [string, string, string][] = [
  ["Spanje, utrujenost, mišična bolečina, razpoloženje (1–5)", "Pred treningom, 30 s", "Več slabih signalov = manj količine, ohrani kakovost."],
  ["RPE in minute (sRPE)", "Po treningu in tekmi", "Pregled tedna in vala – ne za kaznovanje."],
  ["Bolečina", "Vsak dan", "Spremenjeno gibanje = prilagodi ali ustavi."],
  ["Višina in masa", "Vsake 4 tedne, zasebno", "Hitra rast = manj skokov, šprintov in obratov nad 90°."],
  ["Šola in življenje", "Tedensko", "Izpiti ali stres = po potrebi en trening manj."],
];

export const NEDELJSKI_PREGLED =
  "Pet minut v nedeljo: kdo je utrujen, kdo ima bolečino, kdo je napredoval v skeniranju, katere minute je kdo dobil – in kaj spremenim v naslednjem tednu.";

export const POTRDITVE: [string, string][] = [
  ["Koliko treningov na teden in kateri dnevi?", "Določi mikrocikel 4 + tekma ali 3 + tekma."],
  ["Tekme: datumi, nasprotniki, minute (zimska liga in generalka T8)?", "Določi val obremenitve in zadnji teden."],
  ["Število igralcev in vratarjev na treningu", "Velikost iger, postaje in rotacije (28 + 3 → 4 skupine po 7 ali 2 × 14 + vratarji)."],
  ["Prostor, podlaga, oprema, vreme", "Hitrost, skoki, velikost polj; rezervni plan."],
  ["Poškodbe, bolečine, bolezen, rast", "Individualna doza."],
  ["Kaj je 13. 3. – prvenstvena tekma (potrjeno?)", "Ali je T9 zmanjševanje obremenitve ali še razvoj."],
];

export const CESA_NE: string[] = [
  "Dva treninga na dan kot pravilo.",
  "Dolgi teki brez žoge za »bazo«.",
  "Največje uteži in trening do odpovedi.",
  "Kazenski šprinti po napakah.",
  "Enaka doza za vse ne glede na zrelost.",
  "Nove taktične teme v zadnjem tednu (T9).",
  "Testi v tednu prve tekme.",
];

export const PRILAGODITVE: [string, string][] = [
  ["Samo 3 treningi", "Trening 1 = glavna tema + hitrost; trening 2 = igra + moč; trening 3 = MD-1. Moč iz izpadlega dne doma 15′ ali izpusti – ne stiskaj vsega v en dan."],
  ["Tekma odpade", "Sobota = nadzorovana igra 2 × 25–35′, ne dodatni kondicijski trening."],
  ["Tekma v nedeljo", "Ves mikrocikel premakni za en dan; MD-1 ostane dan pred tekmo brez kondicije."],
  ["Manj kot 28 igralcev na treningu", "Igre 6v6 namesto 7v7, en joker več; rondo 5v2 v 3 mrežah; vratarji rotirajo med skupinami."],
  ["Slab teren ali sneg", "Rezervni plan (spodaj): manjši prostor, več tehnike in odločanja, brez šprintov na drsni podlagi."],
];

export const MERILO_KAKOVOSTI =
  "Če igralci v igri ne skenirajo več in samo tečejo, vaja ne dosega cilja – zmanjšaj prostor ali število branilcev, ne dodajaj teka.";
