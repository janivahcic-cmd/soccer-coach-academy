// Skupni modul za shranjevanje (vanilla JS, vstavi se pred skripto orodja).
// V claude.ai artifaktu: zasebna shramba uporabnika (db, pot data/users/<id>/<ključ>),
// vidna samo njemu, enaka na vseh napravah. Drugje (ali če shramba ni na voljo): localStorage.
// Vsa orodja na isti strani si delijo isti predpomnilnik in se obveščajo o spremembah.
export const skriptaShramba = String.raw`
window.U15Shramba = window.U15Shramba || (function () {
  var cache = {}, obljube = {}, cakalnica = {}, stanje = "nalagam", povP = null, izOblaka = {};
  var BESEDILA = {
    nalagam: "⏳ Nalagam podatke …",
    oblak: "☁️ Shranjeno v tvoji zasebni shrambi (enako na vseh napravah)",
    shranjujem: "⏳ Shranjujem …",
    lokalno: "📱 Shranjeno samo v tej napravi – občasno naredi varnostno kopijo",
    napaka: "⚠️ Shranjevanje v oblak ni uspelo – podatki so zaenkrat v tej napravi",
    ponavljam: "⏳ Oblak se ne odziva – podatki so v tej napravi, poskušam znova …",
    konflikt: "⚠️ V oblaku so podatki, ki jih ta stran ni naložila – osveži stran (tvoji vnosi ostanejo v tej napravi)",
  };
  function obvesti(s) {
    stanje = s;
    document.querySelectorAll("[data-shramba-stanje]").forEach(function (el) {
      el.textContent = BESEDILA[s] || s;
      el.className = "text-sm " + (s === "oblak" ? "text-green-300" : s === "napaka" || s === "konflikt" ? "text-red-300" : s === "lokalno" || s === "ponavljam" ? "text-amber-300" : "text-slate-400");
    });
  }
  function povezi() {
    if (povP) return povP;
    // Če okolje še ni pripravljeno ali je poskus potekel, se povezava ne zapomni kot trajno neuspešna:
    // naslednji klic poskusi znova. Brez okolja claude.ai ostane lokalni način.
    povP = new Promise(function (res) {
      if (!(window.claude && typeof window.claude.use === "function")) return res(null);
      var konec = false;
      function zakljuci(v) { if (konec) return; konec = true; clearTimeout(t); if (!v) povP = null; res(v); }
      var t = setTimeout(function () { zakljuci(null); }, 10000);
      Promise.all([window.claude.use("db"), window.claude.use("user")]).then(function (r) {
        var db = r[0], user = r[1];
        if (!db || !user) return zakljuci(null);
        return Promise.resolve(user.id()).then(function (id) { zakljuci(id ? { db: db, id: String(id) } : null); });
      }).catch(function () { zakljuci(null); });
    });
    return povP;
  }
  function lok(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function lokPisi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function kopija(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }

  // Podatki iz prejšnjih različic orodij (samo lokalno).
  function staro(k) {
    var e = lok("u15-ekipe-v1");
    if (k === "ekipe") return e ? { igralci: e.igralci || [], skupin: e.skupin || 3, nacin: e.nacin || "mesano", verzija: e.verzija } : null;
    if (k === "tekme") {
      var seznam = [], vr = lok("u15-vrednotenje-v1");
      function najdi(datum, ekipa) { return seznam.find(function (t) { return t.datum === datum && (t.ekipa || "") === (ekipa || ""); }); }
      ((e && e.tekme) || []).forEach(function (t) { seznam.push({ id: t.id, datum: t.datum, nasprotnik: t.nasprotnik, ekipa: t.ekipa, rezultat: t.rezultat, moc: "", opombe: "", v: {}, ocene: t.ocene || {} }); });
      if (vr) ((vr.zgodovina || []).concat(vr.trenutna && vr.trenutna.meta && vr.trenutna.meta.datum ? [vr.trenutna] : [])).forEach(function (m) {
        var mm = m.meta || {}, t = najdi(mm.datum, mm.ekipa);
        if (!t) { t = { id: "m" + Math.random().toString(36).slice(2, 9), datum: mm.datum, nasprotnik: mm.nasprotnik, ekipa: mm.ekipa || "", rezultat: mm.rezultat, moc: mm.moc || "", opombe: mm.opombe || "", v: {}, ocene: {} }; seznam.push(t); }
        Object.keys(m.v || {}).forEach(function (x) { t.v[x] = m.v[x]; });
      });
      return seznam.length ? { seznam: seznam, izbrana: (e && e.izbranaTekma) || null } : null;
    }
    return null;
  }

  function nalozi(k) {
    if (obljube[k]) return obljube[k];
    obljube[k] = povezi().then(function (c) {
      if (!c) { obvesti("lokalno"); return lok("u15:" + k) || staro(k); }
      return c.db.doc("data/users/" + c.id + "/" + k).get().then(function (s) {
        if (stanje === "nalagam") obvesti("oblak");
        izOblaka[k] = true;
        if (s.exists) { var b = s.data() || {}; return kopija(b.v); }
        // Prvič v oblaku: prenesi, kar je bilo shranjeno v tej napravi.
        var l = lok("u15:" + k) || staro(k);
        if (l) setTimeout(function () { shrani(k); }, 0);
        return l;
      }, function () { obvesti("lokalno"); return lok("u15:" + k) || staro(k); });
    }).then(function (v) { if (cache[k] === undefined) cache[k] = v == null ? null : v; return cache[k]; });
    return obljube[k];
  }
  function dobi(k) { return cache[k]; }
  function nastavi(k, v) { cache[k] = v; shrani(k); }
  function shrani(k) {
    var v = cache[k];
    lokPisi("u15:" + k, v);
    document.dispatchEvent(new CustomEvent("u15-spremembe", { detail: { kljuc: k } }));
    var q = cakalnica[k] || (cakalnica[k] = { tece: false, caka: false, timer: null });
    q.caka = true;
    clearTimeout(q.timer);
    q.timer = setTimeout(function () { izvedi(k); }, 700);
  }
  var PREMORI = [2000, 5000, 12000];
  function izvedi(k) {
    var q = cakalnica[k];
    if (q.tece || !q.caka) return;
    povezi().then(function (c) {
      if (!c) { q.caka = false; obvesti("lokalno"); return; }
      q.caka = false; q.tece = true; obvesti("shranjujem");
      var ref = c.db.doc("data/users/" + c.id + "/" + k);
      // Varovalo: ključa, ki ga ta stran ni naložila iz oblaka (npr. prvo nalaganje je poteklo), ne prepišemo,
      // če v oblaku že obstaja – sicer bi lokalna kopija lahko izbrisala novejše podatke z druge naprave.
      var preveri = izOblaka[k] ? Promise.resolve(true) : ref.get().then(function (s) { if (!s.exists) izOblaka[k] = true; return !s.exists; });
      preveri.then(function (lahko) {
        if (!lahko) { q.tece = false; obvesti("konflikt"); return; }
        return ref.set({ v: kopija(cache[k]), posodobljeno: new Date().toISOString() }).then(function () {
          q.tece = false; q.poskus = 0;
          if (q.caka) izvedi(k); else obvesti("oblak");
        });
      }).catch(function () {
        // Lokalna kopija je že zapisana; ob katerikoli napaki poskusi znova (največ 3-krat), nato ob vrnitvi omrežja.
        q.tece = false; q.caka = true;
        var i = q.poskus || 0;
        if (i < PREMORI.length) { q.poskus = i + 1; obvesti("ponavljam"); setTimeout(function () { izvedi(k); }, PREMORI[i] + Math.random() * 1000); }
        else { q.poskus = 0; obvesti("napaka"); }
      });
    });
  }
  // Ob vrnitvi omrežja pošlji vse, kar še čaka.
  window.addEventListener("online", function () { Object.keys(cakalnica).forEach(function (k) { if (cakalnica[k].caka) izvedi(k); }); });
  function naSpremembo(k, f) { document.addEventListener("u15-spremembe", function (ev) { if (ev.detail.kljuc === k) f(); }); }

  // Seznam igralcev: privzeti/začetni seznam in dodajanje novih iz začetnega seznama (Z).
  function nid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function izZacetnih(Z) { return (Z.igralci || []).map(function (x) { var o = { id: nid(), ime: x.ime, pol: x.pol || "", ekipa: x.ekipa || "", status: "ok" }; if (x.liga) o.liga = x.liga; return o; }); }
  function ekipe(Z) {
    if (obljube["ekipe+"]) return obljube["ekipe+"];
    Z = Z || {};
    obljube["ekipe+"] = nalozi("ekipe").then(function (d) {
      var spremenjeno = false;
      if (!d) { d = { igralci: izZacetnih(Z), skupin: 3, nacin: "mesano", verzija: Z.verzija }; spremenjeno = true; }
      else if (Z.verzija && d.verzija !== Z.verzija) {
        d.igralci = (d.igralci || []).filter(function (x) { return !(/^(Igralec|Vratar) \d+$/.test(x.ime) && !x.ekipa); });
        var pre = Z.preimenovanja || {};
        d.igralci.forEach(function (x) { if (pre[x.ime]) x.ime = pre[x.ime]; });
        var poImenu = {}; d.igralci.forEach(function (x) { poImenu[x.ime.toLowerCase()] = x; });
        izZacetnih(Z).forEach(function (x) {
          var obst = poImenu[x.ime.toLowerCase()];
          if (!obst) { d.igralci.push(x); return; }
          if (x.pol && !obst.pol) obst.pol = x.pol; // dopolni prazen položaj (npr. vratarji)
          if (x.liga && !obst.liga) obst.liga = x.liga; // za katero ligaško ekipo igra
        });
        d.verzija = Z.verzija; spremenjeno = true;
      }
      d.igralci = d.igralci || [];
      cache.ekipe = d;
      if (spremenjeno) shrani("ekipe");
      return d;
    });
    return obljube["ekipe+"];
  }

  // Prenos datoteke: v artifaktu prek zmožnosti »downloads« (gledalec potrdi), drugje navadna povezava.
  function prenesi(ime, besedilo) {
    if (window.claude && typeof window.claude.use === "function") {
      return window.claude.use("downloads").then(function (dl) {
        if (!dl) return "Prenos tukaj ni na voljo – uporabi »Kopiraj«.";
        return dl.save({ filename: ime, data: besedilo }).then(function () { return "Preneseno."; }, function (e) {
          var c = e && e.code;
          return c === "declined" ? "Prenos preklican." : c === "rate_limited" ? "Počakaj trenutek in poskusi znova." : c === "host_unavailable" ? "V tej aplikaciji prenos ni mogoč – odpri v brskalniku." : "Prenos ni uspel – uporabi »Kopiraj«.";
        });
      });
    }
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([besedilo], { type: "text/plain;charset=utf-8" }));
    a.download = ime; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    return Promise.resolve("Preneseno.");
  }

  // Varnostna kopija vseh podatkov (ekipe, prisotnost in RPE, tekme, hitre in polne analize, razvoj/IDP, kakovost …).
  var KLJUCI = ["ekipe", "tekme", "dnevnik", "lastni-treningi", "razvoj-zapisi", "vzroki", "kakovost", "video", "razvojni-kartoni", "analize-tekem", "enajstmetrovke", "hitri-zapisi", "prisotnost-treningov", "rast", "ocene-treningov", "ocene-cikel", "profil-mesec", "tekma-proti-golu", "sestavi-teden"];
  // Samo v tej napravi (brez oblaka): shranjeni vnosi orodij, ki ne uporabljajo shrambe.
  var LOKALNI = ["u15-individualizacija-v1"];
  function izvozi() {
    return Promise.all(KLJUCI.map(nalozi)).then(function (r) {
      var o = { verzija: 3, ustvarjeno: new Date().toISOString() };
      KLJUCI.forEach(function (k, i) { o[k] = r[i]; });
      var l = {}; LOKALNI.forEach(function (k) { try { var v = localStorage.getItem(k); if (v != null) l[k] = v; } catch (e) {} });
      o._lokalno = l;
      return o;
    });
  }
  function uvozi(o) {
    if (o && Array.isArray(o.igralci)) o = { ekipe: o }; // kopija iz prve različice
    KLJUCI.forEach(function (k) { if (o[k] !== undefined) nastavi(k, o[k]); });
    if (o._lokalno) Object.keys(o._lokalno).forEach(function (k) { if (LOKALNI.indexOf(k) >= 0) try { localStorage.setItem(k, o._lokalno[k]); } catch (e) {} });
  }
  return { nalozi: nalozi, dobi: dobi, nastavi: nastavi, shrani: shrani, naSpremembo: naSpremembo, ekipe: ekipe, izvozi: izvozi, uvozi: uvozi, kljuci: KLJUCI, prenesi: prenesi, nid: nid, osvezi: function () { obvesti(stanje); } };
})();
`;

