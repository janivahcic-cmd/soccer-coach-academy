// Vanilla skripta načina »Na igrišču« (uporablja jo NaIgriscu.tsx in scripts/build-artifact.mjs).
export const OZNAKE_IGRISCE = ["Dobro", "Popravi", "Ponovi jutri", "Prekratko", "Predolgo", "Premor / bolečina", "Ni prisoten"];

export const skriptaNaIgriscu = `document.querySelectorAll("[data-igrisce]").forEach(function (box) {
  if (box.dataset.igZagnano) return; box.dataset.igZagnano = "1";
  var P = JSON.parse(box.querySelector("[data-ig-podatki]").textContent);
  var okno = box.querySelector("[data-ig-okno]");
  var $ = function (s) { return okno.querySelector(s); };
  var LK = "igrisce-stanje-" + P.id, OK = "igrisce-oznake";
  var i = 0, rem = P.vaje[0].min * 60, tece = false, ura = null, lock = null, avdio = null;
  try { var st = JSON.parse(localStorage.getItem(LK) || "null"); if (st && st.i < P.vaje.length) { i = st.i; rem = st.rem; } } catch (e) {}
  function shrani() { try { localStorage.setItem(LK, JSON.stringify({ i: i, rem: rem })); } catch (e) {} }
  function mmss(s) { var m = Math.floor(s / 60), x = s % 60; return m + ":" + (x < 10 ? "0" : "") + x; }
  function el(tag, txt, cls) { var e = document.createElement(tag); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; }
  function seznam(sel, arr) { var u = $(sel); u.innerHTML = ""; (arr || []).forEach(function (t) { u.appendChild(el("li", t)); }); u.parentNode.hidden = !(arr && arr.length); }
  function pisk() {
    try {
      avdio = avdio || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.35, 0.7].forEach(function (z) { var o = avdio.createOscillator(), g = avdio.createGain(); o.frequency.value = 880; o.connect(g); g.connect(avdio.destination); g.gain.value = 0.3; o.start(avdio.currentTime + z); o.stop(avdio.currentTime + z + 0.22); });
    } catch (e) {}
    if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 300]);
  }
  function casovnik() {
    var t = $("[data-ig-cas]"); t.textContent = mmss(rem);
    t.className = "font-mono text-7xl font-bold tabular-nums sm:text-8xl " + (rem === 0 ? "text-red-400" : rem <= 60 ? "text-amber-300" : "text-white");
    $("[data-ig-start]").textContent = tece ? "❚❚ Pavza" : "▶ Start";
  }
  function narisi() {
    var v = P.vaje[i], n = P.vaje[i + 1];
    $("[data-ig-stevec]").textContent = "Vaja " + (i + 1) + " / " + P.vaje.length + " · " + v.cas;
    $("[data-ig-naslov]").textContent = v.st + ". " + v.naslov;
    $("[data-ig-naslednja]").textContent = n ? "Naslednja: " + n.st + ". " + n.naslov + " (" + n.min + " min)" : "Zadnja vaja treninga";
    seznam("[data-ig-koraki]", v.izvedba); seznam("[data-ig-poudarki]", v.poudarki);
    var u = $("[data-ig-napake]"); u.innerHTML = "";
    (v.napake || []).forEach(function (x) { var li = el("li"); li.appendChild(el("span", "✗ " + x.napaka, "text-red-300")); li.appendChild(document.createTextNode(" → " + x.popravek)); u.appendChild(li); });
    u.parentNode.hidden = !(v.napake && v.napake.length);
    var d = $("[data-ig-skica]"); d.innerHTML = "";
    var src = document.getElementById(P.id + "-vaja-" + v.st), svg = src && src.querySelector("svg");
    if (svg) { var c = svg.cloneNode(true); c.removeAttribute("width"); c.removeAttribute("height"); c.style.width = "100%"; c.style.height = "auto"; d.appendChild(c); }
    else d.appendChild(el("p", "Ta vaja nima skice.", "text-sm text-slate-400"));
    $("[data-ig-nazaj]").disabled = i === 0; $("[data-ig-naprej]").disabled = i === P.vaje.length - 1;
    casovnik(); oznakeIzpis();
  }
  function ustavi() { tece = false; clearInterval(ura); ura = null; }
  function pojdi(k) { ustavi(); i = k; rem = P.vaje[i].min * 60; shrani(); narisi(); }
  $("[data-ig-start]").addEventListener("click", function () {
    if (tece) { ustavi(); shrani(); casovnik(); return; }
    if (rem === 0) rem = P.vaje[i].min * 60;
    tece = true; casovnik();
    ura = setInterval(function () { rem = Math.max(0, rem - 1); if (rem === 0) { ustavi(); pisk(); } if (rem % 10 === 0) shrani(); casovnik(); }, 1000);
  });
  $("[data-ig-plus]").addEventListener("click", function () { rem += 60; shrani(); casovnik(); });
  $("[data-ig-ponovno]").addEventListener("click", function () { pojdi(i); });
  $("[data-ig-nazaj]").addEventListener("click", function () { if (i > 0) pojdi(i - 1); });
  $("[data-ig-naprej]").addEventListener("click", function () { if (i < P.vaje.length - 1) pojdi(i + 1); });
  function budno() { if (navigator.wakeLock) navigator.wakeLock.request("screen").then(function (l) { lock = l; }).catch(function () {}); }
  box.querySelector("[data-ig-odpri]").addEventListener("click", function () { okno.hidden = false; document.body.style.overflow = "hidden"; budno(); narisi(); });
  $("[data-ig-zapri]").addEventListener("click", function () { okno.hidden = true; document.body.style.overflow = ""; ustavi(); shrani(); if (lock) { lock.release(); lock = null; } });
  document.addEventListener("visibilitychange", function () { if (!okno.hidden && document.visibilityState === "visible") budno(); });
  // Hitre oznake: oznaka + številke igralcev (samo števke), shranjene po treningu.
  var stv = $("[data-ig-stevilke]");
  stv.addEventListener("input", function () { stv.value = stv.value.replace(/[^0-9, ]/g, ""); });
  function vse() { var SH = window.U15Shramba; return SH ? Object.assign({}, SH.dobi(OK) || {}) : {}; }
  function oznakeIzpis() {
    var u = $("[data-ig-seznam]"); u.innerHTML = "";
    (vse()[P.id] || []).slice().reverse().forEach(function (o) { u.appendChild(el("li", o.ura + " · vaja " + o.v + " · " + o.o + (o.s ? " · št. " + o.s : ""))); });
    if (!u.children.length) u.appendChild(el("li", "Še ni oznak.", "text-slate-500"));
  }
  okno.querySelectorAll("[data-ig-oznaka]").forEach(function (b) {
    b.addEventListener("click", function () {
      var SH = window.U15Shramba; if (!SH) return;
      var d = vse(), z = new Date(), seznamO = (d[P.id] || []).slice();
      seznamO.push({ v: P.vaje[i].st, o: b.dataset.igOznaka, s: stv.value.trim(), ura: z.getHours() + ":" + ("0" + z.getMinutes()).slice(-2) });
      d[P.id] = seznamO; SH.nastavi(OK, d); stv.value = ""; oznakeIzpis();
    });
  });
  var SH0 = window.U15Shramba; if (SH0) SH0.nalozi(OK).then(function () { if (!okno.hidden) oznakeIzpis(); });
  okno.addEventListener("keydown", function (e) {
    if (e.target === stv) return;
    if (e.key === " ") { e.preventDefault(); $("[data-ig-start]").click(); }
    else if (e.key === "ArrowRight") $("[data-ig-naprej]").click();
    else if (e.key === "ArrowLeft") $("[data-ig-nazaj]").click();
    else if (e.key === "Escape") $("[data-ig-zapri]").click();
  });
});`;

