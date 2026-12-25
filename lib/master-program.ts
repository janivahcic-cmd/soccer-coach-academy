// Master program 2027 (različica 5.2) – pravila, model igre, organizacija in nadzor (povzeto v naših besedah).
// Tedni in enote po datumih so v lib/master-program-tedni.ts.
import { MP_TEDNI, type MpEnota, type MpTeden } from "./master-program-tedni";
import { treningi } from "./treningi";

export { MP_TEDNI };
export type { MpEnota, MpTeden };

export const MP_POVZETEK = {
  obseg: "22 tednov · 89 enot (68 vadbenih in testnih enot, 21 tekem) · 28 igralcev + 3 vratarji · 2 trenerja",
  obdobje: "Priprave T1–T9 (11. 1.–13. 3.) in tekmovalni del P1–P13 (okvirno 15. 3.–15. 6.) · igralni model 1-4-3-3",
  status: "Delovna različica: pred uporabo preveri na igrišču, uskladi osebje in opremo ter potrdi uradni razpored tekem.",
};

export const MP_FAZE: [string, string, string][] = [
  ["T1–T5 · 11. 1.–14. 2.", "Faza 1 – kondicijska baza", "60–65 % kondicija, 35–40 % osnovni principi 1-4-3-3. Celovit test 12. 1. (90 min), intervali 15/15 in 20/20 po VIFT (85–90 %), moč po vrstnem redu osnovna → repetitivna → eksplozivna, pospeški 5–20 m z odmorom 2–3 min. Edini zimski blok ponavljajočih šprintov je v T4–T5, ločen od maksimalne hitrosti."],
  ["T6 · 15. 2.–21. 2.", "Preklop – razbremenitev", "45 % regeneracija in sveža hitrost, 55 % taktični principi. Individualni sRPE naj pade za 20–30 % glede na T5 (preveri po igralcu). Kontrolna igra 20. 2.: največ 30–35 min na igralca, polna rotacija 28 + 3."],
  ["T7–T9 · 22. 2.–13. 3.", "Faza 2 – uigravanje in prvenstvo", "70–75 % uigravanje 1-4-3-3, 6 stalnih načel, prekinitve in 11v11. V T7 ni ponavljajočih šprintov. T8: aktivacija 1. 3. (RPE 4), kontrolni test 2. 3., uigravanje 4. 3., generalka 6. 3. T9: MD-4 9. 3., MD-3 10. 3., MD-1 12. 3., 1. kolo 13. 3."],
  ["P1–P13 · 15. 3.–15. 6.", "Tekmovalno vzdrževanje", "Ritem tor MD-4 · sre MD-3 · pet MD-1 · sob tekma. Moč in hitrost odmeri po dejanskih minutah. P5 in P9 sta razbremenilna tedna (−20 %). Zadnje kolo 12. 6., delni zaključni profil 15. 6."],
];

export const MP_NACELA: [string, string, string][] = [
  ["Orientacija", "Pred sprejemom preveri prostor čez ramo in odpri telo v smer igre.", "Pogledi pred prvim dotikom, sprejem z oddaljeno nogo, malo slepih podaj nazaj."],
  ["Gradnja", "Številčna ali pozicijska prednost v prvi liniji (vratar + štoperja + 6).", "Uspešni izhodi po tleh / poskusi; zapiši razlog neuspeha (dotik, zaprta linija, podpora)."],
  ["Napredovanje", "Podaja ali vodenje skozi linijo v prost prostor ali med liniji.", "Vertikalne podaje na 8/10, prodor bočnega ali krila v globino, menjava strani ob zaprti sredini."],
  ["Podpora", "Pravočasno odpiranje tretjega igralca in podporni koti okoli nosilca žoge.", "Vsaj 2–3 možnosti podaje v 2 s, kombinacija gor–nazaj–skozi."],
  ["Protipritisk", "Takojšnja 5-sekundna reakcija najbližjih po izgubi žoge.", "Zaprta najbližja podajna linija v ≤ 2 s; osvojena žoga ali prisiljen dolg izbijalec v 5 s."],
  ["Preventivna obramba", "Zavarovan prostor za žogo (3 + 2 ali 3 + 1) že med napadom.", "Kompaktni razmiki štoperjev in 6; brez protinapada skozi sredino po izgubi."],
];

