// Standard priprave treninga U-15 (od 21. 12. 2026): vsak trening poveže
// KAJ ŽELIMO V IGRI → KAJ MORA IGRALEC PREPOZNATI → KATERO ODLOČITEV SPREJME → KAKO JO IZVEDE → ALI JO UPORABI NA TEKMI.
// Koraki 1, 3, 4 in 5 pridejo iz treninga (cilj, učni izidi); korak 2 iz kognitivnega cilja glavne vaje ali iz spodnjega seznama.
import type { Trening } from "./treningi.ts";

/** Kaj mora igralec prepoznati – za treninge, kjer glavna vaja nima kognitivnega cilja. */
const PREPOZNAJ: Record<string, string> = {
  "2027-01-11": "Kdaj se v rondu odpre razcepna linija med branilcema – tudi ko je utrujen.",
  "rezerva-2027-01-13": "Ali je šestica prosta za napadalcem ali je treba igrati mimo prve linije prek bočnega.",
  "2027-01-14": "Kam branilec usmerja napadalca in kdaj je trenutek za odvzem (napadalec spusti žogo predaleč).",
  "rezerva-2027-01-15": "Kje je prosti igralec v strukturi gradnje in kdo ga pokriva.",
  "2027-01-18": "Ali je žoga na glavi ali za hrbtom – izbij stran od sredine ali zavaruj.",
  "2027-01-19": "Kdaj tretji igralec začne vtek – ko ima soigralec žogo obrnjeno naprej.",
  "2027-01-21": "Ali je prehod 3 proti 2 ali 2 proti 2 – napadi takoj ali počakaj na podporo.",
  "2027-01-23": "Kako nasprotna ekipa brani in kje ima prostor.",
  "2027-01-25": "Na katero nogo napadalec vodi in kam ga lahko usmerim.",
  "2027-01-26": "Kje je nasprotnikov prosti igralec, ko vezna trojka zapira sredino.",
  "2027-01-28": "Ali je vtek za rez nazaj, na prvo vratnico ali strel – glede na položaj branilcev.",
  "rezerva-2027-01-29": "Svoja vloga pri standardni situaciji in kje je prost prostor v gradnji.",
  "2027-02-01": "Sprožilec pritiska (podaja nazaj, slab prvi dotik, podaja na rob) in prvi pogled naprej po odvzemu.",
  "2027-02-02": "Kdaj nasprotnikov centralni ne more igrati naprej – skupni skok v pritisk.",
  "2027-02-04": "Po osvojitvi v coni pritiska: kje je velik gol in kdo je prost za hitro podajo naprej.",
  "2027-02-06": "Ali je naš pritisk usklajen – kdo zapira podajo, kdo napade žogo.",
  "2027-02-08": "Ali je žoga zaprta ali odprta – linija stopi naprej ali se umakne.",
  "2027-02-09": "Ali nasprotnik igra kratko ali dolgo – pritisk ali spust za drugo žogo.",
  "2027-02-11": "Po odvzemu: je pot do gola prosta za protinapad 4 proti 3 ali je treba zavarovati žogo.",
  "rezerva-2027-02-12": "Sprožilci pritiska nasprotnika na tekmi in svoja vloga pri prekinitvah.",
  "2027-02-15": "Kdaj je branilec na napačni nogi – trenutek za finto in pospešek.",
  "2027-02-16": "Kaj je moj individualni cilj in kje ga lahko uporabim v igri.",
  "2027-02-18": "Kateri soigralec je v steni prost za odbitek in kje je prostor za strel.",
  "2027-02-22": "Po izgubi: ali lahko v 5 s zaprem sredino ali se umaknem v blok.",
  "2027-02-25": "Prva podaja po osvojitvi: ven na krilo ali v hrbet linije – kdo že teče.",
  "2027-03-01": "Pritisk – kritje – ravnotežje: kdo napade žogo, kdo krije, kdo zapira prostor.",
  "2027-03-04": "Kje pade žoga in kdo je moj igralec pri kotu ali prostem strelu.",
  "2027-03-11": "Ali se branilci vračajo hitreje kot mi – zaključi takoj ali počakaj na podporo.",
  "2027-03-12": "Sprožilci pritiska nasprotnika 13. 3. in svoja naloga pri kotih.",
  "2027-01-12": "Kje je prosta vratca za sprejem – pogled pred žogo.",
  "rezerva-2027-01-12-b": "Kam usmeriti napadalca: na stran ali v sredino, kjer pomaga soigralec.",
  "rezerva-2027-01-14-b": "Kje je senca nasprotnika in kdaj prestopiti iz nje.",
  "2027-01-16-b": "V katerem koridorju je prostor in kdo ga zaseda.",
  "rezerva-2027-01-18-b": "Ali je podaja mimo sence odprta ali moram se premakniti.",
  "rezerva-2027-01-19-b": "Ali je posest varna ali je čas za prenos v drugo cono.",
  "rezerva-2027-01-21-b": "Koga je pritisk pustil prostega v prvi coni.",
  "rezerva-2027-01-23-b": "Svoj individualni opazovalni cilj v igri.",
};

