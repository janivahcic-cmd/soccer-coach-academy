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
    var F = [], scena = { stozci: (v.stozci || []).slice(), vratca: (v.vratca || []).slice() };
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
      var f = { t: dur, A: kl(st.A), B: st.B ? kl(st.B) : null, b: st.b.slice(), d: st.d, kdo: st.kdo, napis: st.napis, zrc: st.zrc };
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
      if (P[ime]) P[ime].apply(null, p.slice(1)); else if (window.console) console.warn("Ball mastery: neznan gib", ime, v.id);
    });
    k(700, {});
    return { F: F, scena: scena };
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

  function Kartica(fig) {
    var v = VAJE[fig.dataset.bm]; if (!v) return null;
    var G = zgradi(v), F = G.F, svg = fig.querySelector("svg"), vb = meje(F, G.scena);
    svg.setAttribute("viewBox", vb.join(" "));
    el("rect", { x: vb[0], y: vb[1], width: vb[2], height: vb[3], fill: "#166534" }, svg);
    for (var i = Math.floor(vb[1] / 40) * 40; i < vb[1] + vb[3]; i += 40) el("rect", { x: vb[0], y: i, width: vb[2], height: 20, fill: "#15803d", opacity: 0.35 }, svg);
    G.scena.vratca.forEach(function (c) { var g = el("g", { transform: "translate(" + c[0] + " " + c[1] + ") rotate(" + (c[4] || 0) + ")" }, svg); var w = (c[2] || 30) / 2, b = BARVE[c[3]] || "#fff"; el("line", { x1: -w, y1: 0, x2: w, y2: 0, stroke: b, "stroke-width": 1.4, "stroke-dasharray": "3 3" }, g); el("rect", { x: -w - 2.5, y: -2.5, width: 5, height: 5, fill: b, stroke: "#111", "stroke-width": 0.6 }, g); el("rect", { x: w - 2.5, y: -2.5, width: 5, height: 5, fill: b, stroke: "#111", "stroke-width": 0.6 }, g); });
    G.scena.stozci.forEach(function (c) { el("path", { d: "M" + c[0] + " " + (c[1] - 5) + " L" + (c[0] - 4.5) + " " + (c[1] + 4) + " L" + (c[0] + 4.5) + " " + (c[1] + 4) + " Z", fill: "#f97316", stroke: "#7c2d12", "stroke-width": 0.7 }, svg); });
    var IB = igralec(svg, "#dc2626", "#7f1d1d", "#fca5a5"), Z2 = zoga(svg), IA = igralec(svg, "#1d4ed8", "#1e3a8a", "#93c5fd"), Z = zoga(svg);
    var fs = vb[2] / 26;
    var tNapis = el("text", { x: vb[0] + vb[2] / 2, y: vb[1] + fs * 1.6, "text-anchor": "middle", "font-size": fs * 1.1, "font-weight": 800, fill: "#fde047", stroke: "#000", "stroke-width": fs * 0.12, "paint-order": "stroke" }, svg);
    var tDotik = el("text", { x: vb[0] + fs * 0.6, y: vb[1] + vb[3] - fs * 0.7, "font-size": fs * 0.9, "font-weight": 700, fill: "#fff", stroke: "#000", "stroke-width": fs * 0.1, "paint-order": "stroke" }, svg);
    var stanje = { i: 0, tt: 0, igra: false, zadnji: "", vidna: false };
    var gumb = fig.querySelector("[data-bm-igraj]");
    function izrisi() {
      var i = stanje.i, a = F[i], b = F[Math.min(i + 1, F.length - 1)], t = b.t ? Math.min(1, stanje.tt / b.t) : 1; t = t * t * (3 - 2 * t);
      var A = lPoza(a.A, b.A, t), B = lPoza(a.B, b.B, t), bal = [lerp(a.b[0], b.b[0], t), lerp(a.b[1], b.b[1], t), lerp(a.b[2] || 0, b.b[2] || 0, t)];
      if (b.d) stanje.zadnji = b.d;
      var pou = b.d && (b.d.charAt(0) === "D" || b.d.charAt(0) === "L") ? b.d.charAt(0) : "";
      postaviIgralca(IA, b.kdo === "A" ? A : A, null, null, null, b.kdo === "A" ? pou : "");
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
    }
    function korakAnim(dt) {
      stanje.tt += dt * hitrost;
      while (stanje.i < F.length - 1 && stanje.tt >= (F[stanje.i + 1].t || 0)) { stanje.tt -= F[stanje.i + 1].t || 0; stanje.i++; }
      if (stanje.i >= F.length - 1) { stanje.i = 0; stanje.tt = 0; stanje.zadnji = ""; }
      izrisi();
    }
    function nastavi(igra) { stanje.igra = igra; if (gumb) { gumb.textContent = igra ? "❚❚" : "▶"; gumb.setAttribute("aria-label", igra ? "Ustavi animacijo" : "Predvajaj animacijo"); } }
    izrisi();
    return { fig: fig, stanje: stanje, korak: korakAnim, nastavi: nastavi, znova: function () { stanje.i = 0; stanje.tt = 0; stanje.zadnji = ""; izrisi(); } };
  }

  var kartice = [];
  koren.querySelectorAll("[data-bm]").forEach(function (fig) { var k = Kartica(fig); if (k) kartice.push(k); });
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
    if (b.hasAttribute("data-bm-igraj")) { rocno[fig.dataset.bm] = !k.stanje.igra; k.nastavi(!k.stanje.igra); }
    else if (b.hasAttribute("data-bm-znova")) { k.znova(); rocno[fig.dataset.bm] = true; k.nastavi(true); }
  });
  var prej = 0;
  function zanka(t) { var dt = prej ? Math.min(60, t - prej) : 16; prej = t; kartice.forEach(function (k) { if (k.stanje.igra) k.korak(dt); }); requestAnimationFrame(zanka); }
  requestAnimationFrame(zanka);
})();
`;
