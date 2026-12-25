// Pregled priprav T1–T9: največ 4 glavne vaje na trening, brez podvajanj, manj prestavljanja.
// - kratki zaporedni vaji na koncu glavnega dela → 2 postaji hkrati (skupini zamenjata, isti odmerek, brez prestavljanja),
// - vaja z isto postavitvijo → nadgradnja prejšnje vaje,
// - podvojena vaja ali »polnilo« → odstranjeno, čas dobi sosednja vaja.
// Teče za vsemi vstavki in pred uskladitvijo ogrevanja. Brez imen igralcev.
import type { Vaja, Trening, Diagram } from "./treningi.ts";

const min = (s: string) => Number(String(s).match(/\d+/)?.[0] ?? 0);
const dur = (v: Vaja) => min(v.konec) - min(v.zacetek);

function najdi(t: Trening, del: string) {
  const i = t.vaje.findIndex((v) => v.naslov.includes(del));
  if (i < 0) throw new Error(`uredi-priprave: ${t.id} nima vaje »${del}«`);
  return i;
}

/** Zaporedni časi in številke po spremembi trajanj (format minut "N'"). */
function preracunaj(t: Trening, trajanja: number[]) {
  let z = 0;
  t.vaje.forEach((v, i) => { v.st = i + 1; v.zacetek = `${z}'`; z += trajanja[i]; v.konec = `${z}'`; });
}

function zdruziDiagram(a?: Diagram, b?: Diagram): Diagram | undefined {
  if (!a || !b) return a ?? b;
  const dx = a.sirina + 4;
  const p = <T extends { x: number }>(o: T): T => ({ ...o, x: o.x + dx });
  return {
    naslov: `Postaja A: ${a.naslov} · Postaja B: ${b.naslov}`,
    sirina: a.sirina + 4 + b.sirina,
    visina: Math.max(a.visina, b.visina),
    cone: [...(a.cone ?? []), ...(b.cone ?? []).map(p)],
    goli: [...(a.goli ?? []), ...(b.goli ?? []).map(p)],
    stozci: [...(a.stozci ?? []), ...(b.stozci ?? []).map(p)],
    zoge: [...(a.zoge ?? []), ...(b.zoge ?? []).map(p)],
    igralci: [...a.igralci, ...b.igralci.map(p)],
    puscice: [...(a.puscice ?? []), ...(b.puscice ?? []).map((x) => ({ ...x, od: p(x.od), do: p(x.do) }))],
    legenda: ["Levo postaja A, desno postaja B – postavljeni hkrati.", ...(a.legenda ?? []).map((x) => `A: ${x}`), ...(b.legenda ?? []).map((x) => `B: ${x}`)],
  };
}

/** Dve kratki vaji → dve postaji hkrati; skupini po 14 zamenjata na polovici (vsak igralec obe vaji). */
function postaji(t: Trening, delA: string, delB: string, imeA: string, imeB: string) {
  const i = najdi(t, delA), j = najdi(t, delB);
  const a = t.vaje[i], b = t.vaje[j];
  const skupaj = dur(a) + dur(b), pol = Math.round((skupaj / 2) * 2) / 2;
  const p2 = String(pol).replace(".5", "½");
  const nova: Vaja = {
    ...a,
    naslov: `Dve postaji hkrati (menjava po ${p2}′): ${imeA} · ${imeB}`,
    cilj: `A – ${a.cilj} B – ${b.cilj}`,
    prostor: `Postaja A: ${a.prostor} · Postaja B: ${b.prostor} Obe postaji sta postavljeni hkrati, ena ob drugi.`,
    igralci: `2 skupini po 14: skupina 1 začne na postaji A, skupina 2 na B; po ${p2}′ menjava. Vratarji s trenerjem vratarjev.`,
    intervali: `${p2}′ na postaji A (${a.intervali ?? dur(a) + "′"}) + ${p2}′ na postaji B (${b.intervali ?? dur(b) + "′"}); menjava 30 s.`,
    rotacije: `Po ${p2}′ pisk: skupini zamenjata postaji brez prestavljanja opreme. ${a.rotacije ?? ""} ${b.rotacije ?? ""}`.trim(),
    oprema: [...new Set([...(a.oprema ?? []), ...(b.oprema ?? [])])],
    potek: [...a.potek.map((x) => `A · ${x}`), ...b.potek.map((x) => `B · ${x}`)],
    izvedba: [
      "Pred treningom postavi obe postaji ena ob drugi; ekipo razdeli v 2 skupini po 14.",
      ...(a.izvedba ?? a.potek).slice(0, 4).map((x) => `Postaja A · ${x}`),
      ...(b.izvedba ?? b.potek).slice(0, 4).map((x) => `Postaja B · ${x}`),
      `Po ${p2}′ pisk: menjava postaj v 30 s; trener stoji med postajama.`,
    ],
    pravila: [...a.pravila.map((x) => `A · ${x}`), ...b.pravila.map((x) => `B · ${x}`)],
    poudarki: [...a.poudarki.slice(0, 2), ...b.poudarki.slice(0, 2)],
    napake: [...(a.napake ?? []).slice(0, 1), ...(b.napake ?? []).slice(0, 1)],
    merila: [...(a.merila ?? []).slice(0, 1), ...(b.merila ?? []).slice(0, 1)],
    principi: [...new Set([...a.principi, ...b.principi])],
    progresija: [...a.progresija.map((x) => `A: ${x}`), ...b.progresija.map((x) => `B: ${x}`)],
    regresija: [...a.regresija.map((x) => `A: ${x}`), ...b.regresija.map((x) => `B: ${x}`)],
    abc: a.abc && b.abc ? { A: `A: ${a.abc.A} B: ${b.abc.A}`, B: "Kot zapisano na obeh postajah.", C: `A: ${a.abc.C} B: ${b.abc.C}` } : a.abc ?? b.abc,
    povezavaSTekmo: `${a.povezavaSTekmo} ${b.povezavaSTekmo}`,
    diagram: zdruziDiagram(a.diagram, b.diagram),
  };
  const tr = t.vaje.map(dur);
  tr[i] = skupaj; tr.splice(j, 1);
  t.vaje.splice(i, 1, nova); t.vaje.splice(j, 1);
  preracunaj(t, tr);
}