/** Šest vprašanj usmerjenosti proti golu – preverimo jih na vsakem treningu. */
export const VPRASANJA_PROTI_GOLU = [
  "Ali igralec vidi možnost napredovanja?",
  "Ali lahko igra naprej z enim ali dvema dotikoma?",
  "Ali mora najprej zavarovati posest?",
  "Podaja, vodenje ali kombinacija – kaj je boljše?",
  "Ali soigralci ustvarjajo podporo in globino?",
  "Ali po osvojitvi ekipa hitro prepozna protinapad?",
];

/** Vprašanja usmerjene igre po temi tedna spomladi (P1–P13). */
const VPRASANJA_POMLAD: Record<number, string[]> = {
  1: ["Ali imamo v gradnji igralca več (vratar, centralna in 6 proti njihovi prvi liniji)?", "Ali centralni z vodenjem privabi napadalca, preden poda?", "Je prosti igralec za prvo linijo – igramo skozi ali mimo prek bočnega?", "Ali po preigrani prvi liniji takoj igramo naprej z 1–2 dotikoma?", "Kdaj nasprotnik sproži pritisk – podaja nazaj, slab sprejem, podaja na rob?", "Ali po izgubi v gradnji ekipa takoj zapre sredino?"],
  2: ["Ali 8 ali 10 stoji med linijama, v hrbtu nasprotnikovega vezista?", "Ali podajalec vidi igralca med linijama in poda na daljšo nogo?", "Ali sprejemalec pred sprejemom pogleda čez ramo – obrat ali odložitev?", "Ali je tretji igralec že v gibanju, ko gre podaja med linije?", "Kdo je prosti igralec, ko nasprotnik zapre sredino?", "Ali po izgubi v 5 s pritisnejo najbližji trije?"],
  3: ["Ali je blok kompakten – razdalja med linijami največ 10–12 m?", "Kdo napade žogo, kdo krije, kdo zapira prostor (pritisk – kritje – ravnotežje)?", "Kdaj srednji blok stopi naprej (sprožilec) in kdaj ostane?", "Ali gre po osvojitvi prvi pogled naprej?", "Protinapad ali varovanje posesti – koliko nasprotnikov je za žogo?", "Ali ekipa po odločitvi za varovanje posesti žogo zavaruje in se razširi?"],
  4: ["Ali krilo dobi žogo v 1v1 s prostorom pred seboj?", "1v1 ali 2v1 s prekrivanjem – kdaj se bočni vključi?", "Ali so pred predložkom v kazenskem prostoru 3 vteki (prva vratnica, druga vratnica, rez nazaj)?", "Predložek ali rez nazaj – kje je prost prostor?", "Ali branilci pri obrambi predložka vidijo žogo in igralca hkrati?", "Ali je nekdo na robu kazenskega prostora za drugo žogo?"],
  5: ["Ali so koridorji zasedeni (največ 2 v koridorju, krila na črti)?", "Ali imamo globino – nekdo napada hrbet linije?", "Ali žogo prenesemo na šibkejšo stran, ko je močna zaprta?", "Ali sprejem v polprostoru odpre pot naprej?", "Ali je za žogo vedno zavarovanje 3 + 1?", "Ali zavarovanje ob izgubi takoj ustavi protinapad?"],
  6: ["Kje je po osvojitvi izhod iz cone pritiska – ven na krilo ali v hrbet linije?", "Ali gre prva podaja po osvojitvi stran od pritiska?", "Ali se v protinapad vključita 2 igralca od zadaj?", "Protinapad ali zadržanje – koliko branilcev je za žogo?", "Ob izgubi: protipritisk ali umik v sredino?", "Ali je sredina zaščitena, ko se umikamo?"],
  7: ["Kateri je moj individualni cilj (IDP) danes?", "Kje v igri pride situacija za moj IDP?", "Ali sem pri sprejemu odprt proti smeri igre?", "Ali iščem tretjega igralca v kombinaciji?", "Ali ohranim kakovost pri nižjem tempu?", "Kako bom IDP pokazal na naslednji tekmi?"],
  8: ["V katerem trenutku igre smo – napad, izguba, obramba, osvojitev?", "Ali gradnja preigra prvo linijo nasprotnika?", "Ali po izgubi sledi 5 s pritiska ali umik?", "Ali gre po osvojitvi prvi pogled naprej?", "Ali vsak pozna svojo vlogo pri kotu in prostem strelu?", "Ali smo na drugi žogi po standardni situaciji?"],
  9: ["Ali igralec pred sprejemom pogleda čez ramo?", "Ali sprejme v smeri naslednje podaje?", "Ali lahko igra z 1–2 dotikoma?", "Ali je žoga odprta ali zaprta?", "Ob zaprti žogi: ali zadnja linija skupaj stopi naprej?", "Ob odprti žogi: ali se linija pravočasno umakne?"],
  10: ["Kateri sprožilec pritiska je viden – podaja nazaj, slab sprejem, podaja na rob?", "Ali prvi napadalec usmeri gradnjo na bok?", "Ali vsi skočijo v pritisk istočasno?", "Ali je prostor za pritiskom zaprt (vezna in zadnja linija sledita)?", "Proti njihovemu pritisku: ali privabimo in preigramo prvo linijo?", "Kdaj je bolje igrati dolgo za drugo žogo?"],
  11: ["Ali je strel prava odločitev ali podaja bolje postavljenemu soigralcu?", "Ali so pred predložkom v kazenskem prostoru 3 vteki?", "Ali zaključimo z 1–2 dotikoma?", "Rez nazaj, prva vratnica ali strel – kje je prostor?", "Ali po izgubi v zaključni tretjini takoj pritisnemo (5 s)?", "Ali je zavarovanje za napadom pripravljeno na protinapad?"],
  12: ["Kje ima nasprotnik prosti prostor in kako ga izkoristimo?", "Kako nasprotnik gradi – kdaj sprožimo pritisk?", "Kateri koridor je naš ključ tedna?", "Ali vsak pozna vlogo pri standardih v obrambi in napadu?", "Kdo je na drugi žogi pri standardni situaciji?", "Ali v igri uporabljamo načrt tekme ali smo se vrnili v navado?"],
  13: ["Kateri princip modela igre sem v sezoni najbolj izboljšal?", "Ali ekipa sama izbere pravilo in ga izvede?", "Ali kapetan vodi ekipo brez trenerja?", "Ali v igri iščemo tretjega igralca?", "Kako sem napredoval na testih od januarja?", "Kaj je moj poletni cilj?"],
};

