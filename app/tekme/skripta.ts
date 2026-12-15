// Vanilla JS za stran Tekme: kazalniki prioritet + ocene igralcev v enem vnosu.
// Podatki: U15Shramba ključ "tekme" = { seznam: [{ id, datum, nasprotnik, ekipa, rezultat, moc, opombe, v: {}, ocene: {} }], izbrana }.
export const skriptaTekme = String.raw`
(function () {
  var koren = document.getElementById("tk-orodje");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var S = window.U15Shramba;
  var K = JSON.parse(koren.dataset.kazalniki);
  var POL = JSON.parse(koren.dataset.polozaji);
  var Z = JSON.parse(koren.dataset.zacetni || "{}");
  var OM = JSON.parse(koren.dataset.omejitve || "[]");
  var NAZ = JSON.parse(koren.dataset.ekipe || "{}");
  function naziv(e) { return NAZ[e] || (e ? e + " ekipa" : "–"); }
  function vEkipi(x, t) {
    if (t.ekipa === "U15") return true; // cela ekipa – vsi igralci
    // x.liga: za katero ligaško ekipo igralec igra, če ni iz svoje skupine (npr. vratar iz B brani za Modre).
    if (x.liga && (t.ekipa === "A" || t.ekipa === "BC")) return x.liga === t.ekipa;
    return t.ekipa === "BC" ? x.ekipa === "B" || x.ekipa === "C" : x.ekipa === t.ekipa;
  }
  function omejitev(t) { return OM.find(function (o) { return t.datum >= o.od && t.datum <= o.do; }) || null; }
  var T = null, E = null; // tekme, ekipe
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var redPol = {}; POL.forEach(function (p, i) { redPol[p.koda] = i; });
  function rp(x) { var r = redPol[x || ""]; return r === undefined ? POL.length : r; }
  function poPol(a, b) { return (rp(a.pol) - rp(b.pol)) || a.ime.localeCompare(b.ime, "sl"); }
  function selPol(v, prazno) {
    var zn = POL.some(function (p) { return p.koda === v; });
    return '<option value=""' + (v ? "" : " selected") + ">" + (prazno || "?") + "</option>" +
      (v && !zn ? '<option selected value="' + esc(v) + '">' + esc(v) + "</option>" : "") +
      POL.map(function (p) { return '<option value="' + p.koda + '"' + (p.koda === v ? " selected" : "") + ">" + p.koda + "</option>"; }).join("");
  }
  function barvaOcene(x) { return x === null ? "text-slate-500" : x >= 8 ? "text-green-400" : x >= 7 ? "text-lime-300" : x >= 6 ? "text-amber-300" : "text-red-400"; }
  var inp = "rounded-md border border-slate-600 bg-slate-950 px-1.5 py-1 text-sm text-slate-100";
  function izbrana() { return T.seznam.find(function (t) { return t.id === T.izbrana; }) || null; }
  function opis(t) { return (t.datum || "?") + " · " + naziv(t.ekipa) + " · " + (t.nasprotnik || "?") + (t.rezultat ? " " + t.rezultat : ""); }
  function uredi() { T.seznam.sort(function (a, b) { return String(a.datum).localeCompare(String(b.datum)); }); }
  function shrani() { S.nastavi("tekme", T); }

  // --- Kazalniki ---
  function sestej(v, id, vrsta) {
    v = v || {};
    if (id === "podaje-pritisk") {
      var u = (v[id + ":u:1"] || 0) + (v[id + ":u:2"] || 0), n = (v[id + ":n:1"] || 0) + (v[id + ":n:2"] || 0);
      return u + n ? Math.round(100 * u / (u + n)) : null;
    }
    if (vrsta === "ocena") {
      var a = v[id + ":1"] || 0, b = v[id + ":2"] || 0, c = (a ? 1 : 0) + (b ? 1 : 0);
      return c ? Math.round(10 * (a + b) / c) / 10 : null;
    }
    var s = (v[id + ":1"] || 0) + (v[id + ":2"] || 0);
    return s;
  }
  function fmt(k, x) { return x === null || x === undefined ? "–" : k.id === "podaje-pritisk" ? x + " %" : String(x); }
  function izrisiKazalnike() {
    var t = izbrana(); if (!t) return;
    koren.querySelectorAll("[data-stej] output").forEach(function (o) { o.textContent = t.v[o.parentNode.dataset.stej] || 0; });
    koren.querySelectorAll("[data-ocena]").forEach(function (el) { el.value = t.v[el.dataset.ocena] || ""; });
    koren.querySelectorAll("[data-meta]").forEach(function (el) { el.value = t[el.dataset.meta] || ""; });
    K.forEach(function (k) { var el = $("vr-sk-" + k.id); if (el) el.textContent = fmt(k, sestej(t.v, k.id, k.vrsta)); });
  }
  koren.querySelectorAll("[data-stej]").forEach(function (el) {
    var k = el.dataset.stej;
    function spremeni(d) { var t = izbrana(); if (!t) return; t.v[k] = Math.max(0, (t.v[k] || 0) + d); shrani(); izrisiKazalnike(); izrisiZgodovino(); }
    el.querySelector("[data-plus]").addEventListener("click", function () { spremeni(1); });
    el.querySelector("[data-minus]").addEventListener("click", function () { spremeni(-1); });
  });
  koren.querySelectorAll("[data-ocena]").forEach(function (el) {
    el.addEventListener("change", function () { var t = izbrana(); if (!t) return; t.v[el.dataset.ocena] = Number(el.value) || 0; shrani(); izrisiKazalnike(); izrisiZgodovino(); });
  });
  koren.querySelectorAll("[data-meta]").forEach(function (el) {
    el.addEventListener("change", function () {
      var t = izbrana(); if (!t) return;
      t[el.dataset.meta] = el.value.trim();
      if (el.dataset.meta === "datum") uredi();
      shrani(); izrisiIzbiro(); izrisiZgodovino();
      if (el.dataset.meta === "ekipa") izrisiOcene();
    });
  });

  // --- Ocene igralcev ---
  var elVsi = $("tk-vsi");
  function izrisiOcene() {
    var t = izbrana(), el = $("tk-ocene"); if (!t) { el.innerHTML = ""; return; }
    var ig = E.igralci.filter(function (x) { return elVsi.checked || !t.ekipa || vEkipi(x, t) || t.ocene[x.id]; })
      .sort(function (a, b) { return (vEkipi(a, t) ? "" : a.ekipa || "Z").localeCompare(vEkipi(b, t) ? "" : b.ekipa || "Z") || poPol(a, b); });
    var ocOpt = function (v) { var o = '<option value="">–</option>'; for (var i = 10; i >= 1; i -= 0.5) o += "<option" + (Number(v) === i ? " selected" : "") + ">" + i + "</option>"; return o; };
    var rpeOpt = function (v) { var o = '<option value="">–</option>'; for (var i = 0; i <= 10; i++) o += "<option" + (v !== "" && v !== undefined && Number(v) === i ? " selected" : "") + ">" + i + "</option>"; return o; };
    var om = omejitev(t);
    var h = (om ? '<p class="mb-2 rounded-lg border border-amber-700 bg-amber-950/30 px-3 py-2 text-sm text-amber-200">Teden ' + om.teden + ": največ " + om.max + " min na igralca.</p>" : "") + '<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="text-xs text-slate-400"><tr><th class="py-2 pr-2">Igralec</th><th class="py-2 pr-2">Pozicija</th><th class="py-2 pr-2">Minute</th><th class="py-2 pr-2" title="Igralec sam, ~30 min po tekmi (CR-10)">RPE igralca</th><th class="py-2 pr-2">Ocena</th><th class="py-2">Opomba (1 dobra stvar + 1 izboljšava)</th></tr></thead><tbody>';
    ig.forEach(function (x) {
      var z = t.ocene[x.id] || {};
      h += '<tr class="border-t border-slate-800" data-pid="' + x.id + '"><td class="py-1.5 pr-2 font-medium">' + esc(x.ime) + (!vEkipi(x, t) || t.ekipa === "BC" ? ' <span class="text-xs text-slate-500">(' + (x.ekipa || "–") + ")</span>" : "") + "</td>" +
        '<td class="py-1.5 pr-2"><select data-o="pol" class="' + inp + '">' + selPol(z.pol !== undefined ? z.pol : x.pol, "–") + "</select></td>" +
        '<td class="py-1.5 pr-2"><input data-o="min" type="number" min="0" max="100" inputmode="numeric" value="' + esc(z.min || "") + '" class="' + inp + ' w-16' + (om && Number(z.min) > om.max ? " border-red-500 text-red-300" : "") + '"' + (om && Number(z.min) > om.max ? ' title="Preseženo: največ ' + om.max + ' min"' : "") + "></td>" +
        '<td class="py-1.5 pr-2"><select data-o="rpe" class="' + inp + '">' + rpeOpt(z.rpe) + "</select></td>" +
        '<td class="py-1.5 pr-2"><select data-o="ocena" class="' + inp + " font-semibold " + barvaOcene(z.ocena ? Number(z.ocena) : null) + '">' + ocOpt(z.ocena) + "</select></td>" +
        '<td class="py-1.5"><input data-o="opomba" value="' + esc(z.opomba || "") + '" class="' + inp + ' w-full min-w-[12rem]"></td></tr>';
    });
    h += "</tbody></table></div>";
    var oc = Object.keys(t.ocene).map(function (k) { return Number(t.ocene[k].ocena); }).filter(Boolean);
    var mins = Object.keys(t.ocene).reduce(function (a, k) { return a + (Number(t.ocene[k].min) || 0); }, 0);
    h += '<p class="mt-2 text-sm text-slate-400">Ocenjenih: ' + oc.length + (oc.length ? " · povprečje ekipe " + (oc.reduce(function (a, b) { return a + b; }, 0) / oc.length).toFixed(1) : "") + (mins ? " · vpisanih minut " + mins : "") + "</p>";
    if (!ig.length) h = '<p class="text-sm text-slate-400">Ni igralcev v tej ekipi – dodaj jih na strani Ekipe.</p>';
    el.innerHTML = h;
  }
  $("tk-ocene").addEventListener("change", function (ev) {
    var tr = ev.target.closest("[data-pid]"), t = izbrana(); if (!tr || !t) return;
    var z = t.ocene[tr.dataset.pid] || (t.ocene[tr.dataset.pid] = {});
    z[ev.target.dataset.o] = ev.target.value.trim();
    if (!z.ocena && !z.min && !z.opomba && !z.rpe) delete t.ocene[tr.dataset.pid];
    shrani();
    if (ev.target.dataset.o === "ocena" || ev.target.dataset.o === "min") izrisiOcene();
    izrisiPregled();
  });
  elVsi.addEventListener("change", izrisiOcene);

  // --- Izbira tekme ---
  function izrisiIzbiro() {
    var sez = T.seznam.slice().reverse();
    $("tk-izbira").innerHTML = sez.length ? sez.map(function (t) { return '<option value="' + t.id + '"' + (t.id === T.izbrana ? " selected" : "") + ">" + esc(opis(t)) + "</option>"; }).join("") : '<option value="">– še ni tekem –</option>';
    var t = izbrana();
    $("tk-vnos").hidden = !t; $("tk-prazno").hidden = !!t;
  }
  function odpri(id) { T.izbrana = id; shrani(); izrisiVse(); }
  $("tk-izbira").addEventListener("change", function () { odpri($("tk-izbira").value); });
  $("tk-nova").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = ev.target; if (!f.datum.value) { f.datum.focus(); return; }
    var t = { id: S.nid(), datum: f.datum.value, nasprotnik: f.nasprotnik.value.trim(), ekipa: f.ekipa.value, rezultat: "", moc: "", opombe: "", v: {}, ocene: {} };
    T.seznam.push(t); uredi(); f.datum.value = ""; f.nasprotnik.value = "";
    odpri(t.id);
    $("tk-vnos").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("tk-brisi").addEventListener("click", function () {
    var t = izbrana(); if (!t || !confirm("Izbrišem tekmo " + opis(t) + " s kazalniki in ocenami?")) return;
    T.seznam = T.seznam.filter(function (y) { return y !== t; });
    T.izbrana = T.seznam.length ? T.seznam[T.seznam.length - 1].id : null; shrani(); izrisiVse();
  });

  // --- Zgodovina, trend, pregled ---
  function izrisiZgodovino() {
    var el = $("tk-zgodovina"), filter = $("tk-filter").value;
    var z = T.seznam.filter(function (m) { return !filter || m.ekipa === filter; });
    if (!z.length) { el.innerHTML = '<p class="text-sm text-slate-400">Še ni tekem.</p>'; return; }
    var h = '<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="text-slate-400"><tr><th class="py-2 pr-3">Tekma</th>';
    K.forEach(function (k) { h += '<th class="py-2 pr-3">P' + k.prioriteta + ": " + esc(k.naslov) + "</th>"; });
    h += '<th class="py-2 pr-3">Ø ocena igralcev</th></tr></thead><tbody>';
    z.forEach(function (m, zi) {
      var prej = null;
      for (var q = zi - 1; q >= 0; q--) { if ((z[q].ekipa || "") === (m.ekipa || "")) { prej = z[q]; break; } }
      var oc = Object.keys(m.ocene || {}).map(function (k) { return Number(m.ocene[k].ocena); }).filter(Boolean);
      var akt = m.id === T.izbrana ? " bg-blue-950/40" : "";
      h += '<tr class="cursor-pointer border-t border-slate-800 align-top hover:bg-slate-800/50' + akt + '" data-odpri="' + m.id + '"><td class="py-2 pr-3"><strong>' + (m.ekipa ? esc(naziv(m.ekipa)) + " · " : "") + esc(m.datum) + "</strong><br>" + esc(m.nasprotnik) + " " + esc(m.rezultat) + '<br><span class="text-xs text-slate-400">' + esc(m.moc) + "</span></td>";
      K.forEach(function (k) {
        var x = sestej(m.v, k.id, k.vrsta), p = prej ? sestej(prej.v, k.id, k.vrsta) : null, puscica = "";
        if (x !== null && p !== null && x !== p) {
          var bolje = (x > p) === (k.smer === "vec");
          puscica = ' <span class="' + (bolje ? "text-green-400" : "text-red-400") + '">' + (x > p ? "▲" : "▼") + "</span>";
        }
        h += '<td class="py-2 pr-3">' + fmt(k, x) + puscica + "</td>";
      });
      h += '<td class="py-2 pr-3">' + (oc.length ? (oc.reduce(function (a, b) { return a + b; }, 0) / oc.length).toFixed(1) : "–") + "</td></tr>";
    });
    el.innerHTML = h + "</tbody></table></div>";
  }
  $("tk-zgodovina").addEventListener("click", function (ev) {
    var tr = ev.target.closest("[data-odpri]"); if (!tr) return;
    odpri(tr.dataset.odpri); $("tk-vnos").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("tk-filter").addEventListener("change", izrisiZgodovino);

  function statistika(pid) {
    var o = [], m = 0, n = 0;
    T.seznam.forEach(function (t) { var z = (t.ocene || {})[pid]; if (!z) return; n++; if (z.ocena) o.push(Number(z.ocena)); m += Number(z.min) || 0; });
    return { tekem: n, n: o.length, avg: o.length ? o.reduce(function (a, b) { return a + b; }, 0) / o.length : null, min: m, zadnja: o.length ? o[o.length - 1] : null };
  }
  function izrisiPregled() {
    var el = $("tk-pregled");
    var vrst = E.igralci.map(function (x) { return { x: x, p: statistika(x.id) }; }).filter(function (o) { return o.p.tekem; })
      .sort(function (a, b) { return (a.x.ekipa || "Z").localeCompare(b.x.ekipa || "Z") || ((b.p.avg || 0) - (a.p.avg || 0)); });
    if (!vrst.length) { el.innerHTML = '<p class="text-sm text-slate-400">Še ni ocen.</p>'; return; }
    var h = '<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="text-xs text-slate-400"><tr><th class="py-2 pr-3">Igralec</th><th class="py-2 pr-3">Ekipa</th><th class="py-2 pr-3">Pozicija</th><th class="py-2 pr-3">Tekem</th><th class="py-2 pr-3">Minute skupaj</th><th class="py-2 pr-3">Ø ocena</th><th class="py-2">Zadnja</th></tr></thead><tbody>';
    vrst.forEach(function (o) {
      h += '<tr class="border-t border-slate-800"><td class="py-1.5 pr-3 font-medium">' + esc(o.x.ime) + '</td><td class="py-1.5 pr-3">' + (o.x.ekipa || "–") + '</td><td class="py-1.5 pr-3">' + esc(o.x.pol || "?") + (o.x.pol2 ? " / " + esc(o.x.pol2) : "") + '</td><td class="py-1.5 pr-3">' + o.p.tekem + '</td><td class="py-1.5 pr-3">' + o.p.min + '</td><td class="py-1.5 pr-3 font-semibold ' + barvaOcene(o.p.avg) + '">' + (o.p.avg === null ? "–" : o.p.avg.toFixed(1)) + '</td><td class="py-1.5 ' + barvaOcene(o.p.zadnja) + '">' + (o.p.zadnja === null ? "–" : o.p.zadnja) + "</td></tr>";
    });
    el.innerHTML = h + "</tbody></table></div>";
  }

  // --- Povzetek ---
  $("tk-kopiraj").addEventListener("click", function () {
    var t = izbrana(); if (!t) return;
    var v = ["Tekma U-15" + (t.ekipa ? " – " + naziv(t.ekipa) : "") + ": " + (t.datum || "") + " " + (t.nasprotnik || "") + " " + (t.rezultat || ""), "Nasprotnik: " + (t.moc || "–"), "", "Kazalniki prioritet:"];
    K.forEach(function (k) { v.push("P" + k.prioriteta + " " + k.naslov + ": " + fmt(k, sestej(t.v, k.id, k.vrsta))); });
    var vrst = E.igralci.filter(function (x) { return t.ocene[x.id]; }).sort(poPol);
    if (vrst.length) {
      v.push("", "Igralci:");
      vrst.forEach(function (x) { var z = t.ocene[x.id]; v.push(x.ime + " | " + (z.pol || x.pol || "?") + " | " + (z.min || "?") + " min | ocena " + (z.ocena || "–") + (z.opomba ? " | " + z.opomba : "")); });
    }
    if (t.opombe) v.push("", "Opombe: " + t.opombe);
    var b = v.join("\n"), ta = $("tk-izpis"), sp = $("tk-sporocilo");
    ta.value = b; ta.hidden = false;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(b).then(function () { sp.textContent = "Kopirano ✔"; }, function () { ta.select(); });
    else ta.select();
  });

  function izrisiVse() { izrisiIzbiro(); izrisiKazalnike(); izrisiOcene(); izrisiZgodovino(); izrisiPregled(); }
  S.osvezi();
  Promise.all([S.nalozi("tekme"), S.ekipe(Z)]).then(function (r) {
    T = r[0] || { seznam: [], izbrana: null }; T.seznam = T.seznam || [];
    T.seznam.forEach(function (t) { t.v = t.v || {}; t.ocene = t.ocene || {}; });
    if (S.dobi("tekme") !== T) S.nastavi("tekme", T);
    E = r[1]; uredi();
    if (!izbrana() && T.seznam.length) T.izbrana = T.seznam[T.seznam.length - 1].id;
    izrisiVse();
    S.naSpremembo("ekipe", function () { E = S.dobi("ekipe"); izrisiOcene(); izrisiPregled(); });
  });
})();
`;
