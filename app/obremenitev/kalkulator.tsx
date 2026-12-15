// Kalkulator intervalov po rezultatu testa 30-15, hitrostnih con in pravega napredka.
// Splošne formule; vse se računa v brskalniku, nič se ne shranjuje.

const polje = "mt-1 block w-28 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1.5 text-slate-100";

export const skriptaKalkulator = String.raw`
(function () {
  var k = document.getElementById("kal-orodje");
  if (!k || k.dataset.zagnano) return; k.dataset.zagnano = "1";
  function n(id) { var v = parseFloat(String(document.getElementById(id).value).replace(",", ".")); return isFinite(v) ? v : 0; }
  function f(x, d) { return x.toFixed(d === undefined ? 1 : d).replace(".", ","); }
  function razdalja(vift, t, pct, obrati) {
    var v = vift / 3.6 * pct / 100, d = v * t;
    if (!obrati) return d;
    // proga 40 m: vsak obrat za 180° vzame ~0,7 s
    for (var i = 0; i < 3; i++) { var st = Math.floor(d / 40); d = v * Math.max(0, t - 0.7 * st); }
    return d;
  }
  function intervali() {
    var vift = n("kal-vift"), p = document.getElementById("kal-protokol").value.split("/"), delo = +p[0], odmor = +p[1];
    var pct = n("kal-pct"), pon = n("kal-pon"), ser = n("kal-ser"), ob = document.getElementById("kal-obrat").checked;
    var d = razdalja(vift, delo, pct, ob);
    var trajanje = pon * (delo + odmor) / 60;
    document.getElementById("kal-izid").innerHTML =
      '<div class="grid gap-2 sm:grid-cols-3">' +
      '<div class="rounded-lg bg-slate-950 p-3"><span class="block text-xs text-slate-400">Razdalja na ponovitev</span><span class="text-2xl font-bold text-emerald-300">' + Math.round(d) + ' m</span><span class="block text-xs text-slate-400">' + delo + ' s pri ' + pct + ' %</span></div>' +
      '<div class="rounded-lg bg-slate-950 p-3"><span class="block text-xs text-slate-400">Skupaj</span><span class="text-2xl font-bold">' + Math.round(d * pon * ser) + ' m</span><span class="block text-xs text-slate-400">' + ser + ' × ' + pon + ' ponovitev</span></div>' +
      '<div class="rounded-lg bg-slate-950 p-3"><span class="block text-xs text-slate-400">Trajanje serije</span><span class="text-2xl font-bold">' + f(trajanje) + ' min</span><span class="block text-xs text-slate-400">' + delo + ' s / ' + odmor + ' s</span></div></div>';
    var h = '<table class="mt-3 w-full text-left text-sm"><thead class="text-xs text-slate-400"><tr><th class="py-1 pr-3">Skupina (rezultat testa)</th><th class="py-1 pr-3">Stožec na</th><th class="py-1">Skupaj</th></tr></thead><tbody>';
    for (var g = Math.round(vift) - 2; g <= Math.round(vift) + 2; g++) {
      if (g < 10) continue;
      var dg = razdalja(g, delo, pct, ob);
      h += '<tr class="border-t border-slate-800"><td class="py-1 pr-3">' + g + ' km/h</td><td class="py-1 pr-3 font-semibold">' + Math.round(dg) + ' m</td><td class="py-1">' + Math.round(dg * pon * ser) + ' m</td></tr>';
    }
    document.getElementById("kal-skupine").innerHTML = h + "</tbody></table>";
  }
  var CONE = [["Z1", 50, 60, "ogrevanje, regeneracija, lahka tehnika"], ["Z2", 60, 70, "aerobni tempo, nadzor ritma"], ["Z3", 70, 80, "submaksimalno, stopnjevanja"], ["Z4", 80, 90, "uvod v visoke hitrosti"], ["Z5", 90, 95, "visoka hitrost, prenos v igro"], ["Z6", 95, 100, "največja hitrost – leteči šprint, poln odmor"]];
  function cone() {
    var vm = n("kal-vmax"), h = '<table class="w-full text-left text-sm"><thead class="text-xs text-slate-400"><tr><th class="py-1 pr-3">Cona</th><th class="py-1 pr-3">% največje</th><th class="py-1 pr-3">km/h</th><th class="py-1 pr-3">m/s</th><th class="py-1">Uporaba</th></tr></thead><tbody>';
    CONE.forEach(function (c) {
      h += '<tr class="border-t border-slate-800"><td class="py-1 pr-3 font-semibold">' + c[0] + '</td><td class="py-1 pr-3">' + c[1] + '–' + c[2] + ' %</td><td class="py-1 pr-3">' + f(vm * c[1] / 100) + '–' + f(vm * c[2] / 100) + '</td><td class="py-1 pr-3">' + f(vm * c[1] / 360, 2) + '–' + f(vm * c[2] / 360, 2) + '</td><td class="py-1 text-slate-300">' + c[3] + '</td></tr>';
    });
    document.getElementById("kal-cone").innerHTML = h + "</tbody></table>";
    var re = n("kal-retest"), te = n("kal-te"), raz = re - vm, mdc = te * 1.96 * Math.SQRT2;
    var ok = Math.abs(raz) > mdc;
    document.getElementById("kal-mdc").innerHTML = "Razlika: <b>" + (raz >= 0 ? "+" : "") + f(raz, 2) + " km/h</b> (" + (vm ? (raz >= 0 ? "+" : "") + f(raz / vm * 100) : "0") + " %) · najmanjša prava sprememba: ±" + f(mdc, 2) + " km/h → " +
      (ok ? (raz > 0 ? '<span class="font-semibold text-emerald-300">pravi napredek (večji od napake merjenja)</span>' : '<span class="font-semibold text-red-300">pravo poslabšanje – preveri utrujenost, zdravje, rast</span>') : '<span class="font-semibold text-amber-300">v mejah napake merjenja – ne sklepaj na spremembo</span>');
  }
  k.addEventListener("input", function () { intervali(); cone(); });
  k.addEventListener("change", function () { intervali(); cone(); });
  intervali(); cone();
})();
`;

