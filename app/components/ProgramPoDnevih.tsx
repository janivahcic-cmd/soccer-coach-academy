import Link from "next/link";
import { treningi } from "@/lib/treningi";
import { vseTekme } from "@/lib/tekme";
import { PDF_TRENINGI } from "@/lib/dokumenti";
import { tedni, mezocikli } from "@/lib/priprave";

// Program priprav po dnevih: 9 tednov, vsak trening in tekma (11. 1. – 13. 3. 2027).
const ZACETKI = ["2027-01-11", "2027-01-18", "2027-01-25", "2027-02-01", "2027-02-08", "2027-02-15", "2027-02-22", "2027-03-01", "2027-03-08", "2027-03-15"];
const FAZA_BARVA: Record<number, string> = { 1: "border-sky-700 bg-sky-950/20", 2: "border-amber-700 bg-amber-950/15", 3: "border-emerald-700 bg-emerald-950/15" };

function oznakaDneva(datum: string) {
  const m = datum.match(/\(([^)]*)\)/)?.[1] ?? "";
  return m.split(/,\s*predlog|\s*–|;/)[0].replace(/,\s*$/, "").trim();
}
function kratekDatum(id: string) {
  const [, mm, dd] = id.slice(0, 10).split("-");
  return `${Number(dd)}. ${Number(mm)}.`;
}

export default function ProgramPoDnevih() {
  const tr = treningi.filter((t) => /^2027-0[1-3]-\d\d$/.test(t.id) && t.id >= "2027-01-11" && t.id <= "2027-03-13");
  const trB = treningi.filter((t) => /^2027-01-\d\d-b$/.test(t.id));
  const tekme = vseTekme.filter((k) => k.datum >= "2027-01-11" && k.datum <= "2027-03-13");
  return (
    <section id="priprave-po-dnevih" className="mt-8 scroll-mt-20 rounded-xl border border-blue-700 bg-slate-900/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl font-semibold">Program po dnevih – 11. 1. do 13. 3. 2027</h2>
        <a href="/pdf/program-po-dnevih.pdf" target="_blank" rel="noreferrer" className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-500">PDF za tisk (5 strani) ↗</a>
      </div>
      <p className="mt-1 max-w-3xl text-sm text-slate-300">
        Vsak dan s treningom ali tekmo. Klik na dan odpre celoten trening (vaje, diagrami, časi); PDF za tisk. Dnevi so predlog – ko pošlješ tedenski urnik, jih razporedim po njem. Dnevi brez vpisa so prosti.
      </p>
      <div className="mt-4 space-y-4">
        {tedni.map((w, i) => {
          const od = ZACETKI[i], ddo = ZACETKI[i + 1];
          const dni = [
            ...tr.filter((t) => t.id >= od && t.id < ddo).map((t) => ({ id: t.id, vrsta: "trening" as const, t })),
            ...tekme.filter((k) => k.datum >= od && k.datum < ddo).map((k) => ({ id: k.datum, vrsta: "tekma" as const, k })),
          ].sort((a, b) => a.id.localeCompare(b.id));
          const b = trB.filter((t) => t.id >= od && t.id < ddo);
          const faza = mezocikli.find((m) => m.st === w.mezocikel);
          return (
            <div key={w.st} className={`rounded-xl border p-3 sm:p-4 ${FAZA_BARVA[w.mezocikel]}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3 className="text-lg font-bold">T{w.st} · {w.datumi}</h3>
                <span className="text-xs font-semibold text-slate-300">{faza?.naslov} · obremenitev {w.obremenitev} %</span>
              </div>
              <p className="mt-1 text-sm text-slate-300">{w.fokusTelesni}</p>
              <ul className="mt-3 divide-y divide-slate-800 overflow-hidden rounded-lg border border-slate-700 bg-slate-950/60">
                {dni.map((d) =>
                  d.vrsta === "trening" ? (
                    <li key={d.id} className="flex items-start gap-3 px-3 py-2.5">
                      <div className="w-16 shrink-0 text-sm">
                        <span className="block font-semibold text-slate-100">{d.t.datum.split(",")[0].slice(0, 3)} {kratekDatum(d.id)}</span>
                        <span className="block text-xs text-slate-400">{d.t.trajanje} min</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-semibold text-cyan-300">{oznakaDneva(d.t.datum)}</span>
                        <Link href={`/treningi/${d.id}`} className="block break-words text-sm font-semibold leading-snug text-slate-100 hover:text-blue-300 hover:underline">{d.t.tema}</Link>
                      </div>
                      {PDF_TRENINGI[d.id] && (
                        <a href={PDF_TRENINGI[d.id]} target="_blank" rel="noreferrer" className="shrink-0 rounded-lg border border-slate-600 px-2 py-1 text-xs font-semibold hover:border-blue-400">PDF</a>
                      )}
                    </li>
                  ) : (
                    <li key={d.id + "-tekma"} className="flex items-start gap-3 bg-amber-950/20 px-3 py-2.5">
                      <div className="w-16 shrink-0 text-sm">
                        <span className="block font-semibold text-amber-200">{d.k.dan.split(" ")[0].replace(/,$/, "").slice(0, 7)} {kratekDatum(d.id)}</span>
                        <span className="block text-xs text-amber-300/80">tekma</span>
                      </div>
                      <div className="min-w-0 flex-1 text-sm">
                        <span className="block font-semibold text-amber-100">{d.k.tekmovanje.split(" · ")[0]}</span>
                        <span className="block text-xs text-slate-400">{d.k.ura === "potrdi termin" ? "Termin in nasprotnik: potrdi" : d.k.ura}</span>
                      </div>
                    </li>
                  ),
                )}
              </ul>
              {b.length > 0 && (
                <p className="mt-2 text-xs text-slate-400">
                  Različica B (brez maksimalnih testov):{" "}
                  {b.map((t, j) => (
                    <span key={t.id}>{j ? " · " : ""}<Link href={`/treningi/${t.id}`} className="text-blue-300 hover:underline">{t.datum.split(",")[0].slice(0, 3)} {kratekDatum(t.id)}</Link></span>
                  ))}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
