// Barvne oznake obdobij sezone 2026/27 za treninge in vaje.
// Pripravljalno obdobje 1 = T1–T5 (kondicijska baza), 2 = T6–T9 (razbremenitev, uigravanje, vrh forme 13. 3.),
// tekmovalna sezona = jesen/december in pomlad P1–P13.

export type ObdobjeKljuc = "pr1" | "pr2" | "tek";
export type ObdobjeOpis = { kljuc: ObdobjeKljuc; ime: string; kratko: string; cas: string; opis: string; trak: string; znacka: string; rob: string; pika: string };

export const OBDOBJA_SEZONE: Record<ObdobjeKljuc, ObdobjeOpis> = {
  pr1: { kljuc: "pr1", ime: "Pripravljalno obdobje 1", kratko: "Priprave 1", cas: "T1–T5 · 11. 1. – 14. 2.", opis: "kondicijska baza: aerobna moč, osnovna in specialna moč, osnovni principi 1-4-3-3",
    trak: "border-sky-500/70 bg-sky-950/50 text-sky-100", znacka: "bg-sky-600 text-white", rob: "border-l-sky-500", pika: "bg-sky-500" },
  pr2: { kljuc: "pr2", ime: "Pripravljalno obdobje 2", kratko: "Priprave 2", cas: "T6–T9 · 15. 2. – 13. 3.", opis: "razbremenitev, uigravanje modela igre, prekinitve in vrh forme za 13. 3.",
    trak: "border-violet-500/70 bg-violet-950/50 text-violet-100", znacka: "bg-violet-600 text-white", rob: "border-l-violet-500", pika: "bg-violet-500" },
  tek: { kljuc: "tek", ime: "Tekmovalna sezona", kratko: "Sezona", cas: "jesen, december · P1–P13 od 14. 3.", opis: "tedenski mikrocikel MD-4 … MD-1, vzdrževanje moči in hitrosti po minutah",
    trak: "border-emerald-500/70 bg-emerald-950/50 text-emerald-100", znacka: "bg-emerald-600 text-white", rob: "border-l-emerald-500", pika: "bg-emerald-500" },
};

/** Obdobje iz id treninga ali datuma (tudi »rezerva-2027-…«, »2027-01-16-b«). Predloge brez datuma: null. */
export function obdobjeIzId(id: string): ObdobjeOpis | null {
  const m = id.replace(/^rezerva-/, "").match(/^(\d{4}-\d\d-\d\d)/);
  if (!m) return null;
  const d = m[1];
  if (d < "2026-09-07") return null; // poletna predsezona ni del teh treh oznak
  if (d < "2027-01-11" || d > "2027-03-13") return OBDOBJA_SEZONE.tek;
  return d <= "2027-02-14" ? OBDOBJA_SEZONE.pr1 : OBDOBJA_SEZONE.pr2;
}

/** Obdobja iz oznake tednov vaje (»T1–T3«, »T4–T9«, »P1–P13«, »T2–T9 · pomlad«). */
export function obdobjaIzTednov(tedni: string): ObdobjeOpis[] {
  const out = new Set<ObdobjeKljuc>();
  for (const m of tedni.matchAll(/T(\d)\s*[–-]\s*T?(\d)|T(\d)/g)) {
    const a = +(m[1] ?? m[3]), b = +(m[2] ?? m[3]);
    if (Math.min(a, b) <= 5) out.add("pr1");
    if (Math.max(a, b) >= 6) out.add("pr2");
  }
  if (/P\d|pomlad|sezon/i.test(tedni)) out.add("tek");
  return (["pr1", "pr2", "tek"] as const).filter((k) => out.has(k)).map((k) => OBDOBJA_SEZONE[k]);
}