export const MP_PRENOS: [string, string, string, string][] = [
  ["Orientacija", "Pogled čez ramo pred sprejemom", "Sprejme odprt in igra naprej", "5 sprejemov izbranega igralca na polčas: odprt / zaprt"],
  ["Gradnja", "Izhod 5 + vratar proti 3 ali 7 + vratar proti 5", "Izhod iz prve linije po tleh", "Uspešni / vsi poskusi (KPI 1)"],
  ["Napredovanje", "Podaja skozi linijo v 5v5 + 2", "Podaja ali vodenje med liniji", "Uspešni / vsi poskusi (KPI 2)"],
  ["Podpora", "2–3 možnosti podaje v 2 s", "Tretji igralec sprejme obrnjen naprej", "Akcije s tretjim igralcem na polčas"],
  ["Protipritisk", "5 s po izgubi v 4(+2)v4", "Osvojena žoga ali ustavljen protinapad v 5 s", "Uspešni / vse izgube (KPI 3)"],
  ["Preventivna obramba", "3 + 2 med napadom", "Ob izgubi je 3 + 2 za žogo", "Protinapadi skozi sredino"],
];

export const MP_PRAVILA: [string, string][] = [
  ["Okna obnove", "Aerobni dražljaj 12–24 h, anaerobni in ponavljajoči šprinti 48–72 h, moč in hitrost 72–84 h. Nikoli težke moči 24–48 h pred testom ali tekmo."],
  ["Maksimalna hitrost", "≥ 95 %, do 6 s, 3–4 ponovitve, odmor 2–3 min, med serijami 7–10 min. Vedno na sveže noge in nikoli v istem utrujajočem bloku s ponavljajočimi šprinti."],
  ["Ponavljajoči šprinti", "Samo v T4–T5 (2. 2. in 9. 2.), na izmerjeni razdalji, z vnaprej zapisanim protokolom in kriterijem prekinitve. Dan po njih brez pliometrije (merila za 4. 2. in 11. 2. spodaj)."],
  ["Moč 50/30/20", "50 % enot osnovna, 30 % repetitivna, 20 % eksplozivna moč – v tem vrstnem redu skozi priprave. Osnovna 30 s / 30 s, eksplozivna 20 s / 40 s, repetitivna 10–15 ponovitev. Spomladi 1 × tedensko na MD-4."],
  ["Nordijski upogib", "Postopno z elastiko: T2 2 × 3–4 → T3 2 × 4 → T5 2 × 5; spomladi 2 × 4–5 na MD-4. Največ enkrat na dan, nikoli na MD-1 ali dan pred testom."],
  ["Testi", "12. 1. in 2. 3. (90 min): CMJ, 10/30 m in COD po postajah, 30-15 IFT vedno zadnji. 15. 6. (85 min): delni zaključni profil brez 30-15 IFT. Vsaka skupina ima vedno enak vrstni red postaj."],
  ["Indeks in sRPE", "58–88 % je trenerjeva načrtovalna ocena tedna, ne meritev. sRPE = dejanske minute × RPE (0–10). ACWR je le opisni podatek. Srčnega utripa ne ocenjuj po formuli 220 − starost."],
  ["Igra z glavo", "Največ 10 načrtovanih udarcev z glavo na trening in največ 1 namenska enota na teden (interno previdnostno pravilo)."],
  ["Rast (PHV)", "Ponavljajoče standardizirane meritve višine; o PHV ne sklepaj iz 1–2 meritev, oceno da usposobljena oseba."],
  ["Vrnitev po bolezni ali poškodbi", "Individualno in postopno po simptomih in funkciji; ob bolečini ali šepanju prekini. Trener beleži obremenitev, ne postavlja diagnoze."],
];

export const MP_FAZE_IGRE: [string, string, string][] = [
  ["Organiziran napad", "1-4-3-3 → 3-2-5 / 2-3-5: gradnja, napredovanje in zasedenih 5 koridorjev.", "Prost igralec v prvi liniji ali odprta linija med nasprotnikovima linijama."],
  ["Organizirana obramba", "1-4-3-3 → 1-4-1-4-1 / 1-4-4-2: usmerjanje na bok, zaprta sredina, razdalja med linijami ≤ 30 m.", "Nasprotnikova podaja proti boku ali izguba njegove kompaktnosti v sredini."],
  ["Pozitivni prehod", "Prva podaja naprej v ≤ 2 s in 3 teki v globino.", "Osvojena žoga, ko je nasprotnik odprt za hrbtom."],
  ["Negativni prehod", "5-sekundni protipritisk in preventivna obramba 3 + 2.", "Izguba v napadu: najbližji zapre linijo v < 2 s, 3 + 2 zavaruje prostor za žogo."],
];

