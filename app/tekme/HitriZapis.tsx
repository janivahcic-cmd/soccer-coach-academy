import { vseTekme } from "@/lib/tekme";

// »⚡ Hitri zapis (60 s)« takoj po tekmi: 3 polja v zasebno shrambo (ključ »hitri-zapisi«).
// Fokus se prikaže na Domov in na vrhu naslednjega treninga. Polna Analiza 4.1 ostane za kasneje (ob videu).
export default function HitriZapis() {
  const tekme = vseTekme
    .filter((k) => !k.potrdi)
    .map((k) => ({ id: `${k.datum}-${k.ekipa}`, datum: k.datum, opis: `${k.dan} · ${k.domaci} ${k.rezultat ?? "–"} ${k.gostje}` }))
    .reverse();
  const polje = "mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-base text-slate-100";
  return (
    <section id="hitri-zapis" className="mt-6 scroll-mt-20 rounded-2xl border border-amber-600/70 bg-amber-950/20 p-4">
      <button type="button" data-hz-odpri="" className="w-full rounded-xl bg-amber-500 px-4 py-4 text-lg font-extrabold text-slate-950 hover:bg-amber-400 sm:w-auto">
        ⚡ Hitri zapis (60 s)
      </button>
      <span className="ml-0 mt-2 block text-sm text-amber-100 sm:ml-3 sm:mt-0 sm:inline">Takoj po tekmi, 3 polja. Polna Analiza 4.1 (10 korakov) kasneje ob videu.</span>
      <form id="hz-obrazec" data-tekme={JSON.stringify(tekme)} hidden className="mt-4 space-y-3">
        <div className="flex items-end gap-2">
          <label className="min-w-0 flex-1 text-sm">Tekma
            <select name="tekma" className="mt-1 block w-full min-w-0 rounded-lg border border-slate-600 bg-slate-950 px-2 py-2 text-sm">
              <option value="">druga / ročno vnesena tekma (danes)</option>
              {tekme.map((t) => <option key={t.id} value={t.id}>{t.opis}</option>)}
            </select>
          </label>
          <span data-hz-ura="" className="shrink-0 rounded-full border border-amber-500 px-3 py-2 font-mono text-sm text-amber-200" aria-live="off">60 s</span>
        </div>
        <label className="block text-sm font-semibold">1 · Kako smo dosegli / prejeli gole
          <textarea name="goli" rows={2} maxLength={300} className={polje} placeholder="npr. 2 po osvojitvi v 5 s, 1 po kotu; prejeli: protinapad po izgubi v sredini" />
        </label>
        <label className="block text-sm font-semibold">2 · Ena stvar, ki je delovala
          <input name="delovalo" maxLength={200} className={polje} placeholder="npr. pritisk po izgubi – žoga nazaj v 5 s" />
        </label>
        <label className="block text-sm font-semibold">3 · Glavni fokus za naslednji trening
          <input name="fokus" maxLength={200} className={polje} placeholder="npr. zavarovanje 3 + 1 ob napadu – nihče ne ostane brez para" />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="rounded-xl bg-blue-600 px-5 py-3 text-base font-bold text-white">Shrani</button>
          <a href="/analiza-tekme" className="text-sm text-blue-300 underline">Polna Analiza 4.1 (kasneje, ob videu) →</a>
          <span data-hz-stanje="" className="text-sm text-green-300" aria-live="polite" />
        </div>
      </form>
      <div data-hz-seznam="" className="mt-3 text-sm text-slate-300" />
    </section>
  );
}

export const skriptaHitriZapis = String.raw`
(function () {
  var koren = document.getElementById("hitri-zapis"), S = window.U15Shramba;
  if (!koren || !S || koren.dataset.zagnano) return; koren.dataset.zagnano = "1";
  var f = document.getElementById("hz-obrazec"), ura = koren.querySelector("[data-hz-ura]"), st = koren.querySelector("[data-hz-stanje]");
  var T = JSON.parse(f.dataset.tekme || "[]"), tajmer = null;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function danes() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function seznam() {
    var Z = ((S.dobi("hitri-zapisi") || {}).seznam || []).slice(-5).reverse();
    koren.querySelector("[data-hz-seznam]").innerHTML = Z.length ? '<p class="font-semibold text-amber-200">Zadnji hitri zapisi</p><ul class="mt-1 space-y-1">' + Z.map(function (z) {
      return '<li class="rounded-lg border border-slate-700 bg-slate-950/60 p-2"><span class="text-xs text-slate-400">' + esc(z.datum) + ' · ' + esc(z.opis || "") + '</span><br><strong class="text-amber-100">Fokus:</strong> ' + esc(z.fokus || "–") + (z.delovalo ? '<br><span class="text-green-300">✔ ' + esc(z.delovalo) + '</span>' : "") + (z.goli ? '<br><span class="text-slate-400">Goli: ' + esc(z.goli) + '</span>' : "") + '</li>';
    }).join("") + '</ul>' : "";
  }
  koren.querySelector("[data-hz-odpri]").addEventListener("click", function () {
    f.hidden = !f.hidden; if (f.hidden) return;
    var pret = T.filter(function (t) { return t.datum <= danes(); })[0]; if (pret) f.tekma.value = pret.id;
    f.goli.focus();
    var s = 60; ura.textContent = "60 s"; clearInterval(tajmer);
    tajmer = setInterval(function () { s--; ura.textContent = s > 0 ? s + " s" : "čas ✔"; if (s <= 0) clearInterval(tajmer); }, 1000);
  });
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!f.fokus.value.trim() && !f.goli.value.trim() && !f.delovalo.value.trim()) { st.textContent = "Vpiši vsaj eno polje."; return; }
    var t = T.find(function (x) { return x.id === f.tekma.value; });
    var D = Object.assign({ seznam: [] }, S.dobi("hitri-zapisi") || {});
    var zapis = { id: S.nid(), tekma: t ? t.id : "", datum: t ? t.datum : danes(), opis: t ? t.opis : "ročno vnesena tekma", goli: f.goli.value.trim(), delovalo: f.delovalo.value.trim(), fokus: f.fokus.value.trim(), ustvarjeno: new Date().toISOString() };
    D.seznam = (D.seznam || []).filter(function (z) { return !(t && z.tekma === t.id); }).concat([zapis]).sort(function (a, b) { return String(a.datum).localeCompare(String(b.datum)); });
    S.nastavi("hitri-zapisi", D); clearInterval(tajmer); ura.textContent = "shranjeno";
    st.textContent = "✔ Shranjeno – fokus je predlog za naslednji trening (Domov in vrh treninga).";
    f.reset(); seznam();
  });
  S.nalozi("hitri-zapisi").then(seznam);
  S.naSpremembo("hitri-zapisi", seznam);
})();
`;
