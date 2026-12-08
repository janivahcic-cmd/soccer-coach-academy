// Matrika 12 blokov: 4 faze igre × 3 cone (po carouselu »Coaching Football« – sezonsko načrtovanje).
// Vsak blok je povezan s kodami Game Modela; pokritost štejemo samodejno iz principov vaj v treningih.
// Štetje je PRIBLIŽNO: nekatere kode (npr. PO2, PN1) sodijo v več blokov, vaja pa nima podatka o coni.
import { treningi, type Trening } from "./treningi.ts";

export type Faza = "napad" | "obramba" | "prehodObramba" | "prehodNapad";
export type Cona = 1 | 2 | 3;

export type Blok = {
  id: string; // A1 … TA3
  faza: Faza;
  cona: Cona;
  naslov: string;
  kode: string[]; // kode Game Modela
};

export const FAZE: { id: Faza; naslov: string; crka: string }[] = [
  { id: "napad", naslov: "Napad (z žogo)", crka: "A" },
  { id: "prehodObramba", naslov: "Prehod v obrambo", crka: "TD" },
  { id: "obramba", naslov: "Obramba (brez žoge)", crka: "D" },
  { id: "prehodNapad", naslov: "Prehod v napad", crka: "TA" },
];

/** Cona 1 = naša tretjina, 2 = srednja, 3 = nasprotnikova (pri obrambi: cona, kjer branimo – D3 = visok pritisk). */
export const CONE: { id: Cona; naslov: string }[] = [
  { id: 1, naslov: "Cona 1 – naša tretjina" },
  { id: 2, naslov: "Cona 2 – sredina" },
  { id: 3, naslov: "Cona 3 – nasprotnikova tretjina" },
];

export const BLOKI: Blok[] = [
  { id: "A1", faza: "napad", cona: 1, naslov: "Gradnja igre", kode: ["N1", "N2", "N3"] },
  { id: "A2", faza: "napad", cona: 2, naslov: "Progresija skozi sredino", kode: ["N4", "N5", "N6"] },
  { id: "A3", faza: "napad", cona: 3, naslov: "Zaključek akcije", kode: ["N7", "N8"] },
  { id: "TD1", faza: "prehodObramba", cona: 1, naslov: "Izguba pred lastnim golom – umik in zaščita", kode: ["PO2", "PO3"] },
  { id: "TD2", faza: "prehodObramba", cona: 2, naslov: "Izguba na sredini – protipritisk ali umik", kode: ["PO2", "PO3"] },
  { id: "TD3", faza: "prehodObramba", cona: 3, naslov: "Izguba visoko – rest defence in protipritisk", kode: ["PO1", "PO2"] },
  { id: "D1", faza: "obramba", cona: 1, naslov: "Nizek blok – obramba kazenskega prostora", kode: ["O5", "O6"] },
  { id: "D2", faza: "obramba", cona: 2, naslov: "Srednji blok – kompaktnost", kode: ["O3", "O4"] },
  { id: "D3", faza: "obramba", cona: 3, naslov: "Visok pritisk", kode: ["O1", "O2"] },
  { id: "TA1", faza: "prehodNapad", cona: 1, naslov: "Odvzem nizko – izhod iz pritiska", kode: ["PN3", "PN2"] },
  { id: "TA2", faza: "prehodNapad", cona: 2, naslov: "Odvzem na sredini – protinapad ali varovanje", kode: ["PN1", "PN2"] },
  { id: "TA3", faza: "prehodNapad", cona: 3, naslov: "Odvzem visoko – hiter zaključek", kode: ["PN1", "PN4"] },
];

/** Nasprotni bloki (tema ↔ protitema): kar treniramo v napadu, nasprotna ekipa na treningu vadi v obrambi. */
export const NASPROTNI: Record<string, string> = {
  A1: "D3", D3: "A1", A2: "D2", D2: "A2", A3: "D1", D1: "A3",
  TD1: "TA3", TA3: "TD1", TD2: "TA2", TA2: "TD2", TD3: "TA1", TA1: "TD3",
};

export type Pokritost = { blok: Blok; vaj: number; treningov: number; minut: number; ids: string[] };

/** »17:12« → 1032, »24′« → 24. */
function vMinute(c: string): number {
  const m = c.match(/(\d+):(\d+)/);
  return m ? +m[1] * 60 + +m[2] : parseInt(c) || 0;
}

/** Prešteje vaje (in njihove minute), katerih principi vsebujejo vsaj eno kodo bloka. */
export function pokritost(nabor: Trening[] = treningi): Pokritost[] {
  return BLOKI.map((blok) => {
    let vaj = 0;
    let minut = 0;
    const ids = new Set<string>();
    for (const t of nabor) {
      for (const v of t.vaje) {
        if (!(v.principi ?? []).some((k) => blok.kode.includes(k))) continue;
        vaj++;
        minut += Math.max(0, vMinute(v.konec) - vMinute(v.zacetek));
        ids.add(t.id);
      }
    }
    return { blok, vaj, treningov: ids.size, minut, ids: [...ids] };
  });
}

/** Treningi za aktualni del sezone (december + program + predloge) – tisto, kar trenutno izvajamo. */
export const AKTUALNI = treningi.filter((t) => /^2026-12|^predloga|^program/.test(t.id));

/** Bloki z najmanj vajami – predlog za naslednji blok ali protiblok. */
export function premaloPokriti(p: Pokritost[], n = 4): Pokritost[] {
  return [...p].sort((a, b) => a.vaj - b.vaj).slice(0, n);
}
