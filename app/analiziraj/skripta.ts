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
  var izbrana = null;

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
    var opoz = s.opazanja.length < 2 ? '<p class="mb-3 rounded-lg border border-amber-800 bg-amber-950/30 px-3 py-2 text-sm text-amber-200">Podatkov je malo (' + s.opazanja.length + ' opažanje). Razvrstitev je zgolj usmeritev – najprej zberi podatke, ki jih navaja hipoteza.</p>' : "";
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
        '<button type="button" data-preizkusi="' + h.id + '" class="mt-3 rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-bold hover:bg-emerald-600">Zapiši preizkus te hipoteze</button>' +
        '</details>';
    }).join("");
  }

  function odpriObrazec(hid) {
    izbrana = hid;
    var h = HP[hid];
    $("vz-obrazec").classList.remove("hidden");
    $("vz-o-naslov").textContent = h.naslov;
    $("vz-o-merilo").textContent = h.merilo + " (" + (h.smer === "vec" ? "več je bolje" : "manj je bolje") + ")";
    $("vz-o-datum").value = new Date().toISOString().slice(0, 10);
    $("vz-obrazec").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function shrani() {
    var pred = parseFloat($("vz-o-pred").value), po = parseFloat($("vz-o-po").value);
    if (!izbrana || isNaN(pred) || isNaN(po)) { $("vz-o-napaka").textContent = "Vpiši merilo pred in po preizkusu."; return; }
    $("vz-o-napaka").textContent = "";
    var s = izbrano();
    D.preizkusi.push({ id: S.nid(), datum: $("vz-o-datum").value, problem: s.problem, hipoteza: izbrana, pritisk: s.pritisk,
      kontekst: $("vz-o-kontekst").value.trim(), pred: pred, po: po, n: parseInt($("vz-o-n").value, 10) || 0,
      sklep: $("vz-o-sklep").value, opomba: $("vz-o-opomba").value.trim() });
    S.nastavi("vzroki", D);
    ["vz-o-pred", "vz-o-po", "vz-o-n", "vz-o-kontekst", "vz-o-opomba"].forEach(function (i) { $(i).value = ""; });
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
      var v = skupine[hid].slice().sort(function (a, b) { return a.datum < b.datum ? -1 : 1; }), h = HP[hid] || { naslov: hid, merilo: "" }, sk = sklepSkupine(v);
      return '<div class="mt-3 rounded-xl border border-slate-700 bg-slate-900/60 p-3"><p class="font-bold">' + esc(h.naslov) + '</p>' +
        '<p class="text-xs text-slate-400">' + esc(h.merilo) + '</p>' +
        '<div class="mt-2 overflow-x-auto"><table class="w-full text-sm"><thead><tr class="text-left text-slate-400"><th class="pr-3">Datum</th><th class="pr-3">Pritisk</th><th class="pr-3">Pred → po</th><th class="pr-3">Vzorec</th><th class="pr-3">Sklep trenerja</th><th class="pr-3">Pogoji</th><th></th></tr></thead><tbody>' +
        v.map(function (x) {
          var d = izboljsanje(x);
          return '<tr class="border-t border-slate-800"><td class="pr-3">' + esc(x.datum.split("-").reverse().join(". ")) + '</td><td class="pr-3">' + esc(x.pritisk) + '</td>' +
            '<td class="pr-3">' + x.pred + ' → ' + x.po + ' <span class="' + (d > 0 ? "text-green-300" : d < 0 ? "text-red-300" : "text-slate-400") + '">(' + (d > 0 ? "bolje" : d < 0 ? "slabše" : "enako") + ')</span></td>' +
            '<td class="pr-3">' + (x.n || "–") + '</td><td class="pr-3">' + esc(x.sklep) + '</td><td class="pr-3 text-xs">' + esc([x.kontekst, x.opomba].filter(Boolean).join(" · ")) + '</td>' +
            '<td><button type="button" data-brisi="' + x.id + '" class="text-xs text-red-300 hover:underline">briši</button></td></tr>';
        }).join("") + '</tbody></table></div>' +
        '<p class="mt-2 text-sm ' + sk[1] + '">' + esc(sk[0]) + '</p></div>';
    }).join("");
  }
  function izrisi() { izrisiHipoteze(); izrisiPreizkuse(); }

  koren.addEventListener("change", function (e) { if (e.target.closest("[data-vhod]")) izrisiHipoteze(); });
  koren.addEventListener("click", function (e) {
    var b = e.target.closest("[data-preizkusi]"); if (b) { odpriObrazec(b.dataset.preizkusi); return; }
    var d = e.target.closest("[data-brisi]");
    if (d && confirm("Izbrišem ta preizkus?")) { D.preizkusi = D.preizkusi.filter(function (x) { return x.id !== d.dataset.brisi; }); S.nastavi("vzroki", D); izrisi(); }
  });
  $("vz-o-shrani").addEventListener("click", shrani);
  $("vz-o-preklici").addEventListener("click", function () { $("vz-obrazec").classList.add("hidden"); });
  S.nalozi("vzroki").then(function (d) { if (d && Array.isArray(d.preizkusi)) D = d; izrisi(); });
  S.naSpremembo("vzroki", function () { var d = S.dobi("vzroki"); if (d && Array.isArray(d.preizkusi)) { D = d; izrisi(); } });
})();
`;
