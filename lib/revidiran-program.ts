// Revidiran program priprav in pomladi 2027 (delovna različica 2.0): periodizacija, tedni po datumih in povezava z našimi treningi.
import { treningi } from "./treningi.ts";

export const ODLOCITVE = [
  ["Zimske priprave 11. 1. – 13. 3.", "Štiri organizirane enote na teden. Prijateljska tekma ali turnir nadomesti eno igralno enoto in ni peta obremenitev."],
  ["Tekmovalno obdobje 15. 3. – 11. 6.", "Osnovni mikrocikel: torek MD-4, sreda MD-3, petek MD-1, sobota tekma. Če je tekma drug dan, se MD premaknejo."],
  ["Brez dvojnih treningov", "Na isti dan ni dveh polnih enot (prej 11. 1. in 14. 1.). Drugi termin, če je nujen, traja 25–35 min z nizko intenzivnostjo ali je individualno-tehničen."],
  ["Testiranje", "Testni dan je samostojna obremenitev, ne dodatni kondicijski trening. Dan pred testom in po njem je intenzivnost nižja."],
  ["31 igralcev", "Vsaka vaja ima vnaprej določene skupine, rotacije, površine, aktivni čas in nalogo za igralce, ki čakajo. Čakanje ni trening."],
] as const;

export type Obdobje = { o: string; datumi: string; cilj: string; obremenitev: string; sidro: string };
export const PERIODIZACIJA: Obdobje[] = [
  { o: "T1", datumi: "11.–17. 1.", cilj: "Izhodiščne meritve, uvajanje, tehnična baza", obremenitev: "Umerjeno; po testih brez dodatnega kondicijskega volumna", sidro: "rp-t1" },
  { o: "T2", datumi: "18.–24. 1.", cilj: "Aerobna baza z žogo, koordinacija, osnove moči", obremenitev: "Zmerno; obseg postopno narašča", sidro: "rp-t2" },
  { o: "T3", datumi: "25.–31. 1.", cilj: "Aerobna moč, 1v1, izhod iz pritiska", obremenitev: "Prvi večji obremenitveni teden", sidro: "rp-t3" },
  { o: "T4", datumi: "1.–7. 2.", cilj: "Ponavljajoči napori, gradnja, skupinski pritisk", obremenitev: "Visoko, a nadzorovano; ponavljajoči šprinti in male igre se ne kopičijo", sidro: "rp-t4" },
  { o: "T5", datumi: "8.–14. 2.", cilj: "Specifična vzdržljivost, prehodi, hitrost", obremenitev: "Visoko; en glavni kondicijski dražljaj", sidro: "rp-t5" },
  { o: "T6", datumi: "15.–21. 2.", cilj: "Razvoj igre, moč-hitrost, tehnična kakovost", obremenitev: "Razbremenitev za 15–25 % glede na T5", sidro: "rp-t6" },
  { o: "T7", datumi: "22.–28. 2.", cilj: "Specifična intenzivnost, 1v1/2v1, zaključevanje", obremenitev: "Ponovni dvig; kakovost pred količino", sidro: "rp-t7" },
  { o: "T8", datumi: "1.–7. 3.", cilj: "Kontrolne meritve, stabilizacija igre", obremenitev: "Manjši volumen okrog testov", sidro: "rp-t8" },
  { o: "T9", datumi: "8.–13. 3.", cilj: "Predtekmovalna priprava, svežina", obremenitev: "Zmanjševanje: manj volumna, hitrost ostane", sidro: "rp-t9" },
  { o: "P1–P4", datumi: "15. 3. – 11. 4.", cilj: "Utrjevanje modela igre in taktičnih povezav", obremenitev: "MD-4 / MD-3 / MD-1 + tekma", sidro: "rp-p1" },
  { o: "P5–P8", datumi: "12. 4. – 9. 5.", cilj: "Napredovanje, prehodi, napad v zadnji tretjini", obremenitev: "Vzdrževanje moči in hitrosti; prilagajanje minutam", sidro: "rp-p5" },
  { o: "P9–P12", datumi: "10. 5. – 6. 6.", cilj: "Tekmovalna stabilnost, individualni cilji, učinkovitost", obremenitev: "Upravljanje utrujenosti in rotacije", sidro: "rp-p9" },
  { o: "P13", datumi: "7.–11. 6.", cilj: "Zaključna evalvacija, prehod v novo obdobje", obremenitev: "Manjši volumen; brez dodatnega testnega izčrpavanja", sidro: "rp-p13" },
];

