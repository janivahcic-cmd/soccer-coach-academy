// Sklopi periodizacije: kondicija, tehnika, uigranost ekipe, tekmovalna sezona.
// Za vsak sklop: načela (lastni povzetek gradiva o kondicijski pripravi nogometašev, ki ga je naložil trener),
// načrt po fazah in vsi treningi sezone, razvrščeni po obdobjih in tednih – iz vsakega treninga so izbrani deli tega sklopa.
// Brez imen igralcev.

import { treningi } from "./treningi.ts";
import { arhivTreningov } from "./arhiv.ts";
import { tedniPomlad } from "./sezona-pomlad.ts";
import { koledarTekem } from "./tekme.ts";
import { OBDOBJA, ponedeljek, kratko } from "./periodizacija.ts";

export type Del = { vsebina: string; min: number };
export type Enota = {
  datum: string;
  oznaka: string;
  tema: string;
  href: string;
  vrsta: "trening" | "pdf" | "nacrt";
  deli: Del[];
};

const vMin = (x: string) => {
  if (x.includes(":")) {
    const [h, m] = x.split(":").map(Number);
    return h * 60 + m;
  }
  return parseFloat(x.replace(/[^\d.]/g, "")) || 0;
};
const min = (od: string, doo: string) => Math.max(0, vMin(doo) - vMin(od));
const plus = (iso: string, n: number) => {
  const d = new Date(iso + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const ZAMIK: Record<string, number> = { Torek: 1, Sreda: 2, Petek: 4 };

const enote: Enota[] = [
  ...treningi
    .filter((t) => /^\d{4}-\d{2}-\d{2}$/.test(t.id))
    .map((t) => ({
      datum: t.id,
      oznaka: (t.datum.match(/\(([^)]*)\)/)?.[1] ?? t.datum.split(",")[0]).trim(),
      tema: t.tema,
      href: `/treningi/${t.id}`,
      vrsta: "trening" as const,
      deli: t.vaje.map((v) => ({ vsebina: v.naslov, min: min(v.zacetek, v.konec) })),
    })),
  ...arhivTreningov.map((a) => ({
    datum: a.datum,
    oznaka: [a.dan, a.oznaka].filter(Boolean).join(" · "),
    tema: a.tema,
    href: a.pdf,
    vrsta: "pdf" as const,
    deli: a.deli.map(([vsebina, m]) => ({ vsebina, min: m })),
  })),
  ...tedniPomlad.flatMap((w) =>
    w.treningi.map((n) => ({
      datum: plus(w.od, ZAMIK[n.dan] ?? 0),
      oznaka: `P${w.st} · ${n.md}`,
      tema: `${n.namen} – ${w.tema}`,
      href: "/treningi/periodizacija#per-pomlad",
      vrsta: "nacrt" as const,
      deli: n.deli.map(([vsebina, m]) => ({ vsebina, min: m })),
    })),
  ),
].sort((a, b) => a.datum.localeCompare(b.datum));

export type SklopId = "kondicija" | "tehnika" | "uigranost" | "tekmovalna";

export type Faza = { faza: string; kdaj: string; cilj: string; vsebina: string; doza: string };

export type Sklop = {
  id: SklopId;
  naslov: string;
  ikona: string;
  barva: string;
  opis: string;
  nacela: string[];
  faze: Faza[];
  vzorec: RegExp;
  izkljuci?: RegExp;
};

export const SKLOPI: Sklop[] = [
  {
    id: "kondicija",
    naslov: "Kondicija",
    ikona: "⚡",
    barva: "emerald",
    opis: "Vzdržljivost, moč, hitrost, koordinacija in gibljivost – od osnovne prek specialne do situacijske priprave.",
    nacela: [
      "Vrstni red: najprej osnovna priprava (široka podlaga), nato specialna (blizu gibanjem tekme, z višjo intenzivnostjo), na koncu situacijska (v pogojih tekme ali nad njimi). Situacijska priprava ima smisel šele, ko je osnova zgrajena.",
      "Valovitost in postopnost: težji in lažji treningi ter tedni se izmenjujejo, obremenitev pa skozi priprave vseeno raste. Odmor načrtujemo enako skrbno kot obremenitev.",
      "Vzdržljivost po stopnjah: najprej daljše neprekinjene ali variabilne aktivnosti zmerne intenzivnosti (utrip ~140–160), nato aerobno-anaerobne (~160–180), nazadnje kratki hitri napori (nad ~175) z daljšimi odmori. Trajanje merimo v minutah, ne v metrih, in čim več z žogo ter v igralnih oblikah.",
      "Moč: v pripravah okvirno polovica vadbe osnovne moči (celo telo, trup, noge, počasno in statično), tretjina ponavljajoče moči in petina eksplozivne. Pri mladih lastna teža, 10–15 ponovitev v 1–2 serijah.",
      "Hitrost: od 2. tedna priprav – sprva malo šprintov in popolni odmori, nato 1–2 × na teden z več ponovitvami. Skupaj s koordinacijo in eksplozivno močjo, čim pogosteje s strelom na gol. Koordinacijo in hitrost vadimo spočiti, na začetku treninga.",
      "Specialno vzdržljivost razvijamo predvsem z igralnimi oblikami z manj igralci in visoko intenzivnostjo – ne z dolgimi šprinti nad 100 m.",
      "Tekmovalno obdobje: osnovna moč 1 × na teden, specialna moč 1–2 ×, osnovna vzdržljivost 1–2 × na mesec; ostalo prek iger. U-15: upoštevaj biološko zrelost (rast), brez največjih bremen.",
    ],
    faze: [
      { faza: "Priprave – 1. faza (osnovna)", kdaj: "T1–T3 (11. 1. – 31. 1.)", cilj: "Aerobna osnova, osnovna moč, tehnika gibanja", vsebina: "Testi; intervalni tek 15/15 po VIFT; variabilne igralne oblike na večjem prostoru; krog osnovne moči (počep, izpadni, opore, nordijski); tehnika doskoka in šprinta; hitrost od T2 (prvi koraki, malo ponovitev)", doza: "Moč 2 × na teden (moč A + moč B) · vzdržljivost 2 × na teden · utrip 140–160 → 155–170 (85–90 % VIFT)" },
      { faza: "Priprave – 2. faza (specialna)", kdaj: "T4–T6 (1. 2. – 21. 2.)", cilj: "Specialna vzdržljivost, ponavljajoča in eksplozivna moč, hitrost", vsebina: "Igralne oblike 3v3–7v7 v serijah 2–4 min; RSA (T4 2 × 6 × 15 m, T5 2 × 6 × 20 m); pliometrija 80–100 kontaktov; leteči šprinti; vrhunec 1 v T5 (100 %); T6 razbremenitev 70 % (3 × 75 min)", doza: "Moč 2 × v T4–T5, 1 × v T6 · hitrost 1 × (2–3 min odmora) · vzdržljivost prek SSG 2 × · utrip 160–180" },
      { faza: "Priprave – 3. faza (situacijska in brušenje forme)", kdaj: "T7–T9 (22. 2. – 13. 3.)", cilj: "Moč-hitrost, prenos v tekmo, brušenje forme", vsebina: "Kontrast moč-hitrost v T7 (vrhunec 2); hitrostna vzdržljivost prek iger 7v7 (> 175 utripov/min); ponovni testi v T8 (pon IFT, čet šprint/CMJ po 72 h); T9 −40–50 % volumna (75 / 75 / 60 / 60 min)", doza: "Moč 1 × na teden · hitrost 1 × (2–3 min odmora) · igre v strukturi tekme · brušenje forme pred 13. 3." },
      { faza: "Sezona – S1 vstop", kdaj: "P1–P4 (15. 3. – 10. 4.)", cilj: "Vzdrževanje", vsebina: "Torek: osnovna moč (vzdrževanje); petek: reakcijski šprinti 5–10 m", doza: "Moč 1 × · hitrost 1 × · vzdržljivost prek iger" },
      { faza: "Sezona – S2 nadgradnja", kdaj: "P5–P8 (12. 4. – 8. 5.)", cilj: "Moč-hitrost, vmesni testi", vsebina: "Torek: kontrast skok + šprint, upor partnerja; P7 razbremenitev; P8 testi CMJ in 30 m", doza: "Specialna moč 1 × · hitrost 1–2 ×" },
      { faza: "Sezona – S3 vrh in zaključek", kdaj: "P9–P13 (10. 5. – 12. 6.)", cilj: "Svežina in vzdrževanje", vsebina: "Nizek volumen moči, hitrost v igri; P13 končni testi", doza: "Moč 1 × kratko · volumen −10–15 % v P12–P13" },
    ],
    vzorec: /moč|moči|šprint|pospeš|vzdržljiv|interval|VIFT|30-15|pliometr|skok|nordijs|kopenhag|RST|leteč|hitrost(?! igre)|SAQ|aerob|krog|preventiv|CMJ|test|meritv|iztek|regenerac|ogrevanj|aktivacij|koordinac|mobilnost|raztez|tek\b|fartlek|napetost|reakcij/i,
  },
  {
    id: "tehnika",
    naslov: "Tehnika",
    ikona: "◐",
    barva: "sky",
    opis: "Tehnika z žogo in pod pritiskom: sprejem, podaja, vodenje, finta, zaključek, igra z glavo – vedno v gibanju in z odločitvijo.",
    nacela: [
      "Po 14. letu tehnike ne vadimo statično: vedno v gibanju, s časovnim in prostorskim pritiskom, z nasprotnikom ali odločitvijo.",
      "Tehniko povezujemo s kondicijo: tehnične postaje in vodenje z nalogami so hkrati osnovna vzdržljivost; pri hitrosti zahtevamo natančnost in strel na gol.",
      "Specialna (nogometna) koordinacija v 2. fazi priprav in v sezoni: obrati, spremembe smeri z žogo, obe nogi.",
      "Pestrost: ista tehnična naloga v različnih oblikah (rondo, pari, trikotniki, igralne oblike, zaključki).",
      "Individualni cilji (IDP): vsak igralec ima 1–2 tehnična cilja; v razbremenilnih tednih tehnične postaje po IDP.",
      "Varnost: igra z glavo največ ~16 udarcev na igralca na trening.",
    ],
    faze: [
      { faza: "Priprave – 1. faza", kdaj: "T1–T3", cilj: "Veliko stikov z žogo", vsebina: "Rondo, podajalni vzorci v gibanju, vodenje z nalogami, 1v1 v kanalu", doza: "15–25 min na trening" },
      { faza: "Priprave – 2. faza", kdaj: "T4–T6", cilj: "Tehnika pod pritiskom", vsebina: "Sprejem med linijami, obrat, finta in 1v1, izbijanje z nogo in glavo; T6 postaje po IDP", doza: "15–20 min, višji tempo" },
      { faza: "Priprave – 3. faza", kdaj: "T7–T9", cilj: "Tehnika v situacijah tekme", vsebina: "Zaključek po kombinaciji, predložki, prvi dotik naprej po osvojitvi", doza: "10–15 min v povezavi s taktiko" },
      { faza: "Sezona", kdaj: "P1–P13", cilj: "Tehnika teme tedna", vsebina: "Torek: tehnično-taktična vaja teme tedna; petek: rondo na 2 dotika; P7 postaje po IDP", doza: "Torek ~14 min · petek ~10 min" },
    ],
    vzorec: /tehni|rondo|podaj|sprejem|vodenj|finta|1v1|2v1|zaključ|strel|glav|žongl|dvojn|povratn|obrat|z žogo|postaj|predlož|dotik|trikotnik|scanning|varanj|ball mastery|odboj/i,
  },
  {
    id: "uigranost",
    naslov: "Uigranost ekipe",
    ikona: "◎",
    barva: "violet",
    opis: "Model igre: skupna gradnja, napredovanje, pritisk, kompaktnost in prehodi – od linij in trikotnikov do igre 11v11.",
    nacela: [
      "Model igre od prvega dne: že v igralnih oblikah za vzdržljivost dajemo navodila za organizirano igro v napadu in obrambi.",
      "Od dela k celoti: trikotniki in linije → skupine (vezna trojka, zadnja linija) → 8v8–9v9 → 10v10/11v11.",
      "Vsak teden ena tema v napadu in ena v obrambi; ista tema torek → sreda → petek, ocena na tekmi z merilom tedna.",
      "Kompleksni treningi (tehnika + taktika + kondicija) imajo manjši učinek na posamezno sposobnost, a večjega na celotno pripravljenost igralca.",
      "Prijateljske tekme v pripravah razumno: ne več tekem zapored v enem tednu in ne menjave cele postave na polčas – organizem se navadi na prekratko obremenitev.",
    ],
    faze: [
      { faza: "Priprave – 1. faza", kdaj: "T1–T3", cilj: "Posest in osnovna kompaktnost", vsebina: "Pozicijski rondo, igra v trikotnikih, gradnja 1-4-3-3; kompaktnost (O3, O4)", doza: "Prioriteta 1" },
      { faza: "Priprave – 2. faza", kdaj: "T4–T6", cilj: "Pritisk in prehodi", vsebina: "Visok presing 1-4-3-3, sprožilci, prehod v napad; igra 11v11 po pozicijah; interne igre", doza: "Prioriteta 2" },
      { faza: "Priprave – 3. faza", kdaj: "T7–T9", cilj: "Celoten model igre", vsebina: "Štirje trenutki igre, standardne situacije, generalka, priprava na nasprotnika", doza: "Model igre v strukturi tekme" },
      { faza: "Sezona", kdaj: "P1–P13", cilj: "Tema tedna", vsebina: "Sreda: pozicijska igra + igra na večjem prostoru + 11v11 s temo tedna", doza: "~58 min na sredo" },
    ],
    vzorec: /pozicijsk|\d+\s?v\s?\d+|11v11|10v10|model igre|trenutek|gradnj|presing|pritisk|blok|kompakt|prehod|tretji igralec|tretjega|vezna|zadnja linij|linij|premoč|koridor|širin|globin|zavarovanj|igra\b|igre\b|organizac|usmerjen/i,
    izkljuci: /^Iztek|ogrevanje \+ preventiv|^Rondo \d|^Rondo turnir/i,
  },
  {
    id: "tekmovalna",
    naslov: "Tekmovalna sezona",
    ikona: "⚽",
    barva: "amber",
    opis: "Tekme, tedenski mikrocikel pred tekmo (MD-4 → MD-1), standardne situacije in priprava na nasprotnika.",
    nacela: [
      "Mikrocikel s tekmo v soboto: torek MD-4 napetost, sreda MD-3 prostor, petek MD-1 aktivacija; po tekmi regeneracija.",
      "Tekmo načrtno uporabimo kot trening: igralci z malo minutami dobijo dodatno igralno obliko v torek.",
      "MD-1: kratko, hitro, sveže – reakcija, standardne situacije, ključi za tekmo; brez visoke obremenitve.",
      "Standardne situacije vsak teden: 1–2 različici v napadu in obrambi.",
      "Merilo tedna preverimo na tekmi in rezultat prenesemo v izbiro teme naslednjega tedna.",
    ],
    faze: [
      { faza: "Priprave", kdaj: "T1–T9", cilj: "Tekmovalni ritem", vsebina: "Zimska liga v T1, T3, T5, T7; interne igre v T2, T4; generalka v T8; prva tekma 13. 3.", doza: "Tekma ali interna igra vsak teden" },
      { faza: "Sezona – S1", kdaj: "P1–P4", cilj: "Stabilen vstop", vsebina: "Gradnja, igralec med linijami, kompaktnost, krilo", doza: "1 tekma na teden" },
      { faza: "Sezona – S2", kdaj: "P5–P8", cilj: "Nadgradnja", vsebina: "Zavarovanje, prehodi, celoten model; P7 prost krog (preveri)", doza: "1 tekma na teden" },
      { faza: "Sezona – S3", kdaj: "P9–P13", cilj: "Vrh in zaključek", vsebina: "Hitrost igre, visok pritisk, zaključek, načrt za nasprotnika; evalvacija sezone", doza: "1 tekma na teden" },
    ],
    vzorec: /standardn|prekinit|\bkot(i|ov)?\b|prost(i|ih|e)? strel|nasprotnik|pred tekmo|MD-1|tekm|postava|interna igra|turnir|generalk|aut/i,
  },
];

export type TedenSklopa = { naslov: string; minute: number; enote: (Enota & { izbrani: Del[] })[]; tekme: string[] };
export type ObdobjeSklopa = { id: string; naslov: string; tedni: TedenSklopa[]; minute: number };

function oznakaTedna(pon: string, obdobje: string) {
  if (obdobje === "zimske-priprave") {
    const st = Math.round((Date.parse(pon) - Date.parse("2027-01-11")) / 6048e5) + 1;
    return `T${st} · ${kratko(pon)} – ${kratko(plus(pon, 6))}`;
  }
  if (obdobje === "pomlad") {
    const st = Math.round((Date.parse(pon) - Date.parse("2027-03-15")) / 6048e5) + 1;
    if (st >= 1) return `P${st} · ${kratko(pon)} – ${kratko(plus(pon, 6))}`;
  }
  return `${kratko(pon)} – ${kratko(plus(pon, 6))}`;
}

export function treningiSklopa(s: Sklop): ObdobjeSklopa[] {
  return OBDOBJA.map((o) => {
    const xs = enote
      .filter((e) => e.datum >= o.od && e.datum <= o.do)
      .map((e) => ({ ...e, izbrani: e.deli.filter((d) => s.vzorec.test(d.vsebina) && !(s.izkljuci?.test(d.vsebina) ?? false)) }))
      .filter((e) => e.izbrani.length > 0);
    const poTednih = new Map<string, typeof xs>();
    for (const e of xs) {
      const p = ponedeljek(e.datum);
      poTednih.set(p, [...(poTednih.get(p) ?? []), e]);
    }
    const tedni = [...poTednih.entries()].map(([pon, es]) => ({
      naslov: oznakaTedna(pon, o.id),
      minute: es.reduce((n, e) => n + e.izbrani.reduce((k, d) => k + d.min, 0), 0),
      enote: es,
      tekme:
        s.id === "tekmovalna"
          ? koledarTekem.filter((t) => ponedeljek(t.datum) === pon).map((t) => `${kratko(t.datum)} ${t.domaci} – ${t.gostje}${t.rezultat ? ` ${t.rezultat}` : ""}`)
          : [],
    }));
    return { id: o.id, naslov: o.naslov, tedni, minute: tedni.reduce((n, t) => n + t.minute, 0) };
  }).filter((o) => o.tedni.length > 0);
}
