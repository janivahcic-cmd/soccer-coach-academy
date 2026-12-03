// Vanilla JS za orodje Ekipe (deluje tudi v samostojnem artifaktu).
export const skriptaEkip = String.raw`
(function () {
  var koren = document.getElementById("ek-orodje");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var POL = JSON.parse(koren.dataset.polozaji);
  var BARVE = JSON.parse(koren.dataset.barve);
  var EKIPE = ["A", "B", "C"];
  var KLJUC = "u15-ekipe-v1";
  var trajno = true;
  var d;
  try { d = JSON.parse(localStorage.getItem(KLJUC) || "null"); } catch (e) { trajno = false; }
  function predloga() {
    // Prazna mesta: 3 vratarji + 28 igralcev; trener vpiše imena, ekipo in položaj.
    var ig = [];
    for (var i = 1; i <= 3; i++) ig.push({ id: nid(), ime: "Vratar " + i, pol: "GK", ekipa: "", status: "ok" });
    for (var j = 1; j <= 28; j++) ig.push({ id: nid(), ime: "Igralec " + j, pol: "", ekipa: "", status: "ok" });
    return ig;
  }
  var Z = JSON.parse(koren.dataset.zacetni || "{}");
  Z.igralci = Z.igralci || [];
  function izZacetnih() {
    return Z.igralci.map(function (x) { return { id: nid(), ime: x.ime, pol: x.pol || "", ekipa: x.ekipa || "", status: "ok" }; });
  }
  function zacetni() { return Z.igralci.length ? izZacetnih() : predloga(); }
  if (!d) d = { igralci: zacetni(), skupin: 3, nacin: "mesano", verzija: Z.verzija };
  else if (Z.verzija && d.verzija !== Z.verzija) {
    // Nov začetni seznam: odstrani nedotaknjena prazna mesta in dodaj manjkajoče igralce (obstoječih ne spreminja).
    d.igralci = d.igralci.filter(function (x) { return !(/^(Igralec|Vratar) \d+$/.test(x.ime) && !x.ekipa); });
    var imena = {}; d.igralci.forEach(function (x) { imena[x.ime.toLowerCase()] = 1; });
    izZacetnih().forEach(function (x) { if (!imena[x.ime.toLowerCase()]) d.igralci.push(x); });
    d.verzija = Z.verzija;
  }
  function shrani() { if (!trajno) return; try { localStorage.setItem(KLJUC, JSON.stringify(d)); } catch (e) { trajno = false; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function nid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  var redPol = {}; POL.forEach(function (p, i) { redPol[p.koda] = i; }); redPol[""] = POL.length;
  function normPol(x) {
    x = String(x || "").trim().toUpperCase();
    var alias = { VRATAR: "GK", V: "GK", GOLMAN: "GK", STOPER: "CB", BRANILEC: "CB", LB: "FB", RB: "FB", BOK: "FB", "7": "W", "11": "W", KRILO: "W", LW: "W", RW: "W", NAPADALEC: "9", ST: "9", CF: "9", CM: "8", DM: "6", AM: "10" };
    if (redPol[x] !== undefined) return x;
    return alias[x] || "";
  }
  function poPol(a, b) { return (redPol[a.pol] - redPol[b.pol]) || a.ime.localeCompare(b.ime, "sl"); }
  var selPol = function (v) { return '<option value=""' + (v ? "" : " selected") + ">?</option>" + POL.map(function (p) { return '<option value="' + p.koda + '"' + (p.koda === v ? " selected" : "") + ">" + p.koda + "</option>"; }).join(""); };
  var selEk = function (v) { return '<option value=""' + (v ? "" : " selected") + ">–</option>" + EKIPE.map(function (e) { return '<option' + (e === v ? " selected" : "") + ">" + e + "</option>"; }).join(""); };
  var STATUS = { ok: "prisoten", odsoten: "odsoten", poskodovan: "poškodovan" };
  var selSt = function (v) { return Object.keys(STATUS).map(function (k) { return '<option value="' + k + '"' + (k === v ? " selected" : "") + ">" + STATUS[k] + "</option>"; }).join(""); };
  var inp = "rounded-md border border-slate-600 bg-slate-950 px-1.5 py-1 text-sm text-slate-100";

  function izrisiSeznam() {
    var h = "";
    var nerazp = d.igralci.some(function (x) { return !x.ekipa; });
    (nerazp ? [""] : []).concat(EKIPE).forEach(function (e) {
      var ig = d.igralci.filter(function (x) { return (x.ekipa || "") === e; }).sort(e ? poPol : function () { return 0; });
      var pris = ig.filter(function (x) { return x.status === "ok"; }).length;
      var okvir = e ? "border-slate-700 bg-slate-900" : "border-amber-600 bg-amber-950/20 lg:col-span-3";
      var naslov = e ? e + " ekipa" : "Nerazporejeni – vpiši ime, izberi ekipo in položaj";
      h += '<div class="rounded-xl border p-4 ' + okvir + '"><h3 class="text-lg font-semibold">' + naslov + ' <span class="text-sm font-normal text-slate-400">' + pris + " / " + ig.length + " prisotnih</span></h3>";
      if (!ig.length) h += '<p class="mt-2 text-sm text-slate-500">Še ni igralcev.</p>';
      h += '<ul class="mt-2 ' + (e ? "space-y-1.5" : "grid gap-x-8 gap-y-1.5 lg:grid-cols-2") + '">';
      ig.forEach(function (x) {
        var zat = x.status === "ok" ? "" : " opacity-50";
        h += '<li class="flex flex-wrap items-center gap-1.5' + zat + '" data-id="' + x.id + '">' +
          '<input data-f="ime" value="' + esc(x.ime) + '" class="min-w-[8rem] flex-1 rounded-md border border-transparent bg-transparent px-1.5 py-1 text-sm font-medium text-slate-100 hover:border-slate-600 focus:border-blue-500 focus:outline-none" aria-label="Ime in priimek">' +
          '<select data-f="pol" class="' + inp + '" aria-label="Položaj">' + selPol(x.pol) + "</select>" +
          '<select data-f="ekipa" class="' + inp + '" aria-label="Ekipa">' + selEk(x.ekipa) + "</select>" +
          '<select data-f="status" class="' + inp + '" aria-label="Status">' + selSt(x.status) + "</select>" +
          '<button type="button" data-brisi class="px-1 text-red-400 hover:text-red-300" aria-label="Odstrani">✕</button></li>';
      });
      h += "</ul></div>";
    });
    document.getElementById("ek-seznam").innerHTML = h;
    var vsi = d.igralci.length, pris = d.igralci.filter(function (x) { return x.status === "ok"; }).length;
    document.getElementById("ek-povzetek").textContent = "Skupaj " + vsi + " igralcev · prisotnih " + pris + " (vratarjev " + d.igralci.filter(function (x) { return x.status === "ok" && x.pol === "GK"; }).length + ")" +
      (function (n) { return n ? " · nerazporejenih " + n : ""; })(d.igralci.filter(function (x) { return !x.ekipa; }).length);
  }

  document.getElementById("ek-seznam").addEventListener("change", function (ev) {
    var li = ev.target.closest("[data-id]"); if (!li) return;
    var x = d.igralci.find(function (y) { return y.id === li.dataset.id; }); if (!x) return;
    var v = ev.target.value; if (ev.target.dataset.f === "ime") { v = v.trim(); if (!v) { izrisiSeznam(); return; } }
    x[ev.target.dataset.f] = v; shrani(); izrisiSeznam();
  });
  document.getElementById("ek-seznam").addEventListener("click", function (ev) {
    if (!ev.target.hasAttribute("data-brisi")) return;
    var li = ev.target.closest("[data-id]");
    var x = d.igralci.find(function (y) { return y.id === li.dataset.id; });
    if (!x || !confirm("Odstranim igralca " + x.ime + "?")) return;
    d.igralci = d.igralci.filter(function (y) { return y !== x; }); shrani(); izrisiSeznam();
  });

  document.getElementById("ek-dodaj").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = ev.target, ime = f.ime.value.trim(); if (!ime) return;
    d.igralci.push({ id: nid(), ime: ime, pol: f.pol.value, ekipa: f.ekipa.value, status: "ok" });
    f.ime.value = ""; f.ime.focus(); shrani(); izrisiSeznam();
  });
  document.getElementById("ek-uvozi").addEventListener("click", function () {
    var ta = document.getElementById("ek-prilepi"), ekipa = "", n = 0;
    ta.value.split(/\r?\n/).forEach(function (l) {
      l = l.trim(); if (!l) return;
      var m = l.match(/^([ABC])\s*ekipa:?$/i) || l.match(/^ekipa\s*([ABC]):?$/i);
      if (m) { ekipa = m[1].toUpperCase(); return; }
      var p = l.split(/\t|;/).map(function (s) { return s.trim(); });
      if (!p[0] || /^ime$/i.test(p[0])) return;
      var ek = (p[2] || "").toUpperCase(); if (EKIPE.indexOf(ek) < 0) ek = ekipa;
      d.igralci.push({ id: nid(), ime: p[0], pol: normPol(p[1]), ekipa: ek, status: "ok" }); n++;
    });
    ta.value = ""; shrani(); izrisiSeznam();
    document.getElementById("ek-sporocilo").textContent = "Dodanih " + n + " igralcev.";
  });
  document.getElementById("ek-predloga").addEventListener("click", function () {
    if (d.igralci.length && !confirm("Zamenjam trenutni seznam (" + d.igralci.length + " igralcev) z začetnim seznamom? Vnesene spremembe se izgubijo.")) return;
    d.igralci = zacetni(); shrani(); izrisiSeznam();
  });
  document.getElementById("ek-vsi-prisotni").addEventListener("click", function () {
    d.igralci.forEach(function (x) { if (x.status === "odsoten") x.status = "ok"; }); shrani(); izrisiSeznam();
  });

  // --- Delitev v skupine ---
  function premesaj(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var zadnjeSkupine = [];
  function razdeli() {
    var pris = d.igralci.filter(function (x) { return x.status === "ok"; });
    var n = Number(d.skupin) || 3, sk = [];
    if (d.nacin === "ekipe") {
      sk = EKIPE.concat([""]).map(function (e) { return { ime: e ? e + " ekipa" : "Brez ekipe", ig: pris.filter(function (x) { return (x.ekipa || "") === e; }).sort(poPol) }; }).filter(function (s) { return s.ig.length; });
    } else {
      for (var i = 0; i < n; i++) sk.push({ ime: BARVE[i % BARVE.length].ime, ig: [] });
      POL.concat([{ koda: "" }]).forEach(function (p) {
        premesaj(pris.filter(function (x) { return (x.pol || "") === p.koda; })).forEach(function (x) {
          // Skupina z najmanj igralci tega položaja, nato z najmanj igralci, nato z najmanj iz iste ekipe.
          var c = sk.slice().sort(function (a, b) {
            var pa = a.ig.filter(function (y) { return y.pol === x.pol; }).length, pb = b.ig.filter(function (y) { return y.pol === x.pol; }).length;
            var ea = a.ig.filter(function (y) { return y.ekipa === x.ekipa; }).length, eb = b.ig.filter(function (y) { return y.ekipa === x.ekipa; }).length;
            return (pa - pb) || (a.ig.length - b.ig.length) || (ea - eb) || (Math.random() - 0.5);
          })[0];
          c.ig.push(x);
        });
      });
    }
    zadnjeSkupine = sk;
    var h = "";
    sk.forEach(function (s, i) {
      var b = d.nacin === "ekipe" ? { razred: "border-slate-500 bg-slate-900" } : BARVE[i % BARVE.length];
      var gk = s.ig.filter(function (x) { return x.pol === "GK"; }).length;
      h += '<div class="rounded-xl border-2 p-4 ' + b.razred + '"><h3 class="font-semibold">' + esc(s.ime) + ' <span class="text-sm font-normal text-slate-300">' + s.ig.length + " igralcev" + (gk ? " · " + gk + " GK" : "") + "</span></h3><ol class=\"mt-2 space-y-0.5 text-sm\">";
      s.ig.forEach(function (x) { h += '<li><span class="inline-block w-8 font-mono text-xs text-slate-400">' + (x.pol || "?") + "</span>" + esc(x.ime) + ' <span class="text-xs text-slate-500">(' + (x.ekipa || "–") + ")</span></li>"; });
      h += "</ol></div>";
    });
    document.getElementById("ek-skupine").innerHTML = h || '<p class="text-sm text-slate-400">Ni prisotnih igralcev.</p>';
  }
  var selN = document.getElementById("ek-st-skupin"), selN2 = document.getElementById("ek-nacin");
  selN.value = String(d.skupin); selN2.value = d.nacin;
  selN.addEventListener("change", function () { d.skupin = Number(selN.value); shrani(); });
  selN2.addEventListener("change", function () { d.nacin = selN2.value; shrani(); });
  document.getElementById("ek-razdeli").addEventListener("click", razdeli);
  document.getElementById("ek-kopiraj").addEventListener("click", function () {
    if (!zadnjeSkupine.length) razdeli();
    var t = zadnjeSkupine.map(function (s) { return s.ime + " (" + s.ig.length + "): " + s.ig.map(function (x) { return x.ime + " (" + x.pol + ")"; }).join(", "); }).join("\n");
    var ta = document.getElementById("ek-izpis"); ta.value = t; ta.hidden = false;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).catch(function () { ta.select(); }); else ta.select();
  });

  // --- Varnostna kopija ---
  document.getElementById("ek-izvozi").addEventListener("click", function () {
    var ta = document.getElementById("ek-kopija"); ta.hidden = false; ta.value = JSON.stringify(d); ta.select();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).catch(function () {});
    document.getElementById("ek-sporocilo").textContent = "Kopija je v polju spodaj (in v odložišču). Shrani jo ali pošlji sebi.";
  });
  document.getElementById("ek-obnovi").addEventListener("click", function () {
    var ta = document.getElementById("ek-kopija");
    if (ta.hidden || !ta.value.trim()) { ta.hidden = false; ta.value = ""; ta.focus(); document.getElementById("ek-sporocilo").textContent = "Prilepi kopijo v polje in znova pritisni »Obnovi«."; return; }
    try {
      var n = JSON.parse(ta.value); if (!n || !Array.isArray(n.igralci)) throw 0;
      if (!confirm("Zamenjam trenutni seznam (" + d.igralci.length + " igralcev) s kopijo (" + n.igralci.length + ")?")) return;
      d = n; shrani(); izrisiSeznam(); document.getElementById("ek-sporocilo").textContent = "Obnovljeno ✔";
    } catch (e) { document.getElementById("ek-sporocilo").textContent = "Kopija ni veljavna."; }
  });

  if (!trajno) document.getElementById("ek-sporocilo").textContent = "Ta brskalnik ne dovoli shranjevanja – seznam se ob zaprtju strani izgubi. Uporabi varnostno kopijo.";
  izrisiSeznam();
})();
`;