export const TEDEN_PRIPRAV = [
  ["Ponedeljek", "90 min", "A – tehnično-taktična baza + moč; RPE 5–6", "Kakovost gibanja, moč, tehnika"],
  ["Torek", "90 min", "B – glavni igralni dražljaj: mala ali pozicijska igra; RPE 6–7", "Taktična tema tedna, specifična vzdržljivost"],
  ["Sreda", "prosto / 20–25 min", "Obnova, gibljivost, individualna preventiva; brez intenzivnega teka", "Obnova"],
  ["Četrtek", "90 min", "C – hitrost ali moč (ne oboje v velikem obsegu) + usmerjena igra; RPE 6–7", "Živčno-mišična kakovost in prenos v igro"],
  ["Petek", "prosto", "Po potrebi individualna tehnična naloga 15–20 min", "Svežina"],
  ["Sobota", "60–75 min ali tekma", "D – kontrolirana igra 7v7–11v11 ali turnir; potrjena tekma nadomesti enoto", "Prenos v tekmo"],
  ["Nedelja", "prosto", "Popolna obnova; po tekmi lahka hoja in gibljivost", "Obnova"],
] as const;

const ENOTE = { A: "A – moč in tehnika", B: "B – glavni taktični dražljaj", C: "C – hitrost/moč + igra", D: "D – kontrolirana igra / tekma" } as const;
const NALOGA = {
  A: "Ogrevanje z žogo, koordinacija, sprejem in podaja; na koncu RPE.",
  C: "Kratki pospeški 5–15 m ali moč – ena glavna živčno-mišična vsebina.",
  D: "Igra 7v7–11v11; če je prijateljska tekma, nadomesti vadbo in prilagodi minute.",
};
type E = keyof typeof ENOTE;
/** [datum, enota, naš trening (id) ali null, opomba] */
type Vnos = [string, E, string | null, string?];
type TedenRaw = { t: string; od: string; do: string; tema: string; B: string; kontrola: string; enote: Vnos[] };

