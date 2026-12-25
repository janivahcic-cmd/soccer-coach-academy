import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { IME_STRANI } from "@/lib/sistem";
import { PM_VAJE, PM_TEDNI } from "@/lib/pomocnik";

export const metadata: Metadata = { title: `AI pomočnik – ${IME_STRANI}` };

const podatki = JSON.stringify({ vaje: PM_VAJE, tedni: PM_TEDNI }).replace(/</g, "\\u003c");

// Vanilla skripta: v artifaktu teče brez Reacta. Claude izbere vaje samo iz banke; stran preveri id-je in minute.
const skripta = `(function () {
  var r = document.getElementById("pomocnik-app"); if (!r || r.dataset.ok) return; r.dataset.ok = "1";
  var D = ${podatki};
  var poId = {}; D.vaje.forEach(function (v) { poId[v.id] = v; });
  var $ = function (s) { return r.querySelector(s); };
  var stanje = $("#pm-stanje"), izid = $("#pm-izid"), popravek = $("#pm-popravek-blok");
  var zgodovina = null, zadnji = null, sample = null;
  var BARVA = { kondicija: "#dc2626", tehnika: "#d97706", taktika: "#15803d", uvod: "#64748b" };
  var CILJ = { kondicija: "Kondicija", tehnika: "Tehnika", taktika: "Taktika", uvod: "Ogrevanje/obnova" };
  var OBD = { pr1: "Pripravljalno obdobje 1 (osnovna priprava)", pr2: "Pripravljalno obdobje 2 (specialna in situacijska priprava)", tek: "Tekmovalna sezona (mikrocikel do tekme)" };
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function sporoci(t, napaka) { stanje.textContent = t; stanje.className = "mt-3 text-sm " + (napaka ? "text-rose-300" : "text-slate-400"); }
  function ponedeljek(iso) { var d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); }
  function teden(iso) {
    var p = ponedeljek(iso), best = D.tedni[0], razlika = 1e12;
    D.tedni.forEach(function (t) { var x = Math.abs(Date.parse(t.pon) - Date.parse(p)); if (x < razlika) { razlika = x; best = t; } });
    return { t: best, natancen: best.pon === p };
  }
  function povezava(id) {
    var dat = id < "2027-03-14" ? "zima" : "pomlad";
    if (/\\.html$/.test(location.pathname) || location.protocol === "blob:") return dat + ".html#pv-" + id;
    return (dat === "zima" ? "/zimske-priprave" : "/tekmovalna-sezona") + "#pv-" + id;
  }
  function katalog(o) {
    return D.vaje.filter(function (v) { return v.o === o || v.c === "uvod"; }).map(function (v) {
      return v.id + " | " + CILJ[v.c] + "/" + v.p + " | " + v.d + " | " + v.m + " min | " + v.n + " | cilj: " + v.cilj;
    }).join("\\n");
  }
  function navodila() {
    var datum = $("#pm-datum").value, tt = teden(datum), t = tt.t;
    var nacrt = t.vaje.slice(0, 40).map(function (i) { return "- " + D.vaje[i].n; }).join("\\n");
    return [
      "Si pomočnik trenerja ekipe U-15 (1-4-3-3). Sestavi treninge za en teden SAMO iz banke vaj spodaj. Piši v slovenščini.",
      "",
      "TRENER VPISAL:",
      "Teden od: " + datum,
      "Treningi (dan, ura, trajanje): " + $("#pm-treningi").value,
      "Tekma: " + ($("#pm-tekma").value || "ni tekme"),
      "Igralci: " + $("#pm-igralci").value + " igralcev + " + $("#pm-vratarji").value + " vratarji",
      "Prostor: " + $("#pm-prostor").value,
      "Opombe: " + ($("#pm-opombe").value || "/"),
      "",
      "PERIODIZACIJA: " + OBD[t.o] + (tt.natancen ? "" : " (najbližji teden načrta: " + t.pon + ")"),
      "Teme tega tedna v načrtu: " + t.tema.join(" · "),
      "Vaje, ki so v načrtu tega tedna (prednost imajo te):",
      nacrt,
      "",
      "PRAVILA:",
      "1. Uporabi samo id-je iz banke. Ne izmišljuj vaj.",
      "2. Vsak trening: prva vaja ogrevanje (del uvodni), zadnja ohlajanje ali obnova (del zakljucni); vsota minut = trajanje treninga.",
      "3. Minute vaje lahko skrajšaš ali podaljšaš za največ 30 % od minut v banki.",
      "4. Dan pred tekmo nizka intenzivnost, standardne situacije in kratki šprinti; 3–4 dni pred tekmo največja obremenitev; dan po tekmi obnova.",
      "5. Varnost U-15: ne zlagaj dveh visoko intenzivnih kondicijskih vaj zaporedoma, brez odraslih intervalnih protokolov.",
      "6. Upoštevaj število igralcev, prostor in opombe; v polju zakaj v enem stavku povej, zakaj vaja ta dan.",
      "",
      "BANKA VAJ (id | cilj/podsegment | del | minute | naslov | cilj):",
      katalog(t.o),
      "",
      'Vrni JSON: {"treningi":[{"dan":"pon","ura":"17:00","trajanje":60,"tema":"kratka tema","vaje":[{"id":"…","minute":12,"zakaj":"…"}]}],"opomba":"en do dva stavka za trenerja"}'
    ].join("\\n");
  }
  function preveri(j) {
    var opozorila = [];
    if (!j || !j.treningi || !j.treningi.length) throw new Error("Pomočnik ni vrnil treningov.");
    j.treningi.forEach(function (t) {
      var prej = (t.vaje || []).length;
      t.vaje = (t.vaje || []).filter(function (v) { return poId[v.id]; });
      if (t.vaje.length < prej) opozorila.push((t.dan || "") + ": izpuščenih " + (prej - t.vaje.length) + " vaj, ki jih ni v banki.");
      var vsota = t.vaje.reduce(function (a, v) { return a + (+v.minute || 0); }, 0);
      if (t.trajanje && Math.abs(vsota - t.trajanje) > 2) opozorila.push((t.dan || "") + ": vsota minut " + vsota + " ni enaka trajanju " + t.trajanje + ".");
    });
    return opozorila;
  }
  function kotBesedilo(j) {
    return j.treningi.map(function (t) {
      var m = 0;
      return [(t.dan || "") + " " + (t.ura || "") + " · " + (t.trajanje || "") + " min · " + (t.tema || "")].concat(t.vaje.map(function (v) {
        var od = m; m += +v.minute || 0; return "  " + od + "'–" + m + "'  " + poId[v.id].n + (v.zakaj ? " – " + v.zakaj : "");
      })).join("\\n");
    }).join("\\n\\n") + (j.opomba ? "\\n\\n" + j.opomba : "");
  }
  function izrisi(j, opozorila) {
    izid.textContent = "";
    if (j.opomba) izid.appendChild(el("p", "rounded-xl border border-emerald-800 bg-emerald-950/30 p-3 text-sm text-emerald-100", j.opomba));
    opozorila.forEach(function (o) { izid.appendChild(el("p", "mt-2 text-xs text-amber-300", "⚠ " + o)); });
    j.treningi.forEach(function (t) {
      var k = el("section", "mt-4 rounded-2xl border border-slate-700 bg-slate-900/60 p-4");
      k.appendChild(el("h3", "text-lg font-bold", (t.dan || "") + " · " + (t.ura || "") + " · " + (t.trajanje || "") + " min"));
      if (t.tema) k.appendChild(el("p", "text-sm text-slate-300", t.tema));
      var m = 0;
      t.vaje.forEach(function (v) {
        var x = poId[v.id], od = m; m += +v.minute || 0;
        var vr = el("div", "mt-3 border-l-4 pl-3"); vr.style.borderColor = BARVA[x.c];
        var g = el("div", "flex flex-wrap items-center gap-2");
        g.appendChild(el("span", "text-xs text-slate-400", od + "'–" + m + "'"));
        var z = el("span", "rounded px-1.5 py-0.5 text-[11px] font-bold text-white", CILJ[x.c] + " · " + x.p); z.style.background = BARVA[x.c]; g.appendChild(z);
        vr.appendChild(g);
        vr.appendChild(el("p", "mt-1 font-semibold text-slate-100", x.n));
        if (v.zakaj) vr.appendChild(el("p", "text-sm text-emerald-200", "Zakaj danes: " + v.zakaj));
        vr.appendChild(el("p", "text-sm text-slate-300", "🎯 " + x.cilj));
        var det = el("p", "text-xs text-slate-400", [x.prostor, x.igralci, x.intervali].filter(Boolean).join(" · ")); vr.appendChild(det);
        var a = el("a", "text-xs font-semibold text-blue-300 hover:underline", "Opis in diagram vaje →"); a.href = povezava(x.id); vr.appendChild(a);
        k.appendChild(vr);
      });
      izid.appendChild(k);
    });
    var kop = el("button", "mt-4 rounded-lg border border-slate-600 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-800", "Kopiraj kot besedilo");
    kop.type = "button";
    kop.onclick = function () { var b = kotBesedilo(j); if (navigator.clipboard) navigator.clipboard.writeText(b).then(function () { kop.textContent = "Kopirano ✓"; }, function () { kop.textContent = "Kopiranje ni uspelo"; }); };
    izid.appendChild(kop);
    popravek.hidden = false;
  }
  function vprasaj(sporocila, gumb) {
    if (!sample) { sporoci("Pomočnik deluje v aplikaciji na claude.ai, ko ste prijavljeni.", true); return; }
    gumb.disabled = true; sporoci("Pomočnik sestavlja treninge … (do 1 min)");
    sample.json(sporocila, { modelTier: "default" }).then(function (j) {
      var op = preveri(j);
      zgodovina = sporocila.concat([{ role: "assistant", content: JSON.stringify(j) }]); zadnji = j;
      izrisi(j, op); sporoci("Pripravljeno. Preveri treninge – odločitev ostane trenerju.");
    }).catch(function (e) {
      var c = e && e.code;
      sporoci(c === "not_granted" ? "Dostop do pomočnika ni odobren." : c === "rate_limited" ? "Preveč zahtev – poskusite čez nekaj minut." : "Napaka: " + ((e && e.message) || "neznana"), true);
    }).then(function () { gumb.disabled = false; });
  }
  var danes = new Date(); $("#pm-datum").value = ponedeljek(danes.toISOString().slice(0, 10) < "2027-01-11" ? "2027-01-11" : danes.toISOString().slice(0, 10));
  var gS = $("#pm-sestavi"), gP = $("#pm-popravi");
  if (window.claude && typeof window.claude.use === "function") window.claude.use("sample").then(function (s) { sample = s; if (!s) sporoci("Pomočnik tukaj ni na voljo (odprite aplikacijo na claude.ai in se prijavite).", true); });
  else sporoci("Pomočnik deluje v aplikaciji na claude.ai, ko ste prijavljeni.", true);
  gS.onclick = function () { vprasaj([{ role: "user", content: navodila() }], gS); };
  gP.onclick = function () {
    var t = $("#pm-popravek").value.trim(); if (!t || !zgodovina) return;
    vprasaj(zgodovina.concat([{ role: "user", content: "Popravek trenerja: " + t + "\\nUpoštevaj ista pravila in banko. Vrni celoten JSON v isti obliki." }]), gP);
  };
})();`;

