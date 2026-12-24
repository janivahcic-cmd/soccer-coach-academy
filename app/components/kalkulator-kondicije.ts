// Kalkulator con 30-15 IFT, sRPE in PHV (vanilla JS, deluje v artifaktu brez Reacta). Brez shranjevanja, brez imen.
export const skriptaKalkulator = `(function () {
  var q = function (id) { return document.getElementById(id); };
  var v = q("kk-vift"); if (!v || v.dataset.ok) return; v.dataset.ok = "1";
  var PCT = [85, 90, 95, 100, 105];
  function fmt(x) { return (Math.round(x * 10) / 10).toString().replace(".", ","); }
  function num(el) { return parseFloat(String(el.value).replace(",", ".")); }
  function razdalja(vift, p, zoga, phv) { var d = vift / 3.6 * 15 * p / 100; if (zoga) d *= 0.9; return d; }
  function izracun() {
    var vift = num(v), hr = num(q("kk-hrmax")), zoga = q("kk-zoga").checked, phv = q("kk-phv").checked;
    var out = q("kk-tabela");
    if (!(vift >= 12 && vift <= 24)) { out.innerHTML = '<p class="text-sm text-amber-300">Vpiši VIFT med 12 in 24 km/h (rezultat testa 30-15).</p>'; return; }
    var h = '<table class="w-full text-left text-sm"><thead class="text-xs uppercase text-slate-400"><tr><th class="py-1 pr-2">% VIFT</th><th class="pr-2">15 s naravnost</th><th class="pr-2">15 s tja–nazaj (obrat pri)</th><th>Hitrost</th></tr></thead><tbody>';
    PCT.forEach(function (p) {
      var d = razdalja(vift, p, zoga, phv);
      h += '<tr class="border-t border-slate-800"><td class="py-1 pr-2 font-semibold">' + p + ' %</td><td class="pr-2">' + fmt(d) + ' m</td><td class="pr-2">' + fmt(d / 2) + ' m</td><td>' + fmt(vift * p / 100 * (zoga ? 0.9 : 1)) + ' km/h</td></tr>';
    });
    h += '</tbody></table>';
    h += '<p class="mt-2 text-xs text-slate-400">' + (zoga ? 'Z žogo: −10 % razdalje (naše pravilo za vodenje). ' : '') + 'Tja–nazaj: obrat je na polovici razdalje; obrat stane čas, zato naj igralec, ki 2-krat ne doseže črte, prestavi stožec 1–2 m bližje.</p>';
    if (phv) h += '<p class="mt-2 rounded-lg border border-amber-600/70 bg-amber-950/30 px-3 py-2 text-sm text-amber-100">Hitra rast (PHV): tempo ostane, volumen −10 % – npr. 3 × 4 min namesto 3 × 4,5 min, 1 krog moči manj, pliometrija −10 %, šprinti krajši (15 m namesto 20 m).</p>';
    if (hr >= 170 && hr <= 225) {
      var c = [["Osnovna faza", 155, 170], ["Specialna faza", 160, 180], ["Situacijska faza", 176, hr]];
      h += '<p class="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Cone utripa za ta HRmax (' + hr + ')</p><ul class="mt-1 space-y-0.5 text-sm">';
      c.forEach(function (z) { h += '<li><b>' + z[0] + ':</b> ' + z[1] + '–' + (z[2] >= hr ? 'max' : z[2]) + ' utripov/min = ' + Math.round(z[1] / hr * 100) + '–' + Math.round(Math.min(z[2], hr) / hr * 100) + ' % HRmax</li>'; });
      h += '</ul>';
    }
    out.innerHTML = h;
  }
  function ekipa() {
    var p = num(q("kk-pct")), zoga = q("kk-zoga").checked, vr = q("kk-ekipa").value.split(/\\n+/), h = "", n = 0, napaka = 0;
    vr.forEach(function (l) {
      var m = l.trim().match(/^(\\d{1,2})[\\s;,:\\t]+(\\d{2}(?:[.,]\\d)?)$/);
      if (!l.trim()) return;
      if (!m) { napaka++; return; }
      var vift = parseFloat(m[2].replace(",", ".")); n++;
      var d = razdalja(vift, p, zoga);
      h += '<tr class="border-t border-slate-800"><td class="py-1 pr-2 font-semibold">' + m[1] + '</td><td class="pr-2">' + fmt(vift) + '</td><td class="pr-2">' + fmt(d) + ' m</td><td>' + fmt(d / 2) + ' m</td></tr>';
    });
    q("kk-ekipa-izhod").innerHTML = n ? '<table class="mt-2 w-full text-left text-sm"><thead class="text-xs uppercase text-slate-400"><tr><th class="py-1 pr-2">Št.</th><th class="pr-2">VIFT</th><th class="pr-2">15 s naravnost</th><th>obrat pri</th></tr></thead><tbody>' + h + '</tbody></table>' + (napaka ? '<p class="mt-1 text-xs text-amber-300">Preskočene vrstice (niso v obliki »številka VIFT«): ' + napaka + '.</p>' : '') : '<p class="mt-2 text-sm text-slate-400">Vpiši vrstice v obliki »7 18,5« (številka dresa in VIFT). Imen ne vpisuj.</p>';
  }
  function srpe() {
    var s = 0, rows = document.querySelectorAll("[data-srpe]");
    rows.forEach(function (r) { var a = num(r.querySelector("[data-rpe]")), b = num(r.querySelector("[data-min]")); if (a >= 0 && b > 0) { var x = Math.round(a * b); s += x; r.querySelector("[data-au]").textContent = x + " AU"; } else r.querySelector("[data-au]").textContent = "—"; });
    var sel = q("kk-teden"), plan = parseFloat(sel.value), txt = "Skupaj " + s + " AU";
    if (plan > 0 && s > 0) { var r = s / plan; txt += " · načrt " + Math.round(plan) + " AU (" + Math.round(r * 100) + " %)" + (r > 1.15 ? " – nad načrtom: naslednji dan skrajšaj glavni del." : r < 0.85 ? " – pod načrtom." : " – v načrtu."); }
    if (q("kk-phv").checked && s > 0) txt += " · PHV cilj ≈ " + Math.round((plan > 0 ? plan : s) * 0.9) + " AU (−10 %).";
    q("kk-srpe-izhod").textContent = txt;
  }
  ["kk-vift", "kk-hrmax", "kk-zoga", "kk-phv"].forEach(function (id) { q(id).addEventListener("input", function () { izracun(); ekipa(); srpe(); }); q(id).addEventListener("change", function () { izracun(); ekipa(); srpe(); }); });
  q("kk-pct").addEventListener("change", ekipa); q("kk-ekipa").addEventListener("input", ekipa);
  document.querySelectorAll("[data-srpe] input, #kk-teden").forEach(function (el) { el.addEventListener("input", srpe); el.addEventListener("change", srpe); });
  izracun(); ekipa(); srpe();
})();`;
