// Center kakovosti: samodejna preverba vseh treningov po merilih (ob vsaki gradnji) in ročna merila,
// ki jih potrdi trener z dokazom. Ocena ni »10/10 na kljukico« – vsako merilo pove, kje ne drži.
import { preveriCas, treningi, type Trening, type Vaja } from "./treningi.ts";

export type SamodejnoMerilo = {
  id: string;
  podrocje: string;
  merilo: string;
  /** Vrne opis napake ali null, če trening merilo izpolni. */
  preveri: (t: Trening) => string | null;
};

const glavne = (t: Trening) => t.vaje.filter((v) => v.del === "glavni" || (!v.del && !/ogrev|ohlaj|aktivac/i.test(v.naslov)));
/** Kondicijske vaje (moč, šprinti, testi, intervali) – brez diagrama in principov modela igre. */
const KONDICIJA = /moč|šprint|hitrost|test|interval|pospešek|30-15|odriv|aktivacij|CMJ/i;
const igralne = (t: Trening) => glavne(t).filter((v) => !KONDICIJA.test(v.naslov));
const brezTestov = (t: Trening) => glavne(t).filter((v) => !/test/i.test(v.naslov));
const prazno = (x: unknown) => x == null || (Array.isArray(x) ? x.length === 0 : String(x).trim() === "");
function manjka(t: Trening, polja: (keyof Vaja)[], izbor: (t: Trening) => Vaja[] = glavne): string | null {
  const slabe = izbor(t)
    .map((v) => ({ v, m: polja.filter((p) => prazno(v[p])) }))
    .filter((x) => x.m.length);
  return slabe.length ? slabe.map((x) => `vaja ${x.v.st}: ni ${x.m.map((p) => IMENA[p] ?? String(p)).join(", ")}`).join(" · ") : null;
}
const IMENA: Partial<Record<keyof Vaja, string>> = {
  cilj: "cilja", potek: "poteka", pravila: "pravil", poudarki: "poudarkov", progresija: "progresije", regresija: "regresije",
  napake: "napak in popravkov", abc: "ravni A/B/C", merila: "meril", povezavaSTekmo: "povezave s tekmo", principi: "principov",
  prostor: "prostora", igralci: "organizacije igralcev", intervali: "odmerka", rotacije: "rotacij", diagram: "diagrama",
};

export const SAMODEJNA: SamodejnoMerilo[] = [
  { id: "cas", podrocje: "Organizacija", merilo: "Časovnica: vaje si sledijo brez lukenj in se seštejejo v trajanje treninga.", preveri: (t) => (preveriCas(t).length ? preveriCas(t).join(" · ") : null) },
  { id: "problem", podrocje: "Vsebina", merilo: "Trening ima en glavni cilj in temo.", preveri: (t) => (prazno(t.ciljTreninga) || prazno(t.tema) ? "manjka cilj ali tema" : null) },
  { id: "izidi", podrocje: "Vsebina", merilo: "Trening ima učne izide (kaj, odločitev, prenos).", preveri: (t) => (t.ucniIzidi ? null : "ni učnih izidov") },
  { id: "jedro", podrocje: "Vsebina", merilo: "Glavne vaje imajo cilj, potek, pravila in poudarke.", preveri: (t) => manjka(t, ["cilj", "potek", "pravila", "poudarki"]) },
  { id: "prog", podrocje: "Vsebina", merilo: "Glavne vaje imajo progresijo in regresijo.", preveri: (t) => manjka(t, ["progresija", "regresija"], brezTestov) },
  { id: "napake", podrocje: "Vsebina", merilo: "Glavne vaje imajo tipične napake s popravki in ravni A/B/C.", preveri: (t) => manjka(t, ["napake", "abc"]) },
  { id: "org", podrocje: "Organizacija", merilo: "Glavne vaje imajo prostor, organizacijo igralcev, odmerek in rotacije.", preveri: (t) => manjka(t, ["prostor", "igralci", "intervali", "rotacije"]) },
  { id: "diagram", podrocje: "Organizacija", merilo: "Igralne glavne vaje imajo diagram postavitve (kondicijske vaje izvzete).", preveri: (t) => manjka(t, ["diagram"], igralne) },
  { id: "model", podrocje: "Model igre", merilo: "Igralne glavne vaje so povezane s principi modela igre.", preveri: (t) => manjka(t, ["principi"], igralne) },
  { id: "prenos", podrocje: "Model igre", merilo: "Glavne vaje imajo merilo uspeha in povezavo s tekmo.", preveri: (t) => manjka(t, ["merila", "povezavaSTekmo"]) },
  { id: "kontrola", podrocje: "Evalvacija", merilo: "Trening ima kontrolo kakovosti (kriterij → cilj).", preveri: (t) => (t.kontrolaKakovosti?.length ? null : "ni kontrole kakovosti") },
];

