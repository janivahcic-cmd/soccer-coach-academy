// Vaje metodične lestvice (lib/lestvica-vaj.ts) v programu priprav 11. 1. – 13. 3. 2027.
// Vsaka zamenja vajo, ki se v programu ponovi (sproščen rondo, ponovljen zaključek, predložek, 1 proti 1 …);
// minute, del treninga in tema dneva ostanejo. Zaporedje sledi lestvici: T2–T3 par/trojka/sredine → T4–T5 situacije in 1 proti 1 + 1
// → T6 razbremenitev (dinamična tehnika) → T8 moštvo v obrambi. Brez imen igralcev.
import type { Trening, Vaja } from "./treningi.ts";
import { LESTVICA_VAJ } from "./lestvica-vaj.ts";

type VstavekL = { id: string; st: number; prej: string; vaja: string; napake: { napaka: string; popravek: string }[]; odmerek?: string; tema?: [string, string] };

export const VSTAVKI_LESTVICA: VstavekL[] = [
  { id: "2027-01-21", st: 5, prej: "Zaključek po zidu", vaja: "lv-trojka-tretji-igralec", odmerek: "2 × 4 min, 1 min odmora (povratna podaja + tretji, nato dvojna + tretji)",
    napake: [{ napaka: "Tretji steče prezgodaj in čaka v prostoru.", popravek: "Tek se začne ob povratni podaji – »Tretji – teci zdaj!«" }] },
  { id: "2027-01-25", st: 5, prej: "Predložek proti branilcem", vaja: "lv-romb-globina-tretji", odmerek: "3 × 3 min (različice a–c), 20 s menjava",
    napake: [{ napaka: "Romb se zoži, razdalje 5–6 m.", popravek: "Ustavi in postavi 10 m razdalje; sprednji se odkrije šele, ko je romb širok." }] },
  { id: "2027-01-28", st: 6, prej: "Rondo 5v2", vaja: "lv-obr-sredine", odmerek: "3 × 2 min (3:1, nato 4:1), 45 s odmora",
    napake: [{ napaka: "Branilec teče za žogo in ne zapira linije.", popravek: "Najprej stopi v linijo med igralcema, šele nato napade žogo." }] },
  { id: "2027-02-01", st: 2, prej: "Izbijanje pred napadalcem", vaja: "lv-obr-1v1-vrata-klobucki", odmerek: "5 × 45 s, 45 s odmora (3 vrata)",
    napake: [{ napaka: "Branilec stoji frontalno in ga napadalec preigra na obe strani.", popravek: "Bočna drža, usmeri na šibkejšo nogo in proti robu polja." }] },
  { id: "2027-02-01", st: 4, prej: "Igra 7v7: pritisk na sprožilec", vaja: "lv-obr-mostvo-cez-linije-vrata", odmerek: "3 × 6 min, 2 min odmora: (a) čez linijo, (b) na vrata, (c) čez linijo in na vrata",
    tema: ["igra 7v7 s pritiskom", "moštvo v obrambi čez linije in na vrata (10 : 10 + 2)"],
    napake: [{ napaka: "Ob izgubi žoge igralci gledajo, namesto da se postavijo v formacijo.", popravek: "Pravilo: v 3 s v obrambno postavitev, sicer točka nasprotniku." }] },
  { id: "2027-02-01", st: 5, prej: "Rondo 5v2", vaja: "lv-io-menjava-mest", odmerek: "4 × 2 min, 1 min odmora (2 + 2 : 2 + 2)",
    napake: [{ napaka: "Igralec poda prostemu in ostane na mestu.", popravek: "»Podaj in zamenjaj!« – menjava takoj, sicer žoga nasprotniku." }] },
  { id: "2027-02-04", st: 5, prej: "Zaključek po kombinaciji", vaja: "lv-situacija-sredina", odmerek: "6–8 ponovitev, menjava vlog po 3",
    napake: [{ napaka: "Globinska podaja pride v hrbet napadalca.", popravek: "Napadalec pokaže nogo, podaja na nogo stran od branilca." }] },
  { id: "2027-02-08", st: 5, prej: "1v1 v kanalu", vaja: "lv-obr-1v1-plus", odmerek: "6 ponovitev po 15 s na branilca (1 proti 1 + 1, nato + 2 čez linijo)",
    napake: [{ napaka: "Branilec skoči na žogo, prosti ostane sam.", popravek: "Stoj med njima, bližje žogi; počakaj napako ali slab prvi dotik." }] },
  { id: "2027-02-11", st: 4, prej: "Predložek proti branilcem", vaja: "lv-situacija-bok", odmerek: "6 ponovitev na stran (desno, levo)",
    napake: [{ napaka: "Napadalec teče naravnost v vratnico in ga branilec vidi.", popravek: "Najprej stran od gola, nato ostro k bližnji vratnici v trenutku podaje krila." }] },
  { id: "2027-02-11", st: 6, prej: "Rondo 5v2", vaja: "lv-io-tri-barve", odmerek: "4 × 1:30, 45 s odmora (tri barve 4 + 4 : 4)",
    napake: [{ napaka: "Barva, ki izgubi žogo, se ne odzove takoj.", popravek: "Odštevaj na glas 5 s pritiska; brez pritiska točka nasprotniku." }] },
  { id: "2027-02-16", st: 3, prej: "Zaključek po kombinaciji", vaja: "lv-dinamicna-po-prostoru", odmerek: "3 × 3 min nizke intenzivnosti, 1 min odmora (razbremenitev)",
    napake: [{ napaka: "Akcija se začne, preden trikotnik stoji.", popravek: "»Najprej oblika, potem akcija!« – trener zaustavi in pokaže razdalje." }] },
  { id: "2027-02-22", st: 5, prej: "4 + 2 proti 4", vaja: "lv-obr-trojka-cetvorka", odmerek: "2 × 5 min, 1 min odmora (2 + 3 : 3, nato 2 + 4 : 4) – srednja intenzivnost, napadalci v teku, ne v šprintu (razbremenitev težkega dne)",
    napake: [{ napaka: "Branilca ob žogi napadeta oba, prostor za njima ostane prazen.", popravek: "Eden napade, drugi varuje po diagonali – »Ti greš, jaz varujem!«" }] },
  { id: "2027-02-23", st: 4, prej: "Igra s prvo tretjino", vaja: "lv-io-vkljucevanje-v-napad", odmerek: "3 × 7 min, 1:30 odmora – metoda igre (situacijska priprava)",
    napake: [{ napaka: "Branilci se ne vključijo v napad, ko je žoga v srednji coni.", popravek: "Prehod v napadalno cono šteje le, če je vključen igralec iz zadnje cone." }] },
  { id: "2027-02-25", st: 6, prej: "Rondo 5v2", vaja: "lv-io-menjava-prostora", odmerek: "3 × 1:30, 45 s odmora (prehod v šprintu)",
    napake: [{ napaka: "Po menjavi prostora igralci tečejo počasi, nasprotnik jih prehiti.", popravek: "Menjava v šprintu, prvi v novem prostoru takoj ponudi podajo." }] },
  { id: "2027-03-01", st: 3, prej: "Linija štirih", vaja: "lv-obr-mostvo-tocke", odmerek: "Po točkah 2 × 1 min · z nogo 2 × 1:30 · z roko 2 × 1 min (priprava na srednji blok)",
    napake: [{ napaka: "Linija se ne premakne skupaj; nastane luknja med 4 in 5.", popravek: "Žoga se premakne – premaknemo se vsi; razdalja med branilci do 10 m." }] },
  { id: "2027-03-11", st: 4, prej: "Zaključek po kombinaciji", vaja: "lv-io-cez-linijo-gol", odmerek: "2 × 4 min, 1 min odmora (svežina, kratke akcije)",
    napake: [{ napaka: "Po prehodu čez linijo igralec čaka potrditev in zamudi zaključek.", popravek: "Potrditev s prvim dotikom, zaključek najkasneje v 3 dotikih." }] },
  { id: "2027-03-02", st: 2, prej: "Igra štirih trenutkov", vaja: "lv-io-dotiki-po-conah", odmerek: "3 × 5 min, 1:30 odmora (srednja intenzivnost)",
    napake: [{ napaka: "V napadalni coni igralec sprejme in šele nato išče rešitev.", popravek: "Pogled pred sprejemom; v napadalni coni samo prvi dotik – tudi zaključek." }] },
];

