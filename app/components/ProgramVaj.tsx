import Link from "next/link";
import { obdobjeIzId } from "@/lib/obdobja";
import { ObdobjeZnacka, ObdobjaLegenda } from "./ObdobjeOznaka";
import { treningi } from "@/lib/treningi";
import { STEBRI, razvrsti } from "@/lib/vaje-po-periodizaciji";
import ZaganjalnikSkripte from "./ZaganjalnikSkripte";
import { LESTVICA_VAJ } from "@/lib/lestvica-vaj";

type Vrstica = { tid: string; dan: string; teden: string; st: number; cas: string; naslov: string; cilj: string; steber: string; pod: string };
const DNEVI = ["ned", "pon", "tor", "sre", "čet", "pet", "sob"];
const dm = (iso: string) => { const d = new Date(iso.slice(0, 10) + "T12:00:00Z"); return `${DNEVI[d.getUTCDay()]} ${d.getUTCDate()}. ${d.getUTCMonth() + 1}.`; };
const BARVA: Record<string, string> = { kondicija: "bg-rose-900/60 text-rose-100", tehnika: "bg-sky-900/60 text-sky-100", taktika: "bg-emerald-900/60 text-emerald-100", vratarji: "bg-amber-900/60 text-amber-100" };
/** Glavni namen vaje: najprej taktični in tehnični namen, nato kondicija (naslov lahko omenja več stvari). */
const PREDNOST = ["standardne", "rsa", "1v1", "pritisk", "obramba", "prehodi", "gradnja", "zakljucek", "napad", "hitrost", "rondo", "podaja", "moc", "male-igre", "aerobna", "igra", "ogrevanje", "obnova"];
const podIme = (id: string) => STEBRI.flatMap((s) => s.pod).find((p) => p.id === id)?.naslov ?? "Ostalo";

const skripta = (koren: string) => `(function () {
  var r = document.getElementById("${koren}"); if (!r || r.dataset.ok) return; r.dataset.ok = "1";
  var g = [].slice.call(r.querySelectorAll("[data-pv-zav]")), p = [].slice.call(r.querySelectorAll("[data-pv-plosca]"));
  function odpri(id) { p.forEach(function (x) { x.hidden = x.dataset.pvPlosca !== id; }); g.forEach(function (b) { var a = b.dataset.pvZav === id; b.setAttribute("aria-selected", a ? "true" : "false"); b.classList.toggle("pv-akt", a); }); }
  r.addEventListener("click", function (e) { var b = e.target.closest("[data-pv-zav]"); if (b) odpri(b.dataset.pvZav); });
  var danes = new Date().toISOString().slice(0, 10), tedni = [].slice.call(r.querySelectorAll("details[data-od]")), izbran = null;
  tedni.forEach(function (d) { if (!izbran && d.dataset.do >= danes) izbran = d; });
  (izbran || tedni[0]) && ((izbran || tedni[0]).open = true);
  if (izbran && izbran.dataset.od <= danes) { var o = izbran.querySelector("[data-pv-oznaka]"); if (o) o.hidden = false; }
})();`;

