import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import VajaKartica from "../components/VajaKartica";
import { IME_STRANI } from "@/lib/sistem";
import { moduli } from "@/lib/moduli";
import { RAZVOJNI_CIKEL, razvojniCikel } from "@/lib/razvojni-cikel";
import { treningi } from "@/lib/treningi";
import { principiPoKodi } from "@/lib/game-model";
import { PODROCJA } from "@/lib/razvoj";
import { skriptaPdfPrenos } from "../components/pdf-prenos";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { skriptaShramba } from "../components/shramba";
import { PDF_MODULI } from "@/lib/dokumenti";

const skriptaKontrola = `document.querySelectorAll("[data-kontrola]").forEach(function (s) {
  var polja = s.querySelectorAll("input[type=checkbox]");
  var st = s.querySelector("[data-kontrola-stevec]");
  function osvezi() { var n = 0; polja.forEach(function (p) { if (p.checked) n++; }); st.textContent = n + "/" + polja.length; }
  polja.forEach(function (p) { p.addEventListener("change", osvezi); });
  s.querySelector("[data-kontrola-ponastavi]").addEventListener("click", function () { polja.forEach(function (p) { p.checked = false; }); osvezi(); });
  osvezi();
});`;

// Utežena ocena igralca (samo številka dresa). Shranjeno v zasebni shrambi pod ključem »ocene-cikel«.
const skriptaOcena = `document.querySelectorAll("[data-ocena]").forEach(function (s) {
  var vr = s.querySelectorAll("[data-ocena-vrstica]"), sk = s.querySelector("[data-ocena-skupaj]");
  var st = s.querySelector("[data-ocena-st]"), tr = s.querySelector("[data-ocena-t]"), sez = s.querySelector("[data-ocena-seznam]");
  var KLJUC = "ocene-cikel", sh = window.U15Shramba, ocene = [];
  function izracun() {
    var vsota = 0, vse = true, oc = [];
    vr.forEach(function (r) { var c = r.querySelector("input:checked"); if (!c) { vse = false; oc.push(0); return; } oc.push(+c.value); vsota += (+r.getAttribute("data-ocena-vrstica")) * (+c.value) / 5; });
    sk.textContent = vse ? vsota.toFixed(1) : "–";
    return vse ? { tocke: Math.round(vsota * 10) / 10, oc: oc } : null;
  }
  function prikazi() {
    if (!ocene.length) { sez.textContent = "Še ni ocen."; return; }
    var po = {};
    ocene.forEach(function (o) { (po[o.st] = po[o.st] || {})[o.t] = o.tocke; });
    var h = "<table class='w-full text-left text-sm'><thead><tr><th class='py-1'>Št.</th>" + [1,2,3,4,5,6].map(function (t) { return "<th class='py-1'>T" + t + "</th>"; }).join("") + "</tr></thead><tbody>";
    Object.keys(po).sort(function (a, b) { return a - b; }).forEach(function (k) {
      h += "<tr class='border-t border-slate-800'><td class='py-1 font-bold text-blue-300'>" + k + "</td>" + [1,2,3,4,5,6].map(function (t) { var v = po[k][t]; return "<td class='py-1'>" + (v == null ? "·" : v) + "</td>"; }).join("") + "</tr>";
    });
    sez.innerHTML = h + "</tbody></table>";
  }
  st.addEventListener("input", function () { st.value = st.value.replace(/[^0-9]/g, "").slice(0, 2); });
  vr.forEach(function (r) { r.addEventListener("change", izracun); });
  s.querySelector("[data-ocena-ponastavi]").addEventListener("click", function () { s.querySelectorAll("input[type=radio]").forEach(function (x) { x.checked = false; }); izracun(); });
  s.querySelector("[data-ocena-shrani]").addEventListener("click", function () {
    var r = izracun(); if (!st.value) { st.focus(); return; } if (!r) { alert("Oceni vse kazalnike."); return; }
    ocene = ocene.filter(function (o) { return !(o.st === st.value && o.t === tr.value); });
    ocene.push({ st: st.value, t: tr.value, tocke: r.tocke, oc: r.oc });
    if (sh) sh.nastavi(KLJUC, ocene); else try { localStorage.setItem(KLJUC, JSON.stringify(ocene)); } catch (e) {}
    prikazi();
  });
  var csv = s.querySelector("[data-ocena-csv]");
  if (csv) csv.addEventListener("click", function () {
    var glava = ["Stevilka", "Trening"].concat(Array.prototype.map.call(vr, function (r) { return r.querySelector("td").textContent + " (" + r.getAttribute("data-ocena-vrstica") + "%)"; })).concat(["Skupaj /100"]);
    var vrstice = [glava].concat(ocene.slice().sort(function (a, b) { return a.st - b.st || a.t - b.t; }).map(function (o) { return [o.st, "T" + o.t].concat(o.oc || []).concat([String(o.tocke).replace(".", ",")]); }));
    var besedilo = "\\ufeff" + vrstice.map(function (v) { return v.map(function (x) { return '"' + String(x).replace(/"/g, '""') + '"'; }).join(";"); }).join("\\r\\n");
    var blob = new Blob([besedilo], { type: "text/csv;charset=utf-8" }), ime = "ocene-ucni-cikel.csv";
    if (sh && sh.prenesi) Promise.resolve(sh.prenesi(ime, blob)).catch(function () { prenesi(); }); else prenesi();
    function prenesi() { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = ime; document.body.appendChild(a); a.click(); a.remove(); }
  });
  if (sh) sh.nalozi(KLJUC).then(function (v) { ocene = (v || []).filter(function (o) { return /^[0-9]{1,2}$/.test(o.st); }); prikazi(); });
  else { try { ocene = JSON.parse(localStorage.getItem(KLJUC) || "[]"); } catch (e) {} prikazi(); }
  izracun();
});`;

