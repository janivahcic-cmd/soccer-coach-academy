// Vanilla skripta orodja »Sestavi teden« (app/sestavi-teden). Podatki: window.__ST (vaje, tedni, testi),
// povezave vaj so v skritem seznamu [data-st-pov] (build jih prepiše v pravo datoteko artifakta).
export const skriptaSestaviTeden = String.raw`(function () {
  var R = document.getElementById("sestavi-teden-orodje"); if (!R || R.dataset.ok) return; R.dataset.ok = "1";
  var D = window.__ST, V = D.vaje, KLJ = "sestavi-teden";
  var POV = [].slice.call(R.querySelectorAll("[data-st-pov] a")).map(function (a) { return a.getAttribute("href"); });
  var DNI = ["Ponedeljek", "Torek", "Sreda", "Četrtek", "Petek", "Sobota", "Nedelja"], KR = ["pon", "tor", "sre", "čet", "pet", "sob", "ned"];
  var PROF = {
    "MD+1": { obr: "nizka", rpe: 2.5, rpeT: "2–3", pod: ["obnova", "rondo", "podaja"], ne: ["male-igre", "rsa", "hitrost", "moc", "pritisk"], opis: "Regeneracija: kdor je igral več kot 60 min, samo obnova; ostali kompenzacijski trening." },
    "MD+2": { obr: "srednja", rpe: 4.5, rpeT: "4–5", pod: ["podaja", "rondo", "gradnja", "aerobna", "zakljucek"], ne: ["rsa"], opis: "Ponovni vstop: tehnika in srednji prostori, brez maksimalnih naporov." },
    "MD-5": { obr: "srednje visoka", rpe: 5.5, rpeT: "5–6", pod: ["aerobna", "gradnja", "moc", "podaja", "igra"], ne: [], zad: ["igra"], opis: "Osnova tedna: aerobna moč z žogo in struktura igre." },
    "MD-4": { obr: "visoka", rpe: 6.5, rpeT: "6–7", pod: ["male-igre", "pritisk", "1v1", "moc", "prehodi", "igra"], ne: [], zad: ["male-igre", "igra"], opis: "Moč in mali prostori: največ dvobojev, pospeškov in zaviranj." },
    "MD-3": { obr: "srednje visoka", rpe: 6, rpeT: "6", pod: ["igra", "aerobna", "gradnja", "napad", "prehodi"], ne: ["rsa"], zad: ["igra"], opis: "Veliki prostori in vzdržljivost: model igre v večjih oblikah." },
    "MD-2": { obr: "srednja", rpe: 4.5, rpeT: "4–5", pod: ["napad", "gradnja", "zakljucek", "standardne", "podaja"], ne: ["male-igre", "rsa", "moc"], opis: "Taktične podrobnosti brez utrujenosti." },
    "MD-1": { obr: "nizka", rpe: 3.5, rpeT: "3–4", pod: ["hitrost", "standardne", "zakljucek", "rondo"], ne: ["male-igre", "aerobna", "rsa", "moc", "igra", "pritisk"], opis: "Svežina in hitrost: kratki napori, dolgi odmori, standardne situacije, navodila za tekmo." },
    "PRED-TESTI": { obr: "nizka do srednja", rpe: 4.5, rpeT: "≤ 5", pod: ["gradnja", "podaja", "rondo"], ne: ["male-igre", "rsa", "hitrost", "moc", "pritisk", "aerobna"], opis: "Dan pred testi: brez anaerobnih iger in maksimalnih šprintov." },
    "TEST": { obr: "testiranje", rpe: 7, rpeT: "test", pod: ["podaja", "rondo"], ne: ["male-igre", "rsa", "hitrost", "moc", "pritisk", "aerobna", "igra"], opis: "Dan testiranja: ogrevanje, test po protokolu, kratka tehnična vaja." }
  };
  var BREZ = ["MD-4", "MD-3", "MD-5", "MD-2", "MD-1"];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function dat(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function plus(s, n) { var d = dat(s); d.setDate(d.getDate() + n); return iso(d); }
  function ponedeljek(s) { var d = dat(s), w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return iso(d); }
  function kratko(s) { var p = s.split("-"); return +p[2] + ". " + +p[1] + "."; }
  function min(u) { var m = /^(\d{1,2})[:.](\d\d)$/.exec(u || ""); return m ? +m[1] * 60 + +m[2] : null; }
  function ura(m) { return Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0"); }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0) % 1000 / 1000; }

  var privzeto = function () { return { zac: ponedeljek(danes()), dnevi: [{ v: "prosto" }, { v: "trening", od: "16:50", do: "18:00" }, { v: "trening", od: "19:45", do: "21:00" }, { v: "prosto" }, { v: "trening", od: "18:00", do: "19:00" }, { v: "tekma", od: "13:00" }, { v: "prosto" }], izb: {} }; };
  function danes() { var d = new Date(); if (d.getDay() === 0) d.setDate(d.getDate() + 1); return iso(d); }
  var st = privzeto();

  function obdobje(z) {
    var t = D.priprave.filter(function (w) { return w.zac === z; })[0];
    if (t) return { o: "priprave", w: t, ime: "Priprave " + t.t + " · " + t.naslov };
    t = D.pomlad.filter(function (w) { return w.zac === z; })[0];
    if (t) return { o: "pomlad", w: t, ime: "Pomlad " + t.t + " · " + t.naslov };
    var ob = z < "2027-01-11" ? "december" : z < "2027-03-15" ? "priprave" : "pomlad";
    return { o: ob, w: { t: "", g: [], pp: [], ne: [], izogibaj: [], obvezno: [], naslov: "", cilj: "" }, ime: z < "2027-01-11" ? "Pred pripravami (december / odmor)" : "Izven programa T1–T9 in P1–P13" };
  }
  function oznakeMD() {
    var tek = [], out = [];
    st.dnevi.forEach(function (d, i) { if (d.v === "tekma") tek.push(i); });
    var tr = 0;
    st.dnevi.forEach(function (d, i) {
      if (d.v !== "trening") { out.push(d.v === "tekma" ? "MD" : ""); return; }
      var datum = plus(st.zac, i);
      if (D.testi[datum]) { out.push("TEST"); tr++; return; }
      if (D.testi[plus(datum, 1)]) { out.push("PRED-TESTI"); tr++; return; }
      var nasl = tek.filter(function (j) { return j > i; })[0], prej = tek.filter(function (j) { return j < i; }).pop();
      if (nasl != null && nasl - i <= 5 && !(prej != null && i - prej <= 2 && nasl - i > 3)) out.push("MD-" + (nasl - i));
      else if (prej != null && i - prej <= 2) out.push("MD+" + (i - prej));
      else if (nasl != null) out.push("MD-5");
      else out.push("B" + BREZ[Math.min(tr, BREZ.length - 1)]);
      tr++;
    });
    return out;
  }
  function profil(md) { return PROF[md.replace(/^B/, "")] || PROF["MD-3"]; }

  function tocke(v, P, W, O, md, rabljene, dan) {
    if (dan[v.i]) return -999;
    var s = 0;
    v.p.forEach(function (p) {
      var k = P.pod.indexOf(p); if (k >= 0) s += 6 - k;
      if (W.g.indexOf(p) >= 0) s += 4; else if (W.pp.indexOf(p) >= 0) s += 1;
      if (P.ne.indexOf(p) >= 0 || W.ne.indexOf(p) >= 0) s -= 12;
    });
    if (v.o === O) s += 2;
    if (W.t && v.t && (v.t === W.t || (v.t.indexOf("–") > 0 && within(v.t, W.t)))) s += 3;
    if (v.md && v.md === md.replace(/^B/, "")) s += 3;
    if (rabljene[v.i]) s -= 8;
    return s + hash(v.n + st.zac);
  }
  function within(r, t) { var m = /T(\d)\s*–\s*T(\d)/.exec(r), n = +t.slice(1); return m && t[0] === "T" && n >= +m[1] && n <= +m[2]; }
  function izberi(kand, P, W, O, md, rabljene, dan, kljuc, dolzina) {
    var r = kand.map(function (v) { var raz = dolzina - (v.m || dolzina); return { v: v, s: tocke(v, P, W, O, md, rabljene, dan) - (raz > 0 ? raz * 0.3 : -raz * 0.08) - (raz > 8 ? 6 : 0) }; })
      .filter(function (x) { return x.s > -50; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 10);
    if (!r.length) return null;
    var k = (st.izb[kljuc] || 0) % r.length;
    return { v: r[k].v, n: r.length, k: k };
  }

  // Kondicijski bloki brez žoge (samo priprave T1–T9): hitrost ali ponavljajoči šprinti na začetku, moč na koncu, preventiva v ogrevanju.
  function kondicija(W, md, i, datum, s, prostor) {
    var o = { min: 0, prev: [] };
    if (!W.t || W.t[0] !== "T") return o;
    var K = D.kbz.filter(function (k) { return k.tedni.indexOf(W.t) >= 0 && k.md.indexOf(md) >= 0; });
    function z(b, id) { return K.filter(function (k) { return k.b === b && (!id || k.n.indexOf(id) >= 0); }); }
    var pr = z("preventiva"); if (pr.length) { var a = i % pr.length; o.prev = [pr[a]]; if (pr.length > 1) o.prev.push(pr[(a + 1) % pr.length]); }
    if (md === "TEST") { if (/šprint/.test(D.testi[datum] || "")) o.test2 = z("test")[0]; return o; }
    var najmanj = prostor <= 50 ? 25 : 30, ost = prostor - najmanj, poMoci = s.zadnjaMoc === i - 1;
    var mocDan = md === "MD-4" || (md === "MD-5" && !s.imaMD4), moc = mocDan && s.moc < 2 && i - s.zadnjaMoc >= 3 ? z("moc") : [];
    var mocMin = moc.length ? 10 : 0;
    var rsa = z("rsa")[0], hit = z("hitrost").sort(function (a, b) { return b.m - a.m; });
    if (!poMoci) {
      if (rsa && s.rsa < 1 && ost - rsa.m - mocMin >= 0) { o.prej = rsa; s.rsa++; }
      else if (hit.length && s.hitrost < 2) {
        var h = hit.filter(function (k) { return ost - k.m - mocMin >= 0; })[0] || (ost - hit[hit.length - 1].m >= 0 ? hit[hit.length - 1] : null);
        if (h) { o.prej = h; s.hitrost++; }
      }
    }
    if (moc.length) {
      var ostM = ost - (o.prej ? o.prej.m : 0), m = moc.sort(function (a, b) { return b.m - a.m; }).filter(function (k) { return k.m <= ostM; })[0];
      if (!m && ostM >= 10) { var kr = moc.filter(function (k) { return k.m > ostM; }).pop(); if (kr) m = Object.assign({}, kr, { m: ostM, skr: 1 }); }
      if (m) { o.po = m; s.moc++; s.zadnjaMoc = i; }
    }
    o.min = (o.prej ? o.prej.m : 0) + (o.po ? o.po.m : 0);
    return o;
  }

  function sestavi() {
    var ob = obdobje(st.zac), W = ob.w, MD = oznakeMD(), rabljene = {}, dnevi = [], stK = { hitrost: 0, moc: 0, rsa: 0, zadnjaMoc: -9, imaMD4: MD.indexOf("MD-4") >= 0 };
    st.dnevi.forEach(function (d, i) {
      var datum = plus(st.zac, i), md = MD[i];
      if (d.v !== "trening") { dnevi.push({ i: i, datum: datum, d: d, md: md }); return; }
      var P = profil(md), a = min(d.od), b = min(d.do), T = a != null && b != null && b > a ? b - a : 75;
      var dan = {}, bloki = [];
      var uv = T <= 60 ? 12 : 15, za = T <= 60 ? 5 : 8;
      var K = kondicija(W, md.replace(/^B/, ""), i, datum, stK, T - uv - za), gl = T - uv - za - K.min;
      function dodaj(kand, kljuc, dol, oznaka) {
        var x = izberi(kand, P, W, ob.o, md, rabljene, dan, kljuc, dol); if (!x) return;
        dan[x.v.i] = 1; rabljene[x.v.i] = 1; bloki.push({ v: x.v, min: dol, kljuc: kljuc, n: x.n, k: x.k, del: oznaka });
      }
      dodaj(V.filter(function (v) { return v.d === "u"; }), datum + "-u", uv, "Uvodni del");
      if (K.prej) bloki.push({ kb: K.prej, min: K.prej.m, del: "Kondicija – na sveže noge" });
      if (md === "TEST") {
        var tm = Math.min(40, Math.max(20, gl - 15));
        bloki.push({ test: D.testi[datum], min: tm, del: "Test" });
        dodaj(V.filter(function (v) { return v.d === "g"; }), datum + "-g0", gl - tm, "Glavni del");
      } else {
        var n = gl >= 48 ? 3 : gl >= 25 ? 2 : 1, ut = n === 3 ? [0.3, 0.3, 0.4] : n === 2 ? [0.45, 0.55] : [1], ost = gl;
        for (var j = 0; j < n; j++) {
          var dol = j === n - 1 ? ost : Math.round(gl * ut[j]); ost -= dol;
          var kand = V.filter(function (v) { return v.d === "g"; });
          if (j === n - 1 && P.zad) { var z = kand.filter(function (v) { return v.p.some(function (p) { return P.zad.indexOf(p) >= 0; }); }); if (z.length) kand = z; }
          else if (j > 0) { var prvi = bloki[bloki.length - 1].v; if (prvi) kand = kand.filter(function (v) { return v.p[0] !== prvi.p[0]; }); }
          dodaj(kand, datum + "-g" + j, dol, "Glavni del");
        }
      }
      if (K.po) bloki.push({ kb: K.po, min: K.po.m, del: "Kondicija – moč na koncu" });
      var Pz = P; P = { pod: ["obnova"], ne: ["male-igre", "rsa", "pritisk", "moc", "hitrost"], rpe: P.rpe };
      dodaj(V.filter(function (v) { return v.d === "z" && v.p.indexOf("obnova") >= 0; }), datum + "-z", za, "Zaključni del");
      P = Pz;
      var vr = izberi(V.filter(function (v) { return v.d === "v"; }), { pod: [], ne: [] }, W, ob.o, md, {}, {}, datum + "-v", 0);
      var t0 = a != null ? a : 0;
      bloki.forEach(function (x) { x.od = t0; t0 += x.min; });
      dnevi.push({ i: i, datum: datum, d: d, md: md, P: P, T: T, bloki: bloki, vr: vr && vr.v, a: a, prev: K.prev, t: W.t, test2: K.test2 });
    });
    return { ob: ob, dnevi: dnevi };
  }

  function izpis() {
    var x = sestavi(), W = x.ob.w, h = "", srpe = 0, opoz = [];
    h += '<div class="rounded-2xl border border-cyan-700 bg-cyan-950/30 p-4"><p class="text-xs font-bold uppercase tracking-widest text-cyan-300">Teden ' + kratko(st.zac) + " – " + kratko(plus(st.zac, 6)) + " " + plus(st.zac, 6).slice(0, 4) + '</p><h3 class="mt-1 text-xl font-bold">' + esc(x.ob.ime) + "</h3>";
    if (W.cilj) h += '<p class="mt-1 text-sm text-slate-300">' + esc(W.cilj) + "</p>";
    if (W.g.length) h += '<p class="mt-2 text-sm"><b class="text-emerald-300">Glavni cilji tedna:</b> ' + W.g.map(function (p) { return esc(D.imena[p] || p); }).join(", ") + (W.ne.length ? ' · <b class="text-red-300">Ni primerno:</b> ' + W.ne.map(function (p) { return esc(D.imena[p] || p); }).join(", ") : "") + "</p>";
    if (W.obvezno.length) h += '<details class="mt-2 text-sm"><summary class="cursor-pointer font-semibold text-slate-200">Obvezno v tem tednu (' + W.obvezno.length + ")</summary><ul class=\"mt-1 list-disc pl-5 text-slate-300\">" + W.obvezno.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul>" + (W.izogibaj.length ? '<p class="mt-1 text-red-300">Izogibaj se: ' + W.izogibaj.map(esc).join(" · ") + "</p>" : "") + "</details>";
    if (!W.t) h += '<p class="mt-2 text-sm text-amber-300">Za ta teden ni posebnega cilja v programu – vaje so izbrane samo po MD-oznakah.</p>';
    h += "</div>";
    var prejObr = "";
    x.dnevi.forEach(function (d) {
      var naslov = DNI[d.i] + ", " + kratko(d.datum);
      if (d.d.v !== "trening") {
        h += '<div class="mt-2 rounded-xl border border-slate-800 px-3 py-2 text-sm text-slate-400"><b class="text-slate-300">' + naslov + "</b> · " + (d.d.v === "tekma" ? '<span class="font-bold text-amber-300">TEKMA' + (d.d.od ? " " + esc(d.d.od) : "") + "</span>" : "prosto") + "</div>";
        prejObr = d.d.v === "tekma" ? "tekma" : ""; return;
      }
      var mdI = d.md.replace(/^B/, ""), lbl = d.md === "TEST" ? "TEST" : d.md === "PRED-TESTI" ? "dan pred testi" : d.md[0] === "B" ? "brez tekme · kot " + mdI : d.md;
      srpe += d.P.rpe * d.T;
      if (d.P.obr === "visoka" && prejObr === "visoka") opoz.push(naslov + ": dve visoki obremenitvi zapored – zmanjšaj odmerek ali zamenjaj dneva.");
      prejObr = d.P.obr;
      h += '<article class="mt-3 rounded-2xl border border-slate-700 bg-slate-900 p-4"><div class="flex flex-wrap items-baseline justify-between gap-2"><h3 class="text-lg font-bold">' + naslov + ' <span class="text-slate-400">' + esc(d.d.od || "") + (d.d.do ? "–" + esc(d.d.do) : "") + " · " + d.T + ' min</span></h3><span class="rounded-lg bg-blue-900/60 px-2 py-0.5 text-sm font-bold text-blue-100">' + esc(lbl) + " · " + esc(d.P.obr) + " · RPE " + esc(d.P.rpeT) + "</span></div>";
      h += '<p class="mt-1 text-sm text-slate-400">' + esc(d.P.opis) + "</p>";
      if (D.pripravljeni[d.datum]) h += '<p class="mt-2 rounded-lg border border-emerald-700 bg-emerald-950/40 px-3 py-2 text-sm">✅ Za ta dan je že izdelan trening: <b>' + esc(D.pripravljeni[d.datum]) + '</b> <a class="font-semibold text-emerald-300 underline" href="' + esc(POV[D.povTr[d.datum]]) + '">Odpri trening →</a><br><span class="text-slate-400">Spodaj je samodejni predlog, če želiš drugačen trening.</span></p>';
      h += '<ol class="mt-3 space-y-2">';
      d.bloki.forEach(function (b) {
        var cas = d.a != null ? ura(b.od) + "–" + ura(b.od + b.min) : b.min + " min";
        if (b.kb) { h += '<li class="rounded-lg border border-sky-700 bg-sky-950/30 px-3 py-2 text-sm"><span class="text-xs text-slate-400">' + cas + " · " + b.min + " min · " + b.del + '</span><br><a class="font-semibold text-sky-200 hover:underline" href="' + esc(POV[b.kb.i]) + '">' + esc(b.kb.n) + "</a>" + (b.kb.odm[d.t] ? '<br><span class="text-slate-300">' + d.t + ": " + esc(b.kb.odm[d.t]) + "</span>" : "") + (b.kb.skr ? '<br><span class="text-xs text-amber-300">Skrajšano na ' + b.min + " min: 3 postaje, 1 serija manj.</span>" : "") + (b.kb.nikoli ? '<br><span class="text-xs text-red-300">⛔ ' + esc(b.kb.nikoli) + "</span>" : "") + "</li>"; return; }
        if (b.test) { h += '<li class="rounded-lg border border-amber-700 bg-amber-950/30 px-3 py-2 text-sm"><span class="text-xs text-slate-400">' + cas + " · " + b.min + ' min · Test</span><br><b>' + esc(b.test) + '</b> – po protokolu, vratarji izvajajo test kot igralci. <a class="text-blue-300 underline" href="' + esc(POV[D.povTest]) + '">Protokol →</a>' + (d.test2 ? '<br>Po želji še <a class="text-sky-200 underline" href="' + esc(POV[d.test2.i]) + '">' + esc(d.test2.n) + "</a> (" + esc(d.test2.odm[d.t] || "") + ")" : "") + "</li>"; return; }
        h += '<li class="rounded-lg border border-slate-700 px-3 py-2 text-sm"><div class="flex items-start justify-between gap-2"><span><span class="text-xs text-slate-400">' + cas + " · " + b.min + " min · " + b.del + (b.v.m && Math.abs(b.v.m - b.min) >= 4 ? " · izvirno " + b.v.m + " min – prilagodi serije" : "") + '</span><br><a class="font-semibold text-blue-200 underline-offset-2 hover:underline" href="' + esc(POV[b.v.i]) + '">' + esc(b.v.n) + "</a>" + (b.v.p.length ? '<br><span class="text-xs text-slate-500">' + b.v.p.map(function (p) { return esc(D.imena[p] || p); }).join(" · ") + "</span>" : "") + "</span>" + (b.n > 1 ? '<button type="button" data-st-zamenjaj="' + b.kljuc + '" class="shrink-0 rounded-lg border border-slate-600 px-2 py-1 text-xs hover:border-cyan-400" title="Zamenjaj z drugo primerno vajo">↻ ' + (b.k + 1) + "/" + b.n + "</button>" : "") + "</div></li>";
      });
      h += "</ol>";
      if (d.prev && d.prev.length) h += '<p class="mt-2 text-sm text-emerald-200">🛡 Preventiva v ogrevanju: ' + d.prev.map(function (k) { return '<a class="underline" href="' + esc(POV[k.i]) + '">' + esc(k.n) + "</a>" + (k.odm[d.t] ? " (" + esc(k.odm[d.t]) + ")" : ""); }).join(" · ") + "</p>";
      if (d.vr) h += '<p class="mt-2 text-sm text-slate-400">🧤 Vratarji: <a class="text-blue-300 underline" href="' + esc(POV[d.vr.i]) + '">vzorec programa vratarjev</a> (ogrevanje z ekipo, nato v golu pri glavnih vajah).</p>';
      h += "</article>";
    });
    if (opoz.length) h = '<div class="mb-3 rounded-xl border border-red-700 bg-red-950/40 p-3 text-sm text-red-200">' + opoz.map(esc).join("<br>") + "</div>" + h;
    h += '<p class="mt-3 text-sm text-slate-400">Ocena tedenske obremenitve (sRPE = RPE × minute): <b class="text-slate-100">≈ ' + Math.round(srpe / 10) * 10 + " AU</b>. Primerjaj s ciljem tedna v Svetovalcu priprav in s sRPE po treningu.</p>";
    R.querySelector("#st-izid").innerHTML = h;
    R.querySelector("#st-obdobje").textContent = x.ob.ime;
    return x;
  }

  function vrstice() {
    var h = "";
    st.dnevi.forEach(function (d, i) {
      h += '<div class="grid grid-cols-[6.5rem_1fr] items-center gap-2 sm:grid-cols-[8rem_8rem_1fr]"><label class="text-sm font-semibold" for="st-v' + i + '">' + DNI[i] + ' <span class="text-xs font-normal text-slate-400">' + kratko(plus(st.zac, i)) + "</span></label>" +
        '<select id="st-v' + i + '" data-st-v="' + i + '" class="rounded-lg border border-slate-600 bg-slate-950 px-2 py-1 text-sm">' + ["prosto", "trening", "tekma"].map(function (o) { return "<option" + (d.v === o ? " selected" : "") + ">" + o + "</option>"; }).join("") + "</select>" +
        '<span class="col-span-2 flex items-center gap-1 text-sm sm:col-span-1"' + (d.v === "prosto" ? " hidden" : "") + '><input aria-label="od" data-st-od="' + i + '" value="' + esc(d.od || "") + '" placeholder="16:50" class="w-20 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1">' + (d.v === "trening" ? '–<input aria-label="do" data-st-do="' + i + '" value="' + esc(d.do || "") + '" placeholder="18:00" class="w-20 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1">' : '<span class="text-slate-400">ura tekme</span>') + "</span></div>";
    });
    R.querySelector("#st-dnevi").innerHTML = h;
    R.querySelector("#st-zac").value = st.zac;
  }
  function shrani() { var SH = window.U15Shramba; if (SH) SH.nastavi(KLJ, JSON.parse(JSON.stringify(st))); }
  function vse() { vrstice(); izpis(); }

  function preberi(t) {
    t = t.toLowerCase().replace(/cet/g, "čet");
    var dm = /(\d{1,2})\.\s*(\d{1,2})\.(\s*(20\d\d))?/.exec(t);
    if (dm) { var y = dm[4] ? +dm[4] : (+dm[2] >= 7 ? 2026 : 2027); st.zac = ponedeljek(iso(new Date(y, +dm[2] - 1, +dm[1]))); }
    var nasel = false, nov = KR.map(function () { return { v: "prosto" }; });
    var re = /(pon|tor|sre|čet|pet|sob|ned)[a-zčšž]*\.?([^]*?)(?=(pon|tor|sre|čet|pet|sob|ned)[a-zčšž]*\.?|$)/g, m;
    while ((m = re.exec(t))) {
      var i = KR.indexOf(m[1]), s = m[2], u = /(\d{1,2})[:.](\d\d)\s*(?:[–-]\s*(\d{1,2})[:.](\d\d))?/.exec(s);
      nasel = true;
      if (/tekm|turnir|liga|generalk/.test(s)) nov[i] = { v: "tekma", od: u ? u[1] + ":" + u[2] : "" };
      else if (/prost|ni trening|odmor/.test(s) || !u) nov[i] = { v: "prosto" };
      else nov[i] = { v: "trening", od: u[1] + ":" + u[2], do: u[3] ? u[3] + ":" + u[4] : ura(+u[1] * 60 + +u[2] + 75) };
    }
    if (nasel) st.dnevi = nov;
    return nasel;
  }

  R.addEventListener("change", function (e) {
    var el = e.target;
    if (el.dataset.stV != null) { var d = st.dnevi[+el.dataset.stV]; d.v = el.value; if (d.v === "trening" && !d.od) { d.od = "17:00"; d.do = "18:15"; } st.izb = {}; vse(); shrani(); }
    else if (el.dataset.stOd != null) { st.dnevi[+el.dataset.stOd].od = el.value.trim(); izpis(); shrani(); }
    else if (el.dataset.stDo != null) { st.dnevi[+el.dataset.stDo].do = el.value.trim(); izpis(); shrani(); }
    else if (el.id === "st-zac" && el.value) { st.zac = ponedeljek(el.value); st.izb = {}; vse(); shrani(); }
    else if (el.id === "st-skoci" && el.value) { st.zac = el.value; st.izb = {}; el.value = ""; vse(); shrani(); }
  });
  R.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.stZamenjaj) { st.izb[b.dataset.stZamenjaj] = (st.izb[b.dataset.stZamenjaj] || 0) + 1; izpis(); shrani(); }
    else if (b.id === "st-preberi") { var ok = preberi(R.querySelector("#st-prilepi").value); R.querySelector("#st-sporocilo").textContent = ok ? "Urnik prebran – preveri dneve in ure spodaj." : "Ne najdem dni (npr. »tor 16:50–18:00, sob tekma 13:00«)."; st.izb = {}; vse(); shrani(); }
    else if (b.id === "st-ta") { st.zac = ponedeljek(danes()); st.izb = {}; vse(); shrani(); }
    else if (b.id === "st-naslednji") { st.zac = plus(st.zac, 7); st.izb = {}; vse(); shrani(); }
    else if (b.id === "st-prejsnji") { st.zac = plus(st.zac, -7); st.izb = {}; vse(); shrani(); }
    else if (b.id === "st-nov") { st.izb = {}; izpis(); shrani(); }
    else if (b.id === "st-kopiraj") {
      var x = sestavi(), t = "Teden " + kratko(st.zac) + "–" + kratko(plus(st.zac, 6)) + " · " + x.ob.ime + "\n";
      x.dnevi.forEach(function (d) {
        if (d.d.v !== "trening") { if (d.d.v === "tekma") t += "\n" + DNI[d.i] + " " + kratko(d.datum) + ": TEKMA " + (d.d.od || "") + "\n"; return; }
        t += "\n" + DNI[d.i] + " " + kratko(d.datum) + " " + (d.d.od || "") + "–" + (d.d.do || "") + " · " + d.md.replace(/^B/, "") + " · " + d.P.obr + " · RPE " + d.P.rpeT + "\n";
        d.bloki.forEach(function (bl) { t += "  " + (d.a != null ? ura(bl.od) + " " : "") + bl.min + " min – " + (bl.test ? "Test: " + bl.test : bl.kb ? "Kondicija: " + bl.kb.n + (bl.kb.odm[d.t] ? " (" + bl.kb.odm[d.t] + ")" : "") : bl.v.n) + "\n"; });
        if (d.prev && d.prev.length) t += "  Preventiva: " + d.prev.map(function (k) { return k.n; }).join(", ") + "\n";
      });
      var s = R.querySelector("#st-sporocilo");
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { s.textContent = "Teden kopiran – prilepi ga v sporočilo ali dnevnik."; }, function () { s.textContent = "Kopiranje ni uspelo – označi besedilo ročno."; });
    }
    else if (b.id === "st-natisni") window.print();
  });

  vse();
  var SH = window.U15Shramba;
  if (SH) SH.nalozi(KLJ).then(function (v) { if (v && v.zac && v.dnevi && v.dnevi.length === 7) { st = { zac: v.zac, dnevi: v.dnevi, izb: v.izb || {} }; vse(); } });
})();`;