const TEDNI_RAW: TedenRaw[] = [
  { t: "T1", od: "2027-01-11", do: "2027-01-17", tema: "Uvajanje, izhodiščne meritve in tehnična baza", B: "Sprejem v odprto držo, skeniranje, rondo 5v2; po testu brez dodatnih intervalov.", kontrola: "Sprejem v odprto držo, skeniranje, rondo 5v2; po testu brez dodatnih intervalov.",
    enote: [["2027-01-11", "A", "2027-01-11", "1. faza: specifična kondicija z žogo (fartlek z vodenjem, koordinacija, osnovna moč, igralna oblika 7 : 7 pri 145–160 utripih/min); test 30-15 IFT je 16. 1."], ["2027-01-12", "B", "2027-01-12", "Vsebina različice B je prestavljena z 11. 1. na 12. 1. – 11. 1. ima samo eno enoto."], ["2027-01-14", "C", "2027-01-14", "Testi šprinta in CMJ = glavna živčno-mišična vsebina; drugi polni trening 14. 1. je v rezervi."], ["2027-01-16", "D", "2027-01-16-b"]] },
  { t: "T2", od: "2027-01-18", do: "2027-01-24", tema: "Aerobna baza z žogo in osnove moči", B: "15/15 samo enkrat na teden; pozicijska posest in podpora po podaji.", kontrola: "15/15 samo enkrat na teden; pozicijska posest in podpora po podaji.",
    enote: [["2027-01-18", "A", "2027-01-18"], ["2027-01-19", "B", "2027-01-19", "Trening s 15/15 je prestavljen s srede 20. 1. na torek."], ["2027-01-21", "C", "2027-01-21", "Hitrostni trening je prestavljen s petka 22. 1. na četrtek."], ["2027-01-23", "D", "2027-01-23"]] },
  { t: "T3", od: "2027-01-25", do: "2027-01-31", tema: "Aerobna moč, 1v1 in izhod iz pritiska", B: "Male igre 3v3/4v4 v kratkih serijah s polnimi odmori; ne skupaj z velikim obsegom ponavljajočih šprintov.", kontrola: "Male igre 3v3/4v4 v kratkih serijah, polni odmori.",
    enote: [["2027-01-25", "A", "2027-01-25"], ["2027-01-26", "B", "2027-01-26", "Prestavljeno s srede."], ["2027-01-28", "C", "2027-01-28"], ["2027-01-30", "D", null, "Kontrolirana igra ali tekma – potrdi termin."]] },
  { t: "T4", od: "2027-02-01", do: "2027-02-07", tema: "Ponavljajoči napori in skupinski pritisk", B: "Ena intenzivna igra s prehodi; en ločen hitrostni dražljaj s polnim odmorom.", kontrola: "Ena intenzivna igra s prehodi; en ločen hitrostni dražljaj.",
    enote: [["2027-02-01", "A", "2027-02-01"], ["2027-02-02", "B", "2027-02-02", "Prestavljeno s srede; ponavljajoči šprinti samo tu (največ en tak dražljaj na teden)."], ["2027-02-04", "C", "2027-02-04", "Prestavljeno s petka."], ["2027-02-06", "D", "2027-02-06"]] },
  { t: "T5", od: "2027-02-08", do: "2027-02-14", tema: "Specifična vzdržljivost in prehodi", B: "Igra v treh conah, protinapad 3v2/4v3; manj dodatnih intervalov.", kontrola: "Igra v treh conah, protinapad 3v2/4v3.",
    enote: [["2027-02-08", "A", "2027-02-08"], ["2027-02-09", "B", "2027-02-09", "Prestavljeno s srede."], ["2027-02-11", "C", "2027-02-11"], ["2027-02-13", "D", null, "Kontrolirana igra ali tekma – potrdi termin."]] },
  { t: "T6", od: "2027-02-15", do: "2027-02-21", tema: "Razbremenitev in tehnična kakovost", B: "Skupni obseg nižji za 15–25 %; kratki kakovostni pospeški ostanejo.", kontrola: "Obseg −15–25 %, kakovostni pospeški ostanejo.",
    enote: [["2027-02-15", "A", "2027-02-15"], ["2027-02-16", "B", "2027-02-16", "Prestavljeno s srede."], ["2027-02-18", "C", "2027-02-18", "Prestavljeno s petka."], ["2027-02-20", "D", null, "Kontrolirana igra ali tekma – potrdi termin."]] },
  { t: "T7", od: "2027-02-22", do: "2027-02-28", tema: "Napadanje prostora in zaključevanje", B: "2v1 na boku, vtekanje, povratna podaja iz osnovne črte; male igre z nadzorovanim številom serij.", kontrola: "2v1 na boku, vtekanje, povratna podaja iz osnovne črte.",
    enote: [["2027-02-22", "A", "2027-02-22"], ["2027-02-23", "B", "2027-02-23", "Prestavljeno s srede."], ["2027-02-25", "C", "2027-02-25"], ["2027-02-27", "D", null, "Kontrolirana igra ali tekma – potrdi termin. Prekinitve (26. 2.) vključi v igro."]] },
  { t: "T8", od: "2027-03-01", do: "2027-03-07", tema: "Kontrolne meritve in utrjevanje", B: "Testi samo po ustreznem počitku; po testu lahka taktična igra.", kontrola: "Testi po počitku; po testu lahka taktična igra.",
    enote: [["2027-03-01", "A", "2027-03-01", "Ponovni 30-15 IFT pod enakimi pogoji kot 16. 1.; 48 ur prej brez težkih malih iger in šprintov."], ["2027-03-02", "B", "2027-03-02", "Prestavljeno s srede."], ["2027-03-04", "C", "2027-03-04", "Ponovni testi šprinta in CMJ na spočitih nogah."], ["2027-03-06", "D", null, "Generalka – potrdi termin."]] },
  { t: "T9", od: "2027-03-08", do: "2027-03-13", tema: "Predtekmovalna svežina", B: "Manj volumna; kratki šprinti, standardne situacije, 11v11 brez izčrpavanja.", kontrola: "Manj volumna, kratki šprinti, standardne situacije.",
    enote: [["2027-03-08", "A", "2027-03-08"], ["2027-03-09", "B", "2027-03-09", "Prestavljeno s srede."], ["2027-03-11", "C", "2027-03-11"], ["2027-03-13", "D", null, "Tekma – potrdi termin. Trening 12. 3. ostane le kot kratka aktivacija, če je tekma 13. 3."]] },
];

const poId = new Map(treningi.map((t) => [t.id, t]));
const DAN = ["ned", "pon", "tor", "sre", "čet", "pet", "sob"];
export const krat = (iso: string) => { const d = new Date(iso + "T12:00:00Z"); return `${DAN[d.getUTCDay()]} ${d.getUTCDate()}. ${d.getUTCMonth() + 1}.`; };

export type EnotaRP = { datum: string; dan: string; enota: string; naloga: string; trening: { id: string; tema: string; datum: string } | null; opomba: string };
export type TedenRP = { t: string; sidro: string; obdobje: string; tema: string; kontrola: string; enote: EnotaRP[]; izven: { id: string; tema: string }[] };

