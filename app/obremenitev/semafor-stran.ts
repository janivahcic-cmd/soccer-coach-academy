// Vanilla JS: semafor obremenitve na strani Obremenitev + vnos meritev rasti (ključ »rast«).
export const skriptaSemaforStran = String.raw`
(function () {
  var koren = document.getElementById("ob-semafor"); var S = window.U15Shramba;
  if (!koren || !S || !window.U15Semafor || koren.dataset.zagnano) return; koren.dataset.zagnano = "1";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var BARVA = { rdeca: ["🔴", "border-red-700 bg-red-950/30"], rumena: ["🟡", "border-amber-700 bg-amber-950/20"], zelena: ["🟢", "border-slate-800"] };
  var danes = window.U15Semafor.iso(new Date());
  function izrisi() {
    window.U15Semafor.izracunaj().then(function (r) {
      var R = S.dobi("rast") || {};
      if (!r.rezultati.length) { koren.innerHTML = '<p class="text-sm text-slate-400">Najprej dodaj igralce na strani Ekipe.</p>'; return; }
      var st = { rdeca: 0, rumena: 0, zelena: 0 }; r.rezultati.forEach(function (x) { st[x.barva]++; });
      var h = '<p class="text-sm">🔴 ' + st.rdeca + ' · 🟡 ' + st.rumena + ' · 🟢 ' + st.zelena + '</p><div class="mt-2 overflow-x-auto"><table class="w-full min-w-[640px] text-sm"><thead><tr class="text-left text-xs text-slate-400"><th class="py-1 pr-2">Igralec</th><th class="pr-2">Semafor</th><th class="pr-2">Razlog in predlog</th><th class="pr-2">Višina (cm) danes</th><th>Hitra rast</th></tr></thead><tbody>';
      r.rezultati.forEach(function (x) {
        var m = ((R[x.x.id] || {}).m || []).slice(-1)[0];
        h += '<tr class="border-t ' + BARVA[x.barva][1] + '" data-pid="' + esc(x.x.id) + '"><td class="py-1.5 pr-2 font-medium">' + esc(x.x.ime) + '</td><td class="pr-2 text-lg">' + BARVA[x.barva][0] + '</td><td class="pr-2 text-xs text-slate-300">' + (x.razlogi.length ? esc(x.razlogi.join(" · ")) : "–") + (x.predlog.length ? '<br><span class="text-amber-200">→ ' + esc(x.predlog.join("; ")) + '</span>' : "") + '</td>' +
          '<td class="pr-2"><input data-cm type="number" step="0.1" min="120" max="210" inputmode="decimal" class="w-20 rounded border border-slate-600 bg-slate-950 px-1.5 py-1" placeholder="' + (m ? esc(m.cm) : "cm") + '" title="' + (m ? "zadnja meritev " + esc(m.d) + ": " + esc(m.cm) + " cm" : "še ni meritve") + '">' + (x.hitra.cmLeto != null ? ' <span class="text-xs text-slate-400">' + String(x.hitra.cmLeto).replace(".", ",") + ' cm/leto</span>' : "") + '</td>' +
          '<td><input data-hitra type="checkbox" ' + (x.hitra.rocno ? "checked" : "") + ' aria-label="faza hitre rasti"></td></tr>';
      });
      koren.innerHTML = h + "</tbody></table></div>";
    });
  }
  koren.addEventListener("change", function (e) {
    var tr = e.target.closest("[data-pid]"); if (!tr) return;
    var R = Object.assign({}, S.dobi("rast") || {}), id = tr.dataset.pid, z = Object.assign({ m: [] }, R[id] || {});
    if (e.target.hasAttribute("data-hitra")) z.hitra = e.target.checked;
    if (e.target.hasAttribute("data-cm")) { var v = Number(String(e.target.value).replace(",", ".")); if (!(v > 100 && v < 230)) return; z.m = (z.m || []).filter(function (x) { return x.d !== danes; }).concat([{ d: danes, cm: v }]); }
    R[id] = z; S.nastavi("rast", R); izrisi();
  });
  ["dnevnik", "tekme", "ekipe"].forEach(function (k) { S.naSpremembo(k, izrisi); });
  izrisi();
})();
`;
