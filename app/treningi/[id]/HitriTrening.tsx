import type { Trening } from "@/lib/treningi";

// Vrh treninga: dejanska prisotnost (privzeto 28 + 3) → prilagojene igralne oblike in skupine A/B/C,
// fokus iz hitrega zapisa po tekmi in gumb »📱 5 min pred treningom« (celozaslonska kartica z odštevalnikom).
export default function HitriTrening({ t, prej }: { t: Trening; prej?: string }) {
  const glavne = t.vaje.filter((v) => v.del === "glavni" || (!v.del && !/ogrev|ohlaj|aktivac/i.test(v.naslov)));
  const oprema = [...new Set(t.vaje.flatMap((v) => v.oprema).filter((o) => o && o !== "—"))].slice(0, 12);
  const podatki = {
    id: t.id,
    datum: /^\d{4}-\d{2}-\d{2}/.test(t.id) ? t.id.slice(0, 10) : "",
    prej: prej ?? "",
    naslov: `${t.datum} · ${t.ura}`,
    tema: t.tema,
    trajanje: t.trajanje,
    lokacija: t.lokacija,
    vaje: glavne.map((v) => ({ st: v.st, naslov: v.naslov, cas: `${v.zacetek}–${v.konec}`, prostor: v.prostor, poudarek: v.poudarki[0] ?? "" })),
    oprema,
    poudarki: glavne.map((v) => v.poudarki[0]).filter(Boolean).slice(0, 3),
    merilo: glavne.flatMap((v) => v.merila ?? [])[0] ?? (t.kontrolaKakovosti[0] ? `${t.kontrolaKakovosti[0].kriterij}: ${t.kontrolaKakovosti[0].cilj}` : ""),
  };
  return (
    <section data-ht={JSON.stringify(podatki)} id={`hitro-${t.id}`} className="mt-4 rounded-2xl border border-cyan-700/70 bg-cyan-950/20 p-4 print:hidden">
      <div data-ht-fokus="" hidden className="mb-3 rounded-xl border border-amber-500/70 bg-amber-950/30 p-3 text-sm" />
      <div className="flex flex-wrap items-end gap-3">
        <label className="text-sm font-semibold">Prisotni v polju
          <input data-ht-ig="" type="number" inputMode="numeric" min={4} max={40} defaultValue={28} className="mt-1 block w-24 rounded-xl border border-slate-600 bg-slate-950 px-3 py-2 text-xl font-bold" />
        </label>
        <label className="text-sm font-semibold">Vratarji
          <input data-ht-vr="" type="number" inputMode="numeric" min={0} max={5} defaultValue={3} className="mt-1 block w-20 rounded-xl border border-slate-600 bg-slate-950 px-3 py-2 text-xl font-bold" />
        </label>
        <button type="button" data-ht-5min="" className="ml-auto rounded-xl bg-cyan-500 px-4 py-3 text-base font-extrabold text-slate-950 hover:bg-cyan-400">📱 5 min pred treningom</button>
      </div>
      <div data-ht-izid="" className="mt-3 text-sm text-slate-200" aria-live="polite" />
    </section>
  );
}
