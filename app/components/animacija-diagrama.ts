// Vanilla JS: animacija taktičnih diagramov (TakticniDiagram z animacija=true).
// Puščice po vrsti postanejo koraki: podaja (žoga potuje), tek (igralec teče), vodenje (igralec z žogo).
// Tek, ki se konča tam, kamor gre podaja, teče hkrati s podajo (»podaj v tek«).
export const skriptaAnimacijaDiagrama = String.raw`
(function () {
  var figure = [].slice.call(document.querySelectorAll("figure[data-anim]")).filter(function (f) { return !f.dataset.animZagnano; });
  if (!figure.length) return;
  var TIP = { p: "Podaja", t: "Tek brez žoge", v: "Vodenje" };
  function razd(a, b, c, d) { return Math.hypot(a - c, b - d); }
  function ss(u) { return u * u * (3 - 2 * u); }

  function Anim(fig) {
    fig.dataset.animZagnano = "1";
    var D = JSON.parse(fig.dataset.anim), k = D.k || 1;
    var skupine = fig.querySelectorAll("[data-ig]"), zoga = fig.querySelector("[data-anim-zoga]"), txt = fig.querySelector("[data-anim-korak]");
    var puscice = fig.querySelector("[data-anim-puscice]"), gumb = fig.querySelector("[data-anim-igraj]");
    var izhod = D.i.map(function (p) { return [p[0], p[1]]; });
    var P = D.p.map(function (a) { return { ox: a[0], oy: a[1], dx: a[2], dy: a[3], v: a[4], o: a[5] }; });
    var meja = 3 * Math.max(1, k * 0.9);

    // koraki: tek, ki se konča pri cilju podaje v istem koraku, teče hkrati
    var koraki = [];
    P.forEach(function (a) {
      var z = koraki[koraki.length - 1];
      if (z && a.v === "t" && z.some(function (b) { return b.v === "p" && razd(b.dx, b.dy, a.dx, a.dy) < meja; })) { z.push(a); return; }
      if (z && a.v === "p" && z.length === 1 && z[0].v === "t" && razd(z[0].dx, z[0].dy, a.dx, a.dy) < meja) { z.push(a); return; }
      koraki.push([a]);
    });
    function najblizji(poz, x, y, izkljuci) {
      var n = -1, m = 1e9;
      poz.forEach(function (p, i) { if (izkljuci.indexOf(i) >= 0) return; var d = razd(p[0], p[1], x, y); if (d < m) { m = d; n = i; } });
      return n;
    }
    // simulacija: začetna in končna stanja za vsak korak
    var poz = izhod.map(function (p) { return p.slice(); });
    var prva = P.filter(function (a) { return a.v !== "t"; })[0] || P[0];
    var zoga0 = D.z ? D.z.slice() : [prva.ox, prva.oy];
    var nosilec = najblizji(poz, zoga0[0], zoga0[1], []);
    if (nosilec >= 0 && razd(poz[nosilec][0], poz[nosilec][1], zoga0[0], zoga0[1]) > meja) nosilec = -1;
    var zogaPoz = zoga0.slice(), S = [];
    koraki.forEach(function (kor) {
      var od = poz.map(function (p) { return p.slice(); }), gibi = [], cas = 600, podaja = null, vodi = -1, upor = [];
      kor.forEach(function (a) {
        var d = razd(a.ox, a.oy, a.dx, a.dy);
        if (a.v === "p") { podaja = { x0: zogaPoz[0], y0: zogaPoz[1], x1: a.dx, y1: a.dy }; cas = Math.max(cas, d * 75 + 300); return; }
        var kdo = najblizji(od, a.ox, a.oy, upor); if (kdo < 0) return; upor.push(kdo);
        gibi.push({ i: kdo, x0: od[kdo][0], y0: od[kdo][1], x1: a.dx, y1: a.dy });
        poz[kdo] = [a.dx, a.dy];
        cas = Math.max(cas, d * (a.v === "v" ? 210 : 170) + 200);
        if (a.v === "v") vodi = kdo;
      });
      var stZoga = zogaPoz.slice(), stNos = nosilec;
      if (podaja) { zogaPoz = [podaja.x1, podaja.y1]; nosilec = najblizji(poz, podaja.x1, podaja.y1, []); if (nosilec >= 0 && razd(poz[nosilec][0], poz[nosilec][1], podaja.x1, podaja.y1) > meja) nosilec = -1; }
      else if (vodi >= 0) { nosilec = vodi; zogaPoz = poz[vodi].slice(); }
      else if (nosilec >= 0) zogaPoz = poz[nosilec].slice();
      var opis = kor.map(function (a) { return TIP[a.v] + (a.o ? " (" + a.o + ")" : ""); }).join(" + ");
      S.push({ od: od, gibi: gibi, cas: cas, podaja: podaja, vodi: vodi, zoga0: stZoga, nos0: stNos, opis: opis });
    });

    var st = { j: 0, t: 0, igra: false, vidna: false, cakaj: 0, rocno: null };
    function postavi(i, x, y) { var g = skupine[i]; if (g) g.setAttribute("transform", "translate(" + (x - izhod[i][0]).toFixed(2) + " " + (y - izhod[i][1]).toFixed(2) + ")"); }
    function zogaNa(x, y) { if (!zoga) return; zoga.style.display = ""; zoga.setAttribute("cx", x.toFixed(2)); zoga.setAttribute("cy", (y - 0.9 * k).toFixed(2)); }
    function izrisi() {
      if (st.j >= S.length) { var z = S[S.length - 1]; return; }
      var s = S[st.j], u = ss(Math.min(1, st.t / s.cas)), mest = s.od.map(function (p) { return p.slice(); });
      s.gibi.forEach(function (g) { mest[g.i] = [g.x0 + (g.x1 - g.x0) * u, g.y0 + (g.y1 - g.y0) * u]; });
      mest.forEach(function (p, i) { postavi(i, p[0], p[1]); });
      if (s.podaja) zogaNa(s.podaja.x0 + (s.podaja.x1 - s.podaja.x0) * Math.min(1, st.t / s.cas), s.podaja.y0 + (s.podaja.y1 - s.podaja.y0) * Math.min(1, st.t / s.cas));
      else if (s.vodi >= 0) zogaNa(mest[s.vodi][0] + 0.6 * k, mest[s.vodi][1]);
      else if (s.nos0 >= 0) zogaNa(mest[s.nos0][0] + 0.6 * k, mest[s.nos0][1]);
      else zogaNa(s.zoga0[0], s.zoga0[1]);
      if (txt) txt.textContent = "Korak " + (st.j + 1) + "/" + S.length + " · " + s.opis;
    }
    function zacetek() { st.j = 0; st.t = 0; st.cakaj = 0; izrisi(); }
    function konec() {
      var z = S[S.length - 1];
      z.gibi.forEach(function (g) { postavi(g.i, g.x1, g.y1); });
      if (txt) txt.textContent = "Konec – ponovitev čez trenutek.";
    }
    function korak(dt) {
      if (st.cakaj > 0) { st.cakaj -= dt; if (st.cakaj <= 0) { if (st.j >= S.length) zacetek(); else izrisi(); } return; }
      st.t += dt;
      var s = S[st.j];
      if (st.t >= s.cas) {
        st.t = s.cas; izrisi(); st.j++; st.t = 0;
        if (st.j >= S.length) { konec(); st.cakaj = 1400; } else st.cakaj = 250;
        return;
      }
      izrisi();
    }
    function nastavi(igra) {
      st.igra = igra;
      if (gumb) gumb.textContent = igra ? "❚❚ Ustavi" : "▶ Animacija";
      if (puscice) puscice.setAttribute("opacity", igra || st.j || st.t ? "0.35" : "1");
      if (igra && !zoga.style.display) { /* že vidna */ }
      if (igra) izrisi();
    }
    fig.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-anim-igraj")) { st.rocno = !st.igra; nastavi(!st.igra); }
      else if (b.hasAttribute("data-anim-znova")) { zacetek(); st.rocno = true; nastavi(true); }
    });
    return { fig: fig, st: st, korak: korak, nastavi: nastavi };
  }

  var A = figure.map(Anim);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (v) { v.forEach(function (e) { var a = A.filter(function (x) { return x.fig === e.target; })[0]; if (!a) return; a.st.vidna = e.isIntersecting; if (a.st.rocno == null) a.nastavi(e.isIntersecting); else if (!e.isIntersecting && a.st.igra) a.nastavi(false); }); }, { threshold: 0.5 });
    A.forEach(function (a) { io.observe(a.fig); });
  }
  var prej = 0;
  function zanka(t) { var dt = prej ? Math.min(60, t - prej) : 16; prej = t; A.forEach(function (a) { if (a.st.igra) a.korak(dt); }); requestAnimationFrame(zanka); }
  requestAnimationFrame(zanka);
})();
`;
