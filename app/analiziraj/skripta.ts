// Vanilla JS za stran Analiziraj problem.
// Podatki: U15Shramba ključ "vzroki" = { preizkusi: [{ id, datum, problem, hipoteza, pritisk, kontekst, pred, po, n, sklep, opomba }] }.
export const skriptaVzroki = String.raw`
(function () {
  var koren = document.getElementById("vz-orodje");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var S = window.U15Shramba;
  var P = JSON.parse(koren.dataset.problemi), H = JSON.parse(koren.dataset.hipoteze), O = JSON.parse(koren.dataset.opazanja);
  var HP = {}; H.forEach(function (h) { HP[h.id] = h; });
  var PP = {}; P.forEach(function (p) { PP[p.id] = p; });
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // V samostojnem artifaktu je metodika na isti strani – takrat zadošča sidro.
  function pot(href) { var i = href.indexOf("#"); return i >= 0 && document.getElementById(href.slice(i + 1)) ? href.slice(i) : href; }
  var D = { preizkusi: [] };
  var izbrana = null, izbranaVaja = "";

  function izbrano() {
    var pr = $("vz-problem").value, pt = $("vz-pritisk").value;
    var ops = []; koren.querySelectorAll("input[data-op]:checked").forEach(function (c) { ops.push(c.dataset.op); });
    return { problem: pr, pritisk: pt, opazanja: ops };
  }
  function razvrsti(s) {
    var pr = PP[s.problem];
    return H.map(function (h) {
      var vP = pr ? pr.hipoteze.indexOf(h.id) >= 0 : false;
      var ujeme = s.opazanja.filter(function (o) { return h.opazanja[o]; });
      var tocke = (vP ? 2 : 0) + ujeme.reduce(function (a, o) { return a + h.opazanja[o]; }, 0) + (h.pritisk && h.pritisk.indexOf(s.pritisk) >= 0 ? 1 : 0);
      return { h: h, vP: vP, ujeme: ujeme, tocke: tocke };
    }).filter(function (r) { return r.vP || r.ujeme.length; })
      .sort(function (a, b) { return b.tocke - a.tocke || b.ujeme.length - a.ujeme.length; });
  }
  function namig(n) {
    if (n === 0) return ["samo izhodišče – izberi opažanja", "text-slate-400"];
    if (n === 1) return ["šibek namig", "text-amber-300"];
    if (n === 2) return ["zmeren namig", "text-sky-300"];
    return ["močnejši namig (še vedno ni dokaz)", "text-green-300"];
  }
  function ponovitve(hid) { return D.preizkusi.filter(function (x) { return x.hipoteza === hid; }); }

  function izrisiHipoteze() {
    var s = izbrano(), r = razvrsti(s), el = $("vz-hipoteze");
    if (!s.problem && !s.opazanja.length) { el.innerHTML = '<p class="text-sm text-slate-400">Izberi problem ali vsaj eno opažanje.</p>'; return; }
    var stO = s.opazanja.length, oblika = stO === 1 ? "opažanje" : stO === 2 ? "opažanji" : stO < 5 && stO > 2 ? "opažanja" : "opažanj";
    var opoz = stO < 2 ? '<p class="mb-3 rounded-lg border border-amber-800 bg-amber-950/30 px-3 py-2 text-sm text-amber-200">Podatkov je malo (' + stO + ' ' + oblika + '). Razvrstitev je zgolj usmeritev – najprej zberi podatke, ki jih navaja hipoteza.</p>' : "";
    el.innerHTML = opoz + r.slice(0, 5).map(function (x, i) {
      var h = x.h, nm = namig(x.ujeme.length), pon = ponovitve(h.id).length;
      return '<details class="mt-2 rounded-xl border border-slate-700 bg-slate-900/60 p-3"' + (i === 0 ? " open" : "") + '>' +
        '<summary class="cursor-pointer"><span class="font-bold">' + (i + 1) + '. ' + esc(h.naslov) + '</span> <span class="text-xs ' + nm[1] + '">· ' + nm[0] + '</span>' +
        (pon ? ' <span class="text-xs text-slate-400">· preizkušeno ' + pon + '×</span>' : "") + '</summary>' +
        '<p class="mt-2 text-sm"><b class="text-slate-300">Mehanizem:</b> ' + esc(h.mehanizem) + '</p>' +
        (x.ujeme.length ? '<p class="mt-1 text-xs text-slate-400">Ujema se z: ' + x.ujeme.map(function (o) { return esc(O[o]); }).join(" · ") + '</p>' : "") +
        '<p class="mt-2 text-sm font-bold text-slate-300">Druge možne razlage</p><ul class="ml-5 list-disc text-sm">' + h.alternativne.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + '</ul>' +
        '<p class="mt-2 text-sm font-bold text-slate-300">Manjkajoči podatki</p><ul class="ml-5 list-disc text-sm">' + h.podatki.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + '</ul>' +
        '<p class="mt-2 text-sm"><b class="text-slate-300">Preizkus:</b> ' + esc(h.preizkus) + '</p>' +
        '<p class="mt-1 text-sm"><b class="text-slate-300">Vaja:</b> <a class="text-sky-300 underline" href="' + esc(pot(h.vaja.href)) + '">' + esc(h.vaja.naslov) + ' →</a></p>' +
        '<p class="mt-1 text-sm"><b class="text-slate-300">Merilo:</b> ' + esc(h.merilo) + ' (' + (h.smer === "vec" ? "več je bolje" : "manj je bolje") + ')</p>' +
        '<p class="mt-1 text-sm"><b class="text-slate-300">Hipoteza ne drži, če:</b> ' + esc(h.neveljavna) + '</p>' +
        '<div class="mt-3 flex flex-wrap gap-2"><button type="button" data-ustvari="' + h.id + '" class="rounded-lg bg-sky-700 px-3 py-1.5 text-sm font-bold hover:bg-sky-600">Ustvari vajo za to hipotezo</button>' +
        '<button type="button" data-preizkusi="' + h.id + '" class="rounded-lg border border-emerald-700 px-3 py-1.5 text-sm font-bold text-emerald-300 hover:bg-emerald-950">Zapiši preizkus</button></div>' +
        '</details>';
    }).join("");
  }

  function odpriObrazec(hid, vaja) {
    izbrana = hid; izbranaVaja = vaja || HP[hid].vaja.naslov;
    var h = HP[hid];
    $("vz-obrazec").classList.remove("hidden");
    $("vz-o-naslov").textContent = h.naslov;
    $("vz-o-vaja").textContent = izbranaVaja;
    $("vz-o-merilo").textContent = h.merilo + " (" + (h.smer === "vec" ? "več je bolje" : "manj je bolje") + ")";
    $("vz-o-datum").value = new Date().toISOString().slice(0, 10);
    $("vz-obrazec").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function shrani() {
    var pred = parseFloat($("vz-o-pred").value), po = parseFloat($("vz-o-po").value);
    if (!izbrana || isNaN(pred) || isNaN(po)) { $("vz-o-napaka").textContent = "Vpiši merilo pred in po preizkusu."; return; }
    $("vz-o-napaka").textContent = "";
    var s = izbrano();
    D.preizkusi.push({ id: S.nid(), datum: $("vz-o-datum").value, ustvarjeno: new Date().toISOString(),
      problem: s.problem, problemNaslov: PP[s.problem] ? PP[s.problem].naslov : s.problem,
      hipoteza: izbrana, hipotezaNaslov: HP[izbrana] ? HP[izbrana].naslov : izbrana, merilo: HP[izbrana] ? HP[izbrana].merilo || "" : "", pritisk: s.pritisk,
      opazanja: s.opazanja.slice(), opazanjaBesedilo: s.opazanja.map(function (o) { return O[o] || o; }),
      kontekst: $("vz-o-kontekst").value.trim(), pred: pred, po: po, n: parseInt($("vz-o-n").value, 10) || 0,
      sklep: $("vz-o-sklep").value, vaja: izbranaVaja, opomba: $("vz-o-opomba").value.trim(),
      spremenljivka: $("vz-o-spremenljivka").value.trim(), enako: $("vz-o-enako").value.trim(), odlocitev: $("vz-o-odl").value });
    S.nastavi("vzroki", D);
    ["vz-o-pred", "vz-o-po", "vz-o-n", "vz-o-kontekst", "vz-o-opomba", "vz-o-spremenljivka", "vz-o-enako"].forEach(function (i) { $(i).value = ""; }); $("vz-o-odl").value = "";
    $("vz-obrazec").classList.add("hidden");
    izrisi();
  }
  function izboljsanje(x) { var h = HP[x.hipoteza]; return h && h.smer === "manj" ? x.pred - x.po : x.po - x.pred; }
  function sklepSkupine(v) {
    var bolje = v.filter(function (x) { return izboljsanje(x) > 0; }).length;
    var potrdi = v.filter(function (x) { return x.sklep === "potrjuje"; }).length;
    var zavrne = v.filter(function (x) { return x.sklep === "ne potrjuje"; }).length;
    var majhen = v.some(function (x) { return x.n && x.n < 10; });
    if (v.length < 3) return ["Premalo ponovitev za sklep (" + v.length + "/3). Ponovi preizkus v podobnih pogojih.", "text-amber-300"];
    if (zavrne >= 2 || bolje <= v.length / 3) return ["Hipoteza ne zdrži – preveri drugo razlago s seznama.", "text-red-300"];
    if (bolje === v.length && potrdi >= 2) return ["Hipoteza zdrži več preizkusov. Preveri še na tekmi" + (majhen ? " – nekateri vzorci so majhni (pod 10)." : "."), "text-green-300"];
    return ["Rezultati so mešani – zabeleži pogoje (nasprotnik, pritisk) in ponovi.", "text-sky-300"];
  }
  function izrisiPreizkuse() {
    var el = $("vz-preizkusi");
    if (!D.preizkusi.length) { el.innerHTML = '<p class="text-sm text-slate-400">Še ni zapisanih preizkusov.</p>'; return; }
    var skupine = {}; D.preizkusi.forEach(function (x) { (skupine[x.hipoteza] = skupine[x.hipoteza] || []).push(x); });
    el.innerHTML = Object.keys(skupine).map(function (hid) {
      var v = skupine[hid].slice().sort(function (a, b) { return a.datum < b.datum ? -1 : 1; }), h = HP[hid] || { naslov: (v[0] && v[0].hipotezaNaslov) || hid, merilo: (v[0] && v[0].merilo) || "" }, sk = sklepSkupine(v);
      return '<section class="mt-3 rounded-xl border border-slate-700 bg-slate-900/60 p-3 sm:p-4"><p class="font-bold">' + esc(h.naslov) + '</p>' +
        '<p class="mt-1 text-xs text-slate-400">' + esc(h.merilo || "") + '</p>' +
        v.map(function (x) {
          var d = izboljsanje(x), op = x.opazanjaBesedilo || (x.opazanja || []).map(function (o) { return O[o] || o; });
          return '<article class="mt-3 rounded-lg border border-slate-700/80 bg-slate-950/60 p-3 text-sm">' +
            '<div class="flex flex-wrap items-center justify-between gap-2"><b>' + esc(x.datum.split("-").reverse().join(". ")) + '</b><span class="text-xs text-slate-400">' + esc(x.pritisk || "pritisk ni naveden") + '</span></div>' +
            '<div class="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">' +
              '<div><span class="block text-xs text-slate-400">Pred → po</span><b>' + x.pred + ' → ' + x.po + '</b> <span class="' + (d > 0 ? "text-green-300" : d < 0 ? "text-red-300" : "text-slate-400") + '">(' + (d > 0 ? "bolje" : d < 0 ? "slabše" : "enako") + ')</span></div>' +
              '<div><span class="block text-xs text-slate-400">Velikost vzorca</span><b>' + (x.n || "–") + '</b></div>' +
              '<div class="col-span-2 sm:col-span-1"><span class="block text-xs text-slate-400">Sklep trenerja</span><b>' + esc(x.sklep || "še ni določen") + '</b></div></div>' +
            (op.length ? '<div class="mt-2"><span class="block text-xs text-slate-400">Opažanja ob preizkusu</span><ul class="mt-1 list-disc pl-5">' + op.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join("") + '</ul></div>'
              : '<p class="mt-2 text-xs text-amber-300">Pri starejšem zapisu opažanja niso bila shranjena ločeno.</p>') +
            '<p class="mt-2 text-xs text-slate-400">' + esc([x.vaja, x.spremenljivka && "spremenjeno: " + x.spremenljivka, x.enako && "enako: " + x.enako, x.odlocitev && "odločitev: " + x.odlocitev, x.kontekst, x.opomba].filter(Boolean).join(" · ") || "Dodatni pogoji niso vneseni") + '</p>' +
            '<div class="mt-2 flex justify-end"><button type="button" data-brisi="' + x.id + '" class="min-h-9 px-2 text-xs text-red-300 hover:underline">Izbriši zapis</button></div>' +
          '</article>';
        }).join("") +
        '<p class="mt-3 text-sm ' + sk[1] + '">' + esc(sk[0]) + '</p></section>';
    }).join("");
  }
  // Lastne hipoteze trenerja: shranjene v "vzroki" (D.lastne), v HP z oznako l-…
  function vpisiLastne() {
    (D.lastne || []).forEach(function (l) {
      HP[l.id] = { id: l.id, naslov: l.naslov, mehanizem: l.mehanizem, alternativne: [], podatki: [], neveljavna: l.neveljavna, merilo: l.merilo, smer: l.smer, vaja: { naslov: "lastna vaja", href: "#" }, lastna: true };
    });
  }
  function izrisiLastne() {
    var L = D.lastne || [], el = $("vz-lastne");
    if (!L.length) { el.innerHTML = ""; return; }
    el.innerHTML = '<p class="text-sm font-bold text-violet-200">Tvoje hipoteze</p>' + L.map(function (l) {
      var pon = ponovitve(l.id).length;
      return '<div class="mt-2 rounded-xl border border-violet-800 bg-slate-900/60 p-3 text-sm"><p class="font-bold">' + esc(l.naslov) + (pon ? ' <span class="text-xs font-normal text-slate-400">· preizkušeno ' + pon + '×</span>' : "") + '</p>' +
        (l.mehanizem ? '<p class="mt-1"><b class="text-slate-300">Mehanizem:</b> ' + esc(l.mehanizem) + '</p>' : "") +
        (l.dokazi ? '<p class="mt-1"><b class="text-slate-300">Dokazi:</b> ' + esc(l.dokazi) + '</p>' : "") +
        '<p class="mt-1"><b class="text-slate-300">Ne drži, če:</b> ' + esc(l.neveljavna) + '</p>' +
        '<p class="mt-1"><b class="text-slate-300">Merilo:</b> ' + esc(l.merilo) + ' (' + (l.smer === "vec" ? "več je bolje" : "manj je bolje") + ')</p>' +
        '<div class="mt-2 flex gap-3"><button type="button" data-preizkusi="' + l.id + '" class="rounded-lg border border-emerald-700 px-3 py-1 text-sm font-bold text-emerald-300">Zapiši preizkus</button>' +
        '<button type="button" data-brisi-l="' + l.id + '" class="text-xs text-red-300 hover:underline">izbriši</button></div></div>';
    }).join("");
  }
  function shraniLastno() {
    var n = $("vz-l-naslov").value.trim(), ne = $("vz-l-ne").value.trim(), m = $("vz-l-merilo").value.trim();
    if (!n || !ne || !m) { $("vz-l-napaka").textContent = "Vpiši vzrok, kdaj ne drži in merilo."; return; }
    $("vz-l-napaka").textContent = "";
    D.lastne = D.lastne || [];
    D.lastne.push({ id: "l-" + S.nid(), naslov: n, mehanizem: $("vz-l-meh").value.trim(), dokazi: $("vz-l-dokazi").value.trim(), neveljavna: ne, merilo: m, smer: $("vz-l-smer").value, problem: $("vz-problem").value, datum: new Date().toISOString().slice(0, 10) });
    S.nastavi("vzroki", D);
    ["vz-l-naslov", "vz-l-meh", "vz-l-dokazi", "vz-l-ne", "vz-l-merilo"].forEach(function (i) { $(i).value = ""; });
    $("vz-l").open = false; izrisi();
  }
  $("vz-l-shrani").addEventListener("click", shraniLastno);
  // Učni krog: števci iz preizkusov in razvojnih zapisov.
  var RZ = null;
  function izrisiKrog() {
    var sk = {}; D.preizkusi.forEach(function (x) { (sk[x.hipoteza] = sk[x.hipoteza] || []).push(x); });
    var hip = 0, zdrzi = 0;
    Object.keys(sk).forEach(function (k) { var c = sklepSkupine(sk[k])[1]; if (c === "text-green-300") zdrzi++; else if (c !== "text-red-300") hip++; });
    $("k-hip").textContent = hip; $("k-pre").textContent = D.preizkusi.length; $("k-zdrzi").textContent = zdrzi;
    var z = (RZ && RZ.seznam) || [];
    $("k-razvoj").textContent = RZ ? z.filter(function (x) { return !x.stanje; }).length : "–";
    $("k-ocene").textContent = RZ ? z.filter(function (x) { return x.stanje; }).length : "–";
  }
  S.nalozi("razvoj-zapisi").then(function (r) { RZ = r || { seznam: [] }; izrisiKrog(); });
  S.naSpremembo("razvoj-zapisi", function () { RZ = S.dobi("razvoj-zapisi") || RZ; izrisiKrog(); });
  function izrisi() { vpisiLastne(); izrisiHipoteze(); izrisiLastne(); izrisiPreizkuse(); izrisiKrog(); }

  // ─── Generator: vajo sestavi iz oblike, hipoteze in okoliščin. ───
  var OB = {}; JSON.parse(koren.dataset.oblike).forEach(function (o) { OB[o.id] = o; });
  var GR = JSON.parse(koren.dataset.gradniki), RV = JSON.parse(koren.dataset.ravni), PRP = JSON.parse(koren.dataset.pritiskp);
  var gen = { hid: null, razl: 0, vaja: null };
  function sodo(x) { return Math.max(10, Math.round(x / 2) * 2); }
  function sestavi(hid, razl) {
    var g = GR[hid], o = OB[g.oblika], h = HP[hid];
    var N = Math.max(4, parseInt($("vz-g-igralci").value, 10) || 16), G = Math.max(0, parseInt($("vz-g-vratarji").value, 10) || 0);
    var T = Math.max(8, parseInt($("vz-g-cas").value, 10) || 20), rv = $("vz-g-raven").value, pt = $("vz-pritisk").value;
    var a = o.jedro.A, b = o.jedro.B, n = o.jedro.N, opombe = [];
    var manjka = a + b + n - N;
    while (manjka > 0 && n > 0) { n--; manjka--; }
    while (manjka > 0 && b > 2) { b--; manjka--; }
    while (manjka > 0 && a > 3) { a--; manjka--; }
    if (a + b + n < o.jedro.A + o.jedro.B + o.jedro.N) opombe.push("Premalo igralcev za osnovno obliko: " + a + " proti " + b + (n ? " + " + n + " nevtralci" : "") + " (lažje za napad).");
    var jedro = a + b + n, polja = Math.max(1, Math.floor(N / jedro)), ostanek = N - polja * jedro;
    var pari = 0;
    while (ostanek >= 2 * polja && pari < 2 && a < o.A.length && b < o.B.length) { a++; b++; pari++; ostanek -= 2 * polja; }
    if (o.dodajN && ostanek >= polja && n < o.N.length && n <= o.jedro.N) { n++; ostanek -= polja; }
    if (rv === "C" && o.id === "izhod" && ostanek >= polja) { b++; ostanek -= polja; opombe.push("Raven C: četrti branilec v pritisku."); }
    var gk = o.jedro.GK, gkPotreba = gk * polja;
    if (gkPotreba > G) opombe.push("Vratarjev je premalo: na " + (gkPotreba - G) + " polju namesto vratarja mali gol (3 m).");
    if (G > gkPotreba) opombe.push((G - gkPotreba) + " vratar(ji) brez vloge v vaji: izmenjava v vratih po vsaki seriji ali delo s trenerjem vratarjev.");
    var faktor = Math.sqrt((a + b + n) / (o.jedro.A + o.jedro.B + o.jedro.N)) * (o.obramba ? 2 - RV[rv].faktor : RV[rv].faktor);
    var L = o.dolzina * faktor, W = o.sirina * faktor;
    if (pt === "nizek blok" && !o.obramba) L *= 0.9;
    L = sodo(L); W = sodo(W);
    var w = o.delo, serij = Math.max(1, Math.floor((T + 1) / (w + 1)));
    var tocke = g.tocke[razl % g.tocke.length];
    var naslov = o.ime + " – " + g.fokus + " (raven " + rv + ")";
    var org = polja + (polja === 1 ? " polje " : polja === 2 ? " polji " : " polja ") + L + " × " + W + " m · na polju " + a + " proti " + b + (n ? " + " + n + (n === 1 ? " nevtralec" : " nevtralci") : "") + (gk ? " + vratar" : "") +
      (ostanek > 0 && ostanek <= 3 ? " · " + ostanek + " v menjavi (menjava ob vsakem odmoru)" : "");
    if (ostanek > 3) opombe.push("Postaja ob strani za " + ostanek + " igralcev: ponavljajo uvodni del vaje brez branilcev (" + g.fokus + "); skupine se zamenjajo po vsaki seriji.");
    var pravila = [o.igra].concat(g.pravila, [o.obramba ? RV[rv].obramba : RV[rv].pravilo, (o.obramba ? PRP[pt].obramba : PRP[pt].napad)]);
    var potek = [
      "Uvod (prva minuta, polovična hitrost): " + g.uvod,
      "Igra: " + serij + " × " + w + "′ (odmor 1′). Trener ustavi samo, ko se ključni trenutek ponovi napačno – vprašaj, ne razlagaj.",
      "Tekmovanje: " + tocke,
      "Merilo: pomočnik v zadnji seriji šteje – " + h.merilo + ".",
    ];
    // Diagram (m)
    function pt2(t) { return { x: Math.round(t[0] * L * 10) / 10, y: Math.round(t[1] * W * 10) / 10 }; }
    var ig = [], sez = { A: o.A.slice(0, a), B: o.B.slice(0, b), N: o.N.slice(0, n), GK: G >= 1 ? o.GK.slice(0, gk) : [] };
    ["A", "B", "N", "GK"].forEach(function (e) { sez[e].forEach(function (t) { var p = pt2(t); p.ekipa = e; p.oznaka = t[2] || ""; ig.push(p); }); });
    function konec(r) { if (typeof r[0] === "string") { var t = sez[r[0]][r[1]]; return t ? pt2(t) : null; } return pt2(r); }
    var pus = (o.puscice || []).map(function (p) { var od = konec(p.od), d = konec(p.do); return od && d ? { od: od, do: d, vrsta: p.vrsta, oznaka: p.oznaka } : null; }).filter(Boolean);
    var goli = (o.goli || []).map(function (gl) { return { x: gl.x * L, y: gl.y * W, velikost: Math.min(gl.v, W * 0.4), navpicen: gl.navpicen }; });
    var cone = (o.cone || []).map(function (c) { return { x: c.x * L, y: c.y * W, s: c.s * L, v: c.v * W, oznaka: c.oznaka, poudarjena: c.poudarjena }; });
    var zoga = pus.length ? pus[0].od : null;
    return { hid: hid, naslov: naslov, cilj: g.fokus.charAt(0).toUpperCase() + g.fokus.slice(1) + " – preverja hipotezo »" + h.naslov + "«.", org: org, cas: T, serij: serij, delo: w, pravila: pravila, tocke: tocke, potek: potek, klic: g.klic, napaka: g.napaka, tezje: g.tezje, lazje: g.lazje, merilo: h.merilo, opombe: opombe,
      diagram: { naslov: naslov, sirina: L, visina: W, igralci: ig, puscice: pus, goli: goli, cone: cone, zoge: zoga ? [{ x: zoga.x + 0.8, y: zoga.y + 0.8 }] : [] } };
  }
  var BARVE = { A: "#3b82f6", B: "#ef4444", N: "#9ca3af", GK: "#facc15" };
  function svg(d) {
    var k = Math.max(d.sirina, d.visina) / 30, r = 0.85 * k, rob = 2 * k, cr = 0.12 * k, id = "gen" + Math.random().toString(36).slice(2, 6);
    var s = '<svg viewBox="' + (-rob) + " " + (-rob) + " " + (d.sirina + 2 * rob) + " " + (d.visina + 2 * rob) + '" class="h-auto w-full" role="img" aria-label="' + esc(d.naslov) + '">' +
      '<defs><marker id="' + id + 'p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="white"/></marker>' +
      '<marker id="' + id + 't" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#fde68a"/></marker></defs>' +
      '<rect x="' + (-rob) + '" y="' + (-rob) + '" width="' + (d.sirina + 2 * rob) + '" height="' + (d.visina + 2 * rob) + '" fill="#14532d"/>' +
      '<rect x="0" y="0" width="' + d.sirina + '" height="' + d.visina + '" fill="#166534" stroke="white" stroke-width="' + cr + '"/>';
    d.cone.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.s + '" height="' + c.v + '" fill="' + (c.poudarjena ? "rgba(250,204,21,0.12)" : "rgba(255,255,255,0.04)") + '" stroke="' + (c.poudarjena ? "#facc15" : "rgba(255,255,255,0.6)") + '" stroke-width="' + cr + '" stroke-dasharray="' + 0.6 * k + " " + 0.4 * k + '"/>';
      if (c.oznaka) s += '<text x="' + (c.x + 0.4 * k) + '" y="' + (c.y + 1.1 * k) + '" font-size="' + 0.8 * k + '" fill="rgba(255,255,255,0.85)">' + esc(c.oznaka) + "</text>";
    });
    d.goli.forEach(function (g) {
      s += g.navpicen ? '<rect x="' + (g.x - 0.4 * k) + '" y="' + (g.y - g.velikost / 2) + '" width="' + 0.8 * k + '" height="' + g.velikost + '" fill="white"/>'
        : '<rect x="' + (g.x - g.velikost / 2) + '" y="' + (g.y - 0.4 * k) + '" width="' + g.velikost + '" height="' + 0.8 * k + '" fill="white"/>';
    });
    d.puscice.forEach(function (p) {
      var tek = p.vrsta !== "podaja";
      s += '<line x1="' + p.od.x + '" y1="' + p.od.y + '" x2="' + p.do.x + '" y2="' + p.do.y + '" stroke="' + (tek ? "#fde68a" : "white") + '" stroke-width="' + cr * 1.5 + '"' +
        (p.vrsta === "tek" ? ' stroke-dasharray="' + 0.5 * k + " " + 0.35 * k + '"' : p.vrsta === "vodenje" ? ' stroke-dasharray="' + 0.15 * k + " " + 0.25 * k + '"' : "") + ' marker-end="url(#' + id + (tek ? "t" : "p") + ')"/>';
      if (p.oznaka) s += '<text x="' + (p.od.x + p.do.x) / 2 + '" y="' + ((p.od.y + p.do.y) / 2 - 0.5 * k) + '" font-size="' + 0.75 * k + '" fill="white" stroke="#14532d" stroke-width="' + 0.25 * k + '" paint-order="stroke" text-anchor="middle">' + esc(p.oznaka) + "</text>";
    });
    d.igralci.forEach(function (i) {
      s += '<circle cx="' + i.x + '" cy="' + i.y + '" r="' + r + '" fill="' + BARVE[i.ekipa] + '" stroke="white" stroke-width="' + cr + '"/>';
      if (i.oznaka) s += '<text x="' + i.x + '" y="' + (i.y + 0.3 * k) + '" font-size="' + 0.8 * k + '" font-weight="bold" text-anchor="middle" fill="' + (i.ekipa === "GK" || i.ekipa === "N" ? "#111827" : "white") + '">' + esc(i.oznaka) + "</text>";
    });
    d.zoge.forEach(function (z) { s += '<circle cx="' + z.x + '" cy="' + z.y + '" r="' + 0.4 * k + '" fill="white" stroke="#111827" stroke-width="' + cr + '"/>'; });
    s += '<text x="' + d.sirina + '" y="' + (d.visina + 1.5 * k) + '" font-size="' + 0.8 * k + '" fill="rgba(255,255,255,0.7)" text-anchor="end">' + d.sirina + " × " + d.visina + " m</text></svg>";
    return s;
  }
  function besedilo(v) {
    return [v.naslov, "Cilj: " + v.cilj, "Organizacija: " + v.org + " · " + v.serij + " × " + v.delo + "′",
      "Pravila:", v.pravila.map(function (p) { return "– " + p; }).join("\n"), "Potek:", v.potek.map(function (p, i) { return (i + 1) + ". " + p; }).join("\n"),
      "Klic: " + v.klic, "Napaka: " + v.napaka[0] + " → " + v.napaka[1], "Težje: " + v.tezje, "Lažje: " + v.lazje].join("\n");
  }
  function izrisiGen() {
    if (!gen.hid) return;
    var v = sestavi(gen.hid, gen.razl); gen.vaja = v;
    var li = function (a) { return a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); };
    $("vz-g-izhod").innerHTML =
      '<p class="text-xs font-bold uppercase tracking-wide text-emerald-300">Ustvarjena vaja · različica ' + (gen.razl % 2 + 1) + '</p>' +
      '<h3 class="mt-1 text-xl font-bold">' + esc(v.naslov) + '</h3>' +
      '<p class="mt-1 text-sm text-slate-300">' + esc(v.org) + ' · ' + v.serij + ' × ' + v.delo + '′ (' + v.cas + ' min)</p>' +
      (v.opombe.length ? '<ul class="mt-2 ml-5 list-disc text-sm text-amber-200">' + li(v.opombe) + '</ul>' : "") +
      '<div class="mt-3 grid gap-4 md:grid-cols-2"><figure class="rounded-xl border border-slate-700 bg-slate-900 p-3">' + svg(v.diagram) +
      '<figcaption class="mt-2 flex flex-wrap gap-x-3 text-xs text-slate-400"><span><span style="color:#3b82f6">●</span> mi</span><span><span style="color:#ef4444">●</span> nasprotnik</span><span><span style="color:#9ca3af">●</span> nevtralec</span><span>━▶ podaja</span><span class="text-amber-200">╍▶ tek</span></figcaption></figure>' +
      '<div class="text-sm"><p><b class="text-slate-300">Cilj:</b> ' + esc(v.cilj) + '</p>' +
      '<p class="mt-2 font-bold text-slate-300">Pravila</p><ul class="ml-5 list-disc">' + li(v.pravila) + '</ul>' +
      '<p class="mt-2 font-bold text-slate-300">Potek</p><ol class="ml-5 list-decimal">' + li(v.potek) + '</ol></div></div>' +
      '<div class="mt-3 grid gap-2 text-sm sm:grid-cols-2"><p><b class="text-slate-300">Klic:</b> ' + esc(v.klic) + '</p>' +
      '<p><b class="text-slate-300">Napaka → popravek:</b> ' + esc(v.napaka[0]) + ' → ' + esc(v.napaka[1]) + '</p>' +
      '<p><b class="text-slate-300">Težje:</b> ' + esc(v.tezje) + '</p><p><b class="text-slate-300">Lažje:</b> ' + esc(v.lazje) + '</p></div>' +
      '<div class="mt-3 flex flex-wrap gap-2">' +
      '<button type="button" data-gen="razl" class="rounded-lg border border-slate-600 px-3 py-1.5 text-sm">Druga različica</button>' +
      '<button type="button" data-gen="kopiraj" class="rounded-lg border border-slate-600 px-3 py-1.5 text-sm">Kopiraj besedilo</button>' +
      '<button type="button" data-gen="osnutek" class="rounded-lg border border-emerald-700 px-3 py-1.5 text-sm font-bold text-emerald-300">Prenos v trening (osnutek)</button>' +
      '<button type="button" data-gen="preizkus" class="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-bold hover:bg-emerald-600">Zapiši preizkus s to vajo</button>' +
      '<span data-gen-sporocilo class="self-center text-xs text-slate-400"></span></div>';
  }
  function odpriGen(hid) {
    gen.hid = hid; gen.razl = 0;
    $("vz-gen").classList.remove("hidden");
    $("vz-g-hipoteza").textContent = HP[hid].naslov;
    izrisiGen();
    $("vz-gen").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("vz-gen").addEventListener("change", izrisiGen);
  $("vz-gen").addEventListener("click", function (e) {
    var b = e.target.closest("[data-gen]"); if (!b || !gen.vaja) return;
    if (b.dataset.gen === "razl") { gen.razl++; izrisiGen(); }
    else if (b.dataset.gen === "kopiraj") {
      var t = besedilo(gen.vaja), sp = $("vz-gen").querySelector("[data-gen-sporocilo]");
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { sp.textContent = "Kopirano."; }, function () { sp.textContent = "Kopiranje ni uspelo – označi besedilo ročno."; });
    } else if (b.dataset.gen === "preizkus") { odpriObrazec(gen.hid, gen.vaja.naslov); }
    else if (b.dataset.gen === "osnutek") { $("vz-g-osnutek").classList.remove("hidden"); if (!$("vz-g-datum").value) $("vz-g-datum").value = new Date(Date.now() + 864e5).toISOString().slice(0, 10); $("vz-g-besedilo").value = osnutek(); $("vz-g-osnutek").scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  // Most tekma → trening: osnutek iz problema, opažanj, hipoteze in ustvarjene vaje.
  function osnutek() {
    var s = izbrano(), h = HP[gen.hid], v = gen.vaja, pr = PP[s.problem];
    var ops = s.opazanja.map(function (o) { return "– " + (O[o] || o); });
    var dat = $("vz-g-datum").value, dd = dat ? dat.split("-").reverse().join(". ") : "še določi";
    return ["PRENOS V TRENING – osnutek (" + dd + ")", "",
      "1. OPAŽANJE",
      "Vir: " + $("vz-vir").value + (val("vz-dogodek") ? " · " + val("vz-dogodek") : "") + (val("vz-obdobje") ? " · " + val("vz-obdobje") : ""),
      "Problem: " + (pr ? pr.faza + ": " + pr.naslov : "ni izbran"), "Nasprotnik: " + s.pritisk,
      ops.length ? "Videno:\n" + ops.join("\n") : "Videno: dopolni (kaj se je ponavljalo, kolikokrat)", "",
      "2. HIPOTEZA (ena izmed več – ne dokaz)", h.naslov, "Mehanizem: " + h.mehanizem,
      "Druge razlage: " + (h.alternativne || []).join(" "), "Ne velja, če: " + h.neveljavna, "",
      "3. VAJA ZA TRENING", besedilo(v), "",
      "4. PREIZKUS", "Kaj spremenimo: dopolni (ena spremenljivka)", "Kaj ostane enako: prostor, število igralcev, pritisk",
      "Merilo: " + h.merilo + " (" + (h.smer === "vec" ? "več je bolje" : "manj je bolje") + ") – zapiši pred in po.", "",
      "5. PRENOS NA TEKMO", "Na naslednji tekmi štej isto merilo; sklep šele po 3 ponovitvah.", "",
      "Osnutek je sestavljen po pravilih metodike. Trener ga preveri in prilagodi (igralci, prostor, obremenitev)."].join("\n");
  }
  function val(id) { return $(id).value.trim(); }
  $("vz-g-datum").addEventListener("change", function (e) { e.stopPropagation(); $("vz-g-besedilo").value = osnutek(); });
  $("vz-g-besedilo").addEventListener("change", function (e) { e.stopPropagation(); });
  $("vz-g-osnutek").addEventListener("click", function (e) {
    var b = e.target.closest("[data-osn]"); if (!b) return;
    var t = $("vz-g-besedilo").value, sp = $("vz-g-osnutek").querySelector("[data-osn-sporocilo]");
    if (b.dataset.osn === "kopiraj") (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { sp.textContent = "Kopirano."; }, function () { sp.textContent = "Kopiranje ni uspelo – označi besedilo ročno."; });
    else S.prenesi("prenos-v-trening-" + ($("vz-g-datum").value || "osnutek") + ".txt", t).then(function (m) { sp.textContent = m; });
  });
  $("vz-g-zapri").addEventListener("click", function () { $("vz-gen").classList.add("hidden"); gen.hid = null; });

  koren.addEventListener("change", function (e) { if (e.target.closest("[data-vhod]")) { izrisiHipoteze(); izrisiGen(); } });
  koren.addEventListener("click", function (e) {
    var u = e.target.closest("[data-ustvari]"); if (u) { odpriGen(u.dataset.ustvari); return; }
    var b = e.target.closest("[data-preizkusi]"); if (b) { odpriObrazec(b.dataset.preizkusi); return; }
    var bl = e.target.closest("[data-brisi-l]");
    if (bl) { if (ponovitve(bl.dataset.brisiL).length && !confirm("Hipoteza ima zapisane preizkuse – vseeno izbrišem hipotezo (preizkusi ostanejo)?")) return; if (!confirm("Izbrišem to hipotezo?")) return; D.lastne = (D.lastne || []).filter(function (x) { return x.id !== bl.dataset.brisiL; }); S.nastavi("vzroki", D); izrisi(); return; }
    var d = e.target.closest("[data-brisi]");
    if (d && confirm("Izbrišem ta preizkus?")) { D.preizkusi = D.preizkusi.filter(function (x) { return x.id !== d.dataset.brisi; }); S.nastavi("vzroki", D); izrisi(); }
  });
  $("vz-o-shrani").addEventListener("click", shrani);
  $("vz-o-preklici").addEventListener("click", function () { $("vz-obrazec").classList.add("hidden"); });
  S.nalozi("vzroki").then(function (d) { if (d && Array.isArray(d.preizkusi)) D = d; izrisi(); });
  S.naSpremembo("vzroki", function () { var d = S.dobi("vzroki"); if (d && Array.isArray(d.preizkusi)) { D = d; izrisi(); } });
})();
`;