/** Treningi obdobja po datumih (teden → dan → vaje) in iste vaje po namenu (steber → podsegment, po datumu). */
export default function ProgramVaj({ od, doDatum, naslov, uvod, nadnaslov }: { od: string; doDatum: string; naslov: string; uvod: string; nadnaslov: string }) {
  const koren = `pv-koren-${od}`;
  const tr = treningi.filter((t) => /^2027-/.test(t.id) && t.id >= od && t.id <= doDatum).sort((a, b) => a.id.localeCompare(b.id));
  const vrste: Vrstica[] = tr.flatMap((t) => t.vaje.map((v) => {
    const r = razvrsti(v.naslov, v.del ?? "");
    const lv = LESTVICA_VAJ.find((l) => l.naslov === v.naslov);
    const vsi = lv ? lv.pod : r.pod;
    const pod = v.del === "uvodni" ? "ogrevanje" : v.del === "zakljucni" ? "obnova" : /[Ii]zbijanje|[Oo]dvzem/.test(v.naslov) ? "obramba" : PREDNOST.find((x) => vsi.includes(x)) ?? vsi[0] ?? "igra";
    const steber = STEBRI.find((s) => s.pod.some((p) => p.id === pod))?.id ?? "taktika";
    return { tid: t.id, dan: dm(t.id), teden: t.sklop?.match(/\b([TP]\d{1,2})\b/)?.[1] ?? "", st: v.st, cas: `${v.zacetek}–${v.konec}`, naslov: v.naslov, cilj: v.cilj ?? "", steber, pod };
  }));
  const tedni = [...new Set(tr.map((t) => t.sklop?.match(/\b([TP]\d{1,2})\b/)?.[1] ?? ""))];
  return (
    <div id={koren} className="pv-koren">
      <p className="text-sm uppercase tracking-widest text-blue-400">{nadnaslov}</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl" data-naslov-strani="">{naslov}</h1>
      <p className="mt-2 max-w-3xl text-slate-300">{uvod} · {tr.length} treningov · {vrste.length} vaj</p>
      <ObdobjaLegenda className="mt-3" />
      <div role="tablist" className="sticky top-16 z-10 mt-5 grid grid-cols-2 gap-1 rounded-xl border border-slate-800 bg-slate-950/95 p-1 text-sm backdrop-blur">
        <button type="button" role="tab" data-pv-zav="datum" aria-selected="true" className="pv-zav pv-akt rounded-lg py-2 font-semibold">📅 Po datumih</button>
        <button type="button" role="tab" data-pv-zav="namen" aria-selected="false" className="pv-zav rounded-lg py-2 font-semibold">🎯 Po namenu</button>
      </div>

      <div data-pv-plosca="datum" className="mt-5 space-y-3">
        {tedni.map((w) => {
          const tt = tr.filter((t) => (t.sklop?.match(/\b([TP]\d{1,2})\b/)?.[1] ?? "") === w);
          const faza = tt[0]?.datum.match(/\(([^)]*)\)/)?.[1]?.replace(/^[TP]\d+\s*·\s*/, "") ?? "";
          return (
            <details key={w} id={`pv-${od.slice(5,7)}-${w.toLowerCase()}`} data-od={tt[0].id.slice(0, 10)} data-do={tt.at(-1)!.id.slice(0, 10)} className={`group scroll-mt-28 rounded-2xl border border-l-4 border-slate-800 bg-slate-900/40 ${obdobjeIzId(tt[0].id)!.rob}`}>
              <summary className="flex cursor-pointer list-none items-center gap-3 p-3 sm:p-4">
                <span className={`flex h-10 w-12 shrink-0 items-center justify-center rounded-xl font-bold ${obdobjeIzId(tt[0].id)!.znacka}`}>{w}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-slate-100">{dm(tt[0].id)} – {dm(tt.at(-1)!.id)} <span data-pv-oznaka="" hidden className="ml-1 rounded bg-amber-500 px-1.5 py-0.5 text-[11px] font-bold text-slate-950">TA TEDEN</span></span>
                  <span className="block truncate text-xs text-slate-400"><ObdobjeZnacka o={obdobjeIzId(tt[0].id)!} /> {tt.length} treningov{faza && !/MD/.test(faza) ? ` · ${faza}` : ""}</span>
                </span>
                <span aria-hidden className="text-slate-500 transition group-open:rotate-90">›</span>
              </summary>
              <div className="space-y-3 border-t border-slate-800 p-3 sm:p-4">
                {tt.map((t) => (
                  <article key={t.id} className={`rounded-xl border border-l-4 border-slate-800 bg-slate-950/60 p-3 ${obdobjeIzId(t.id)!.rob}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link href={`/treningi/${t.id}`} className="font-bold text-slate-100 hover:text-cyan-300">{dm(t.id)}{t.id.endsWith("-b") ? " (B)" : ""} · {t.datum.match(/MD[-+]?\d?|· [A-D] –[^,)]*/)?.[0]?.replace(/^· /, "") ?? ""}</Link>
                      <span className="text-xs text-slate-400">{t.trajanje} min</span>
                    </div>
                    <p className="mt-0.5 text-sm text-slate-300">{t.tema}</p>
                    <ol className="mt-2 divide-y divide-slate-800/80">
                      {vrste.filter((v) => v.tid === t.id).map((v) => (
                        <li key={v.st}><Link href={`/treningi/${t.id}#${t.id}-vaja-${v.st}`} className="flex items-center gap-2 py-1.5 text-sm hover:text-cyan-300">
                          <span className="w-16 shrink-0 text-xs tabular-nums text-slate-500">{v.cas}</span>
                          <span className="min-w-0 flex-1 text-slate-200">{v.naslov}</span>
                          <span className={`hidden shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold sm:inline ${BARVA[v.steber]}`}>{podIme(v.pod)}</span>
                        </Link></li>
                      ))}
                    </ol>
                  </article>
                ))}
              </div>
            </details>
          );
        })}
      </div>

      <div data-pv-plosca="namen" hidden className="mt-5 space-y-6">
        {STEBRI.filter((s) => vrste.some((v) => v.steber === s.id)).map((s) => (
          <section key={s.id}>
            <h2 className="mb-2 flex items-center gap-2 border-b border-slate-800 pb-1 text-lg font-bold">{s.ikona} {s.naslov}<span className="text-sm font-normal text-slate-500">{vrste.filter((v) => v.steber === s.id).length} vaj</span></h2>
            <div className="space-y-2">
              {s.pod.filter((p) => vrste.some((v) => v.pod === p.id)).map((p) => {
                const vv = vrste.filter((v) => v.pod === p.id);
                return (
                  <details key={p.id} className="group rounded-xl border border-slate-800 bg-slate-950/50 open:border-slate-600">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5">
                      <span className="font-semibold text-slate-100">{p.naslov}</span>
                      <span className="flex items-center gap-2 text-xs text-slate-400">{vv.length} · {vv[0].dan} – {vv.at(-1)!.dan}<span aria-hidden className="transition group-open:rotate-90">›</span></span>
                    </summary>
                    <ol className="divide-y divide-slate-800/80 border-t border-slate-800 px-3">
                      {vv.map((v) => (
                        <li key={v.tid + v.st}><Link href={`/treningi/${v.tid}#${v.tid}-vaja-${v.st}`} className="flex items-center gap-2 py-1.5 text-sm hover:text-cyan-300">
                          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${obdobjeIzId(v.tid)!.pika}`} title={obdobjeIzId(v.tid)!.ime} />
                          <span className="w-24 shrink-0 text-xs font-semibold text-slate-400">{v.dan}{v.teden ? ` · ${v.teden}` : ""}</span>
                          <span className="min-w-0 flex-1 text-slate-200">{v.naslov}</span>
                        </Link></li>
                      ))}
                    </ol>
                  </details>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <style>{`.pv-zav{color:#94a3b8}.pv-akt{background:#0f766e;color:#fff}.pv-koren summary::-webkit-details-marker{display:none}`}</style>
      <ZaganjalnikSkripte koda={skripta(koren)} />
    </div>
  );
}
