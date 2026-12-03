// Pripravi e-pošto s treningom za izbrani dan (privzeto danes, Europe/Ljubljana).
// Uporaba: node scripts/trening-dneva.mjs [YYYY-MM-DD]
// Izpiše JSON: { najden, datum, zadeva, besedilo, html }. Brez imen igralcev.
import { treningi } from "../lib/treningi.ts";
import { PDF_TRENINGI, DRIVE_MAPA } from "../lib/dokumenti.ts";

const STRAN = "https://claude.ai/artifact/TcXJkwNydtq4HWeAMTsmT5";
const danes = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Ljubljana" }).format(new Date());
const datum = process.argv[2] || danes;
const t = treningi.find((x) => x.id === datum);

if (!t) {
  console.log(JSON.stringify({ najden: false, datum }));
  process.exit(0);
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const pdf = PDF_TRENINGI[t.id];
const povezava = `${STRAN}#trening-${t.id}`;
const zadeva = `Trening danes: ${t.datum} · ${t.trajanje} min · ${t.tema}`;

// --- Navadno besedilo ---
const v = [];
v.push(`${t.sklop ?? "Trening"} – ${t.datum}`);
v.push(`${t.ura}, ${t.trajanje} min · ${t.lokacija} · ${t.igralci}`);
v.push("");
v.push(`TEMA: ${t.tema}`);
v.push(`CILJ: ${t.ciljTreninga}`);
v.push("");
v.push("ČASOVNICA");
for (const x of t.vaje) {
  v.push(`${x.zacetek}–${x.konec}  ${x.st}. ${x.naslov}`);
  v.push(`   Cilj: ${x.cilj}`);
  v.push(`   Prostor: ${x.prostor} · Igralci: ${x.igralci}`);
  if (x.poudarki.length) v.push(`   Poudarki: ${x.poudarki.slice(0, 3).join(" / ")}`);
}
if (t.vratarji?.length) {
  v.push("", "VRATARJI");
  for (const x of t.vratarji) v.push(`- ${x}`);
}
if (t.predpostavke.length) {
  v.push("", "PREVERI");
  for (const x of t.predpostavke) v.push(`- ${x}`);
}
v.push("", `Celoten trening z diagrami: ${povezava}`);
if (pdf) v.push(`PDF za tisk: ${pdf}`);
v.push(`Vsi dokumenti: ${DRIVE_MAPA}`);
v.push("", "Po treningu: prisotnost in RPE vpiši na strani Obremenitev.");
v.push("", "Rezultat sledi programu.");

// --- HTML ---
const vrstice = t.vaje
  .map(
    (x) => `<tr>
<td style="padding:6px 10px 6px 0;vertical-align:top;white-space:nowrap;color:#475569">${esc(x.zacetek)}–${esc(x.konec)}</td>
<td style="padding:6px 0;vertical-align:top"><b>${x.st}. ${esc(x.naslov)}</b><br>
<span style="color:#334155">${esc(x.cilj)}</span><br>
<span style="color:#64748b;font-size:13px">${esc(x.prostor)} · ${esc(x.igralci)}</span>
${x.poudarki.length ? `<ul style="margin:4px 0 0 18px;padding:0;font-size:13px">${x.poudarki.slice(0, 3).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
</td></tr>`,
  )
  .join("");
const seznam = (naslov, a) =>
  a?.length ? `<h3 style="margin:18px 0 4px;font-size:15px;color:#1e3a8a">${naslov}</h3><ul style="margin:0 0 0 18px;padding:0">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
const gumb = (href, besedilo, barva) =>
  `<a href="${href}" style="display:inline-block;margin:4px 8px 4px 0;padding:9px 14px;border-radius:8px;background:${barva};color:#fff;text-decoration:none;font-weight:600">${besedilo}</a>`;

const html = `<div style="font-family:Arial,Helvetica,sans-serif;max-width:680px;color:#0f172a;font-size:14px;line-height:1.45">
<p style="margin:0;color:#2563eb;font-size:12px;letter-spacing:1px;text-transform:uppercase">U-15 Jani Vahčič · ${esc(t.sklop ?? "Trening")}</p>
<h2 style="margin:4px 0 2px">${esc(t.datum)}</h2>
<p style="margin:0;color:#475569">${esc(t.ura)}, ${t.trajanje} min · ${esc(t.lokacija)} · ${esc(t.igralci)}</p>
<p style="margin:14px 0 4px"><b>Tema:</b> ${esc(t.tema)}</p>
<p style="margin:0 0 10px;padding:10px;background:#eff6ff;border-left:4px solid #2563eb">🎯 <b>Cilj:</b> ${esc(t.ciljTreninga)}</p>
<p>${gumb(povezava, "Odpri trening z diagrami", "#2563eb")}${pdf ? gumb(pdf, "PDF za tisk", "#334155") : ""}</p>
<h3 style="margin:18px 0 4px;font-size:15px;color:#1e3a8a">Časovnica</h3>
<table style="border-collapse:collapse">${vrstice}</table>
${seznam("🧤 Vratarji", t.vratarji)}
${seznam("Preveri", t.predpostavke)}
<p style="margin-top:18px;color:#475569">Po treningu: prisotnost in RPE vpiši na strani Obremenitev.</p>
<p style="margin-top:4px;font-weight:700;color:#a16207">Rezultat sledi programu.</p>
</div>`;

console.log(JSON.stringify({ najden: true, datum, zadeva, besedilo: v.join("\n"), html }));
