import Link from "next/link";
import { dmId } from "@/lib/revidirani-datumi";
import ZaganjalnikSkripte from "./ZaganjalnikSkripte";
import { treningi } from "@/lib/treningi";
import { tedni } from "@/lib/priprave";
import { KOND_VAJE } from "@/lib/kondicija-z-zogo";
import { NALOGE_TEDNOV, CILJI, ZACETKI_TEDNOV, STATUS_OPIS } from "@/lib/svetovalec-priprav";

const T = ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9"];
const kratek = (id: string) => `${dmId(id)}`;
const tedenOd = (id: string) => T[ZACETKI_TEDNOV.findIndex((z, i) => id >= z && id < ZACETKI_TEDNOV[i + 1])] ?? "";
const trPrip = treningi.filter((t) => /^2027-0[1-3]-\d\d$/.test(t.id) && t.id >= "2027-01-11" && t.id <= "2027-03-13");
const srpe = (t: string) => trPrip.filter((x) => tedenOd(x.id) === t).reduce((s, x) => s + Number((x.posebnosti ?? [])[0]?.match(/sRPE ≈ (\d+)/)?.[1] ?? 0), 0);
const sprint = (t: string) => trPrip.filter((x) => tedenOd(x.id) === t).flatMap((x) => x.vaje).reduce((s, v) => s + Number(v.intervali?.match(/≈ (\d+) m/)?.[1] ?? 0), 0);
// "T1–T3", "T6, T9, dan po tekmi", "T1–T9 (ogrevanje B)" → seznam tednov
function tedniIz(s: string): string[] {
  const out = new Set<string>();
  for (const m of s.matchAll(/T(\d)(?:–T(\d))?/g)) { const a = +m[1], b = m[2] ? +m[2] : a; for (let i = a; i <= b; i++) out.add(`T${i}`); }
  return [...out];
}
const BARVA = { G: "border-emerald-500 bg-emerald-950/40 text-emerald-200", P: "border-sky-600 bg-sky-950/30 text-sky-200", N: "border-rose-600 bg-rose-950/30 text-rose-200" };

const skripta = `(function () {
  var r = document.getElementById("svetovalec"); if (!r || r.dataset.ok) return; r.dataset.ok = "1";
  var st = r.querySelector("#sv-teden"), sc = r.querySelector("#sv-cilj"), Z = ${JSON.stringify(ZACETKI_TEDNOV)}, F = ${JSON.stringify(NALOGE_TEDNOV.map((n) => n.faza))};
  function danes() { var d = new Date(), id = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), i = 0;
    for (var k = 0; k < 9; k++) if (id >= Z[k]) i = k; var p = r.querySelector("#sv-danes");
    var dni = Math.ceil((new Date(Z[0] + "T00:00:00") - d) / 864e5);
    p.textContent = id < Z[0] ? "Do začetka priprav (11. 1.) še " + dni + " dni – prikazan je T1." : id >= "2027-03-14" ? "Priprave so končane – prikazan je T9." : "Danes je teden T" + (i + 1) + ".";
    return i; }
  function pokazi() {
    var t = +st.value, c = sc.value, f = F[t];
    r.querySelectorAll("[data-sv-teden]").forEach(function (e) { e.hidden = +e.dataset.svTeden !== t; });
    r.querySelectorAll("[data-sv-cilj]").forEach(function (e) {
      var ta = e.dataset.svCilj === c; e.hidden = !ta; if (!ta) return;
      var s = e.dataset.status[t];
      e.querySelectorAll("[data-st]").forEach(function (b) { b.hidden = b.dataset.st !== s; });
      e.querySelectorAll("[data-faza]").forEach(function (b) { b.hidden = b.dataset.faza !== f; });
      var ime = "T" + (t + 1), n = 0;
      e.querySelectorAll("[data-kt]").forEach(function (li) { var da = li.dataset.kt.split(",").indexOf(ime) >= 0; li.hidden = !da; if (da) n++; });
      var kp = e.querySelector("[data-kprazno]"); if (kp) kp.hidden = n > 0;
      var m = 0, izbrane = [], vse = [].slice.call(e.querySelectorAll("[data-tt]"));
      vse.forEach(function (li) { li.hidden = true; });
      for (var d = 0; d < 9 && m < 5; d++) [t - d, t + d].filter(function (x, i) { return x >= 0 && x < 9 && (i === 0 || d > 0); }).forEach(function (x) { vse.forEach(function (li) { if (m < 5 && li.hidden && li.dataset.tt === "T" + (x + 1)) { li.hidden = false; m++; izbrane.push(li); } }); });
      var tp = e.querySelector("[data-tprazno]"); if (tp) { tp.hidden = m > 0; izbrane.forEach(function (li) { tp.parentNode.insertBefore(li, tp); }); }
    });
  }
  st.value = String(danes()); st.addEventListener("change", pokazi); sc.addEventListener("change", pokazi);
  r.querySelector("#sv-danes-gumb").addEventListener("click", function () { st.value = String(danes()); pokazi(); });
  pokazi();
})();`;

