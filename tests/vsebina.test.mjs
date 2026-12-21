// Vsebina: časi treningov se seštejejo v trajanje, vsi igralci na diagramih so znotraj prostora.
import { test } from "node:test";
import assert from "node:assert/strict";
import { treningi, preveriCas } from "../lib/treningi.ts";
import { RB_VSE_VAJE } from "../lib/razvojna-baza.ts";
import { KO_VAJE } from "../lib/kondicija-u15.ts";
import { TE_VAJE } from "../lib/tehnika-u15.ts";
import { TA_VAJE } from "../lib/taktika-u15.ts";

const zunaj = (d) => d.igralci.filter((p) => p.x < 0 || p.y < 0 || p.x > d.sirina || p.y > d.visina).length;

test("vsak trening: vaje brez lukenj, vsota = trajanje", () => {
  const slabi = treningi.map((t) => [t.id, preveriCas(t)]).filter(([, n]) => n.length);
  assert.deepEqual(slabi, []);
});

test("id-ji treningov so edinstveni", () => {
  const ids = treningi.map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("diagrami treningov: vsi igralci znotraj prostora", () => {
  const slabi = treningi.flatMap((t) => t.vaje.filter((v) => v.diagram && zunaj(v.diagram)).map((v) => `${t.id} vaja ${v.st}`));
  assert.deepEqual(slabi, []);
});

test("diagrami baze vaj in modulov: vsi igralci znotraj prostora", () => {
  const vse = [...RB_VSE_VAJE, ...KO_VAJE, ...TE_VAJE, ...TA_VAJE];
  assert.ok(vse.length > 50);
  assert.deepEqual(vse.filter((v) => v.diagram && zunaj(v.diagram)).map((v) => v.id ?? v.naslov), []);
});

test("priprave 31 igralcev: polni diagrami 65 × 30 imajo največ 31 igralcev", () => {
  const slabi = treningi
    .filter((t) => /^Priprave · T/.test(t.sklop ?? ""))
    .flatMap((t) => t.vaje.filter((v) => v.diagram && v.diagram.sirina === 65 && v.diagram.igralci.length > 31).map((v) => `${t.id} vaja ${v.st}`));
  assert.deepEqual(slabi, []);
});

test("treningi priprav imajo 3 učne izide in ocenjevanje", () => {
  const slabi = treningi.filter((t) => /^Priprave · T/.test(t.sklop ?? "") && (!t.ucniIzidi || t.ocenjevanje?.length !== 3)).map((t) => t.id);
  assert.deepEqual(slabi, []);
});

test("od 11. 1. 2027: vsaka vaja ima skico, izvedbo korak za korakom in napake", () => {
  const slabi = treningi.filter((t) => /^2027-/.test(t.id)).flatMap((t) =>
    t.vaje.filter((v) => !v.diagram || (v.izvedba?.length ?? 0) < 4 || (v.napake?.length ?? 0) < 1).map((v) => `${t.id} vaja ${v.st}`));
  assert.deepEqual(slabi, []);
});

test("skice treningov: stožci, žoge in puščice znotraj prostora", () => {
  const ven = (p) => p.x < 0 || p.y < 0;
  const slabi = treningi.flatMap((t) => t.vaje.filter((v) => {
    const d = v.diagram; if (!d) return false;
    const z = (p) => ven(p) || p.x > d.sirina || p.y > d.visina;
    return [...(d.stozci ?? []), ...(d.zoge ?? [])].some(z) || (d.puscice ?? []).some((a) => z(a.od) || z(a.do));
  }).map((v) => `${t.id} vaja ${v.st}`));
  assert.deepEqual(slabi, []);
});

test("od 11. 1. 2027: vsak trening ima verigo igra → prepoznaj → odločitev → izvedba → tekma", async () => {
  const { verigaTreninga } = await import("../lib/veriga-treninga.ts");
  const brez = treningi.filter((t) => /^2027-/.test(t.id) && t.id >= "2027-01-11").filter((t) => !verigaTreninga(t)?.every((k) => k.besedilo?.length > 10));
  assert.deepEqual(brez.map((t) => t.id), []);
});