// Štetje na tekmi (raven ekipe). Shramba: ključ »tekma-<id modula>«.
const skriptaTekma = `document.querySelectorAll("[data-tekma]").forEach(function (s) {
  var KLJUC = "tekma-" + s.getAttribute("data-tekma"), sh = window.U15Shramba, tekme = [];
  var vr = s.querySelectorAll("[data-tekma-vrstica]"), dat = s.querySelector("[data-tekma-datum]"), sez = s.querySelector("[data-tekma-seznam]");
  function vrednosti() { return Array.prototype.map.call(vr, function (r) { return +r.querySelector("[data-stevilo]").textContent; }); }
  function nastavi(v) { vr.forEach(function (r, i) { r.querySelector("[data-stevilo]").textContent = v[i] || 0; }); }
  vr.forEach(function (r) {
    var n = r.querySelector("[data-stevilo]");
    r.querySelector("[data-plus]").addEventListener("click", function () { n.textContent = +n.textContent + 1; });
    r.querySelector("[data-minus]").addEventListener("click", function () { n.textContent = Math.max(0, +n.textContent - 1); });
  });
  function imena() { return Array.prototype.map.call(vr, function (r) { return r.querySelector("td").textContent; }); }
  function prikazi() {
    if (!tekme.length) { sez.textContent = "Še ni tekem."; return; }
    var h = "<table class='w-full text-left text-xs'><thead><tr><th class='py-1'>Tekma</th>" + imena().map(function (k, i) { return "<th class='py-1' title='" + k.replace(/'/g, "") + "'>" + (i + 1) + "</th>"; }).join("") + "</tr></thead><tbody>";
    tekme.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; }).forEach(function (t) {
      h += "<tr class='border-t border-slate-800'><td class='py-1 font-bold text-blue-300'><button type='button' data-odpri='" + t.d + "' class='hover:underline'>" + t.d.split("-").reverse().map(Number).join(". ") + "</button></td>" + t.v.map(function (x) { return "<td class='py-1'>" + x + "</td>"; }).join("") + "</tr>";
    });
    sez.innerHTML = h + "</tbody></table><p class='mt-1 text-xs text-slate-500'>Stolpci 1–" + vr.length + " so kazalniki v vrstnem redu zgoraj; klik na datum naloži tekmo.</p>";
    sez.querySelectorAll("[data-odpri]").forEach(function (b) { b.addEventListener("click", function () { var t = tekme.filter(function (x) { return x.d === b.getAttribute("data-odpri"); })[0]; if (t) { dat.value = t.d; nastavi(t.v); } }); });
  }
  function shrani() { if (sh) sh.nastavi(KLJUC, tekme); else try { localStorage.setItem(KLJUC, JSON.stringify(tekme)); } catch (e) {} }
  s.querySelector("[data-tekma-shrani]").addEventListener("click", function () {
    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(dat.value)) { dat.focus(); return; }
    tekme = tekme.filter(function (t) { return t.d !== dat.value; }); tekme.push({ d: dat.value, v: vrednosti() }); shrani(); prikazi();
  });
  s.querySelector("[data-tekma-ponastavi]").addEventListener("click", function () { nastavi([]); });
  s.querySelector("[data-tekma-csv]").addEventListener("click", function () {
    var vrstice = [["Datum"].concat(imena())].concat(tekme.slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; }).map(function (t) { return [t.d].concat(t.v); }));
    var besedilo = "\\ufeff" + vrstice.map(function (v) { return v.map(function (x) { return '"' + String(x).replace(/"/g, '""') + '"'; }).join(";"); }).join("\\r\\n");
    var blob = new Blob([besedilo], { type: "text/csv;charset=utf-8" }), ime = KLJUC + ".csv";
    if (sh && sh.prenesi) Promise.resolve(sh.prenesi(ime, blob)).catch(function () { prenesi(); }); else prenesi();
    function prenesi() { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = ime; document.body.appendChild(a); a.click(); a.remove(); }
  });
  if (sh) sh.nalozi(KLJUC).then(function (v) { tekme = (v || []).filter(function (t) { return t && /^[0-9-]{10}$/.test(t.d) && Array.isArray(t.v); }); prikazi(); });
  else { try { tekme = JSON.parse(localStorage.getItem(KLJUC) || "[]"); } catch (e) {} prikazi(); }
});`;