/** Vprašanja za trening: spomladi po temi tedna (P1–P13), sicer splošnih 6. */
export function vprasanjaTreninga(t: Pick<Trening, "sklop">): string[] {
  const m = /^Pro program pomlad · P(\d+)/.exec(t.sklop ?? "");
  return (m && VPRASANJA_POMLAD[Number(m[1])]) || VPRASANJA_PROTI_GOLU;
}

export const OPOMBA_NEPOSREDNO =
  "Neposredna igra ne pomeni vedno dolge podaje ali igre na silo: najkrajša učinkovita pot proti golu je odvisna od prostora, časa in položaja nasprotnikov.";

export type KorakVerige = { st: number; naslov: string; besedilo: string };

export function verigaTreninga(t: Trening): KorakVerige[] | null {
  if (!t.ucniIzidi || !t.ciljTreninga) return null;
  // Taktični sprožilec: prva glavna vaja s principi modela igre (blok moči, testi in šprinti nimajo principov).
  // Stalni petkov rondo ima enak kognitivni cilj vsak teden – za verigo vzamemo vajo teme tedna.
  const glavne = t.vaje.filter((v) => v.del === "glavni" && v.kognitivniCilj && !(v.naslov.startsWith("Rondo") && /hitrost igre/.test(v.naslov)));
  const takticne = glavne.filter((v) => v.principi?.length);
  // MD-1 (pomlad): igra teme tedna je zadnja glavna vaja (pred njo so šprinti in standardi).
  const izbrana = /MD-1\)/.test(t.datum) && t.sklop?.startsWith("Pro program pomlad") ? takticne[takticne.length - 1] : takticne[0];
  const prepoznaj = (izbrana ?? glavne[0])?.kognitivniCilj ?? PREPOZNAJ[t.id];
  if (!prepoznaj) return null;
  return [
    { st: 1, naslov: "Kaj želimo v igri", besedilo: t.ciljTreninga },
    { st: 2, naslov: "Kaj mora igralec prepoznati", besedilo: prepoznaj },
    { st: 3, naslov: "Katero odločitev sprejme", besedilo: t.ucniIzidi.odlocitev },
    { st: 4, naslov: "Kako jo izvede", besedilo: t.ucniIzidi.kaj },
    { st: 5, naslov: "Ali jo uporabi na tekmi", besedilo: t.ucniIzidi.prenos },
  ];
}
