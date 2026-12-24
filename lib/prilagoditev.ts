// Prilagoditev treninga dejanski prisotnosti (igralci v polju + vratarji).
// Funkcije so samostojne (brez uvozov), ker jih stran vstavi v vanilla skripto s .toString().

/** Slovenska množina za jokerje. */
export function jokerji(n: number): string {
  return n === 1 ? "1 joker" : n === 2 ? "2 jokerja" : n <= 4 ? n + " jokerji" : n + " jokerjev";
}

/**
 * Iz naslova vaje prebere igralno obliko (npr. »7v7«, »6 proti 6 + 1«, »5v2«) in jo prilagodi številu igralcev N
 * (načrt je za 28 igralcev v polju). Vrne opis ali null, če naslov nima igralne oblike.
 */
export function prilagodiObliko(naslov: string, N: number): { prej: string; zdaj: string; opomba: string } | null {
  const jok = (n: number) => (n === 1 ? "1 joker" : n === 2 ? "2 jokerja" : n <= 4 ? n + " jokerji" : n + " jokerjev");
  const razdeli = (n: number, st: number) => { const v: number[] = []; for (let i = 0; i < st; i++) v.push(Math.floor(n / st) + (i < n % st ? 1 : 0)); return v; };
  const zdruzi = (v: string[]) => { const c: Record<string, number> = {}; v.forEach((o) => (c[o] = (c[o] ?? 0) + 1)); return Object.entries(c).map(([o, n]) => (n > 1 ? `${n}× ${o}` : o)).join(" + "); };
  if (N < 4) return null;
  // Turnir »4 ekip po 7«
  const t = /(\d)\s*ekip\w*\s*po\s*(\d{1,2})/i.exec(naslov);
  if (t) {
    const e = +t[1], p = +t[2];
    if (N >= e * p) return { prej: `${e} ekipe po ${p}`, zdaj: `${e} ekipe po ${p}${N > e * p ? ` + ${N - e * p} v menjavi` : ""}`, opomba: "kot v načrtu" };
    const e2 = N / e >= p - 2 ? e : Math.max(2, Math.round(N / p));
    return { prej: `${e} ekipe po ${p}`, zdaj: (() => { const v = razdeli(N, e2); return v.every((x) => x === v[0]) ? `${e2} ekipe po ${v[0]}` : `${e2} ekipe (${v.join(", ")})`; })(), opomba: e2 < e ? `${e - e2} ekipa manj – več tekem na ekipo` : "manjše ekipe, krajši prostor" };
  }
  const m = /(?<!\+\s*)(?<!\d)(\d{1,2})\s*(?:v|proti|na)\s*(\d{1,2})(?:\s*\+\s*(\d))?/i.exec(naslov);
  if (!m) return null;
  const a = +m[1], b = +m[2], k = m[3] ? +m[3] : 0, potreba = a + b + k;
  if (a < 1 || b < 1 || potreba > 24) return null;
  const oblika = m[0].replace(/\s+/g, " ").replace(/ proti /i, "v").replace(/ na /i, "v");
  const nacrt = Math.max(1, Math.floor(28 / potreba));
  const prej = nacrt > 1 ? `${nacrt}× ${oblika}` : oblika;
  if (N >= nacrt * potreba) {
    const x = N - nacrt * potreba;
    return { prej, zdaj: prej + (x ? (x <= nacrt * 2 && a === b && !k && nacrt > 1 ? ` + ${jok(x)}` : ` + ${x} v rotaciji (menjava po seriji)`) : ""), opomba: "kot v načrtu" };
  }
  // Manj igralcev, kot zahteva načrt.
  const manj = Math.round(100 * (1 - N / (nacrt * potreba)));
  const rot = (x: number) => (x > 0 ? ` + ${x} v menjavi (rotacija po seriji)` : "");
  if (a > b && b <= 3) {
    // Rondo / premoč napadalcev: branilci ostanejo, prostorov je manj, ostanek je dodatni napadalec ali menjava.
    const st = Math.max(1, Math.min(nacrt, Math.floor(N / potreba)));
    let ost = Math.max(0, N - st * potreba);
    const dod = Math.min(st, ost);
    ost -= dod;
    const deli: string[] = [];
    for (let i = 0; i < st; i++) deli.push(`${a + (i < dod ? 1 : 0)}v${b}${k ? " + " + k : ""}`);
    return { prej, zdaj: zdruzi(deli) + rot(ost), opomba: st < nacrt ? `${nacrt - st} prostor(a) manj` : "enako prostorov" };
  }
  if (a === b && a <= 2) {
    // Dvoboji 1v1 / 2v2: manj parov hkrati, ostali čakajo na menjavo.
    const st = Math.max(1, Math.min(nacrt, Math.floor(N / potreba)));
    return { prej, zdaj: `${st}× ${oblika}` + rot(N - st * potreba), opomba: `${nacrt - st} prostor(a) manj` };
  }
  const st = Math.min(nacrt, Math.max(1, Math.round(N / potreba)));
  const opis = (s: number) => {
    const n = s - k;
    if (a !== b) {
      // Igra s premočjo (npr. 7v5 + 2, 8v6): razmerje ostane.
      const a2 = Math.max(1, Math.round((a * n) / (a + b)));
      return `${a2}v${Math.max(1, n - a2)}${k ? " + " + k : ""}`;
    }
    const t2 = Math.max(1, Math.floor(n / 2)), j = s - 2 * t2;
    return `${t2}v${t2}${j > 0 ? " + " + jok(j) : ""}`;
  };
  const zdaj = zdruzi(razdeli(N, st).map(opis));
  return { prej, zdaj, opomba: st < nacrt ? `${nacrt - st} prostor(a) manj, prostor zmanjšaj za ~${Math.round(manj / 2)} %` : `manjše ekipe – prostor zmanjšaj za ~${manj} %` };
}

/** Razdelitev v skupine po ravni A/B/C (A najzahtevnejša) in vloga vratarjev. */
export function razdeliSkupine(N: number, G: number): { skupine: string; vratarji: string } {
  const n = N >= 15 ? 3 : N >= 8 ? 2 : 1;
  const imena = ["A", "B", "C"];
  const sk = [];
  for (let i = 0; i < n; i++) sk.push(`${imena[i]} ${Math.floor(N / n) + (i < N % n ? 1 : 0)}`);
  const vratarji =
    G >= 3 ? `${G} vratarji: 2 v golih, ${G - 2} z vratarskim trenerjem, menjava na vsako serijo`
    : G === 2 ? "2 vratarja: oba v golih, vmes vratarski trening ob menjavi"
    : G === 1 ? "1 vratar: velik gol z vratarjem, na drugi strani 2 mala gola"
    : "Brez vratarjev: mali goli ali ciljne cone";
  return { skupine: n === 1 ? `ena skupina (${N})` : sk.join(" · "), vratarji };
}
