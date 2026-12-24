import type { TekmaKoledar } from "@/lib/tekme";

const inp = "w-full rounded-md border border-slate-600 bg-slate-950 px-2 py-1.5 text-sm text-slate-100";
const PRIMERI = ["izgube v prvi tretjini", "osvojitve v 5 s po izgubi", "preigravanja prve linije"];

/** Hiter obrazec za manjkajočo analizo odigrane tekme. Shrani v zasebno shrambo (ključ »analize-tekem«). */
export default function AnalizaTekme({ tekma }: { tekma: TekmaKoledar }) {
  const id = `${tekma.datum}-${tekma.ekipa}`;
  return (
    <form id={`analiza-${tekma.datum}`} data-analiza={id} data-meta={JSON.stringify({ datum: tekma.datum, nasprotnik: tekma.gostje, rezultat: tekma.rezultat ?? "", ekipa: tekma.ekipa })} className="mt-4 scroll-mt-20 rounded-2xl border border-amber-600/70 bg-amber-950/20 p-5 print:hidden">
      <h3 className="font-bold text-amber-200">Analiza tekme {tekma.dan.split(",")[1]?.trim() ?? tekma.datum}: {tekma.domaci} {tekma.rezultat} {tekma.gostje}</h3>
      <p className="mt-1 text-xs text-slate-400">Samo številke dresov, brez imen. Shrani se v tvojo zasebno shrambo in se pokaže na strani Razvoj kot izhodišče za naslednje treninge.</p>
      <label className="mt-3 block text-sm font-semibold text-slate-200">Kako so padli goli (naši in prejeti)
        <textarea name="goli" rows={3} className={inp} placeholder="npr. 3 po osvojitvi v 5 s, 2 po predložku, 1 po kotu; prejeta: protinapad po izgubi v sredini, enajstmetrovka" />
      </label>
      <fieldset className="mt-3">
        <legend className="text-sm font-semibold text-slate-200">3 opažanja</legend>
        <div className="mt-1 grid gap-2 md:grid-cols-3">
          {[0, 1, 2].map((i) => <input key={i} name={`o${i}`} className={inp} placeholder={`Opažanje ${i + 1}`} />)}
        </div>
      </fieldset>
      <fieldset className="mt-3">
        <legend className="text-sm font-semibold text-slate-200">3 merljivi kazalniki – izhodišče</legend>
        <div className="mt-1 grid gap-2 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-1">
              <input name={`kn${i}`} className={inp} placeholder={PRIMERI[i]} />
              <input name={`kv${i}`} className={`${inp} w-20 shrink-0`} placeholder="št." inputMode="numeric" />
            </div>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="submit" className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500">Shrani analizo</button>
        <a href="/razvoj#rz-analize" className="text-sm text-blue-400 hover:underline">Na stran Razvoj →</a>
        <span data-stanje="" className="text-sm text-slate-400" />
      </div>
    </form>
  );
}
