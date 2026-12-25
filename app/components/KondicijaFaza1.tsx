import Link from "next/link";
import { NACRT_FAZA1, OPOMBE_FAZA1, ID_KONDICIJA_FAZA1 } from "@/lib/kondicija-faza1";

/** Kondicijski načrt 1. dela priprav (T1–T5): vse z žogo, postopno dvigovanje obremenitve. */
export default function KondicijaFaza1() {
  return (
    <details id={ID_KONDICIJA_FAZA1} className="mt-6 scroll-mt-28 rounded-xl border border-sky-800 bg-sky-950/20 p-4">
      <summary className="cursor-pointer text-lg font-bold text-sky-200">💪 Kondicijski načrt 1. dela priprav z žogo (11. 1.–14. 2.)</summary>
      <p className="mt-2 text-sm text-slate-300">
        Osnovna vzdržljivost postopno 145–160 → 155–170 → 160–175 → 165–180 utripov/min · moč osnovna → repetitivna → eksplozivna · hitrost od 2. tedna · koordinacija vedno pred hitrostjo in močjo · vse z žogo.
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-xs">
          <thead className="text-slate-400">
            <tr>{["Dan", "T", "Utrip", "Metoda", "Kondicija z žogo", "Moč", "Hitrost"].map((h) => <th key={h} className="border-b border-slate-700 px-2 py-1.5">{h}</th>)}</tr>
          </thead>
          <tbody>
            {NACRT_FAZA1.map(([dan, id, t, utrip, metoda, vsebina, moc, hitrost]) => (
              <tr key={id} className="border-b border-slate-800 align-top">
                <td className="whitespace-nowrap px-2 py-1.5"><Link href={`/treningi/${id}`} className="font-semibold text-blue-300 hover:underline">{dan}</Link></td>
                <td className="px-2 py-1.5 text-slate-400">{t}</td>
                <td className="whitespace-nowrap px-2 py-1.5 font-semibold text-sky-200">{utrip}</td>
                <td className="px-2 py-1.5 text-slate-300">{metoda}</td>
                <td className="px-2 py-1.5 text-slate-200">{vsebina}</td>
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
