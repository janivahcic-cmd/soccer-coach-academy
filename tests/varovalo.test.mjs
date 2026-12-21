// Varovalo imen: celotne besede, meje po Unicode črkah, izjeme.
import { test } from "node:test";
import assert from "node:assert/strict";
import { besedeIzImen, najdi, zakrij } from "../scripts/varovalo-imen.mjs";

const B = besedeIzImen(["Testo Primerni", "Žan Ćirić-Novak", "Nik Kos"]);

test("razbije imena na besede (≥ 3 črke, male črke)", () => {
  assert.deepEqual([...B].sort(), ["ćirić", "kos", "nik", "novak", "primerni", "testo", "žan"].sort());
});

test("najde ime kot celo besedo, ne glede na velike črke", () => {
  assert.deepEqual(najdi("Vodja: TESTO, nato žan in Ćirić.", B).map((x) => x.beseda).sort(), ["testo", "ćirić", "žan"].sort());
});

test("ne najde dela besede (priročnik, pomočnik, kosilo)", () => {
  assert.deepEqual(najdi("priročnik, pomočnik, svinčnik, kosilo, nikoli", B), []);
});

test("najde ime v HTML in atributih", () => {
  assert.equal(najdi('<td title="nik">x</td>', B).length, 1);
});

test("izjeme se ne preverjajo", () => {
  assert.deepEqual(besedeIzImen(["Nik Kos"], ["kos"]), ["nik"]);
});

test("zakrij ne izpiše imena", () => {
  assert.equal(zakrij("testo"), "T****");
});
