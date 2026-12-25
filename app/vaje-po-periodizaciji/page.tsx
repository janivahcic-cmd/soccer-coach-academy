import type { Metadata } from "next";
import Link from "next/link";
import { IME_STRANI } from "@/lib/sistem";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { STEBRI, kazaloVaj } from "@/lib/vaje-po-periodizaciji";
import BankaVaj from "../components/BankaVaj";
import LestvicaVaj from "../components/LestvicaVaj";

export const metadata: Metadata = { title: `Vaje po periodizaciji – ${IME_STRANI}` };

const OBDOBJA = [
  { id: "vse", naslov: "Celo sezono" },
  { id: "december", naslov: "December in predloge" },
  { id: "priprave", naslov: "Priprave T1–T9" },
  { id: "pomlad", naslov: "Pomlad P1–P13" },
];
const BARVA_OB: Record<string, string> = { vse: "bg-cyan-800 text-cyan-100", december: "bg-slate-700 text-slate-100", priprave: "bg-sky-800 text-sky-100", pomlad: "bg-emerald-800 text-emerald-100" };
const OB_IME: Record<string, string> = { vse: "Banka vaj", december: "December", priprave: "Priprave", pomlad: "Pomlad" };

const skripta = `(function () {
  var r = document.getElementById("vaje-po-periodizaciji-iskalnik"); if (!r || r.dataset.ok) return; r.dataset.ok = "1";
  var st = { s: "vse", p: "vse", o: "vse", t: "vse", md: "vse", q: "", n: 30 };
  var kartice = [].slice.call(r.querySelectorAll("[data-vp]")), stevec = r.querySelector("#vp-stevec"), vec = r.querySelector("#vp-vec"), prazno = r.querySelector("#vp-prazno");
  var podi = [].slice.call(r.querySelectorAll("[data-vp-pod]")), tSel = r.querySelector("#vp-teden"), mdSel = r.querySelector("#vp-md"), q = r.querySelector("#vp-q");
  function oznaci(sel, attr, val) { r.querySelectorAll(sel).forEach(function (b) { var a = b.getAttribute(attr) === val; b.setAttribute("aria-pressed", a ? "true" : "false"); b.classList.toggle("vp-akt", a); }); }
  function ustreza(k) {
    if (st.s !== "vse" && (" " + k.dataset.s + " ").indexOf(" " + st.s + " ") < 0) return false;
    if (st.p !== "vse" && (" " + k.dataset.p + " ").indexOf(" " + st.p + " ") < 0) return false;
    if (st.o !== "vse" && k.dataset.o !== st.o && k.dataset.o !== "vse") return false;
    if (st.t !== "vse" && k.dataset.t.split(/[^TP0-9]+/).filter(Boolean).concat(rang(k.dataset.t)).indexOf(st.t) < 0) return false;
    if (st.md !== "vse" && k.dataset.md !== st.md) return false;
    if (st.q && k.dataset.k.indexOf(st.q) < 0) return false;
    return true;
  }
  function rang(t) { var m = t.match(/T(\\d)\\s*–\\s*T(\\d)/), o = []; if (m) for (var i = +m[1]; i <= +m[2]; i++) o.push("T" + i); return o; }
  function pokazi() {
    podi.forEach(function (b) { b.hidden = st.s !== "vse" && b.dataset.vpSteber !== st.s; });
    oznaci("[data-vp-s]", "data-vp-s", st.s); oznaci("[data-vp-pod]", "data-vp-pod", st.p); oznaci("[data-vp-o]", "data-vp-o", st.o);
    [].slice.call(tSel.options).forEach(function (o) { o.hidden = o.value !== "vse" && st.o !== "vse" && o.dataset.o !== st.o; });
    var n = 0, vidne = 0;
    kartice.forEach(function (k) { var u = ustreza(k); if (u) n++; var v = u && n <= st.n; k.hidden = !v; if (v) vidne++; });
    stevec.textContent = n + (n === 1 ? " vaja" : n === 2 ? " vaji" : n < 5 ? " vaje" : " vaj");
    vec.hidden = n <= st.n; vec.textContent = "Prikaži še " + Math.min(30, n - st.n) + " (skupaj " + n + ")";
    prazno.hidden = n > 0;
  }
  function nastavi(k, v) { st[k] = v; st.n = 30; if (k === "s") st.p = "vse"; if (k === "o") { st.t = "vse"; tSel.value = "vse"; if (v !== "pomlad") { st.md = "vse"; mdSel.value = "vse"; } } pokazi(); }
  r.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.vpS) nastavi("s", b.dataset.vpS);
    else if (b.dataset.vpPod) { st.s = b.dataset.vpSteber; nastavi("p", st.p === b.dataset.vpPod ? "vse" : b.dataset.vpPod); }
    else if (b.dataset.vpO) nastavi("o", b.dataset.vpO);
    else if (b.id === "vp-vec") { st.n += 30; pokazi(); }
    else if (b.id === "vp-ponastavi") { st = { s: "vse", p: "vse", o: "vse", t: "vse", md: "vse", q: "", n: 30 }; q.value = ""; tSel.value = "vse"; mdSel.value = "vse"; pokazi(); }
  });
  tSel.addEventListener("change", function () { st.t = tSel.value; st.n = 30; pokazi(); });
  mdSel.addEventListener("change", function () { st.md = mdSel.value; st.n = 30; pokazi(); });
  q.addEventListener("input", function () { st.q = q.value.trim().toLowerCase(); st.n = 30; pokazi(); });
  var h = location.hash.replace(/^#vp-/, ""); if (STEBRI_ID.indexOf(h) >= 0) st.s = h;
  pokazi();
})();`;

