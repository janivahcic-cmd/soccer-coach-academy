// Vanilla JS za stran Razvoj: iz tvojih analiz tekem (zasebna shramba) izračuna,
// kaj spremeniti v naslednjih treningih, in razvojne signale posameznikov.
// Imena igralcev pridejo samo iz zasebne shrambe (nikoli iz repozitorija).
export const skriptaRazvoj = String.raw`
(function () {
  var koren = document.getElementById("rz-orodje");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var S = window.U15Shramba;
  var K = JSON.parse(koren.dataset.kazalniki);
  var P = JSON.parse(koren.dataset.pravila);
  var TR = JSON.parse(koren.dataset.treningi);
  var SIG = JSON.parse(koren.dataset.signali);
  var NAZ = JSON.parse(koren.dataset.ekipe || "{}");
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var artifakt = !!document.querySelector('a[href="#treningi"]');
  function povTrening(id) { return artifakt ? "#trening-" + id : "/treningi/" + id; }
  function naziv(e) { return NAZ[e] || (e ? e : "brez ekipe"); }

  function sestej(v, id, vrsta) {
    v = v || {};
    if (id === "podaje-pritisk") {
      var u = (v[id + ":u:1"] || 0) + (v[id + ":u:2"] || 0), n = (v[id + ":n:1"] || 0) + (v[id + ":n:2"] || 0);
      return u + n ? Math.round(100 * u / (u + n)) : null;
    }
    if (vrsta === "ocena") {
      var a = v[id + ":1"] || 0, b = v[id + ":2"] || 0, c = (a ? 1 : 0) + (b ? 1 : 0);
      return c ? Math.round(10 * (a + b) / c) / 10 : null;
    }
    var s = (v[id + ":1"] || 0) + (v[id + ":2"] || 0);
    return s || null;
  }
  function fmt(id, x) { return x === null ? "–" : id === "podaje-pritisk" ? x + " %" : String(x); }

  function danes() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function naslednji(n) { var d = danes(); return TR.filter(function (t) { return /^\d/.test(t.id) && t.id >= d; }).slice(0, n); }

  function izrisiEkipno(T) {
    var el = $("rz-ekipno");
    var tekme = (T && T.seznam || []).filter(function (t) { return t.v && K.some(function (k) { return sestej(t.v, k.id, k.vrsta) !== null; }); });
    if (!tekme.length) {
      el.innerHTML = '<p class="text-sm text-slate-400">Še ni vnesenih kazalnikov tekem. Ko na strani <strong>Tekme</strong> vneseš kazalnike (prva meritev: tekma 16./17. 1.), se tu pokažejo predlogi za naslednje treninge.</p>';
      return;
    }
    var poEkipah = {};
    tekme.forEach(function (t) { (poEkipah[t.ekipa || ""] = poEkipah[t.ekipa || ""] || []).push(t); });
    var nasl = naslednji(3);
    var h = "";
    Object.keys(poEkipah).forEach(function (e) {
      var s = poEkipah[e].sort(function (a, b) { return String(a.datum).localeCompare(String(b.datum)); });
      var zad = s[s.length - 1], prej = s.length > 1 ? s[s.length - 2] : null;
      h += '<div class="mt-4 rounded-xl border border-slate-700 bg-slate-900 p-4"><h3 class="font-semibold">' + esc(naziv(e)) + " · zadnja tekma " + esc(zad.datum || "?") + " – " + esc(zad.nasprotnik || "?") + (zad.rezultat ? " " + esc(zad.rezultat) : "") + (zad.moc ? ' <span class="text-xs text-slate-400">(nasprotnik: ' + esc(zad.moc) + ")</span>" : "") + "</h3>";
      h += '<div class="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">';
      var sprozeno = [];
      K.forEach(function (k) {
        var x = sestej(zad.v, k.id, k.vrsta), y = prej ? sestej(prej.v, k.id, k.vrsta) : null;
        var bolje = x !== null && y !== null && x !== y ? (k.smer === "vec" ? x > y : x < y) : null;
        var znak = bolje === null ? "" : bolje ? ' <span class="text-green-400">▲ bolje</span>' : ' <span class="text-red-400">▼ slabše</span>';
        h += '<div class="rounded-lg border border-slate-800 px-3 py-2 text-sm"><span class="text-xs text-slate-400">P' + k.prioriteta + "</span> " + esc(k.naslov) + ': <strong>' + fmt(k.id, x) + "</strong>" + (y !== null ? ' <span class="text-xs text-slate-500">(prej ' + fmt(k.id, y) + ")</span>" : "") + znak + "</div>";
        P.filter(function (p) { return p.kazalnik === k.id; }).forEach(function (p) {
          if (x === null) return;
          if ((p.sprozi === "slabse" && bolje === false) || (p.sprozi === "prag" && (k.smer === "vec" ? x <= p.prag : x >= p.prag))) sprozeno.push({ k: k, p: p });
        });
      });
      h += "</div>";
      if (!prej) h += '<p class="mt-2 text-xs text-amber-300">Ena tekma je izhodišče – trend ocenjuj po 2–3 tekmah (en podatek ni dokaz).</p>';
      if (sprozeno.length) {
        h += '<h4 class="mt-4 text-xs font-semibold uppercase tracking-wide text-amber-300">Prilagoditve za naslednje treninge</h4><ul class="mt-2 space-y-2 text-sm">';
        sprozeno.forEach(function (o) {
          h += '<li class="rounded-lg border border-amber-800 bg-amber-950/20 px-3 py-2"><strong>' + esc(o.k.naslov) + ":</strong> " + esc(o.p.prilagoditev) +
            '<br><span class="text-green-300">Razvoj posameznika:</span> ' + esc(o.p.razvoj) +
            '<br><span class="text-slate-400">Vzorec:</span> <a class="text-blue-400 hover:underline" href="' + povTrening(o.p.vzorec) + '">trening ' + esc(o.p.vzorec) + "</a>" +
            (nasl.length ? ' · <span class="text-slate-400">vstavi v:</span> ' + nasl.map(function (t) { return '<a class="text-blue-400 hover:underline" href="' + povTrening(t.id) + '">' + esc(t.datum) + "</a>"; }).join(", ") : "") + "</li>";
        });
        h += "</ul>";
      } else if (prej) {
        h += '<p class="mt-3 text-sm text-green-300">Noben kazalnik se ni poslabšal – ohrani vsebino v manjšem obsegu in poudarek prestavi na naslednjo prioriteto.</p>';
      }
      h += "</div>";
    });
    el.innerHTML = h;
  }

  function izrisiIgralce(T, E) {
    var el = $("rz-igralci");
    var ig = (E && E.igralci) || [];
    var tekme = ((T && T.seznam) || []).filter(function (t) { return t.ocene && Object.keys(t.ocene).length; })
      .sort(function (a, b) { return String(a.datum).localeCompare(String(b.datum)); });
    if (!tekme.length || !ig.length) {
      el.innerHTML = '<p class="text-sm text-slate-400">Signali se pokažejo, ko na strani <strong>Tekme</strong> vpišeš minute in ocene igralcev za vsaj eno tekmo.</p>';
      return;
    }
    var vrstice = [];
    ig.forEach(function (x) {
      var moje = tekme.filter(function (t) { return t.ocene[x.id]; });
      if (!moje.length) return;
      var zadnji2 = moje.slice(-2);
      var min = zadnji2.reduce(function (a, t) { return a + (Number(t.ocene[x.id].min) || 0); }, 0);
      var oc = zadnji2.map(function (t) { return Number(t.ocene[x.id].ocena) || null; });
      var s = [];
      if (zadnji2.length === 2 && min < 30) s.push("minute");
      if (oc.length === 2 && oc[0] && oc[1] && oc[0] - oc[1] >= 1.5) s.push("padec");
      if (oc.length === 2 && oc[0] >= 8 && oc[1] >= 8) s.push("rast");
      if (s.length) vrstice.push({ x: x, s: s, min: min, oc: oc });
    });
    if (!vrstice.length) { el.innerHTML = '<p class="text-sm text-green-300">Trenutno ni razvojnih signalov (minute, padec ocene, pripravljenost na višji izziv).</p>'; return; }
    var h = '<div class="overflow-x-auto"><table class="w-full text-left text-sm"><thead class="text-xs text-slate-400"><tr><th class="py-2 pr-3">Igralec</th><th class="py-2 pr-3">Skupina</th><th class="py-2 pr-3">Min (zadnji 2)</th><th class="py-2 pr-3">Oceni</th><th class="py-2">Signal → ukrep</th></tr></thead><tbody>';
    vrstice.forEach(function (v) {
      h += '<tr class="border-t border-slate-800 align-top"><td class="py-1.5 pr-3 font-medium">' + esc(v.x.ime) + '</td><td class="py-1.5 pr-3">' + esc(v.x.ekipa || "–") + '</td><td class="py-1.5 pr-3">' + v.min + '</td><td class="py-1.5 pr-3">' + v.oc.map(function (o) { return o || "–"; }).join(" → ") + '</td><td class="py-1.5">' +
        v.s.map(function (id) { var g = SIG.find(function (z) { return z.id === id; }); return '<div><span class="text-amber-300">' + esc(g.opis) + "</span> → " + esc(g.ukrep) + "</div>"; }).join("") + "</td></tr>";
    });
    el.innerHTML = h + "</tbody></table></div><p class=\"mt-2 text-xs text-slate-500\">Podatki so samo v tvoji zasebni shrambi. Signal je razlog za pogovor in opazovanje, ne sodba (zrelost in mesec rojstva vedno upoštevaj).</p>";
  }

  S.osvezi();
  Promise.all([S.nalozi("tekme"), S.nalozi("ekipe")]).then(function (r) {
    izrisiEkipno(r[0]); izrisiIgralce(r[0], r[1]);
    S.naSpremembo("tekme", function () { izrisiEkipno(S.dobi("tekme")); izrisiIgralce(S.dobi("tekme"), S.dobi("ekipe")); });
  });
})();
`;

