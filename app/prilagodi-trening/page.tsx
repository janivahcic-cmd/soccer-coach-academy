import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { IME_STRANI } from "@/lib/sistem";
import { PR_TRENINGI, PR_BANKA, PR_KBZ } from "@/lib/prilagodi";

export const metadata: Metadata = { title: `Prilagodi trening prostoru – ${IME_STRANI}` };

const podatki = JSON.stringify({ tr: PR_TRENINGI, banka: PR_BANKA, kbz: PR_KBZ }).replace(/</g, "\\u003c");

// Vanilla skripta (v artifaktu teče brez Reacta). Pravila: cilj, tema, ogrevanje in obdobje ostanejo;
// vsaka vaja dobi prilagoditev po razmerju potrebnega in razpoložljivega prostora, čas po prednostih obdobja.
const skripta = `(function () {
  var r = document.getElementById("prilagodi-app"); if (!r || r.dataset.ok) return; r.dataset.ok = "1";
  var D = ${podatki};
  var $ = function (s) { return r.querySelector(s); };
  var PROSTORI = {
    "VU": { ime: "VU – velika umetna trava (108 × 70 m)", s: 108, v: 70 },
    "VU12": { ime: "VU 1/2 – polovica velike umetne trave (54 × 70 m)", s: 54, v: 70 },
    "MU": { ime: "MU – mala umetna trava (53 × 33 m)", s: 53, v: 33 },
    "ODBOJ": { ime: "ODBOJ – igrišče z odbojnimi deskami (45 × 25 m)", s: 45, v: 25 },
    "ZUNAJ": { ime: "Zunaj – Holmerjeva steza 677 m, žagovina", s: 100, v: 6, proga: true }
  };
  try { var shr = JSON.parse(localStorage.getItem("pt-mere-sp2") || "{}"); Object.keys(shr).forEach(function (k) { if (PROSTORI[k]) { PROSTORI[k].s = shr[k].s; PROSTORI[k].v = shr[k].v; } }); } catch (e) {}
  var BARVA = { kondicija: "#dc2626", tehnika: "#d97706", taktika: "#15803d", uvod: "#64748b" };
  var CILJ = { kondicija: "Kondicija", tehnika: "Tehnika", taktika: "Taktika", uvod: "Ogrevanje/obnova" };
  var OBD = { pr1: "Pripravljalno obdobje 1", pr2: "Pripravljalno obdobje 2", tek: "Tekmovalna sezona" };
  var PREDNOST = { pr1: ["tehnika", "taktika", "kondicija"], pr2: ["tehnika", "kondicija", "taktika"], tek: ["kondicija", "tehnika", "taktika"] };
  var sample = null, zadnji = null;
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function link(id) { var dat = id < "2027-03-14" ? "zima" : "pomlad"; if (/\\.html$/.test(location.pathname) || location.protocol === "blob:") return dat + ".html#pv-" + id; return (dat === "zima" ? "/zimske-priprave" : "/tekmovalna-sezona") + "#pv-" + id; }
  function linkKbz(id) { if (/\\.html$/.test(location.pathname) || location.protocol === "blob:") return "nacrt.html#" + id; return "/priprave#" + id; }
  var selT = $("#pt-trening");
  D.tr.forEach(function (t) { var o = el("option", "", t.dan + (t.teden ? " · " + t.teden : "") + " · " + t.tema.slice(0, 60)); o.value = t.id; selT.appendChild(o); });
  var danes = new Date().toISOString().slice(0, 10), prvi = D.tr.find(function (t) { return t.id.slice(0, 10) >= danes; }) || D.tr[0]; selT.value = prvi.id;
  var selP = $("#pt-prostor"); Object.keys(PROSTORI).forEach(function (k) { var o = el("option", "", PROSTORI[k].ime); o.value = k; selP.appendChild(o); }); selP.value = "VU12";
  function naloziMere() { var p = PROSTORI[selP.value]; $("#pt-s").value = p.s; $("#pt-v").value = p.v; $("#pt-mere").hidden = !!p.proga; }
  function naloziTrening() { var t = D.tr.find(function (x) { return x.id === selT.value; }); $("#pt-trajanje").value = t.trajanje; $("#pt-plan").textContent = "V načrtu: " + t.trajanje + " min · " + t.ura + " · " + t.lokacija; }
  selP.onchange = naloziMere; selT.onchange = naloziTrening; naloziMere(); naloziTrening();
  $("#pt-skupina").onchange = function () { var g = this.value; $("#pt-igralci").value = g === "A" ? 16 : g === "B" ? 14 : 28; };

  function zamenjava(t, v, avail, dmax, k, uporabljene) {
    var kand = D.banka.filter(function (b) { return b.o === t.o && b.c === v.c && b.pl * k <= avail * 1.05 && b.dol <= dmax * 1.05 && !uporabljene[b.n]; });
    kand.sort(function (a, b) { return ((b.p === v.p) - (a.p === v.p)) * 100 + Math.abs(a.m - v.m) - Math.abs(b.m - v.m); });
    return kand[0];
  }
  function izberiKbz(t, uporabljene, i) {
    var tip = (t.ogr || "").toLowerCase();
    var red = /pospešek|hitrost/.test(tip) ? ["hitrost", "moc", "rsa", "preventiva"] : /sprememba smeri/.test(tip) ? ["moc", "hitrost", "rsa", "preventiva"] : ["rsa", "hitrost", "moc", "preventiva"];
    var ok = function (x) { return !uporabljene[x.id] && !/^Priprava/.test(x.n) && x.blok !== "test" && x.blok !== "zaznavanje" && (t.o === "tek" || !t.teden || x.tedni.indexOf(t.teden) >= 0); };
    for (var j = 0; j < red.length; j++) {
      var b = red[(i + j) % red.length];
      if (t.o === "tek" && b === "rsa" && /MD-1|pred igro/i.test(t.cilj + tip)) continue;
      var k = D.kbz.filter(function (x) { return x.blok === b && ok(x); });
      if (k.length) return k[0];
    }
    return null;
  }

  // Samodejni izbor: za vsako glavno mesto najboljša vaja iz banke istega obdobja, istega dne v tednu (MD) in istega cilja.
  var SIBKO = {
    protinapad: { p: ["Prehodi", "Obramba in blok", "Pritisk in protipritisk"], ime: "prejeti goli iz protinapada" },
    priloznosti: { p: ["Napad in kombinacije", "Gradnja in igra med linijami"], ime: "premalo priložnosti" },
    zakljucek: { p: ["Zaključevanje", "1v1 in finta"], ime: "slab zaključek" },
    standardne: { p: ["Standardne situacije"], ime: "standardne situacije" },
    dvoboji: { p: ["1v1 in finta", "Moč, pliometrija, preventiva"], ime: "izgubljeni dvoboji" },
    kondicija: { p: ["Ponavljajoči šprinti", "Male igre (specialna vzdržljivost)", "Aerobna moč"], ime: "padec v 2. polčasu" },
    posest: { p: ["Rondo in posest", "Podaja, sprejem, prvi dotik", "Gradnja in igra med linijami"], ime: "izgubljene žoge pod pritiskom" }
  };
  function dan(id) { return new Date(id.slice(0, 10) + "T12:00:00Z").getUTCDay(); }
  function samodejno(t, avail, dmax, k, razmere, izid, sibke, skupina) {
    var dt = dan(t.id), od7 = new Date(Date.parse(t.id.slice(0, 10)) - 7 * 864e5).toISOString().slice(0, 10);
    var nedavne = {}; D.tr.forEach(function (x) { if (x.id < t.id && x.id.slice(0, 10) >= od7) x.vaje.forEach(function (v) { nedavne[v.n] = 1; }); });
    var bazen = []; var videne = {};
    D.tr.forEach(function (x) { if (x.o !== t.o || dan(x.id) !== dt) return; x.vaje.forEach(function (v) { if (v.d === "glavni" && !videne[v.n]) { videne[v.n] = 1; bazen.push(Object.assign({ src: x.id }, v)); } }); });
    var mul = (izid === "poraz" ? 1.5 : izid === "remi" ? 1.2 : 1) * (skupina === "A" ? 1.3 : 1);
    var imaSibke = Object.keys(sibke).some(function (x) { return sibke[x]; });
    var vNacrtu = {}; t.vaje.forEach(function (v) { vNacrtu[v.n] = 1; });
    function ocena(c, plan) {
      var r = [], sc = 0, je = c.n === plan.n;
      if (je) { sc += izid === "zmaga" ? 50 : 35; if (skupina === "B" && plan.c === "taktika") sc -= 10; }
      if (c.pl) {
        var ra = avail / (c.pl * k);
        if (c.dol > dmax * 1.05 && !/^(Hitrost|Kratki|Leteči|Aktivacija|Reakcijski)/.test(c.n)) { sc -= 100; r.push("ne gre v prostor"); }
        else if (ra >= 0.85) { sc += 20; if (!je) r.push("ustreza prostoru brez pomanjšanja"); }
        else if (ra >= 0.5) sc += 5;
        else sc -= 60;
      } else sc += 20;
      Object.keys(sibke).forEach(function (s) { if (sibke[s] && SIBKO[s].p.indexOf(c.p) >= 0) { sc += 30 * mul; r.push("cilja šibko točko: " + SIBKO[s].ime); } });
      if (razmere === "sneg" && /1v1|šprint|drsn/i.test(c.n + c.p)) sc -= 25;
      if (razmere === "dez" && /drsn|glav/i.test(c.n)) sc -= 10;
      if (razmere === "vroce" && c.c === "kondicija" && c.m >= 15) sc -= 15;
      if (!je && nedavne[c.n]) sc -= 20;
      if (!je && c.p === plan.p) sc += 10;
      if (!je && plan.c === "kondicija") sc -= c.p === plan.p ? 30 : 200;
      if (skupina === "B" && /^(1v1|Podaja|Zaključ|Rondo)/.test(c.p)) { sc += 35; if (!je) r.push("razvojna skupina: več dotikov in tehnike"); }
      if (skupina === "A" && je) sc += 5;
      sc -= Math.abs(c.m - plan.m) * 0.5;
      return { c: c, sc: sc, r: r };
    }
    var predlogi = t.vaje.map(function (plan, idx) {
      if (plan.d !== "glavni" || plan.p === "Igra in interna tekma" || /^(\d+v\d+|Igra|11v11)/.test(plan.n) && idx === t.vaje.length - 2) return null;
      var lastna = ocena(Object.assign({ src: t.id }, plan), plan), naj = lastna;
      bazen.forEach(function (c) { if ((c.c !== plan.c && !(skupina === "B" && plan.c === "taktika" && c.c === "tehnika")) || vNacrtu[c.n]) return; var o = ocena(c, plan); if (o.sc > naj.sc) naj = o; });
      return naj === lastna ? null : { idx: idx, naj: naj, korist: naj.sc - lastna.sc };
    }).filter(function (x) { return x && x.korist >= 4; }).sort(function (a, b) { return b.korist - a.korist; });
    var naj2 = imaSibke ? 2 : 1, izbrane = {}, sprejeti = {};
    predlogi.forEach(function (x) { if (Object.keys(sprejeti).length < naj2 && !izbrane[x.naj.c.n]) { izbrane[x.naj.c.n] = 1; sprejeti[x.idx] = x.naj; } });
    return t.vaje.map(function (plan, idx) {
      var n = sprejeti[idx];
      if (!n) return { v: plan, razlogi: [] };
      return { v: Object.assign({}, n.c, { m: plan.m }), plan: plan, razlogi: n.r };
    });
  }

  function prilagodi() {
    var t = D.tr.find(function (x) { return x.id === selT.value; });
    var pk = selP.value, P = PROSTORI[pk];
    var s = +$("#pt-s").value || P.s, v = +$("#pt-v").value || P.v;
    if (!P.proga) { P.s = s; P.v = v; var sh = {}; Object.keys(PROSTORI).forEach(function (x) { sh[x] = { s: PROSTORI[x].s, v: PROSTORI[x].v }; }); try { localStorage.setItem("pt-mere-sp2", JSON.stringify(sh)); } catch (e) {} }
    var avail = s * v, dmax = Math.max(s, v), N = +$("#pt-igralci").value || 28, k = Math.min(1.5, Math.max(0.3, N / 28));
    var T = +$("#pt-trajanje").value || t.trajanje;
    var razmere = $("#pt-razmere").value, izid = $("#pt-izid-tekme").value, sibke = {};
    Array.prototype.forEach.call(r.querySelectorAll(".pt-sibko"), function (c) { sibke[c.value] = c.checked; });
    var auto = $("#pt-auto").checked && !P.proga, skupina = $("#pt-skupina").value;
    var izbor = auto ? samodejno(t, avail, dmax, k, razmere, izid, sibke, skupina) : t.vaje.map(function (x) { return { v: x, razlogi: [] }; });
    var vaje = izbor.map(function (z) { return { o: z.v, m: z.v.m, opomba: "", znak: "✓", nova: null, kbz: null, plan: z.plan || null, razlogi: z.razlogi }; });
    var uporabljene = {}; vaje.forEach(function (w) { uporabljene[w.o.n] = 1; });
    var splosno = [], nKbz = 0;
    // 1) Prostor
    vaje.forEach(function (w) {
      var x = w.o;
      if (x.d === "zakljucni") { w.opomba = "Ob igrišču ali na robu prostora."; return; }
      if (P.proga) {
        if (x.d === "uvodni") { w.znak = "↘"; w.opomba = "Segrevanje brez žoge po zaporedju dneva na progi (" + (t.ogr || "") + "); mobilnost, aktivacija in priprava kot v rubriki Ogrevanje."; return; }
        var kb = izberiKbz(t, uporabljene, nKbz++);
        if (kb) { uporabljene[kb.id] = 1; w.kbz = kb; w.znak = "↻"; w.opomba = "Na progi ni igralnega prostora → kondicija brez žoge: " + kb.namen; }
        else { w.znak = "✕"; w.opomba = "Ni izvedljivo na progi – prestavi na naslednji trening na igrišču."; }
        return;
      }
      if (!x.pl) return;
      var hitrost = /^(Hitrost|Kratki šprinti|Leteči|Aktivacija|Reakcijski|Test|Šprint)/.test(x.n) || (x.p === "Hitrost in pospešek" && !/Rondo/.test(x.n));
      var need = x.pl * k, ra = avail / need;
      if (x.dol > dmax * 1.05) {
        if (hitrost) { w.znak = "↘"; w.opomba = "Proga " + x.dol + " m je daljša od prostora (" + dmax + " m) → razdalja šprinta največ " + Math.floor(dmax - 5) + " m, raje več ponovitev s krajšim pospeškom (5–15 m)."; return; }
        ra = Math.min(ra, 0.2);
      }
      if (x.d === "uvodni" && ra < 1) { w.znak = "↘"; w.opomba = "Ogrevanje izvedi v manjšem krogu: segrevanje in mobilnost na mestu ali v vrstah, " + (ra < 0.5 ? "z žogo samo v parih." : "polja za vaje z žogo pomanjšaj na ~" + Math.round(Math.sqrt(ra) * 100) + " %."); return; }
      if (ra >= 1 && (hitrost || x.d === "uvodni")) { w.znak = "✓"; w.opomba = "Kot v načrtu" + (hitrost ? " – razdalje šprintov ostanejo, več prostora ne pomeni daljših šprintov." : "."); }
      else if (ra >= 1.3 && skupina === "A") { w.znak = "✓"; w.opomba = "Prostora je dovolj: polja ostanejo na merah načrta (raven A – ne povečuj, manj časa za odločitev); postavi jih vnaprej, brez prestavljanja."; }
      else if (ra >= 1.3) { w.znak = "↗"; w.opomba = "Prostora je dovolj: postavi polje vnaprej ob ostalih (brez prestavljanja). Po želji ga povečaj do ~" + Math.min(30, Math.round((Math.sqrt(ra) - 1) * 100)) + " % (" + (x.c === "kondicija" ? "več teka, višja obremenitev" : "več časa za odločitev – lažje; za težje ostani pri merah načrta") + ") ali dodaj vzporedno polje za manj čakanja."; }
      else if (ra >= 0.85) { w.znak = "✓"; w.opomba = "Kot v načrtu."; }
      else if (ra >= 0.5) { var f = Math.round(Math.sqrt(ra) * 100); w.znak = "↘"; w.opomba = "Pomanjšaj polja na ~" + f + " % dolžine in širine" + (x.c === "kondicija" ? "; intenzivnost naraste – serije skrajšaj za ~20 %, odmor ostane." : x.c === "taktika" ? "; manj časa za odločitev – omeji dotike šele v drugi seriji." : "."); }
      else if (ra >= 0.25) { w.znak = "⇄"; w.opomba = "Premalo prostora za vse hkrati → 2 vala: polovica ekipe izvaja vajo (polja na ~" + Math.round(Math.sqrt(ra * 2) * 100) + " %), druga polovica ob strani tehnika v parih ali moč s težo telesa; menjava na polovici časa."; }
      else {
        var z = zamenjava(t, x, avail, dmax, k, uporabljene);
        if (z) { uporabljene[z.n] = 1; w.nova = z; w.znak = "↻"; w.opomba = "Vaja potrebuje ~" + Math.round(need) + " m² (na voljo " + avail + " m²) → zamenjava z vajo z istim ciljem (" + CILJ[z.c] + (z.p ? " · " + z.p : "") + ") iz istega obdobja."; }
        else { w.znak = "⇄"; w.opomba = "Ni primerne zamenjave → 2–3 valovi na pomanjšanem polju, ostali ob strani tehnika v parih."; }
      }
    });
    // 2) Čas
    var P0 = vaje.reduce(function (a, w) { return a + w.m; }, 0);
    if (T < P0) {
      var uv = vaje.filter(function (w) { return w.o.d === "uvodni"; }), za = vaje.filter(function (w) { return w.o.d === "zakljucni"; });
      uv.forEach(function (w) { w.m = Math.max(10, Math.min(w.m, Math.round(w.m * T / P0))); });
      za.forEach(function (w) { w.m = Math.max(5, Math.min(w.m, Math.round(w.m * T / P0))); });
      var gl = vaje.filter(function (w) { return w.o.d === "glavni" && w.znak !== "✕"; });
      var red = PREDNOST[t.o];
      for (;;) {
        var proracun = T - uv.concat(za).reduce(function (a, w) { return a + w.m; }, 0);
        var vs = gl.reduce(function (a, w) { return a + w.o.m; }, 0) || 1;
        gl.forEach(function (w) { w.m = Math.max(1, Math.round(w.o.m * proracun / vs)); });
        if (gl.length <= 1 || gl.every(function (w) { return w.m >= 8; })) break;
        var zasc = function (w) { return /Hitrost|Test|šprint/.test(w.o.n + w.o.p) ? 9 : red.indexOf(w.nova ? w.nova.c : w.o.c); };
        var izpadi = gl.slice().sort(function (a, b) { return zasc(a) - zasc(b) || a.o.m - b.o.m; })[0];
        izpadi.znak = "✕"; izpadi.opomba = "Izpuščeno zaradi krajšega treninga (najnižja prednost v obdobju: " + OBD[t.o].toLowerCase() + ")."; izpadi.m = 0;
        gl = gl.filter(function (w) { return w !== izpadi; });
      }
      var raz = T - vaje.reduce(function (a, w) { return a + w.m; }, 0);
      if (gl.length && raz) { var na = gl.slice().sort(function (a, b) { return b.m - a.m; })[0]; na.m += raz; }
      gl.forEach(function (w) { if (w.m < w.o.m) w.opomba = (w.opomba && w.opomba !== "Kot v načrtu." ? w.opomba + " " : "") + "✂ Skrajšano z " + w.o.m + "′ na " + w.m + "′ (ena serija manj, odmori ostanejo)."; });
      splosno.push("Trening je krajši (" + T + " namesto " + P0 + " min): ogrevanje najmanj 10′, ohlajanje najmanj 5′, glavni del skrajšan po prednostih obdobja.");
    } else if (T > P0) {
      var igre = vaje.filter(function (w) { return w.o.d === "glavni" && (w.o.c === "taktika" || /igra|Igra/.test(w.o.n)); });
      var cilj = (igre.length ? igre : vaje.filter(function (w) { return w.o.d === "glavni"; })).slice(-1)[0];
      if (cilj) { cilj.m += T - P0; cilj.opomba = (cilj.opomba && cilj.opomba !== "Kot v načrtu." ? cilj.opomba + " " : "") + "+" + (T - P0) + "′ (podaljšana zadnja igralna vaja – prenos v igro)."; }
    }
    vaje.forEach(function (w) {
      if (!skupina || w.znak === "✕" || w.kbz || w.o.d !== "glavni") return;
      var x = w.o, dod = "", bp = function (t) { return String(t || "").replace(/[.\s]+$/, ""); };
      if (skupina === "A") dod = "Skupina A – najvišja raven: " + bp(x.rA || x.prog || "manjši prostor, omejitev dotikov, tekmovalno točkovanje") + (x.c === "kondicija" ? " (volumen po načrtu dneva, intenzivnost največja)." : "; tempo tekme, točkovanje za napake, ki se kažejo na tekmah.");
      else dod = "Skupina B – homogene podskupine po ravni: najšibkejši " + bp(x.rC || "lažja različica") + "; srednji po zapisu; najboljši " + bp(x.rA || "težja različica") + "." + (x.c === "kondicija" ? " Ena serija manj (−20 %)." : " Vsak igralec popravlja eno svojo pomanjkljivost.");
      w.opomba = (w.opomba && w.opomba !== "Kot v načrtu." ? w.opomba + " " : "") + dod;
    });
    if (auto) { var zam = vaje.filter(function (w) { return w.plan; }).length; splosno.push("Samodejni izbor: " + (zam ? (zam === 1 ? "1 vaja zamenjana z boljšo" : zam === 2 ? "2 vaji zamenjani z boljšima" : zam + " vaje zamenjane z boljšimi") + " za ta dan" : "vaje iz načrta so najboljša izbira za ta dan") + " (isto obdobje, isti dan v tednu – enaka obremenitev, isti cilj vaje)."); }
    if (razmere === "sneg") splosno.push("Sneg ali zmrznjena podlaga: brez največjih šprintov in drsnih startov, daljše ogrevanje, manj stoječih pavz.");
    if (razmere === "dez") splosno.push("Dež: mokra žoga je hitrejša – manj udarcev z glavo, previdno pri spremembah smeri, rezervna oblačila.");
    if (razmere === "vroce") splosno.push("Vročina: odmor za pitje na 15 min, krajše serije kondicije, trening v senci, če je možno.");
    if (izid === "poraz" || izid === "remi") splosno.push("Po " + (izid === "poraz" ? "porazu" : "remiju") + " več poudarka na šibkih točkah zadnje tekme, okvir obremenitve ostane.");
    if (izid === "zmaga") splosno.push("Po zmagi ostane načrt dneva čim bolj nespremenjen – ponovi, kar deluje.");
    if (skupina === "A") splosno.push("Skupina A (tekmovalna): vse vaje na najvišji ravni (različica A – manj prostora, manj dotikov, več pritiska), tempo in točkovanje tekme. Fokus: vrhunska priprava na tekmo in odpravljanje pomanjkljivosti, ki se kažejo v igri – označi jih zgoraj, dobijo dodatno prednost pri izboru. Obremenitev ostane po dnevu (MD), več je kakovosti, ne obsega.");
    if (skupina === "B") splosno.push("Skupina B (razvojna): razdeli v homogene podskupine po ravni (npr. 3 × 4–5 igralcev), vsaka igra svojo različico vaje (C / B / A) – igralci se merijo z enako močnimi. Fokus: razvoj in odpravljanje pomanjkljivosti posameznika (vsak ima en cilj dneva in ga na koncu oceni), več dotikov, ena taktična naloga naenkrat, kondicija −20 % volumna za pozne in hitro rastoče. Kdor dvakrat zapored obvlada raven, napreduje v višjo podskupino.");
    if (N !== 28) splosno.push("Igralcev " + N + " (načrt za 28): število skupin in polj prilagodi sorazmerno (≈ " + Math.round(k * 100) + " %), velikost polja na skupino ostane.");
    if (P.proga) splosno.push("Steza 677 m, žagovina: šprinti in poskoki na ravnem delu (označi 30–40 m s stožci), ostre spremembe smeri samo pri suhi podlagi; žogo vzemi za 10′ tehnike v parih ob stezi, če je prostor.");
    if (P.proga) splosno.push("Na progi taktični cilj dneva ostane za naslednji trening na igrišču; kondicija brez žoge ohrani obremenitev obdobja.");
    zadnji = { t: t, P: P, s: s, v: v, T: T, N: N, vaje: vaje, splosno: splosno };
    izrisi(zadnji);
  }

  function ime(w) { return w.kbz ? w.kbz.n : w.nova ? w.nova.n : w.o.n; }
  function izrisi(z) {
    var izid = $("#pt-izid"); izid.textContent = "";
    var t = z.t, k = el("section", "pt-list mt-6 rounded-2xl border border-slate-700 bg-slate-900/60 p-4");
    k.appendChild(el("p", "text-xs font-bold uppercase tracking-wide text-blue-300", OBD[t.o] + (t.teden ? " · " + t.teden : "")));
    k.appendChild(el("h2", "text-2xl font-bold", t.dan + " 2027 · " + z.T + " min · " + z.P.ime.replace(/ \\([^)]*\\)$/, "") + (z.P.proga ? "" : " (" + z.s + " × " + z.v + " m)")));
    k.appendChild(el("p", "mt-1 text-sm text-slate-300", "Tema: " + t.tema));
    k.appendChild(el("p", "text-sm text-slate-300", "🎯 Cilj (ostane): " + t.cilj));
    if (t.ogr) k.appendChild(el("p", "mt-1 text-sm text-orange-200", "🔥 Ogrevanje: " + t.ogr));
    z.splosno.forEach(function (x) { k.appendChild(el("p", "mt-2 rounded-lg border border-amber-800 bg-amber-950/30 p-2 text-xs text-amber-100", "ℹ️ " + x)); });
    var m = 0;
    z.vaje.forEach(function (w) {
      var vr = el("div", "mt-3 border-l-4 pl-3" + (w.znak === "✕" ? " opacity-60" : "")); vr.style.borderColor = BARVA[w.nova ? w.nova.c : w.kbz ? "kondicija" : w.o.c];
      var od = m; m += w.m;
      var g = el("div", "flex flex-wrap items-center gap-2");
      g.appendChild(el("span", "w-16 text-xs tabular-nums text-slate-400", w.znak === "✕" ? "—" : od + "′–" + m + "′"));
      g.appendChild(el("span", "rounded bg-slate-800 px-1.5 py-0.5 text-xs font-bold", w.znak));
      g.appendChild(el("span", "font-semibold text-slate-100", ime(w)));
      vr.appendChild(g);
      if (w.nova || w.kbz) vr.appendChild(el("p", "text-xs text-slate-400 line-through", "V načrtu: " + w.o.n));
      else if (w.plan) vr.appendChild(el("p", "text-xs text-slate-400 line-through", "V načrtu: " + w.plan.n));
      if (w.plan) vr.appendChild(el("p", "text-sm text-sky-200", "★ Izbrano namesto vaje iz načrta: " + (w.razlogi.length ? w.razlogi.join(" · ") : "isti cilj, boljše ujemanje s prostorom in tednom")));
      if (w.opomba) vr.appendChild(el("p", "text-sm text-emerald-200", w.opomba));
      vr.appendChild(el("p", "text-xs text-slate-400", "Načrt: " + w.o.prostor + (w.o.igralci ? " · " + w.o.igralci : "")));
      var a = el("a", "text-xs font-semibold text-blue-300 hover:underline", "Opis in diagram →");
      a.href = w.kbz ? linkKbz(w.kbz.id) : link(w.nova ? w.nova.id : (w.o.src || t.id) + "-" + w.o.st); vr.appendChild(a);
      var ai = el("p", "pt-ai text-sm text-sky-200"); ai.dataset.st = w.o.st; vr.appendChild(ai);
      k.appendChild(vr);
    });
    izid.appendChild(k);
    var gumbi = el("div", "pt-gumbi mt-3 flex flex-wrap gap-2");
    var tisk = el("button", "rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:bg-slate-800", "🖨️ Natisni / PDF"); tisk.type = "button"; tisk.onclick = function () { window.print(); };
    var kop = el("button", "rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:bg-slate-800", "Kopiraj kot besedilo"); kop.type = "button";
    kop.onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText(besedilo(z)).then(function () { kop.textContent = "Kopirano ✓"; }); };
    var aiB = el("button", "rounded-lg bg-sky-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-sky-600 disabled:opacity-50", "🤖 AI: preveri in dopolni"); aiB.type = "button"; aiB.onclick = function () { ai(z, aiB); };
    gumbi.appendChild(tisk); gumbi.appendChild(kop); gumbi.appendChild(aiB); izid.appendChild(gumbi);
  }
  function besedilo(z) {
    var m = 0;
    return [z.t.dan + " · " + z.T + " min · " + z.P.ime + (z.P.proga ? "" : " " + z.s + "×" + z.v + " m"), "Cilj: " + z.t.cilj, z.t.ogr ? "Ogrevanje: " + z.t.ogr : ""].concat(z.splosno).concat(z.vaje.map(function (w) {
      var od = m; m += w.m; return (w.znak === "✕" ? "  —  " : "  " + od + "'–" + m + "'  ") + w.znak + " " + ime(w) + (w.opomba ? " – " + w.opomba : "");
    })).filter(Boolean).join("\\n");
  }
  function ai(z, gumb) {
    var st = $("#pt-stanje");
    if (!sample) { st.textContent = "AI deluje v aplikaciji na claude.ai, ko ste prijavljeni. Prilagoditev zgoraj je narejena brez AI."; return; }
    gumb.disabled = true; st.textContent = "AI pregleduje prilagoditev … (do 1 min)";
    var poziv = ["Si pomočnik trenerja ekipe U-15 (1-4-3-3). Spodaj je trening, prilagojen dodeljenemu prostoru in času. Ne dodajaj novih vaj in ne spreminjaj ciljev ali obdobja.",
      "Za vsako vajo v enem kratkem stavku predlagaj konkretno organizacijo v tem prostoru (mere polj, število skupin, kje stoji katera skupina) in varnostno opombo, če je potrebna. Piši v slovenščini.",
      "Varnost U-15: brez odraslih intervalnih protokolov, glava največ 10 na vajo, drsni start samo od strani.", "", besedilo(z), "",
      'Vrni JSON: {"opombe":[{"st":1,"opomba":"…"}],"splosno":"en stavek"}'].join("\\n");
    sample.json([{ role: "user", content: poziv }], { modelTier: "default" }).then(function (j) {
      (j.opombe || []).forEach(function (o) { var p = r.querySelector('.pt-ai[data-st="' + o.st + '"]'); if (p) p.textContent = "🤖 " + o.opomba; });
      st.textContent = j.splosno ? "🤖 " + j.splosno : "AI opombe so dodane pod vajami.";
    }).catch(function (e) { st.textContent = "AI ni uspel: " + ((e && e.message) || "neznana napaka"); }).then(function () { gumb.disabled = false; });
  }
  if (window.claude && typeof window.claude.use === "function") window.claude.use("sample").then(function (s) { sample = s; });
  $("#pt-pripravi").onclick = prilagodi;
})();`;

