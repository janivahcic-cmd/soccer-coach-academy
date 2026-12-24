import Link from "next/link";
import { dmId } from "@/lib/revidirani-datumi";
import { NACRT_90, PASTI_OCENE, PET_VPRASANJ, PROFIL_PODROCJA, OKOLISCINE } from "@/lib/razvoj-90";

const dm = (d: string) => `${dmId(d)}`;
const vnos = "rounded border border-slate-600 bg-slate-950 px-2 py-1 text-sm";

// 90-dnevni načrt, pasti pri ocenjevanju in mesečni profil šestih področij (samo številka dresa).
export default function ProgramRazvoja() {
  return (
    <>
      <section id="rz-90" className="mt-12 scroll-mt-20 rounded-2xl border border-cyan-800 bg-slate-900 p-6">
        <h2 className="text-2xl font-semibold">Prvih 90 dni: razvojna pot vsakega igralca</h2>
        <p className="mt-1 text-sm text-slate-400">Od začetka priprav 11. 1. do 10. 4. 2027 – vsak korak je povezan z orodjem, ki ga že imamo.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {NACRT_90.map((f) => (
            <article key={f.dni} className="ploscica flex flex-col rounded-xl border border-slate-700 bg-slate-950/60 p-4">
              <p className="text-xs font-bold tracking-widest text-cyan-300">{f.dni.toUpperCase()} · {dm(f.od)}–{dm(f.do)}</p>
              <p className="mt-1 text-lg font-bold">{f.naslov}</p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-200">
                {f.naloge.map((n) => (
                  <li key={n.kaj} className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>
                      {n.kaj}
                      {n.kje && (
                        <>
                          {" "}
                          <Link href={n.kje.href} className="text-blue-400 hover:underline">{n.kje.oznaka} →</Link>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-3 text-xs text-slate-300"><span className="font-bold text-emerald-300">Izhod: </span>{f.izhod}</p>
            </article>
          ))}
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div id="rz-pasti" className="rounded-xl border border-amber-700 bg-amber-950/20 p-4">
            <h3 className="font-semibold text-amber-200">Preden oceniš – 5 pasti pri ocenjevanju potenciala</h3>
            <ul className="mt-2 space-y-2 text-sm">
              {PASTI_OCENE.map((p) => (
                <li key={p.past}>
                  <span className="text-red-300">✗ {p.past}</span>
                  <br />→ {p.namesto}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-slate-400">Ocena ni dokončna oznaka igralca: šteje trend, položaj, okoliščine in razvojna starost.</p>
          </div>
          <div id="rz-5-vprasanj" className="rounded-xl border border-emerald-800 bg-emerald-950/20 p-4">
            <h3 className="font-semibold text-emerald-200">Merilo uspeha programa – za vsakega igralca znamo odgovoriti</h3>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
              {PET_VPRASANJ.map((v) => <li key={v}>{v}</li>)}
            </ol>
            <p className="mt-2 text-xs text-slate-400">Odgovore zapišeš v IDP zapis (dokaz, cilj, naslednji korak, ponovna ocena). Kdor nima odgovora na vseh 5, pride na vrsto pri naslednjem opazovanju.</p>
          </div>
        </div>
      </section>

      <section id="rz-profil" data-profil="" className="mt-8 scroll-mt-20 rounded-2xl border border-slate-700 bg-slate-900 p-6">
        <h2 className="text-2xl font-semibold">Mesečni profil igralca – 6 področij (1–5)</h2>
        <p className="mt-1 text-sm text-slate-400">
          Enkrat na mesec za vsakega igralca, samo po številki dresa. Ob oceni vedno zapiši zrelost in položaj, na katerem si ga opazoval – brez tega ocene ne primerjamo.
        </p>
        <div className="mt-4 flex flex-wrap items-end gap-3 print:hidden">
          <label className="text-sm">Številka <input data-pr-st="" inputMode="numeric" maxLength={2} className={`${vnos} ml-1 w-14`} /></label>
          <label className="text-sm">Mesec <input data-pr-mesec="" type="month" defaultValue="2027-01" className={`${vnos} ml-1`} /></label>
          <label className="text-sm">Zrelost <select data-pr-zrelost="" className={`${vnos} ml-1`}>{OKOLISCINE.zrelost.map((z) => <option key={z}>{z}</option>)}</select></label>
          <label className="text-sm">Opazovan kot <select data-pr-polozaj="" className={`${vnos} ml-1`}>{OKOLISCINE.polozaj.map((z) => <option key={z}>{z}</option>)}</select></label>
          <label className="text-sm">Št. opazovanj <input data-pr-n="" inputMode="numeric" maxLength={2} defaultValue="3" className={`${vnos} ml-1 w-12`} /></label>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr><th className="py-2">Področje</th><th className="py-2">Kaj spremljamo</th><th className="py-2">Ocena</th></tr></thead>
            <tbody>
              {PROFIL_PODROCJA.map((p) => (
                <tr key={p.koda} data-pr-vrstica={p.koda} className="border-t border-slate-800">
                  <td className="py-2 pr-3 font-semibold">{p.naslov}</td>
                  <td className="py-2 pr-3 text-xs text-slate-400">{p.kaj}</td>
                  <td className="py-2 whitespace-nowrap">
                    {[1, 2, 3, 4, 5].map((o) => (
                      <label key={o} className="mr-1 inline-flex cursor-pointer items-center gap-0.5"><input type="radio" name={`pr-${p.koda}`} value={o} className="accent-cyan-400" />{o}</label>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 print:hidden">
          <button type="button" data-pr-shrani="" className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-500">Shrani profil</button>
          <button type="button" data-pr-csv="" className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:border-blue-400">Izvozi CSV (Excel)</button>
          <span data-pr-sporocilo="" className="text-sm text-amber-300" />
        </div>
        <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-slate-400">Trend po mesecih (povprečje 6 področij, ↑ ↓ glede na prejšnji mesec)</h3>
        <div data-pr-seznam="" className="mt-2 text-sm text-slate-300">Še ni profilov.</div>
      </section>
    </>
  );
}

export const skriptaProfil = `document.querySelectorAll("[data-profil]").forEach(function (s) {
  var KLJUC = "profil-mesec", sh = window.U15Shramba, profili = [];
  var q = function (x) { return s.querySelector(x); };
  var vr = s.querySelectorAll("[data-pr-vrstica]"), sp = q("[data-pr-sporocilo]"), sez = q("[data-pr-seznam]");
  ["[data-pr-st]", "[data-pr-n]"].forEach(function (k) { var el = q(k); el.addEventListener("input", function () { el.value = el.value.replace(/[^0-9]/g, "").slice(0, 2); }); });
  function shrani() { if (sh) sh.nastavi(KLJUC, profili); else try { localStorage.setItem(KLJUC, JSON.stringify(profili)); } catch (e) {} }
  function povp(o) { var v = Object.keys(o).map(function (k) { return o[k]; }); return v.reduce(function (a, b) { return a + b; }, 0) / v.length; }
  function prikazi() {
    if (!profili.length) { sez.textContent = "Še ni profilov."; return; }
    var meseci = Array.from(new Set(profili.map(function (p) { return p.mesec; }))).sort();
    var po = {}; profili.forEach(function (p) { (po[p.st] = po[p.st] || {})[p.mesec] = p; });
    var h = "<table class='w-full text-left text-sm'><thead><tr><th class='py-1'>Št.</th>" + meseci.map(function (m) { return "<th class='py-1'>" + m.slice(5) + "/" + m.slice(2, 4) + "</th>"; }).join("") + "</tr></thead><tbody>";
    Object.keys(po).sort(function (a, b) { return a - b; }).forEach(function (st) {
      var prej = null;
      h += "<tr class='border-t border-slate-800'><td class='py-1 font-bold text-blue-300'>" + st + "</td>" + meseci.map(function (m) {
        var p = po[st][m]; if (!p) return "<td class='py-1 text-slate-600'>·</td>";
        var a = povp(p.ocene), puscica = prej == null ? "" : a > prej + 0.05 ? " <span class='text-emerald-300'>↑</span>" : a < prej - 0.05 ? " <span class='text-red-300'>↓</span>" : " <span class='text-slate-500'>=</span>";
        prej = a;
        var opomba = p.zrelost + ", " + p.polozaj + ", " + p.n + " opaz.";
        return "<td class='py-1' title='" + opomba + "'>" + a.toFixed(1) + puscica + (p.n < 3 ? " <span class='text-amber-300' title='manj kot 3 opazovanja'>!</span>" : "") + "</td>";
      }).join("") + "</tr>";
    });
    sez.innerHTML = h + "</tbody></table><p class='mt-1 text-xs text-slate-500'>! = manj kot 3 opazovanja – oceno potrdi. Podrobnosti (zrelost, položaj) v namigu ob celici.</p>";
  }
  q("[data-pr-shrani]").addEventListener("click", function () {
    var st = q("[data-pr-st]").value, mesec = q("[data-pr-mesec]").value, ocene = {}, vse = true;
    vr.forEach(function (r) { var c = r.querySelector("input:checked"); if (c) ocene[r.getAttribute("data-pr-vrstica")] = +c.value; else vse = false; });
    if (!st) { sp.textContent = "Vpiši številko dresa."; return; }
    if (!vse) { sp.textContent = "Oceni vseh 6 področij."; return; }
    if (!/^[0-9]{4}-[0-9]{2}$/.test(mesec)) { sp.textContent = "Izberi mesec."; return; }
    var n = +(q("[data-pr-n]").value || 0);
    profili = profili.filter(function (p) { return !(p.st === st && p.mesec === mesec); });
    profili.push({ st: st, mesec: mesec, ocene: ocene, zrelost: q("[data-pr-zrelost]").value, polozaj: q("[data-pr-polozaj]").value, n: n });
    shrani(); prikazi();
    sp.textContent = n < 3 ? "Shranjeno – manj kot 3 opazovanja, oceno potrdi." : "Shranjeno.";
    vr.forEach(function (r) { r.querySelectorAll("input").forEach(function (x) { x.checked = false; }); });
  });
  q("[data-pr-csv]").addEventListener("click", function () {
    var kode = Array.prototype.map.call(vr, function (r) { return r.getAttribute("data-pr-vrstica"); });
    var vrstice = [["Stevilka", "Mesec"].concat(kode).concat(["Povprecje", "Zrelost", "Polozaj", "Opazovanj"])].concat(profili.slice().sort(function (a, b) { return a.st - b.st || (a.mesec < b.mesec ? -1 : 1); }).map(function (p) {
      return [p.st, p.mesec].concat(kode.map(function (k) { return p.ocene[k]; })).concat([povp(p.ocene).toFixed(1).replace(".", ","), p.zrelost, p.polozaj, p.n]);
    }));
    var besedilo = "\\ufeff" + vrstice.map(function (v) { return v.map(function (x) { return '"' + String(x).replace(/"/g, '""') + '"'; }).join(";"); }).join("\\r\\n");
    var blob = new Blob([besedilo], { type: "text/csv;charset=utf-8" });
    if (sh && sh.prenesi) Promise.resolve(sh.prenesi("profili-igralcev.csv", blob)).then(function (t) { sp.textContent = t || ""; });
  });
  function nalozeno(v) { profili = (v || []).filter(function (p) { return p && /^[0-9]{1,2}$/.test(p.st); }); prikazi(); }
  if (sh) sh.nalozi(KLJUC).then(nalozeno); else { try { nalozeno(JSON.parse(localStorage.getItem(KLJUC) || "[]")); } catch (e) { nalozeno([]); } }
});`;