const OPREMA = (goli: boolean) => ["žoge", "stožci in klobučki", "markirne majice (2–3 barve)", ...(goli ? ["vrata (mala ali velika)"] : [])];

export function vstaviLestvico(treningi: Trening[]) {
  for (const x of VSTAVKI_LESTVICA) {
    const t = treningi.find((k) => k.id === x.id);
    const i = t?.vaje.findIndex((v) => v.st === x.st) ?? -1;
    if (!t || i < 0) throw new Error(`Lestvica: ni vaje ${x.st} v ${x.id}`);
    const stara = t.vaje[i];
    if (!stara.naslov.includes(x.prej)) throw new Error(`Lestvica: ${x.id} vaja ${x.st} je »${stara.naslov}«, pričakovano »${x.prej}«`);
    const b = LESTVICA_VAJ.find((v) => v.id === x.vaja);
    if (!b) throw new Error(`Lestvica: ni vaje ${x.vaja}`);
    const diagram = structuredClone(b.diagram);
    diagram.naslov = `Vaja ${stara.st}: ${diagram.naslov}`;
    const nova: Vaja = {
      st: stara.st, naslov: b.naslov, zacetek: stara.zacetek, konec: stara.konec, del: stara.del ?? "glavni",
      cilj: b.namen, prostor: b.prostor, igralci: b.igralci, oprema: OPREMA(!!diagram.goli?.length),
      potek: b.izvedba, izvedba: b.izvedba, pravila: [`Odmerek: ${x.odmerek ?? b.odmerek}`, `PHV: ${b.phv}`],
      poudarki: b.klici, principi: stara.principi ?? [], progresija: [b.ravni.A], regresija: [b.ravni.C],
      abc: b.ravni, intervali: x.odmerek ?? b.odmerek, napake: x.napake, diagram,
      merila: stara.merila, kognitivniCilj: stara.kognitivniCilj,
      povezavaSTekmo: `Metodična lestvica (${b.skupina}) – vstavljena v program priprav; prej »${stara.naslov}«, ki je v programu še drugje.`,
    };
    t.vaje[i] = nova;
    if (x.tema && t.tema.includes(x.tema[0])) t.tema = t.tema.replace(x.tema[0], x.tema[1]);
    t.posebnosti = [...(t.posebnosti ?? []), `Metodična lestvica: vaja ${stara.st} je »${b.naslov}« (prej »${stara.naslov}«).`];
  }
}

/** Kje je vaja lestvice v programu (za prikaz pri vaji). */
export function kjeVProgramu(vajaId: string) {
  return VSTAVKI_LESTVICA.filter((x) => x.vaja === vajaId).map((x) => ({ id: x.id, st: x.st }));
}
