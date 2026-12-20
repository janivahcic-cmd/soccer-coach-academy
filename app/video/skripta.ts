// Vanilla JS: Video Review Studio. Posnetek: lokalni URL (URL.createObjectURL) – nikamor se ne pošlje.
// Shramba "video" = { analize: [{ id, tekma, datum, datoteka, cas, od, do, hitrost, igralec, vrsta, princip, opis, resitev, zaporedje, razlaga, risbe, ustvarjeno }] }.
// Risbe so v koordinatah 1000 × 562 (enako za video in tablo).
export const skriptaVideo = String.raw`
(function () {
  var koren = document.getElementById("vr-studio");
  if (!koren || koren.dataset.zagnano) return;
  koren.dataset.zagnano = "1";
  var S = window.U15Shramba;
  var PR = JSON.parse(koren.dataset.principi), VR = JSON.parse(koren.dataset.vrste), OR = JSON.parse(koren.dataset.orodja);
  var PRK = {}; PR.forEach(function (p) { PRK[p.koda] = p; });
  var VRK = {}; VR.forEach(function (v) { VRK[v.id] = v; });
  var ORK = {}; OR.forEach(function (o) { ORK[o.id] = o; });
  var KOL = JSON.parse(koren.dataset.kolektiv), kolektiv = {};
  function predpona(k) { return String(k || "").replace(/[0-9]+$/, ""); }
  function izrisiKolektiv() {
    var pr = predpona($("vr-princip").value), V = KOL.v[pr] || [];
    $("vr-kolektiv-faza").textContent = "Vprašanja za fazo: " + ((PRK[$("vr-princip").value] || {}).faza || "–") + ". Oceni ekipo, preden oceniš posameznika.";
    $("vr-kolektiv").innerHTML = V.map(function (q, i) {
      var izb = kolektiv[i] || "";
      return '<div class="flex flex-wrap items-center gap-2 text-sm"><span class="min-w-0 flex-1 text-slate-200">' + esc(q) + '</span><span class="flex gap-1">' +
        KOL.o.map(function (o) { var on = izb === o; return '<button type="button" data-kol="' + i + '" data-kol-o="' + esc(o) + '" class="rounded-md border px-2 py-0.5 text-xs ' + (on ? (o === "ne" ? "border-rose-400 bg-rose-950 text-rose-200" : o === "da" ? "border-emerald-400 bg-emerald-950 text-emerald-200" : "border-amber-400 bg-amber-950 text-amber-200") : "border-slate-600 text-slate-300") + '">' + esc(o) + "</button>"; }).join("") + "</span></div>";
    }).join("");
    var n = Object.keys(kolektiv).filter(function (k) { return kolektiv[k] === "ne" || kolektiv[k] === "delno"; }).length, vs = Object.keys(kolektiv).length;
    $("vr-kolektiv-povzetek").textContent = vs ? "· ocenjeno " + vs + "/" + V.length + (n ? " · težave v ekipi: " + n : "") : "";
  }
  function kolektivTxt(a) {
    var V = KOL.v[predpona(a.princip)] || [], k = a.kolektiv || {}, L = [];
    Object.keys(k).forEach(function (i) { if (V[i]) L.push("    – " + V[i].split(":")[0] + ": " + k[i]); });
    return L.length ? "Kolektivna kontrola:\n" + L.join("\n") : "";
  }
  var $ = function (id) { return document.getElementById(id); };
  var NS = "http://www.w3.org/2000/svg";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var D = { analize: [] }, risbe = [], orodje = "igralec", hitrost = 0.5, datoteka = "", url = "", urejam = null, zanka = false;
  var video = $("vr-video"), plast = $("vr-plast"), osn = $("vr-osnutek"), svg = $("vr-risbe");

  // ─── čas ───
  function fmt(s) { if (s == null || isNaN(s)) return ""; var m = Math.floor(s / 60), r = s - m * 60; return String(m).padStart(2, "0") + ":" + (r < 10 ? "0" : "") + r.toFixed(1); }
  function parse(t) { t = String(t || "").trim().replace(",", "."); if (!t) return null; var p = t.split(":"); var s = p.length > 1 ? (+p[0]) * 60 + (+p[1]) : +p[0]; return isNaN(s) ? null : s; }
  function imaVideo() { return !!url && !video.classList.contains("hidden"); }
  function zdaj() { return imaVideo() ? video.currentTime : null; }
  function osveziCas() { $("vr-cas-oznaka").textContent = imaVideo() ? fmt(video.currentTime) + " · " + String(hitrost).replace(".", ",") + "×" : "taktična tabla"; }

  // ─── posnetek ───
  $("vr-datoteka").addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(f); datoteka = f.name;
    video.src = url; video.classList.remove("hidden"); $("vr-tabla").classList.add("hidden");
    video.playbackRate = hitrost;
    $("vr-datoteka-ime").textContent = "Odprto: " + f.name + " (" + Math.round(f.size / 1048576) + " MB) – predvaja se v tej napravi.";
    video.addEventListener("loadedmetadata", function once() { video.removeEventListener("loadedmetadata", once); osveziCas(); osveziPrimere(); }, { once: true });
  });
  video.addEventListener("error", function () { $("vr-datoteka-ime").textContent = "Brskalnik tega posnetka ne zna predvajati (poskusi MP4 / H.264)."; });
  video.addEventListener("timeupdate", function () {
    osveziCas();
    if (zanka) { var od = parse($("vr-od").value), d = parse($("vr-do").value); if (od != null && d != null && d > od && video.currentTime >= d) video.currentTime = od; }
  });
  video.addEventListener("play", function () { $("vr-igraj").textContent = "❚❚ Ustavi"; svg.style.visibility = "hidden"; });
  video.addEventListener("pause", function () { $("vr-igraj").textContent = "▶ Predvajaj"; svg.style.visibility = "visible"; osveziCas(); });
  function premakni(s) { if (!imaVideo()) return; video.pause(); video.currentTime = Math.max(0, Math.min(video.duration || 1e9, video.currentTime + s)); }
  function nastaviHitrost(h) {
    hitrost = h; video.playbackRate = h; $("vr-v1").playbackRate = h; $("vr-v2").playbackRate = h;
    koren.querySelectorAll("[data-hitrost]").forEach(function (b) { var on = +b.dataset.hitrost === h; b.classList.toggle("border-sky-400", on); b.classList.toggle("text-sky-200", on); });
    osveziCas();
  }

  // ─── risanje ───
  function tocka(e) { var r = svg.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.height * 562)]; }
  function el(ime, at) { var x = document.createElementNS(NS, ime); for (var k in at) x.setAttribute(k, at[k]); return x; }
  function narisi(r, kam, animiraj, zamik) {
    var o = ORK[r.t], b = o ? o.barva : "#fff", a = r.p[0], z = r.p[1] || r.p[0], g = el("g", { "data-orodje": r.t });
    if (r.t === "igralec" || r.t === "nasprotnik") { g.appendChild(el("circle", { cx: a[0], cy: a[1], r: 22, fill: "none", stroke: b, "stroke-width": 4 })); if (r.n) { var tx = el("text", { x: a[0], y: a[1] - 28, "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: b, stroke: "#000", "stroke-width": 3, "paint-order": "stroke" }); tx.textContent = r.n; g.appendChild(tx); } }
    else if (r.t === "napaka") { g.appendChild(el("circle", { cx: a[0], cy: a[1], r: 38, fill: "rgba(244,63,94,0.15)", stroke: b, "stroke-width": 4, "stroke-dasharray": "10 6" })); var x1 = el("text", { x: a[0] + 30, y: a[1] - 30, "font-size": 26, "font-weight": 900, fill: b, stroke: "#000", "stroke-width": 3, "paint-order": "stroke" }); x1.textContent = "✕"; g.appendChild(x1); }
    else if (r.t === "kljucni") { g.appendChild(el("circle", { cx: a[0], cy: a[1], r: 16, fill: b, stroke: "#fff", "stroke-width": 3 })); var t2 = el("text", { x: a[0], y: a[1] + 7, "text-anchor": "middle", "font-size": 20, "font-weight": 900, fill: "#fff" }); t2.textContent = "!"; g.appendChild(t2); }
    else if (r.t === "prosto") { g.appendChild(el("polyline", { points: r.p.map(function (q) { return q.join(","); }).join(" "), fill: "none", stroke: b, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" })); }
    else if (r.t === "besedilo") { var tb = el("text", { x: a[0], y: a[1], "font-size": 24, "font-weight": 800, fill: "#fff", stroke: "#000", "stroke-width": 4, "paint-order": "stroke" }); tb.textContent = r.n || ""; g.appendChild(tb); }
    else if (r.t === "prostor") { g.appendChild(el("ellipse", { cx: (a[0] + z[0]) / 2, cy: (a[1] + z[1]) / 2, rx: Math.max(12, Math.abs(z[0] - a[0]) / 2), ry: Math.max(12, Math.abs(z[1] - a[1]) / 2), fill: "rgba(250,204,21,0.22)", stroke: b, "stroke-width": 3, "stroke-dasharray": "8 6" })); }
    else {
      var at = { x1: a[0], y1: a[1], x2: z[0], y2: z[1], stroke: b, "stroke-width": r.t === "pravilno" ? 6 : 4, "marker-end": "url(#vr-k-" + r.t + ")", "stroke-linecap": "round" };
      if (r.t === "gibanje") at["stroke-dasharray"] = "12 8";
      var ln = el("line", at); g.appendChild(ln);
      if (animiraj) {
        var d = Math.hypot(z[0] - a[0], z[1] - a[1]);
        ln.setAttribute("stroke-dasharray", d + " " + d); ln.setAttribute("stroke-dashoffset", d);
        ln.animate([{ strokeDashoffset: d }, { strokeDashoffset: 0 }], { duration: 900, delay: zamik || 0, fill: "forwards", easing: "ease-in-out" });
      }
    }
    kam.appendChild(g); return g;
  }
  function izrisiRisbe() {
    plast.innerHTML = ""; risbe.forEach(function (r) { narisi(r, plast); });
    var c = {}; risbe.forEach(function (r) { c[r.t] = (c[r.t] || 0) + 1; });
    var t = Object.keys(c).map(function (k) { return ORK[k].naslov + (c[k] > 1 ? " ×" + c[k] : ""); });
    var ig = $("vr-igralec").value, vr = VRK[$("vr-vrsta").value];
    $("vr-oznake").textContent = "Oznake: " + [ig ? "igralec št. " + ig : "", vr ? vr.naslov : ""].concat(t).filter(Boolean).join(" · ");
  }
  var zacetek = null, pot = [], vlecem = null;
  function oznakaPri(q) {
    for (var i = risbe.length - 1; i >= 0; i--) { var r = risbe[i]; if ((r.t === "igralec" || r.t === "nasprotnik") && Math.hypot(r.p[0][0] - q[0], r.p[0][1] - q[1]) < 26) return r; }
    return null;
  }
  svg.addEventListener("pointerdown", function (e) {
    if (sledimNacin && imaVideo()) { e.preventDefault(); if (!video.paused) video.pause(); if (!sledimAuto) dodajTocko(tocka(e)); return; }
    if (imaVideo() && !video.paused) video.pause();
    zacetek = tocka(e); pot = [zacetek]; svg.setPointerCapture(e.pointerId);
    vlecem = (orodje === "igralec" || orodje === "nasprotnik") ? oznakaPri(zacetek) : null;
  });
  svg.addEventListener("pointermove", function (e) {
    if (zacetek && vlecem) { vlecem.p = [tocka(e)]; izrisiRisbe(); return; }
    if (!zacetek || !ORK[orodje].vlecenje) return;
    var q = tocka(e);
    if (orodje === "prosto") { var z0 = pot[pot.length - 1]; if (Math.hypot(q[0] - z0[0], q[1] - z0[1]) > 4) pot.push(q); osn.innerHTML = ""; narisi({ t: "prosto", p: pot }, osn); return; }
    osn.innerHTML = ""; narisi({ t: orodje, p: [zacetek, q] }, osn);
  });
  svg.addEventListener("pointerup", function (e) {
    if (!zacetek) return; var k = tocka(e), o = ORK[orodje]; osn.innerHTML = "";
    if (vlecem) { vlecem.p = [k]; vlecem = null; zacetek = null; izrisiRisbe(); return; }
    var dolga = Math.hypot(k[0] - zacetek[0], k[1] - zacetek[1]) > 15;
    if (orodje === "prosto") { if (pot.length > 2) risbe.push({ t: "prosto", p: pot.slice() }); }
    else if (orodje === "besedilo") { var tx = prompt("Besedilo na kadru (brez imen):", ""); if (tx && tx.trim()) risbe.push({ t: "besedilo", p: [zacetek], n: tx.trim().slice(0, 40) }); }
    else if (o.vlecenje && dolga) risbe.push({ t: orodje, p: [zacetek, k] });
    else if (!o.vlecenje) risbe.push({ t: orodje, p: [zacetek], n: ($("vr-oznaka-st").value.trim() || (orodje === "igralec" ? $("vr-igralec").value : "")).replace(/[^0-9]/g, "").slice(0, 3) });
    zacetek = null; izrisiRisbe();
  });

  // ─── princip in pravilna rešitev ───
  function predlogaResitve(rocno) {
    var p = PRK[$("vr-princip").value]; if (!p) return;
    $("vr-faza").textContent = "Faza igre: " + p.faza + " · " + p.opis;
    if (rocno || !$("vr-resitev").value.trim()) $("vr-resitev").value = p.opis;
    if (rocno || !$("vr-zaporedje").value.trim()) $("vr-zaporedje").value = p.vedenja.join(" → ");
    osveziPrimere();
  }
  $("vr-princip").addEventListener("change", function () { predlogaResitve(true); if (Object.keys(kolektiv).length) { kolektiv = {}; } izrisiKolektiv(); });
  $("vr-kolektiv").addEventListener("click", function (e) {
    var b = e.target.closest("[data-kol]"); if (!b) return;
    var i = b.getAttribute("data-kol"), o = b.getAttribute("data-kol-o");
    if (kolektiv[i] === o) delete kolektiv[i]; else kolektiv[i] = o; izrisiKolektiv();
  });
  $("vr-vrsta").addEventListener("change", izrisiRisbe);
  // Odločitev ≠ izvedba ≠ izid: kaj iz tega treniramo.
  function razlaga3(o, i, z) {
    if (o === "ni mogoče oceniti" || i === "ni mogoče oceniti") return "Ni dovolj vidno – označi za ponovno oceno (drug kot, več ponovitev).";
    if (o === "neustrezna" && z === "uspešna") return "Izid je skril slabo odločitev – vseeno jo pokaži (sreča se ne ponovi).";
    if (o === "neustrezna") return "Problem je odločitev → vaja z izbiro (zaznava, več možnosti, vprašanja).";
    if (o === "ustrezna" && i !== "ustrezna") return "Odločitev je bila prava → trenira se izvedba pod pritiskom (tehnika), ne taktika.";
    if (o === "delno ustrezna") return "Delno: obstajala je boljša možnost – pokaži jo na tabli.";
    if (z === "neuspešna") return "Prava odločitev in izvedba – izid ni napaka igralca. Pohvali!";
    return "Pravilna odločitev in izvedba – kandidat za dober primer.";
  }
  function diagnoza() { $("vr-diagnoza").textContent = razlaga3($("vr-odlocitev").value, $("vr-izvedba").value, $("vr-izid").value); }
  ["vr-odlocitev", "vr-izvedba", "vr-izid"].forEach(function (i) { $(i).addEventListener("change", diagnoza); });
  $("vr-igralec").addEventListener("input", izrisiRisbe);
  function animiraj() {
    if (imaVideo() && !video.paused) video.pause();
    var zelene = risbe.filter(function (r) { return r.t === "pravilno"; });
    plast.innerHTML = "";
    risbe.forEach(function (r) { if (r.t !== "pravilno") { var g = narisi(r, plast); if (r.t === "napaka" || r.t === "gibanje") g.style.opacity = "0.35"; } });
    if (!zelene.length) { sporocilo("Za animacijo nariši vsaj eno puščico »Pravilna smer«.", true); return; }
    zelene.forEach(function (r, i) { narisi(r, plast, true, 300 + i * 1000); });
    sporocilo("Pravilna rešitev: " + $("vr-zaporedje").value);
  }

  // Korak za korakom: zaporedje pravilne izvedbe (ločeno z →) + zelene puščice po vrsti.
  var korak = -1;
  function koraki() { return $("vr-zaporedje").value.split(/→|->|\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function naslednjiKorak() {
    if (imaVideo() && !video.paused) video.pause();
    var k = koraki(), zelene = risbe.filter(function (r) { return r.t === "pravilno"; });
    var n = Math.max(k.length, zelene.length);
    if (!n) { sporocilo("Vpiši zaporedje (koraki ločeni z →) ali nariši puščice »Pravilna smer«.", true); return; }
    korak = (korak + 1) % n;
    plast.innerHTML = "";
    risbe.forEach(function (r) { if (r.t !== "pravilno") { var g = narisi(r, plast); if (r.t === "napaka" || r.t === "gibanje") g.style.opacity = "0.35"; } });
    zelene.forEach(function (r, i) { if (i < korak) narisi(r, plast); else if (i === korak) narisi(r, plast, true, 100); });
    var p = $("vr-korak"); p.classList.remove("hidden");
    p.textContent = "Korak " + (korak + 1) + "/" + n + ": " + (k[korak] || "(puščica " + (korak + 1) + ")") + (korak === n - 1 ? "  ✓ zadnji korak – naslednji klik začne znova" : "");
  }
  $("vr-zaporedje").addEventListener("input", function () { korak = -1; $("vr-korak").classList.add("hidden"); });

  // ─── primerjava z dobrim primerom ───
  function primeri() { var k = $("vr-princip").value; return D.analize.filter(function (a) { return VRK[a.vrsta] && VRK[a.vrsta].dober && a.princip === k && a.id !== urejam; }); }
  function osveziPrimere() {
    var s = $("vr-primer"), p = primeri();
    s.innerHTML = p.length ? p.map(function (a) { return '<option value="' + a.id + '">★ ' + esc(a.princip) + " · " + esc(fmt(a.cas)) + (a.igralec ? " · št. " + esc(a.igralec) : "") + (a.tekma ? " · " + esc(a.tekma) : "") + "</option>"; }).join("") : '<option value="">ni še dobrega primera za ta princip</option>';
  }
  function predvajajIzsek(v, od, d) {
    v.currentTime = od; v.playbackRate = hitrost; v.play().catch(function () {});
    v.ontimeupdate = function () { if (d != null && v.currentTime >= d) v.currentTime = od; };
  }
  function primerjaj() {
    var a = D.analize.find(function (x) { return x.id === $("vr-primer").value; });
    if (!a) { $("vr-primer-sporocilo").textContent = "Najprej shrani dober primer (vrsta »★ Dober primer«) za ta princip – iz naše tekme."; return; }
    if (!imaVideo()) { $("vr-primer-sporocilo").textContent = "Odpri posnetek, da primerjaš izseka."; return; }
    if (a.datoteka && a.datoteka !== datoteka) { $("vr-primer-sporocilo").textContent = "Dober primer je s posnetka »" + a.datoteka + "« – odpri tega za primerjavo."; return; }
    var od1 = parse($("vr-od").value), d1 = parse($("vr-do").value), c1 = parse($("vr-cas").value);
    if (od1 == null) od1 = Math.max(0, (c1 != null ? c1 : video.currentTime) - 4);
    if (d1 == null) d1 = od1 + 8;
    var od2 = a.od != null ? a.od : Math.max(0, a.cas - 4), d2 = a.do != null ? a.do : od2 + 8;
    video.pause(); $("vr-primerjava").classList.remove("hidden");
    var v1 = $("vr-v1"), v2 = $("vr-v2");
    if (v1.src !== url) { v1.src = url; v2.src = url; }
    predvajajIzsek(v1, od1, d1); predvajajIzsek(v2, od2, d2);
    $("vr-primer-sporocilo").textContent = "Oba izseka v zanki pri " + String(hitrost).replace(".", ",") + "×. Levo naša izvedba (" + fmt(od1) + "–" + fmt(d1) + "), desno dober primer (" + fmt(od2) + "–" + fmt(d2) + ").";
    $("vr-primerjava").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // ─── taktično igrišče: postavitev v istem trenutku ───
  var pitch = $("vr-postavitev"), pozG = $("vr-poz"), poz = [], izbranaPoz = null, vlecePoz = null, premaknjeno = false;
  var trenutki = [[], [], []], tr = 0, predvajam = false;
  function kopija(l) { return (l || []).map(function (q) { return { e: q.e, n: q.n, x: q.x, y: q.y }; }); }
  function izberiTr(i) { trenutki[tr] = poz; tr = i; poz = trenutki[i]; izbranaPoz = null; izrisiPoz(); }
  function vsiTrenutki() { trenutki[tr] = poz; return trenutki.map(kopija); }
  function naloziTrenutke(a) {
    var t = a && a.trenutki ? a.trenutki : [a && a.postavitev || [], [], []];
    trenutki = [kopija(t[0]), kopija(t[1]), kopija(t[2])]; tr = 0; poz = trenutki[0]; izbranaPoz = null; izrisiPoz();
  }
  function razlikaTxt(a) {
    var l = (a.trenutki || [a.postavitev || []]).filter(function (x) { return x.length; })[0] || [], c = l.filter(function (q) { return q.e === "c"; })[0], j = l.filter(function (q) { return q.e === "m" && q.n === a.igralec; })[0];
    return c && j ? " · odmik od predlaganega položaja ≈ " + metri(j, c) + " m" : "";
  }
  function metri(a, b) { return Math.round(Math.hypot((b.x - a.x) * 0.105, (b.y - a.y) * 0.121) * 10) / 10; }
  function tockaP(e) { var r = pitch.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.height * 562)]; }
  function opisPoz(l) {
    var m = l.filter(function (q) { return q.e === "m"; }).length, c = l.some(function (q) { return q.e === "c"; }), o = l.filter(function (q) { return q.e === "o"; }).length, z = l.some(function (q) { return q.e === "z"; });
    return "naši " + m + ", nasprotniki " + o + (z ? ", žoga" : "") + (c ? ", predlagani položaj" : "");
  }
  function izrisiPoz(lst) {
    var ig = $("vr-igralec").value, L = Array.isArray(lst) ? lst : poz;
    var cilj = L.filter(function (q) { return q.e === "c"; })[0], jaz = ig ? L.filter(function (q) { return q.e === "m" && q.n === ig; })[0] : null;
    var puscica = cilj && jaz && metri(jaz, cilj) > 0.5 ? '<line x1="' + jaz.x + '" y1="' + jaz.y + '" x2="' + cilj.x + '" y2="' + cilj.y + '" stroke="#facc15" stroke-width="4" stroke-dasharray="10 6" marker-end="url(#vr-poz-k)"/>' : "";
    pozG.innerHTML = '<defs><marker id="vr-poz-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#facc15"/></marker></defs>' + puscica + L.map(function (q, i) {
      if (q.e === "c") return '<circle data-i="' + i + '" cx="' + q.x + '" cy="' + q.y + '" r="24" fill="rgba(16,185,129,0.15)" stroke="#6ee7b7" stroke-width="3" stroke-dasharray="6 5"/>';
      var sel = q === izbranaPoz;
      if (q.e === "z") return '<circle data-i="' + i + '" cx="' + q.x + '" cy="' + q.y + '" r="8" fill="#fff" stroke="' + (sel ? "#facc15" : "#111") + '" stroke-width="' + (sel ? 4 : 2) + '"/>';
      var bar = q.e === "m" ? "#2563eb" : "#dc2626", fok = q.e === "m" && ig && q.n === ig;
      return '<g data-i="' + i + '" style="cursor:grab">' + (fok ? '<circle cx="' + q.x + '" cy="' + q.y + '" r="22" fill="none" stroke="#facc15" stroke-width="4"/>' : "") +
        '<circle cx="' + q.x + '" cy="' + q.y + '" r="15" fill="' + bar + '" stroke="' + (sel ? "#facc15" : "#fff") + '" stroke-width="' + (sel ? 4 : 2) + '"/>' +
        '<text x="' + q.x + '" y="' + (q.y + 5) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">' + esc(q.n || "") + "</text></g>";
    }).join("");
    $("vr-poz-razlika").textContent = cilj ? (jaz ? "Igralec št. " + ig + ": dejanski → predlagani položaj ≈ " + metri(jaz, cilj) + " m (ocena z risbe, ne meritev)." : "Vpiši številko analiziranega igralca in ga postavi na igrišče.") : "";
    koren.querySelectorAll("[data-tr]").forEach(function (b) { var i = +b.getAttribute("data-tr"); b.setAttribute("aria-pressed", String(i === tr)); b.textContent = "Trenutek " + (i + 1) + ((i === tr ? poz : trenutki[i]).length ? " ●" : ""); });
    if (lst) return;
    $("vr-poz-stanje").textContent = poz.length ? poz.length + " položajev · " + opisPoz(poz) + (izbranaPoz ? " · izbrano: " + (izbranaPoz.e === "z" ? "žoga" : izbranaPoz.e === "c" ? "predlagani položaj" : (izbranaPoz.e === "m" ? "naš " : "nasprotnik ") + (izbranaPoz.n || "")) : "") : "0 položajev";
    $("vr-poz-cas").textContent = imaVideo() ? fmt(video.currentTime) : ($("vr-cas").value || "–");
  }
  pitch.addEventListener("pointerdown", function (e) {
    var g = e.target.closest("[data-i]"), q = tockaP(e); premaknjeno = false;
    if (predvajam) return;
    var ekz = $("vr-poz-ekipa").value;
    if (g && (ekz === "z" || ekz === "c") && poz[+g.getAttribute("data-i")].e !== ekz) g = null;
    if (g) { izbranaPoz = poz[+g.getAttribute("data-i")]; vlecePoz = izbranaPoz; pitch.setPointerCapture(e.pointerId); izrisiPoz(); return; }
    var ek = $("vr-poz-ekipa").value, n = $("vr-poz-st").value.replace(/[^0-9]/g, "").slice(0, 2);
    if (ek !== "z" && n) poz = poz.filter(function (x) { return !(x.e === ek && x.n === n); });
    if (ek === "z" || ek === "c") poz = poz.filter(function (x) { return x.e !== ek; });
    if (ek === "c") n = "";
    var nov = { e: ek, n: ek === "z" ? "" : n, x: q[0], y: q[1] }; poz.push(nov); izbranaPoz = nov;
    if (ek !== "z" && ek !== "c" && n && /^[0-9]+$/.test(n) && +n < 99) $("vr-poz-st").value = "";
    izrisiPoz();
  });
  pitch.addEventListener("pointermove", function (e) { if (!vlecePoz) return; var q = tockaP(e); vlecePoz.x = Math.max(0, Math.min(1000, q[0])); vlecePoz.y = Math.max(0, Math.min(562, q[1])); premaknjeno = true; izrisiPoz(); });
  pitch.addEventListener("pointerup", function () { vlecePoz = null; });
  $("vr-igralec").addEventListener("input", function () { izrisiPoz(); });
  function predvajajTrenutke() {
    var T = vsiTrenutki().filter(function (l) { return l.length; });
    if (T.length < 2) { $("vr-poz-razlika").textContent = "Za predvajanje postavi vsaj 2 trenutka (gumb »Kopiraj prejšnji trenutek« in nato premakni igralce)."; return; }
    predvajam = true; var k = 0, t0 = performance.now(), TR = 1400, PAV = 700;
    function kljuc(q) { return q.e + (q.n || ""); }
    function okvir(t) {
      var d = t - t0, a = T[k], b = T[k + 1];
      if (d < PAV) { izrisiPoz(a); return requestAnimationFrame(okvir); }
      var f = Math.min(1, (d - PAV) / TR); f = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
      var mapB = {}; b.forEach(function (q) { mapB[kljuc(q)] = q; });
      var L = a.map(function (q) { var r = mapB[kljuc(q)]; return r ? { e: q.e, n: q.n, x: q.x + (r.x - q.x) * f, y: q.y + (r.y - q.y) * f } : q; });
      b.forEach(function (q) { if (!L.some(function (x) { return kljuc(x) === kljuc(q); })) L.push(q); });
      izrisiPoz(L);
      if (d - PAV >= TR) { k++; t0 = t; if (k >= T.length - 1) { setTimeout(function () { predvajam = false; izrisiPoz(); }, 1500); izrisiPoz(T[T.length - 1]); return; } }
      requestAnimationFrame(okvir);
    }
    requestAnimationFrame(okvir);
  }
  // Učni primer (simulacija, lastni scenarij): izguba žoge na sredini, analizirani igralec št. 6 mora najprej zaščititi sredino.
  function ucniPrimer() {
    if ((poz.length || $("vr-opis").value) && !confirm("Učni primer nadomesti trenutni vnos. Nadaljujem?")) return;
    nova();
    var M = [["1", 50, 281], ["2", 250, 85], ["4", 225, 215], ["5", 225, 345], ["3", 250, 475], ["6", 560, 305], ["8", 610, 170], ["10", 630, 420], ["7", 790, 80], ["9", 800, 285], ["11", 790, 480]];
    var O = [["1", 950, 281], ["2", 860, 90], ["4", 850, 220], ["5", 850, 340], ["3", 860, 470], ["6", 655, 265], ["8", 680, 160], ["10", 690, 400], ["7", 470, 85], ["9", 400, 285], ["11", 470, 475]];
    function sit(spr, zoga, cilj) {
      var l = M.map(function (r) { return { e: "m", n: r[0], x: r[1], y: r[2] }; }).concat(O.map(function (r) { return { e: "o", n: r[0], x: r[1], y: r[2] }; }));
      Object.keys(spr).forEach(function (k) { l.forEach(function (q) { if (q.e + q.n === k) { q.x = spr[k][0]; q.y = spr[k][1]; } }); });
      l.push({ e: "z", n: "", x: zoga[0], y: zoga[1] }); if (cilj) l.push({ e: "c", n: "", x: 470, y: 290 });
      return l;
    }
    trenutki = [
      sit({}, [634, 288], true),
      sit({ o6: [565, 262], o9: [440, 300], o10: [610, 395], m6: [580, 300], m8: [630, 185], m4: [250, 225], m5: [250, 340] }, [547, 284], true),
      sit({ o6: [565, 262], o9: [440, 300], o10: [610, 395], m6: [470, 290], m8: [600, 200], m4: [235, 225], m5: [235, 340] }, [547, 284], false)
    ];
    tr = 0; poz = trenutki[0];
    $("vr-tekma").value = "Učni primer (simulacija)"; $("vr-igralec").value = "6"; $("vr-vrsta").value = "kritje"; $("vr-princip").value = "PO3"; predlogaResitve(true);
    $("vr-odlocitev").value = "neustrezna"; $("vr-izvedba").value = "ni mogoče oceniti"; $("vr-izid").value = "neuspešna"; diagnoza();
    $("vr-opis").value = "Po izgubi žoge na sredini št. 6 stopi proti žogi, namesto da bi zaprl prostor pred branilci. Nasprotnikov napadalec se spusti med liniji.";
    $("vr-posledica").value = "Odprta podaja v prostor med vezno in obrambno linijo – branilca morata izstopiti v teku nazaj (tveganje, ne gotova posledica).";
    $("vr-vzrok").value = "Začetni položaj predaleč naprej? Prepozno zazna nevarnost? Ni dogovora, kdo pritisne in kdo zavaruje? (Preveri tudi št. 8, 10 in zadnjo linijo.)";
    $("vr-resitev").value = "Ob izgubi najprej pogled, nato hiter umik v sredino pred branilce in zapiranje podaje do napadalca; pritisk šele, ko soigralec napade nosilca žoge.";
    $("vr-zaporedje").value = "Prepoznaj izgubo → umik v sredino → zapri podajo med liniji → komuniciraj (»Jaz center!«) → pritisk šele s pomočjo";
    $("vr-razlaga").value = "Vprašanje: Kje je bila največja nevarnost, ko smo izgubili žogo? Nato: najprej zaščiti center, šele potem žogo.";
    kolektiv = { 0: "delno", 1: "ne", 2: "delno", 3: "ni vidno", 4: "ne" }; $("vr-odgovornost").value = "skupina (več igralcev)";
    $("vr-alternativa").value = "Št. 8 je ob izgubi ostal visoko, zato št. 6 ni imel kritja za sabo; morda je zato stopil proti žogi.";
    izrisiKolektiv(); $("vr-kolektiv-blok").open = true;
    $("vr-usmeritev").value = "Igra 6 proti 6 + 3 nevtralni (40 × 35 m): ob izgubi ekipa takoj zapre osrednji koridor; točka, če nasprotnik v 5 s ne poda med liniji. 4 × 3 min.";
    izrisiPoz(); izrisiRisbe();
    $("vr-poz-razlika").textContent += " Simulacija – izmišljeni položaji, ni analiza tekme.";
    sporocilo("Naložen učni primer (simulacija) – preklapljaj trenutke ali klikni »Predvajaj trenutke«. Shrani ga samo, če ga želiš obdržati.");
  }
  video.addEventListener("seeked", izrisiPoz); video.addEventListener("pause", izrisiPoz);

  // ─── shranjevanje ───
  function sporocilo(t, napaka) { var s = $("vr-sporocilo"); s.textContent = t; s.className = "text-sm " + (napaka ? "text-amber-300" : "text-emerald-300"); }
  function zberi() {
    return { tekma: $("vr-tekma").value.trim(), datum: $("vr-datum").value, datoteka: datoteka, cas: parse($("vr-cas").value), od: parse($("vr-od").value), do: parse($("vr-do").value),
      hitrost: hitrost, polcas: $("vr-polcas").value, odlocitev: $("vr-odlocitev").value, izvedba: $("vr-izvedba").value, izid: $("vr-izid").value, igralec: $("vr-igralec").value.trim(), vrsta: $("vr-vrsta").value, princip: $("vr-princip").value, opis: $("vr-opis").value.trim(),
      resitev: $("vr-resitev").value.trim(), zaporedje: $("vr-zaporedje").value.trim(), razlaga: $("vr-razlaga").value.trim(), risbe: risbe.slice(),
      posledica: $("vr-posledica").value.trim(), vzrok: $("vr-vzrok").value.trim(), potrditev: $("vr-potrditev").value, usmeritev: $("vr-usmeritev").value.trim(), kolektiv: Object.assign({}, kolektiv), odgovornost: $("vr-odgovornost").value, alternativa: $("vr-alternativa").value.trim(), zanesljivost: $("vr-zanesljivost").value, korektivna: $("vr-korektivna").value.trim(), merilo: $("vr-merilo").value.trim(), sledi: JSON.parse(JSON.stringify(sledi)), postavitev: kopija(vsiTrenutki()[0]), trenutki: vsiTrenutki() };
  }
  function shrani() {
    var z = zberi();
    if (z.cas == null && imaVideo()) z.cas = video.currentTime;
    if (!z.opis && !risbe.length && !z.sledi.length && !z.trenutki.some(function (l) { return l.length; })) { sporocilo("Dodaj opis ali vsaj eno oznako.", true); return; }
    if (z.od != null && z.do != null && z.do <= z.od) { sporocilo("Izsek do mora biti za izsekom od.", true); return; }
    if (urejam) { var a = D.analize.find(function (x) { return x.id === urejam; }); Object.assign(a, z); }
    else { z.id = S.nid(); z.ustvarjeno = new Date().toISOString().slice(0, 10); D.analize.push(z); urejam = z.id; }
    S.nastavi("video", D); sporocilo("Shranjeno."); izrisiSeznam(); osveziPrimere();
  }
  function nova() { korak = -1; $("vr-korak").classList.add("hidden"); kolektiv = {}; $("vr-odgovornost").selectedIndex = 0; setTimeout(izrisiKolektiv, 0);
    urejam = null; risbe = []; naloziTrenutke(null); $("vr-potrditev").selectedIndex = 0;
    ["vr-cas", "vr-od", "vr-do", "vr-igralec", "vr-opis", "vr-razlaga", "vr-posledica", "vr-vzrok", "vr-usmeritev", "vr-alternativa", "vr-korektivna", "vr-merilo"].forEach(function (i) { $(i).value = ""; });
    $("vr-zanesljivost").selectedIndex = 0; sledi = []; aktivna = null; izrisiSledi(); izrisiPlatno();
    $("vr-vrsta").selectedIndex = 0; $("vr-odlocitev").selectedIndex = 0; $("vr-izvedba").selectedIndex = 0; $("vr-izid").selectedIndex = 0; diagnoza(); predlogaResitve(true); izrisiRisbe(); sporocilo(""); $("vr-shrani").textContent = "Shrani videoanalizo";
    $("vr-primerjava").classList.add("hidden");
  }
  function odpri(a) { korak = -1; $("vr-korak").classList.add("hidden");
    urejam = a.id; risbe = (a.risbe || []).slice();
    $("vr-tekma").value = a.tekma || ""; $("vr-datum").value = a.datum || ""; $("vr-cas").value = fmt(a.cas); $("vr-od").value = fmt(a.od); $("vr-do").value = fmt(a.do);
    $("vr-igralec").value = a.igralec || ""; $("vr-vrsta").value = a.vrsta;
    if (a.polcas) $("vr-polcas").value = a.polcas; $("vr-odlocitev").value = a.odlocitev || "ustrezna"; $("vr-izvedba").value = a.izvedba || "ustrezna"; $("vr-izid").value = a.izid || "uspešna"; diagnoza(); $("vr-princip").value = a.princip; $("vr-opis").value = a.opis || "";
    $("vr-resitev").value = a.resitev || ""; $("vr-zaporedje").value = a.zaporedje || ""; $("vr-razlaga").value = a.razlaga || "";
    $("vr-posledica").value = a.posledica || ""; $("vr-vzrok").value = a.vzrok || ""; $("vr-usmeritev").value = a.usmeritev || ""; $("vr-potrditev").value = a.potrditev || "čaka na potrditev";
    kolektiv = Object.assign({}, a.kolektiv || {}); $("vr-odgovornost").value = a.odgovornost || "še ni določeno"; $("vr-alternativa").value = a.alternativa || ""; izrisiKolektiv();
    $("vr-zanesljivost").value = a.zanesljivost || "zanesljivo"; $("vr-korektivna").value = a.korektivna || ""; $("vr-merilo").value = a.merilo || "";
    sledi = JSON.parse(JSON.stringify(a.sledi || [])); aktivna = sledi[0] || null; izrisiSledi();
    naloziTrenutke(a);
    nastaviHitrost(a.hitrost || 0.5); predlogaResitve(false); izrisiRisbe(); $("vr-shrani").textContent = "Shrani spremembe";
    if (imaVideo() && a.cas != null) { if (a.datoteka && a.datoteka !== datoteka) sporocilo("Analiza je s posnetka »" + a.datoteka + "« – odpri ga za pravi kader.", true); else { video.pause(); video.currentTime = a.cas; sporocilo("Odprto pri " + fmt(a.cas) + "."); } }
    else sporocilo("Odprto" + (a.datoteka ? " – za kader odpri posnetek »" + a.datoteka + "«." : "."));
    $("vr-oder").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function besedilo(a) {
    var p = PRK[a.princip] || { naslov: "" }, v = VRK[a.vrsta] || { naslov: a.vrsta };
    return [(a.igralec ? "Igralec št. " + a.igralec : "Ekipa") + " · " + (fmt(a.cas) || "–") + " · " + v.naslov,
      [a.tekma, a.datum, a.polcas].filter(Boolean).join(" · ") + " · " + a.princip + " – " + p.naslov,
      a.odlocitev ? "Odločitev: " + a.odlocitev + " · izvedba: " + a.izvedba + " · izid: " + a.izid + " → " + razlaga3(a.odlocitev, a.izvedba, a.izid) : "",
      a.opis ? (v.dober ? "Dobro: " : "Napaka: ") + a.opis : "",
      a.posledica ? "Posledica: " + a.posledica : "", a.vzrok ? "Možni vzrok (hipoteza): " + a.vzrok : "",
      a.alternativa ? "Alternativna razlaga: " + a.alternativa : "",
      kolektivTxt(a), a.odgovornost && a.odgovornost !== "še ni določeno" ? "Odgovornost: " + a.odgovornost : "",
      a.potrditev ? "Potrditev trenerja: " + a.potrditev : "",
      a.zanesljivost && a.zanesljivost !== "zanesljivo" ? "Zanesljivost ocene: " + a.zanesljivost : "",
      a.resitev ? "Pravilno: " + a.resitev : "", a.zaporedje ? "Zaporedje: " + a.zaporedje : "",
      "Izsek " + (fmt(a.od) || "–") + "–" + (fmt(a.do) || "–") + " · " + String(a.hitrost || 1).replace(".", ",") + "× · oznak: " + (a.risbe || []).length,
      a.razlaga ? "Trenerjeva razlaga: " + a.razlaga : "", a.usmeritev ? "Vadbena usmeritev: " + a.usmeritev : "",
      a.korektivna ? "Korektivna vaja: " + a.korektivna : "", a.merilo ? "Merilo uspeha: " + a.merilo : "", sledTxt(a),
      a.postavitev && a.postavitev.length ? "Postavitev na igrišču: " + opisPoz(a.postavitev) + (a.trenutki ? " · trenutkov: " + a.trenutki.filter(function (l) { return l.length; }).length : "") + razlikaTxt(a) : ""].filter(Boolean).join("\n");
  }
  function izbrane() { var f = $("vr-filter").value; return D.analize.filter(function (a) { return !f || a.igralec === f; }).sort(function (a, b) { return (b.datum || "").localeCompare(a.datum || "") || (a.cas || 0) - (b.cas || 0); }); }
  function izrisiSeznam() {
    izrisiCasovnico();
    var ig = {}; D.analize.forEach(function (a) { if (a.igralec) ig[a.igralec] = 1; });
    var f = $("vr-filter"), v = f.value;
    f.innerHTML = '<option value="">vsi igralci</option>' + Object.keys(ig).sort(function (a, b) { return a - b; }).map(function (k) { return '<option value="' + esc(k) + '">igralec št. ' + esc(k) + "</option>"; }).join(""); f.value = v;
    var s = izbrane(); $("vr-st").textContent = "(" + D.analize.length + ")";
    $("s-vsi").textContent = s.length;
    $("s-odl").textContent = s.filter(function (a) { return a.odlocitev === "neustrezna"; }).length;
    $("s-izv").textContent = s.filter(function (a) { return a.odlocitev === "ustrezna" && a.izvedba && a.izvedba !== "ustrezna" && a.izvedba !== "ni mogoče oceniti"; }).length;
    $("s-dob").textContent = s.filter(function (a) { return VRK[a.vrsta] && VRK[a.vrsta].dober; }).length;
    $("s-nej").textContent = s.filter(function (a) { return a.vrsta === "nejasno" || a.zanesljivost === "ni mogoče zanesljivo oceniti" || a.odlocitev === "ni mogoče oceniti" || a.izvedba === "ni mogoče oceniti"; }).length;
    $("vr-seznam").innerHTML = s.length ? s.map(function (a) {
      var p = PRK[a.princip] || { naslov: "" }, vr = VRK[a.vrsta] || { naslov: a.vrsta }, dob = vr.dober;
      return '<article data-id="' + a.id + '" class="rounded-xl border ' + (dob ? "border-emerald-700" : "border-slate-700") + ' bg-slate-950/50 p-3 text-slate-200">' +
        '<div class="flex flex-wrap items-baseline justify-between gap-2"><strong>' + (a.igralec ? "Igralec št. " + esc(a.igralec) : "Ekipa") + " · " + esc(fmt(a.cas) || "–") + '</strong><span class="text-xs text-slate-400">' + esc([a.tekma, a.datum, a.polcas].filter(Boolean).join(" · ")) + "</span></div>" +
        '<p class="' + (dob ? "text-emerald-300" : "text-rose-300") + '">' + esc(vr.naslov) + '</p><p class="text-xs text-slate-400">' + esc(a.princip + " – " + p.naslov) + "</p>" +
        (a.odlocitev ? '<p class="mt-1 text-xs"><span class="text-slate-400">Odločitev</span> ' + esc(a.odlocitev) + ' · <span class="text-slate-400">izvedba</span> ' + esc(a.izvedba) + ' · <span class="text-slate-400">izid</span> ' + esc(a.izid) + "</p>" : "") +
        (a.opis ? '<p class="mt-1"><span class="text-slate-400">' + (dob ? "Dobro" : "Napaka") + ":</span> " + esc(a.opis) + "</p>" : "") +
        (a.resitev && !dob ? '<p class="mt-1"><span class="text-slate-400">Pravilno:</span> ' + esc(a.resitev) + "</p>" : "") +
        (a.zaporedje ? '<p class="mt-1 text-emerald-200">' + esc(a.zaporedje) + "</p>" : "") +
        (a.vzrok ? '<p class="mt-1 text-xs"><span class="text-slate-400">Hipoteza:</span> ' + esc(a.vzrok) + "</p>" : "") +
        (a.usmeritev ? '<p class="mt-1 text-xs text-sky-200"><span class="text-slate-400">Trening:</span> ' + esc(a.usmeritev) + "</p>" : "") +
        (a.potrditev ? '<p class="mt-1 text-[11px] ' + (a.potrditev === "potrjeno" ? "text-emerald-300" : a.potrditev === "zavrnjeno" ? "text-rose-300" : "text-amber-300") + '">● ' + esc(a.potrditev) + (a.postavitev && a.postavitev.length ? " · postavitev: " + esc(opisPoz(a.postavitev)) : "") + "</p>" : "") +
        '<p class="mt-1 text-xs text-slate-400">Izsek ' + esc(fmt(a.od) || "–") + "–" + esc(fmt(a.do) || "–") + " · " + String(a.hitrost || 1).replace(".", ",") + "× · oznak: " + (a.risbe || []).length + (a.datoteka ? " · " + esc(a.datoteka) : "") + "</p>" +
        (a.razlaga ? '<p class="mt-1 text-sm"><span class="text-slate-400">Razlaga:</span> ' + esc(a.razlaga) + "</p>" : "") +
        '<div class="mt-2 flex gap-3 text-xs"><button type="button" data-odpri class="text-sky-300 hover:underline">odpri</button><button type="button" data-izrezi class="text-emerald-300 hover:underline">izreži video</button><button type="button" data-brisi class="text-red-300 hover:underline">izbriši</button></div></article>';
    }).join("") : '<p class="text-slate-400">Še ni shranjenih analiz.</p>';
  }
  $("vr-seznam").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var a = D.analize.find(function (x) { return x.id === b.closest("[data-id]").dataset.id; }); if (!a) return;
    if (b.hasAttribute("data-odpri")) odpri(a);
    if (b.hasAttribute("data-izrezi")) izrezi(a);
    if (b.hasAttribute("data-brisi") && confirm("Izbrišem to analizo?")) { D.analize = D.analize.filter(function (x) { return x !== a; }); if (urejam === a.id) urejam = null; S.nastavi("video", D); izrisiSeznam(); osveziPrimere(); }
  });
  $("vr-filter").addEventListener("change", izrisiSeznam);

  // ─── izvoz ───
  function porocilo() {
    var f = $("vr-filter").value, s = izbrane();
    if (!s.length) return null;
    var L = ["POROČILO IGRALCA – VIDEO STUDIO" + (f ? " · igralec št. " + f : " · vsi igralci"), "Zasebno – deli samo z igralcem.", ""];
    var po = {}; s.forEach(function (a) { var k = a.princip; po[k] = po[k] || { n: 0, d: 0 }; if (VRK[a.vrsta] && VRK[a.vrsta].dober) po[k].d++; else po[k].n++; });
    L.push("PREGLED PO PRINCIPIH (napake / dobri primeri)");
    Object.keys(po).forEach(function (k) { L.push("  " + k + " – " + (PRK[k] ? PRK[k].naslov : "") + ": " + po[k].n + " / " + po[k].d); });
    var odl = s.filter(function (a) { return a.odlocitev === "neustrezna" || a.odlocitev === "delno ustrezna"; }).length;
    var izv = s.filter(function (a) { return a.odlocitev === "ustrezna" && a.izvedba && a.izvedba !== "ustrezna" && a.izvedba !== "ni mogoče oceniti"; }).length;
    L.push("", "ODLOČITEV ALI IZVEDBA", "  Odločitve neustrezne/delne: " + odl + " · prava odločitev, slabša izvedba: " + izv,
      "  Poudarek: " + (odl > izv ? "odločanje (zaznava, možnosti, vprašanja na treningu)." : izv > odl ? "izvedba pod pritiskom (tehnika v igralnih oblikah)." : "uravnoteženo – zberi več dogodkov."));
    var kv = {};
    s.forEach(function (a) { var V = KOL.v[predpona(a.princip)] || []; Object.keys(a.kolektiv || {}).forEach(function (i) { var o = a.kolektiv[i]; if (V[i] && (o === "ne" || o === "delno")) { var k = V[i].split(":")[0] + " (" + predpona(a.princip) + ")"; kv[k] = (kv[k] || 0) + 1; } }); });
    var kk = Object.keys(kv).sort(function (a, b) { return kv[b] - kv[a]; });
    if (kk.length) { L.push("", "KOLEKTIVNI VZORCI (ne / delno v več dogodkih)"); kk.forEach(function (k) { L.push("  • " + k + ": " + kv[k] + "×"); }); }
    var odg = s.filter(function (a) { return a.odgovornost && a.odgovornost !== "posameznik" && a.odgovornost !== "še ni določeno"; }).length;
    if (odg) L.push("  Dogodkov, kjer odgovornost ni samo igralčeva: " + odg + " – pri pogovoru z igralcem to povej.");
    var usm = s.filter(function (a) { return a.usmeritev && a.potrditev !== "zavrnjeno"; });
    var cak = s.filter(function (a) { return a.potrditev === "čaka na potrditev"; }).length;
    if (usm.length || cak) { L.push("", "VADBENE USMERITVE" + (cak ? " (še " + cak + " dogodkov čaka na potrditev)" : "")); usm.forEach(function (a) { L.push("  • " + a.princip + (a.potrditev === "potrjeno" ? "" : " [" + a.potrditev + "]") + ": " + a.usmeritev); }); }
    var cilj = Object.keys(po).sort(function (a, b) { return po[b].n - po[a].n; })[0];
    if (cilj && po[cilj].n) { L.push("", "UČNI CILJ (največ napak): " + cilj + " – " + PRK[cilj].naslov, "  Kazalnik: " + PRK[cilj].kazalnik, "  Spremljanje: isto merilo na naslednjih 3 tekmah; zapiši v Razvoj igralcev."); }
    L.push("", "DOGODKI"); s.forEach(function (a, i) { L.push((i + 1) + ". " + besedilo(a).split("\n").join("\n   "), ""); });
    return L.join("\n");
  }
  // Natisljivo poročilo (HTML za tisk ali »Shrani kot PDF« v brskalniku).
  function miniIgrisce(a) {
    var l = (a.trenutki || [a.postavitev || []]).filter(function (x) { return x && x.length; })[0];
    if (!l) return "";
    var g = '<rect width="1000" height="562" fill="#166534"/><g fill="none" stroke="#dcfce7" stroke-opacity=".7" stroke-width="3"><rect x="10" y="10" width="980" height="542"/><line x1="500" y1="10" x2="500" y2="552"/><circle cx="500" cy="281" r="60"/><rect x="10" y="141" width="120" height="280"/><rect x="870" y="141" width="120" height="280"/></g>';
    var c = l.filter(function (q) { return q.e === "c"; })[0], j = l.filter(function (q) { return q.e === "m" && q.n === a.igralec; })[0];
    if (c && j) g += '<line x1="' + j.x + '" y1="' + j.y + '" x2="' + c.x + '" y2="' + c.y + '" stroke="#facc15" stroke-width="5" stroke-dasharray="12 8"/>';
    l.forEach(function (q) {
      if (q.e === "c") g += '<circle cx="' + q.x + '" cy="' + q.y + '" r="26" fill="none" stroke="#6ee7b7" stroke-width="4" stroke-dasharray="8 6"/>';
      else if (q.e === "z") g += '<circle cx="' + q.x + '" cy="' + q.y + '" r="9" fill="#fff" stroke="#111" stroke-width="2"/>';
      else g += (q.e === "m" && q.n === a.igralec ? '<circle cx="' + q.x + '" cy="' + q.y + '" r="24" fill="none" stroke="#facc15" stroke-width="5"/>' : "") + '<circle cx="' + q.x + '" cy="' + q.y + '" r="16" fill="' + (q.e === "m" ? "#2563eb" : "#dc2626") + '" stroke="#fff" stroke-width="3"/><text x="' + q.x + '" y="' + (q.y + 6) + '" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="sans-serif">' + esc(q.n || "") + "</text>";
    });
    return '<svg viewBox="0 0 1000 562" class="igr">' + g + "</svg>";
  }
  function porociloHtml() {
    var f = $("vr-filter").value, s = izbrane();
    if (!s.length) return null;
    var po = {}; s.forEach(function (a) { var k = a.princip; po[k] = po[k] || { n: 0, d: 0 }; if (VRK[a.vrsta] && VRK[a.vrsta].dober) po[k].d++; else po[k].n++; });
    var odl = s.filter(function (a) { return a.odlocitev === "neustrezna" || a.odlocitev === "delno ustrezna"; }).length;
    var izv = s.filter(function (a) { return a.odlocitev === "ustrezna" && a.izvedba && a.izvedba !== "ustrezna" && a.izvedba !== "ni mogoče oceniti"; }).length;
    var dob = s.filter(function (a) { return VRK[a.vrsta] && VRK[a.vrsta].dober; }).length;
    var cilj = Object.keys(po).sort(function (a, b) { return po[b].n - po[a].n; })[0];
    var kv = {};
    s.forEach(function (a) { var V = KOL.v[predpona(a.princip)] || []; Object.keys(a.kolektiv || {}).forEach(function (i) { var o = a.kolektiv[i]; if (V[i] && (o === "ne" || o === "delno")) { var k = V[i].split(":")[0]; kv[k] = (kv[k] || 0) + 1; } }); });
    var usm = s.filter(function (a) { return a.usmeritev && a.potrditev !== "zavrnjeno"; });
    var tekme = {}; s.forEach(function (a) { if (a.tekma) tekme[a.tekma] = 1; });
    var H = [];
    H.push('<!DOCTYPE html><html lang="sl"><head><meta charset="utf-8"><title>Video poročilo' + (f ? " – igralec št. " + esc(f) : "") + '</title><style>',
      '@page{size:A4;margin:14mm}body{font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#0f172a;margin:0;font-size:11pt;line-height:1.4}',
      'header{border-bottom:3px solid #0b6b3a;padding-bottom:8px;margin-bottom:12px}h1{font-size:20pt;margin:0}h2{break-after:avoid;font-size:12pt;color:#0b6b3a;text-transform:uppercase;letter-spacing:.06em;margin:16px 0 6px}',
      '.pod{color:#475569;font-size:9.5pt}.kpi{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.kpi div{border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px}.kpi b{display:block;font-size:18pt}',
      'table{border-collapse:collapse;width:100%;font-size:10pt}td,th{border-bottom:1px solid #e2e8f0;padding:4px 6px;text-align:left}th{background:#f1f5f9}',
      '.cilj{border-left:5px solid #0b6b3a;background:#f0fdf4;padding:8px 10px;border-radius:6px}.dog{break-inside:avoid;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;margin:8px 0;display:grid;grid-template-columns:1fr 210px;gap:10px}',
      '.dog h3{margin:0 0 4px;font-size:11pt}.dog p{margin:2px 0}.k{color:#64748b}.ok{color:#047857}.ne{color:#b91c1c}.igr{width:210px;border-radius:6px}.ni{grid-template-columns:1fr}',
      'footer{margin-top:14px;font-size:8.5pt;color:#64748b;border-top:1px solid #e2e8f0;padding-top:6px}@media screen{body{max-width:820px;margin:20px auto;padding:0 16px}}',
      '</style></head><body>');
    H.push('<header><div class="pod">NK Ljubljana U-15 · Video studio · zasebno – deli samo z igralcem</div><h1>Video poročilo ' + (f ? "igralca št. " + esc(f) : "ekipe") + '</h1><div class="pod">' + esc(Object.keys(tekme).join(" · ") || "") + " · pripravljeno " + new Date().toLocaleDateString("sl-SI") + "</div></header>");
    H.push('<div class="kpi"><div><b>' + s.length + '</b>dogodkov</div><div><b>' + dob + '</b>dobrih primerov</div><div><b>' + odl + '</b>odločitev za izboljšati</div><div><b>' + izv + "</b>izvedb pod pritiskom</div></div>");
    if (cilj && po[cilj].n) H.push("<h2>Učni cilj</h2><div class=\"cilj\"><b>" + esc(cilj + " – " + PRK[cilj].naslov) + "</b><br>" + esc(odl > izv ? "Poudarek: odločanje – zaznava in izbira možnosti." : izv > odl ? "Poudarek: izvedba pod pritiskom – tehnika v igralnih oblikah." : "Poudarek: zberi še nekaj dogodkov.") + '<br><span class="k">Kazalnik:</span> ' + esc(PRK[cilj].kazalnik) + "</div>");
    H.push("<h2>Pregled po principih</h2><table><tr><th>Princip</th><th>Za izboljšati</th><th>Dobri primeri</th></tr>" + Object.keys(po).map(function (k) { return "<tr><td>" + esc(k + " – " + (PRK[k] ? PRK[k].naslov : "")) + "</td><td>" + po[k].n + "</td><td>" + po[k].d + "</td></tr>"; }).join("") + "</table>");
    if (usm.length) H.push("<h2>Na naslednjem treningu</h2><ul>" + usm.map(function (a) { return "<li>" + esc(a.princip + ": " + a.usmeritev) + "</li>"; }).join("") + "</ul>");
    var kk = Object.keys(kv); if (kk.length) H.push('<h2>Ekipa – ne samo ti</h2><p class="k">Kje je imela težave ekipa v istih situacijah:</p><ul>' + kk.map(function (k) { return "<li>" + esc(k) + " (" + kv[k] + "×)</li>"; }).join("") + "</ul>");
    H.push("<h2>Dogodki</h2>");
    s.forEach(function (a, i) {
      var v = VRK[a.vrsta] || { naslov: a.vrsta }, ig = miniIgrisce(a);
      H.push('<div class="dog' + (ig ? "" : " ni") + '"><div><h3>' + (i + 1) + ". " + esc((fmt(a.cas) || "–") + " · " + v.naslov) + '</h3><p class="k">' + esc([a.tekma, a.polcas, a.princip + " – " + ((PRK[a.princip] || {}).naslov || "")].filter(Boolean).join(" · ")) + "</p>" +
        (a.opis ? '<p><span class="' + (v.dober ? "ok" : "ne") + '">' + (v.dober ? "Dobro:" : "Videli smo:") + "</span> " + esc(a.opis) + "</p>" : "") +
        (a.odlocitev ? '<p class="k">Odločitev ' + esc(a.odlocitev) + " · izvedba " + esc(a.izvedba) + " · izid " + esc(a.izid) + "</p>" : "") +
        (a.resitev ? '<p><span class="ok">Pravilno:</span> ' + esc(a.resitev) + "</p>" : "") +
        (a.zaporedje ? '<p class="k">' + esc(a.zaporedje) + "</p>" : "") +
        (a.razlaga ? "<p><b>Vprašanje zate:</b> " + esc(a.razlaga) + "</p>" : "") +
        (a.korektivna ? "<p><b>Korektivna vaja:</b> " + esc(a.korektivna) + (a.merilo ? ' <span class="k">· merilo uspeha: ' + esc(a.merilo) + "</span>" : "") + "</p>" : "") +
        (a.zanesljivost && a.zanesljivost !== "zanesljivo" ? '<p class="k">Zanesljivost ocene: ' + esc(a.zanesljivost) + "</p>" : "") +
        (sledTxt(a) ? '<p class="k">' + esc(sledTxt(a)) + "</p>" : "") + "</div>" + ig + "</div>");
    });
    H.push("<footer>Poročilo temelji na ročno označenih dogodkih in oceni trenerja. Hipoteze o vzrokih so preverjene na treningu, ne v tem dokumentu. Natisni ali shrani kot PDF (Ctrl/Cmd + P).</footer></body></html>");
    return H.join("");
  }
  function izseki() {
    var s = izbrane().filter(function (a) { return a.od != null || a.cas != null; });
    return ["SEZNAM IZSEKOV ZA REZANJE", ""].concat(s.map(function (a) {
      var od = a.od != null ? a.od : Math.max(0, a.cas - 4), d = a.do != null ? a.do : od + 8;
      return fmt(od) + " – " + fmt(d) + " · " + (VRK[a.vrsta] || {}).naslov + " · " + a.princip + (a.igralec ? " · št. " + a.igralec : "") + (a.datoteka ? " · " + a.datoteka : "");
    })).join("\n");
  }
  function izsekiCsv() {
    var q = function (v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"'; };
    var s = izbrane().filter(function (a) { return a.od != null || a.cas != null; });
    var vr = [["zap", "od", "do", "trajanje_s", "polcas", "tekma", "datum", "igralec_st", "vrsta", "princip", "odlocitev", "izvedba", "izid", "datoteka"]];
    s.forEach(function (a, i) {
      var od = a.od != null ? a.od : Math.max(0, a.cas - 4), d = a.do != null ? a.do : od + 8;
      vr.push([i + 1, fmt(od), fmt(d), Math.round((d - od) * 10) / 10, a.polcas || "", a.tekma || "", a.datum || "", a.igralec || "", (VRK[a.vrsta] || {}).naslov || a.vrsta, a.princip, a.odlocitev || "", a.izvedba || "", a.izid || "", a.datoteka || ""]);
    });
    return "\ufeff" + vr.map(function (r) { return r.map(q).join(";"); }).join("\r\n");
  }
  // Izrez izseka v video datoteko: posnetek + zamrznjen kader z risbami (risbe »zapečene« v sliko).
  var snemam = false;
  function izberiMime() {
    if (typeof MediaRecorder === "undefined") return null;
    var m = ["video/mp4;codecs=avc1", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"];
    for (var i = 0; i < m.length; i++) if (MediaRecorder.isTypeSupported(m[i])) return m[i];
    return null;
  }
  function slikaRisb(a, cb) {
    var kl = svg.cloneNode(true); kl.setAttribute("width", "1280"); kl.setAttribute("height", "720"); kl.removeAttribute("style"); kl.removeAttribute("class");
    kl.querySelector("#vr-osnutek").innerHTML = ""; var pl = kl.querySelector("#vr-plast"); pl.innerHTML = "";
    (a.risbe || []).forEach(function (r) { narisi(r, pl); });
    var im = new Image(); im.onload = function () { cb(im); }; im.onerror = function () { cb(null); };
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(kl));
  }
  function izrezi(a) {
    if (snemam) { sporocilo("Izrez že poteka – počakaj.", true); return; }
    if (!imaVideo()) { sporocilo("Najprej odpri posnetek" + (a.datoteka ? " »" + a.datoteka + "«" : "") + ".", true); return; }
    if (a.datoteka && a.datoteka !== datoteka) { sporocilo("Izsek je s posnetka »" + a.datoteka + "« – odpri tega.", true); return; }
    var c = document.createElement("canvas"); c.width = 1280; c.height = 720;
    var mime = izberiMime();
    if (!mime || typeof c.captureStream !== "function") { sporocilo("Ta brskalnik ne zna snemati videa – uporabi Chrome ali Edge na računalniku (ali Seznam izsekov CSV).", true); return; }
    var x = c.getContext("2d");
    var od = a.od != null ? a.od : Math.max(0, (a.cas || 0) - 4), d = a.do != null ? a.do : od + 8;
    d = Math.min(d, video.duration || d); if (d - od < 0.5) { sporocilo("Izsek je prekratek.", true); return; }
    var kader = a.cas != null && a.cas > od && a.cas < d ? a.cas : null;
    var napis = ((VRK[a.vrsta] || {}).naslov || "") + " · " + a.princip + (a.igralec ? " · št. " + a.igralec : "") + (a.polcas ? " · " + a.polcas : "");
    slikaRisb(a, function (ris) {
      snemam = true; zanka = false;
      var bilaZvok = video.muted, bilaHitrost = video.playbackRate; video.muted = true; video.pause();
      var deli = [], rec = new MediaRecorder(c.captureStream(30), { mimeType: mime, videoBitsPerSecond: 4000000 });
      rec.ondataavailable = function (e) { if (e.data && e.data.size) deli.push(e.data); };
      var faza = "pred", zacetekZamrz = 0, konec = false;
      function okvir() {
        x.drawImage(video, 0, 0, 1280, 720);
        if (oznakeVkl && a.sledi && a.sledi.length) narisiSledi(x, 1280, video.currentTime, a.sledi);
        if (faza === "zamrz" && ris) x.drawImage(ris, 0, 0, 1280, 720);
        x.fillStyle = "rgba(0,0,0,0.65)"; x.fillRect(0, 0, 1280, 38); x.fillStyle = "#fff"; x.font = "bold 20px sans-serif";
        x.fillText(napis + " · " + fmt(video.currentTime), 14, 26);
        if (faza === "zamrz") { x.fillStyle = "rgba(4,120,87,0.9)"; x.fillRect(0, 682, 1280, 38); x.fillStyle = "#fff"; x.fillText(("Pravilno: " + (a.resitev || a.zaporedje || "")).slice(0, 110), 14, 708); }
      }
      function korakSnemanja() {
        if (konec) return;
        if (faza === "pred" && kader != null && video.currentTime >= kader) { faza = "zamrz"; video.pause(); zacetekZamrz = performance.now(); }
        if (faza === "zamrz" && performance.now() - zacetekZamrz > 4000) { faza = "po"; video.play(); }
        okvir();
        if (video.currentTime >= d || video.ended) { konec = true; video.pause(); setTimeout(function () { rec.stop(); }, 200); return; }
        requestAnimationFrame(korakSnemanja);
      }
      rec.onstop = function () {
        snemam = false; video.muted = bilaZvok; video.playbackRate = bilaHitrost;
        var b = new Blob(deli, { type: mime.split(";")[0] }), kon = mime.indexOf("mp4") >= 0 ? ".mp4" : ".webm";
        var ime = "izsek-" + a.princip + (a.igralec ? "-st-" + a.igralec : "") + "-" + fmt(od).replace(/[:.]/g, "-") + kon;
        S.prenesi(ime, b).then(function (m) { sporocilo(m === "Preneseno." ? "Izsek shranjen (" + Math.round(b.size / 1024) + " KB)." : m, m !== "Preneseno."); });
      };
      var naIskanju = function () {
        video.removeEventListener("seeked", naIskanju);
        okvir(); rec.start(500); video.playbackRate = 1;
        video.play().then(function () { requestAnimationFrame(korakSnemanja); }, function () { konec = true; rec.stop(); sporocilo("Predvajanje ni uspelo.", true); });
      };
      sporocilo("Snemam izsek " + fmt(od) + "–" + fmt(d) + " (traja približno " + Math.round(d - od + (kader != null ? 4 : 0)) + " s) …");
      video.addEventListener("seeked", naIskanju); video.currentTime = od;
    });
  }
  function slika() {
    var c = document.createElement("canvas"); c.width = 1280; c.height = 720; var x = c.getContext("2d");
    var src = imaVideo() ? video : null;
    var narisiRisbe = function () {
      var kl = svg.cloneNode(true); kl.setAttribute("width", "1280"); kl.setAttribute("height", "720"); kl.querySelector("#vr-osnutek").innerHTML = ""; kl.removeAttribute("style"); kl.removeAttribute("class");
      var tabla = imaVideo() ? "" : $("vr-tabla").innerHTML;
      var s = new XMLSerializer().serializeToString(kl).replace(/<g id="vr-plast"/, tabla + '<g id="vr-plast"');
      var im = new Image();
      im.onload = function () {
        x.drawImage(im, 0, 0, 1280, 720);
        x.fillStyle = "rgba(0,0,0,0.65)"; x.fillRect(0, 0, 1280, 34); x.fillStyle = "#fff"; x.font = "bold 18px sans-serif";
        x.fillText(((VRK[$("vr-vrsta").value] || {}).naslov || "") + " · " + $("vr-princip").value + ($("vr-igralec").value ? " · št. " + $("vr-igralec").value : "") + (imaVideo() ? " · " + fmt(video.currentTime) : ""), 12, 23);
        c.toBlob(function (b) { if (!b) { sporocilo("Slike ni bilo mogoče narediti.", true); return; } S.prenesi("kader-" + ($("vr-princip").value || "") + "-" + (fmt(imaVideo() ? video.currentTime : 0).replace(/[:.]/g, "-")) + ".png", b).then(function (m) { sporocilo(m, m !== "Preneseno."); }); }, "image/png");
      };
      im.onerror = function () { sporocilo("Slike ni bilo mogoče narediti.", true); };
      im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
    };
    if (src) { try { x.drawImage(src, 0, 0, 1280, 720); } catch (e) {} }
    narisiRisbe();
  }

  // ─── sledenje igralcev: začasni ID, ključne točke, sled in smer ───
  // Sled = { id: "P01", st: "7" | "", e: "m" | "o" | "z", k: [{ t, x, y, z (zaupanje 0–1), r (1 = ročno) }], op: [{ t, vrsta }] }.
  var platno = $("vr-sled-platno"), px = platno.getContext("2d");
  var sledi = [], aktivna = null, sledimNacin = false, oznakeVkl = true, sledimAuto = false;
  var BARVA = { m: "#3b82f6", o: "#ef4444", z: "#ffffff" };
  function sledTrajanje() { return +$("vr-sled-trajanje").value || 2; }
  function novId() { var n = 1; while (sledi.some(function (s) { return s.id === "P" + String(n).padStart(2, "0"); })) n++; return "P" + String(n).padStart(2, "0"); }
  function oznakaSledi(s) { return s.id + (s.st ? " · št. " + s.st : ""); }
  function vrstaSledi(s) { return s.e === "m" ? "naš" : s.e === "o" ? "nasprotnik" : "žoga"; }
  function uredi(k) { k.sort(function (a, b) { return a.t - b.t; }); }
  function polozaj(s, t) {
    var k = s.k; if (!k.length) return null;
    if (t < k[0].t - 0.15 || t > k[k.length - 1].t + 0.15) return null;
    if (t <= k[0].t) return { x: k[0].x, y: k[0].y, z: k[0].z, vrzel: false };
    for (var i = 1; i < k.length; i++) if (k[i].t >= t) { var a = k[i - 1], b = k[i], f = (t - a.t) / ((b.t - a.t) || 1); return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, z: Math.min(a.z, b.z), vrzel: b.t - a.t > 2 }; }
    var l = k[k.length - 1]; return { x: l.x, y: l.y, z: l.z, vrzel: false };
  }
  function napis(x, tx, cx, cy, s, ozadje, barva) {
    x.font = "bold " + Math.round(15 * s) + "px sans-serif"; var w = x.measureText(tx).width + 10 * s;
    x.fillStyle = ozadje; x.fillRect(cx - w / 2, cy - 15 * s, w, 20 * s); x.fillStyle = barva; x.textAlign = "center"; x.fillText(tx, cx, cy); x.textAlign = "left";
  }
  function narisiSledi(x, W, t, seznam) {
    var s = W / 1000;
    (seznam || sledi).forEach(function (sl) {
      var p = polozaj(sl, t); if (!p) return;
      var b = BARVA[sl.e] || "#facc15", negotovo = p.z < 0.7 || p.vrzel;
      x.save(); x.lineWidth = 3 * s; x.strokeStyle = negotovo ? "#f59e0b" : b; x.globalAlpha = 0.8; x.setLineDash(negotovo ? [6 * s, 6 * s] : []);
      x.beginPath(); var prva = true;
      for (var u = Math.max(0, t - sledTrajanje()); u <= t + 0.001; u += 0.1) { var q = polozaj(sl, u); if (!q) continue; if (prva) { x.moveTo(q.x * s, q.y * s); prva = false; } else x.lineTo(q.x * s, q.y * s); }
      x.lineTo(p.x * s, p.y * s); x.stroke(); x.restore();
      if (sl.e === "z") { x.beginPath(); x.arc(p.x * s, p.y * s, 9 * s, 0, 7); x.fillStyle = "#fff"; x.fill(); x.lineWidth = 2 * s; x.strokeStyle = "#111"; x.stroke(); return; }
      var r = polozaj(sl, t - 0.4);
      if (r) {
        var dx = p.x - r.x, dy = p.y - r.y, d = Math.hypot(dx, dy);
        if (d > 4) {
          var ux = dx / d, uy = dy / d, L = Math.min(70, 25 + d * 1.5), x0 = p.x + ux * 27, y0 = p.y + uy * 27, x1 = x0 + ux * L, y1 = y0 + uy * L;
          x.save(); x.strokeStyle = "#facc15"; x.fillStyle = "#facc15"; x.lineWidth = 4 * s;
          x.beginPath(); x.moveTo(x0 * s, y0 * s); x.lineTo(x1 * s, y1 * s); x.stroke();
          x.beginPath(); x.moveTo((x1 + ux * 4) * s, (y1 + uy * 4) * s); x.lineTo((x1 - ux * 12 - uy * 8) * s, (y1 - uy * 12 + ux * 8) * s); x.lineTo((x1 - ux * 12 + uy * 8) * s, (y1 - uy * 12 - ux * 8) * s); x.closePath(); x.fill(); x.restore();
        }
      }
      x.save(); x.lineWidth = (sl === aktivna ? 5 : 3.5) * s; x.strokeStyle = negotovo ? "#f59e0b" : b; x.setLineDash(negotovo ? [8 * s, 6 * s] : []);
      x.beginPath(); x.arc(p.x * s, p.y * s, 24 * s, 0, 7); x.stroke(); x.restore();
      napis(x, oznakaSledi(sl) + (negotovo ? " ?" : ""), p.x * s, (p.y - 34) * s, s, "rgba(0,0,0,0.72)", negotovo ? "#fbbf24" : "#fff");
      (sl.op || []).forEach(function (o) { if (Math.abs(o.t - t) < 0.6) napis(x, "⚠ " + o.vrsta, p.x * s, (p.y + 46) * s, s, "rgba(180,83,9,0.92)", "#fff"); });
    });
  }
  function glava() { var g = $("vr-glava"); if (g && video.duration) g.style.left = (video.currentTime / video.duration * 100) + "%"; }
  function izrisiPlatno() {
    px.clearRect(0, 0, 1000, 562);
    if (!imaVideo()) return;
    if (oznakeVkl) narisiSledi(px, 1000, video.currentTime);
    if (sledimNacin) {
      px.fillStyle = "rgba(2,132,199,0.88)"; px.fillRect(0, 530, 1000, 32); px.fillStyle = "#fff"; px.font = "bold 15px sans-serif";
      px.fillText(sledimAuto ? "Samodejno sledenje " + (aktivna ? oznakaSledi(aktivna) : "") + " … (gumb ga ustavi)" : "Sledenje " + (aktivna ? oznakaSledi(aktivna) : "nove sledi") + ": klikni igralca na kadru (klik ob obstoječi točki jo popravi)", 10, 551);
    }
  }
  function tece() { izrisiPlatno(); glava(); if (!video.paused && !video.ended) requestAnimationFrame(tece); }
  video.addEventListener("play", function () { requestAnimationFrame(tece); });
  ["seeked", "pause", "loadeddata"].forEach(function (ev) { video.addEventListener(ev, function () { izrisiPlatno(); glava(); }); });
  video.addEventListener("loadedmetadata", function () { izrisiCasovnico(); });
  $("vr-sled-trajanje").addEventListener("change", izrisiPlatno);
  $("vr-sled-st").addEventListener("input", function () { this.value = this.value.replace(/[^0-9]/g, "").slice(0, 2); });

  function novaSled() {
    var e = $("vr-sled-ekipa").value, st = $("vr-sled-st").value.replace(/[^0-9]/g, "").slice(0, 2);
    if (e === "z") { var z = sledi.filter(function (s) { return s.e === "z"; })[0]; if (z) { aktivna = z; izrisiSledi(); return z; } }
    var s = { id: e === "z" ? "Žoga" : novId(), st: e === "z" ? "" : st, e: e, k: [], op: [] };
    sledi.push(s); aktivna = s; $("vr-sled-st").value = ""; izrisiSledi(); return s;
  }
  function dodajTocko(q) {
    if (!aktivna) novaSled();
    var t = Math.round(video.currentTime * 100) / 100, k = aktivna.k, tc = { t: t, x: q[0], y: q[1], z: 1, r: 1 };
    var i = -1; k.forEach(function (p, j) { if (Math.abs(p.t - t) < 0.06) i = j; });
    if (i >= 0) { if (!k[i].r) aktivna.op = (aktivna.op || []).filter(function (o) { return Math.abs(o.t - t) > 0.06; }); k[i] = tc; } else { k.push(tc); uredi(k); }
    izrisiSledi(); izrisiPlatno();
    var sk = +$("vr-sled-skok").value; if (sk > 0) video.currentTime = Math.min((video.duration || 1e9) - 0.05, t + sk);
  }
  function brisiTocko() {
    if (!aktivna || !imaVideo()) { sporocilo("Izberi sled in odpri posnetek.", true); return; }
    var t = video.currentTime, k = aktivna.k, i = -1, m = 0.3;
    k.forEach(function (p, j) { var d = Math.abs(p.t - t); if (d < m) { m = d; i = j; } });
    if (i < 0) { sporocilo("Ob tem času sled nima točke (±0,3 s).", true); return; }
    k.splice(i, 1); izrisiSledi(); izrisiPlatno(); sporocilo("Točka izbrisana.");
  }
  function kontrolaSledi(s) {
    var k = s.k || [], n = k.length, roc = 0, niz = 0, vrz = 0, vz = 0;
    k.forEach(function (p, i) { if (p.r) roc++; if (p.z < 0.7) niz++; vz += p.z; if (i && p.t - k[i - 1].t > 2) vrz++; });
    var op = (s.op || []).length;
    var ocena = !n ? "brez točk" : n < 3 ? "premalo točk" : (niz || vrz || op) ? "preveri" : "stabilno";
    return { n: n, roc: roc, niz: niz, vrz: vrz, op: op, zaupanje: n ? Math.round(vz / n * 100) : 0, ocena: ocena, od: n ? k[0].t : null, do: n ? k[n - 1].t : null };
  }
  function izrisiSledi() {
    var opt = sledi.map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(oznakaSledi(s)) + "</option>"; }).join("") || '<option value="">ni sledi</option>';
    var a = $("vr-sled-a"), b = $("vr-sled-b"), va = a.value, vb = b.value;
    a.innerHTML = opt; b.innerHTML = opt; if (va) a.value = va; if (vb) b.value = vb;
    if (a.selectedIndex < 0) a.selectedIndex = 0; if (b.selectedIndex < 0) b.selectedIndex = 0;
    if (sledi.length > 1 && a.value === b.value) b.selectedIndex = a.selectedIndex === 0 ? 1 : 0;
    $("vr-sled-seznam").innerHTML = sledi.length ? sledi.map(function (s) {
      var c = kontrolaSledi(s), barva = c.ocena === "stabilno" ? "text-emerald-300" : c.ocena === "preveri" ? "text-amber-300" : "text-slate-400";
      return '<div data-sled="' + esc(s.id) + '" class="rounded-xl border px-3 py-2 ' + (s === aktivna ? "border-sky-400 bg-sky-950/40" : "border-slate-700 bg-slate-950/40") + '">' +
        '<div class="flex items-center justify-between gap-2"><button type="button" data-sled-izberi="1" class="text-left font-bold text-white"><span style="color:' + (BARVA[s.e] || "#fff") + '">●</span> ' + esc(oznakaSledi(s)) + ' <span class="font-normal text-slate-400">' + vrstaSledi(s) + (s === aktivna ? " · aktivna" : "") + "</span></button>" +
        '<span class="text-xs font-bold ' + barva + '">' + c.ocena + "</span></div>" +
        '<p class="mt-1 text-xs text-slate-400">' + c.n + " točk (ročno " + c.roc + ")" + (c.n ? " · " + fmt(c.od) + "–" + fmt(c.do) + " · zaupanje " + c.zaupanje + " %" : "") + (c.vrz ? " · vrzeli nad 2 s: " + c.vrz : "") + "</p>" +
        ((s.op || []).length ? '<p class="mt-1 text-xs text-amber-300">' + s.op.map(function (o) { return "⚠ " + esc(o.vrsta) + " " + fmt(o.t); }).join(" · ") + "</p>" : "") +
        '<div class="mt-2 flex flex-wrap gap-1"><button type="button" data-sled-st="1" class="rounded border border-slate-600 px-2 py-0.5 text-xs">številka</button>' +
        ((s.op || []).length ? '<button type="button" data-sled-potrdi="1" class="rounded border border-emerald-700 px-2 py-0.5 text-xs text-emerald-200">pregledano – počisti ⚠</button>' : "") +
        '<button type="button" data-sled-brisi="1" class="rounded border border-rose-800 px-2 py-0.5 text-xs text-rose-200">izbriši sled</button></div></div>';
    }).join("") : '<p class="text-xs text-slate-500">Še ni sledi. Odpri posnetek, ustavi kader, vklopi način sledenja in klikni igralca.</p>';
    izrisiCasovnico();
  }
  $("vr-sled-seznam").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var s = sledi.filter(function (x) { return x.id === b.closest("[data-sled]").dataset.sled; })[0]; if (!s) return;
    if (b.hasAttribute("data-sled-izberi")) { aktivna = s; if (imaVideo() && s.k.length) { video.pause(); video.currentTime = s.k[s.k.length - 1].t; } }
    else if (b.hasAttribute("data-sled-st")) { if (s.e === "z") return; var n = prompt("Številka igralca (samo, če je na posnetku vidna):", s.st || ""); if (n != null) s.st = n.replace(/[^0-9]/g, "").slice(0, 2); }
    else if (b.hasAttribute("data-sled-potrdi")) s.op = [];
    else if (b.hasAttribute("data-sled-brisi")) { if (!confirm("Izbrišem sled " + s.id + "?")) return; sledi = sledi.filter(function (x) { return x !== s; }); if (aktivna === s) aktivna = sledi[0] || null; }
    izrisiSledi(); izrisiPlatno();
  });
  function zamenjajSledi() {
    var a = sledi.filter(function (x) { return x.id === $("vr-sled-a").value; })[0], b = sledi.filter(function (x) { return x.id === $("vr-sled-b").value; })[0];
    if (!a || !b || a === b || !imaVideo()) { sporocilo("Izberi dve različni sledi in čas, od katerega sta zamenjani.", true); return; }
    var t = video.currentTime - 0.005, ka = a.k.filter(function (p) { return p.t >= t; }), kb = b.k.filter(function (p) { return p.t >= t; });
    a.k = a.k.filter(function (p) { return p.t < t; }).concat(kb); b.k = b.k.filter(function (p) { return p.t < t; }).concat(ka);
    [a, b].forEach(function (s) { s.op = (s.op || []).filter(function (o) { return o.vrsta !== "možna zamenjava ID"; }); s.op.push({ t: Math.round(video.currentTime * 100) / 100, vrsta: "ID popravljen ročno" }); });
    izrisiSledi(); izrisiPlatno(); sporocilo("Sledi " + a.id + " in " + b.id + " zamenjani od " + fmt(video.currentTime) + " naprej.");
  }
  // Samodejno sledenje 2.0: napoved gibanja, prilagodljivo iskalno območje, grobo + natančno iskanje,
  // predloga, manj občutljiva na svetlobo, preverjanje dvoumnosti in varno ustavljanje. Ni detektor igralcev – trener potrdi.
  var mc = document.createElement("canvas"); mc.width = 320; mc.height = 180; var mx = mc.getContext("2d", { willReadFrequently: true });
  var MS = 0.32, RP = 8, MIN_Z = 0.5;
  function cakajIskanje(t) {
    return new Promise(function (res, rej) {
      var konec = false, h = function () { if (konec) return; konec = true; clearTimeout(ura); video.removeEventListener("seeked", h); res(); };
      var ura = setTimeout(function () { if (konec) return; konec = true; video.removeEventListener("seeked", h); rej(new Error("seek")); }, 3000);
      video.addEventListener("seeked", h); video.currentTime = Math.max(0, Math.min(t, (video.duration || t) - 0.02));
    });
  }
  function slikaMala() { if (video.readyState < 2) throw new Error("kader"); mx.drawImage(video, 0, 0, 320, 180); return mx.getImageData(0, 0, 320, 180).data; }
  // Značilke: svetlost brez povprečja zaplate (odporno na osvetlitev) + dve barvni razliki.
  function predloga(g, cx, cy) {
    var p = [], L = [], x, y, i, m = 0;
    for (y = -RP; y <= RP; y++) for (x = -RP; x <= RP; x++) { var xx = Math.min(319, Math.max(0, cx + x)), yy = Math.min(179, Math.max(0, cy + y)), o = (yy * 320 + xx) * 4, sv = (g[o] + g[o + 1] + g[o + 2]) / 3; L.push(sv); m += sv; p.push(0, g[o] - g[o + 1], g[o + 1] - g[o + 2]); }
    m /= L.length; for (i = 0; i < L.length; i++) p[i * 3] = L[i] - m;
    return p;
  }
  function razlika(a, b) { var s = 0; for (var i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length; }
  function zaupanjeIz(r) { return Math.max(0, Math.min(1, 1 - r / 45)); }
  function svetlost(g) { var a = 0, n = 0; for (var y = 8; y < 180; y += 16) for (var x = 8; x < 320; x += 16) { var o = (y * 320 + x) * 4; a += (g[o] + g[o + 1] + g[o + 2]) / 3; n++; } return a / n; }
  function isci(g, tpl, cx, cy, W) {
    var vse = [], dx, dy, x, y;
    for (dy = -W; dy <= W; dy += 2) for (dx = -W; dx <= W; dx += 2) { x = Math.max(0, Math.min(319, cx + dx)); y = Math.max(0, Math.min(179, cy + dy)); vse.push({ r: razlika(tpl, predloga(g, x, y)), x: x, y: y }); }
    vse.sort(function (a, b) { return a.r - b.r; });
    var best = vse[0];
    for (dy = -2; dy <= 2; dy++) for (dx = -2; dx <= 2; dx++) { x = Math.max(0, Math.min(319, vse[0].x + dx)); y = Math.max(0, Math.min(179, vse[0].y + dy)); var r = razlika(tpl, predloga(g, x, y)); if (r < best.r) best = { r: r, x: x, y: y }; }
    var drugi = vse.filter(function (q) { return Math.hypot(q.x - best.x, q.y - best.y) > RP * 1.5; })[0] || { r: 1e9 };
    return { best: best, drugi: drugi, rob: drugi.r - best.r };
  }
  async function samodejno() {
    if (sledimAuto) { sledimAuto = false; return; }
    if (!imaVideo()) { sporocilo("Najprej odpri posnetek.", true); return; }
    if (!aktivna || !aktivna.k.length) { sporocilo("Najprej ročno označi igralca (vsaj ena točka v načinu sledenja).", true); return; }
    var s = aktivna, zad = s.k[s.k.length - 1], t = zad.t, korak = 0.2, kon = Math.min((video.duration || 0) - 0.05, t + (+$("vr-sled-dolzina").value || 4)), ustavljeno = "", dodanih = 0, negotovo = false;
    sledimAuto = true; video.pause(); $("vr-sled-auto").textContent = "■ Ustavi samodejno";
    try {
      await cakajIskanje(t);
      var g = slikaMala(), cx = Math.round(zad.x * MS), cy = Math.round(zad.y * MS), tpl = predloga(g, cx, cy), luc = svetlost(g);
      // začetna hitrost iz zadnjih dveh točk (pik / s v merilu 320 × 180)
      var pred = s.k.length > 1 ? s.k[s.k.length - 2] : null, vx = 0, vy = 0, imaHitrost = false;
      if (pred && zad.t - pred.t > 0.05 && zad.t - pred.t < 1.5) { vx = (zad.x - pred.x) * MS / (zad.t - pred.t); vy = (zad.y - pred.y) * MS / (zad.t - pred.t); imaHitrost = true; }
      while (sledimAuto && t + korak <= kon + 1e-6) {
        var nt = Math.round((t + korak) * 100) / 100; await cakajIskanje(nt);
        var gPrej = g; g = slikaMala();
        var rocna = s.k.filter(function (p) { return p.r && Math.abs(p.t - nt) < 0.06; })[0];
        if (rocna) { var nx = Math.round(rocna.x * MS), ny = Math.round(rocna.y * MS); vx = (nx - cx) / (nt - t); vy = (ny - cy) / (nt - t); cx = nx; cy = ny; tpl = predloga(g, cx, cy); luc = svetlost(g); t = nt; imaHitrost = true; continue; }
        var sv = svetlost(g); if (Math.abs(sv - luc) > 30) { ustavljeno = "možna menjava kadra ali osvetlitve"; t = nt; break; }
        var px0 = Math.round(cx + vx * korak), py0 = Math.round(cy + vy * korak), W = imaHitrost ? Math.max(10, Math.min(30, Math.round(10 + Math.hypot(vx, vy) * korak * 1.5))) : 20;
        var r = isci(g, tpl, px0, py0, W), z = zaupanjeIz(r.best.r);
        if (z < MIN_Z) { ustavljeno = "izguba sledenja"; t = nt; break; }
        if (r.rob < 1.5 && zaupanjeIz(r.drugi.r) > 0.55) { ustavljeno = "možna zamenjava ID"; t = nt; break; }
        // Preverjanje naprej–nazaj: najdeni položaj mora v prejšnjem kadru kazati nazaj na istega igralca.
        if (z >= 0.62) {
          var nazaj = isci(gPrej, predloga(g, r.best.x, r.best.y), cx, cy, Math.min(12, W));
          if (zaupanjeIz(nazaj.best.r) < 0.48 || Math.hypot(nazaj.best.x - cx, nazaj.best.y - cy) > 7) { ustavljeno = "neujemanje naprej–nazaj – preveri identiteto"; t = nt; break; }
        }
        // Prekrivanje: ob negotovem ujemanju daleč od napovedi raje nadaljuj po napovedi in točko označi.
        if (z < 0.7) { if (imaHitrost && Math.hypot(r.best.x - px0, r.best.y - py0) > 4) r.best = { r: r.best.r, x: px0, y: py0 }; if (!negotovo) { s.op = s.op || []; s.op.push({ t: nt, vrsta: "prekrivanje – preveri" }); } negotovo = true; } else negotovo = false;
        var nvx = (r.best.x - cx) / korak, nvy = (r.best.y - cy) / korak; vx = vx * 0.4 + nvx * 0.6; vy = vy * 0.4 + nvy * 0.6;
        cx = r.best.x; cy = r.best.y; t = nt; luc = sv; imaHitrost = true;
        s.k = s.k.filter(function (p) { return Math.abs(p.t - t) >= 0.06; });
        s.k.push({ t: t, x: Math.round(cx / MS), y: Math.round(cy / MS), z: Math.round(Math.min(z, 0.5 + r.rob / 10) * 100) / 100, r: 0 }); uredi(s.k); dodanih++;
        // Vzorec igralca posodobimo samo ob zanesljivem ujemanju; ob negotovosti ostane zamrznjen.
        if (z >= 0.72 && r.rob >= 1.5) { var nov = predloga(g, cx, cy); for (var i = 0; i < tpl.length; i++) tpl[i] = tpl[i] * 0.88 + nov[i] * 0.12; }
        izrisiPlatno();
      }
      if (ustavljeno) { s.op = s.op || []; s.op.push({ t: t, vrsta: ustavljeno }); }
      sporocilo(ustavljeno ? "Varno ustavljeno pri " + fmt(t) + ": " + ustavljeno + " – preveri kader, klikni pravega igralca in nadaljuj." : "Samodejno do " + fmt(t) + " (dodanih točk: " + dodanih + ") – preglej celotno sled pri predvajanju.", !!ustavljeno);
    } catch (err) { sporocilo("Sledenje ustavljeno: kader ni bil pravočasno na voljo – nadaljuj ročno.", true); }
    sledimAuto = false; $("vr-sled-auto").textContent = "⟿ Samodejno naprej (preverjeno)"; izrisiSledi(); izrisiPlatno();
  }
  function sledTxt(a) {
    var l = (a.sledi || []).filter(function (s) { return s.k && s.k.length; });
    if (!l.length) return "";
    return "Sledenje: " + l.map(function (s) { var c = kontrolaSledi(s); return oznakaSledi(s) + " (" + vrstaSledi(s) + ", " + c.n + " točk " + fmt(c.od) + "–" + fmt(c.do) + ", " + c.ocena + ((s.op || []).length ? ": " + s.op.map(function (o) { return o.vrsta + " " + fmt(o.t); }).join(", ") : "") + ")"; }).join("; ");
  }
  // Časovnica dogodkov in sledi
  function izrisiCasovnico() {
    var c = $("vr-casovnica"), dur = video.duration;
    if (!imaVideo() || !dur) { c.innerHTML = '<span class="absolute inset-0 flex items-center justify-center text-[11px] text-slate-500">Časovnica dogodkov – odpri posnetek</span>'; return; }
    var dog = D.analize.filter(function (a) { return a.cas != null && (!a.datoteka || a.datoteka === datoteka); });
    var h = sledi.map(function (s, i) { var cc = kontrolaSledi(s); if (!cc.n) return ""; return '<span class="pointer-events-none absolute" style="bottom:' + (2 + (i % 3) * 3) + "px;height:2px;left:" + (cc.od / dur * 100) + "%;width:" + Math.max(0.4, (cc.do - cc.od) / dur * 100) + "%;background:" + (BARVA[s.e] || "#fff") + '"></span>'; }).join("");
    h += dog.map(function (a) { var dob = VRK[a.vrsta] && VRK[a.vrsta].dober; return '<button type="button" data-cas-id="' + esc(a.id) + '" title="' + esc(fmt(a.cas) + " · " + ((VRK[a.vrsta] || {}).naslov || "") + " · " + a.princip + (a.igralec ? " · št. " + a.igralec : "")) + '" aria-label="Odpri dogodek ' + esc(fmt(a.cas)) + '" class="absolute rounded-sm" style="top:3px;height:20px;width:10px;margin-left:-5px;left:' + (a.cas / dur * 100) + "%;background:" + (dob ? "#34d399" : "#fb7185") + (a.id === urejam ? ";outline:2px solid #fff" : "") + '"></button>'; }).join("");
    c.innerHTML = h + '<span id="vr-glava" class="pointer-events-none absolute" style="top:0;bottom:0;width:2px;background:#fff;left:' + (video.currentTime / dur * 100) + '%"></span>';
  }
  $("vr-casovnica").addEventListener("click", function (e) {
    if (!imaVideo() || !video.duration) return;
    var b = e.target.closest("[data-cas-id]");
    if (b) { var a = D.analize.filter(function (x) { return x.id === b.dataset.casId; })[0]; if (a) odpri(a); return; }
    var r = this.getBoundingClientRect(); video.pause(); video.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * video.duration;
  });
  function nastaviNacin(on) {
    sledimNacin = on; var b = $("vr-sled-nacin"); b.setAttribute("aria-pressed", String(on)); b.textContent = "◎ Način sledenja: " + (on ? "vklopljen" : "izklopljen");
    svg.style.cursor = on ? "cell" : "crosshair"; if (on && imaVideo()) video.pause(); izrisiPlatno();
  }

  // ─── gumbi ───
  koren.addEventListener("click", function (e) {
    var h = e.target.closest("[data-hitrost]"); if (h) { nastaviHitrost(+h.dataset.hitrost); return; }
    var o = e.target.closest("[data-orodje]");
    if (o && o.tagName === "BUTTON") { orodje = o.dataset.orodje; koren.querySelectorAll("button[data-orodje]").forEach(function (b) { b.setAttribute("aria-pressed", b === o ? "true" : "false"); }); return; }
    var z = e.target.closest("[data-zdaj]"); if (z) { var t = zdaj(); if (t == null) { sporocilo("Najprej odpri posnetek.", true); return; } $(z.dataset.zdaj).value = fmt(t); if (z.dataset.zdaj === "vr-cas" && !$("vr-od").value) { $("vr-od").value = fmt(Math.max(0, t - 4)); $("vr-do").value = fmt(t + 8); } return; }
    var b = e.target.closest("[data-v]"); if (!b) return;
    var v = b.dataset.v;
    if (v === "igraj") { if (!imaVideo()) { sporocilo("Najprej odpri posnetek (zgoraj).", true); return; } zanka = false; if (video.paused) video.play(); else video.pause(); }
    else if (v === "nazaj5") premakni(-5); else if (v === "naprej5") premakni(5);
    else if (v === "slicica-") premakni(-1 / 25); else if (v === "slicica+") premakni(1 / 25);
    else if (v === "izsek") { var od = parse($("vr-od").value); if (!imaVideo() || od == null) { sporocilo("Odpri posnetek in nastavi »Izsek od« in »do«.", true); return; } zanka = true; video.currentTime = od; video.play(); }
    else if (v === "razveljavi") { risbe.pop(); izrisiRisbe(); }
    else if (v === "pocisti") { risbe = []; izrisiRisbe(); }
    else if (v === "animiraj") animiraj();
    else if (v === "korak") naslednjiKorak();
    else if (v.indexOf("tr-") === 0 && /^tr-[0-2]$/.test(v)) izberiTr(+v.slice(3));
    else if (v === "tr-kopiraj") { if (tr === 0) { $("vr-poz-razlika").textContent = "Izberi trenutek 2 ali 3 – kopira se prejšnji."; } else if (!poz.length || confirm("Nadomestim položaje tega trenutka s prejšnjim?")) { poz = kopija(trenutki[tr - 1]); trenutki[tr] = poz; izbranaPoz = null; izrisiPoz(); } }
    else if (v === "tr-predvajaj") { if (!predvajam) predvajajTrenutke(); }
    else if (v === "ucni-primer") ucniPrimer();
    else if (v === "poz-razveljavi") { poz.pop(); izbranaPoz = null; izrisiPoz(); }
    else if (v === "poz-pocisti") { if (!poz.length || confirm("Počistim vse položaje?")) { poz = []; izbranaPoz = null; izrisiPoz(); } }
    else if (v === "poz-izbrisi") { if (izbranaPoz) { poz = poz.filter(function (x) { return x !== izbranaPoz; }); izbranaPoz = null; izrisiPoz(); } }
    else if (v === "izseki-csv") { if (!D.analize.length) { sporocilo("Ni analiz.", true); return; } S.prenesi("izseki.csv", izsekiCsv()).then(function (m) { sporocilo(m, m !== "Preneseno."); }); }
    else if (v === "primerjaj") primerjaj();
    else if (v === "sled-nacin") { if (!imaVideo()) { sporocilo("Sledenje deluje na odprtem posnetku.", true); return; } nastaviNacin(!sledimNacin); }
    else if (v === "sled-nova") { novaSled(); if (imaVideo()) nastaviNacin(true); sporocilo("Nova sled " + oznakaSledi(aktivna) + " – klikni igralca na kadru."); }
    else if (v === "sled-auto") samodejno();
    else if (v === "sled-tocka-brisi") brisiTocko();
    else if (v === "sled-zamenjaj") zamenjajSledi();
    else if (v === "sled-oznake") { oznakeVkl = !oznakeVkl; b.setAttribute("aria-pressed", String(oznakeVkl)); b.textContent = "Oznake na videu: " + (oznakeVkl ? "vklop" : "izklop"); izrisiPlatno(); }
    else if (v === "shrani") shrani();
    else if (v === "nova") nova();
    else if (v === "slika") slika();
    else if (v === "porocilo-tisk") { var ht = porociloHtml(); if (!ht) { sporocilo("Ni analiz za poročilo.", true); return; } S.prenesi("video-porocilo" + ($("vr-filter").value ? "-st-" + $("vr-filter").value : "") + ".html", ht).then(function (m) { sporocilo(m === "Preneseno." ? "Preneseno – odpri datoteko in natisni ali shrani kot PDF." : m, m !== "Preneseno."); }); }
    else if (v === "porocilo") { var t = porocilo(); if (!t) { sporocilo("Ni analiz za poročilo.", true); return; } S.prenesi("porocilo-video" + ($("vr-filter").value ? "-st-" + $("vr-filter").value : "") + ".txt", t).then(function (m) { sporocilo(m, m !== "Preneseno."); }); }
    else if (v === "izseki") { if (!D.analize.length) { sporocilo("Ni analiz.", true); return; } S.prenesi("izseki.txt", izseki()).then(function (m) { sporocilo(m, m !== "Preneseno."); }); }
    else if (v === "kopiraj") { var vse = izbrane().map(besedilo).join("\n\n"); (navigator.clipboard ? navigator.clipboard.writeText(vse) : Promise.reject()).then(function () { sporocilo("Kopirano."); }, function () { sporocilo("Kopiranje ni uspelo.", true); }); }
  });
  document.addEventListener("keydown", function (e) {
    if (!imaVideo() || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !koren.offsetParent) return;
    if (e.key === " ") { e.preventDefault(); if (video.paused) video.play(); else video.pause(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); premakni(e.shiftKey ? -5 : -1 / 25); }
    else if (e.key === "ArrowRight") { e.preventDefault(); premakni(e.shiftKey ? 5 : 1 / 25); }
  });

  $("vr-datum").value = new Date().toISOString().slice(0, 10);
  predlogaResitve(true); nastaviHitrost(0.5); izrisiRisbe(); osveziCas(); izrisiSledi();
  izrisiKolektiv();
  S.nalozi("video").then(function (d) { if (d && Array.isArray(d.analize)) D = d; izrisiSeznam(); osveziPrimere(); });
  S.naSpremembo("video", function () { var d = S.dobi("video"); if (d && d !== D && Array.isArray(d.analize)) { D = d; izrisiSeznam(); osveziPrimere(); } });
})();
`;
