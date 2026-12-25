// Raznolikost stalnih delov tekmovalnega tedna (P1–P13): okvir torek–sreda–petek ostane (MD-4, MD-3, MD-1),
// vsebina stalnih blokov pa se menja po tednih in temi – drug blok moči, drug rondo, drug dražljaj za šprint.

/** Blok moči v torek (MD-4) po tednih: 1 enonožna moč · 2 kontrast skok + šprint · 3 nizek volumen · 4 zaviranje in trup. */
export const MOC_PO_TEDNIH: Record<number, 1 | 2 | 3 | 4> = { 1: 1, 2: 4, 3: 1, 4: 4, 5: 2, 6: 1, 7: 2, 8: 4, 9: 3, 10: 4, 11: 3, 12: 4, 13: 3 };

/** Petkov rondo (MD-1) po tednih, izbran po temi tedna. */
export const RONDO_PO_TEDNIH: Record<number, 1 | 2 | 3 | 4> = { 1: 1, 2: 2, 3: 4, 4: 3, 5: 1, 6: 2, 7: 4, 8: 3, 9: 1, 10: 3, 11: 2, 12: 4, 13: 1 };

/** Dražljaj za reakcijske šprinte (MD-1) po tednih. */
export const SPRINT_PO_TEDNIH: Record<number, 1 | 2 | 3 | 4> = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 2, 6: 3, 7: 1, 8: 4, 9: 1, 10: 2, 11: 3, 12: 4, 13: 1 };

export type SprintDrazljaj = { ime: string; opis: string; signal: string; partner: string; abc: [string, string, string]; napaka: [string, string] };

export const SPRINT_DRAZLJAJI: Record<1 | 2 | 3 | 4, SprintDrazljaj> = {
  1: {
    ime: "barvni signal",
    opis: "Trener dvigne barvo → šprint k stožcu te barve (5 m levo ali desno, nato 5 m naprej).",
    signal: "Barvni stožec (vizualni signal)",
    partner: "Signal da partner (dvig leve ali desne roke) → šprint v smer roke (5 m bočno, nato 5 m naprej).",
    abc: ["Dvojni signal (barva + smer), start iz hrbta.", "Barvni signal.", "Signal z roko, start iz preže."],
    napaka: ["Napačen prvi korak (proti signalu).", "»Glej barvo, ne trenerja.«"],
  },
  2: {
    ime: "zrcalo – sledi partnerju",
    opis: "Para obrnjena drug proti drugemu na razdalji 2 m: vodja se 3–5 s giblje bočno (2 stožca 4 m narazen), nato šprinta 5–8 m naprej; sledilec ga zrcali in poskuša ujeti (dotik hrbta).",
    signal: "Gibanje partnerja (kot nasprotnik na tekmi)",
    partner: "Zrcalo: vodja po bočnem gibanju šprinta 5–8 m naprej, sledilec reagira in ga lovi; po vsakem šprintu zamenjata vlogi.",
    abc: ["Vodja lahko šprinta naprej ali nazaj (obrat).", "Šprint samo naprej.", "Bočno gibanje počasneje, šprint 5 m."],
    napaka: ["Sledilec gleda noge namesto bokov partnerja.", "»Glej boke in trup – tja gre telo.«"],
  },
  3: {
    ime: "do žoge – prehod",
    opis: "Trener poda žogo v prostor 8–10 m pred dvema igralcema; kdo prej sprejme žogo in jo ustavi na črti, dobi točko (brez telesnega stika – vsak teče po svoji progi).",
    signal: "Podana žoga (kot izgubljena ali osvojena žoga)",
    partner: "Partner poda žogo v eno od dveh vratc 8 m levo ali desno; tekmovalec šprinta, sprejme in ustavi žogo; po vsakem šprintu zamenjata vlogi.",
    abc: ["Žoga po zraku, sprejem in takoj podaja nazaj.", "Žoga po tleh v eno od dveh smeri.", "Žoga po tleh naravnost, 6 m."],
    napaka: ["Igralec šprinta pred podajo (ugiba).", "»Teci, ko žoga zapusti nogo.«"],
  },
  4: {
    ime: "iz različnih položajev",
    opis: "Start iz hrbta, sede, leže na trebuhu ali bočno → na ploskanje obrat in šprint 10 m (položaj se menja po vsaki ponovitvi).",
    signal: "Zvočni signal (ploskanje) in obrat",
    partner: "Partner izbere položaj in da signal (ploskanje) → obrat in šprint 10 m; po vsakem šprintu zamenjata vlogi.",
    abc: ["Start leže na trebuhu z obratom za 180°.", "Start iz hrbta ali sede.", "Start bočno iz preže."],
    napaka: ["Pri obratu igralec stopi nazaj, preden steče.", "»Obrni se na mestu in prvi korak takoj naprej.«"],
  },
};

/** Dražljaj iz naslova vaje (za rubriko Ogrevanje). */
export function drazljajIzNaslova(n: string): SprintDrazljaj {
  return Object.values(SPRINT_DRAZLJAJI).find((d) => n.includes(d.ime)) ?? SPRINT_DRAZLJAJI[1];
}
