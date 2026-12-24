// Vanilla JS za Domov: odprta opravila tedna (manjkajoče analize tekem, nevnesena prisotnost, opozorila semaforja)
// in fokus iz zadnjega hitrega zapisa na kartici naslednjega treninga.
export const skriptaOpravila = String.raw`
(function () {
  var box = document.getElementById("domov-opravila"), S = window.U15Shramba;
  if (!box || box.dataset.zagnano) return; box.dataset.zagnano = "1";
  var P = JSON.parse(box.dataset.podatki);
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var d = new Date(), danes = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  function plus(s, n) { var p = s.split("-"), x = new Date(+p[0], +p[1] - 1, +p[2]); x.setDate(x.getDate() + n); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
  function kratko(s) { var p = s.split("-"); return +p[2] + ". " + +p[1] + "."; }
  var lnk = {}; box.querySelectorAll("[data-lnk]").forEach(function (a) { lnk[a.dataset.lnk] = a.getAttribute("href"); });
  function izrisi() {
    if (!S) { box.querySelector("[data-seznam]").innerHTML = '<li class="text-slate-400">Shramba ni na voljo.</li>'; return; }
    Promise.all([S.nalozi("analize-tekem"), S.nalozi("hitri-zapisi"), S.nalozi("dnevnik"), S.nalozi("tekme"), window.U15Semafor ? window.U15Semafor.izracunaj(danes) : Promise.resolve({ rezultati: [] })]).then(function (r) {
      var A = S.dobi("analize-tekem") || {}, H = (S.dobi("hitri-zapisi") || {}).seznam || [], D = (S.dobi("dnevnik") || {}).seznam || [], T = (S.dobi("tekme") || {}).seznam || [], sem = r[4].rezultati;
      var od = plus(danes, -21), L = [];
      // 1) Tekme brez analize (koledar + ročni vnosi), zadnji 3 tedni.
      var tekme = P.tekme.filter(function (t) { return t.datum <= danes && t.datum >= od && !t.analiza; });
      T.forEach(function (t) { if (t.datum && t.datum <= danes && t.datum >= od && !tekme.some(function (x) { return x.datum === t.datum; })) tekme.push({ id: "r-" + t.id, datum: t.datum, opis: "NK Ljubljana U-15 – " + (t.nasprotnik || "tekma") }); });
      var brezAnalize = tekme.filter(function (t) { return !A[t.id] && !H.some(function (z) { return z.tekma === t.id || (!z.tekma && z.datum === t.datum); }); });
      if (brezAnalize.length === 1) L.push({ v: "analiza", h: '📝 <strong>Analiza tekme ' + esc(kratko(brezAnalize[0].datum)) + '</strong> – ' + esc(brezAnalize[0].opis) + ' <a class="text-blue-300 underline" href="' + lnk.zapis + '">⚡ hitri zapis (60 s)</a>' });
      else if (brezAnalize.length) L.push({ v: "analiza", h: '📝 <strong>Brez analize: ' + brezAnalize.length + (brezAnalize.length === 2 ? ' tekmi' : brezAnalize.length <= 4 ? ' tekme' : ' tekem') + '</strong>' (' + brezAnalize.map(function (t) { return esc(kratko(t.datum)); }).filter(function (x, i, a) { return a.indexOf(x) === i; }).join(", ") + ') <a class="text-blue-300 underline" href="' + lnk.zapis + '">⚡ hitri zapis (60 s)</a>' });
      // 2) Treningi brez vnesene prisotnosti, zadnja 2 tedna.
      var dni = {}; D.forEach(function (t) { if (t.datum) dni[t.datum] = 1; });
      var brez = P.treningi.filter(function (t) { return t.datum < danes && t.datum >= plus(danes, -14) && !dni[t.datum]; });
      if (brez.length) L.push({ v: "prisotnost", h: '✅ <strong>Prisotnost in RPE ni vnesena</strong> za ' + brez.length + ' ' + (brez.length === 1 ? "trening" : brez.length === 2 ? "treninga" : brez.length <= 4 ? "treninge" : "treningov") + ': ' + brez.slice(-4).map(function (t) { return esc(kratko(t.datum)); }).join(", ") + ' <a class="text-blue-300 underline" href="' + lnk.obremenitev + '">vnesi →</a>' });
      // 3) Semafor obremenitve.
      sem.filter(function (x) { return x.barva !== "zelena"; }).slice(0, 6).forEach(function (x) {
        L.push({ v: x.barva, h: (x.barva === "rdeca" ? "🔴" : "🟡") + ' <strong>' + esc(x.x.ime) + '</strong>: ' + esc(x.razlogi.join(" · ")) + '<br><span class="text-amber-200">→ ' + esc(x.predlog.join("; ")) + '</span>' });
      });
      var vec = sem.filter(function (x) { return x.barva !== "zelena"; }).length - 6;
      var ul = box.querySelector("[data-seznam]");
      ul.innerHTML = L.length ? L.map(function (x) { return '<li class="rounded-lg border ' + (x.v === "rdeca" ? "border-red-700 bg-red-950/30" : x.v === "rumena" ? "border-amber-700 bg-amber-950/20" : "border-slate-700 bg-slate-950/40") + ' px-3 py-2">' + x.h + '</li>'; }).join("") + (vec > 0 ? '<li class="text-xs text-slate-400">+ ' + vec + ' opozoril – <a class="underline" href="' + lnk.semafor + '">semafor</a></li>' : "")
        : '<li class="rounded-lg border border-green-800 bg-green-950/20 px-3 py-2 text-green-200">✔ Ni odprtih opravil – analize, prisotnost in obremenitev so urejeni.</li>';
      box.querySelector("[data-stevilo]").textContent = L.length ? String(L.length) : "0";
      // Fokus iz hitrega zapisa na kartici naslednjega treninga.
      // Fokus velja do prvega treninga po tekmi: pokaži, če med tekmo in danes še ni bilo treninga.
      var f = H.filter(function (z) { return z.fokus && z.datum <= danes && !P.treningi.some(function (t) { return t.datum > z.datum && t.datum < danes; }); }).pop();
      document.querySelectorAll("[data-fokus-domov]").forEach(function (el) {
        el.hidden = !f; if (f) el.innerHTML = '⚡ <strong>Fokus iz tekme ' + esc(kratko(f.datum)) + ':</strong> ' + esc(f.fokus);
      });
    });
  }
  izrisi();
  if (S) ["analize-tekem", "hitri-zapisi", "dnevnik", "tekme", "rast", "ekipe"].forEach(function (k) { S.naSpremembo(k, izrisi); });
})();
`;
