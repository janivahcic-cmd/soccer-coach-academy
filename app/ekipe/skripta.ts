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
  var redPol = {}, linija = {}; POL.forEach(function (p, i) { redPol[p.koda] = i; linija[p.koda] = p.linija; }); redPol[""] = POL.length;
  // Starejše splošne oznake (FB, W) ostanejo veljavne.
  redPol.FB = redPol.DB + 0.5; linija.FB = "FB"; redPol.W = redPol.DK + 0.5; linija.W = "W";
  function lin(x) { return linija[x.pol || ""] || ""; }
  d.tekme = d.tekme || [];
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
    d.tekme.forEach(function (t) { var z = t.ocene[pid]; if (!z) return; if (z.ocena) o.push(Number(z.ocena)); m += Number(z.min) || 0; });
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
      var naslov = e ? e + " ekipa" : "Nerazporejeni – vpiši ime, izberi ekipo in položaj";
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
          '<select data-f="status" class="' + inp + '" aria-label="Status">' + selSt(x.status) + "</select>" +
          "</div></li>";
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
      d = n; d.tekme = d.tekme || []; shrani(); izrisiSeznam(); izrisiTekme(); document.getElementById("ek-sporocilo").textContent = "Obnovljeno ✔";
    } catch (e) { document.getElementById("ek-sporocilo").textContent = "Kopija ni veljavna."; }
  });

  // --- Ocene na tekmi ---
  var elTekma = document.getElementById("ek-tekma"), elVsi = document.getElementById("ek-ocene-vsi");
  function izbrana() { return d.tekme.find(function (t) { return t.id === d.izbranaTekma; }) || null; }
  function opisTekme(t) { return (t.datum || "?") + " · " + (t.ekipa ? t.ekipa + " ekipa" : "–") + " · " + (t.nasprotnik || "?") + (t.rezultat ? " " + t.rezultat : ""); }
  function izrisiTekme() {
    var sez = d.tekme.slice().sort(function (a, b) { return String(b.datum).localeCompare(String(a.datum)); });
    elTekma.innerHTML = sez.length ? sez.map(function (t) { return '<option value="' + t.id + '"' + (t.id === d.izbranaTekma ? " selected" : "") + ">" + esc(opisTekme(t)) + "</option>"; }).join("") : '<option value="">– še ni tekem –</option>';
    if (!izbrana() && sez.length) { d.izbranaTekma = sez[0].id; elTekma.value = d.izbranaTekma; }
    izrisiOcene(); izrisiPregled();
  }
  function izrisiOcene() {
    var t = izbrana(), el = document.getElementById("ek-ocene");
    if (!t) { el.innerHTML = '<p class="text-sm text-slate-400">Dodaj tekmo zgoraj, nato oceni igralce.</p>'; return; }
    var ig = d.igralci.filter(function (x) { return elVsi.checked || !t.ekipa || x.ekipa === t.ekipa || t.ocene[x.id]; }).sort(function (a, b) { return (a.ekipa || "Z").localeCompare(b.ekipa || "Z") || poPol(a, b); });
    var ocOpt = function (v) { var o = '<option value="">–</option>'; for (var i = 10; i >= 1; i -= 0.5) o += '<option' + (Number(v) === i ? " selected" : "") + ">" + i + "</option>"; return o; };
    var h = '<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="text-xs text-slate-400"><tr><th class="py-2 pr-2">Igralec</th><th class="py-2 pr-2">Pozicija na tekmi</th><th class="py-2 pr-2">Minute</th><th class="py-2 pr-2">Ocena</th><th class="py-2">Opomba (1 dobra stvar + 1 izboljšava)</th></tr></thead><tbody>';
    ig.forEach(function (x) {
      var z = t.ocene[x.id] || {};
      h += '<tr class="border-t border-slate-800" data-pid="' + x.id + '"><td class="py-1.5 pr-2 font-medium">' + esc(x.ime) + (x.ekipa !== t.ekipa ? ' <span class="text-xs text-slate-500">(' + (x.ekipa || "–") + ")</span>" : "") + "</td>" +
        '<td class="py-1.5 pr-2"><select data-o="pol" class="' + inp + '">' + selPol(z.pol !== undefined ? z.pol : x.pol, "–") + "</select></td>" +
        '<td class="py-1.5 pr-2"><input data-o="min" type="number" min="0" max="100" inputmode="numeric" value="' + esc(z.min || "") + '" class="' + inp + ' w-16"></td>' +
        '<td class="py-1.5 pr-2"><select data-o="ocena" class="' + inp + " font-semibold " + barvaOcene(z.ocena ? Number(z.ocena) : null) + '">' + ocOpt(z.ocena) + "</select></td>" +
        '<td class="py-1.5"><input data-o="opomba" value="' + esc(z.opomba || "") + '" class="' + inp + ' w-full min-w-[12rem]"></td></tr>';
    });
    h += "</tbody></table></div>";
    var oc = Object.keys(t.ocene).map(function (k) { return Number(t.ocene[k].ocena); }).filter(Boolean);
    h += '<p class="mt-2 text-sm text-slate-400">Ocenjenih: ' + oc.length + (oc.length ? " · povprečje ekipe " + (oc.reduce(function (a, b) { return a + b; }, 0) / oc.length).toFixed(1) : "") + "</p>";
    el.innerHTML = h;
  }
  function izrisiPregled() {
    var el = document.getElementById("ek-pregled");
    if (!d.tekme.length) { el.innerHTML = ""; return; }
    var vrst = d.igralci.map(function (x) { return { x: x, p: povprecje(x.id) }; }).filter(function (o) { return o.p.n || o.p.min; })
      .sort(function (a, b) { return (a.x.ekipa || "Z").localeCompare(b.x.ekipa || "Z") || ((b.p.avg || 0) - (a.p.avg || 0)); });
    var h = '<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="text-xs text-slate-400"><tr><th class="py-2 pr-3">Igralec</th><th class="py-2 pr-3">Ekipa</th><th class="py-2 pr-3">Pozicija</th><th class="py-2 pr-3">Tekem z oceno</th><th class="py-2 pr-3">Minute skupaj</th><th class="py-2 pr-3">Ø ocena</th><th class="py-2">Zadnja</th></tr></thead><tbody>';
    vrst.forEach(function (o) {
      h += '<tr class="border-t border-slate-800"><td class="py-1.5 pr-3 font-medium">' + esc(o.x.ime) + '</td><td class="py-1.5 pr-3">' + (o.x.ekipa || "–") + '</td><td class="py-1.5 pr-3">' + esc(o.x.pol || "?") + (o.x.pol2 ? " / " + esc(o.x.pol2) : "") + '</td><td class="py-1.5 pr-3">' + o.p.n + '</td><td class="py-1.5 pr-3">' + o.p.min + '</td><td class="py-1.5 pr-3 font-semibold ' + barvaOcene(o.p.avg) + '">' + (o.p.avg === null ? "–" : o.p.avg.toFixed(1)) + '</td><td class="py-1.5 ' + barvaOcene(o.p.zadnja) + '">' + (o.p.zadnja === null ? "–" : o.p.zadnja) + "</td></tr>";
    });
    el.innerHTML = vrst.length ? h + "</tbody></table></div>" : '<p class="text-sm text-slate-400">Še ni ocen.</p>';
  }
  document.getElementById("ek-nova-tekma").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = ev.target;
    if (!f.datum.value) { f.datum.focus(); return; }
    var t = { id: nid(), datum: f.datum.value, nasprotnik: f.nasprotnik.value.trim(), ekipa: f.ekipa.value, rezultat: f.rezultat.value.trim(), ocene: {} };
    d.tekme.push(t); d.izbranaTekma = t.id; f.reset(); shrani(); izrisiTekme();
  });
  elTekma.addEventListener("change", function () { d.izbranaTekma = elTekma.value; shrani(); izrisiOcene(); });
  elVsi.addEventListener("change", izrisiOcene);
  document.getElementById("ek-brisi-tekmo").addEventListener("click", function () {
    var t = izbrana(); if (!t || !confirm("Izbrišem tekmo " + opisTekme(t) + " z vsemi ocenami?")) return;
    d.tekme = d.tekme.filter(function (y) { return y !== t; }); d.izbranaTekma = null; shrani(); izrisiTekme(); izrisiSeznam();
  });
  document.getElementById("ek-ocene").addEventListener("change", function (ev) {
    var tr = ev.target.closest("[data-pid]"), t = izbrana(); if (!tr || !t) return;
    var z = t.ocene[tr.dataset.pid] || (t.ocene[tr.dataset.pid] = {});
    z[ev.target.dataset.o] = ev.target.value.trim();
    if (!z.ocena && !z.min && !z.opomba) delete t.ocene[tr.dataset.pid];
    shrani();
    if (ev.target.dataset.o === "ocena") izrisiOcene();
    izrisiPregled(); izrisiSeznam();
  });
  document.getElementById("ek-kopiraj-ocene").addEventListener("click", function () {
    var t = izbrana(); if (!t) return;
    var vr = ["Ocene – " + opisTekme(t)];
    d.igralci.forEach(function (x) { var z = t.ocene[x.id]; if (z) vr.push(x.ime + " | " + (z.pol || x.pol || "?") + " | " + (z.min || "?") + " min | ocena " + (z.ocena || "–") + (z.opomba ? " | " + z.opomba : "")); });
    var ta = document.getElementById("ek-ocene-izpis"); ta.value = vr.join("\n"); ta.hidden = false;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).catch(function () { ta.select(); }); else ta.select();
  });
  izrisiTekme();

  if (!trajno) document.getElementById("ek-sporocilo").textContent = "Ta brskalnik ne dovoli shranjevanja – seznam se ob zaprtju strani izgubi. Uporabi varnostno kopijo.";
  izrisiSeznam();
})();
`;