// EVALUATE → ADAPT: analize tekem iz hitrega obrazca (ključ »analize-tekem«) → izhodišča in poudarki naslednjih 3 treningov.
export const skriptaRazvojAnalize = String.raw`
(function () {
  var S = window.U15Shramba, el = document.getElementById("rz-analize-seznam"), koren = document.getElementById("rz-orodje");
  if (!S || !el || el.dataset.zagnano) return; el.dataset.zagnano = "1";
  var TR = JSON.parse(koren.dataset.treningi || "[]");
  var artifakt = !!document.querySelector('a[href="#treningi"]');
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function izrisi(A) {
    var s = Object.keys(A || {}).map(function (k) { return A[k]; }).sort(function (a, b) { return String(b.datum).localeCompare(String(a.datum)); });
    if (!s.length) { el.innerHTML = '<p>Še ni analiz. Na strani <strong>Tekme</strong> izpolni hitri obrazec pod odigrano tekmo (npr. 16. 12., Modri 6:2).</p>'; return; }
    var nasl = TR.filter(function (t) { return /^\d/.test(t.id); });
    el.innerHTML = s.map(function (a) {
      var po = nasl.filter(function (t) { return t.id > a.datum; }).slice(0, 3);
      var k = (a.kazalniki || []).filter(function (x) { return x.naziv; });
      var o = (a.opazanja || []).filter(Boolean);
      return '<div class="mt-3 rounded-xl border border-amber-700 bg-slate-900 p-4 text-slate-300">' +
        '<h3 class="font-semibold text-slate-100">' + esc(a.datum) + ' · ' + esc(a.nasprotnik) + ' ' + esc(a.rezultat) + '</h3>' +
        (a.goli ? '<p class="mt-1"><span class="font-bold text-amber-300">Goli:</span> ' + esc(a.goli) + '</p>' : '') +
        (o.length ? '<p class="mt-2 font-bold text-cyan-300">EVALUATE – opažanja</p><ul class="list-disc pl-5">' + o.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
        (k.length ? '<p class="mt-2 font-bold text-cyan-300">Izhodišče (primerjaj na naslednji tekmi)</p><ul class="list-disc pl-5">' + k.map(function (x) { return '<li>' + esc(x.naziv) + ': <strong>' + esc(x.vrednost || '–') + '</strong> → cilj na naslednji tekmi: izboljšaj</li>'; }).join('') + '</ul>' : '') +
        '<p class="mt-2 font-bold text-green-300">ADAPT – naslednji treningi</p><p>' + (po.length ? po.map(function (t) { return '<a class="text-blue-400 underline" href="' + (artifakt ? '#trening-' + t.id : '/treningi/' + t.id) + '">' + esc(t.datum) + '</a>'; }).join(' · ') + ' – v uvodu treninga poudari opažanja zgoraj, v glavnem delu meri iste kazalnike.' : 'Ni načrtovanih treningov po tej tekmi.') + '</p></div>';
    }).join('');
  }
  S.nalozi("analize-tekem").then(izrisi);
  S.naSpremembo("analize-tekem", function () { izrisi(S.dobi("analize-tekem")); });
})();
`;