export function tedniPriprav(): TedenRP[] {
  return TEDNI_RAW.map((w) => {
    const izven = treningi.filter((t) => t.sklop === `Priprave · ${w.t} · rezerva` || (w.t === "T9" && t.id === "2027-03-12"))
      .map((t) => { const d = t.id.replace(/^rezerva-/, "").slice(0, 10); return { id: t.id, tema: `${t.id === "2027-03-12" ? "pet 12. 3. (neobvezna aktivacija pred tekmo)" : `prej ${krat(d)}${t.id.endsWith("-b") ? " (B)" : ""}`} – ${t.tema}` }; });
    return {
      t: w.t, sidro: `rp-${w.t.toLowerCase()}`, obdobje: `${krat(w.od)} – ${krat(w.do)}`, tema: w.tema, kontrola: w.kontrola, izven,
      enote: w.enote.map(([datum, e, id, op]) => {
        const t = id ? poId.get(id) : undefined;
        return { datum, dan: krat(datum), enota: ENOTE[e], naloga: e === "B" ? w.B : NALOGA[e], trening: t ? { id: t.id, tema: t.tema, datum: krat(t.id.slice(0, 10)) } : null, opomba: op ?? "" };
      }),
    };
  });
}

export const MIKROCIKEL = [
  ["Ponedeljek", "MD-5", "prosto / obnova", "Po potrebi individualna preventiva"],
  ["Torek", "MD-4", "75–90 min", "Glavni razvojni dražljaj: vzdrževanje moči + taktična tema + mala igra"],
  ["Sreda", "MD-3", "75–90 min", "Največji taktično-igralni dražljaj: 9v9–11v11, nadzorovana intenzivnost"],
  ["Četrtek", "MD-2", "prosto / 15–20 min", "Obnova; brez dodatnih intervalov"],
  ["Petek", "MD-1", "50–60 min", "Aktivacija, rondo, standardne situacije, 2–4 kratki pospeški, taktični dogovor"],
  ["Sobota", "MD", "tekma", "Minute in RPE po tekmi"],
  ["Nedelja", "MD+1", "obnova", "Igralci z malo minutami: nadomestna vadba samo po individualnem načrtu"],
] as const;