export default function VajePoPeriodizaciji() {
  const K = kazaloVaj();
  const steviloS = (id: string) => K.filter((k) => k.stebri.includes(id)).length;
  const steviloP = (id: string) => K.filter((k) => k.pod.includes(id)).length;
  const tedni = [...Array(9)].map((_, i) => `T${i + 1}`), pTedni = [...Array(13)].map((_, i) => `P${i + 1}`);
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="text-sm uppercase tracking-widest text-blue-400">NK Ljubljana U-15 · sezona 2026/27</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Vaje po periodizaciji</h1>
        <p className="mt-2 max-w-3xl text-slate-300">Vseh {K.length} vaj iz naših treningov na enem mestu: izberi steber in podsegment, obdobje ali teden – vaja se odpre z enim klikom. Ne veš, kaj ta teden potrebuješ? <Link href="/priprave#svetovalec" className="font-semibold text-emerald-300 hover:underline">Svetovalec priprav →</Link></p>

        <div id="vaje-po-periodizaciji-iskalnik" className="mt-6">
          <div className="grid gap-2 sm:grid-cols-5">
            <button type="button" data-vp-s="vse" className="vp-gumb rounded-xl border border-slate-600 bg-slate-900 p-3 text-left"><span className="block text-lg">⚡</span><b>Vse</b><span className="block text-xs text-slate-400">{K.length} vaj</span></button>
            {STEBRI.map((s) => (
              <button key={s.id} type="button" data-vp-s={s.id} className="vp-gumb rounded-xl border border-slate-600 bg-slate-900 p-3 text-left">
                <span className="block text-lg">{s.ikona}</span><b>{s.naslov}</b><span className="block text-xs text-slate-400">{steviloS(s.id)} · {s.opis}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {STEBRI.flatMap((s) => s.pod.map((p) => (
              <button key={p.id} type="button" data-vp-pod={p.id} data-vp-steber={s.id} className="vp-gumb rounded-full border border-slate-600 px-3 py-1 text-sm">{p.naslov} <span className="text-slate-400">{steviloP(p.id)}</span></button>
            )))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            {OBDOBJA.map((o) => <button key={o.id} type="button" data-vp-o={o.id} className="vp-gumb rounded-lg border border-slate-600 px-3 py-1.5">{o.naslov}</button>)}
            <select id="vp-teden" defaultValue="vse" aria-label="Teden" className="rounded-lg border border-slate-600 bg-slate-950 px-2 py-1.5">
              <option value="vse">Vsi tedni</option>
              {tedni.map((t) => <option key={t} value={t} data-o="priprave">Priprave {t}</option>)}
              {pTedni.map((t) => <option key={t} value={t} data-o="pomlad">Pomlad {t}</option>)}
            </select>
            <select id="vp-md" defaultValue="vse" aria-label="Dan v tednu" className="rounded-lg border border-slate-600 bg-slate-950 px-2 py-1.5">
              <option value="vse">Vsi dnevi</option>
              {["MD-4", "MD-3", "MD-2", "MD-1"].map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
            <input id="vp-q" type="search" placeholder="Išči: rondo, 15/15, pritisk …" className="min-w-0 flex-1 rounded-lg border border-slate-600 bg-slate-950 px-3 py-1.5" />
            <button id="vp-ponastavi" type="button" className="rounded-lg border border-slate-600 px-3 py-1.5 text-slate-300">Počisti</button>
          </div>
          <p className="mt-3 text-sm text-slate-400">Prikazano: <b id="vp-stevec" className="text-slate-100">{K.length} vaj</b> · MD velja za pomlad (dan pred tekmo = MD-1).</p>

          <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {K.map((k, i) => (
              <article key={k.href + i} data-vp="" data-s={k.stebri.join(" ")} data-p={k.pod.join(" ")} data-o={k.obdobje} data-t={k.teden} data-md={k.md} data-k={k.kljuc} hidden={i >= 30}
                className="flex flex-col rounded-xl border border-slate-700 bg-slate-950/60 p-3">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                  <span className={`rounded px-1.5 py-0.5 ${BARVA_OB[k.obdobje]}`}>{OB_IME[k.obdobje]}{k.teden ? ` · ${k.teden}` : ""}{k.md ? ` · ${k.md}` : ""}</span>
                  <span className="text-slate-400">{k.datum} · {k.minute}</span>
                </div>
                <h2 className="mt-1.5 text-base font-bold leading-snug">{k.naslov}</h2>
                {k.opis && <p className="mt-1 text-sm text-slate-300">{k.opis}</p>}
                <p className="mt-1 text-xs text-slate-400">{[k.del, k.prostor, k.igralci].filter(Boolean).join(" · ")}</p>
                <Link href={k.href} className="mt-auto pt-2 text-sm font-semibold text-blue-300 hover:underline">Odpri vajo →</Link>
              </article>
            ))}
          </div>
          <p id="vp-prazno" hidden className="mt-4 rounded-lg border border-slate-700 p-4 text-sm text-slate-300">Za izbrani filter ni vaj. Počisti filter ali izberi »Celo sezono«.</p>
          <button id="vp-vec" type="button" className="mt-4 w-full rounded-lg border border-slate-600 py-2 font-semibold hover:border-blue-400">Prikaži več</button>
        </div>
        <BankaVaj />
        <LestvicaVaj />
        <style>{`.vp-akt{border-color:#14b8a6!important;background:#0f766e33!important;color:#fff}`}</style>
        <ZaganjalnikSkripte koda={`var STEBRI_ID = ${JSON.stringify(STEBRI.map((s) => s.id))};` + skripta} />
      </main>
    </>
  );
}
