// Vanilla JS: animacije Ball Mastery (pogled od zgoraj). Vsaka vaja ima zaporedje žetonov (lib/ball-mastery.ts),
// ki jih graditelj spremeni v ključne sličice {A, B, b, b2, d, napis}; izris z interpolacijo v SVG.
// Koordinate: svet v enotah ~ 45 enot = 1 m; igralec pri r = 0 gleda navzgor (–y).
export const skriptaBallMastery = String.raw`
(function () {
  var koren = document.getElementById("bm-koren");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var VAJE = JSON.parse(koren.dataset.vaje), NS = "http://www.w3.org/2000/svg", hitrost = 1;
  var BARVE = { modra: "#3b82f6", rumena: "#facc15", rdeca: "#ef4444", zelena: "#22c55e" };
  function rad(r) { return r * Math.PI / 180; }
  function vSvet(p, l) { var c = Math.cos(rad(p.r)), s = Math.sin(rad(p.r)); return [p.x + l[0] * c - l[1] * s, p.y + l[0] * s + l[1] * c]; }
  function vLok(p, w) { var dx = w[0] - p.x, dy = w[1] - p.y, c = Math.cos(rad(p.r)), s = Math.sin(rad(p.r)); return [dx * c + dy * s, -dx * s + dy * c]; }
  function kl(o) { return JSON.parse(JSON.stringify(o)); }
  function DOM(f) { return f === "lf" ? [-8, 2] : [8, 2]; }

  // ─── graditelj ključnih sličic ───
  function zgradi(v) {
    var F = [], FAZE = [], scena = { stozci: (v.stozci || []).slice(), vratca: (v.vratca || []).slice() };
    var st = { A: { x: 0, y: 0, r: 0, lf: [-8, 2], rf: [8, 2] }, B: null, b: [0, -14, 0], b2: null, d: "", kdo: "A", napis: "", zrc: null, akt: "A" };
    function a() { return st[st.akt]; }
    function bl() { return vLok(a(), st.b); }
    function k(dur, ch, d) {
      var p = a(); ch = ch || {};
      if (ch.x != null) p.x = ch.x; if (ch.y != null) p.y = ch.y; if (ch.r != null) p.r = ch.r;
      if (ch.lf) p.lf = ch.lf; if (ch.rf) p.rf = ch.rf;
      if (ch.bl) { var w = vSvet(p, ch.bl); st.b = [w[0], w[1], ch.bl[2] || 0]; }
      if (ch.bw) st.b = ch.bw.slice();
      if (ch.B) st.B = ch.B;
      if (ch.napis != null) st.napis = ch.napis;
      st.d = d || ""; st.kdo = st.akt;
      var f = { t: dur, A: kl(st.A), B: st.B ? kl(st.B) : null, b: st.b.slice(), d: st.d, kdo: st.kdo, napis: st.napis, zrc: st.zrc, faza: Math.max(0, FAZE.length - 1) };
      F.push(f);
    }
    function noga(s) { return s === "L" ? "lf" : "rf"; }
    function sg(s) { return s === "L" ? -1 : 1; }
    function dr(s) { return s === "L" ? "D" : "L"; }
    function m(f, p, o) { o = o || {}; o[f] = p; return o; }
    function nap(d, str) { var p = a(), r = rad(p.r); str = str || 0; return { x: p.x + d * Math.sin(r) + str * Math.cos(r), y: p.y - d * Math.cos(r) + str * Math.sin(r) }; }
    function osnovaR() { return Math.round(a().r / 90) * 90; }
    var korakNoge = 0;
    function korak(dolzina, cas, oznaka, s, dotik) {
      var f = noga(s), q = sg(s);
      k(100, m(f, [q * 2, -12]), oznaka);
      k(110, { bl: [0, -14 - dotik] });
      var n = nap(dolzina); korakNoge++;
      k(cas, { x: n.x, y: n.y, lf: korakNoge % 2 ? [-8, 6] : [-8, -4], rf: korakNoge % 2 ? [8, -4] : [8, 6] });
    }
    var P = {
      st: function () { k(150, { lf: [-8, 2], rf: [8, 2] }); },
      st2: function () { k(150, { lf: [-10, -2], rf: [10, -2] }); },
      b: function (x, y) { k(0, { bl: [+x, +y] }); },
      tap: function (s) { var f = noga(s), b = bl(); k(130, m(f, [b[0] + sg(s), b[1]]), s + " · podplat"); k(130, m(f, DOM(f))); },
      tapstran: function (s, smer) { P.tap(s); var b = bl(), n = nap(0, +smer * 6); k(160, { x: n.x, y: n.y, bl: b }); },
      povlek: function (s) { var f = noga(s), q = sg(s), b = bl(); k(140, m(f, [b[0], b[1]]), s + " · podplat"); k(240, m(f, [b[0], -4], { bl: [b[0], -6] })); k(110, m(f, [b[0] + q * 2, -9]), s + " · nart"); k(200, { bl: [b[0], -15] }); k(130, m(f, DOM(f))); },
      povlekV: function (s) { var f = noga(s), q = sg(s), b = bl(); k(140, m(f, [b[0], b[1]]), s + " · podplat"); k(220, m(f, [b[0], -5], { bl: [b[0], -7] })); k(100, m(f, [b[0] + q * 3, -8]), s + " · notranji"); k(220, { bl: [-q * 10, -15] }); k(130, m(f, DOM(f))); },
      povlekNazaj: function (s) { var f = noga(s), b = bl(), n = nap(-11); k(130, m(f, [b[0], b[1]]), s + " · podplat"); k(260, m(f, [b[0], -9], { x: n.x, y: n.y, bl: [b[0], -11] })); k(130, m(f, DOM(f))); },
      roll: function (s) { var f = noga(s), q = sg(s), b = bl(), nx = b[0] - q * 20; k(140, m(f, [b[0], b[1]]), s + " · podplat"); k(300, m(f, [nx, b[1]], { bl: [nx, b[1]] })); k(140, m(f, DOM(f))); },
      rollGib: function (s) { var f = noga(s), q = sg(s), b = bl(), n = nap(0, -q * 16); k(120, m(f, [b[0], b[1]]), s + " · podplat"); k(300, m(f, [b[0], b[1]], { x: n.x, y: n.y, bl: b })); k(130, m(f, DOM(f))); },
      rollObrat: function (s) { var f = noga(s), q = sg(s), b = bl(); k(140, m(f, [b[0], b[1]]), s + " · podplat"); k(420, m(f, [b[0], b[1]], { r: a().r - q * 90, bl: b })); k(130, m(f, DOM(f))); },
      nihalo: function (s) { var f = noga(s), q = sg(s), b = bl(); k(100, m(f, [b[0] + q * 4, b[1]]), s + " · notranji"); k(220, m(f, [q * 10, -2], { bl: [-q * 6, b[1]] })); },
      nihaloNaprej: function (s) { var f = noga(s), q = sg(s), b = bl(), n = nap(7); k(100, m(f, [b[0] + q * 4, b[1]]), s + " · notranji"); k(230, m(f, [q * 10, -2], { x: n.x, y: n.y, bl: [-q * 6, b[1]] })); },
      notrZun: function (s) { var f = noga(s), q = sg(s), b = bl(), x2 = b[0] - q * 12; k(100, m(f, [b[0] + q * 4, b[1]]), s + " · notranji"); k(210, { bl: [x2, b[1]] }); k(100, m(f, [x2 - q * 4, b[1]]), s + " · zunanji"); k(210, { bl: [b[0], b[1]] }); k(110, m(f, DOM(f))); },
      croq: function (s) { var f = noga(s), q = sg(s), o = noga(dr(s)), b = bl(); k(100, m(f, [b[0] + q * 4, b[1]]), s + " · notranji"); k(200, m(f, DOM(f), { bl: [-q * 6, b[1]] })); k(100, m(o, [-q * 10, b[1]]), dr(s) + " · notranji"); k(200, m(o, DOM(o), { bl: [q * 6, b[1]] })); },
      croqNaprej: function (s) { var f = noga(s), q = sg(s), o = noga(dr(s)), b = bl(); k(100, m(f, [b[0] + q * 4, b[1]]), s + " · notranji"); k(190, m(f, DOM(f), { bl: [-q * 7, b[1]] })); k(90, m(o, [-q * 11, b[1]]), dr(s) + " · notranji"); var n = nap(16, -q * 10); k(260, m(o, DOM(o), { x: n.x, y: n.y, bl: [-q * 1, -14] })); },
      vodi: function (n, s) { n = +n || 2; for (var i = 0; i < n; i++) { var x = s || (i % 2 ? "L" : "D"); korak(14, 230, x + " · nart", x, 12); } },
      pospesek: function (n) { n = +n || 3; for (var i = 0; i < n; i++) { var x = i % 2 ? "L" : "D"; korak(26, 210, x + " · nart (pospešek)", x, 26); } },
      pojdi: function (x, y, s, del) {
        x = +x; y = +y; var p = a(), dx = x - p.x, dy = y - p.y, raz = Math.hypot(dx, dy); if (raz < 2) return;
        var cilj = Math.atan2(dx, -dy) * 180 / Math.PI; while (cilj - p.r > 180) cilj -= 360; while (cilj - p.r < -180) cilj += 360;
        var f = noga(s); k(100, m(f, [sg(s) * 3, -12]), s + " · " + del); k(220, { r: cilj, bl: [0, -14] });
        var n = Math.max(1, Math.round(raz / 14)), d = raz / n;
        for (var i = 0; i < n; i++) korak(d, 200, s + " · " + del, del === "nart" ? (i % 2 ? dr(s) : s) : s, d - 2);
      },
      zong: function (s, del, H) {
        var f = noga(s), q = sg(s); H = +H || 18;
        var c = { nart: [q * 3, -9, 2], notranji: [-q * 1, -6, 3], stegno: [q * 5, -1, 13], glava: [0, -1, 38] }[del] || [q * 3, -9, 2];
        var o = {}; if (del === "nart") o[f] = [q * 3, -8]; if (del === "notranji") o[f] = [q * 2, -6];
        o.bl = c; k(300, o);
        k(80, {}, del === "glava" ? "glava" : s + " · " + del);
        var o2 = { bl: [c[0] * 0.5, c[1] - 1, c[2] + H] }; o2[f] = DOM(f); k(320, o2);
      },
      dvig: function (s) { var f = noga(s), q = sg(s), b = bl(); k(130, m(f, [b[0], b[1]]), s + " · podplat"); k(220, m(f, [q * 3, -6], { bl: [q * 3, -8] })); k(100, m(f, [q * 3, -7]), s + " · nart (dvig)"); k(320, m(f, DOM(f), { bl: [q * 2, -9, 22] })); },
      dvigZun: function (s) { var f = noga(s), q = sg(s), b = bl(); k(130, m(f, [b[0], b[1]]), s + " · podplat"); k(220, m(f, [q * 10, -10], { bl: [q * 12, -10] })); k(100, m(f, [q * 9, -10]), s + " · zunanji (dvig)"); k(320, m(f, DOM(f), { bl: [q * 3, -9, 22] })); },
      sprejem: function (s) { var f = noga(s), q = sg(s); k(320, m(f, [q * 2, -10], { bl: [q * 2, -12, 0] })); k(90, m(f, [q * 2, -12]), s + " · podplat (sprejem)"); k(140, m(f, DOM(f))); },
      dragback: function (s) {
        var f = noga(s), q = sg(s), b = bl(), r0 = a().r;
        k(130, m(f, [b[0], b[1]]), s + " · podplat"); k(260, m(f, [q * 3, -2], { bl: [q * 3, 6] }));
        var w = st.b.slice(); k(220, m(f, DOM(f), { r: r0 + q * 90, bw: w })); k(220, { r: r0 + q * 180, bw: w });
        k(90, m(f, [q * 2, -6]), s + " · nart"); k(200, m(f, DOM(f), { bl: [0, -15] }));
      },
      dragback90: function (s) {
        var f = noga(s), q = sg(s), b = bl(), r0 = a().r;
        k(130, m(f, [b[0], b[1]]), s + " · podplat"); k(240, m(f, [q * 3, -4], { bl: [q * 4, 0] }));
        var w = st.b.slice(); k(260, m(f, DOM(f), { r: r0 + q * 90, bw: w }));
        k(90, m(f, [q * 3, -4]), s + " · zunanji"); k(200, { bl: [q * 4, -18] });
      },
      kaveljN: function (s) {
        var f = noga(s), q = sg(s), b = bl(), r0 = a().r;
        k(110, m(f, [b[0] + q * 4, b[1] - 2]), s + " · notranji (kavelj)");
        k(240, m(f, [q * 3, -12], { r: r0 - q * 90, bl: [-q * 2, -14] })); k(240, m(f, DOM(f), { r: r0 - q * 180, bl: [0, -14] }));
      },
      kaveljZ: function (s) {
        var f = noga(s), q = sg(s), b = bl(), r0 = a().r;
        k(110, m(f, [b[0] - q * 4, b[1] - 2]), s + " · zunanji (kavelj)");
        k(240, m(f, [q * 3, -12], { r: r0 + q * 90, bl: [q * 2, -14] })); k(240, m(f, DOM(f), { r: r0 + q * 180, bl: [0, -14] }));
      },
      cruyff: function (s) {
        var f = noga(s), q = sg(s), r0 = a().r;
        k(200, m(f, [q * 9, 12]), "finta udarca (brez dotika)"); k(120, m(f, [q * 3, -11]), s + " · notranji (za stojno nogo)");
        k(240, m(f, [q * 2, 0], { bl: [-q * 8, 8] }));
        var w = st.b.slice(); k(220, m(f, DOM(f), { r: r0 - q * 90, bw: w })); k(220, { r: r0 - q * 180, bw: w });
        k(90, m(f, [q * 2, -6]), s + " · nart"); k(200, { bl: [0, -15] });
      },
      zaStojno: function (s) {
        var f = noga(s), q = sg(s), r0 = a().r;
        k(120, m(f, [q * 3, -11]), s + " · notranji (za stojno nogo)"); k(260, m(f, [-q * 4, -2], { bl: [-q * 18, -2] }));
        var w = st.b.slice(); k(260, m(f, DOM(f), { r: r0 - q * 90, bw: w })); k(160, { bl: [0, -14] });
      },
      zamah: function (s) { var f = noga(s), q = sg(s); k(200, m(f, [q * 9, 14]), "finta strela – zamah"); k(160, m(f, [q * 5, -6])); k(150, m(f, DOM(f))); },
      fintaStrela: function (s) { P.zamah(s); P.cut(s); },
      prestop: function (s) {
        var f = noga(s), q = sg(s), b = bl(), w = st.b.slice();
        k(150, m(f, [b[0] - q * 3, b[1] - 6], { bw: w }), s + " · prestop (brez dotika)"); k(170, m(f, [b[0] + q * 6, b[1] - 9], { bw: w }));
        var n = nap(0, q * 5); k(180, m(f, [q * 15, b[1] + 6], { x: n.x, y: n.y, r: osnovaR() + q * 14, bw: w }));
      },
      prestopN: function (s) {
        var f = noga(s), q = sg(s), b = bl(), w = st.b.slice();
        k(150, m(f, [b[0] + q * 8, b[1] - 6], { bw: w }), s + " · obrnjeni prestop (brez dotika)"); k(170, m(f, [b[0] - q * 2, b[1] - 9], { bw: w }));
        var n = nap(0, -q * 5); k(180, m(f, [-q * 4, b[1] + 4], { x: n.x, y: n.y, r: osnovaR() - q * 14, bw: w }));
      },
      izpad: function (s) { var f = noga(s), q = sg(s), n = nap(0, q * 6), w = st.b.slice(); k(240, m(f, [q * 15, -1], { x: n.x, y: n.y, r: osnovaR() + q * 16, bw: w }), "izpad v " + (s === "D" ? "desno" : "levo") + " (brez dotika)"); k(160, m(f, DOM(f), { r: osnovaR(), bw: w })); },
      odvod: function (s, smer) {
        smer = +smer; var f = noga(s), q = sg(s), del = smer === q ? "zunanji" : "notranji", r0 = osnovaR();
        var b = vLok({ x: a().x, y: a().y, r: r0 }, st.b);
        k(100, m(f, [b[0] - smer * 4, b[1]], { r: r0 }), s + " · " + del + " (odvod)");
        k(220, { bl: [smer * 22, -30] });
        var n = nap(18, smer * 16); k(260, { x: n.x, y: n.y, r: r0 + smer * 40, lf: [-8, 2], rf: [8, 2] });
      },
      cut: function (s) { var f = noga(s), q = sg(s), b = bl(), r0 = osnovaR(); k(100, m(f, [b[0] + q * 4, b[1]]), s + " · notranji (rez)"); k(220, { bl: [-q * 18, -8] }); var w = st.b.slice(), n = nap(4, -q * 8); k(260, m(f, DOM(f), { x: n.x, y: n.y, r: r0 - q * 80, bw: w })); k(140, { bl: [0, -15] }); },
      pavza: function (ms) { k(+ms || 400, {}); },
      napis: function () { k(0, { napis: Array.prototype.slice.call(arguments).join(":").replace(/_/g, " ") }); },
      stozec: function (d) { var p = a(), w = vSvet(p, [0, -(+d)]); scena.stozci.push([w[0], w[1]]); },
      gate: function (barva, d) { var p = a(), w = vSvet(p, [0, -(+d)]); scena.vratca.push([w[0], w[1], 30, barva, p.r]); },
      // partner
      B: function (x, y, r) { k(0, { B: { x: +x, y: +y, r: +r, lf: [-8, 2], rf: [8, 2] } }); },
      zrcali: function (c, zogo) { st.zrc = { y: +c, b: zogo === "1" }; k(0, {}); },
      vzporedno: function (dx) { st.zrc = { dx: +dx, b: true }; k(0, {}); },
      "@A": function () { st.akt = "A"; }, "@B": function () { st.akt = "B"; },
      podajK: function (s) {
        var f = noga(s), q = sg(s), b = bl(), drugi = st.akt === "A" ? st.B : st.A;
        var cilj = drugi ? vSvet(drugi, [0, -14]) : vSvet(a(), [0, -80]);
        if (st.zrc && st.zrc.y != null && !drugi) cilj = [st.b[0], 2 * st.zrc.y - st.b[1]];
        k(100, m(f, [b[0] + q * 4, b[1]]), s + " · notranji (podaja)"); k(Math.max(300, Math.hypot(cilj[0] - st.b[0], cilj[1] - st.b[1]) * 5), m(f, DOM(f), { bw: [cilj[0], cilj[1], 0] }));
      },
      sprejmi: function (s, del) { var f = noga(s), b = bl(); k(110, m(f, [b[0], b[1]]), s + " · " + del + " (sprejem)"); k(160, m(f, DOM(f), { bl: [0, -14] })); },
      sprejmiStran: function (s, smer) { var f = noga(s), q = sg(s), b = bl(); smer = +smer; k(110, m(f, [b[0] + q * 4, b[1]]), s + " · notranji (prvi dotik vstran)"); k(220, m(f, DOM(f), { bl: [smer * 16, -12] })); var n = nap(0, smer * 14); k(200, { x: n.x, y: n.y, bl: [0, -14] }); },
      scit: function (th) {
        th = +th; var p = st.A, w = [p.x + 34 * Math.sin(rad(th)), p.y - 34 * Math.cos(rad(th))];
        var save = st.akt; st.akt = "A";
        var B = st.B ? kl(st.B) : { lf: [-8, 2], rf: [8, 2] }; B.x = w[0]; B.y = w[1]; B.r = th + 180;
        k(460, { r: th + 180, bl: [0, -14], B: B, lf: [-11, 2], rf: [11, 2] }, "ščitenje – telo med žogo in partnerjem");
        st.akt = save;
      },
      Bpojdi: function (x, y, ms) { var B = kl(st.B); B.x = +x; B.y = +y; k(+ms || 300, { B: B }); },
    };
    k(0, {});
    String(v.gib).split(/\s+/).filter(Boolean).forEach(function (tok) {
      var p = tok.split(":"), ime = p[0];
      if (P[ime] && !PRIPRAVA[ime]) { var zad = FAZE[FAZE.length - 1]; if (zad && zad.ime === ime && zad.akt === st.akt && enakaFaza(zad, ime, p.slice(1))) { if (zad.arg[0] !== p[1]) { zad.arg = zad.arg.slice(); zad.arg[0] = "X"; } zad.n++; } else FAZE.push({ ime: ime, arg: p.slice(1), akt: st.akt, n: 1 }); }
      if (P[ime]) P[ime].apply(null, p.slice(1)); else if (window.console) console.warn("Ball mastery: neznan gib", ime, v.id);
    });
    k(700, {});
    return { F: F, scena: scena, faze: FAZE };
  }

  // ─── izris ───
  function el(ime, at, star) { var x = document.createElementNS(NS, ime); for (var q in at) x.setAttribute(q, at[q]); if (star) star.appendChild(x); return x; }
  function meje(F, sc) {
    var xs = [], ys = [];
    F.forEach(function (f) { [f.A, f.B].forEach(function (p) { if (p) { xs.push(p.x); ys.push(p.y); } }); xs.push(f.b[0]); ys.push(f.b[1] - (f.b[2] || 0)); if (f.zrc && f.zrc.y != null) { ys.push(2 * f.zrc.y - f.A.y); } if (f.zrc && f.zrc.dx) xs.push(f.A.x + f.zrc.dx); });
    sc.stozci.forEach(function (c) { xs.push(c[0]); ys.push(c[1]); }); sc.vratca.forEach(function (c) { xs.push(c[0] - 18, c[0] + 18); ys.push(c[1]); });
    var x0 = Math.min.apply(null, xs) - 34, x1 = Math.max.apply(null, xs) + 34, y0 = Math.min.apply(null, ys) - 34, y1 = Math.max.apply(null, ys) + 30;
    var w = Math.max(x1 - x0, 120), h = Math.max(y1 - y0, 90);
    if (w / h > 4 / 3) h = w * 3 / 4; else w = h * 4 / 3;
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    return [cx - w / 2, cy - h / 2, w, h];
  }
  function igralec(svg, barva, temna, svetla) {
    var g = el("g", {}, svg);
    var lf = el("ellipse", { rx: 3.4, ry: 5.6, fill: svetla, stroke: "#0f172a", "stroke-width": 0.8 }, g);
    var rf = el("ellipse", { rx: 3.4, ry: 5.6, fill: temna, stroke: "#0f172a", "stroke-width": 0.8 }, g);
    var telo = el("g", {}, g);
    el("ellipse", { cx: 0, cy: 3, rx: 13, ry: 6, fill: barva, stroke: "#0f172a", "stroke-width": 0.8 }, telo);
    el("circle", { cx: 0, cy: 3, r: 5.2, fill: "#f1c27d", stroke: "#0f172a", "stroke-width": 0.8 }, telo);
    el("path", { d: "M0 -6 L-2.5 -2 L2.5 -2 Z", fill: "#fff", opacity: 0.85 }, telo);
    return { g: g, lf: lf, rf: rf, telo: telo, temna: temna, svetla: svetla };
  }
  function zoga(svg) { var g = el("g", {}, svg); var sen = el("ellipse", { rx: 5, ry: 2.6, fill: "rgba(0,0,0,.35)" }, g); var z = el("g", {}, g); el("circle", { r: 4.6, fill: "#fff", stroke: "#111", "stroke-width": 0.8 }, z); el("path", { d: "M0 -1.8 L1.7 -0.6 L1.1 1.4 L-1.1 1.4 L-1.7 -0.6 Z", fill: "#111" }, z); return { g: g, sen: sen, z: z }; }
  function postaviZogo(Z, b, vidna) { Z.g.style.display = vidna ? "" : "none"; if (!vidna) return; var h = b[2] || 0; Z.sen.setAttribute("cx", b[0]); Z.sen.setAttribute("cy", b[1]); var s = 1 + h / 60; Z.z.setAttribute("transform", "translate(" + b[0] + " " + (b[1] - h * 0.8) + ") scale(" + s + ")"); }
  function postaviIgralca(I, p, sv, lfW, rfW, poudari) {
    if (!p) { I.g.style.display = "none"; return; } I.g.style.display = "";
    I.telo.setAttribute("transform", "translate(" + p.x + " " + p.y + ") rotate(" + p.r + ")");
    var l = lfW || vSvet(p, p.lf), r = rfW || vSvet(p, p.rf);
    I.lf.setAttribute("transform", "translate(" + l[0] + " " + l[1] + ") rotate(" + p.r + ")");
    I.rf.setAttribute("transform", "translate(" + r[0] + " " + r[1] + ") rotate(" + p.r + ")");
    I.lf.setAttribute("fill", poudari === "L" ? "#facc15" : I.svetla); I.rf.setAttribute("fill", poudari === "D" ? "#facc15" : I.temna);
  }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lp(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; }
  function lPoza(a, b, t) { if (!a || !b) return b || a; return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), r: lerp(a.r, b.r, t), lf: lp(a.lf, b.lf, t), rf: lp(a.rf, b.rf, t) }; }

  // ─── faze: imena in razlage (temno zelena vrstica v predvajalniku) ───
  var PRIPRAVA = { b: 1, st: 1, st2: 1, stozec: 1, gate: 1, B: 1, zrcali: 1, vzporedno: 1, "@A": 1, "@B": 1, napis: 1, pavza: 1 };
  var RITEM = { tap: 1, tapstran: 1, povlek: 1, povlekV: 1, povlekNazaj: 1, roll: 1, rollGib: 1, rollObrat: 1, nihalo: 1, nihaloNaprej: 1, notrZun: 1, croq: 1, croqNaprej: 1, vodi: 1, pospesek: 1, sprejem: 1, scit: 1, dvig: 1 };
  function enakaFaza(z, ime, a) {
    if (ime === "zong") return z.arg[1] === a[1] && (z.arg[2] || "") === (a[2] || "");
    if (ime === "pojdi") return z.arg[2] === a[2] && z.arg[3] === a[3];
    return RITEM[ime] ? true : z.arg.join(":") === a.join(":");
  }
  function nogaIme(s) { return s === "X" ? "leva in desna" : s === "L" ? "leva" : "desna"; }
  function nogeIme(s) { return s === "X" ? "leve in desne" : s === "L" ? "leve" : "desne"; }
  var DELI = { nart: "nartom", notranji: "notranjim delom", zunanji: "zunanjim delom", stegno: "stegnom", glava: "glavo", podplat: "podplatom" };
  var OPIS = {
    tap: ["Tapkanje", function () { return "Prsti podplata se izmenično dotikajo vrha žoge, žoga miruje. Na blazinicah, kolena rahlo pokrčena."; }],
    tapstran: ["Tapkanje s pomikom", function (a) { return "Po dotiku majhen bočni korak v " + (+a[1] < 0 ? "levo" : "desno") + " – žoga gre z igralcem in ostane pred telesom."; }],
    povlek: ["Povlek in potisk", function () { return "Podplat povleče žogo k sebi, nart iste noge jo nizko potisne nazaj naprej."; }],
    povlekV: ["Povlek in odriv", function () { return "Povlek s podplatom in takoj odriv z notranjim delom iste noge poševno na drugo stran – dva dotika, brez vmesnega koraka."; }],
    povlekNazaj: ["Povlek v hoji nazaj", function () { return "Igralec hodi nazaj in vleče žogo s podplatom; pogled čez žogo naprej."; }],
    roll: ["Kotaljenje vstran", function () { return "Podplat zakotali žogo prečno pred telesom, druga noga jo ustavi s podplatom. Ramena ostanejo naravnost."; }],
    rollGib: ["Kotaljenje v gibanju", function (a) { return "Kotaljenje s podplatom (" + nogaIme(a[0]) + " noga) in sočasen bočni korak – noge se ne križajo."; }],
    rollObrat: ["Kotaljenje z obratom", function () { return "Kotaljenje s podplatom, telo se obrne za 90° na blazinicah stojne noge; žoga ostane pod podplatom."; }],
    nihalo: ["Nihalo", function () { return "Žoga niha med notranjima deloma obeh stopal, igralec poskakuje na blazinicah."; }],
    nihaloNaprej: ["Nihalo naprej", function () { return "Nihalo med notranjima deloma s pomikom naprej – žoga ne odskoči dlje od stopala."; }],
    notrZun: ["Notranji – zunanji", function (a) { return "Z " + nogeIme(a[0]) + " noge: notranji del pelje žogo noter, zunanji jo vrne ven."; }],
    croq: ["Prenos z noge na nogo", function () { return "Hiter prenos z notranjim delom ene noge na notranji del druge – žoga ostane pod telesom."; }],
    croqNaprej: ["Prenos in prodor", function () { return "Notranji del prenese žogo na drugo nogo, ta jo potisne diagonalno naprej mimo branilca."; }],
    vodi: ["Vodenje", function () { return "Kratki dotiki z nartom, žoga vedno na dosegu, pogled dvignjen."; }],
    pospesek: ["Pospešek", function () { return "Daljši dotiki, žoga pred telesom, sprint skozi prostor."; }],
    pojdi: ["Vodenje po poti", function (a) { return "Vodenje z " + (DELI[a[3]] || a[3]) + " (" + nogaIme(a[2]) + " noga) do naslednje točke; na zavoju kratki dotiki."; }],
    zong: ["Žongliranje", function (a) { return a[1] === "glava" ? "Lahki dotiki z glavo, žoga nizko (U-15: največ 10 lahkih dotikov)." : "Žongliranje z " + (DELI[a[1]] || a[1]) + " (" + nogaIme(a[0]) + " noga) – žoga nizko in mirno, ne višje od pasu."; }],
    dvig: ["Dvig", function () { return "Podplat povleče žogo nazaj, nart gre pod žogo in jo dvigne v zrak."; }],
    dvigZun: ["Dvig z zunanjim", function () { return "Podplat zakotali žogo vstran, zunanji del gre pod žogo in jo dvigne."; }],
    sprejem: ["Sprejem iz zraka", function () { return "Padajočo žogo umiri podplat – žoga po dotiku obmiruje."; }],
    dragback: ["Obrat s podplatom", function () { return "Podplat povleče žogo nazaj, telo se obrne za 180°, odvod z nartom v novo smer."; }],
    dragback90: ["Povlek in obrat za 90°", function () { return "Povlek s podplatom, obrat telesa za četrt kroga in odvod z zunanjim delom."; }],
    kaveljN: ["Kavelj z notranjim", function () { return "Notranji del zaustavi žogo in jo obrne nazaj – obrat za 180°."; }],
    kaveljZ: ["Kavelj z zunanjim", function () { return "Zunanji del zaustavi žogo in jo obrne nazaj – obrat za 180°."; }],
    cruyff: ["Obrat za stojno nogo", function () { return "Finta udarca, nato notranji del potisne žogo za stojno nogo, igralec se obrne in odide z nartom."; }],
    zaStojno: ["Za stojno nogo", function () { return "Notranji del pelje žogo za stojno nogo, telo se obrne za 90°."; }],
    zamah: ["Finta strela", function () { return "Zamah kot pri strelu, brez udarca – branilec reagira."; }],
    fintaStrela: ["Finta strela in rez", function () { return "Zamah brez udarca, nato rez z notranjim delom v drugo smer."; }],
    prestop: ["Prestop", function (a) { return nogaIme(a[0]).charAt(0).toUpperCase() + nogaIme(a[0]).slice(1) + " noga gre okoli žoge od znotraj navzven brez dotika, telo se nagne – branilec verjame smeri."; }],
    prestopN: ["Obrnjeni prestop", function () { return "Noga gre okoli žoge od zunaj navznoter brez dotika, telo nakaže drugo smer."; }],
    izpad: ["Izpad s telesom", function (a) { return "Korak v " + (a[0] === "D" ? "desno" : "levo") + " brez dotika žoge – nakazana smer."; }],
    odvod: ["Odvod", function (a) { var del = +a[1] === (a[0] === "L" ? -1 : 1) ? "zunanjim" : "notranjim"; return "Odvod z " + del + " delom " + nogeIme(a[0]) + " noge v " + (+a[1] < 0 ? "levo" : "desno") + ", takoj pospešek mimo stožca."; }],
    cut: ["Rez", function () { return "Ostra menjava smeri z notranjim delom – telo gre za žogo."; }],
    podajK: ["Podaja", function () { return "Podaja partnerju z notranjim delom, nizka in natančna."; }],
    sprejmi: ["Sprejem podaje", function (a) { return "Sprejem z " + (DELI[a[1]] || a[1]) + " – prvi dotik pripravi naslednji gib."; }],
    sprejmiStran: ["Prvi dotik vstran", function () { return "Prvi dotik pelje žogo stran od pritiska, igralec gre za njo."; }],
    scit: ["Ščitenje", function () { return "Telo med žogo in partnerjem, široka stoja; igralec se obrača okoli žoge stran od pritiska."; }],
    Bpojdi: ["Pritisk partnerja", function () { return "Partner se približa in pritisne – igralec ga zazna in reagira."; }],
  };
  function imeFaze(f) { var o = OPIS[f.ime]; return o ? o[0] : f.ime; }
  function razlagaFaze(f) { var o = OPIS[f.ime]; return (f.akt === "B" ? "Partner: " : "") + (o ? o[1](f.arg) : "") + (f.n > 1 ? " (" + f.n + "×)" : ""); }

  function narisiSceno(svg, G, vb, svetlo) {
    el("rect", { x: vb[0], y: vb[1], width: vb[2], height: vb[3], fill: svetlo ? "#ecf7ee" : "#166534" }, svg);
    for (var i = Math.floor(vb[1] / 40) * 40; i < vb[1] + vb[3]; i += 40) el("rect", { x: vb[0], y: i, width: vb[2], height: 20, fill: svetlo ? "#dcefe0" : "#15803d", opacity: svetlo ? 1 : 0.35 }, svg);
    G.scena.vratca.forEach(function (c) { var g = el("g", { transform: "translate(" + c[0] + " " + c[1] + ") rotate(" + (c[4] || 0) + ")" }, svg); var w = (c[2] || 30) / 2, b = BARVE[c[3]] || "#fff"; el("line", { x1: -w, y1: 0, x2: w, y2: 0, stroke: b, "stroke-width": 1.4, "stroke-dasharray": "3 3" }, g); el("rect", { x: -w - 2.5, y: -2.5, width: 5, height: 5, fill: b, stroke: "#111", "stroke-width": 0.6 }, g); el("rect", { x: w - 2.5, y: -2.5, width: 5, height: 5, fill: b, stroke: "#111", "stroke-width": 0.6 }, g); });
    G.scena.stozci.forEach(function (c) { el("path", { d: "M" + c[0] + " " + (c[1] - 5) + " L" + (c[0] - 4.5) + " " + (c[1] + 4) + " L" + (c[0] + 4.5) + " " + (c[1] + 4) + " Z", fill: "#f97316", stroke: "#7c2d12", "stroke-width": 0.7 }, svg); });
  }

  // ─── animacija v SVG ───
  function Animacija(svg, v, naFazo) {
    var G = zgradi(v), F = G.F, vb = meje(F, G.scena);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute("viewBox", vb.join(" "));
    narisiSceno(svg, G, vb, false);
    var IB = igralec(svg, "#dc2626", "#7f1d1d", "#fca5a5"), Z2 = zoga(svg), IA = igralec(svg, "#1d4ed8", "#1e3a8a", "#93c5fd"), Z = zoga(svg);
    var fs = vb[2] / 26;
    var tNapis = el("text", { x: vb[0] + vb[2] / 2, y: vb[1] + fs * 1.6, "text-anchor": "middle", "font-size": fs * 1.1, "font-weight": 800, fill: "#fde047", stroke: "#000", "stroke-width": fs * 0.12, "paint-order": "stroke" }, svg);
    var tDotik = el("text", { x: vb[0] + fs * 0.6, y: vb[1] + vb[3] - fs * 0.7, "font-size": fs * 0.9, "font-weight": 700, fill: "#fff", stroke: "#000", "stroke-width": fs * 0.1, "paint-order": "stroke" }, svg);
    var stanje = { i: 0, tt: 0, igra: false, zadnji: "", vidna: false, od: 0, do: F.length - 1, faza: -1, pocitek: 0 };
    function izrisi() {
      var i = stanje.i, a = F[i], b = i < stanje.do ? F[i + 1] : F[i], t = b.t && b !== a ? Math.min(1, stanje.tt / b.t) : 1; t = t * t * (3 - 2 * t);
      var A = lPoza(a.A, b.A, t), B = lPoza(a.B, b.B, t), bal = [lerp(a.b[0], b.b[0], t), lerp(a.b[1], b.b[1], t), lerp(a.b[2] || 0, b.b[2] || 0, t)];
      if (b.d) stanje.zadnji = b.d;
      var pou = b.d && (b.d.charAt(0) === "D" || b.d.charAt(0) === "L") ? b.d.charAt(0) : "";
      postaviIgralca(IA, A, null, null, null, b.kdo === "A" ? pou : "");
      var zr = b.zrc;
      if (zr && zr.y != null) {
        var Bz = { x: A.x, y: 2 * zr.y - A.y, r: 180 - A.r, lf: [0, 0], rf: [0, 0] }, lw = vSvet(A, A.rf), rw = vSvet(A, A.lf);
        postaviIgralca(IB, Bz, null, [lw[0], 2 * zr.y - lw[1]], [rw[0], 2 * zr.y - rw[1]], pou === "D" ? "L" : pou === "L" ? "D" : "");
        postaviZogo(Z2, [bal[0], 2 * zr.y - bal[1], bal[2]], zr.b);
      } else if (zr && zr.dx) {
        var Bv = { x: A.x + zr.dx, y: A.y, r: A.r, lf: A.lf, rf: A.rf };
        postaviIgralca(IB, Bv, null, null, null, pou); postaviZogo(Z2, [bal[0] + zr.dx, bal[1], bal[2]], true);
      } else { postaviIgralca(IB, B, null, null, null, b.kdo === "B" ? pou : ""); postaviZogo(Z2, null, false); }
      postaviZogo(Z, bal, true);
      tNapis.textContent = b.napis || "";
      tDotik.textContent = stanje.zadnji ? (b.kdo === "B" && b.d ? "Partner: " : "") + stanje.zadnji : "";
      if (naFazo && b.faza !== stanje.faza) { stanje.faza = b.faza; naFazo(b.faza); }
    }
    function naZacetek() { stanje.i = stanje.od; stanje.tt = 0; stanje.pocitek = 0; stanje.zadnji = ""; stanje.faza = -1; }
    function korak(dt) {
      if (stanje.i >= stanje.do) { stanje.pocitek += dt * hitrost; if (stanje.pocitek > 700) naZacetek(); izrisi(); return; }
      stanje.tt += dt * hitrost;
      while (stanje.i < stanje.do && stanje.tt >= (F[stanje.i + 1].t || 0)) { stanje.tt -= F[stanje.i + 1].t || 0; stanje.i++; }
      if (stanje.i >= stanje.do) stanje.tt = 0;
      izrisi();
    }
    /** Obseg predvajanja: p = -1 vse faze, sicer samo faza p. */
    function obseg(p) {
      if (p < 0) { stanje.od = 0; stanje.do = F.length - 1; }
      else {
        var s = -1, e = -1; F.forEach(function (f, j) { if (f.faza === p) { if (s < 0) s = j; e = j; } });
        if (s < 0) { stanje.od = 0; stanje.do = F.length - 1; } else { stanje.od = Math.max(0, s - 1); stanje.do = Math.max(e, stanje.od + 1); }
      }
      naZacetek(); izrisi();
    }
    izrisi();
    return { F: F, faze: G.faze, stanje: stanje, korak: korak, obseg: obseg, znova: function () { naZacetek(); izrisi(); } };
  }

  function Kartica(fig) {
    var v = VAJE[fig.dataset.bm]; if (!v) return null;
    var an = Animacija(fig.querySelector("svg"), v), gumb = fig.querySelector("[data-bm-igraj]");
    an.fig = fig;
    an.nastavi = function (igra) { an.stanje.igra = igra; if (gumb) { gumb.textContent = igra ? "❚❚" : "▶"; gumb.setAttribute("aria-label", igra ? "Ustavi animacijo" : "Predvajaj animacijo"); } };
    return an;
  }

  function oznakaFaze(f) { return (f.akt === "B" ? "Partner: " : "") + imeFaze(f) + (!RITEM[f.ime] && (f.arg[0] === "D" || f.arg[0] === "L") ? " (" + f.arg[0] + ")" : "") + (f.n > 1 ? " ×" + f.n : ""); }

  // ─── statični diagram za tisk: pot igralca, pot žoge, začetni in končni položaj, številke faz ───
  function Staticna(svg, v) {
    var G = zgradi(v), F = G.F, vb = meje(F, G.scena), fs = vb[2] / 26, sw = vb[2] / 220;
    narisiSceno(svg, G, vb, true);
    svg.setAttribute("viewBox", vb.join(" "));
    function pozaB(f) { var zr = f.zrc, A = f.A; if (zr && zr.y != null) return { x: A.x, y: 2 * zr.y - A.y, r: 180 - A.r, lf: [8, 2], rf: [-8, 2] }; if (zr && zr.dx) return { x: A.x + zr.dx, y: A.y, r: A.r, lf: A.lf, rf: A.rf }; return f.B; }
    function crta(t, barva, sirina, crtkano, puscica) {
      var q = []; t.forEach(function (p) { var z = q[q.length - 1]; if (!z || Math.hypot(p[0] - z[0], p[1] - z[1]) > 1.5) q.push(p); });
      if (q.length < 2) return;
      el("polyline", { points: q.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "), fill: "none", stroke: barva, "stroke-width": sirina, "stroke-linejoin": "round", "stroke-linecap": "round", "stroke-dasharray": crtkano || "none", opacity: 0.8 }, svg);
      var a = q[q.length - 2], b = q[q.length - 1], k = Math.atan2(b[1] - a[1], b[0] - a[0]), d = sirina * 4;
      if (puscica) el("path", { d: "M" + b[0] + " " + b[1] + " L" + (b[0] - d * Math.cos(k - 0.45)) + " " + (b[1] - d * Math.sin(k - 0.45)) + " L" + (b[0] - d * Math.cos(k + 0.45)) + " " + (b[1] - d * Math.sin(k + 0.45)) + " Z", fill: barva }, svg);
    }
    var pot = 0; for (var i = 1; i < F.length; i++) pot += Math.hypot(F[i].A.x - F[i - 1].A.x, F[i].A.y - F[i - 1].A.y);
    crta(F.map(function (f) { return [f.b[0], f.b[1]]; }), "#111", sw * 0.8, (sw * 1.5) + " " + (sw * 2.2), false);
    var imaB = F.some(function (f) { return pozaB(f); });
    if (imaB) crta(F.map(pozaB).filter(Boolean).map(function (p) { return [p.x, p.y]; }), "#dc2626", sw * 1.6, null, true);
    crta(F.map(function (f) { return [f.A.x, f.A.y]; }), "#1d4ed8", sw * 1.6, null, pot > 25);
    var z = F[F.length - 1], prvi = F[0];
    if (pot > 25) { var I0 = igralec(svg, "#1d4ed8", "#1e3a8a", "#93c5fd"); postaviIgralca(I0, prvi.A, null, null, null, ""); I0.g.setAttribute("opacity", "0.3"); }
    var Bz = pozaB(z);
    if (Bz) { var IB = igralec(svg, "#dc2626", "#7f1d1d", "#fca5a5"); postaviIgralca(IB, Bz, null, null, null, ""); }
    if (z.zrc && (z.zrc.dx || z.zrc.b)) { var Z2 = zoga(svg); postaviZogo(Z2, z.zrc.dx ? [z.b[0] + z.zrc.dx, z.b[1], 0] : [z.b[0], 2 * z.zrc.y - z.b[1], 0], true); }
    var IA = igralec(svg, "#1d4ed8", "#1e3a8a", "#93c5fd"); postaviIgralca(IA, z.A, null, null, null, "");
    var Z = zoga(svg); postaviZogo(Z, [z.b[0], z.b[1], 0], true);
    // številke faz na mestu, kjer se faza začne
    var postavljene = [];
    G.faze.forEach(function (f, j) {
      var fr = null; for (var q = 0; q < F.length; q++) if (F[q].faza === j) { fr = F[q]; break; }
      if (!fr) return;
      var p = f.akt === "B" && fr.B ? fr.B : fr.A, x = p.x + fs * 1.2, y = p.y - fs * 1.2;
      while (postavljene.some(function (t) { return Math.hypot(t[0] - x, t[1] - y) < fs * 1.1; })) x += fs * 1.15;
      postavljene.push([x, y]);
      el("circle", { cx: x, cy: y, r: fs * 0.55, fill: "#fff", stroke: "#0f172a", "stroke-width": sw * 0.8 }, svg);
      var t = el("text", { x: x, y: y + fs * 0.25, "text-anchor": "middle", "font-size": fs * 0.7, "font-weight": 800, fill: "#0f172a" }, svg); t.textContent = String(j + 1);
    });
    return G;
  }
  koren.querySelectorAll("svg[data-bm-staticna]").forEach(function (svg) {
    var v = VAJE[svg.getAttribute("data-bm-staticna")]; if (!v) return;
    var G = Staticna(svg, v), cilj = koren.querySelector('[data-bm-faze-za="' + v.id + '"]');
    if (cilj) cilj.textContent = G.faze.map(function (f, j) { return (j + 1) + " " + oznakaFaze(f); }).join(" · ");
  });
  koren.dataset.staticno = "1";

  var kartice = [];
  koren.querySelectorAll("[data-bm]").forEach(function (fig) { var k = Kartica(fig); if (k) kartice.push(k); });

  // ─── predvajalnik: izbira vaje in faze ───
  var panel = document.getElementById("bm-predvajalnik"), pAn = null, pFaza = -1;
  var izbira = document.getElementById("bm-izbira"), pSvg = document.getElementById("bm-p-svg"), fazeEl = document.getElementById("bm-faze");
  var vrstica = document.getElementById("bm-p-vrstica"), pIgraj = document.getElementById("bm-p-igraj");
  function pNastavi(igra) { if (!pAn) return; pAn.stanje.igra = igra; pIgraj.textContent = igra ? "❚❚ Ustavi" : "▶ Predvajaj"; }
  function pVrstica(fi) {
    if (!pAn) return; var f = pAn.faze[fi]; if (!f) { vrstica.textContent = "Začetni položaj – pritisni Predvajaj."; return; }
    vrstica.textContent = "";
    var b = document.createElement("b"); b.textContent = "Faza " + (fi + 1) + "/" + pAn.faze.length + " · " + imeFaze(f) + ": "; vrstica.appendChild(b);
    vrstica.appendChild(document.createTextNode(razlagaFaze(f)));
    fazeEl.querySelectorAll("button").forEach(function (x) { x.setAttribute("data-tece", String(+x.dataset.faza === fi && pAn.stanje.igra)); });
  }
  function pIzberiFazo(p) {
    pFaza = p; pAn.obseg(p);
    fazeEl.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(+x.dataset.faza === p)); });
    if (p >= 0) pVrstica(p); else vrstica.textContent = "Vse faze (" + pAn.faze.length + ") – pritisni Predvajaj; vrstica sproti razlaga, kaj se dogaja.";
    pAn.stanje.faza = -1;
  }
  function pNalozi(id) {
    var v = VAJE[id]; if (!v || !panel) return;
    pAn = Animacija(pSvg, v, pVrstica);
    document.getElementById("bm-p-naslov").textContent = id + " · " + (v.naslov || "");
    document.getElementById("bm-p-opis").textContent = v.opis || "";
    document.getElementById("bm-p-poudarek").textContent = v.poudarek || "";
    while (fazeEl.firstChild) fazeEl.removeChild(fazeEl.firstChild);
    var gumbi = [[-1, "Vse faze"]].concat(pAn.faze.map(function (f, j) { return [j, (j + 1) + " · " + oznakaFaze(f)]; }));
    gumbi.forEach(function (g) { var x = document.createElement("button"); x.type = "button"; x.dataset.faza = g[0]; x.textContent = g[1]; x.className = "bm-faza"; fazeEl.appendChild(x); });
    pIzberiFazo(-1); pNastavi(false);
  }
  if (panel && izbira) {
    izbira.addEventListener("change", function () { pNalozi(izbira.value); });
    panel.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || !pAn) return;
      if (b.dataset.faza != null) { pIzberiFazo(+b.dataset.faza); pNastavi(true); }
      else if (b.id === "bm-p-igraj") pNastavi(!pAn.stanje.igra);
      else if (b.id === "bm-p-znova") { pAn.znova(); pNastavi(true); }
    });
    var zac = (location.hash.match(/^#bm-([A-H][1-9])$/) || [])[1];
    if (zac && VAJE[zac]) izbira.value = zac;
    pNalozi(izbira.value);
  }

  var rocno = {};
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (vnosi) { vnosi.forEach(function (e) { var k = kartice.filter(function (x) { return x.fig === e.target; })[0]; if (!k) return; k.stanje.vidna = e.isIntersecting; if (rocno[k.fig.dataset.bm] == null) k.nastavi(e.isIntersecting); }); }, { threshold: 0.35 });
    kartice.forEach(function (k) { io.observe(k.fig); });
  } else kartice.forEach(function (k) { k.nastavi(true); });
  koren.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-bm-hitrost")) { hitrost = +b.dataset.bmHitrost; koren.querySelectorAll("[data-bm-hitrost]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); return; }
    if (b.hasAttribute("data-bm-vse")) { var on = b.dataset.bmVse === "1"; kartice.forEach(function (k) { rocno[k.fig.dataset.bm] = on; k.nastavi(on && k.stanje.vidna); }); return; }
    var fig = b.closest("[data-bm]"); if (!fig) return; var k = kartice.filter(function (x) { return x.fig === fig; })[0]; if (!k) return;
    if (b.hasAttribute("data-bm-odpri") && panel) { izbira.value = fig.dataset.bm; pNalozi(fig.dataset.bm); panel.scrollIntoView({ behavior: "smooth", block: "start" }); pNastavi(true); }
    else if (b.hasAttribute("data-bm-igraj")) { rocno[fig.dataset.bm] = !k.stanje.igra; k.nastavi(!k.stanje.igra); }
    else if (b.hasAttribute("data-bm-znova")) { k.znova(); rocno[fig.dataset.bm] = true; k.nastavi(true); }
  });
  var prej = 0;
  function zanka(t) {
    var dt = prej ? Math.min(60, t - prej) : 16; prej = t;
    kartice.forEach(function (k) { if (k.stanje.igra) k.korak(dt); });
    if (pAn && pAn.stanje.igra) pAn.korak(dt);
    requestAnimationFrame(zanka);
  }
  requestAnimationFrame(zanka);
})();
`;