/** Vaja B z isto postavitvijo postane nadgradnja vaje A (zadnji del, isti prostor). */
function nadgradnja(t: Trening, delA: string, delB: string, opis: string) {
  const i = najdi(t, delA), j = najdi(t, delB);
  const a = t.vaje[i], b = t.vaje[j];
  a.naslov = `${a.naslov} → nadgradnja: ${opis}`;
  a.intervali = `${a.intervali ?? dur(a) + "′"}; nadgradnja ${dur(b)}′ v istem prostoru: ${b.intervali ?? ""}`.replace(/: $/, "");
  a.izvedba = [...(a.izvedba ?? a.potek), ...(b.izvedba ?? b.potek).slice(0, 3).map((x) => `Nadgradnja (zadnjih ${dur(b)}′) · ${x}`)];
  a.pravila = [...a.pravila, ...b.pravila.slice(0, 2).map((x) => `Nadgradnja · ${x}`)];
  a.napake = [...(a.napake ?? []), ...(b.napake ?? []).slice(0, 1)];
  a.poudarki = [...a.poudarki, ...b.poudarki.slice(0, 1)];
  a.oprema = [...new Set([...(a.oprema ?? []), ...(b.oprema ?? [])])];
  const tr = t.vaje.map(dur);
  tr[i] += tr[j]; tr.splice(j, 1);
  t.vaje.splice(j, 1);
  preracunaj(t, tr);
}

/** Odstrani vajo, njen čas dobi vaja »komu«. */
function odstrani(t: Trening, del: string, komu: string, dodaj?: (v: Vaja, m: number) => void) {
  const j = najdi(t, del), k = najdi(t, komu);
  const tr = t.vaje.map(dur);
  tr[k] += tr[j];
  dodaj?.(t.vaje[k], tr[j]);
  tr.splice(j, 1); t.vaje.splice(j, 1);
  preracunaj(t, tr);
}

export function urediPriprave(treningi: Trening[]) {
  const T = (id: string) => { const t = treningi.find((x) => x.id === id); if (!t) throw new Error(`uredi-priprave: ni ${id}`); return t; };

  // 12. 1.: vaja 2 (dvojna povratna) je bila ista kot 2. serija vaje 3 → ena vaja v kvadratu s 3 serijami.
  odstrani(T("2027-01-12"), "dvojna povratna – oba notranja", "povratna podaja, obrat okrog stožca", (v) => {
    v.intervali = "3 × 8 min, 1 min menjava: 1. serija osnovni tok, 2. serija dvojna povratna (oba notranja v verigi, nato podaja ven), 3. serija tekmovanje kvadratov (10 točnih krogov).";
    v.izvedba = [...(v.izvedba ?? v.potek), "2. serija: oba notranja se povežeta v verigi (povratna – povratna), drugi notranji poda ven na prostega zunanjega.", "3. serija: tekmovanje – kateri kvadrat prvi naredi 10 točnih krogov brez napake."];
  });

  // 28. 1.: kvadrat (N1 → N2) in sredine 3:1 / 4:1 → dve postaji hkrati.
  postaji(T("2027-01-28"), "notranja se povežeta", "sredine", "kvadrat – notranja se povežeta (N1 → N2)", "sredine 2 : 1, 3 : 1, 4 : 1");

  // 4. 2.: sproščeni rondo (5′) je bil polnilo → čas dobi 2 proti 1 na boku → 3 proti 2.
  odstrani(T("2027-02-04"), "Rondo 5v2 – sproščeno", "2 proti 1 na boku", (v, m) => {
    v.intervali = `${v.intervali ?? ""} · +${m}′: zadnja serija 3 proti 2 s točkovanjem (gol po prekrivanju šteje dvojno).`.replace(/^ · /, "");
  });

  // 11. 2.: kvadrat z malimi vrati in tri barve → dve postaji hkrati.
  postaji(T("2027-02-11"), "Vaja v kvadratu z malimi vrati", "tri barve", "kvadrat z malimi vrati (obrat okrog lutke)", "tri barve 4 + 4 : 4");

  // 25. 2.: zaključek po prehodu ima isto postavitev kot prehod 4v4 → 4v3 → nadgradnja.
  nadgradnja(T("2027-02-25"), "Prehod 4v4 → 4v3", "Zaključek po prehodu", "zaključek napadalca s hrbtom proti golu (obrat, tretji igralec, vtek)");
}