export default function SvetovalecPriprav() {
  const tediniPodatki = tedni.slice(0, 9);
  return (
    <section id="svetovalec" className="scroll-mt-20 rounded-2xl border border-emerald-600 bg-gradient-to-br from-emerald-950/40 to-slate-900 p-4 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">Svetovalec priprav</p>
      <h2 className="mt-1 text-2xl font-bold sm:text-3xl">Kaj moram ta teden narediti, da bo forma 13. 3. vrhunska?</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-300">Izberi teden in cilj. Svetovalec pove, kaj periodizacija v tem tednu zahteva, ali je tvoj cilj zdaj pravi, kakšen je odmerek in katere vaje so zanj najboljše.</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_2fr_auto] sm:items-end">
        <label className="block text-sm font-semibold">Teden
          <select id="sv-teden" defaultValue="0" className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-base font-normal">
            {T.map((t, i) => <option key={t} value={i}>{t} · {tediniPodatki[i]?.datumi}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">Moj cilj
          <select id="sv-cilj" defaultValue={CILJI[0].id} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-base font-normal">
            {CILJI.map((c) => <option key={c.id} value={c.id}>{c.naslov}</option>)}
          </select>
        </label>
        <button id="sv-danes-gumb" type="button" className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-500">Danes</button>
      </div>
      <p id="sv-danes" className="mt-2 text-xs text-emerald-200" />

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div>
          {NALOGE_TEDNOV.map((n, i) => {
            const w = tediniPodatki[i];
            return (
              <article key={n.t} data-sv-teden={i} hidden={i !== 0} className="rounded-xl border border-slate-700 bg-slate-950/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{n.t} · {w?.datumi} · {n.faza} faza</p>
                <h3 className="text-xl font-bold">{n.naslov}</h3>
                <p className="mt-1 text-sm text-slate-300">{n.cilj}</p>
                <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-slate-900 p-2"><dt className="text-[11px] uppercase text-slate-400">Obremenitev</dt><dd className="text-lg font-bold">{w?.obremenitev} %</dd></div>
                  <div className="rounded-lg bg-slate-900 p-2"><dt className="text-[11px] uppercase text-slate-400">Načrt sRPE</dt><dd className="text-lg font-bold">{srpe(n.t) || "—"}{srpe(n.t) ? " AU" : ""}</dd></div>
                  <div className="rounded-lg bg-slate-900 p-2"><dt className="text-[11px] uppercase text-slate-400">Šprinti</dt><dd className="text-lg font-bold">{sprint(n.t) ? `≈ ${sprint(n.t)} m` : "—"}</dd></div>
                </dl>
                <h4 className="mt-3 text-sm font-semibold text-emerald-300">Obvezno ta teden</h4>
                <ul className="mt-1 space-y-1 text-sm">{n.obvezno.map((x) => <li key={x} className="flex gap-2"><span className="text-emerald-400">✓</span><span>{x}</span></li>)}</ul>
                <h4 className="mt-3 text-sm font-semibold text-sky-300">Merljivi cilji</h4>
                <ul className="mt-1 space-y-1 text-sm">{n.kpi.map((x) => <li key={x} className="flex gap-2"><span className="text-sky-400">◎</span><span>{x}</span></li>)}</ul>
                <h4 className="mt-3 text-sm font-semibold text-rose-300">Izogibaj se</h4>
                <ul className="mt-1 space-y-1 text-sm">{n.izogibaj.map((x) => <li key={x} className="flex gap-2"><span className="text-rose-400">✕</span><span>{x}</span></li>)}</ul>
                <p className="mt-3 rounded-lg border border-amber-700/70 bg-amber-950/20 p-2 text-sm"><b className="text-amber-200">Pogoj za naprej:</b> {n.pogoj}</p>
                {w?.tekma && <p className="mt-2 text-xs text-slate-400">Tekma / igra: {w.tekma}</p>}
              </article>
            );
          })}
        </div>

        <div>
          {CILJI.map((c, ci) => {
            const tr = trPrip.flatMap((t) => t.vaje.filter((v) => new RegExp(c.vzorec).test(v.naslov)).map((v) => ({ t: tedenOd(t.id), id: t.id, v })));
            const kond = c.kondicija.map((id) => KOND_VAJE.find((k) => k.id === id)!).filter(Boolean);
            const kdaj = T.filter((_, i) => c.status[i] === "G").join(", ");
            return (
              <article key={c.id} data-sv-cilj={c.id} data-status={c.status.join("")} hidden={ci !== 0} className="rounded-xl border border-slate-700 bg-slate-950/70 p-4">
                <h3 className="text-xl font-bold">{c.naslov}</h3>
                {(["G", "P", "N"] as const).map((s) => (
                  <p key={s} data-st={s} hidden={c.status[0] !== s} className={`mt-2 rounded-lg border px-3 py-2 text-sm font-semibold ${BARVA[s]}`}>
                    {STATUS_OPIS[s]}{s !== "G" && kdaj ? ` · glavni cilj v ${kdaj}` : ""}
                  </p>
                ))}
                <p className="mt-2 text-sm text-slate-300"><b className="text-slate-100">Zakaj:</b> {c.zakaj}</p>
                {(["osnovna", "specialna", "situacijska"] as const).map((f) => (
                  <p key={f} data-faza={f} hidden={f !== "osnovna"} className="mt-2 text-sm"><b className="text-slate-100">Odmerek ({f} faza):</b> {c.odmerek[f]}</p>
                ))}
                <h4 className="mt-3 text-sm font-semibold text-emerald-300">Najboljše vaje za ta cilj</h4>
                <ul className="mt-1 space-y-1.5 text-sm">
                  {kond.map((k) => (
                    <li key={k.id} data-kt={tedniIz(k.tedni).join(",")}>
                      <a href={`#kond-${k.id}`} className="font-semibold text-cyan-300 hover:underline">{k.naslov}</a>
                      <span className="block text-xs text-slate-400">kondicija z žogo · {k.odmerek}</span>
                    </li>
                  ))}
                  {kond.length > 0 && <li data-kprazno="" hidden className="text-xs text-slate-400">Vaje kondicije z žogo za ta cilj so namenjene drugim tednom.</li>}
                  {tr.map(({ t, id, v }) => (
                    <li key={id + v.st} data-tt={t} hidden>
                      <Link href={`/treningi/${id}#${id}-vaja-${v.st}`} className="font-semibold text-blue-300 hover:underline">{v.naslov}</Link>
                      <span className="block text-xs text-slate-400">trening {kratek(id)} ({t}) · {v.zacetek}–{v.konec}</span>
                    </li>
                  ))}
                  <li data-tprazno="" hidden className="text-xs text-slate-400">V treningih priprav ni vaje s tem poudarkom.</li>
                </ul>
                <h4 className="mt-3 text-sm font-semibold text-sky-300">Merila uspeha</h4>
                <ul className="mt-1 space-y-1 text-sm">{c.merila.map((x) => <li key={x} className="flex gap-2"><span className="text-sky-400">◎</span><span>{x}</span></li>)}</ul>
                <h4 className="mt-3 text-sm font-semibold text-rose-300">Pogoste napake v periodizaciji</h4>
                <ul className="mt-1 space-y-1 text-sm">{c.napake.map((x) => <li key={x} className="flex gap-2"><span className="text-rose-400">✕</span><span>{x}</span></li>)}</ul>
              </article>
            );
          })}
        </div>
      </div>
      <ZaganjalnikSkripte koda={skripta} />
    </section>
  );
}
