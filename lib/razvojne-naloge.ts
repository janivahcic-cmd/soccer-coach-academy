// Igralec v središču: ista igra, različna razvojna naloga + 6-tedenski cikel s samooceno.
// Opisano s svojimi besedami; brez imen igralcev.

export const NACELO_NALOG =
  "Isti trening ne pomeni iste razvojne naloge. Igra ostane skupna, a vsak igralec ima svoj cilj, ki ga trener opazuje in mu da kratko povratno informacijo. Ne gradimo samo na slabostih – sistematično razvijamo tudi prednosti, ker so to igralčeve prihodnje kvalitete.";

/** Primer: ena igra, tri naloge. */
export const PRIMER_NALOG = {
  igra: "Igra 5 proti 5 + 2 nevtralna – skupni cilj: posest in napredovanje skozi linije.",
  naloge: [
    { igralec: "Vezist A (dober v tehniki, prepozno pogleda)", naloga: "Pogled pred sprejemom in odprto telo.", opazuj: "Ali se ozre, preden žoga pride (da/ne pri 10 sprejemih)." },
    { igralec: "Vezist B (varen, igra samo vstran)", naloga: "Prepoznati trenutek za podajo naprej skozi linijo.", opazuj: "Število podaj naprej, ko je bila linija odprta." },
    { igralec: "Napadalec (močan, težko se odkrije)", naloga: "Hitreje se odkriti nasprotniku in spremeniti smer.", opazuj: "Prosti sprejemi po spremembi smeri." },
  ],
};

export const KORAKI_NALOG: [string, string][] = [
  ["Pred treningom", "Določi skupni taktični cilj vaje in za 3–5 igralcev njihovo nalogo (ena naloga, ena opazovalna točka)."],
  ["Med treningom", "Opazuj samo te točke; povratna informacija kratka (1 stavek) in individualna, v odmoru med serijami."],
  ["Po treningu", "Vprašaj: »Kaj je bila tvoja naloga? Kdaj ti je uspelo?« – preveri, ali je razumel."],
  ["Čez tedne", "Ena naloga traja več treningov – sprememba pride s ponavljanjem in prenosom v različne igre, ne v enem treningu."],
];

/** 6-tedenski razvojni cikel – igralec najprej oceni sam. */
export const CIKEL_6_TEDNOV: { teden: string; kaj: string }[] = [
  { teden: "Teden 1", kaj: "Kratek pogovor: 1 prednost za nadgradnjo + 1 področje za izboljšanje; skupaj zapišemo cilj in kako ga bomo opazovali." },
  { teden: "Tedni 2–5", kaj: "Naloga v skupnih igrah (2–3-krat na teden); trener zapiše opažanje po vsakem drugem treningu (stran Razvoj → zapisi)." },
  { teden: "Teden 6", kaj: "Igralec najprej sam: največji napredek, kje ima še težave, kaj želi naprej. Nato trener doda svojo oceno in dokaz (zapis, posnetek)." },
];

export const VPRASANJA_SAMOOCENE: string[] = [
  "Kje si v zadnjih 6 tednih najbolj napredoval?",
  "V katerih situacijah ti še ne gre?",
  "Kaj bi rad izboljšal v naslednjem ciklu?",
  "Kako bova vedela, da ti je uspelo?",
];

export const OPOMBE_NALOG: string[] = [
  "Vprašanja primerna starosti – ne smejo postati dodaten pritisk.",
  "Napaka je priložnost za učenje: najprej ugotovi, zakaj se je zgodila (pogled, položaj telesa, branje nasprotnika), nato situacija na treningu.",
  "Pri U-15 upoštevaj biološko zrelost: dva igralca iste starosti imata lahko povsem različne potrebe.",
  "Uspeh akademije merimo dvojno: rezultat ekipe in napredek posameznika.",
];
