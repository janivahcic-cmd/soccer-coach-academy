// Center kakovosti 100 %: dopolni SAMO prazna polja glavnih vaj (ravni A/B/C, napake, progresija, regresija,
// odmerek, rotacije, principi). Besedilo je po vrsti vaje (šprint, moč, test, zaključek, rondo, 1 proti 1, prekinitve, igra),
// odmerek je izračunan iz minut vaje. Obstoječega besedila ne spreminja. Kliče se zadnja v lib/treningi.ts. Brez imen igralcev.
import type { Trening, Vaja } from "./treningi.ts";

type Vrsta = "test" | "sprint" | "moc" | "zakljucek" | "standardne" | "rondo" | "duel" | "tehnika" | "igra";

const prazno = (x: unknown) => x == null || (Array.isArray(x) ? x.length === 0 : String(x).trim() === "");
const min = (s: string) => parseInt(String(s).replace(/[^\d]/g, ""), 10) || 0;

export function vrstaVaje(v: Vaja): Vrsta {
  const n = v.naslov;
  if (/test/i.test(n)) return "test";
  if (/moč(?!-hitrost)|program moči|lastno težo/i.test(n)) return "moc";
  if (/šprint|hitrost|pospešek|interval|kontrastne|odriv/i.test(n)) return "sprint";
  if (/standardne|prekinitve|koti|prosti stre/i.test(n)) return "standardne";
  if (/zaključ|predložek|reakcija iz kazenskega/i.test(n)) return "zakljucek";
  if (/rondo/i.test(n)) return "rondo";
  if (/1v1|1 proti 1|finta/i.test(n)) return "duel";
  if (/tehnične postaje/i.test(n)) return "tehnika";
  return "igra";
}

function serije(d: number): string {
  const n = d >= 24 ? 4 : d >= 15 ? 3 : 2;
  const delo = Math.max(2, Math.floor(((d - (n - 1)) / n) * 2) / 2);
  return `${n} × ${String(delo).replace(".", ",")} min / 1 min (skupaj ${d} min)`;
}

const ODMEREK: Record<Vrsta, (d: number) => string> = {
  test: (d) => `Po protokolu testa (${d} min z ogrevanjem na postaji); vsak igralec 1 veljaven poskus, pri šprintu in CMJ najboljši od 2.`,
  sprint: (d) => `${d} min: 2 seriji × 5–6 ponovitev; odmor 30–45 s med ponovitvami (hoja nazaj), 2 min med serijama – vsaka ponovitev na največji hitrosti.`,
  moc: (d) => `${d} min: 2–3 kroge po vajah, 40 s dela / 20 s menjave v paru, 90 s med krogi; tehnika pred številom ponovitev.`,
  zakljucek: (d) => `${d} min neprekinjeno v 2–3 kolonah; vsak igralec 6–10 zaključkov, med ponovitvami aktiven odmor v koloni.`,
  standardne: (d) => `${d} min: vsaka različica 3–4 ponovitve s polno hitrostjo, vmes 30 s razlage na mestu.`,
  rondo: (d) => serije(d),
  duel: (d) => `${d} min: akcije po 6–8 s, 1 : 3 delo/odmor; vsak igralec 8–10 akcij.`,
  tehnika: (d) => `${d} min: 4 postaje po ${Math.max(2, Math.floor(d / 4))} min, menjava na znak.`,
  igra: (d) => serije(d),
};

const ROTACIJE: Record<Vrsta, string> = {
  test: "Skupine po 7–8 na postajo, menjava postaj na znak; vratarji z vratarskim trenerjem.",
  sprint: "Pari ali trojke izmenično; kdor čaka, se vrača s hojo (aktiven odmor), naslednji štarta na znak.",
  moc: "V paru: eden dela, drugi šteje in popravlja tehniko; menjava po vsaki seriji.",
  zakljucek: "Po zaključku igralec preide v naslednjo kolono (podajalec → zaključevalec → pobiralec); po polovici menjava strani.",
  standardne: "Po 3 ponovitvah menjava izvajalcev; po vsaki različici napad in obramba zamenjata vlogi.",
  rondo: "Kdor izgubi žogo ali naredi napako, gre v sredino; po vsaki seriji menjava skupin v sredini.",
  duel: "Po vsaki akciji napadalec ↔ branilec; po seriji koloni zamenjata stran.",
  tehnika: "Skupine po 7 krožijo po postajah v smeri urinega kazalca.",
  igra: "Po vsaki seriji igralci iz menjave vstopijo; po polovici ekipe zamenjata vloge ali strani.",
};

