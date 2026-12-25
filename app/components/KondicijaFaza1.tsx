import Link from "next/link";
import { NACRT_FAZA1, OPOMBE_FAZA1, ID_KONDICIJA_FAZA1, FAZE_FAZA1 } from "@/lib/kondicija-faza1";

/** Kondicijski načrt 1. dela priprav (T1–T5): vse z žogo, postopno dvigovanje obremenitve. */
export default function KondicijaFaza1() {
  return (
    <details id={ID_KONDICIJA_FAZA1} className="mt-6 scroll-mt-28 rounded-xl border border-sky-800 bg-sky-950/20 p-4">
      <summary className="cursor-pointer text-lg font-bold text-sky-200">💪 Kondicijski načrt priprav z žogo: osnovna, specialna in situacijska priprava (11. 1.–13. 3.)</summary>
      <p className="mt-2 text-sm text-slate-300">
        Po vzorčnem načrtu pripravljalnega obdobja, prilagojeno na T1–T9: fartlek z žogo na začetku treninga, poligoni in postaje moči, igralne oblike z zahtevanim utripom, hitrost od 2. tedna · vse z žogo.
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {FAZE_FAZA1.map(([kdaj, faza, opis]) => (
          <div key={kdaj} className="rounded-lg border border-slate-700 bg-slate-900/60 p-2.5 text-xs">
            <p className="font-bold text-sky-200">{kdaj}</p>
            <p className="font-semibold text-slate-100">{faza}</p>
            <p className="text-slate-300">{opis}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-xs">
          <thead className="text-slate-400">
            <tr>{["Dan", "T", "Utrip", "Fartlek", "Poligon / postaje", "Igralna oblika", "Moč", "Hitrost"].map((h) => <th key={h} className="border-b border-slate-700 px-2 py-1.5">{h}</th>)}</tr>
          </thead>
          <tbody>
            {NACRT_FAZA1.map(([dan, id, t, utrip, fartlek, poligon, igra, moc, hitrost]) => (
              <tr key={id} className="border-b border-slate-800 align-top">
                <td className="whitespace-nowrap px-2 py-1.5"><Link href={`/treningi/${id}`} className="font-semibold text-blue-300 hover:underline">{dan}</Link></td>
                <td className="px-2 py-1.5 text-slate-400">{t}</td>
                <td className="whitespace-nowrap px-2 py-1.5 font-semibold text-sky-200">{utrip}</td>
                <td className="px-2 py-1.5 text-slate-300">{fartlek}</td>
                <td className="px-2 py-1.5 text-slate-200">{poligon}</td>
                <td className="px-2 py-1.5 text-slate-200">{igra}</td>
                <td className="px-2 py-1.5 text-slate-300">{moc}</td>
                <td className="px-2 py-1.5 text-slate-300">{hitrost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-300">{OPOMBE_FAZA1.map((o) => <li key={o}>{o}</li>)}</ul>
    </details>
  );
}