export const MP_VLOGE: [string, string, string, string][] = [
  ["Vratar (1)", "Odpre telo in se ponudi kot prosti igralec v gradnji.", "Kratko na štoperja ali 6; dolgo za linijo, ko je prva linija zaprta.", "Vodi višino zadnje linije in sproži izhod."],
  ["Štoperja (4/5)", "Razpreta se in ustvarita kot za sprejem od vratarja.", "Z žogo pod podplatom privabita pritisk, nato podata mimo prve linije.", "V obrambi držita razmik in zavarujeta prostor za žogo."],
  ["Bočna (2/3)", "Širina v 5 koridorjih ali vstop v polprostor, če krilo ostane široko.", "Pred predložkom preverita notranjo linijo.", "Nasprotnika usmerjata na zunanjo nogo in zapreta bok."],
  ["Šestica (6)", "Ponudi se med štoperjema ali pred njima kot tretji v prvi liniji.", "Sprejme obrnjen in igra naprej ali menja stran.", "V preventivni obrambi stoji pred štoperjema."],
  ["Osmici (8/10)", "Zasedeta polprostora med linijama in se odpreta za tretjega.", "Po sprejemu naprej, na krilo ali na 9.", "Po izgubi takoj zapreta najbližjo linijo (5 s)."],
  ["Krili (7/11)", "Širina ob črti, da raztegneta blok.", "Napad 1v1 ali vstop v polprostor za kombinacijo.", "Napad kazenskega prostora ob predložku ali povratni podaji iz osnovne črte; po izgubi pritisk na bočnega."],
  ["Napadalec (9)", "Veže štoperja in odpira prostor osmicama.", "Napada globino za zadnjo linijo.", "Pritisne prvega graditelja in usmeri igro na bok."],
];

export const MP_NASPROTNIK: [string, string, string][] = [
  ["Proti 4-4-2", "Vratar + 4 + 6 ustvari 3v2; podaja mimo prve linije na 6 ali 8.", "Številčna prednost v prvi liniji, sprejem 6/8 za hrbtom napadalcev."],
  ["Proti 3-5-2", "Širina bočnih in kril na šibki strani, hitra menjava strani.", "Prost igralec na šibki strani po menjavi, napad 1v1 na boku."],
  ["Proti visokemu pritisku", "Privabljanje z žogo pod podplatom, tretji igralec, napad prostora za zadnjo linijo.", "Miren prvi dotik pod pritiskom, prost tretji igralec, tek 9 ali krila za linijo."],
  ["Proti nizkemu bloku", "Potrpežljivo zasedenih 5 koridorjev, kombinacije v polprostorih, 2v1 na boku, nizka povratna podaja iz osnovne črte.", "Zasedeni koridorji, 2v1 na boku in zaključek po povratni podaji."],
];

export const MP_ORGANIZACIJA: [string, string, string][] = [
  ["65 × 30 m (standardno)", "2 polji največ 32,5 × 30 m (priporočeno 30 × 28 m z odmiki), 14 + 14 igralcev, trener 1 vodi skupino A, trener 2 skupino B. Cilj: aktivni čas ≥ 80 %.", "En trener: 2 zrcalni polji 30 × 28 m z enakim časovnikom, trener na sredinski črti vodi sprožilec in rotacijo."],
  ["Celotno igrišče (VU)", "11v11 / 10v10 / 8v8 ali 2 večji polji (14 + 14). Pri 11v11 sta aktivna 2 vratarja, tretji ima načrtovan blok.", "2 zrcalni igri 7v7 na polovicah z istim časovnikom."],
  ["Polovica igrišča", "2 polji (14 + 14) ali postaje z nadzorovano rotacijo; vratarji v gradnji ali v vodenem bloku.", "2 zrcalni postaji z enakim časovnikom."],
  ["Mala umetna trava", "Manjše igre, serije 2–3 min, 2 skupini po 14. Brez maksimalnih šprintov in pliometrije na trdi podlagi.", "2 zrcalni mali igri z istim časovnikom."],
];