const NAPAKE: Record<Vrsta, { napaka: string; popravek: string }[]> = {
  test: [
    { napaka: "Igralec štarta pred znakom ali ne konča do črte.", popravek: "Štart iz mirovanja na znak, merilo do črte; neveljaven poskus ponovi po odmoru." },
    { napaka: "Premalo ogrevanja pred največjim naporom.", popravek: "Pred testom enako ogrevanje kot v T1 – primerljivost rezultatov." },
  ],
  sprint: [
    { napaka: "Ponovitve so počasnejše, ker je odmor prekratek.", popravek: "Polni odmor; kakovost pred količino – ko hitrost pade, serija se konča." },
    { napaka: "Pokončen prvi korak, kratki zamahi rok.", popravek: "Nagib naprej, močan odriv, roke ob telesu od bokov do brade." },
  ],
  moc: [
    { napaka: "Koleno pada noter pri počepu ali izpadnem koraku.", popravek: "Koleno nad prsti, počasneje in krajši razpon." },
    { napaka: "Hitenje s ponovitvami na račun tehnike.", popravek: "Tempo 2 s dol, 1 s gor; partner šteje in ustavi, ko tehnika pade." },
  ],
  zakljucek: [
    { napaka: "Zaključevalec gleda žogo in ne gola/vratarja.", popravek: "Pred zadnjim dotikom pogled na vratarja; izberi kot, preden žoga pride." },
    { napaka: "Prepočasna izvedba – vratar se postavi.", popravek: "Največ 2 dotika; prvi dotik naprej v smer strela." },
  ],
  standardne: [
    { napaka: "Igralci ne vedo svojega mesta – izgubljen čas.", popravek: "Pred izvedbo klic različice in vsak pokaže svoje mesto." },
    { napaka: "Vsi stojijo – ni gibanja pred udarcem.", popravek: "Tek se začne, ko izvajalec dvigne roko; tek v prostor, ne k žogi." },
  ],
  rondo: [
    { napaka: "Igralec sprejme z obrnjenim telesom proti žogi in izgubi čas.", popravek: "Odprto telo, sprejem z oddaljeno nogo, pogled pred sprejemom." },
    { napaka: "Branilca pritiskata vsak zase.", popravek: "Prvi zapre podajo, drugi pokriva sredino – skupen sprožilec." },
  ],
  duel: [
    { napaka: "Branilec se zaleti v duel in je preigran.", popravek: "Zmanjšaj razdaljo, upočasni, bočna drža; odvzem, ko je žoga daleč od noge." },
    { napaka: "Napadalec vodi naravnost v branilca.", popravek: "Spremeni hitrost in smer pred branilcem; finta na 1–2 m." },
  ],
  tehnika: [
    { napaka: "Postaja brez cilja – igralec samo ponavlja.", popravek: "Vsak igralec pove svoj individualni cilj in šteje uspešne ponovitve." },
    { napaka: "Premalo dotikov z žogo, preveč čakanja.", popravek: "Ena žoga na igralca; čakanje največ 2 igralca na mesto." },
  ],
  igra: [
    { napaka: "Igralci ne preverijo prostora pred sprejemom.", popravek: "Pogled čez ramo pred vsako podajo; trener ustavi in vpraša »Kaj si videl?«" },
    { napaka: "Po izgubi žoge ekipa obstoji.", popravek: "5 s takojšnjega pritiska najbližjih treh, ostali zaprejo sredino." },
  ],
};

