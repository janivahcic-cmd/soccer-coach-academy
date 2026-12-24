// Vanilla skripta vrha treninga (HitriTrening.tsx); v artifaktu jo build-artifact vstavi enkrat na datoteko.
import { prilagodiObliko, razdeliSkupine } from "../../lib/prilagoditev.ts";

/** Ena skripta na datoteko (v artifaktu je več treningov na isti strani). */
export const skriptaHitriTrening = String.raw`/*u15-ht*/
(function () {
  if (window.__u15HitriTrening) { window.__u15HitriTrening(); return; }
  var prilagodi = (${prilagodiObliko.toString()});
  var skupine = (${razdeliSkupine.toString()});
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function plus(s, n) { var p = s.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function kratko(s) { var p = s.split("-"); return +p[2] + ". " + +p[1] + "."; }
  function stevila(el) { var N = Math.max(4, Math.min(40, parseInt(el.querySelector("[data-ht-ig]").value, 10) || 28)), G = Math.max(0, Math.min(5, parseInt(el.querySelector("[data-ht-vr]").value, 10) || 0)); return { N: N, G: G }; }
  function izracun(P, N, G) {
    var sk = skupine(N, G);
    var vrst = P.vaje.map(function (v) { var r = prilagodi(v.naslov, N); return { v: v, r: r }; });
    return { sk: sk, vrst: vrst };
  }
  function izrisi(el) {
    var P = JSON.parse(el.dataset.ht), s = stevila(el), x = izracun(P, s.N, s.G);
    var spremenjeno = s.N !== 28 || s.G !== 3;
    var h = '<p><strong>Skupine po ravni:</strong> ' + esc(x.sk.skupine) + ' · <strong>Vratarji:</strong> ' + esc(x.sk.vratarji) + '</p>';
    var oblike = x.vrst.filter(function (y) { return y.r; });
    if (oblike.length) h += '<ul class="mt-2 space-y-1">' + oblike.map(function (y) {
      var isto = y.r.zdaj === y.r.prej;
      return '<li class="rounded-lg border ' + (isto ? "border-slate-700" : "border-amber-600 bg-amber-950/20") + ' px-2 py-1"><span class="text-xs text-slate-400">' + esc(y.v.cas) + ' · vaja ' + y.v.st + '</span> ' + esc(y.v.naslov.split(" – ")[0].split(":")[0]) + '<br>' + (isto ? '<span class="text-slate-300">' + esc(y.r.zdaj) + '</span>' : '<span class="text-slate-400 line-through">' + esc(y.r.prej) + '</span> → <strong class="text-amber-200">' + esc(y.r.zdaj) + '</strong> <span class="text-xs text-slate-400">(' + esc(y.r.opomba) + ')</span>') + '</li>';
    }).join("") + '</ul>';
    else h += '<p class="mt-1 text-slate-400">Glavne vaje nimajo igralne oblike za prilagoditev (moč, šprinti, testi) – skupine zgoraj.</p>';
    if (!spremenjeno) h = '<p class="text-xs text-slate-400">Načrt je za 28 + 3. Vpiši dejansko število – oblike in skupine se prilagodijo.</p>' + h;
    el.querySelector("[data-ht-izid]").innerHTML = h;
  }
  function fokus(el, S) {
    var P = JSON.parse(el.dataset.ht), box = el.querySelector("[data-ht-fokus]"); if (!P.datum || !S) return;
    // Fokus iz tekme velja za prvi trening po tekmi (tekma je po prejšnjem treningu).
    var Z = ((S.dobi("hitri-zapisi") || {}).seznam || []).filter(function (z) { return z.fokus && z.datum < P.datum && (!P.prej || z.datum >= P.prej); }).pop();
    box.hidden = !Z;
    if (Z) box.innerHTML = '⚡ <strong class="text-amber-200">Fokus iz tekme ' + esc(kratko(Z.datum)) + ':</strong> ' + esc(Z.fokus) + (Z.delovalo ? '<br><span class="text-green-300">✔ Delovalo: ' + esc(Z.delovalo) + '</span>' : "");
  }
  function petMinut(el) {
    var P = JSON.parse(el.dataset.ht), s = stevila(el), x = izracun(P, s.N, s.G);
    var o = document.createElement("div");
    o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "5 minut pred treningom");
    o.style.cssText = "position:fixed;inset:0;z-index:90;background:#020617;overflow:auto";
    var prostori = P.vaje.map(function (v) { return v.prostor; }).filter(function (p, i, a) { return p && a.indexOf(p) === i; }).slice(0, 3);
    var fz = el.querySelector("[data-ht-fokus]");
    o.innerHTML = '<div class="mx-auto flex min-h-full max-w-xl flex-col gap-3 p-4 text-slate-100">' +
      '<div class="flex items-start justify-between gap-2"><div><p class="text-xs font-bold uppercase tracking-widest text-cyan-300">5 min pred treningom</p><h2 class="text-xl font-extrabold leading-tight">' + esc(P.naslov) + '</h2><p class="text-sm text-slate-300">' + esc(P.tema) + '</p></div><button type="button" data-5-zapri class="rounded-xl border border-slate-600 px-4 py-2 text-xl" aria-label="Zapri">✕</button></div>' +
      (fz && !fz.hidden ? '<div class="rounded-xl border border-amber-500 bg-amber-950/40 p-3 text-sm">' + fz.innerHTML + '</div>' : "") +
      '<div class="rounded-xl border border-slate-700 bg-slate-900 p-3"><p class="text-xs font-bold uppercase text-cyan-300">Igrišče in dimenzije</p><ul class="mt-1 list-disc pl-5 text-sm">' + prostori.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + '</ul></div>' +
      '<div class="rounded-xl border border-slate-700 bg-slate-900 p-3"><p class="text-xs font-bold uppercase text-cyan-300">Rekviziti</p><p class="mt-1 text-sm">' + esc(P.oprema.join(" · ") || "–") + '</p></div>' +
      '<div class="rounded-xl border border-slate-700 bg-slate-900 p-3"><p class="text-xs font-bold uppercase text-cyan-300">Skupine (' + s.N + ' + ' + s.G + ')</p><p class="mt-1 text-lg font-bold">' + esc(x.sk.skupine) + '</p><p class="text-sm text-slate-300">' + esc(x.sk.vratarji) + '</p>' + x.vrst.filter(function (y) { return y.r && y.r.zdaj !== y.r.prej; }).map(function (y) { return '<p class="text-sm text-amber-200">Vaja ' + y.v.st + ': ' + esc(y.r.zdaj) + '</p>'; }).join("") + '</div>' +
      '<div class="rounded-xl border border-slate-700 bg-slate-900 p-3"><p class="text-xs font-bold uppercase text-cyan-300">3 ključni poudarki</p><ol class="mt-1 list-decimal space-y-1 pl-5 text-base">' + P.poudarki.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + '</ol></div>' +
      '<div class="rounded-xl border border-green-700 bg-green-950/30 p-3"><p class="text-xs font-bold uppercase text-green-300">Merilo uspeha</p><p class="mt-1 text-base">' + esc(P.merilo || "–") + '</p></div>' +
      '<div class="mt-auto pb-2 text-center"><p data-5-ura class="font-mono text-6xl font-extrabold tabular-nums">5:00</p><button type="button" data-5-start class="mt-2 w-full rounded-2xl bg-cyan-500 px-4 py-5 text-2xl font-extrabold text-slate-950">▶ Začni odštevanje</button><button type="button" data-5-reset class="mt-2 text-sm text-slate-400 underline">Ponastavi</button></div></div>';
    document.body.appendChild(o);
    var prej = document.body.style.overflow; document.body.style.overflow = "hidden";
    var ostalo = 300, tek = null, ura = o.querySelector("[data-5-ura]"), b = o.querySelector("[data-5-start]");
    function pokazi() { ura.textContent = Math.floor(ostalo / 60) + ":" + String(ostalo % 60).padStart(2, "0"); }
    function ustavi() { clearInterval(tek); tek = null; }
    b.addEventListener("click", function () {
      if (tek) { ustavi(); b.textContent = "▶ Nadaljuj"; return; }
      b.textContent = "❚❚ Ustavi";
      tek = setInterval(function () { ostalo--; pokazi(); if (ostalo <= 0) { ustavi(); ura.textContent = "ZAČNI!"; b.textContent = "▶ Znova"; ostalo = 300; if (navigator.vibrate) navigator.vibrate([300, 150, 300]); } }, 1000);
    });
    o.querySelector("[data-5-reset]").addEventListener("click", function () { ustavi(); ostalo = 300; pokazi(); b.textContent = "▶ Začni odštevanje"; });
    function zapri() { ustavi(); o.remove(); document.body.style.overflow = prej; document.removeEventListener("keydown", tipka); }
    function tipka(e) { if (e.key === "Escape") zapri(); }
    document.addEventListener("keydown", tipka);
    o.querySelector("[data-5-zapri]").addEventListener("click", zapri);
  }
  function zazeni() {
    var S = window.U15Shramba;
    document.querySelectorAll("[data-ht]").forEach(function (el) {
      if (el.dataset.zagnano) return; el.dataset.zagnano = "1";
      var P = JSON.parse(el.dataset.ht);
      el.addEventListener("input", function () {
        izrisi(el);
        if (!S) return;
        var s = stevila(el), D = Object.assign({}, S.dobi("prisotnost-treningov") || {});
        if (s.N === 28 && s.G === 3) delete D[P.id]; else D[P.id] = { ig: s.N, vr: s.G };
        S.nastavi("prisotnost-treningov", D);
      });
      el.querySelector("[data-ht-5min]").addEventListener("click", function () { petMinut(el); });
      izrisi(el);
    });
    if (!S) return;
    Promise.all([S.nalozi("prisotnost-treningov"), S.nalozi("hitri-zapisi")]).then(function () {
      var D = S.dobi("prisotnost-treningov") || {};
      document.querySelectorAll("[data-ht]").forEach(function (el) {
        var P = JSON.parse(el.dataset.ht), z = D[P.id];
        if (z && !el.dataset.vneseno) { el.dataset.vneseno = "1"; el.querySelector("[data-ht-ig]").value = z.ig; el.querySelector("[data-ht-vr]").value = z.vr; izrisi(el); }
        fokus(el, S);
      });
    });
  }
  window.__u15HitriTrening = zazeni;
  zazeni();
})();
`;
