// Stran za igralce (program med odmorom) kot samostojen claude.ai artifact.
// Zagon: npm run build:igralci  →  artifact-igralci/index.html
// Vsebina iz lib/priprave.ts, PDF povezava iz lib/dokumenti.ts.
import { mkdirSync, writeFileSync } from "node:fs";
import { krogMoci, odmor, odmorPravila } from "../lib/priprave.ts";
import { PDF_ODMOR } from "../lib/dokumenti.ts";
import { MOTO, standardIgralcev } from "../lib/standard.ts";
import { IME_STRANI } from "../lib/sistem.ts";

const esc = (t) =>
  String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

let n = 0;
const tedni = odmor
  .map((t, ti) => {
    const kartice = t.treningi
      .map((tr) => {
        // Teden 1 je počitek – brez dnevnika.
        const dnevnik = ti > 0;
        const id = dnevnik ? `t${++n}` : "";
        return `
      <article class="kartica"${dnevnik ? ` data-id="${id}" data-naslov="${esc(`${t.teden} · ${tr.oznaka}`)}"` : ""}>
        <h3>${esc(tr.oznaka)} <small>${esc(tr.trajanje)}</small></h3>
        <ul>${tr.vsebina.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>
        ${
          dnevnik
            ? `<div class="dnevnik">
          <label class="opr"><input type="checkbox" data-f="ok"> Opravljeno</label>
          <div class="polja">
            <label>Datum<input type="date" data-f="datum"></label>
            <label>Minut<input type="number" min="0" max="180" inputmode="numeric" data-f="min"></label>
            <label>Napor 1–10<input type="number" min="1" max="10" inputmode="numeric" data-f="rpe"></label>
          </div>
        </div>`
            : ""
        }
      </article>`;
      })
      .join("");
    return `
    <section>
      <h2>${esc(t.teden)} <span>${esc(t.datumi)}</span></h2>
      <p class="cilj">${esc(t.cilj)}</p>
      <div class="grid">${kartice}</div>
    </section>`;
  })
  .join("");