const PROGRESIJA: Record<Vrsta, string[]> = {
  test: ["Ponovitev testa v T8 – primerjava z izhodiščem T1."],
  sprint: ["Štart na vidni znak ali iz drugega položaja (sede, obrnjen).", "Tekmovanje v parih na zadnji ponovitvi serije."],
  moc: ["Daljši čas pod obremenitvijo (3 s spust) ali enonožna različica.", "Dodaj skok na koncu (eksplozivno)."],
  zakljucek: ["Pasiven, nato aktiven branilec za zaključevalcem.", "Največ 2 dotika do strela."],
  standardne: ["Izvedba proti aktivni obrambi.", "Klic različice šele tik pred udarcem."],
  rondo: ["Največ 2 dotika.", "Tretji branilec ali manjši prostor."],
  duel: ["Branilec štarta bližje (manj časa za napadalca).", "Po odvzemu protinapad na mali gol."],
  tehnika: ["Dodaj časovni pritisk (štetje v 30 s).", "Izvedba s šibkejšo nogo."],
  igra: ["Omejitev dotikov ali manjši prostor.", "Dodatna točka za ključni vzorec vaje."],
};

const REGRESIJA: Record<Vrsta, string[]> = {
  test: ["Pri bolečini ali utrujenosti test prestavi; brez nadomestnega napora."],
  sprint: ["Krajša razdalja (5–10 m) in daljši odmor.", "Štart iz letečega teka namesto iz mirovanja."],
  moc: ["Krajši razpon gibanja, opora z roko.", "Manj ponovitev, enaka tehnika."],
  zakljucek: ["Brez branilca, večji gol ali mirujoča žoga.", "Prost prvi dotik."],
  standardne: ["Brez obrambe – samo gibanje in mesto.", "Ena različica namesto dveh."],
  rondo: ["Prost dotik.", "En branilec ali večji prostor."],
  duel: ["Branilec samo zapira (pasiven).", "Širši kanal."],
  tehnika: ["Brez časovnega pritiska.", "Močnejša noga, nato šibkejša."],
  igra: ["Večji prostor ali joker za ekipo z žogo.", "Brez omejitve dotikov."],
};

const PRINCIPI: Record<Vrsta, string[]> = {
  test: [], sprint: [], moc: [], tehnika: ["N1"],
  zakljucek: ["N6", "PN1"], standardne: ["N8"], rondo: ["N1", "N2"], duel: ["O1"], igra: ["N1", "O1", "PN1"],
};

function abc(v: Vaja, vrsta: Vrsta): NonNullable<Vaja["abc"]> {
  const p = v.progresija?.[0] ?? PROGRESIJA[vrsta][0];
  const r = v.regresija?.[0] ?? REGRESIJA[vrsta][0];
  return {
    A: `Zahtevneje: ${p}`,
    B: vrsta === "test" ? "Protokol testa brez sprememb." : "Pravila in odmerek, kot so zapisani.",
    C: `Lažje: ${r}`,
  };
}

const glavne = (t: Trening) => t.vaje.filter((v) => v.del === "glavni" || (!v.del && !/ogrev|ohlaj|aktivac/i.test(v.naslov)));

/** Dopolni prazna polja glavnih vaj vseh treningov. Vrne število dopolnjenih polj. */
export function dopolniKakovost(treningi: Trening[]): number {
  let n = 0;
  for (const t of treningi) {
    for (const v of glavne(t)) {
      const vrsta = vrstaVaje(v);
      const d = Math.max(0, min(v.konec) - min(v.zacetek));
      if (prazno(v.progresija) && vrsta !== "test") { v.progresija = PROGRESIJA[vrsta]; n++; }
      if (prazno(v.regresija) && vrsta !== "test") { v.regresija = REGRESIJA[vrsta]; n++; }
      if (prazno(v.progresija)) { v.progresija = PROGRESIJA[vrsta]; n++; }
      if (prazno(v.regresija)) { v.regresija = REGRESIJA[vrsta]; n++; }
      if (prazno(v.napake)) { v.napake = NAPAKE[vrsta]; n++; }
      if (!v.abc) { v.abc = abc(v, vrsta); n++; }
      if (prazno(v.intervali) && d) { v.intervali = ODMEREK[vrsta](d); n++; }
      if (prazno(v.rotacije)) { v.rotacije = ROTACIJE[vrsta]; n++; }
      if (prazno(v.principi) && PRINCIPI[vrsta].length) { v.principi = PRINCIPI[vrsta]; n++; }
    }
  }
  return n;
}