export default function Kalkulator() {
  return (
    <section id="kalkulator" className="mt-12 scroll-mt-20 rounded-xl border border-emerald-800 bg-slate-900 p-5">
      <h2 className="text-2xl font-semibold">Kalkulator: intervali po testu 30-15 in hitrostne cone</h2>
      <p className="mt-1 text-sm text-slate-400">
        Vsak igralec teče svojo razdaljo, izračunano iz rezultata testa 30-15 (končna hitrost v km/h) – vsi delajo z enakim relativnim naporom.
        Test: T1 (11. 1.) in T8 (1.–5. 3.). Nič se ne shranjuje.
      </p>
      <div id="kal-orodje" className="mt-4 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="font-semibold text-emerald-300">1 · Intervalni tek</h3>
          <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-400">
            <label>Rezultat testa (km/h)<input id="kal-vift" type="number" step="0.5" min="10" max="25" defaultValue="18" className={polje} /></label>
            <label>Delo / odmor (s)
              <select id="kal-protokol" className={polje} defaultValue="15/15">
                {["15/15", "30/30", "15/30", "10/20"].map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
            </label>
            <label>Intenzivnost (%)
              <select id="kal-pct" className={polje} defaultValue="90">
                {[80, 85, 90, 95, 100].map((x) => <option key={x} value={x}>{x} %</option>)}
              </select>
            </label>
            <label>Ponovitve / serijo<input id="kal-pon" type="number" min="1" max="30" defaultValue="10" className={polje} /></label>
            <label>Serij<input id="kal-ser" type="number" min="1" max="6" defaultValue="2" className={polje} /></label>
            <label className="flex items-center gap-2 self-end pb-2"><input id="kal-obrat" type="checkbox" /> proga 40 m z obrati</label>
          </div>
          <div id="kal-izid" className="mt-3" />
          <div id="kal-skupine" />
          <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-400">
            <li>Razdalja = rezultat testa ÷ 3,6 × sekunde dela × intenzivnost. Primer: 19 km/h, 15 s, 90 % → 71 m.</li>
            <li><b>U-15: 85–90 %</b> (starejši 90–95 %). Napredovanje: spreminjaj eno stvar naenkrat – najprej obseg, nato intenzivnost.</li>
            <li>Skupine po 1 km/h, vsaka ima svoj stožec; vsi začnejo na isti žvižg. Isti odstotek ni nujno isti napor – spremljaj RPE.</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-emerald-300">2 · Hitrostne cone in pravi napredek</h3>
          <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-400">
            <label>Največja hitrost (km/h)<input id="kal-vmax" type="number" step="0.1" min="15" max="40" defaultValue="28" className={polje} /></label>
            <label>Ponovni test (km/h)<input id="kal-retest" type="number" step="0.1" min="15" max="40" defaultValue="28.8" className={polje} /></label>
            <label>Napaka merjenja (km/h)<input id="kal-te" type="number" step="0.05" min="0" max="3" defaultValue="0.3" className={polje} /></label>
          </div>
          <div id="kal-cone" className="mt-3" />
          <p id="kal-mdc" className="mt-3 rounded-lg bg-slate-950 p-3 text-sm text-slate-300" />
          <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-400">
            <li>Največjo hitrost izmeri na letečem šprintu 10 m (posnetek s telefonom, 2 meritvi). Cone so delovne, ne fiziološke kategorije.</li>
            <li>Najmanjša prava sprememba = napaka merjenja × 1,96 × √2. Pri U-15 je hitrost odvisna tudi od rasti – primerjaj s spremembo višine.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