// Prenos PDF modula: v artifaktu prek zmožnosti prenosa (downloads), drugje navaden prenos; če ne gre, odpre datoteko.
export const metadata: Metadata = { title: `Razvojni moduli – ${IME_STRANI}` };

const naslovPodrocja = (k: string) => PODROCJA.find((p) => p.koda === k)?.naslov ?? k;

export default function ModuliPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm text-slate-400">Razvojni cikel: DESIGN · samostojne teme za položaje</p>
        <h1 className="mt-2 text-4xl font-bold">Razvojni moduli</h1>
        <p className="mt-2 text-slate-300">
          Modul je zaokrožena tema za razvoj določenih položajev: principi, napake, progresija vaj in opazovanje. Ni vezan na datum – v trening ga vključimo, ko ga potrebujemo.
        </p>
        <section className="mt-8 rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-300">Dolgoročni razvojni program U-15 · povezani principi istega igralnega modela</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {moduli.map((m, i) => (
              <a key={m.id} href={`#${m.id}`} className="ploscica block rounded-xl border border-slate-700 bg-slate-950/60 p-4 hover:border-blue-400">
                <span className="text-xs font-bold tracking-widest text-slate-400">MODUL {i + 1}</span>
                <span className="mt-1 block text-lg font-bold">{m.naslov}</span>
                <span className="mt-1 block text-sm text-slate-300">{m.kratko}</span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-400">
            Povezava: sprejem med linijami (1) je pogoj za vertikalno napredovanje s tretjim igralcem (2); ob izgubi žoge sledi takojšnja reakcija in kolektivna obramba (3), po osvojitvi pa spet prva podaja naprej (1, 2). Ko je sredina zaprta, ekipa z menjavo strani premakne nasprotnika in odpre prostor (4); proti nizkemu bloku lažna 9 potegne centralnega branilca iz linije ali izstopi v polprostor, soigralci pa napadejo sproščeni prostor (5). Glavni razvojni poudarek sta zadnja linija (6) – pokrivanje, odvzem, izbijanje, linija v obrambi in v napadu – in vezna trojka (7) – trikotniki, širina, globina, zapiranje sredine. Zaključek v realnih slikah (8) poveže vse skupaj pred golom: odločitev po prehodu, predložek s tremi conami in igra s točkovanjem kakovosti zaključka. Gradnja proti visokemu pritisku (9) uči šteti, privabiti in prebiti prvo linijo – od premoči 4 proti 2 do igre z izzivom gradnje; gradnja glede na obrambo nasprotnika (10) pa jo prilagodi pritisku dveh ali treh, petim v sredini in nizkemu bloku ter jo pripelje do zaključka po boku in skozi pet koridorjev. Učni cikel šestih treningov (11) vse to poveže v zaporedje: vsak trening reši en problem igre, naslednji preveri rezultat, zadnji ga preizkusi v vodeni igri proti trem načinom branjenja. Usmerjena igra proti golu (12) doda vprašanje, ki ga postavimo na vsakem treningu: kje je najkrajša učinkovita pot naprej – in kdaj je treba najprej zavarovati žogo.
          </p>
        </section>

        <section id="razvojni-cikel" className="mt-8 rounded-2xl border border-cyan-800/60 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">{RAZVOJNI_CIKEL.naslov}</h2>
          <p className="text-sm font-semibold text-cyan-300">{RAZVOJNI_CIKEL.obdobje}</p>
          <p className="mt-2 text-slate-300">{RAZVOJNI_CIKEL.logika}</p>
          <div className="mt-5 grid gap-4 lg:grid-cols-4 sm:grid-cols-2">
            {razvojniCikel.map((t) => {
              const i = moduli.findIndex((m) => m.id === t.modul);
              return (
                <article key={t.teden} className="ploscica flex flex-col rounded-xl border border-slate-700 bg-slate-950/60 p-4">
                  <p className="text-xs font-bold tracking-widest text-slate-400">
                    {t.teden} · {t.datumi}
                  </p>
                  <p className="mt-1 text-lg font-bold">{t.naslov}</p>
                  {i >= 0 ? (
                    <a href={`#${moduli[i].id}`} className="mt-1 text-sm font-semibold text-blue-400 hover:underline">
                      Modul {i + 1}: {moduli[i].naslov}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-semibold text-cyan-300">Moduli 1–3 skupaj</p>
                  )}
                  <p className="mt-2 text-sm text-slate-400">{t.zakaj}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-300">
                    {t.vkljucitev.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                  <p className="mt-3 rounded-lg border border-slate-700 p-2 text-xs text-slate-300">
                    <span className="font-bold text-cyan-300">Merilo: </span>
                    {t.merilo}
                  </p>
                  <p className="mt-auto flex flex-wrap gap-x-2 pt-3 text-xs">
                    {t.treningi
                      .filter((id) => treningi.some((x) => x.id === id))
                      .map((id) => (
                        <a key={id} href={`/treningi/${id}`} className="text-blue-400 hover:underline">
                          {Number(id.slice(8, 10))}. {Number(id.slice(5, 7))}.
                        </a>
                      ))}
                  </p>
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-slate-400">{RAZVOJNI_CIKEL.po}</p>
        </section>

        {moduli.map((m) => (
          <article key={m.id} id={m.id} className="mt-10">
            <section className="junak rounded-2xl border border-slate-700 bg-slate-900 p-8">
              <span className="cip-oznaka">Modul {moduli.indexOf(m) + 1} · {m.za}</span>
              <h2 className="mt-3 text-3xl font-extrabold">{m.naslov}</h2>
              <p className="mt-1 text-sm text-slate-400">{m.izvirnik}</p>
              <p className="mt-4 text-lg text-slate-100">🎯 {m.cilj}</p>
              <p className="mt-3 max-w-3xl text-slate-300">{m.bistvo}</p>
              {PDF_MODULI[m.id] && (
                <p className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
                  <a
                    id={`pdf-${m.id}`}
                    href={PDF_MODULI[m.id]}
                    data-pdf-prenos={`Modul-${moduli.indexOf(m) + 1}-${m.id}.pdf`}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500"
                  >
                    📄 PDF modula za tisk <span className="text-xs font-normal text-blue-100">(A4, vaje z diagrami, opazovalni list)</span>
                  </a>
                  <span data-pdf-stanje="" className="text-sm text-slate-400" />
                </p>
              )}
              <div className={`mt-6 grid gap-3 md:grid-cols-3 ${m.faze.length === 4 ? "lg:grid-cols-4" : ""}`}>
                {m.faze.map((f, i) => (
                  <div key={f.kdaj} className="ploscica rounded-xl border border-slate-700 bg-slate-950/60 p-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">{i + 1}. {f.kdaj}</p>
                    <p className="mt-2 text-sm text-slate-200">{f.kaj}</p>
                  </div>
                ))}
              </div>
            </section>

            <h3 className="mt-10 text-2xl font-bold">{m.principiNaslov}</h3>
            <div className={`mt-4 grid gap-4 md:grid-cols-2 ${({ 5: "lg:grid-cols-5", 6: "lg:grid-cols-3" } as Record<number, string>)[m.principi.length] ?? "lg:grid-cols-4"}`}>
              {m.principi.map((p, i) => (
                <div key={p.kljuc} className="princip rounded-xl border border-slate-700 bg-slate-900 p-5">
                  <p className="text-xs font-bold tracking-widest text-slate-400">{i + 1} · {p.kljuc}</p>
                  <p className="mt-1 text-lg font-bold">{p.naslov}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                    {p.tocke.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            {m.opombe.map((o) => (
              <div key={o} className="mt-4 rounded-xl border border-amber-700 bg-amber-950/30 p-5 text-amber-100">
                <strong>Strokovna opomba:</strong> {o}
              </div>
            ))}

            {m.cikel && (
              <section id={`cikel-${m.id}`} className="mt-10 rounded-2xl border border-cyan-800/60 bg-slate-900 p-6">
                <h3 className="text-2xl font-bold">Šest treningov kot en učni sistem</h3>
                <p className="mt-1 text-sm text-slate-400">Vsak trening rešuje en problem igre. Na koncu treninga zapiši rezultat merila – naslednji trening ga preveri v prvi situaciji.</p>
                <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {m.cikel.map((t) => (
                    <article key={t.st} className="ploscica flex flex-col rounded-xl border border-slate-700 bg-slate-950/60 p-4">
                      <p className="text-xs font-bold tracking-widest text-cyan-300">TRENING {t.st}</p>
                      <p className="mt-1 text-lg font-bold">{t.naslov}</p>
                      <p className="mt-2 text-sm"><span className="font-semibold text-red-300">Problem: </span>{t.problem}</p>
                      <table className="mt-3 w-full text-left text-xs">
                        <tbody>
                          {t.casovnica.map(([min, kaj, merilo]) => (
                            <tr key={kaj} className="border-t border-slate-800 align-top">
                              <td className="py-1 pr-2 font-bold text-slate-400">{min}′</td>
                              <td className="py-1 text-slate-200">
                                {kaj}
                                <span className="block text-[11px] text-emerald-300/80">✓ {merilo}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <p className="mt-3 text-sm text-slate-200">🎯 {t.cilj}</p>
                      <div id={`prenos-${m.id}-${t.st}`} className="mt-3">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Prenos v tekmo – odkljukaj</p>
                        <ul className="mt-1 space-y-1 text-xs">
                          {t.prenos.map((k) => (
                            <li key={k}>
                              <label className="flex cursor-pointer items-start gap-2"><input type="checkbox" className="mt-0.5 accent-cyan-400" />{k}</label>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p id={`manjsa-${m.id}-${t.st}`} className="mt-2 text-xs text-slate-300"><span className="font-bold text-amber-300">18–22 igralcev: </span>{t.manjsa}</p>
                      <p className="mt-2 rounded-lg border border-slate-700 p-2 text-xs text-slate-300"><span className="font-bold text-cyan-300">Preverba: </span>{t.preverba}</p>
                      {t.datum && (
                        <a href={`/treningi/${t.datum}`} className="mt-2 inline-block rounded-lg bg-cyan-900/40 px-2 py-1 text-sm font-semibold text-cyan-200 hover:underline">
                          V pripravah: {Number(t.datum.slice(8, 10))}. {Number(t.datum.slice(5, 7))}. 2027 →
                        </a>
                      )}
                      <p className="mt-auto flex flex-wrap gap-x-3 pt-3 text-xs">
                        {t.vaje.map((st) => (
                          <a key={st} href={`#m-${m.id}-vaja-${st}`} className="text-blue-400 hover:underline">Vaja {st} →</a>
                        ))}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <section>
                <h3 className="text-2xl font-bold">Naloge po položajih (1-4-3-3)</h3>
                <table className="mt-4 w-full text-left text-sm">
                  <thead><tr><th className="py-2">Položaj</th><th className="py-2">Glavna naloga</th></tr></thead>
                  <tbody>
                    {m.pozicije.map((p) => (
                      <tr key={p.poz} className="border-t border-slate-800 align-top">
                        <td className="py-2 pr-4 font-bold text-blue-300">{p.poz}</td>
                        <td className="py-2 text-slate-200">{p.naloga}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
              <section>
                <h3 className="text-2xl font-bold">Napake, ki jih odpravljamo ({m.napake.length})</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {m.napake.map((n) => (
                    <li key={n.napaka} className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
                      <span className="mr-2 rounded bg-slate-800 px-1.5 py-0.5 text-xs text-slate-300">{n.kriterij}</span>
                      <span className="text-red-300">✗ {n.napaka}</span>
                      <br />→ {n.popravek}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="mt-10 grid gap-6 rounded-2xl border border-slate-700 bg-slate-900 p-6 md:grid-cols-3">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Principi modela igre</h3>
                <ul className="mt-2 space-y-1 text-sm">
                  {m.principiGM.map((k) => (
                    <li key={k}><Link href={`/game-model#${k}`} className="text-blue-300 hover:underline">{k} – {principiPoKodi[k]?.naslov}</Link></li>
                  ))}
                </ul>
                {m.povezaniTreningi && (
                  <>
                    <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">Povezani treningi</h3>
                    <ul className="mt-2 space-y-1 text-sm">
                      {m.povezaniTreningi.map((t) => (
                        <li key={t.id}><Link href={`/treningi/${t.id}`} className="text-blue-300 hover:underline">{t.id}</Link> – {t.opis}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Razvojna področja (IDP)</h3>
                <ul className="mt-2 space-y-2 text-sm text-slate-200">
                  {m.podrocja.map((p) => (
                    <li key={p.naslov}>
                      <strong>{p.naslov}</strong> – {p.opis}
                      <span className="block text-xs text-slate-400">Področje v sistemu: {p.kode.map(naslovPodrocja).join(" + ")}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/razvoj#rz-zapisi" className="mt-2 inline-block text-sm text-blue-400 hover:underline">Razvojni zapisi (IDP) →</Link>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Kazalniki na tekmi</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                  {m.kazalniki.map((k) => <li key={k}>{k}</li>)}
                </ul>
              </div>
            </section>

            <h3 className="mt-12 text-2xl font-bold">Progresija vaj (75 min)</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
              {m.organizacija.map((o) => <li key={o}>{o}</li>)}
            </ul>
            {m.vaje.map((v) => (
              <div key={v.st} id={`m-${m.id}-vaja-${v.st}`}>
                <VajaKartica v={v} predpona={`m-${m.id}-`} />
              </div>
            ))}

            {m.kontrolniSeznam && (
              <section data-kontrola="" className="mt-12 break-inside-avoid rounded-2xl border border-slate-700 bg-slate-900 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-2xl font-bold">Kontrolni seznam – evalvacija izvedbe</h3>
                  <span className="flex items-center gap-3">
                    <span data-kontrola-stevec="" className="cip-datum text-base">0/{m.kontrolniSeznam.length}</span>
                    <button type="button" data-kontrola-ponastavi="" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:border-blue-400 print:hidden">Ponastavi</button>
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {m.kontrolniSeznam.map((k) => (
                    <li key={k}>
                      <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-800 bg-slate-950/50 px-4 py-3 hover:border-slate-600">
                        <input type="checkbox" className="mt-1 h-4 w-4 accent-cyan-400" />
                        <span>{k}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {m.ocena && (
              <section id={`ocena-${m.id}`} data-ocena="" className="mt-12 break-inside-avoid rounded-2xl border border-slate-700 bg-slate-900 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-2xl font-bold">Ocena igralca po treningu (1–5, uteženo)</h3>
                  <span className="cip-datum text-base"><span data-ocena-skupaj="">–</span>/100</span>
                </div>
                <p className="mt-1 text-sm text-slate-400">Trenerjevo strukturirano opazovanje po dogovorjenih kriterijih, ne objektivna meritev. Igralec samo po številki dresa – brez imen.</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
                  <label className="text-sm">Številka igralca <input data-ocena-st="" inputMode="numeric" maxLength={2} className="ml-2 w-16 rounded border border-slate-600 bg-slate-950 px-2 py-1" /></label>
                  <label className="text-sm">Trening <select data-ocena-t="" className="ml-2 rounded border border-slate-600 bg-slate-950 px-2 py-1">{(m.cikel ?? [{ st: 1 }]).map((t) => <option key={t.st} value={t.st}>T{t.st}</option>)}</select></label>
                  <button type="button" data-ocena-shrani="" className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-500">Shrani oceno</button>
                  <button type="button" data-ocena-csv="" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:border-blue-400">Izvozi CSV (Excel)</button>
                  <button type="button" data-ocena-ponastavi="" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:border-blue-400">Ponastavi</button>
                  <span data-shramba-stanje="" className="text-sm text-slate-400" />
                </div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead><tr><th className="py-2">Kazalnik</th><th className="py-2">Utež</th><th className="py-2">Ocena</th><th className="py-2 text-xs">1 = … / 5 = …</th></tr></thead>
                    <tbody>
                      {m.ocena.map((k, i) => (
                        <tr key={k.kazalnik} data-ocena-vrstica={k.utez} className="border-t border-slate-800 align-top">
                          <td className="py-2 pr-3 font-semibold">{k.kazalnik}</td>
                          <td className="py-2 pr-3 text-slate-400">{k.utez} %</td>
                          <td className="py-2 pr-3 whitespace-nowrap">
                            {[1, 2, 3, 4, 5].map((o) => (
                              <label key={o} className="mr-1 inline-flex cursor-pointer items-center gap-0.5"><input type="radio" name={`oc-${m.id}-${i}`} value={o} className="accent-cyan-400" />{o}</label>
                            ))}
                          </td>
                          <td className="py-2 text-xs text-slate-400">1 = {k.ena} · 5 = {k.pet}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <h4 className="mt-5 text-sm font-semibold uppercase tracking-wide text-slate-400">Shranjene ocene (napredek skozi cikel)</h4>
                <div data-ocena-seznam="" className="mt-2 text-sm text-slate-300">Še ni ocen.</div>
              </section>
            )}

            {m.tekma && (
              <section id={`tekma-${m.id}`} data-tekma={m.id} className="mt-12 break-inside-avoid rounded-2xl border border-slate-700 bg-slate-900 p-6">
                <h3 className="text-2xl font-bold">Štetje na tekmi – ali igralci to uporabijo?</h3>
                <p className="mt-1 text-sm text-slate-400">Zadnji korak verige: med tekmo (ali s posnetka) štej akcije ekipe. Brez imen in številk – samo ekipa. Shrani se v tvojo shrambo po datumu tekme.</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
                  <label className="text-sm">Datum tekme <input type="date" data-tekma-datum="" className="ml-2 rounded border border-slate-600 bg-slate-950 px-2 py-1" /></label>
                  <button type="button" data-tekma-shrani="" className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-500">Shrani tekmo</button>
                  <button type="button" data-tekma-csv="" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:border-blue-400">Izvozi CSV (Excel)</button>
                  <button type="button" data-tekma-ponastavi="" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:border-blue-400">Ponastavi</button>
                </div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead><tr><th className="py-2">Kazalnik</th><th className="py-2">Cilj</th><th className="py-2">Trening</th><th className="py-2">Število</th></tr></thead>
                    <tbody>
                      {m.tekma.map((k) => (
                        <tr key={k.kazalnik} data-tekma-vrstica="" className="border-t border-slate-800 align-middle">
                          <td className="py-2 pr-3 font-semibold">{k.kazalnik}</td>
                          <td className="py-2 pr-3 text-emerald-300">{k.cilj}</td>
                          <td className="py-2 pr-3 text-slate-400">T{k.trening}</td>
                          <td className="py-2 whitespace-nowrap">
                            <button type="button" data-minus="" className="rounded border border-slate-600 px-2 print:hidden">−</button>
                            <span data-stevilo="" className="mx-3 inline-block w-6 text-center text-lg font-bold">0</span>
                            <button type="button" data-plus="" className="rounded bg-cyan-700 px-2 text-white print:hidden">+</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <h4 className="mt-5 text-sm font-semibold uppercase tracking-wide text-slate-400">Shranjene tekme</h4>
                <div data-tekma-seznam="" className="mt-2 text-sm text-slate-300">Še ni tekem.</div>
              </section>
            )}

            <section className="mt-12 break-inside-avoid rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <h3 className="text-2xl font-bold">Opazovalni list trenerja</h3>
              <p className="mt-1 text-sm text-slate-400">
                {m.opazovanjeNavodilo} Imena vpiši ročno na natisnjen list (Ctrl + P), v sistemu jih ne hranimo javno – razvojni zapis vneseš v Razvoj igralcev.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead>
                    <tr>
                      <th className="py-2">Položaj / igralec</th>
                      {m.opazovanje.map((o) => <th key={o.kriterij} className="py-2" title={o.vprasanje}>{o.kriterij}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {m.opazovanjeVrstice.map((p, i) => (
                      <tr key={i} className="border-t border-slate-800">
                        <td className="py-4 pr-4 font-bold text-blue-300">{p} <span className="font-normal text-slate-600">________</span></td>
                        {m.opazovanje.map((o) => <td key={o.kriterij} className="py-4 text-slate-600">✓ ___ ✗ ___</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <dl className="mt-4 grid gap-2 text-sm md:grid-cols-3">
                {m.opazovanje.map((o) => (
                  <div key={o.kriterij}>
                    <dt className="font-semibold">{o.kriterij} <span className="text-xs text-slate-500">({o.koda})</span></dt>
                    <dd className="text-slate-300">{o.vprasanje}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </article>
        ))}
        <ZaganjalnikSkripte koda={skriptaShramba + skriptaKontrola + skriptaOcena + skriptaTekma + skriptaPdfPrenos} />
      </main>
    </>
  );
}
