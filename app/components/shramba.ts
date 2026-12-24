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

  // Varnostna kopija vseh podatkov.
  var KLJUCI = ["ekipe", "tekme", "dnevnik", "lastni-treningi", "razvoj-zapisi", "vzroki", "kakovost", "video", "razvojni-kartoni", "analize-tekem", "enajstmetrovke"];
  function izvozi() {
    return Promise.all(KLJUCI.map(nalozi)).then(function (r) { var o = { verzija: 2 }; KLJUCI.forEach(function (k, i) { o[k] = r[i]; }); return o; });
  }
  function uvozi(o) {
    if (o && Array.isArray(o.igralci)) o = { ekipe: o }; // kopija iz prve različice
    KLJUCI.forEach(function (k) { if (o[k] !== undefined) nastavi(k, o[k]); });
  }
  return { nalozi: nalozi, dobi: dobi, nastavi: nastavi, shrani: shrani, naSpremembo: naSpremembo, ekipe: ekipe, izvozi: izvozi, uvozi: uvozi, prenesi: prenesi, nid: nid, osvezi: function () { obvesti(stanje); } };
})();
`;
