// Vanilla JS za orodje Ekipe (deluje tudi v samostojnem artifaktu).
export const skriptaEkip = String.raw`
(function () {
  var koren = document.getElementById("ek-orodje");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var POL = JSON.parse(koren.dataset.polozaji);
  var BARVE = JSON.parse(koren.dataset.barve);
  var LIGA = JSON.parse(koren.dataset.liga || "{}");
  var EKIPE = ["A", "B", "C"];
  var S = window.U15Shramba;
  var d;
  function predloga() {
    // Prazna mesta (samo brez začetnega seznama): 3 vratarji + 28 igralcev; trener vpiše imena, ekipo in položaj.
    var ig = [];
    for (var i = 1; i <= 3; i++) ig.push({ id: nid(), ime: "Vratar " + i, pol: "GK", ekipa: "", status: "ok" });
    for (var j = 1; j <= 28; j++) ig.push({ id: nid(), ime: "Igralec " + j, pol: "", ekipa: "", status: "ok" });
    return ig;
  }
  var Z = JSON.parse(koren.dataset.zacetni || "{}");
  Z.igralci = Z.igralci || [];
  function izZacetnih() {
    return Z.igralci.map(function (x) { var o = { id: nid(), ime: x.ime, pol: x.pol || "", ekipa: x.ekipa || "", status: "ok" }; if (x.liga) o.liga = x.liga; return o; });
  }
  function selLiga(v) {
    return [["", "po ekipi"], ["A", "Modri"], ["BC", "Beli"]].map(function (o) { return '<option value="' + o[0] + '"' + ((v || "") === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("");
  }
  function zacetni() { return Z.igralci.length ? izZacetnih() : predloga(); }
  function shrani() { S.nastavi("ekipe", d); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var nid = S.nid;
  var redPol = {}, linija = {}; POL.forEach(function (p, i) { redPol[p.koda] = i; linija[p.koda] = p.linija; }); redPol[""] = POL.length;
  // Starejše splošne oznake (FB, W) ostanejo veljavne.
  redPol.FB = redPol.DB + 0.5; linija.FB = "FB"; redPol.W = redPol.DK + 0.5; linija.W = "W";
  function lin(x) { return linija[x.pol || ""] || ""; }
  function tekme() { var t = S.dobi("tekme"); return (t && t.seznam) || []; }
  function normPol(x) {
    x = String(x || "").trim().toUpperCase();
    var alias = { VRATAR: "GK", V: "GK", "1": "GK", GOLMAN: "GK", STOPER: "CB", BRANILEC: "CB", "4": "CB", "5": "CB", RB: "DB", "2": "DB", "3": "LB", BOK: "FB", "7": "DK", "11": "LK", KRILO: "W", LW: "LK", RW: "DK", NAPADALEC: "9", ST: "9", CF: "9", CM: "8", DM: "6", AM: "10" };
    if (redPol[x] !== undefined) return x;
    return alias[x] || "";
  }
  function rp(x) { var r = redPol[x || ""]; return r === undefined ? POL.length : r; }
  function poPol(a, b) { return (rp(a.pol) - rp(b.pol)) || a.ime.localeCompare(b.ime, "sl"); }
  var selPol = function (v, prazno, dolgo) {
    var zn = POL.some(function (p) { return p.koda === v; });
    return '<option value=""' + (v ? "" : " selected") + ">" + (prazno || "?") + "</option>" +
      (v && !zn ? '<option selected value="' + esc(v) + '">' + esc(v) + "</option>" : "") +
      POL.map(function (p) { return '<option value="' + p.koda + '"' + (p.koda === v ? " selected" : "") + ">" + (dolgo ? p.naziv : p.koda) + "</option>"; }).join("");
  };
  function povprecje(pid) {
    var o = [], m = 0;
    tekme().forEach(function (t) { var z = (t.ocene || {})[pid]; if (!z) return; if (z.ocena) o.push(Number(z.ocena)); m += Number(z.min) || 0; });
    return { n: o.length, avg: o.length ? o.reduce(function (a, b) { return a + b; }, 0) / o.length : null, min: m, zadnja: o.length ? o[o.length - 1] : null };
  }
  function barvaOcene(x) { return x === null ? "text-slate-500" : x >= 8 ? "text-green-400" : x >= 7 ? "text-lime-300" : x >= 6 ? "text-amber-300" : "text-red-400"; }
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
      var naslov = e ? e + " ekipa" + (LIGA[e] ? ' <span class="text-sm font-normal text-blue-300">· v ligi ' + LIGA[e] + "</span>" : "") : "Nerazporejeni – vpiši ime, izberi ekipo in položaj";
      h += '<div class="rounded-xl border p-4 ' + okvir + '"><h3 class="text-lg font-semibold">' + naslov + ' <span class="text-sm font-normal text-slate-400">' + pris + " / " + ig.length + " prisotnih</span></h3>";
      if (!ig.length) h += '<p class="mt-2 text-sm text-slate-500">Še ni igralcev.</p>';
      h += '<ul class="mt-2 ' + (e ? "space-y-2" : "grid gap-2 lg:grid-cols-2") + '">';
      ig.forEach(function (x) {
        var zat = x.status === "ok" ? "" : " opacity-50";
        var pv = povprecje(x.id);
        h += '<li class="rounded-lg border border-slate-800 bg-slate-950/50 p-2' + zat + '" data-id="' + x.id + '">' +
          '<div class="flex items-center gap-1.5">' +
          '<input data-f="ime" value="' + esc(x.ime) + '" class="min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-1.5 py-1 text-sm font-semibold text-slate-100 hover:border-slate-600 focus:border-blue-500 focus:outline-none" aria-label="Ime in priimek">' +
          '<span class="shrink-0 text-xs ' + barvaOcene(pv.avg) + '" title="Povprečna ocena na tekmah">' + (pv.avg === null ? "brez ocen" : "Ø " + pv.avg.toFixed(1) + " · " + pv.n + (pv.n === 1 ? " tekma" : " tekem")) + "</span>" +
          '<button type="button" data-brisi class="shrink-0 px-1 text-red-400 hover:text-red-300" aria-label="Odstrani">✕</button></div>' +
          '<div class="mt-1 flex flex-wrap items-center gap-1.5 pl-1.5 text-xs text-slate-400">' +
          '<label>Pozicija <select data-f="pol" class="' + inp + '">' + selPol(x.pol, "?", true) + "</select></label>" +
          '<label>2. <select data-f="pol2" class="' + inp + '">' + selPol(x.pol2, "–") + "</select></label>" +
          '<label>Ekipa <select data-f="ekipa" class="' + inp + '">' + selEk(x.ekipa) + "</select></label>" +
          (x.pol === "GK" || x.liga ? '<label title="Za katero ekipo v zimski ligi igra (npr. vratar iz B brani za Modre)">Liga <select data-f="liga" class="' + inp + '">' + selLiga(x.liga) + "</select></label>" : "") +
          '<select data-f="status" class="' + inp + '" aria-label="Status">' + selSt(x.status) + "</select>" +
          "</div></li>";
      });
      h += "</ul></div>";
    });
    document.getElementById("ek-seznam").innerHTML = h;
    var pr = document.getElementById("ek-prazno"); if (pr) pr.hidden = d.igralci.length > 0;
    var vsi = d.igralci.length, pris = d.igralci.filter(function (x) { return x.status === "ok"; }).length;
    ["A", "B", "C", "GK"].forEach(function (k) {
      var v = d.igralci.filter(function (x) { return k === "GK" ? x.pol === "GK" : x.ekipa === k; });
      var a = document.querySelector('[data-ek-stevec="' + k + '"]'), b = document.querySelector('[data-ek-prisotni="' + k + '"]');
      if (a) a.textContent = v.length;
      if (b) b.textContent = v.filter(function (x) { return x.status === "ok"; }).length;
    });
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
      ["GK", "CB", "FB", "6", "8", "W", "9", ""].forEach(function (l) {
        premesaj(pris.filter(function (x) { return lin(x) === l; })).forEach(function (x) {
          // Skupina z najmanj igralci tega položaja, nato z najmanj igralci, nato z najmanj iz iste ekipe.
          var c = sk.slice().sort(function (a, b) {
            var pa = a.ig.filter(function (y) { return lin(y) === lin(x); }).length, pb = b.ig.filter(function (y) { return lin(y) === lin(x); }).length;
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
    S.izvozi().then(function (o) {
      var ta = document.getElementById("ek-kopija"); ta.hidden = false; ta.value = JSON.stringify(o); ta.select();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).catch(function () {});
      document.getElementById("ek-sporocilo").textContent = "Kopija (igralci + tekme) je v polju spodaj in v odložišču. Shrani jo ali pošlji sebi.";
    });
  });
  function obnoviIz(besedilo) {
    try {
      var n = JSON.parse(besedilo), ek = n && (Array.isArray(n.igralci) ? n : n.ekipe);
      if (!ek || !Array.isArray(ek.igralci)) throw 0;
      if (Array.isArray(n.igralci) && n.tekme) n = { ekipe: n, tekme: { seznam: n.tekme.map(function (t) { t.v = t.v || {}; return t; }), izbrana: n.izbranaTekma || null } };
      else if (Array.isArray(n.igralci)) n = { ekipe: n };
      ek.igralci.forEach(function (x) { if (!x.id) x.id = S.nid(); if (!x.status) x.status = "ok"; });
      if (d.igralci.length && !confirm("Zamenjam trenutne podatke (" + d.igralci.length + " igralcev) s kopijo (" + ek.igralci.length + " igralcev)?")) return;
      S.uvozi(n); d = S.dobi("ekipe"); izrisiSeznam(); document.getElementById("ek-sporocilo").textContent = "Obnovljeno ✔ – " + ek.igralci.length + " igralcev.";
    } catch (e) { document.getElementById("ek-sporocilo").textContent = "Kopija ni veljavna."; }
  }
  document.getElementById("ek-obnovi").addEventListener("click", function () {
    var ta = document.getElementById("ek-kopija");
    if (ta.hidden || !ta.value.trim()) { ta.hidden = false; ta.value = ""; ta.focus(); document.getElementById("ek-sporocilo").textContent = "Prilepi kopijo v polje in znova pritisni »Obnovi«."; return; }
    obnoviIz(ta.value);
  });
  document.getElementById("ek-datoteka").addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () { obnoviIz(String(r.result)); e.target.value = ""; };
    r.readAsText(f);
  });


  S.osvezi();
  Promise.all([S.ekipe(Z), S.nalozi("tekme")]).then(function (r) {
    d = r[0];
    selN.value = String(d.skupin || 3); selN2.value = d.nacin || "mesano";
    izrisiSeznam();
    S.naSpremembo("tekme", izrisiSeznam);
  });
})();
`;