export const MP_SKICE: string[] = [
  "2 polji 30 × 28 m na 65 × 30 m: med poljema 3 m, ob robu 1 m (ob ograji zmanjšaj na 28 × 26 m).",
  "3 igrišča 25 × 18 m na 65 × 30 m: med igrišči 3 m, ob robu 2,5 m; 6 ekip, ena aktivno počiva.",
  "4 igrišča 22 × 13 m na 65 × 30 m: med igrišči 3 m; 3v3 + 1 = 7 igralcev na igrišče.",
  "4 igrišča 22 × 16 m na polovici velikega igrišča (68 × 52,5 m): razmik 4 m, zunanji pas vsaj 8 m.",
];

export const MP_PLAN_B: [string, string, string][] = [
  ["Sneg, led, mala umetna ali dvorana", "Krajše serije (2–3 min), mehkejši doskoki; brez maksimalnih šprintov in pliometrije.", "Energijski cilj enote in taktična vsebina z žogo."],
  ["Odpade 1 trening", "Ne združuj dveh težkih enot – izpusti dopolnilni blok.", "Svežina za tekmo in okna obnove."],
  ["Dve tekmi v tednu (sob + sre + sob)", "Pon regeneracija · tor lahka aktivacija 45 min · sre tekma · čet regeneracija · pet MD-1 (50 min) · sob tekma.", "Ta teden brez moči in brez ponavljajočih šprintov."],
];

export const MP_TEKMA: [string, string][] = [
  ["Tekma 2 × 35 min", "Ogrevanje 15–20 min + A: 70 min igre + iztek 10 min = B: 95–100 min skupaj."],
  ["Tekma 2 × 40 min", "Ogrevanje 15–20 min + A: 80 min igre + iztek 10 min = B: 105–110 min skupaj. Dolžino polčasa potrdi po pravilih tekmovanja."],
  ["Pripravljalne tekme", "Največ 1 na teden; menjave postopoma, ne cela postava ob polčasu."],
];

export const MP_SRPE: [string, string][] = [
  ["1. Trajanje", "Dejanske minute posameznega igralca (ne rezerviran termin)."],
  ["2. RPE", "Ocena celotne zahtevnosti na lestvici 0–10 z vedno enako razlago."],
  ["3. Čas vnosa", "Vedno enako: 15–30 min po koncu enote."],
  ["4. Izračun", "sRPE = minute × RPE (npr. 75 min × 6 = 450 AU)."],
  ["5. Pregled", "Tedenski seštevek, minute na tekmi, počutje, bolečine, odsotnost, rast. ACWR le kot opis (0,8–1,3 in +20 % nista samodejni meji)."],
  ["Po tekmi", "Igralec z 80 minutami na MD-4 ne dela enakega dodatnega bloka kot igralec z 20 minutami; kompenzacijski blok načrtuj posamezno."],
];

export const MP_SEMAFOR: [string, string, string, string][] = [
  ["zelena", "Zelena", "sRPE v načrtovanem pasu, počutje ≥ 4/5, brez bolečin.", "Poln program z nadzorom kakovosti."],
  ["rumena", "Rumena", "Izrazit skok sRPE, šolski stres, utrujenost ali občutljivost v rasti.", "Pogovor in prilagoditev volumna (−15 do −20 %), kakovost ostane."],
  ["rdeca", "Rdeča", "Bolečina v peti, kolenu ali loži, šepanje, omejeno gibanje ali znaki bolezni.", "Takojšnja prekinitev ali prilagoditev; postopna vrnitev, po potrebi zdravstvena presoja."],
];

export const MP_PO_SPRINTIH: [string, string, string, string][] = [
  ["Zelena", "Počutje 4–5/5 in bolečina 0–2/10", "Po načrtu: 2 × 5 min pri 90 % VIFT", "Po načrtu"],
  ["Rumena", "Počutje 3/5 ali bolečina 3–4/10 ali torkov sRPE > 20 % nad načrtom", "1 × 5 min, brez zaviranja", "1 serija, brez ekscentrike"],
  ["Rdeča", "Počutje 1–2/5, bolečina ≥ 5/10, šepanje ali znaki bolezni", "Izpust", "Izpust in prilagoditev po semaforju"],
];

