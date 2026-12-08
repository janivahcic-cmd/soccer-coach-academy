// Vanilla JS kalkulator (deluje tudi v samostojnem artifaktu).
export const skriptaIndividualizacije = String.raw`
(function () {
  var koren = document.getElementById("ind-kalkulator");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var KLJUC = "u15-individualizacija-v1";
  var vnos = document.getElementById("ind-vnos");
  var datumEl = document.getElementById("ind-datum");
  var izhod = document.getElementById("ind-izhod");
  var trajno = true;
  try { var s = JSON.parse(localStorage.getItem(KLJUC) || "{}"); if (s.vnos) vnos.value = s.vnos; if (s.datum) datumEl.value = s.datum; } catch (e) { trajno = false; }
  function shrani() { if (!trajno) return; try { localStorage.setItem(KLJUC, JSON.stringify({ vnos: vnos.value, datum: datumEl.value })); } catch (e) { trajno = false; } }

  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function st(x) { var n = parseFloat(String(x || "").replace(",", ".")); return isFinite(n) ? n : null; }
  function datum(x) {
    x = String(x || "").trim(); var m;
    if ((m = x.match(/^(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})$/))) return new Date(+m[3], +m[2] - 1, +m[1]);
    if ((m = x.match(/^(\d{4})-(\d{2})-(\d{2})$/))) return new Date(+m[1], +m[2] - 1, +m[3]);
    return null;
  }
  // Mirwald in sod. (2002), enačba za dečke. Napaka ocene ~±1 leto.
  function odmikPHV(starost, visina, sedna, masa) {
    var noge = visina - sedna;
    return -9.236 + 0.0002708 * noge * sedna - 0.001663 * starost * noge + 0.007216 * starost * sedna + 0.02292 * (masa / visina * 100);
  }
  function skupina(v) { return v < 18 ? 1 : v <= 20 ? 2 : 3; }
  function razdalja(v, p) { return Math.round(v / 3.6 * 15 * p); }

  var zadnje = [];
  function izracunaj() {
    shrani();
    var dm = datum(datumEl.value) || new Date();
    var vrstice = vnos.value.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    zadnje = [];
    var napake = [];
    vrstice.forEach(function (l, i) {
      var d = l.split(/\t|;/).map(function (x) { return x.trim(); });
      if (/^ime$/i.test(d[0])) return;
      var r = { ime: d[0], vift: st(d[1]), visina: st(d[2]), sedna: st(d[3]), masa: st(d[4]), rojen: datum(d[5]) };
      if (!r.ime || r.vift === null) { napake.push("Vrstica " + (i + 1) + ": manjka ime ali VIFT."); return; }
      if (r.vift < 12 || r.vift > 25) napake.push(r.ime + ": VIFT " + r.vift + " km/h je nenavaden – preveri.");
      if (r.rojen && r.visina && r.sedna && r.masa) {
        r.starost = (dm - r.rojen) / (365.25 * 864e5);
        r.phv = odmikPHV(r.starost, r.visina, r.sedna, r.masa);
      }
      zadnje.push(r);
    });
    zadnje.sort(function (a, b) { return b.vift - a.vift; });
    if (!zadnje.length) { izhod.innerHTML = '<p class="text-sm text-slate-400">Vnesi podatke in pritisni Izračunaj.</p>'; return; }

    var h = "";
    if (napake.length) h += '<ul class="mb-3 list-disc pl-5 text-sm text-amber-300">' + napake.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>";
    h += '<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="text-slate-400"><tr>' +
      '<th class="py-2 pr-3">Igralec</th><th class="py-2 pr-3">VIFT</th><th class="py-2 pr-3">Skupina</th>' +
      '<th class="py-2 pr-3">85 %</th><th class="py-2 pr-3">90 %</th><th class="py-2 pr-3">95 %</th>' +
      '<th class="py-2 pr-3">Odmik od PHV</th><th class="py-2">Prilagoditev</th></tr></thead><tbody>';
    var stej = { 1: 0, 2: 0, 3: 0 }, okoli = [];
    zadnje.forEach(function (r) {
      var g = skupina(r.vift); stej[g]++;
      var phv = "–", pril = "";
      if (r.phv !== undefined) {
        phv = (r.phv > 0 ? "+" : "") + r.phv.toFixed(1) + " let";
        if (r.phv >= -1 && r.phv <= 1) { pril = '<span class="text-amber-300">verjetno okoli PHV: preglej rast, koordinacijo, počutje in bolečine (koleno/peto) – obremenitev prilagodi po individualni presoji</span>'; okoli.push(r.ime); }
        else if (r.phv < -1) pril = '<span class="text-slate-300">verjetno pred PHV: spremljaj rast</span>';
        else pril = '<span class="text-green-300">verjetno po PHV: spremljaj odziv na vadbo</span>';
      }
      h += '<tr class="border-t border-slate-800"><td class="py-2 pr-3 font-medium">' + esc(r.ime) + '</td><td class="py-2 pr-3">' + r.vift.toFixed(1) + '</td><td class="py-2 pr-3">' + g + '</td>' +
        '<td class="py-2 pr-3">' + razdalja(r.vift, 0.85) + ' m</td><td class="py-2 pr-3 font-semibold">' + razdalja(r.vift, 0.9) + ' m</td><td class="py-2 pr-3">' + razdalja(r.vift, 0.95) + ' m</td>' +
        '<td class="py-2 pr-3">' + phv + '</td><td class="py-2">' + pril + '</td></tr>';
    });
    h += "</tbody></table></div>";
    h += '<p class="mt-3 text-sm text-slate-300">Skupine: 1 (&lt; 18 km/h): ' + stej[1] + ' · 2 (18–20): ' + stej[2] + ' · 3 (&gt; 20): ' + stej[3] + "</p>";
    if (okoli.length) h += '<p class="mt-1 text-sm text-amber-300">Okoli PHV (' + okoli.length + "): " + okoli.map(esc).join(", ") + "</p>";
    izhod.innerHTML = h;
  }

  document.getElementById("ind-izracunaj").addEventListener("click", izracunaj);
  document.getElementById("ind-primer").addEventListener("click", function () {
    vnos.value = "Igralec A;19.5;168;86;56;14. 3. 2012\nIgralec B;17.5;158;80;47;2. 11. 2012\nIgralec C;20.5;175;90;63;20. 1. 2012";
    izracunaj();
  });
  document.getElementById("ind-kopiraj").addEventListener("click", function () {
    if (!zadnje.length) izracunaj();
    var t = ["Igralec;VIFT;Skupina;85 %;90 %;95 %;Odmik PHV"].concat(zadnje.map(function (r) {
      return [r.ime, r.vift, skupina(r.vift), razdalja(r.vift, 0.85), razdalja(r.vift, 0.9), razdalja(r.vift, 0.95), r.phv !== undefined ? r.phv.toFixed(1) : ""].join(";");
    })).join("\n");
    var ta = document.getElementById("ind-csv"); ta.value = t; ta.hidden = false;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).catch(function () { ta.select(); }); else ta.select();
  });
  izracunaj();
})();
`;
