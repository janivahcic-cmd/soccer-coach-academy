// Vanilla JS za stran Nov trening (operativni protokol 8.3).
// Podatki: U15Shramba ključ "lastni-treningi" = { seznam: [{ id, tema, datum, …, vaje: [] }], izbran }.
export const skriptaNovTrening = String.raw`
(function () {
  var koren = document.getElementById("nt-orodje");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var S = window.U15Shramba;
  var Z = JSON.parse(koren.dataset.zacetni || "{}");
  var PRED = JSON.parse(koren.dataset.predloge || "[]");
  var DELI = JSON.parse(koren.dataset.deli || "{}");
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var D = null;
  var inp = "w-full rounded-md border border-slate-600 bg-slate-950 px-2 py-1 text-sm text-slate-100";

  function izbran() { return D.seznam.find(function (t) { return t.id === D.izbran; }) || null; }
  function shrani() { S.nastavi("lastni-treningi", D); }
  function danes() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function prazen() {
    return { id: S.nid(), tema: "", datum: danes(), ura: "", trajanje: 90, md: "", principi: [], vaje: [
      { del: "uvodni", naslov: "Aktivacija z žogo", min: 15, org: "", coaching: "", a: "", b: "", c: "" },
      { del: "glavni", naslov: "", min: 20, org: "", coaching: "", a: "", b: "", c: "" },
      { del: "glavni", naslov: "", min: 25, org: "", coaching: "", a: "", b: "", c: "" },
      { del: "glavni", naslov: "Igra na gola", min: 20, org: "", coaching: "", a: "", b: "", c: "" },
      { del: "zakljucni", naslov: "Ohlajanje in refleksija", min: 10, org: "", coaching: "", a: "", b: "", c: "" },
    ] };
  }
  function opis(t) { return (t.datum || "?") + " · " + (t.tema || "brez teme"); }

  // --- časovnica ---
  function vMin(h) { if (!h) return null; var p = h.split(":"); return +p[0] * 60 + +p[1]; }
  function vUro(m) { return String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
  function casi(t) {
    var z = vMin(t.ura), o = 0;
    return t.vaje.map(function (v) {
      var od = o, d = +v.min || 0; o += d;
      return z === null ? od + "′–" + o + "′" : vUro(z + od) + "–" + vUro(z + o);
    });
  }
  function vsota(t) { return t.vaje.reduce(function (s, v) { return s + (+v.min || 0); }, 0); }

  function izrisiVaje() {
    var t = izbran(), c = casi(t);
    $("nt-vaje").innerHTML = t.vaje.map(function (v, i) {
      return '<div class="mt-3 rounded-lg border border-slate-700 p-3" data-i="' + i + '">' +
        '<div class="flex flex-wrap items-center gap-2"><span data-cas class="rounded bg-slate-800 px-2 py-0.5 font-mono text-xs">' + c[i] + "</span>" +
        '<select data-v="del" class="rounded-md border border-slate-600 bg-slate-950 px-2 py-1 text-xs">' +
        Object.keys(DELI).map(function (k) { return '<option value="' + k + '"' + (k === v.del ? " selected" : "") + ">" + esc(DELI[k]) + "</option>"; }).join("") + "</select>" +
        '<input data-v="naslov" placeholder="Naslov vaje" class="' + inp + ' min-w-48 flex-1 font-semibold" value="' + esc(v.naslov) + '">' +
        '<label class="text-xs text-slate-400"><input data-v="min" type="number" min="1" max="60" class="w-16 rounded-md border border-slate-600 bg-slate-950 px-2 py-1 text-sm" value="' + esc(v.min) + '"> min</label>' +
        '<span class="print:hidden"><button type="button" data-gor class="px-1 text-slate-400 hover:text-white" aria-label="Gor">↑</button><button type="button" data-dol class="px-1 text-slate-400 hover:text-white" aria-label="Dol">↓</button>' +
        '<button type="button" data-brisi class="px-1 text-red-400" aria-label="Odstrani vajo">✕</button></span></div>' +
        '<div class="mt-2 grid gap-2 md:grid-cols-2">' +
        '<textarea data-v="org" rows="2" placeholder="Organizacija: prostor, skupine, rotacije, odmori" class="' + inp + '">' + esc(v.org) + "</textarea>" +
        '<textarea data-v="coaching" rows="2" placeholder="Coaching: kratka navodila, vprašanja" class="' + inp + '">' + esc(v.coaching) + "</textarea></div>" +
        (v.del === "glavni" ? '<div class="mt-2 grid gap-2 md:grid-cols-3">' + ["a", "b", "c"].map(function (k) {
          return '<input data-v="' + k + '" placeholder="' + k.toUpperCase() + ' – prilagoditev" class="' + inp + '" value="' + esc(v[k]) + '">';
        }).join("") + "</div>" : "") + "</div>";
    }).join("");
    osveziCas();
  }
  function osveziCas() {
    var t = izbran(), c = casi(t);
    koren.querySelectorAll("#nt-vaje [data-i]").forEach(function (w) { w.querySelector("[data-cas]").textContent = c[+w.dataset.i]; });
    var s = vsota(t), tr = +t.trajanje || 0;
    $("nt-cas").innerHTML = s === tr ? '<span class="text-green-300">✔ Vaje skupaj ' + s + " min = trajanje.</span>"
      : '<span class="text-amber-300">⚠ Vaje skupaj ' + s + " min, trajanje " + tr + " min (razlika " + (s - tr > 0 ? "+" : "") + (s - tr) + ").</span>";
  }

  // --- kontrola 8.3 ---
  function kontrola() {
    var t = izbran(), gl = t.vaje.filter(function (v) { return v.del === "glavni"; });
    var pol = function (k) { return !!String(t[k] || "").trim(); };
    var preteklo = t.datum && t.datum < danes();
    var r = [
      ["1 Kontekst potrjen", pol("igralci") && pol("prostor") && pol("trenerji")],
      ["2 Faza in en problem", pol("faza") && pol("problem")],
      ["2 Opažanje ločeno od dokaza", pol("opazanje"), !pol("dokaz") && pol("opazanje") ? "dokaza še ni – ostane opažanje" : ""],
      ["2 Razlaga kot hipoteza", pol("razlaga")],
      ["3 Trije učni izidi", pol("izKaj") && pol("izOdl") && pol("izPrenos")],
      ["4 Glavni del ima reprezentativno igro", gl.length > 0 && gl.every(function (v) { return v.naslov; })],
      ["4 Čas se izide", vsota(t) === +t.trajanje],
      ["5 Rezervna različica", pol("odvecni")],
      ["6 Coaching pri glavnih vajah", gl.length > 0 && gl.every(function (v) { return String(v.coaching).trim(); })],
      ["7 A/B/C pri glavnih vajah", gl.length > 0 && gl.every(function (v) { return v.a && v.b && v.c; })],
      ["8 Obremenitev", pol("intenzivnost")],
      ["9 Evalvacija", pol("evIzid1") && pol("evPrilagoditev"), preteklo ? "" : "po treningu"],
    ];
    $("nt-kontrola").innerHTML = r.map(function (x) {
      var ok = x[1], c = ok ? "text-green-300" : x[2] === "po treningu" ? "text-slate-500" : "text-amber-300";
      return '<li class="' + c + '">' + (ok ? "✔ " : x[2] === "po treningu" ? "○ " : "✗ ") + esc(x[0]) + (x[2] && !ok ? ' <span class="text-xs text-slate-400">(' + esc(x[2]) + ")</span>" : "") + "</li>";
    }).join("");
  }

  function izrisi() {
    var sel = $("nt-izbira");
    sel.innerHTML = D.seznam.length ? D.seznam.map(function (t) { return '<option value="' + t.id + '"' + (t.id === D.izbran ? " selected" : "") + ">" + esc(opis(t)) + "</option>"; }).join("") : "<option>– še ni treningov –</option>";
    var t = izbran();
    $("nt-prazno").hidden = !!t; $("nt-urejanje").hidden = !t;
    if (!t) return;
    koren.querySelectorAll("[data-p]").forEach(function (el) { el.value = t[el.dataset.p] == null ? "" : t[el.dataset.p]; });
    koren.querySelectorAll("#nt-principi input").forEach(function (el) { el.checked = (t.principi || []).indexOf(el.value) >= 0; });
    izrisiVaje(); kontrola();
  }

  function dodaj(t) { D.seznam.push(t); D.seznam.sort(function (a, b) { return String(a.datum).localeCompare(String(b.datum)); }); D.izbran = t.id; shrani(); izrisi(); }

  function besedilo(t) {
    var c = casi(t), L = [];
    L.push("TRENING " + (t.datum || "") + (t.ura ? " ob " + t.ura : "") + " · " + (t.trajanje || "") + " min" + (t.md ? " · " + t.md : ""));
    L.push(t.tema || "");
    L.push("", "1 KONTEKST: igralci " + (t.igralci || "?") + "; prostor " + (t.prostor || "?") + "; trenerji " + (t.trenerji || "?") + "; oprema " + (t.oprema || "?") + "; vreme " + (t.vreme || "?"));
    L.push("2 GLAVNI PROBLEM: " + (t.faza || "?") + " – " + (t.problem || "?"));
    L.push("  Opažanje: " + (t.opazanje || "–"));
    L.push("  Dokaz: " + (t.dokaz || "še ni dokaza"));
    L.push("  Razlaga (hipoteza): " + (t.razlaga || "–"));
    if ((t.principi || []).length) L.push("  Principi: " + t.principi.join(", "));
    L.push("3 UČNI IZIDI: 1) " + (t.izKaj || "–") + " 2) " + (t.izOdl || "–") + " 3) " + (t.izPrenos || "–"));
    L.push("4 ZAPOREDJE (skupaj " + vsota(t) + " min):");
    t.vaje.forEach(function (v, i) {
      L.push("  " + c[i] + " [" + (DELI[v.del] || v.del) + "] " + (v.naslov || "?"));
      if (v.org) L.push("     Organizacija: " + v.org);
      if (v.coaching) L.push("     Coaching: " + v.coaching);
      if (v.a || v.b || v.c) L.push("     A: " + (v.a || "–") + " | B: " + (v.b || "–") + " | C: " + (v.c || "–"));
    });
    L.push("5 IZVEDLJIVOST: " + (t.odvecni || "–"));
    L.push("8 OBREMENITEV: intenzivnost " + (t.intenzivnost || "?") + ", RPE " + (t.srpe || "?") + (t.dobrobit ? "; " + t.dobrobit : ""));
    L.push("9 EVALVACIJA: izidi " + [t.evIzid1, t.evIzid2, t.evIzid3].map(function (x) { return x || "–"; }).join(" / ") +
      "; organizacija: " + (t.evOrg || "–") + "; aktivni čas: " + (t.evAktivni || "–") + "; odločitve: " + (t.evOdlocitve || "–") +
      "; vedenje: " + (t.evVedenje || "–") + "; naslednjič: " + (t.evPrilagoditev || "–"));
    return L.join("\n");
  }
  function sporoci(s) { $("nt-sporocilo").textContent = s; setTimeout(function () { $("nt-sporocilo").textContent = ""; }, 3000); }

  // --- dogodki ---
  koren.addEventListener("input", function (ev) {
    var t = izbran(), el = ev.target; if (!t) return;
    if (el.dataset.p) { t[el.dataset.p] = el.type === "number" ? (el.value === "" ? "" : +el.value) : el.value; if (el.dataset.p === "ura" || el.dataset.p === "trajanje") osveziCas(); }
    else if (el.dataset.v) {
      var v = t.vaje[+el.closest("[data-i]").dataset.i];
      v[el.dataset.v] = el.dataset.v === "min" ? +el.value || 0 : el.value;
      if (el.dataset.v === "min") osveziCas();
    } else if (el.closest("#nt-principi")) {
      t.principi = [].slice.call(koren.querySelectorAll("#nt-principi input:checked")).map(function (x) { return x.value; });
    } else return;
    shrani(); kontrola();
    if (el.dataset.p === "datum" || el.dataset.p === "tema") $("nt-izbira").options[$("nt-izbira").selectedIndex].textContent = opis(t);
  });
  koren.addEventListener("change", function (ev) {
    var el = ev.target, t = izbran();
    if (t && el.dataset.v === "del") { t.vaje[+el.closest("[data-i]").dataset.i].del = el.value; shrani(); izrisiVaje(); kontrola(); }
  });
  koren.addEventListener("click", function (ev) {
    var t = izbran(), b = ev.target.closest("button"); if (!b || !t) return;
    var w = b.closest("[data-i]"); if (!w) return;
    var i = +w.dataset.i;
    if (b.hasAttribute("data-brisi")) t.vaje.splice(i, 1);
    else if (b.hasAttribute("data-gor") && i > 0) t.vaje.splice(i - 1, 0, t.vaje.splice(i, 1)[0]);
    else if (b.hasAttribute("data-dol") && i < t.vaje.length - 1) t.vaje.splice(i + 1, 0, t.vaje.splice(i, 1)[0]);
    else return;
    shrani(); izrisiVaje(); kontrola();
  });
  $("nt-izbira").addEventListener("change", function (e) { D.izbran = e.target.value; shrani(); izrisi(); });
  $("nt-nov").addEventListener("click", function () { dodaj(prazen()); });
  $("nt-podvoji").addEventListener("click", function () {
    var t = izbran(); if (!t) return;
    var k = JSON.parse(JSON.stringify(t)); k.id = S.nid(); k.datum = danes();
    ["evIzid1", "evIzid2", "evIzid3", "evOrg", "evAktivni", "evOdlocitve", "evVedenje", "evPrilagoditev"].forEach(function (x) { delete k[x]; });
    dodaj(k);
  });
  $("nt-brisi").addEventListener("click", function () {
    var t = izbran(); if (!t || !confirm("Izbrišem trening »" + opis(t) + "«?")) return;
    D.seznam = D.seznam.filter(function (x) { return x !== t; }); D.izbran = D.seznam.length ? D.seznam[D.seznam.length - 1].id : null; shrani(); izrisi();
  });
  $("nt-predloga").addEventListener("change", function (e) {
    var p = PRED.find(function (x) { return x.id === e.target.value; }); e.target.value = ""; if (!p) return;
    var t = prazen();
    ["tema", "trajanje", "prostor", "faza", "problem", "razlaga", "izKaj", "izOdl", "izPrenos"].forEach(function (k) { t[k] = p[k]; });
    t.principi = p.principi.slice(); t.vaje = JSON.parse(JSON.stringify(p.vaje));
    t.opazanje = ""; t.dokaz = "";
    dodaj(t);
    sporoci("Predloga " + p.id + " naložena – potrdi kontekst in vpiši opažanje za svojo ekipo.");
  });
  $("nt-dodaj").addEventListener("click", function () {
    var t = izbran(); if (!t) return;
    var i = t.vaje.findIndex(function (v) { return v.del === "zakljucni"; }); if (i < 0) i = t.vaje.length;
    t.vaje.splice(i, 0, { del: "glavni", naslov: "", min: 10, org: "", coaching: "", a: "", b: "", c: "" });
    shrani(); izrisiVaje(); kontrola();
  });
  $("nt-prestej").addEventListener("click", function () {
    var t = izbran(); if (!t) return;
    S.ekipe(Z).then(function (e) {
      var ok = (e.igralci || []).filter(function (x) { return x.status === "ok"; });
      var gk = ok.filter(function (x) { return x.pol === "GK"; }).length;
      t.igralci = (ok.length - gk) + " igralcev + " + gk + " vratarji (status na strani Ekipe)";
      shrani(); izrisi();
    });
  });
  $("nt-kopiraj").addEventListener("click", function () {
    var t = izbran(); if (!t) return;
    var s = besedilo(t);
    (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject()).then(function () { sporoci("✔ Kopirano."); }, function () {
      var ta = document.createElement("textarea"); ta.value = s; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); sporoci("✔ Kopirano."); } catch (e) { sporoci("Kopiranje ni uspelo."); }
      ta.remove();
    });
  });
  $("nt-natisni").addEventListener("click", function () { window.print(); });

  S.nalozi("lastni-treningi").then(function (d) {
    D = d && Array.isArray(d.seznam) ? d : { seznam: [], izbran: null };
    if (!izbran() && D.seznam.length) D.izbran = D.seznam[D.seznam.length - 1].id;
    S.naSpremembo("lastni-treningi", function () { var n = S.dobi("lastni-treningi"); if (n && n !== D) { D = n; izrisi(); } });
    izrisi();
  });
})();
`;
