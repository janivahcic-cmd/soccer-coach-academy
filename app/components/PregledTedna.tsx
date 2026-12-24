import Link from "next/link";
import type { Obremenitev, Teden } from "@/lib/tedni";
import { treningi } from "@/lib/treningi";
import { vseTekme as koledarTekem } from "@/lib/tekme";
import { PDF_TRENINGI } from "@/lib/dokumenti";

const OBREMENITEV: Record<Obremenitev, { oznaka: string; stopnja: number; barva: string }> = {
  prosto: { oznaka: "Prosto", stopnja: 0, barva: "bg-slate-600" },
  nizka: { oznaka: "Nizka", stopnja: 1, barva: "bg-green-400" },
  srednja: { oznaka: "Srednja", stopnja: 2, barva: "bg-yellow-300" },
  visoka: { oznaka: "Visoka", stopnja: 3, barva: "bg-orange-400" },
  tekma: { oznaka: "Tekma", stopnja: 4, barva: "bg-red-400" },
};

function Stolpci({ o }: { o: Obremenitev }) {
  const { oznaka, stopnja, barva } = OBREMENITEV[o];
  return (
    <span className="flex items-center gap-2" title={`Obremenitev: ${oznaka}`}>
      <span className="flex items-end gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={`w-1.5 rounded-sm ${i <= stopnja ? barva : "bg-slate-700"}`} style={{ height: `${4 + i * 3}px` }} />
        ))}
      </span>
      <span className="text-xs text-slate-400">{oznaka}</span>
    </span>
  );
}

/** Pregled tedna: dnevi, ure, vsebina treningov in tekma. `kompakten` = brez podrobnosti (domača stran). */
export default function PregledTedna({ teden, kompakten = false }: { teden: Teden; kompakten?: boolean }) {
  return (
    <ol className="divide-y divide-slate-800 overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">
      {teden.dnevi.map((d) => {
        const t = d.vrsta === "trening" ? treningi.find((x) => x.id === d.datum) : undefined;
        const tekmeDne = d.vrsta === "tekma" ? koledarTekem.filter((x) => x.datum === d.datum) : [];
        const tekma = tekmeDne[0];
        const prosto = d.vrsta === "prosto";
        return (
          <li
            key={d.datum}
            className={`grid gap-x-4 gap-y-1 px-5 py-3 sm:grid-cols-[11rem_7.5rem_1fr_auto] sm:items-center ${
              tekma ? "bg-amber-400/10" : prosto ? "opacity-70" : ""
            }`}
          >
            <span className={`font-bold ${tekma ? "text-amber-300" : ""}`}>{d.dan}</span>
            <span className="font-mono text-sm">
              {d.ura ? (
                <span className={`rounded-md px-2 py-0.5 ${tekma ? "bg-amber-400/20 text-amber-200" : "bg-blue-500/20 text-blue-200"}`}>{d.ura}</span>
              ) : (
                <span className="text-slate-500">—</span>
              )}
            </span>
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2">
                {d.md && <span className="rounded border border-slate-600 px-1.5 text-[10px] font-bold tracking-wider text-slate-300">{d.md}</span>}
                <span className="font-semibold">
                  {t ? (
                    <Link href={`/treningi/${t.id}`} className="hover:text-blue-300 hover:underline">
                      ⚽ Trening{kompakten ? "" : ` · ${t.trajanje} min`}
                    </Link>
                  ) : d.vrsta === "trening" ? (
                    <>
                      ⚽ Trening{" "}
                      <span className="ml-1 rounded border border-amber-500/60 px-1.5 text-[10px] font-bold tracking-wider text-amber-300">NAČRT ŠE NI PRIPRAVLJEN</span>
                    </>
                  ) : tekma ? (
                    tekmeDne.map((x) => `🤝 ${tekmeDne.length > 1 ? x.ura + " " : ""}${x.domaci} – ${x.gostje}`).join(" · ")
                  ) : (
                    "Prosto"
                  )}
                </span>
              </span>
              <span className="mt-0.5 block text-sm text-slate-400">{t && !kompakten ? t.tema : d.namen}</span>
              {t && !kompakten && (
                <span className="mt-1 flex flex-wrap gap-3 text-xs">
                  <Link href={`/treningi/${t.id}`} className="text-blue-400 hover:underline">Načrt treninga →</Link>
                  {PDF_TRENINGI[t.id] && (
                    <a href={PDF_TRENINGI[t.id]} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">PDF ↗</a>
                  )}
                </span>
              )}
              {tekma && !kompakten && <span className="mt-0.5 block text-xs text-slate-400">{[...new Set(tekmeDne.map((x) => x.tekmovanje))].join(" · ")}</span>}
            </span>
            <Stolpci o={d.obremenitev} />
          </li>
        );
      })}
    </ol>
  );
}
