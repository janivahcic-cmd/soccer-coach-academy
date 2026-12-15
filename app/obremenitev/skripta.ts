// Vanilla JS: prisotnost in sRPE po treningih, tedenska obremenitev in opozorila.
// Podatki: U15Shramba ključ "dnevnik" = { seznam: [{ id, datum, trajanje, ekipa, ig: { pid: { p, min, rpe } } }], izbran }.
export const skriptaObremenitve = String.raw`
(function () {
  var koren = document.getElementById("ob-orodje");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var S = window.U15Shramba;
  var Z = JSON.parse(koren.dataset.zacetni || "{}");
  var N = JSON.parse(koren.dataset.nastavitve);
  var D = null, E = null;
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var inp = "rounded-md border border-slate-600 bg-slate-950 px-1.5 py-1 text-sm text-slate-100";
  var STATUS = { ok: "✔ prisoten", odsoten: "✘ odsoten", poskodovan: "🩹 poškodovan" };
  function shrani() { S.nastavi("dnevnik", D); }
  function tekme() { var t = S.dobi("tekme"); return (t && t.seznam) || []; }

  // --- Datumi in tedni ---
  function dt(s) { var p = String(s).split("-"); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function ponedeljek(s) { var d = dt(s); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return iso(d); }
  function plus(s, n) { var d = dt(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); }
  function kratko(s) { var d = dt(s); return d.getUTCDate() + ". " + (d.getUTCMonth() + 1) + "."; }
  function tedenPriprav(pon) { var n = Math.round((dt(pon) - dt(N.zacetek)) / 864e5 / 7) + 1; return N.nacrt.find(function (t) { return t.st === n; }) || null; }
  function oznakaTedna(pon) { var t = tedenPriprav(pon); return (t ? "T" + t.st + " · " : "") + kratko(pon) + " – " + kratko(plus(pon, 6)) + (t ? " (načrt " + t.indeks + " %)" : ""); }
  function dan(s) { return ["ned", "pon", "tor", "sre", "čet", "pet", "sob"][dt(s).getUTCDay()]; }

  // --- Izračuni ---
  function pricakovan(t, x) { return !t.ekipa || x.ekipa === t.ekipa || t.ig[x.id]; }
  function obremenitev(pid, pon) {
    var konec = plus(pon, 6), r = { au: 0, tr: 0, trVsi: 0, brezRpe: 0, minTekme: 0, preseg: [] };
    D.seznam.forEach(function (t) {
      if (t.datum < pon || t.datum > konec) return;
      var x = E.igralci.find(function (y) { return y.id === pid; }); if (!x || !pricakovan(t, x)) return;
      r.trVsi++;
      var z = t.ig[pid]; if (!z || z.p !== "ok") return;
      r.tr++;
      if (z.rpe === "" || z.rpe === undefined) r.brezRpe++;
      else r.au += Number(z.rpe) * (Number(z.min) || Number(t.trajanje) || 0);
    });
    tekme().forEach(function (t) {
      if (!t.datum || t.datum < pon || t.datum > konec) return;
      var z = (t.ocene || {})[pid]; if (!z || !Number(z.min)) return;
      var m = Number(z.min); r.minTekme += m;
      if (z.rpe === "" || z.rpe === undefined) r.brezRpe++; else r.au += m * Number(z.rpe);
      N.omejitve.forEach(function (o) { if (t.datum >= o.od && t.datum <= o.do && m > o.max) r.preseg.push(m + " min (" + o.teden + " največ " + o.max + ")"); });
    });
    return r;
  }
  function tekmaVsTrening(pid, pon) {
    // RPE tekme v tednu proti povprečju RPE treningov zadnjih 4 tednov (do konca tedna).
    var konec = plus(pon, 6), od = plus(pon, -21), v = [], out = [];
    D.seznam.forEach(function (t) {
      if (t.datum < od || t.datum > konec) return;
      var z = t.ig[pid]; if (!z || z.p !== "ok" || z.rpe === "" || z.rpe === undefined) return;
      v.push(Number(z.rpe));
    });
    if (v.length < 2) return out;
    var avg = v.reduce(function (a, b) { return a + b; }, 0) / v.length;
    tekme().forEach(function (t) {
      if (!t.datum || t.datum < pon || t.datum > konec) return;
      var z = (t.ocene || {})[pid]; if (!z || !Number(z.min) || z.rpe === "" || z.rpe === undefined) return;
      var r = Number(z.rpe), raz = r - avg;
      if (raz >= 3) out.push("tekma " + kratko(t.datum) + " RPE " + r + " vs. treningi Ø " + avg.toFixed(1) + " (+" + raz.toFixed(1) + ") → MD+1 regeneracija, preveri počutje, MD-4/MD-3 bolj tekmovalno");
    });
    return out;
  }
  function prisotnost(x) {
    var vsi = 0, ok = 0;
    D.seznam.forEach(function (t) { if (!pricakovan(t, x)) return; vsi++; if ((t.ig[x.id] || {}).p === "ok") ok++; });
    return vsi ? Math.round(100 * ok / vsi) : null;
  }
  function nacrtovaniPorast(pon) {
    var a = tedenPriprav(pon), b = tedenPriprav(plus(pon, -7));
    return a && b ? Math.round(100 * (a.indeks / b.indeks - 1)) : 0;
  }

  // --- Vnos treninga ---
  function izbran() { return D.seznam.find(function (t) { return t.id === D.izbran; }) || null; }
  function opis(t) { return dan(t.datum) + " " + kratko(t.datum) + " " + t.datum.slice(0, 4) + " · " + t.trajanje + " min · " + (t.ekipa ? t.ekipa + " ekipa" : "vse ekipe"); }
  function izrisiIzbiro() {
    var sez = D.seznam.slice().sort(function (a, b) { return b.datum.localeCompare(a.datum); });
    $("ob-izbira").innerHTML = sez.length ? sez.map(function (t) { return '<option value="' + t.id + '"' + (t.id === D.izbran ? " selected" : "") + ">" + esc(opis(t)) + "</option>"; }).join("") : '<option value="">– še ni treningov –</option>';
    var t = izbran(); $("ob-vnos").hidden = !t; $("ob-prazno").hidden = !!t;
    if (t) $("ob-naslov").textContent = "Trening " + opis(t);
  }
  function izrisiVnos() {
    var t = izbran(), el = $("ob-igralci"); if (!t) { el.innerHTML = ""; return; }
    var ig = E.igralci.filter(function (x) { return pricakovan(t, x); }).sort(function (a, b) { return (a.ekipa || "Z").localeCompare(b.ekipa || "Z") || a.ime.localeCompare(b.ime, "sl"); });
    var rpeOpt = function (v) { var o = '<option value="">–</option>'; for (var i = 0; i <= 10; i++) o += "<option" + (v !== "" && v !== undefined && Number(v) === i ? " selected" : "") + ">" + i + "</option>"; return o; };
    var h = '<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="text-xs text-slate-400"><tr><th class="py-2 pr-2">Igralec</th><th class="py-2 pr-2">Prisotnost</th><th class="py-2 pr-2">Minute</th><th class="py-2 pr-2">RPE</th><th class="py-2">AU</th></tr></thead><tbody>';
    var st = { ok: 0, vsi: 0, rpe: 0, au: 0 };
    ig.forEach(function (x) {
      var z = t.ig[x.id] || { p: "odsoten" }, ok = z.p === "ok";
      var au = ok && z.rpe !== "" && z.rpe !== undefined ? Number(z.rpe) * (Number(z.min) || Number(t.trajanje)) : null;
      st.vsi++; if (ok) st.ok++; if (au !== null) { st.rpe++; st.au += au; }
      h += '<tr class="border-t border-slate-800' + (ok ? "" : " opacity-60") + '" data-pid="' + x.id + '"><td class="py-1.5 pr-2 font-medium">' + esc(x.ime) + ' <span class="text-xs text-slate-500">' + (x.ekipa || "–") + "</span></td>" +
        '<td class="py-1.5 pr-2"><select data-o="p" class="' + inp + '">' + Object.keys(STATUS).map(function (k) { return '<option value="' + k + '"' + (k === z.p ? " selected" : "") + ">" + STATUS[k] + "</option>"; }).join("") + "</select></td>" +
        '<td class="py-1.5 pr-2"><input data-o="min" type="number" min="0" max="150" inputmode="numeric" placeholder="' + t.trajanje + '" value="' + esc(z.min || "") + '" class="' + inp + ' w-16"' + (ok ? "" : " disabled") + "></td>" +
        '<td class="py-1.5 pr-2"><select data-o="rpe" class="' + inp + ' font-semibold"' + (ok ? "" : " disabled") + ">" + rpeOpt(z.rpe) + "</select></td>" +
        '<td class="py-1.5 font-mono">' + (au === null ? (ok ? '<span class="text-amber-300">manjka RPE</span>' : "") : au) + "</td></tr>";
    });
    h += "</tbody></table></div>";
    h += '<p class="mt-2 text-sm text-slate-400">Prisotnih ' + st.ok + " / " + st.vsi + " · RPE vpisan " + st.rpe + " / " + st.ok + (st.rpe ? " · povprečje " + Math.round(st.au / st.rpe) + " AU" : "") + "</p>";
    el.innerHTML = h;
  }
  $("ob-igralci").addEventListener("change", function (ev) {
    var tr = ev.target.closest("[data-pid]"), t = izbran(); if (!tr || !t) return;
    var z = t.ig[tr.dataset.pid] || (t.ig[tr.dataset.pid] = { p: "odsoten" });
    z[ev.target.dataset.o] = ev.target.value.trim();
    shrani(); izrisiVnos(); izrisiPregled();
  });
  $("ob-nov").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = ev.target; if (!f.datum.value) { f.datum.focus(); return; }
    var t = { id: S.nid(), datum: f.datum.value, trajanje: Number(f.trajanje.value) || 90, ekipa: f.ekipa.value, ig: {} };
    E.igralci.forEach(function (x) { if (!t.ekipa || x.ekipa === t.ekipa) t.ig[x.id] = { p: x.status === "poskodovan" ? "poskodovan" : x.status === "odsoten" ? "odsoten" : "ok" }; });
    D.seznam.push(t); D.izbran = t.id; f.datum.value = ""; shrani();
    tedenIzbran = ponedeljek(t.datum); izrisiVse();
  });
  $("ob-izbira").addEventListener("change", function () { D.izbran = $("ob-izbira").value; var t = izbran(); if (t) tedenIzbran = ponedeljek(t.datum); shrani(); izrisiVse(); });
  $("ob-brisi").addEventListener("click", function () {
    var t = izbran(); if (!t || !confirm("Izbrišem trening " + opis(t) + "?")) return;
    D.seznam = D.seznam.filter(function (y) { return y !== t; }); D.izbran = null; shrani(); izrisiVse();
  });

  // --- Tedenski pregled ---
  var tedenIzbran = null;
  function izrisiTedne() {
    var t = {}; D.seznam.forEach(function (x) { t[ponedeljek(x.datum)] = 1; }); tekme().forEach(function (x) { if (x.datum) t[ponedeljek(x.datum)] = 1; });
    var danes = ponedeljek(new Date().toISOString().slice(0, 10)); t[danes] = 1;
    if (!tedenIzbran) { var zad = Object.keys(t).sort().filter(function (k) { return k <= danes; }); tedenIzbran = zad.length ? zad[zad.length - 1] : danes; }
    t[tedenIzbran] = 1;
    $("ob-teden").innerHTML = Object.keys(t).sort().reverse().map(function (k) { return '<option value="' + k + '"' + (k === tedenIzbran ? " selected" : "") + ">" + oznakaTedna(k) + "</option>"; }).join("");
  }
  $("ob-teden").addEventListener("change", function () { tedenIzbran = $("ob-teden").value; izrisiPregled(); });
  $("ob-filter").addEventListener("change", izrisiPregled);
  function izrisiPregled() {
    izrisiTedne();
    var pon = tedenIzbran, prej = plus(pon, -7), filter = $("ob-filter").value, porast = nacrtovaniPorast(pon);
    var ig = E.igralci.filter(function (x) { return !filter || x.ekipa === filter; }).sort(function (a, b) { return (a.ekipa || "Z").localeCompare(b.ekipa || "Z") || a.ime.localeCompare(b.ime, "sl"); });
    var opoz = [], vsota = { a: 0, b: 0, n: 0, nb: 0 };
    var vrst = ig.map(function (x) {
      var a = obremenitev(x.id, pon), b = obremenitev(x.id, prej), pr = prisotnost(x), sp = null, o = [];
      if (b.au > 0 && a.au > 0) sp = Math.round(100 * (a.au / b.au - 1));
      if (sp !== null && sp > porast + N.prag) o.push("porast +" + sp + " %");
      a.preseg.forEach(function (m) { o.push("minute " + m); });
      tekmaVsTrening(x.id, pon).forEach(function (m) { o.push(m); });
      if (a.brezRpe) o.push(a.brezRpe + "× manjka RPE");
      if (pr !== null && pr < 80 && D.seznam.length >= 4) o.push("prisotnost " + pr + " %");
      if (a.au) { vsota.a += a.au; vsota.n++; } if (b.au) { vsota.b += b.au; vsota.nb++; }
      o.forEach(function (t) { opoz.push({ x: x, t: t }); });
      return { x: x, a: a, b: b, pr: pr, sp: sp, o: o };
    });
    var tp = tedenPriprav(pon), avgA = vsota.n ? Math.round(vsota.a / vsota.n) : 0, avgB = vsota.nb ? Math.round(vsota.b / vsota.nb) : 0;
    $("ob-povzetek").innerHTML = '<div class="grid gap-3 sm:grid-cols-4">' +
      kartica("Povprečje na igralca", avgA ? avgA + " AU" : "–") +
      kartica("Prejšnji teden", avgB ? avgB + " AU" : "–") +
      kartica("Sprememba / načrt", (avgA && avgB ? (avgA >= avgB ? "+" : "") + Math.round(100 * (avgA / avgB - 1)) + " %" : "–") + (tp && tedenPriprav(prej) ? " / " + (porast >= 0 ? "+" : "") + porast + " %" : "")) +
      kartica("Opozorila", String(opoz.length)) + "</div>";
    $("ob-opozorila").innerHTML = opoz.length ? '<ul class="space-y-1 rounded-xl border border-red-800 bg-red-950/30 p-4 text-sm">' + opoz.map(function (o) { return '<li>⚠️ <strong>' + esc(o.x.ime) + "</strong> (" + (o.x.ekipa || "–") + "): " + esc(o.t) + "</li>"; }).join("") + "</ul>" : '<p class="text-sm text-green-300">✔ Ni opozoril za ta teden.</p>';
    var h = '<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="text-xs text-slate-400"><tr><th class="py-2 pr-3">Igralec</th><th class="py-2 pr-3">Ekipa</th><th class="py-2 pr-3">Treningi v tednu</th><th class="py-2 pr-3">Prisotnost skupaj</th><th class="py-2 pr-3">Minute tekme</th><th class="py-2 pr-3">AU ta teden</th><th class="py-2 pr-3">AU prejšnji</th><th class="py-2">Sprememba</th></tr></thead><tbody>';
    vrst.forEach(function (r) {
      h += '<tr class="border-t border-slate-800' + (r.o.length ? " bg-red-950/20" : "") + '"><td class="py-1.5 pr-3 font-medium">' + esc(r.x.ime) + '</td><td class="py-1.5 pr-3">' + (r.x.ekipa || "–") + '</td><td class="py-1.5 pr-3">' + r.a.tr + " / " + r.a.trVsi + '</td><td class="py-1.5 pr-3 ' + (r.pr === null ? "" : r.pr >= 90 ? "text-green-400" : r.pr >= 80 ? "text-amber-300" : "text-red-400") + '">' + (r.pr === null ? "–" : r.pr + " %") + '</td><td class="py-1.5 pr-3' + (r.a.preseg.length ? " font-semibold text-red-400" : "") + '">' + (r.a.minTekme || "–") + '</td><td class="py-1.5 pr-3 font-mono">' + (r.a.au || "–") + '</td><td class="py-1.5 pr-3 font-mono text-slate-400">' + (r.b.au || "–") + '</td><td class="py-1.5 ' + (r.sp === null ? "" : r.sp > porast + N.prag ? "font-semibold text-red-400" : "text-slate-300") + '">' + (r.sp === null ? "–" : (r.sp >= 0 ? "+" : "") + r.sp + " %") + "</td></tr>";
    });
    $("ob-tabela").innerHTML = ig.length ? h + "</tbody></table></div>" : '<p class="text-sm text-slate-400">Ni igralcev.</p>';
  }
  function kartica(n, v) { return '<div class="rounded-xl border border-slate-700 bg-slate-900 p-3"><p class="text-xs text-slate-400">' + n + '</p><p class="mt-1 text-xl font-semibold">' + v + "</p></div>"; }

  function izrisiVse() { izrisiIzbiro(); izrisiVnos(); izrisiPregled(); }
  S.osvezi();
  Promise.all([S.nalozi("dnevnik"), S.ekipe(Z), S.nalozi("tekme")]).then(function (r) {
    D = r[0] || { seznam: [], izbran: null }; D.seznam = D.seznam || [];
    if (S.dobi("dnevnik") !== D) S.nastavi("dnevnik", D);
    E = r[1];
    var t = izbran(); if (t) tedenIzbran = ponedeljek(t.datum);
    izrisiVse();
    S.naSpremembo("ekipe", function () { E = S.dobi("ekipe"); izrisiVse(); });
    S.naSpremembo("tekme", izrisiPregled);
  });
})();
`;
