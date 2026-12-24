// Vanilla JS: hiter obrazec za analizo odigrane tekme (goli, 3 opažanja, 3 merljivi kazalniki izhodišča).
// Podatki: U15Shramba ključ "analize-tekem" = { [idTekme]: { datum, nasprotnik, rezultat, goli, opazanja: [3], kazalniki: [{ naziv, vrednost }×3], posodobljeno } }.
// Stran Razvoj jih prebere (EVALUATE → ADAPT). Brez imen igralcev – samo številke dresov.
export const skriptaAnalizaTekme = String.raw`
(function () {
  var S = window.U15Shramba;
  document.querySelectorAll("form[data-analiza]").forEach(function (f) {
    if (!S || f.dataset.zagnano) return; f.dataset.zagnano = "1";
    var id = f.dataset.analiza, meta = JSON.parse(f.dataset.meta || "{}");
    var st = f.querySelector("[data-stanje]");
    function napolni(A) {
      var a = (A || {})[id]; if (!a) return;
      f.goli.value = a.goli || "";
      (a.opazanja || []).forEach(function (x, i) { if (f["o" + i]) f["o" + i].value = x || ""; });
      (a.kazalniki || []).forEach(function (k, i) { if (f["kn" + i]) { f["kn" + i].value = k.naziv || ""; f["kv" + i].value = k.vrednost || ""; } });
      st.textContent = "Shranjeno " + (a.posodobljeno || "").replace("T", " ").slice(0, 16) + " · vidno na strani Razvoj";
    }
    S.nalozi("analize-tekem").then(napolni);
    S.naSpremembo("analize-tekem", function () { napolni(S.dobi("analize-tekem")); });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var A = Object.assign({}, S.dobi("analize-tekem") || {});
      A[id] = Object.assign({}, meta, {
        goli: f.goli.value.trim(),
        opazanja: [0, 1, 2].map(function (i) { return f["o" + i].value.trim(); }),
        kazalniki: [0, 1, 2].map(function (i) { return { naziv: f["kn" + i].value.trim(), vrednost: f["kv" + i].value.trim() }; }),
        posodobljeno: new Date().toISOString(),
      });
      S.nastavi("analize-tekem", A);
      st.textContent = "Shranjeno · vidno na strani Razvoj (EVALUATE → ADAPT)";
    });
  });
})();
`;