const polje = "mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100";

export default function PrilagodiTreningPage() {
  return (
    <>
      <Navbar />
      <main id="prilagodi-app" className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <p className="text-sm uppercase tracking-widest text-blue-400">Treningi · orodje</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Prilagodi trening prostoru</h1>
        <p className="mt-2 max-w-3xl text-slate-300">Izberi trening in prostor, ki ga je urnik dodelil. Cilj, tema, ogrevanje in obdobje ostanejo. Orodje samo izbere najboljše vaje iz banke za ta prostor, razmere, dan v tednu in šibke točke zadnje tekme, nato jih prilagodi prostoru, času in številu igralcev.</p>
        <div className="pt-vnos mt-6 grid gap-3 rounded-2xl border border-slate-700 bg-slate-900/60 p-4 sm:grid-cols-2">
          <label className="text-sm text-slate-300 sm:col-span-2">Trening<select id="pt-trening" className={polje} /></label>
          <p id="pt-plan" className="text-xs text-slate-400 sm:col-span-2" />
          <label className="text-sm text-slate-300 sm:col-span-2">Prostor po urniku<select id="pt-prostor" className={polje} /></label>
          <div id="pt-mere" className="grid grid-cols-2 gap-3 sm:col-span-2">
            <label className="text-sm text-slate-300">Dolžina (m)<input id="pt-s" type="number" min="10" max="120" className={polje} /></label>
            <label className="text-sm text-slate-300">Širina (m)<input id="pt-v" type="number" min="8" max="80" className={polje} /></label>
            <p className="col-span-2 text-xs text-slate-400">Mere po prostoru: VU 108 × 70, VU 1/2 54 × 70, MU 53 × 33, ODBOJ 45 × 25 m. Če jih popraviš, si jih orodje zapomni.</p>
          </div>
          <label className="text-sm text-slate-300">Trajanje (min)<input id="pt-trajanje" type="number" min="30" max="120" className={polje} /></label>
          <label className="text-sm text-slate-300">Igralci (brez vratarjev)<input id="pt-igralci" type="number" min="8" max="40" defaultValue={28} className={polje} /></label>
          <label className="text-sm text-slate-300 sm:col-span-2">Skupina<select id="pt-skupina" className={polje}><option value="">Cela ekipa U-15</option><option value="A">Skupina A – tekmovalna</option><option value="B">Skupina B – igralci v razvoju</option></select></label>
          <label className="text-sm text-slate-300">Razmere<select id="pt-razmere" className={polje}><option value="suho">Suho, običajno</option><option value="dez">Dež, mokra podlaga</option><option value="sneg">Sneg ali zmrznjeno</option><option value="vroce">Vročina</option></select></label>
          <label className="text-sm text-slate-300">Zadnja tekma<select id="pt-izid-tekme" className={polje}><option value="">Ni podatka</option><option value="zmaga">Zmaga</option><option value="remi">Remi</option><option value="poraz">Poraz</option></select></label>
          <fieldset className="text-sm text-slate-300 sm:col-span-2"><legend>Kaj je šepalo na zadnji tekmi (neobvezno)</legend>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
              {[["protinapad", "prejeti goli iz protinapada"], ["priloznosti", "premalo priložnosti"], ["zakljucek", "slab zaključek"], ["standardne", "standardne situacije"], ["dvoboji", "izgubljeni dvoboji"], ["kondicija", "padec v 2. polčasu"], ["posest", "izgubljene žoge pod pritiskom"]].map(([v, t]) => (
                <label key={v} className="inline-flex items-center gap-1.5"><input type="checkbox" className="pt-sibko" value={v} />{t}</label>
              ))}
            </div>
          </fieldset>
          <label className="inline-flex items-center gap-2 text-sm font-semibold text-sky-200 sm:col-span-2"><input id="pt-auto" type="checkbox" defaultChecked />Samodejno izberi najboljše vaje (iz banke istega obdobja in dneva v tednu)</label>
          <div className="sm:col-span-2"><button id="pt-pripravi" type="button" className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500">Pripravi trening za ta prostor</button></div>
        </div>
        <p className="pt-vnos mt-3 text-xs text-slate-400">Znaki: ★ samodejno izbrana boljša vaja · ✓ kot v načrtu · ↗ več prostora · ↘ pomanjšaj · ⇄ v valovih · ↻ zamenjava z isto vrsto vaje · ✂ skrajšano · ✕ izpuščeno</p>
        <p id="pt-stanje" className="mt-3 text-sm text-slate-400" aria-live="polite" />
        <div id="pt-izid" />
        <style>{`@media print { nav, header, .pt-vnos, .pt-gumbi, #pt-stanje { display: none !important; } body { background: #fff !important; color: #000 !important; } .pt-list { border: 0 !important; background: #fff !important; } .pt-list * { color: #000 !important; } }`}</style>
        <ZaganjalnikSkripte koda={skripta} />
      </main>
    </>
  );
}
