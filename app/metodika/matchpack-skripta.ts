// Vanilla JS: izbira formacije v Matchpacku in beleženje enajstmetrovk po conah (ključ shrambe »enajstmetrovke« = { streli: [{datum, st, vrsta, cona, izid}] }).
export const skriptaMatchpack = String.raw`
(function () {
  var sel = document.querySelector("[data-matchpack-izbira]");
  if (sel && !sel.dataset.zagnano) {
    sel.dataset.zagnano = "1";
    sel.addEventListener("change", function () {
      document.querySelectorAll("[data-matchpack]").forEach(function (el) { el.hidden = el.dataset.matchpack !== sel.value; });
    });
  }
  var k = document.getElementById("em-belezenje"), S = window.U15Shramba;
  if (!k || !S || k.dataset.zagnano) return; k.dataset.zagnano = "1";
  var D = { streli: [] }, cona = null;
  var d = new Date(); k.querySelector('[data-em="datum"]').value = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  var IME = {}; k.querySelectorAll("[data-em-cona]").forEach(function (b) { IME[b.dataset.emCona] = b.title; });
  function izrisi() {
    var po = {};
    D.streli.forEach(function (s) { var p = po[s.cona] || (po[s.cona] = { n: 0, g: 0 }); p.n++; if (s.izid === "gol") p.g++; });
    k.querySelectorAll("[data-em-proc]").forEach(function (el) { var p = po[el.dataset.emProc]; el.textContent = p ? Math.round(100 * p.g / p.n) + " % (" + p.g + "/" + p.n + ")" : ""; });
    k.querySelectorAll("[data-em-cona]").forEach(function (b) { b.classList.toggle("ring-2", b.dataset.emCona === cona); b.classList.toggle("ring-emerald-400", b.dataset.emCona === cona); });
    var ig = {};
    D.streli.forEach(function (s) { var p = ig[s.st] || (ig[s.st] = { n: 0, g: 0, m: 0 }); p.n++; if (s.izid === "gol") p.g++; if (s.izid === "mimo") p.m++; });
    var st = Object.keys(ig).sort(function (a, b) { return a - b; });
    k.querySelector("[data-em-tabela]").innerHTML = st.length ? '<table class="w-full text-left"><thead><tr class="text-slate-400"><th>Št.</th><th>Streli</th><th>Goli</th><th>Uspešnost</th><th>Mimo okvirja</th></tr></thead><tbody>' + st.map(function (x) { var p = ig[x]; return '<tr><td>#' + x + '</td><td>' + p.n + '</td><td>' + p.g + '</td><td>' + Math.round(100 * p.g / p.n) + ' %</td><td>' + p.m + '</td></tr>'; }).join("") + '</tbody></table>' : "";
    k.querySelector("[data-em-stanje]").textContent = (cona ? "Izbrana cona: " + IME[cona] + ". " : "Izberi cono. ") + "Skupaj zabeleženih strelov: " + D.streli.length + ".";
  }
  k.addEventListener("click", function (e) {
    var c = e.target.closest("[data-em-cona]"); if (c) { cona = c.dataset.emCona; izrisi(); return; }
    var i = e.target.closest("[data-em-izid]");
    if (i) {
      var st = parseInt(k.querySelector('[data-em="st"]').value, 10);
      if (!cona || !st) { k.querySelector("[data-em-stanje]").textContent = "Najprej vpiši številko igralca in izberi cono."; return; }
      D.streli.push({ datum: k.querySelector('[data-em="datum"]').value, st: st, vrsta: k.querySelector('[data-em="vrsta"]').value, cona: cona, izid: i.dataset.emIzid });
      cona = null; S.nastavi("enajstmetrovke", D); izrisi(); return;
    }
    if (e.target.closest("[data-em-razveljavi]")) { D.streli.pop(); S.nastavi("enajstmetrovke", D); izrisi(); }
  });
  S.nalozi("enajstmetrovke").then(function (x) { if (x && x.streli) D = x; izrisi(); });
  S.naSpremembo("enajstmetrovke", function () { var x = S.dobi("enajstmetrovke"); if (x && x.streli && x !== D) { D = x; izrisi(); } });
})();
`;
