// Način »Na igrišču«: trening vaja za vajo na telefonu ali tablici – odštevanje, zvok ob koncu,
// velika skica, koraki izvedbe, poudarki, napake in hitre oznake (samo številke igralcev, brez imen).
// Deluje v Next.js in v samostojnem artifaktu (vanilla skripta prek ZaganjalnikSkripte).
import type { Trening } from "@/lib/treningi";
import ZaganjalnikSkripte from "./ZaganjalnikSkripte";
import { OZNAKE_IGRISCE, skriptaNaIgriscu } from "./na-igriscu-skripta";

const minute = (h: string) => (h.includes(":") ? h.split(":").map(Number).reduce((a, b) => a * 60 + b) : parseInt(h, 10));

const gumb = "rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 text-base font-semibold hover:border-blue-400 disabled:opacity-40";

export default function NaIgriscu({ t }: { t: Trening }) {
  const podatki = {
    id: t.id,
    vaje: t.vaje.map((v) => ({
      st: v.st,
      naslov: v.naslov,
      cas: `${v.zacetek}–${v.konec}`,
      min: Math.max(1, minute(v.konec) - minute(v.zacetek)),
      izvedba: v.izvedba?.length ? v.izvedba : v.potek,
      poudarki: v.poudarki,
      napake: v.napake ?? [],
    })),
  };
  const json = JSON.stringify(podatki).replace(/</g, "\\u003c");
  return (
    <div data-igrisce="" id={`igrisce-${t.id}`} className="print:hidden">
      <button type="button" data-ig-odpri="" className="inline-flex items-center gap-2 rounded-lg border border-green-600 bg-green-900/40 px-3 py-1.5 text-sm font-semibold text-green-100 hover:border-green-400">
        ▶ Na igrišču (odštevanje po vajah)
      </button>
      <div data-ig-okno="" hidden tabIndex={-1} role="dialog" aria-label="Trening na igrišču" className="fixed inset-0 z-50 overflow-y-auto bg-slate-950 p-4 text-slate-100 sm:p-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between gap-3">
            <p data-ig-stevec="" className="text-sm text-slate-400" />
            <button type="button" data-ig-zapri="" className={gumb}>✕ Zapri</button>
          </div>
          <h2 data-ig-naslov="" className="mt-2 text-2xl font-bold sm:text-3xl" />
          <p className="text-xs text-slate-400">{t.datum}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span data-ig-cas="" className="font-mono text-7xl font-bold tabular-nums">0:00</span>
            <div className="flex flex-wrap gap-2">
              <button type="button" data-ig-start="" className={`${gumb} border-green-600 bg-green-800`}>▶ Start</button>
              <button type="button" data-ig-plus="" className={gumb}>+1 min</button>
              <button type="button" data-ig-ponovno="" className={gumb}>↺ Znova</button>
              <button type="button" data-ig-nazaj="" className={gumb}>← Prejšnja</button>
              <button type="button" data-ig-naprej="" className={gumb}>Naslednja →</button>
            </div>
          </div>
          <p data-ig-naslednja="" className="mt-2 text-sm text-slate-400" />
          <div className="mt-4 grid gap-5 lg:grid-cols-2">
            <div data-ig-skica="" className="rounded-xl border border-slate-700 bg-slate-900 p-2" />
            <div className="space-y-4 text-base">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-blue-300">Kako izvajamo</h3>
                <ol data-ig-koraki="" className="mt-1 list-decimal space-y-1 pl-5" />
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Poudarki</h3>
                <ul data-ig-poudarki="" className="mt-1 list-disc space-y-1 pl-5" />
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Napake → popravek</h3>
                <ul data-ig-napake="" className="mt-1 space-y-1" />
              </div>
            </div>
          </div>
          <section className="mt-6 rounded-xl border border-slate-700 bg-slate-900 p-4">
            <h3 className="text-sm font-semibold">Hitre oznake k tej vaji</h3>
            <p className="text-xs text-slate-400">Samo številke igralcev, brez imen. Shrani se k temu treningu.</p>
            <input data-ig-stevilke="" inputMode="numeric" placeholder="št. igralcev, npr. 7, 10" aria-label="Številke igralcev" className="mt-2 w-full max-w-xs rounded-lg border border-slate-600 bg-slate-950 px-3 py-2" />
            <div className="mt-2 flex flex-wrap gap-2">
              {OZNAKE_IGRISCE.map((o) => (
                <button key={o} type="button" data-ig-oznaka={o} className="rounded-full border border-slate-600 px-3 py-1.5 text-sm hover:border-blue-400">{o}</button>
              ))}
            </div>
            <ul data-ig-seznam="" className="mt-3 space-y-1 text-sm text-slate-300" />
            <p className="mt-2 text-xs text-slate-500">Tipke: preslednica = start/pavza, ← → = vaja, Esc = zapri. Ekran med treningom ostane prižgan (kjer brskalnik to omogoča).</p>
          </section>
        </div>
      </div>
      <script type="application/json" data-ig-podatki="" dangerouslySetInnerHTML={{ __html: json }} />
      <ZaganjalnikSkripte koda={skriptaNaIgriscu} />
    </div>
  );
}