const TEME_P = [
  "Utrjevanje gradnje in podaje skozi linijo", "Sprejem med linijami in povezava tretjega igralca", "Srednji blok, kompaktnost in prehod naprej",
  "Napad po boku, 2v1 in zasedanje kazenskega prostora", "Širina in globina, pet koridorjev, zavarovanje 3 + 1", "Osvojitev žoge in prvi pogled naprej",
  "Individualna tehnika in prenos v igro", "Vsi štirje trenutki igre v 1-4-3-3", "Sprejem, orientacija telesa in hitrost igre",
  "Visok pritisk in skupni sprožilci", "Zaključevanje, druga žoga in protipritisk", "Priprava na nasprotnika in tekmovalna stabilnost",
  "Zaključna evalvacija, svežina in prehod v novo obdobje",
];
const iso = (d: Date) => d.toISOString().slice(0, 10);
export type TedenP = { p: string; sidro: string; obdobje: string; tema: string; enote: { md: string; datum: string; dan: string; trening: { id: string; tema: string } | null }[] };
export function tedniPomladi(): TedenP[] {
  return TEME_P.map((tema, i) => {
    const pon = new Date(Date.UTC(2027, 2, 15 + 7 * i, 12));
    const dan = (n: number) => { const d = new Date(pon); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
    const enote = ([[1, "MD-4"], [2, "MD-3"], [4, "MD-1"], [5, "tekma"]] as const).map(([n, md]) => {
      const datum = dan(n), t = md === "tekma" ? undefined : poId.get(datum);
      return { md, datum, dan: krat(datum), trening: t ? { id: t.id, tema: t.tema } : null };
    });
    return { p: `P${i + 1}`, sidro: `rp-p${i + 1}`, obdobje: `${krat(iso(pon))} – ${krat(dan(6))}`, tema, enote };
  });
}

export const POPRAVKI = [
  ["Dvojni polni trening 11. 1. in 14. 1.", "Ena glavna enota na dan. Drugi termin, če je nujen, 25–35 min nizke intenzivnosti ali individualno-tehničen."],
  ["30-15 IFT in intervali 15/15 v istem začetnem tednu", "Ne oba kot polna kondicijska dražljaja v 48 urah. Test nadomesti kondicijsko enoto; intervale prestavi ali skrajšaj."],
  ["Ponovni 30-15 IFT v T8", "Enaki pogoji kot prvič; 48 ur prej brez težkih malih iger in ponavljajočih šprintov; po testu manjša obremenitev."],
  ["Ponavljajoči šprinti in intenzivne male igre", "Največ en glavni dražljaj ponavljajočih naporov na teden; druge igre krajše ali nižje intenzivnosti."],
  ["Nordijski upogib in enonožna moč", "Postopna progresija, tehnično nadzorovana izvedba, individualna prilagoditev; ne velikega obsega ob utrujenosti."],
  ["Vaje zaključevanja v predlogah centralne premoči", "Popravljeno: »Centralna premoč + zaključek«, »Zaključevanje 3v2 in 4v3« in »Zaključevanje po kombinaciji« so zdaj v glavnem delu; umiritev ostane zaključni del."],
  ["Predloge treningov 70–75 min", "Uporaba kot krajše tematske enote, ne kot samodejna zamenjava za 90-minutni trening; dodaj pripravo, organizacijo in prehod."],
  ["Banka vaj", "V tedenski program največ 1–2 dopolnilni vaji, ki podpirata temo tedna in ne podvajata obremenitve."],
  ["Testi in meritve", "Zabeleži pogoje, obutev in podlago, ogrevanje, število poskusov in najboljši rezultat; primerjaj samo primerljive meritve."],
] as const;

export const STANDARD_31 = [
  ["Skupine", "Praviloma 4 skupine (8 + 8 + 8 + 7) ali 3 postaje z rotacijo. Vratarji imajo svojo nalogo in ne čakajo."],
  ["Prostor", "Za vsako vajo dolžina × širina in število igrišč. Na 65 × 30 m velika igra 11v11 ni edina dejavnost za vseh 31."],
  ["Aktivni čas", "Večina igralcev je v nalogi. Skupina, ki čaka, izvaja tehnično ali koordinacijsko nalogo, sicer hitrejša rotacija."],
  ["Navodilo", "Največ 2–3 ključni namigi, nato opazovanje. Ustavitve kratke in povezane z učnim ciljem."],
  ["Progresija", "Lažje: več prostora, manj pritiska, več dotikov, številčna premoč. Težje: manj prostora, časovni pritisk, manj dotikov, več nasprotnikov."],
  ["Merila", "2–3 opazna merila, npr. sprejem v odprto držo, pogled pred sprejemom, podaja skozi linijo, reakcija po izgubi."],
] as const;

export const NADZOR = [
  ["sRPE", "Po vsakem treningu: minute × zahtevnost 1–10, za vsakega igralca.", "Nenavadna utrujenost ali bistveno višji sRPE → manjši naslednji obseg."],
  ["Prisotnost in minute", "Prisotnost, minute na tekmi, dodatna šolska ali klubska športna obremenitev.", "Igralci z malo minutami dobijo individualno nadomestno vadbo, ne avtomatično vsi enako."],
  ["Bolečina in omejitve", "Pred vadbo kratko preverjanje počutja; bolečina ni običajna utrujenost.", "Ob bolečini, šepanju ali poslabšanju vadbo prekini in vključi starše ter zdravstvenega strokovnjaka."],
  ["Rast in koordinacija", "Opazuj spremembe koordinacije, utrujenosti in odziva; ne sklepaj iz ene meritve.", "V obdobju hitre rasti prilagodi skoke, šprinte, spremembe smeri in moč."],
  ["Obnova", "Spanec, počutje, pitje, dnevi obnove.", "Izpuščenega treninga ne nadomeščaj z zgoščevanjem težkih enot."],
] as const;

export const PREDLOGA_VAJE = [
  ["Cilj", "En glavni učni cilj in največ 3 opazni učni izidi."],
  ["Organizacija", "31 igralcev: skupine, vratarji, stožci, goli, žoge, površina in postavitev."],
  ["Potek", "Začetni položaji, pot žoge, gibanje, sprožilci, pravila, rotacije."],
  ["Obremenitev", "Serije × trajanje/ponovitve × odmor; intenzivnost; skupni čas."],
  ["Trenerske točke", "2–4 kratki namigi in pogoste napake."],
  ["Merila uspeha", "2–3 merila, ki jih trener opazuje ali šteje."],
  ["Prilagoditve", "Lažje, težje, individualno."],
  ["Povezava s tekmo", "Kje se vedenje pojavi v 1-4-3-3 in kako ga prepoznamo na tekmi."],
] as const;
