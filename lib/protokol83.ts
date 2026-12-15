// Operativni protokol MASTER PROMPT 8.3 na ravni posameznega treninga:
// korak 1 (potrditev konteksta), korak 2 (glavni problem) in korak 9 (evalvacija).
// Vse je izpeljano iz podatkov treninga – brez imen igralcev in brez izmišljenih meritev.

import type { Trening } from "./treningi.ts";
import { prioritete, oznakaPrioritete } from "./prioritete.ts";

/** Korak 1 – pred treningom potrdi dejansko stanje (ne kopiraj starih predpostavk). */
export function kontekstPreveri(t: Trening): string[] {
  return [
    `Dejansko število igralcev in vratarjev (načrt: ${t.igralci}) – ob odstopanju preračunaj skupine po rezervnih različicah.`,
    `Prostor in oprema: ${t.lokacija}; vse vaje postavljene pred začetkom.`,
    "Trenerji: kdo vodi katero skupino in postajo (vključno s trenerjem vratarjev).",
    `Trajanje in urnik: ${t.ura}, ${t.trajanje} min; vreme ob začetku (načrt: ${t.vreme}).`,
    "Koledar: razdalja do naslednje tekme in obremenitev zadnjih dni (sRPE, minute na tekmi).",
    "Dobrobit: počutje, spanje, bolečine, bolezen, šola; igralci v hitri rasti – individualna presoja, ne samodejna prilagoditev.",
  ];
}

/** Kratka različica za PDF (ena vrstica s polji za odkljukanje). */
export const kontekstKratko = [
  "dejansko št. igralcev in vratarjev",
  "prostor in oprema",
  "trenerji in postaje",
  "ura, trajanje, vreme",
  "koledar in obremenitev zadnjih dni",
  "dobrobit, bolečine, rast (individualno)",
];

const FAZE: { predpona: RegExp; faza: string }[] = [
  { predpona: /^PN\d/, faza: "Pozitivna tranzicija (obramba → napad)" },
  { predpona: /^PO\d/, faza: "Negativna tranzicija (napad → obramba)" },
  { predpona: /^N\d/, faza: "Organiziran napad" },
  { predpona: /^O\d/, faza: "Organizirana obramba" },
];

/** Faza modela igre, ki prevladuje v principih vaj glavnega dela. */
export function fazaTreninga(t: Trening): string {
  const glavne = t.vaje.filter((v) => v.del === "glavni");
  const kode = (glavne.length ? glavne : t.vaje).flatMap((v) => v.principi);
  const stevec = new Map<string, number>();
  for (const k of kode) {
    const f = FAZE.find((x) => x.predpona.test(k))?.faza;
    if (f) stevec.set(f, (stevec.get(f) ?? 0) + 1);
  }
  const faza = [...stevec.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Organiziran napad";
  return /prekinit/i.test(t.tema) ? `Prekinitve – ${faza.toLowerCase()}` : faza;
}

/** Razlaga je hipoteza, ki jo potrdi ali ovrže šele dokaz. */
const RAZLAGA: Record<number, string> = {
  1: "Hipoteza: igralec pred sprejemom premalo pregleda prostor, zato ne vidi proste opcije in izbere duel ali dolgo vodenje.",
  2: "Hipoteza: linije se ne premikajo na skupni sprožilec, zato nastanejo razdalje, skozi katere nasprotnik podaja med linijami.",
  3: "Hipoteza: tehnika je stabilna brez pritiska, pod časovnim in prostorskim pritiskom pa razpade (orientacija telesa, prvi dotik).",
};

export type GlavniProblem = {
  faza: string;
  problem: string;
  opazanje: string;
  dokaz: string;
  razlaga: string;
};

/** Korak 2 – en problem iz ene faze; opažanje, dokaz in razlaga so ločeni. */
export function glavniProblem(t: Trening): GlavniProblem {
  const p = prioritete.find((x) => x.rang === t.prioriteta);
  return {
    faza: fazaTreninga(t),
    problem: t.problem ?? `${t.tema.split(":")[0].trim()}${p ? ` (${p.oznaka ?? `prioriteta ${p.rang}`} – ${p.naslov})` : ""}`,
    opazanje: `Trenerjeva ocena (${oznakaPrioritete(t.prioriteta).replace(/^Prioriteta/, "prioriteta")}) – ${p ? p.vsebine.map((v) => v[0].toLowerCase() + v.slice(1)).join(", ") : t.tema} še ni zanesljivo v igri.`,
    dokaz: p
      ? `Še ni izhodiščne meritve v sistemu. Izhodišče zberi na 2 tekmah s kazalnikom: ${p.kazalniki[0]}`
      : "Še ni izhodiščne meritve v sistemu – do takrat je to opažanje, ne dokaz.",
    razlaga: RAZLAGA[t.prioriteta] ?? "Hipoteza – preveri jo z opazovanjem v igri.",
  };
}

/** Korak 9 – evalvacija po treningu (izpolni trener). */
export const evalvacijaPolja: { kratko: string; vprasanje: string }[] = [
  { kratko: "Organizacija", vprasanje: "Organizacija: kaj je zamujalo ali motilo prehode?" },
  { kratko: "Aktivni čas / čakanje", vprasanje: "Aktivni čas (približno, min) in čakanje (kje, koliko igralcev)" },
  { kratko: "Število odločitev", vprasanje: "Število odločitev: ali je imela glavna igra dovolj ponovitev ključne odločitve?" },
  { kratko: "Opaženo vedenje", vprasanje: "Opaženo vedenje: kaj so igralci naredili drugače kot prej (konkretno)?" },
  { kratko: "Prilagoditev naslednjega treninga", vprasanje: "Prilagoditev naslednjega treninga (ena sprememba)" },
];

/** Učni izidi za odkljukanje (doseženo / delno / ne). */
export function evalvacijaIzidi(t: Trening): string[] {
  return t.ucniIzidi ? [t.ucniIzidi.kaj, t.ucniIzidi.odlocitev, t.ucniIzidi.prenos] : [t.ciljTreninga];
}
