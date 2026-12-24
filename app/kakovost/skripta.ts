// Vanilla JS: ročna merila kakovosti in integracijski preizkus. Ključ shrambe "kakovost" = { potrjeno: {id: {dokaz, datum}}, krog: {i: true}, opomba }.
export const skriptaKakovost = String.raw`
(function () {
  var koren = document.getElementById("kk-rocno");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var S = window.U15Shramba, D = { potrjeno: {}, krog: {}, opomba: "" }, cas = null;
  function danes() { return new Date().toISOString().slice(0, 10); }
  function shrani() { clearTimeout(cas); cas = setTimeout(function () { S.nastavi("kakovost", D); }, 400); stevci(); }
  function stevci() {
    var vsa = koren.querySelectorAll("[data-merilo]"), n = 0;
    vsa.forEach(function (el) {
      var id = el.dataset.merilo, p = D.potrjeno[id], ok = !!(p && p.dokaz && p.dokaz.trim());
      el.querySelector("input[type=checkbox]").checked = ok;
      el.classList.toggle("border-emerald-700", ok); el.classList.toggle("border-slate-800", !ok);
      if (ok) n++;
    });
    document.getElementById("kk-rocno-st").textContent = n + " / " + vsa.length;
    var kr = document.querySelectorAll("[data-krog]"), k = 0;
    kr.forEach(function (c) { c.checked = !!D.krog[c.dataset.krog]; if (c.checked) k++; });
    document.getElementById("kk-krog-st").textContent = k + " / " + kr.length;
  }
  function napolni() {
    koren.querySelectorAll("[data-merilo]").forEach(function (el) {
      var p = D.potrjeno[el.dataset.merilo] || {};
      el.querySelector("input[data-dokaz]").value = p.dokaz || "";
      el.querySelector("[data-datum]").textContent = p.datum ? "potrjeno " + p.datum.split("-").reverse().join(". ") : "";
    });
    document.getElementById("kk-opomba").value = D.opomba || "";
    stevci();
  }
  koren.addEventListener("input", function (e) {
    var el = e.target.closest("[data-merilo]"); if (!el || !e.target.hasAttribute("data-dokaz")) return;
    var v = e.target.value; if (v.trim()) D.potrjeno[el.dataset.merilo] = { dokaz: v, datum: (D.potrjeno[el.dataset.merilo] || {}).datum || danes() }; else delete D.potrjeno[el.dataset.merilo];
    el.querySelector("[data-datum]").textContent = v.trim() ? "potrjeno " + D.potrjeno[el.dataset.merilo].datum.split("-").reverse().join(". ") : "";
    shrani();
  });
  koren.addEventListener("change", function (e) {
    var c = e.target; if (c.type !== "checkbox" || c.hasAttribute("data-krog")) return;
    var el = c.closest("[data-merilo]"), id = el.dataset.merilo, inp = el.querySelector("input[data-dokaz]");
    if (c.checked) {
      var dok = inp.value.trim() || "odkljukano ročno";
      D.potrjeno[id] = { dokaz: dok, datum: (D.potrjeno[id] || {}).datum || danes() };
      inp.value = dok; inp.focus(); inp.select();
    } else { delete D.potrjeno[id]; inp.value = ""; }
    el.querySelector("[data-datum]").textContent = c.checked ? "potrjeno " + D.potrjeno[id].datum.split("-").reverse().join(". ") + " – dokaz lahko dopišeš" : "";
    shrani();
  });
  document.getElementById("kk-krog").addEventListener("change", function (e) {
    var c = e.target.closest("[data-krog]"); if (!c) return; if (c.checked) D.krog[c.dataset.krog] = true; else delete D.krog[c.dataset.krog]; shrani();
  });
  document.getElementById("kk-opomba").addEventListener("input", function (e) { D.opomba = e.target.value; shrani(); });
  S.nalozi("kakovost").then(function (d) { if (d && d.potrjeno) D = { potrjeno: d.potrjeno, krog: d.krog || {}, opomba: d.opomba || "" }; napolni(); });
  S.naSpremembo("kakovost", function () { var d = S.dobi("kakovost"); if (d && d !== D && d.potrjeno) { D = d; napolni(); } });
})();
`;
