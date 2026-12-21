// Vanilla JS: razvojni karton igralca (lestvica 1–5, kazalniki po primarni poziciji).
// Igralec samo s številko (brez imen); kartoni v zasebni shrambi (ključ "razvojni-kartoni").
export const skriptaKarton = String.raw`
(function () {
  var koren = document.getElementById("rb-karton");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var POZ = JSON.parse(koren.dataset.pozicije), S = window.U15Shramba, KLJ = "razvojni-kartoni", seznam = [];
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var st = $("rbk-st"), prim = $("rbk-prim"), sek = $("rbk-sek"), ocene = $("rbk-ocene"), kont = $("rbk-kontekst"), stanje = $("rbk-stanje");
  st.addEventListener("input", function () { st.value = st.value.replace(/\D/g, "").slice(0, 2); });
  function kazalniki() { return (POZ[prim.value] || { kazalniki: [] }).kazalniki; }
  function izrisiOcene(vr) {
    vr = vr || {};
    ocene.innerHTML = kazalniki().map(function (k, i) {
      var v = vr[k[0]] || 3;
      return '<label class="rbk-vrsta"><span><b>' + esc(k[0]) + '</b><small>' + esc(k[1]) + '</small></span>' +
        '<input type="range" min="1" max="5" step="1" value="' + v + '" data-k="' + esc(k[0]) + '" aria-label="' + esc(k[0]) + '"><output>' + v + '/5</output></label>';
    }).join("");
    povp();
  }
  function zberi() { var o = {}; ocene.querySelectorAll("input[type=range]").forEach(function (x) { o[x.dataset.k] = +x.value; }); return o; }
  function povp() {
    var o = zberi(), v = Object.keys(o).map(function (k) { return o[k]; });
    $("rbk-povp").textContent = v.length ? (Math.round(100 * v.reduce(function (a, b) { return a + b; }, 0) / v.length) / 100).toFixed(2) + "/5" : "–";
  }
  ocene.addEventListener("input", function (e) { if (e.target.type === "range") { e.target.nextElementSibling.textContent = e.target.value + "/5"; povp(); } });
  prim.addEventListener("change", function () { izrisiOcene(); });
  function besedilo(k) {
    var o = k.ocene, kl = Object.keys(o);
    return "NK Ljubljana U-15 – razvojni karton\nIgralec št. " + k.st + " · " + k.datum + "\nPrimarna pozicija: " + k.prim + (k.sek ? " · sekundarna: " + k.sek : "") + "\n" +
      kl.map(function (x) { return "- " + x + ": " + o[x] + "/5"; }).join("\n") +
      "\nPovprečje: " + (kl.reduce(function (a, x) { return a + o[x]; }, 0) / (kl.length || 1)).toFixed(2) + "/5" + (k.kontekst ? "\nKontekst: " + k.kontekst : "") +
      "\nLestvica: 1 = potrebuje veliko podpore · 3 = ustrezno za razvojno stopnjo · 5 = zelo dobro v opazovanih situacijah.";
  }
  function trenutni() {
    if (!st.value) { stanje.textContent = "Vpiši številko igralca (samo številka)."; return null; }
    return { st: st.value, prim: prim.value, sek: sek.value, ocene: zberi(), kontekst: kont.value.trim(), datum: new Date().toISOString().slice(0, 10) };
  }
  function izrisiSeznam() {
    var el = $("rbk-seznam");
    if (!seznam.length) { el.innerHTML = '<p class="text-xs text-slate-500">Še ni shranjenih kartonov.</p>'; return; }
    var zadnji = {}; seznam.forEach(function (k) { zadnji[k.st] = k; });
    el.innerHTML = Object.keys(zadnji).sort(function (a, b) { return a - b; }).map(function (n) {
      var k = zadnji[n], v = Object.keys(k.ocene).map(function (x) { return k.ocene[x]; }), p = v.reduce(function (a, b) { return a + b; }, 0) / (v.length || 1);
      var vsi = seznam.filter(function (x) { return x.st === n; }).length;
      return '<button type="button" class="rbk-kartica" data-st="' + esc(n) + '"><b>št. ' + esc(n) + '</b> · ' + esc(k.prim) + ' · ' + p.toFixed(2) + '/5<small>' + esc(k.datum) + (vsi > 1 ? " · " + vsi + " ocen" : "") + '</small></button>';
    }).join("");
  }
  $("rbk-seznam").addEventListener("click", function (e) {
    var b = e.target.closest("[data-st]"); if (!b) return;
    var vse = seznam.filter(function (x) { return x.st === b.dataset.st; }), k = vse[vse.length - 1];
    st.value = k.st; prim.value = k.prim; sek.value = k.sek || ""; kont.value = k.kontekst || ""; izrisiOcene(k.ocene);
    stanje.textContent = "Odprt zadnji karton št. " + k.st + " (" + k.datum + ")" + (vse.length > 1 ? "; prejšnja ocena " + vse[vse.length - 2].datum : "") + ".";
  });
  $("rbk-shrani").addEventListener("click", function () {
    var k = trenutni(); if (!k) return;
    if (!S) { stanje.textContent = "Shramba ni na voljo."; return; }
    seznam.push(k); S.nastavi(KLJ, seznam); izrisiSeznam(); stanje.textContent = "Shranjeno: št. " + k.st + " (" + k.datum + ").";
  });
  $("rbk-kopiraj").addEventListener("click", function () {
    var k = trenutni(); if (!k) return;
    var t = besedilo(k);
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { stanje.textContent = "Kopirano v odložišče."; }, function () { stanje.textContent = t; });
    else stanje.textContent = t;
  });
  $("rbk-prenesi").addEventListener("click", function () {
    var k = trenutni(); if (!k) return;
    if (S && S.prenesi) S.prenesi("karton-st-" + k.st + "-" + k.datum + ".txt", besedilo(k)); else stanje.textContent = besedilo(k);
  });
  izrisiOcene();
  if (S) S.nalozi(KLJ).then(function (v) { seznam = Array.isArray(v) ? v : []; izrisiSeznam(); }); else izrisiSeznam();
})();
`;
