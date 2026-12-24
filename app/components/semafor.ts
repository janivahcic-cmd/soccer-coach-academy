// Semafor obremenitve U-15 (rast × RPE × minute): vanilla JS, skupen za Domov in stran Obremenitev.
// Viri v zasebni shrambi: "ekipe" (igralci), "dnevnik" (treningi: prisotnost, minute, RPE), "tekme" (minute in RPE na tekmi),
// "rast" ({ [pid]: { m: [{ d, cm }], hitra } } – meritve višine in ročna oznaka faze hitre rasti).
// Pravila (U-15, previdno): hitra rast = ≥ 7 cm/leto (meritve vsaj 60 dni narazen) ali ročna oznaka.
//  - zaporedne visoke obremenitve: zadnji 2 aktivnosti v 7 dneh z RPE ≥ 7
//  - polna minutaža pred MD+1: tekma včeraj ali danes z ≥ 65 min
//  - akutno/kronično: obremenitev zadnjih 7 dni > 1,5 × povprečnega tedna prejšnjih 3 tednov
// Rdeče: hitra rast + vsaj en dejavnik ali dva dejavnika hkrati. Rumeno: en dejavnik ali hitra rast z RPE ≥ 7 v zadnjih 3 dneh.
export const skriptaSemafor = String.raw`
window.U15Semafor = window.U15Semafor || (function () {
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function plus(s, n) { var p = s.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return iso(d); }
  function dni(a, b) { var x = a.split("-"), y = b.split("-"); return Math.round((new Date(+y[0], +y[1] - 1, +y[2]) - new Date(+x[0], +x[1] - 1, +x[2])) / 864e5); }
  function hitrost(r) {
    if (!r) return { hitra: false, cmLeto: null };
    var m = (r.m || []).filter(function (x) { return x.d && Number(x.cm) > 0; }).sort(function (a, b) { return a.d.localeCompare(b.d); });
    var cm = null;
    if (m.length >= 2) {
      var z = m[m.length - 1], p = m.filter(function (x) { return dni(x.d, z.d) >= 60; }).pop();
      if (p) cm = Math.round(10 * (z.cm - p.cm) / dni(p.d, z.d) * 365) / 10;
    }
    return { hitra: !!r.hitra || (cm !== null && cm >= 7), cmLeto: cm, rocno: !!r.hitra };
  }
  function aktivnosti(pid, D, T, trajanje) {
    var a = [];
    ((D && D.seznam) || []).forEach(function (t) {
      var z = (t.ig || {})[pid]; if (!z || z.p !== "ok" || !t.datum) return;
      var min = Number(z.min) || Number(t.trajanje) || 90, rpe = z.rpe === "" || z.rpe == null ? null : Number(z.rpe);
      a.push({ d: t.datum, vrsta: "trening", min: min, rpe: rpe, au: rpe == null ? 0 : rpe * min });
    });
    ((T && T.seznam) || []).forEach(function (t) {
      var z = (t.ocene || {})[pid]; if (!z || !Number(z.min) || !t.datum) return;
      var rpe = z.rpe === "" || z.rpe == null ? null : Number(z.rpe);
      a.push({ d: t.datum, vrsta: "tekma", min: Number(z.min), rpe: rpe, au: rpe == null ? 0 : rpe * Number(z.min) });
    });
    return a.sort(function (x, y) { return x.d.localeCompare(y.d); });
  }
  function oceni(x, D, T, R, danes) {
    var h = hitrost(R[x.id]), a = aktivnosti(x.id, D, T).filter(function (y) { return y.d <= danes; });
    var zadnjih7 = a.filter(function (y) { return y.d > plus(danes, -7); });
    var prejsnje = a.filter(function (y) { return y.d <= plus(danes, -7) && y.d > plus(danes, -28); });
    var ak = zadnjih7.reduce(function (s, y) { return s + y.au; }, 0), kr = prejsnje.reduce(function (s, y) { return s + y.au; }, 0) / 3;
    var acwr = kr > 0 ? Math.round(100 * ak / kr) / 100 : null;
    var zadnji2 = zadnjih7.filter(function (y) { return y.rpe != null; }).slice(-2);
    var zaporedne = zadnji2.length === 2 && zadnji2.every(function (y) { return y.rpe >= 7; });
    var tekma = a.filter(function (y) { return y.vrsta === "tekma" && (y.d === danes || y.d === plus(danes, -1)); }).pop();
    var polna = !!(tekma && tekma.min >= 65);
    var visokRpe3 = a.some(function (y) { return y.d > plus(danes, -3) && y.rpe != null && y.rpe >= 7; });
    var razlogi = [];
    if (h.hitra) razlogi.push("faza hitre rasti" + (h.cmLeto != null ? " (" + String(h.cmLeto).replace(".", ",") + " cm/leto)" : ""));
    if (zaporedne) razlogi.push("2 zaporedni visoki obremenitvi (RPE " + zadnji2.map(function (y) { return y.rpe; }).join(", ") + ")");
    if (polna) razlogi.push("polna minutaža (" + tekma.min + " min) – " + (tekma.d === danes ? "jutri MD+1" : "danes MD+1"));
    if (acwr !== null && acwr > 1.5) razlogi.push("teden " + String(acwr).replace(".", ",") + "× povprečja");
    var dejavniki = (zaporedne ? 1 : 0) + (polna ? 1 : 0) + (acwr !== null && acwr > 1.5 ? 1 : 0);
    var barva = (h.hitra && dejavniki >= 1) || dejavniki >= 2 ? "rdeca" : dejavniki === 1 || (h.hitra && visokRpe3) || (acwr !== null && acwr > 1.3) ? "rumena" : "zelena";
    var predlog = [];
    if (barva !== "zelena") {
      if (polna) predlog.push("MD+1: regeneracija (iztek, mobilnost) namesto igralnih oblik");
      predlog.push(barva === "rdeca" ? "krajše serije (−30 % volumna, 2 namesto 3–4 serij)" : "krajše serije (−20 %)");
      predlog.push("v igralnih oblikah vloga jokerja (manj duelov, brez pritiska)");
      if (h.hitra || barva === "rdeca") predlog.push("brez maksimalnih šprintov in skokov – submaksimalno (≈ 80 %)");
      if (h.hitra) predlog.push("brez dodatne moči z obremenitvijo; poudarek na tehniki");
    }
    return { x: x, barva: barva, razlogi: razlogi, predlog: predlog, acwr: acwr, ak: ak, hitra: h, zadnja: a[a.length - 1] || null };
  }
  function izracunaj(danes) {
    var S = window.U15Shramba;
    danes = danes || iso(new Date());
    if (!S) return Promise.resolve({ danes: danes, rezultati: [] });
    return Promise.all([S.nalozi("ekipe"), S.nalozi("dnevnik"), S.nalozi("tekme"), S.nalozi("rast")]).then(function () {
      var E = S.dobi("ekipe") || {}, D = S.dobi("dnevnik"), T = S.dobi("tekme"), R = S.dobi("rast") || {};
      var rez = (E.igralci || []).filter(function (x) { return x.status !== "neaktiven"; }).map(function (x) { return oceni(x, D, T, R, danes); });
      var red = { rdeca: 0, rumena: 1, zelena: 2 };
      rez.sort(function (a, b) { return red[a.barva] - red[b.barva]; });
      return { danes: danes, rezultati: rez };
    });
  }
  return { izracunaj: izracunaj, hitrost: hitrost, plus: plus, iso: iso };
})();
`;