const polje = "mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100";

export default function PomocnikPage() {
  return (
    <>
      <Navbar />
      <main id="pomocnik-app" className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <p className="text-sm uppercase tracking-widest text-blue-400">AI Trener Jani · prototip</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">AI pomočnik: teden treningov</h1>
        <p className="mt-2 max-w-3xl text-slate-300">Vpiši urnik tedna. Pomočnik pogleda periodizacijo in sestavi treninge samo iz naše banke {PM_VAJE.length} vaj – vsaka s ciljem in povezavo do opisa in diagrama. Imen igralcev ne pozna.</p>
        <div className="mt-6 grid gap-3 rounded-2xl border border-slate-700 bg-slate-900/60 p-4 sm:grid-cols-2">
          <label className="text-sm text-slate-300">Teden od (ponedeljek)<input id="pm-datum" type="date" min="2027-01-11" max="2027-06-14" className={polje} /></label>
          <label className="text-sm text-slate-300">Tekma<input id="pm-tekma" type="text" placeholder="npr. sobota 10:00, gostovanje" className={polje} /></label>
          <label className="text-sm text-slate-300 sm:col-span-2">Treningi (dan, ura, trajanje)<input id="pm-treningi" type="text" defaultValue="pon 17:00 60 min; sre 19:45 75 min; pet 18:00 60 min" className={polje} /></label>
          <label className="text-sm text-slate-300">Igralci<input id="pm-igralci" type="number" min="8" max="40" defaultValue={28} className={polje} /></label>
          <label className="text-sm text-slate-300">Vratarji<input id="pm-vratarji" type="number" min="0" max="5" defaultValue={3} className={polje} /></label>
          <label className="text-sm text-slate-300 sm:col-span-2">Prostor<input id="pm-prostor" type="text" defaultValue="65 × 30 m (pol igrišča), umetna trava" className={polje} /></label>
          <label className="text-sm text-slate-300 sm:col-span-2">Opombe (neobvezno)<input id="pm-opombe" type="text" placeholder="npr. več poudarka na pritisku, 4 igralci po bolezni" className={polje} /></label>
          <div className="sm:col-span-2"><button id="pm-sestavi" type="button" className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500 disabled:opacity-50">Sestavi teden</button></div>
        </div>
        <p id="pm-stanje" className="mt-3 text-sm text-slate-400" aria-live="polite" />
        <div id="pm-izid" />
        <div id="pm-popravek-blok" hidden className="mt-6 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
          <label className="text-sm text-slate-300">Popravek<input id="pm-popravek" type="text" placeholder="npr. v sredo dežuje, samo 18 igralcev" className={polje} /></label>
          <button id="pm-popravi" type="button" className="mt-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-600 disabled:opacity-50">Popravi treninge</button>
        </div>
        <p className="mt-8 rounded-xl border border-amber-900/60 bg-amber-950/30 p-4 text-sm text-amber-100">Prototip: deluje v aplikaciji na claude.ai za prijavljene uporabnike, klic gre prek računa tistega, ki pomočnika uporablja. Stran preveri, da so vse vaje iz banke in da se minute seštejejo; odločitev in prilagoditev na igrišču ostaneta trenerju.</p>
        <ZaganjalnikSkripte koda={skripta} />
      </main>
    </>
  );
}