// Gumb »Varnostna kopija« v glavi: izvoz in uvoz celotne kopije (.json) z opozorilom pred prepisom.
export const skriptaKopija = String.raw`
(function () {
  if (window.__u15Kopija) return; window.__u15Kopija = 1;
  var IMENA = { ekipe: "ekipe in igralci", tekme: "tekme (minute, RPE, ocene)", dnevnik: "prisotnost in RPE treningov", "lastni-treningi": "lastni treningi", "razvoj-zapisi": "razvojni zapisi (IDP)", vzroki: "diagnostika", kakovost: "kljukice Centra kakovosti", video: "video studio", "razvojni-kartoni": "razvojni kartoni (IDP)", "analize-tekem": "analize tekem", enajstmetrovke: "enajstmetrovke", "hitri-zapisi": "hitri zapisi po tekmi", "prisotnost-treningov": "prisotnost na treningih (število)", rast: "meritve rasti", "ocene-treningov": "ocene treningov", "ocene-cikel": "ocene učnega cikla", "profil-mesec": "mesečni profili", "tekma-proti-golu": "štetje na tekmi (modul)" };
  function koliko(v) {
    if (v == null) return 0;
    if (Array.isArray(v)) return v.length;
    if (typeof v === "object") { if (Array.isArray(v.seznam)) return v.seznam.length; if (Array.isArray(v.igralci)) return v.igralci.length; return Object.keys(v).length; }
    return 1;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function odpri() {
    var S = window.U15Shramba; if (!S) return;
    var o = document.createElement("div");
    o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "Varnostna kopija");
    o.style.cssText = "position:fixed;inset:0;z-index:80;background:#020617e6;overflow:auto;padding:16px";
    o.innerHTML = '<div class="mx-auto max-w-lg rounded-2xl border border-slate-600 bg-slate-900 p-5 text-slate-100">' +
      '<div class="flex items-start justify-between gap-3"><h2 class="text-xl font-bold">💾 Varnostna kopija vseh podatkov</h2><button type="button" data-k-zapri class="rounded-lg border border-slate-600 px-3 py-1 text-lg" aria-label="Zapri">✕</button></div>' +
      '<p class="mt-2 text-sm text-slate-300">Ena datoteka .json z vsemi tvojimi vnosi: ekipe, prisotnost in RPE, tekme, hitre in polne analize, IDP in razvojni kartoni, meritve rasti, kljukice Centra kakovosti. Datoteka vsebuje imena igralcev – hrani jo samo zase.</p>' +
      '<button type="button" data-k-izvozi class="mt-4 w-full rounded-xl bg-blue-600 px-4 py-3 text-base font-bold text-white">⬇ Izvozi celotno kopijo (.json)</button>' +
      '<label class="mt-3 block w-full cursor-pointer rounded-xl border border-slate-500 px-4 py-3 text-center text-base font-bold">⬆ Uvozi kopijo (.json)<input data-k-datoteka type="file" accept=".json,application/json" class="sr-only"></label>' +
      '<div data-k-sporocilo class="mt-3 text-sm text-slate-300" aria-live="polite"></div></div>';
    document.body.appendChild(o);
    var sp = o.querySelector("[data-k-sporocilo]");
    function zapri() { o.remove(); document.removeEventListener("keydown", tipka); }
    function tipka(e) { if (e.key === "Escape") zapri(); }
    document.addEventListener("keydown", tipka);
    o.addEventListener("click", function (e) { if (e.target === o || e.target.closest("[data-k-zapri]")) zapri(); });
    o.querySelector("[data-k-izvozi]").addEventListener("click", function () {
      sp.textContent = "Pripravljam …";
      S.izvozi().then(function (k) {
        var n = S.kljuci.filter(function (x) { return koliko(k[x]); }).length;
        return S.prenesi("u15-kopija-" + k.ustvarjeno.slice(0, 10) + ".json", JSON.stringify(k, null, 1)).then(function (m) { sp.textContent = m + " Zajetih področij s podatki: " + n + " od " + S.kljuci.length + "."; });
      });
    });
    o.querySelector("[data-k-datoteka]").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0]; if (!f) return;
      f.text().then(function (t) {
        var n; try { n = JSON.parse(t); } catch (x) { sp.innerHTML = '<span class="text-red-300">Datoteka ni veljaven JSON.</span>'; return; }
        if (n && Array.isArray(n.igralci)) n = { ekipe: n };
        var vNovi = S.kljuci.filter(function (k) { return n && n[k] !== undefined; });
        if (!vNovi.length) { sp.innerHTML = '<span class="text-red-300">To ni varnostna kopija te aplikacije.</span>'; return; }
        return S.izvozi().then(function (zdaj) {
          var prepis = vNovi.filter(function (k) { return koliko(zdaj[k]); });
          sp.innerHTML = '<div class="rounded-xl border-2 border-red-600 bg-red-950/40 p-3"><p class="font-bold text-red-200">⚠️ Pozor: uvoz PREPIŠE trenutne podatke</p>' +
            '<p class="mt-1 text-red-100">Kopija' + (n.ustvarjeno ? " z dne " + esc(n.ustvarjeno.slice(0, 10)) : "") + ' vsebuje ' + vNovi.length + ' področij. ' + (prepis.length ? "Zamenjala bo tvoje trenutne vnose v " + prepis.length + " področjih:" : "Trenutno v teh področjih nimaš vnosov.") + '</p>' +
            '<ul class="mt-1 list-disc pl-5 text-xs text-red-100">' + vNovi.map(function (k) { return "<li>" + esc(IMENA[k] || k) + ": zdaj " + koliko(zdaj[k]) + " → iz kopije " + koliko(n[k]) + "</li>"; }).join("") + '</ul>' +
            '<p class="mt-2 text-xs text-red-100">Tega ni mogoče razveljaviti. Najprej izvozi trenutno kopijo (gumb zgoraj).</p>' +
            '<label class="mt-2 flex items-center gap-2"><input type="checkbox" data-k-razumem> Razumem, prepiši trenutne podatke</label>' +
            '<button type="button" data-k-uvozi disabled class="mt-2 w-full rounded-xl bg-red-700 px-4 py-3 font-bold text-white disabled:opacity-40">Prepiši in uvozi</button></div>';
          sp.querySelector("[data-k-razumem]").addEventListener("change", function (ev) { sp.querySelector("[data-k-uvozi]").disabled = !ev.target.checked; });
          sp.querySelector("[data-k-uvozi]").addEventListener("click", function () {
            S.uvozi(n);
            sp.innerHTML = '<p class="font-bold text-green-300">✔ Uvoženo (' + vNovi.length + ' področij). Osveži stran, da se prikažejo vsi podatki.</p>';
          });
        });
      });
    });
  }
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-kopija-odpri]")) { e.preventDefault(); odpri(); } });
})();
`;
