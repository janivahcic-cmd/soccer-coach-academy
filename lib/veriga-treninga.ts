// Standard priprave treninga U-15 (od 21. 12. 2026): vsak trening poveže
// KAJ ŽELIMO V IGRI → KAJ MORA IGRALEC PREPOZNATI → KATERO ODLOČITEV SPREJME → KAKO JO IZVEDE → ALI JO UPORABI NA TEKMI.
// Koraki 1, 3, 4 in 5 pridejo iz treninga (cilj, učni izidi); korak 2 iz kognitivnega cilja glavne vaje ali iz spodnjega seznama.
import type { Trening } from "./treningi.ts";

/** Kaj mora igralec prepoznati – za treninge, kjer glavna vaja nima kognitivnega cilja. */
const PREPOZNAJ: Record<string, string> = {
  "2027-01-11": "Kdaj se v rondu odpre razcepna linija med branilcema – tudi ko je utrujen.",
  "2027-01-13": "Ali je šestica prosta za napadalcem ali je treba igrati mimo prve linije prek bočnega.",
  "2027-01-14": "Kam branilec usmerja napadalca in kdaj je trenutek za odvzem (napadalec spusti žogo predaleč).",
  "2027-01-15": "Kje je prosti igralec v strukturi gradnje in kdo ga pokriva.",
  "2027-01-18": "Ali je žoga na glavi ali za hrbtom – izbij stran od sredine ali zavaruj.",
  "2027-01-20": "Kdaj tretji igralec začne vtek – ko ima soigralec žogo obrnjeno naprej.",
  "2027-01-22": "Ali je prehod 3 proti 2 ali 2 proti 2 – napadi takoj ali počakaj na podporo.",
  "2027-01-23": "Kako nasprotna ekipa brani in kje ima prostor.",
  "2027-01-25": "Na katero nogo napadalec vodi in kam ga lahko usmerim.",
  "2027-01-27": "Kje je nasprotnikov prosti igralec, ko vezna trojka zapira sredino.",
  "2027-01-28": "Ali je vtek za rez nazaj, na prvo vratnico ali strel – glede na položaj branilcev.",
  "2027-01-29": "Svoja vloga pri standardni situaciji in kje je prost prostor v gradnji.",
  "2027-02-01": "Sprožilec pritiska (podaja nazaj, slab prvi dotik, podaja na rob) in prvi pogled naprej po odvzemu.",
  "2027-02-03": "Kdaj nasprotnikov centralni ne more igrati naprej – skupni skok v pritisk.",
  "2027-02-05": "Po osvojitvi v coni pritiska: kje je velik gol in kdo je prost za hitro podajo naprej.",
  "2027-02-06": "Ali je naš pritisk usklajen – kdo zapira podajo, kdo napade žogo.",
  "2027-02-08": "Ali je žoga zaprta ali odprta – linija stopi naprej ali se umakne.",
  "2027-02-10": "Ali nasprotnik igra kratko ali dolgo – pritisk ali spust za drugo žogo.",
  "2027-02-11": "Po odvzemu: je pot do gola prosta za protinapad 4 proti 3 ali je treba zavarovati žogo.",
  "2027-02-12": "Sprožilci pritiska nasprotnika na tekmi in svoja vloga pri prekinitvah.",
  "2027-02-15": "Kdaj je branilec na napačni nogi – trenutek za finto in pospešek.",
  "2027-02-17": "Kaj je moj individualni cilj in kje ga lahko uporabim v igri.",
  "2027-02-19": "Kateri soigralec je v steni prost za odbitek in kje je prostor za strel.",
  "2027-02-22": "Po izgubi: ali lahko v 5 s zaprem sredino ali se umaknem v blok.",
  "2027-02-25": "Prva podaja po osvojitvi: ven na krilo ali v hrbet linije – kdo že teče.",
  "2027-03-01": "Pritisk – kritje – ravnotežje: kdo napade žogo, kdo krije, kdo zapira prostor.",
  "2027-03-04": "Kje pade žoga in kdo je moj igralec pri kotu ali prostem strelu.",
  "2027-03-11": "Ali se branilci vračajo hitreje kot mi – zaključi takoj ali počakaj na podporo.",
  "2027-03-12": "Sprožilci pritiska nasprotnika 13. 3. in svoja naloga pri kotih.",
  "2027-01-11-b": "Kje je prosta vratca za sprejem – pogled pred žogo.",
  "2027-01-12-b": "Kam usmeriti napadalca: na stran ali v sredino, kjer pomaga soigralec.",
  "2027-01-14-b": "Kje je senca nasprotnika in kdaj prestopiti iz nje.",
  "2027-01-16-b": "V katerem koridorju je prostor in kdo ga zaseda.",
  "2027-01-18-b": "Ali je podaja mimo sence odprta ali moram se premakniti.",
  "2027-01-19-b": "Ali je posest varna ali je čas za prenos v drugo cono.",
  "2027-01-21-b": "Koga je pritisk pustil prostega v prvi coni.",
  "2027-01-23-b": "Svoj individualni opazovalni cilj v igri.",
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

export const OPOMBA_NEPOSREDNO =
  "Neposredna igra ne pomeni vedno dolge podaje ali igre na silo: najkrajša učinkovita pot proti golu je odvisna od prostora, časa in položaja nasprotnikov.";

export type KorakVerige = { st: number; naslov: string; besedilo: string };

export function verigaTreninga(t: Trening): KorakVerige[] | null {
  if (!t.ucniIzidi || !t.ciljTreninga) return null;
  const prepoznaj = t.vaje.find((v) => v.del === "glavni" && v.kognitivniCilj)?.kognitivniCilj ?? PREPOZNAJ[t.id];
  if (!prepoznaj) return null;
  return [
    { st: 1, naslov: "Kaj želimo v igri", besedilo: t.ciljTreninga },
    { st: 2, naslov: "Kaj mora igralec prepoznati", besedilo: prepoznaj },
    { st: 3, naslov: "Katero odločitev sprejme", besedilo: t.ucniIzidi.odlocitev },
    { st: 4, naslov: "Kako jo izvede", besedilo: t.ucniIzidi.kaj },
    { st: 5, naslov: "Ali jo uporabi na tekmi", besedilo: t.ucniIzidi.prenos },
  ];
}