export const MP_KPI: [string, string, string][] = [
  ["KPI 1 · Izhodi iz prve linije", "Uspešni izhodi po tleh / vsi poskusi.", "Interni cilj ≥ 75 %; vedno zapiši tudi ulomek (npr. 9/14) in nasprotnikov pritisk."],
  ["KPI 2 · Preboji linij", "Podaja ali vodenje v polprostor ali na tretjega igralca.", "Uspešni / poskusi na tekmo glede na nasprotnika."],
  ["KPI 3 · Protipritisk 5 s", "Odvzem ali ustavljen protinapad v 5 s.", "Uspešni / izgube z zapisom okoliščin."],
];

export const MP_TESTNI_DAN: [string, string, string, string][] = [
  ["0–12", "Ogrevanje", "Ogrevanje", "Ogrevanje"],
  ["12–27", "CMJ", "Šprint 10/30 m", "COD 5–10–5"],
  ["29–44", "Šprint 10/30 m", "COD 5–10–5", "CMJ"],
  ["46–61", "COD 5–10–5", "CMJ", "Šprint 10/30 m"],
  ["61–65", "Odmor, voda, navodila", "Odmor, voda, navodila", "Odmor, voda, navodila"],
  ["65–85", "30-15 IFT skupaj", "30-15 IFT skupaj", "30-15 IFT skupaj"],
  ["85–90", "Lahek iztek", "Lahek iztek", "Lahek iztek"],
];
export const MP_TESTNI_OPOMBE = "Skupine 10 / 10 / 11. COD je najožje mesto – postajo pripravi vnaprej. IFT: začetek 8 km/h, +0,5 km/h na 45 s. Na vsaki postaji merilec in zapisovalec, pri IFT 4 zapisovalci. Neveljaven poskus (zdrs, prehiter start, napačen obrat) se ponovi enkrat. Pred 12. 1. naredi poskusni test z 10–11 igralci; igralca primerjaj predvsem s samim seboj.";

export const MP_VIFT: [number, number, number, number, number][] = [
  [15, 53, 71, 73, 75], [16, 57, 76, 78, 80], [17, 60, 80, 83, 85], [18, 64, 85, 88, 90], [19, 67, 90, 93, 95], [20, 71, 94, 98, 100],
];

export const MP_VRATARJI: [string, string, string, string][] = [
  ["1. enota tedna (pon / tor)", "GK 1", "GK 2", "GK 3"],
  ["2. enota tedna (tor / sre)", "GK 2", "GK 3", "GK 1"],
  ["3. enota tedna (čet / pet)", "GK 3", "GK 1", "GK 2"],
  ["Interna igra (dva gola)", "menjava po načrtu", "menjava po načrtu", "ogrevanje za vstop"],
];

export const MP_ODPRTO: [string, string][] = [
  ["Tekmovanje", "Vsi datumi kol in dolžina polčasa – datumi v koledarju so okvirni (potrdi termin)."],
  ["Prazniki", "Pon 8. 2., sob 27. 3. (3. kolo), tor 27. 4. in sob 1. 5. (8. kolo): preveri termine in zasedenost igrišča."],
  ["Igrišče", "Celotno igrišče za 16. 1., 23. 1., oba testna dneva, 23. 2., 25. 2., 4. 3. in vse enote z 8v8, 10v10 ali 11v11."],
  ["Kondicijski model", "Štiri zavestna odstopanja (krajše ogrevanje 12 min, krožna vadba 4–5 vaj, intervali namesto dolgega teka v T1–T3, skoraj 9 tednov priprav) potrdi trener."],
  ["Igra z glavo", "Interna meja ≤ 10 na trening – uskladi z veljavnimi smernicami za starost."],
];

const DNI: Record<string, string> = { pon: "Pon", tor: "Tor", sre: "Sre", čet: "Čet", pet: "Pet", sob: "Sob", ned: "Ned" };
export const mpDan = (d: string) => DNI[d] ?? d;
export const mpDm = (iso: string) => `${+iso.slice(8, 10)}. ${+iso.slice(5, 7)}.`;
export const mpSidro = (iso: string) => `mp-${iso}`;

/** Naš trening v aplikaciji na isti datum (redni, nato B). */
export function nasTrening(iso: string) {
  return treningi.find((t) => t.id === iso) ?? treningi.find((t) => t.id === `${iso}-b`) ?? null;
}
