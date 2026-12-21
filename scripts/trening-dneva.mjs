// Pripravi e-pošto s treningom za izbrani dan (privzeto danes, Europe/Ljubljana).
// Uporaba: node scripts/trening-dneva.mjs [YYYY-MM-DD]
// Izpiše JSON: { najden, datum, zadeva, besedilo, html, pdf: { pot, ime } | null }.
// Sporočilo vsebuje celoten trening: postavitev, opremo, vsako vajo z izvedbo korak za korakom,
// pravili, poudarki, napakami in merili; skice so v priloženem PDF. Brez imen igralcev.
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { treningi } from "../lib/treningi.ts";
import { PDF_TRENINGI, DRIVE_MAPA } from "../lib/dokumenti.ts";
import { verigaTreninga, VPRASANJA_PROTI_GOLU, OPOMBA_NEPOSREDNO } from "../lib/veriga-treninga.ts";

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
const pdfPot = fileURLToPath(new URL(`../dokumenti/treningi/${t.id}.pdf`, import.meta.url));
const priponka = existsSync(pdfPot) ? { pot: pdfPot, ime: `trening-${t.id}.pdf` } : null;
const povezava = `${STRAN}#trening-${t.id}`;
const zadeva = `Trening danes: ${t.datum} · ${t.trajanje} min · ${t.tema}`;
const veriga = verigaTreninga(t);
const DEL = { uvodni: "UVODNI DEL", glavni: "GLAVNI DEL", zakljucni: "ZAKLJUČNI DEL" };
const min = (s) => String(s).replace(/′|'/g, "");
const vMin = (s) => (min(s).includes(":") ? min(s).split(":").reduce((h, m) => +h * 60 + +m) : parseInt(min(s), 10));
const oznaka = (s) => (min(s).includes(":") ? min(s) : `${min(s)}′`);
const cas = (x) => `${oznaka(x.zacetek)}–${oznaka(x.konec)}`;
const trajanjeVaje = (x) => {
  const a = vMin(x.zacetek), b = vMin(x.konec);
  return Number.isFinite(a) && Number.isFinite(b) && b > a ? `${b - a} min` : "";
};

// Oprema po vajah – za pripravo pred prihodom.
const kosi = (x) => (x.oprema ?? []).filter((o) => o && !/^[—–-]+$/.test(o.trim()));
const oprema = t.vaje.filter((x) => kosi(x).length).map((x) => `Vaja ${x.st}: ${kosi(x).join(", ")}`);

// --- Navadno besedilo ---
const v = [];
const crta = "────────────────────────────────────────";
v.push(`${t.sklop ?? "Trening"} – ${t.datum}`);
v.push(`${t.ura}, ${t.trajanje} min · ${t.lokacija} · ${t.igralci}`);
v.push("", `TEMA: ${t.tema}`, `CILJ: ${t.ciljTreninga}`);
if (veriga) {
  v.push("", "VERIGA TRENINGA");
  for (const k of veriga) v.push(`${k.st}. ${k.naslov}: ${k.besedilo}`);
}
v.push("", "POTEK (časovnica)");
for (const x of t.vaje) v.push(`${cas(x)}  ${x.st}. ${x.naslov}${x.prostor ? ` – ${x.prostor}` : ""}`);
if (oprema.length) v.push("", "PRIPRAVI PRED TRENINGOM", ...oprema.map((o) => `☐ ${o}`));
if (t.posebnosti?.length) v.push("", "POSEBNOSTI", ...t.posebnosti.map((p) => `• ${p}`));

for (const x of t.vaje) {
  v.push("", crta, `VAJA ${x.st} · ${cas(x)} (${trajanjeVaje(x)}) · ${DEL[x.del] ?? ""}`, x.naslov.toUpperCase(), crta);
  v.push(`Cilj: ${x.cilj}`);
  if (x.kognitivniCilj) v.push(`Kaj mora prepoznati: ${x.kognitivniCilj}`);
  v.push("", "POSTAVITEV");
  if (x.prostor) v.push(`Prostor: ${x.prostor}`);
  if (x.igralci) v.push(`Igralci: ${x.igralci}`);
  if (kosi(x).length) v.push(`Oprema: ${kosi(x).join(", ")}`);
  if (x.intervali) v.push(`Doza: ${x.intervali}`);
  if (x.rotacije) v.push(`Rotacije: ${x.rotacije}`);
  if (x.diagram) v.push(`Skica: ${x.diagram.naslov} (v PDF in na strani)`);
  if (x.izvedba?.length) v.push("", "IZVEDBA KORAK ZA KORAKOM", ...x.izvedba.map((s, i) => `${i + 1}. ${s}`));
  else if (x.potek?.length) v.push("", "POTEK", ...x.potek.map((s, i) => `${i + 1}. ${s}`));
  if (x.pravila?.length) v.push("", "PRAVILA", ...x.pravila.map((s) => `• ${s}`));
  if (x.poudarki?.length) v.push("", "TRENERSKI POUDARKI", ...x.poudarki.map((s) => `• ${s}`));
  if (x.napake?.length) v.push("", "NAPAKE → POPRAVEK", ...x.napake.map((n) => `• ${n.napaka} → ${n.popravek}`));
  if (x.merila?.length) v.push("", "MERILO USPEHA", ...x.merila.map((s) => `✓ ${s}`));
  if (x.progresija?.length) v.push(`Težje: ${x.progresija.join(" / ")}`);
  if (x.regresija?.length) v.push(`Lažje: ${x.regresija.join(" / ")}`);
  if (x.povezavaSTekmo) v.push(`Na tekmi: ${x.povezavaSTekmo}`);
}
if (t.vratarji?.length) v.push("", crta, "VRATARJI", ...t.vratarji.map((s) => `• ${s}`));
if (t.kontrolaKakovosti?.length) v.push("", "KONTROLA KAKOVOSTI", ...t.kontrolaKakovosti.map((k) => `☐ ${k.kriterij}: ${k.cilj}`));
v.push("", "6 VPRAŠANJ PROTI GOLU", ...VPRASANJA_PROTI_GOLU.map((q, i) => `☐ ${i + 1}. ${q}`), OPOMBA_NEPOSREDNO);
v.push("", priponka ? "Skice vseh vaj so v priloženem PDF." : `PDF: ${pdf ?? DRIVE_MAPA}`);
v.push(`Trening z animiranimi diagrami: ${povezava}`);
v.push("", "Po treningu: prisotnost in RPE vpiši na strani Obremenitev.", "", "To sporočilo je poslano samodejno.");

// --- HTML ---
const sez = (naslov, el, barva = "#0f172a", oznaka = "ul") =>
  el?.length
    ? `<p style="margin:10px 0 2px;font-weight:700;font-size:12px;letter-spacing:.5px;text-transform:uppercase;color:${barva}">${naslov}</p><${oznaka} style="margin:0;padding-left:20px">${el.map((s) => `<li style="margin:2px 0">${s}</li>`).join("")}</${oznaka}>`
    : "";
const vrsta = (k, val) => (val ? `<tr><td style="padding:2px 10px 2px 0;color:#475569;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:2px 0">${esc(val)}</td></tr>` : "");
const gumb = (href, besedilo, barva) =>
  `<a href="${href}" style="display:inline-block;margin:4px 8px 4px 0;padding:9px 14px;border-radius:8px;background:${barva};color:#fff;text-decoration:none;font-weight:600">${besedilo}</a>`;

const casovnica = t.vaje
  .map((x) => `<tr><td style="padding:3px 10px 3px 0;white-space:nowrap;color:#475569">${cas(x)}</td><td style="padding:3px 0"><a href="#v${x.st}" style="color:#0f172a">${x.st}. ${esc(x.naslov)}</a>${x.prostor ? `<br><span style="color:#64748b;font-size:12px">${esc(x.prostor)}</span>` : ""}</td></tr>`)
  .join("");

const vaje = t.vaje
  .map(
    (x) => `<div id="v${x.st}" style="margin:18px 0;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden">
<div style="background:#0f172a;color:#fff;padding:8px 12px"><span style="font-size:12px;color:#93c5fd">VAJA ${x.st} · ${cas(x)} · ${trajanjeVaje(x)} · ${DEL[x.del] ?? ""}</span><br><b style="font-size:16px">${esc(x.naslov)}</b></div>
<div style="padding:10px 12px">
<p style="margin:0 0 6px">🎯 <b>Cilj:</b> ${esc(x.cilj)}</p>
${x.kognitivniCilj ? `<p style="margin:0 0 6px">👀 <b>Kaj mora prepoznati:</b> ${esc(x.kognitivniCilj)}</p>` : ""}
<div style="background:#f1f5f9;border-radius:8px;padding:8px 10px;margin:8px 0"><p style="margin:0 0 4px;font-weight:700;font-size:12px;text-transform:uppercase;color:#1d4ed8">Postavitev</p><table style="border-collapse:collapse;font-size:13px">
${vrsta("Prostor", x.prostor)}${vrsta("Igralci", x.igralci)}${vrsta("Oprema", kosi(x).join(", "))}${vrsta("Doza", x.intervali)}${vrsta("Rotacije", x.rotacije)}${vrsta("Skica", x.diagram?.naslov)}
</table>${x.diagram?.legenda?.length ? `<p style="margin:6px 0 0;font-size:12px;color:#334155">${x.diagram.legenda.map(esc).join("<br>")}</p>` : ""}</div>
${x.izvedba?.length ? sez("Izvedba korak za korakom", x.izvedba.map(esc), "#1d4ed8", "ol") : sez("Potek", (x.potek ?? []).map(esc), "#1d4ed8", "ol")}
${sez("Pravila", (x.pravila ?? []).map(esc))}
${sez("Trenerski poudarki", (x.poudarki ?? []).map(esc), "#a16207")}
${sez("Napake → popravek", (x.napake ?? []).map((n) => `${esc(n.napaka)} → <b>${esc(n.popravek)}</b>`), "#b91c1c")}
${sez("Merilo uspeha", (x.merila ?? []).map((s) => `✓ ${esc(s)}`), "#15803d")}
<p style="margin:8px 0 0;font-size:13px;color:#475569">${x.progresija?.length ? `<b>Težje:</b> ${esc(x.progresija.join(" / "))}<br>` : ""}${x.regresija?.length ? `<b>Lažje:</b> ${esc(x.regresija.join(" / "))}<br>` : ""}${x.povezavaSTekmo ? `<b>Na tekmi:</b> ${esc(x.povezavaSTekmo)}` : ""}</p>
</div></div>`,
  )
  .join("");

const html = `<div style="font-family:Arial,Helvetica,sans-serif;max-width:720px;color:#0f172a;font-size:14px;line-height:1.45">
<p style="margin:0;color:#2563eb;font-size:12px;letter-spacing:1px;text-transform:uppercase">U-15 Jani Vahčič · ${esc(t.sklop ?? "Trening")}</p>
<h2 style="margin:4px 0 2px">${esc(t.datum)}</h2>
<p style="margin:0;color:#475569">${esc(t.ura)}, ${t.trajanje} min · ${esc(t.lokacija)} · ${esc(t.igralci)}</p>
<p style="margin:14px 0 4px"><b>Tema:</b> ${esc(t.tema)}</p>
<p style="margin:0 0 10px;padding:10px;background:#eff6ff;border-left:4px solid #2563eb">🎯 <b>Cilj:</b> ${esc(t.ciljTreninga)}</p>
${veriga ? `<table style="border-collapse:collapse;margin:6px 0 10px;font-size:13px">${veriga.map((k) => `<tr><td style="padding:3px 8px 3px 0;vertical-align:top;font-weight:700;color:#1d4ed8;white-space:nowrap">${k.st}. ${esc(k.naslov)}</td><td style="padding:3px 0">${esc(k.besedilo)}</td></tr>`).join("")}</table>` : ""}
<p style="margin:12px 0 2px;font-weight:700">Potek treninga</p>
<table style="border-collapse:collapse">${casovnica}</table>
${sez("Pripravi pred treningom", oprema.map((o) => `☐ ${esc(o)}`), "#1d4ed8")}
${sez("Posebnosti", (t.posebnosti ?? []).map(esc))}
${priponka ? `<p style="margin:12px 0 0"><b>📎 Skice vseh vaj so v priloženem PDF.</b></p>` : ""}
${vaje}
${sez("Vratarji", (t.vratarji ?? []).map(esc))}
${sez("Kontrola kakovosti", (t.kontrolaKakovosti ?? []).map((k) => `☐ <b>${esc(k.kriterij)}:</b> ${esc(k.cilj)}`))}
${sez("6 vprašanj proti golu", VPRASANJA_PROTI_GOLU.map((q) => `☐ ${esc(q)}`), "#0f172a", "ol")}
<p style="margin:4px 0 0;font-size:13px;color:#475569">${esc(OPOMBA_NEPOSREDNO)}</p>
<p style="margin-top:12px">${gumb(povezava, "Trening z animiranimi diagrami", "#2563eb")}${!priponka && pdf ? gumb(pdf, "PDF", "#334155") : ""}</p>
<p style="margin-top:14px;color:#475569">Po treningu: prisotnost in RPE vpiši na strani Obremenitev.</p>
<p style="margin-top:4px;color:#94a3b8;font-size:12px">To sporočilo je poslano samodejno.</p>
</div>`;

console.log(JSON.stringify({ najden: true, datum, zadeva, besedilo: v.join("\n"), html, pdf: priponka }));
