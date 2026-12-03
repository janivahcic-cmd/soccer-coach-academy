// Vanilla JS za interaktivni obrazec (deluje tudi v samostojnem artifaktu, kjer ni Reacta).
export const skriptaVrednotenja = String.raw`
(function () {
  var koren = document.getElementById("vr-obrazec");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var KLJUC = "u15-vrednotenje-v1";
  var trajno = true;
  function beri() { try { return JSON.parse(localStorage.getItem(KLJUC) || "{}") || {}; } catch (e) { trajno = false; return {}; } }
  function pisi(d) { if (!trajno) return; try { localStorage.setItem(KLJUC, JSON.stringify(d)); } catch (e) { trajno = false; } }
  var shramba = beri();
  shramba.zgodovina = shramba.zgodovina || [];
  var tekma = shramba.trenutna || { meta: {}, v: {} };

  function vrednost(k) { return tekma.v[k] || 0; }
  function nastavi(k, x) { tekma.v[k] = x; shramba.trenutna = tekma; pisi(shramba); }

  koren.querySelectorAll("[data-stej]").forEach(function (el) {
    var k = el.dataset.stej;
    var izpis = el.querySelector("output");
    function osvezi() { izpis.textContent = vrednost(k); }
    el.querySelector("[data-plus]").addEventListener("click", function () { nastavi(k, vrednost(k) + 1); osvezi(); skupaj(); });
    el.querySelector("[data-minus]").addEventListener("click", function () { nastavi(k, Math.max(0, vrednost(k) - 1)); osvezi(); skupaj(); });
    osvezi();
  });
  koren.querySelectorAll("[data-ocena]").forEach(function (el) {
    var k = el.dataset.ocena;
    el.value = tekma.v[k] || "";
    el.addEventListener("change", function () { nastavi(k, Number(el.value) || 0); skupaj(); });
  });
  koren.querySelectorAll("[data-meta]").forEach(function (el) {
    var k = el.dataset.meta;
    el.value = tekma.meta[k] || "";
    el.addEventListener("input", function () { tekma.meta[k] = el.value; shramba.trenutna = tekma; pisi(shramba); });
  });

  var kazalniki = JSON.parse(koren.dataset.kazalniki);
  function sestej(v, id, vrsta) {
    if (id === "podaje-pritisk") {
      var u = (v[id + ":u:1"] || 0) + (v[id + ":u:2"] || 0), n = (v[id + ":n:1"] || 0) + (v[id + ":n:2"] || 0);
      return u + n ? Math.round(100 * u / (u + n)) : null;
    }
    if (vrsta === "ocena") {
      var a = v[id + ":1"] || 0, b = v[id + ":2"] || 0, c = (a ? 1 : 0) + (b ? 1 : 0);
      return c ? Math.round(10 * (a + b) / c) / 10 : null;
    }
    return (v[id + ":1"] || 0) + (v[id + ":2"] || 0);
  }
  function fmt(k, x) { return x === null || x === undefined ? "–" : k.id === "podaje-pritisk" ? x + " %" : String(x); }
  function skupaj() {
    kazalniki.forEach(function (k) {
      var el = document.getElementById("vr-sk-" + k.id);
      if (el) el.textContent = fmt(k, sestej(tekma.v, k.id, k.vrsta));
    });
  }

  function zgodovina() {
    var t = document.getElementById("vr-zgodovina");
    var filter = document.getElementById("vr-filter").value;
    var z = shramba.zgodovina.map(function (m, i) { return { m: m, i: i }; }).filter(function (o) { return !filter || o.m.meta.ekipa === filter; });
    if (!z.length) { t.innerHTML = '<p class="text-sm text-slate-400">Še ni shranjenih tekem.</p>'; return; }
    var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
    var h = '<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="text-slate-400"><tr><th class="py-2 pr-3">Tekma</th>';
    kazalniki.forEach(function (k) { h += '<th class="py-2 pr-3">P' + k.prioriteta + ': ' + esc(k.naslov) + '</th>'; });
    h += '<th></th></tr></thead><tbody>';
    z.forEach(function (o, zi) {
      var m = o.m, i = o.i;
      // Primerjava s prejšnjo tekmo iste ekipe.
      var prej = null;
      for (var q = zi - 1; q >= 0; q--) { if ((z[q].m.meta.ekipa || "") === (m.meta.ekipa || "")) { prej = z[q].m; break; } }
      h += '<tr class="border-t border-slate-800 align-top"><td class="py-2 pr-3"><strong>' + (m.meta.ekipa ? esc(m.meta.ekipa) + " · " : "") + esc(m.meta.datum) + '</strong><br>' + esc(m.meta.nasprotnik) + ' ' + esc(m.meta.rezultat) + '<br><span class="text-xs text-slate-400">' + esc(m.meta.moc) + '</span></td>';
      kazalniki.forEach(function (k) {
        var x = sestej(m.v, k.id, k.vrsta), p = prej ? sestej(prej.v, k.id, k.vrsta) : null, puscica = "";
        if (x !== null && p !== null && x !== p) {
          var bolje = (x > p) === (k.smer === "vec");
          puscica = ' <span class="' + (bolje ? "text-green-400" : "text-red-400") + '">' + (x > p ? "▲" : "▼") + '</span>';
        }
        h += '<td class="py-2 pr-3">' + fmt(k, x) + puscica + '</td>';
      });
      h += '<td class="py-2"><button type="button" data-brisi="' + i + '" class="text-xs text-red-400 hover:underline">briši</button></td></tr>';
    });
    t.innerHTML = h + '</tbody></table></div>';
    t.querySelectorAll("[data-brisi]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (!confirm("Izbrišem to tekmo iz zgodovine?")) return;
        shramba.zgodovina.splice(Number(b.dataset.brisi), 1); pisi(shramba); zgodovina();
      });
    });
  }

  function povzetek(m) {
    var v = ["Vrednotenje tekme U-15" + (m.meta.ekipa ? " – " + m.meta.ekipa + " ekipa" : "") + ": " + (m.meta.datum || "") + " " + (m.meta.nasprotnik || "") + " " + (m.meta.rezultat || ""), "Nasprotnik: " + (m.meta.moc || "–"), ""];
    kazalniki.forEach(function (k) { v.push("P" + k.prioriteta + " " + k.naslov + ": " + fmt(k, sestej(m.v, k.id, k.vrsta))); });
    if (m.meta.opombe) v.push("", "Opombe: " + m.meta.opombe);
    return v.join("\n");
  }
  var sporocilo = document.getElementById("vr-sporocilo");
  document.getElementById("vr-shrani").addEventListener("click", function () {
    if (!tekma.meta.datum) { sporocilo.textContent = "Vpiši datum tekme."; return; }
    shramba.zgodovina.push(JSON.parse(JSON.stringify(tekma)));
    shramba.zgodovina.sort(function (a, b) { return String(a.meta.datum).localeCompare(String(b.meta.datum)); });
    pisi(shramba); zgodovina(); sporocilo.textContent = "Tekma shranjena ✔";
  });
  document.getElementById("vr-nova").addEventListener("click", function () {
    if (!confirm("Počistim obrazec za novo tekmo? (Shranjene tekme ostanejo.)")) return;
    tekma = { meta: {}, v: {} }; shramba.trenutna = tekma; pisi(shramba); location.reload();
  });
  document.getElementById("vr-kopiraj").addEventListener("click", function () {
    var b = povzetek(tekma), ta = document.getElementById("vr-izpis");
    ta.value = b; ta.hidden = false;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(b).then(function () { sporocilo.textContent = "Kopirano ✔"; }, function () { ta.select(); });
    else ta.select();
  });
  if (!trajno) sporocilo.textContent = "Ta brskalnik ne dovoli shranjevanja – podatki se ob zaprtju strani izgubijo. Uporabi »Kopiraj povzetek«.";
  document.getElementById("vr-filter").addEventListener("change", zgodovina);
  skupaj(); zgodovina();
})();
`;