export type RezultatMerila = { id: string; podrocje: string; merilo: string; ok: number; vsi: number; napake: { id: string; datum: string; opis: string }[] };

export function preveriVse(): RezultatMerila[] {
  return SAMODEJNA.map((m) => {
    const napake = treningi.flatMap((t) => {
      const o = m.preveri(t);
      return o ? [{ id: t.id, datum: t.datum, opis: o }] : [];
    });
    return { id: m.id, podrocje: m.podrocje, merilo: m.merilo, ok: treningi.length - napake.length, vsi: treningi.length, napake };
  });
}

/** Ročna merila: stroj jih ne more preveriti, trener jih potrdi z dokazom (datum, kje, kaj). */
export const ROCNA: { podrocje: string; merila: string[] }[] = [
  {
    podrocje: "Vsebina in metodika",
    merila: [
      "Glavne vaje sem preizkusil na igrišču in zapisal, kaj sem spremenil.",
      "Obremenitev tedna je usklajena s tekmo (MD-oznake, minute × gostota).",
      "Število glav in drsnih startov je v mejah za U-15.",
      "Model igre je pregledan na začetku obdobja (datum, kaj je novo).",
    ],
  },
  {
    podrocje: "Podatki in zasebnost",
    merila: [
      "Varnostna kopija je izvožena in preizkušeno uvožena v drug brskalnik.",
      "V objavljeni aplikaciji, PDF-jih in skupinskih sporočilih ni imen igralcev.",
      "Vsak igralec je na seznamu ekipe enkrat (brez podvojenih).",
      "Razvojni zapisi imajo datum ponovne ocene in isto merilo kot izhodišče.",
    ],
  },
  {
    podrocje: "Diagnostika in učni krog",
    merila: [
      "Za problem sem preveril vsaj dve hipotezi, ne samo prve.",
      "Preizkus spremeni eno spremenljivko; ostalo je zapisano kot »enako«.",
      "Sklep je narejen šele po 3 ponovitvah in preverjen na tekmi.",
      "Odločitev po preizkusu je zapisana (nadaljuj, spremeni, prenesi, opusti).",
    ],
  },
];

/** Integracijski preizkus: celoten krog od tekme do ponovne ocene v aplikaciji. */
export const KROG_PREIZKUS: { korak: string; kje: string; href: string }[] = [
  { korak: "Vnesi tekmo in opažanje (vir, dogodek, kdaj se ponavlja).", kje: "Analiza tekem → Diagnostika", href: "/analiziraj" },
  { korak: "Preveri dve hipotezi – s seznama ali lastno.", kje: "Diagnostika problemov", href: "/analiziraj" },
  { korak: "Ustvari vajo in pripravi osnutek prenosa v trening.", kje: "Diagnostika → Ustvari vajo", href: "/analiziraj" },
  { korak: "Zapiši preizkus: pred, po, vzorec, spremenljivka, odločitev.", kje: "Diagnostika → Preizkusi", href: "/analiziraj" },
  { korak: "Igralcu z istim problemom zapiši razvojni cilj z datumom ponovne ocene.", kje: "Razvoj igralcev → Razvojni zapisi", href: "/razvoj#rz-zapisi" },
  { korak: "Ob ponovni oceni vpiši stanje in rezultat z istim merilom.", kje: "Razvoj igralcev → Razvojni zapisi", href: "/razvoj#rz-zapisi" },
  { korak: "Izvozi varnostno kopijo, jo uvozi v drugem brskalniku in preveri, da je vse tam.", kje: "Razvoj igralcev → Ekipe", href: "/ekipe" },
];