const html = `<!DOCTYPE html>
<html lang="sl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Program med odmorom – ${esc(IME_STRANI)}</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; background: #020617; color: #e2e8f0; line-height: 1.5; }
  main { max-width: 900px; margin: 0 auto; padding: 24px 16px 64px; }
  h1 { font-size: 1.9rem; margin: 0 0 4px; }
  h2 { font-size: 1.3rem; margin: 36px 0 4px; }
  h2 span { font-size: .9rem; font-weight: 400; color: #94a3b8; }
  h3 { margin: 0 0 6px; font-size: 1.05rem; }
  h3 small { display: block; font-weight: 400; font-size: .8rem; color: #94a3b8; }
  .pod { color: #cbd5e1; margin: 0; }
  .info { margin-top: 16px; padding: 14px 16px; border: 1px solid #1e40af; background: rgba(30,58,138,.3); border-radius: 12px; }
  .gumb { display: inline-flex; gap: 8px; align-items: center; margin-top: 14px; padding: 10px 16px; border-radius: 10px; background: #2563eb; color: #fff; font-weight: 600; text-decoration: none; border: 0; font-size: 1rem; cursor: pointer; }
  .gumb.siv { background: #334155; }
  .cilj { color: #cbd5e1; margin: 0 0 12px; }
  .grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
  .kartica { border: 1px solid #334155; background: #0f172a; border-radius: 12px; padding: 14px 16px; }
  .kartica.ok { border-color: #16a34a; background: #052e16; }
  ul, ol { margin: 0; padding-left: 20px; font-size: .92rem; color: #cbd5e1; }
  li { margin: 2px 0; }
  .dnevnik { margin-top: 12px; padding-top: 10px; border-top: 1px dashed #334155; }
  .opr { display: flex; gap: 8px; align-items: center; font-weight: 600; }
  .opr input { width: 22px; height: 22px; }
  .polja { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 6px; margin-top: 8px; }
  .polja label { font-size: .72rem; color: #94a3b8; display: flex; flex-direction: column; gap: 2px; }
  .polja input { width: 100%; padding: 6px; border-radius: 6px; border: 1px solid #475569; background: #020617; color: #e2e8f0; font-size: .95rem; }
  .okvir { margin-top: 28px; padding: 16px; border-radius: 12px; border: 1px solid #334155; background: #0f172a; }
  .okvir.pravila { border-color: #b45309; background: rgba(69,26,3,.35); }
  .okvir.pravila h2 { color: #fcd34d; }
  .okvir h2 { margin-top: 0; }
  .znamka { margin: 0 0 6px; color: #60a5fa; font-weight: 700; letter-spacing: .02em; }
  .okvir.moto { border-color: #1d4ed8; background: rgba(30,58,138,.35); }
  .okvir.moto h2 { color: #93c5fd; }
  .opomba { font-size: .85rem; color: #94a3b8; margin: 8px 0 0; }
  .napredek { position: sticky; top: 0; z-index: 2; background: #020617; padding: 10px 0; border-bottom: 1px solid #1e293b; font-weight: 600; }
  .vrstica { height: 8px; background: #1e293b; border-radius: 99px; overflow: hidden; margin-top: 6px; }
  .vrstica div { height: 100%; width: 0; background: #22c55e; transition: width .3s; }
  textarea { width: 100%; min-height: 160px; margin-top: 10px; background: #020617; color: #e2e8f0; border: 1px solid #475569; border-radius: 8px; padding: 8px; font-family: ui-monospace, monospace; font-size: .85rem; }
  .skrito { display: none; }
  #sporocilo { font-size: .85rem; color: #86efac; margin-left: 8px; }
</style>
</head>
<body>
<main>
  <p class="znamka">⚽ ${esc(IME_STRANI)}</p>
  <h1>Program med odmorom</h1>
  <p class="pod">NK Ljubljana U-15 · 19. 12. 2026 – 10. 1. 2027<br>Priprave se začnejo 11. 1., prva tekma 16./17. 1.</p>
  <p class="info">Prvi teden počivaj. V drugem in tretjem tednu opravi 3 kratke treninge na teden. Tako boš 11. 1. pripravljen in se izogneš poškodbam ob začetku priprav.</p>
  <a class="gumb" href="${esc(PDF_ODMOR)}" target="_blank" rel="noopener noreferrer">📄 Program v PDF (za tisk)</a>

  <div class="napredek" style="margin-top:20px">
    <span id="stevec">Opravljeno 0 / ${n}</span>
    <div class="vrstica"><div id="bar"></div></div>
  </div>
  ${tedni}

  <section class="okvir">
    <h2>${esc(krogMoci.naslov)}</h2>
    <ol>${krogMoci.vaje.map((v) => `<li>${esc(v)}</li>`).join("")}</ol>
    <p class="opomba">${esc(krogMoci.opomba)}</p>
  </section>

  <section class="okvir moto">
    <h2>${esc(MOTO)}</h2>
    <p class="pod">Rezultat ni naključje – je posledica dela po programu. Tudi med odmorom.</p>
    <ul style="margin-top:10px">${standardIgralcev.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>
  </section>

  <section class="okvir pravila">
    <h2>Pravila</h2>
    <ul>${odmorPravila.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>
  </section>

  <section class="okvir">
    <h2>Pošlji dnevnik trenerju</h2>
    <p class="pod">Vpisi se shranijo samo v tej napravi in brskalniku. Ko končaš, pritisni gumb in besedilo pošlji trenerju (SMS, WhatsApp, e-pošta).</p>
    <label style="display:block;margin-top:10px;font-size:.85rem;color:#94a3b8">Ime in priimek
      <input id="ime" style="display:block;width:100%;margin-top:4px;padding:8px;border-radius:8px;border:1px solid #475569;background:#020617;color:#e2e8f0;font-size:1rem">
    </label>
    <button class="gumb" id="kopiraj" type="button">📋 Kopiraj dnevnik</button><span id="sporocilo"></span>
    <textarea id="izpis" class="skrito" readonly></textarea>
  </section>
</main>
<script>
(function () {
  var KLJUC = "u15-odmor-dnevnik-v1";
  var spomin = {};
  var trajno = true;
  try { spomin = JSON.parse(localStorage.getItem(KLJUC) || "{}") || {}; } catch (e) { trajno = false; spomin = {}; }
  function shrani() { if (!trajno) return; try { localStorage.setItem(KLJUC, JSON.stringify(spomin)); } catch (e) { trajno = false; } }

  var kartice = Array.prototype.slice.call(document.querySelectorAll(".kartica[data-id]"));
  var ime = document.getElementById("ime");
  ime.value = spomin._ime || "";
  ime.addEventListener("input", function () { spomin._ime = ime.value; shrani(); });

  function osvezi() {
    var ok = 0;
    kartice.forEach(function (k) {
      var z = spomin[k.dataset.id] || {};
      k.classList.toggle("ok", !!z.ok);
      if (z.ok) ok++;
    });
    document.getElementById("stevec").textContent = "Opravljeno " + ok + " / " + kartice.length;
    document.getElementById("bar").style.width = (100 * ok / kartice.length) + "%";
  }

  kartice.forEach(function (k) {
    var id = k.dataset.id;
    var z = spomin[id] || {};
    k.querySelectorAll("[data-f]").forEach(function (el) {
      var f = el.dataset.f;
      if (el.type === "checkbox") el.checked = !!z[f]; else el.value = z[f] || "";
      el.addEventListener(el.type === "checkbox" ? "change" : "input", function () {
        var zz = spomin[id] || (spomin[id] = {});
        zz[f] = el.type === "checkbox" ? el.checked : el.value;
        if (f === "ok" && el.checked && !zz.datum) {
          var d = new Date();
          zz.datum = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
          k.querySelector('[data-f="datum"]').value = zz.datum;
        }
        shrani(); osvezi();
      });
    });
  });

  document.getElementById("kopiraj").addEventListener("click", function () {
    var vrstice = ["Dnevnik odmora U-15" + (ime.value ? " – " + ime.value : ""), ""];
    var ok = 0;
    kartice.forEach(function (k) {
      var z = spomin[k.dataset.id] || {};
      if (z.ok) ok++;
      vrstice.push((z.ok ? "✔ " : "✘ ") + k.dataset.naslov + (z.ok ? " | " + (z.datum || "?") + " | " + (z.min || "?") + " min | napor " + (z.rpe || "?") : ""));
    });
    vrstice.push("", "Skupaj: " + ok + " / " + kartice.length);
    var besedilo = vrstice.join("\\n");
    var izpis = document.getElementById("izpis");
    var msg = document.getElementById("sporocilo");
    izpis.value = besedilo;
    izpis.classList.remove("skrito");
    function rocno() { izpis.select(); msg.textContent = "Označi besedilo spodaj in ga kopiraj."; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(besedilo).then(function () { msg.textContent = "Kopirano ✔"; }, rocno);
    } else rocno();
  });

  if (!trajno) {
    var p = document.createElement("p");
    p.className = "info";
    p.textContent = "Ta brskalnik ne dovoli shranjevanja – vpisi se izbrišejo, ko zapreš stran. Dnevnik vodi na papirju (PDF).";
    document.querySelector(".napredek").before(p);
  }
  osvezi();
})();
</script>
</body>
</html>
`;

mkdirSync("artifact-igralci", { recursive: true });
writeFileSync("artifact-igralci/index.html", html);
console.log("Zapisano: artifact-igralci/index.html · " + n + " treningov v dnevniku");
