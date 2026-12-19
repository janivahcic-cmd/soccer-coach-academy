// Vanilla JS: razvojni zapisi posameznikov (8.3, pogl. 14 – obvezni elementi ocene).
// Podatki: U15Shramba ključ "razvoj-zapisi" = { seznam: [{ id, pid, podrocje, datum, definicija, metoda, dokaz, razlaga, cilj, korak, ponovno, stanje, rezultat }] }.
// Imena so samo v zasebni shrambi (ključ "ekipe"); zapis hrani id igralca.
export const skriptaRazvojZapisi = String.raw`
(function () {
  var koren = document.getElementById("rz-zapisi");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var S = window.U15Shramba;
  var Z = JSON.parse(koren.dataset.zacetni || "{}");
  var POD = JSON.parse(koren.dataset.podrocja || "[]");
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function danes() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function cez(dni) { var d = new Date(); d.setDate(d.getDate() + dni); return d.toISOString().slice(0, 10); }
  var D = null, E = null, urejam = null;
  function ime(pid) { var x = (E.igralci || []).find(function (i) { return i.id === pid; }); return x ? x.ime : "(odstranjen igralec)"; }
  function pod(k) { var p = POD.find(function (x) { return x.koda === k; }); return p ? p.naslov : k; }
  var f = $("rz-z-obrazec");

  function izrisiIgralce() {
    var ig = (E.igralci || []).slice().sort(function (a, b) { return a.ime.localeCompare(b.ime, "sl"); });
    var opt = ig.map(function (x) { return '<option value="' + x.id + '">' + esc(x.ime) + (x.ekipa ? " (" + esc(x.ekipa) + ")" : "") + "</option>"; }).join("");
    f.pid.innerHTML = '<option value="">– igralec –</option>' + opt;
    var fl = $("rz-z-filter"), v = fl.value;
    fl.innerHTML = '<option value="">vsi igralci</option><option value="!">ponovna ocena zapadla</option>' + opt; fl.value = v;
  }
  function izrisi() {
    var fl = $("rz-z-filter").value, d = danes();
    var s = izbrani().sort(function (a, b) { return String(b.datum).localeCompare(String(a.datum)); });
    var zap = D.seznam.filter(function (z) { return z.ponovno && z.ponovno <= d && !z.stanje; }).length;
    $("rz-z-povzetek").textContent = D.seznam.length + " zapisov" + (zap ? " · " + zap + " s zapadlo ponovno oceno" : "");
    $("rz-z-seznam").innerHTML = s.length ? s.map(function (z) {
      var zapadlo = z.ponovno && z.ponovno <= d && !z.stanje;
      return '<article class="rounded-lg border ' + (zapadlo ? "border-amber-600" : "border-slate-700") + ' bg-slate-950/50 p-3 text-sm" data-id="' + z.id + '">' +
        '<div class="flex flex-wrap items-baseline justify-between gap-2"><strong>' + esc(ime(z.pid)) + ' · <span class="text-purple-300">' + esc(pod(z.podrocje)) + "</span></strong>" +
        '<span class="text-xs text-slate-400">' + esc(z.datum) + (z.ponovno ? " → ponovno " + esc(z.ponovno) + (zapadlo ? " ⚠" : "") : "") +
        ' <button type="button" data-uredi class="ml-2 text-blue-400 hover:underline">uredi</button><button type="button" data-brisi class="ml-2 text-red-400 hover:underline">izbriši</button></span></div>' +
        (z.definicija ? '<p class="mt-1"><span class="text-slate-400">Kaj ocenjujemo:</span> ' + esc(z.definicija) + (z.metoda ? ' <span class="text-slate-400">· metoda:</span> ' + esc(z.metoda) : "") + "</p>" : "") +
        '<p class="mt-1"><span class="text-slate-400">Opažanje / dokaz:</span> ' + esc(z.dokaz) + "</p>" +
        (z.razlaga ? '<p class="mt-1"><span class="text-slate-400">Razlaga (hipoteza):</span> ' + esc(z.razlaga) + "</p>" : "") +
        (z.cilj ? '<p class="mt-1"><span class="text-slate-400">Razvojni cilj:</span> ' + esc(z.cilj) + "</p>" : "") +
        (z.korak ? '<p class="mt-1 text-green-200"><span class="text-slate-400">Naslednji korak:</span> ' + esc(z.korak) + "</p>" : "") +
        (z.stanje || z.rezultat ? '<p class="mt-1"><span class="text-slate-400">Ponovna ocena:</span> ' + (z.stanje ? '<strong class="' + (BARVA[z.stanje] || "") + '">' + esc(z.stanje) + "</strong> " : "") + esc(z.rezultat || "") + "</p>" : "") + "</article>";
    }).join("") : '<p class="text-slate-400">Še ni zapisov.</p>';
  }
  var BARVA = { "napreduje": "text-green-300", "cilj dosežen": "text-emerald-300", "brez sprememb": "text-amber-300", "nazaduje": "text-red-300" };
  function izbrani() {
    var fl = $("rz-z-filter").value, d = danes();
    return D.seznam.filter(function (z) { return !fl || (fl === "!" ? z.ponovno && z.ponovno <= d && !z.stanje : z.pid === fl); })
      .sort(function (a, b) { return ime(a.pid).localeCompare(ime(b.pid), "sl") || String(a.datum).localeCompare(String(b.datum)); });
  }
  function pregledTxt() {
    var s = izbrani(), L = ["RAZVOJNI PREGLED – zasebno, ne deli naprej", "Izvoženo: " + danes() + " · zapisov: " + s.length, ""];
    s.forEach(function (z) {
      L.push(ime(z.pid) + " · " + pod(z.podrocje) + " · " + z.datum + (z.ponovno ? " → ponovno " + z.ponovno : ""));
      [["Kaj ocenjujemo", z.definicija], ["Metoda", z.metoda], ["Izhodišče (opažanje)", z.dokaz], ["Razlaga (hipoteza)", z.razlaga], ["Cilj", z.cilj], ["Naslednji korak", z.korak], ["Stanje", z.stanje || "odprto"], ["Rezultat", z.rezultat]]
        .forEach(function (x) { if (x[1]) L.push("  " + x[0] + ": " + x[1]); });
      L.push("");
    });
    return L.join("\n");
  }
  $("rz-z-txt").addEventListener("click", function () {
    if (!D || !D.seznam.length) { alert("Ni zapisov za izvoz."); return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([pregledTxt()], { type: "text/plain;charset=utf-8" }));
    a.download = "razvojni-pregled-" + danes() + ".txt"; document.body.appendChild(a); a.click(); a.remove();
  });
  function pocisti() {
    urejam = null; f.reset(); f.datum.value = danes(); f.ponovno.value = cez(28);
    $("rz-z-shrani").textContent = "Shrani zapis";
  }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!f.pid.value || !f.dokaz.value.trim()) { alert("Izberi igralca in vpiši opažanje / dokaz."); return; }
    var z = urejam ? D.seznam.find(function (x) { return x.id === urejam; }) : { id: S.nid() };
    ["pid", "podrocje", "datum", "definicija", "metoda", "dokaz", "razlaga", "cilj", "korak", "ponovno", "stanje", "rezultat"].forEach(function (k) { z[k] = f[k].value.trim(); });
    if (!urejam) D.seznam.push(z);
    S.nastavi("razvoj-zapisi", D); pocisti(); izrisi();
  });
  $("rz-z-preklici").addEventListener("click", pocisti);
  $("rz-z-filter").addEventListener("change", izrisi);
  $("rz-z-seznam").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var id = b.closest("[data-id]").dataset.id, z = D.seznam.find(function (x) { return x.id === id; });
    if (b.hasAttribute("data-brisi")) { if (!confirm("Izbrišem zapis?")) return; D.seznam = D.seznam.filter(function (x) { return x !== z; }); S.nastavi("razvoj-zapisi", D); izrisi(); }
    if (b.hasAttribute("data-uredi")) {
      urejam = id; ["pid", "podrocje", "datum", "definicija", "metoda", "dokaz", "razlaga", "cilj", "korak", "ponovno", "stanje", "rezultat"].forEach(function (k) { f[k].value = z[k] || ""; });
      $("rz-z-shrani").textContent = "Shrani spremembe"; f.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  Promise.all([S.nalozi("razvoj-zapisi"), S.ekipe(Z)]).then(function (r) {
    D = r[0] && Array.isArray(r[0].seznam) ? r[0] : { seznam: [] }; E = r[1];
    S.naSpremembo("ekipe", function () { E = S.dobi("ekipe") || E; izrisiIgralce(); izrisi(); });
    S.naSpremembo("razvoj-zapisi", function () { var n = S.dobi("razvoj-zapisi"); if (n && n !== D) { D = n; izrisi(); } });
    izrisiIgralce(); pocisti(); izrisi();
  });
})();
`;
