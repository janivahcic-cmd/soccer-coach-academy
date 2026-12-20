// Vanilla JS: povezave z data-pdf-prenos prenese prek U15Shramba.prenesi (deluje tudi v claude.ai), sicer odpre v novem zavihku.
export const skriptaPdfPrenos = `document.querySelectorAll("[data-pdf-prenos]").forEach(function (a) {
  if (a.dataset.pdfZagnano) return; a.dataset.pdfZagnano = "1";
  var st = a.parentNode.querySelector("[data-pdf-stanje]");
  a.addEventListener("click", function (e) {
    if (!window.U15Shramba) return;
    e.preventDefault();
    if (st) st.textContent = "Pripravljam …";
    fetch(a.href).then(function (r) { if (!r.ok) throw new Error(); return r.blob(); })
      .then(function (b) { return window.U15Shramba.prenesi(a.dataset.pdfPrenos, new Blob([b], { type: "application/pdf" })); })
      .then(function (s) { if (st) st.textContent = s; })
      .catch(function () { if (st) st.textContent = ""; window.open(a.href, "_blank", "noopener"); });
  });
});`;
