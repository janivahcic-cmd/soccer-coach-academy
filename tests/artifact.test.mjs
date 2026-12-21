// Zgrajeni artifakt (po npm run build:artifact): ena shramba na datoteko, brez imen. Preskoči, če artifakta ni.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { besede, najdi } from "../scripts/varovalo-imen.mjs";

const html = existsSync("artifact") ? readdirSync("artifact").filter((f) => f.endsWith(".html")) : [];
const opts = { skip: html.length ? false : "artifact/ ni zgrajen" };

test("vsaka datoteka ima modul shrambe natanko enkrat", opts, () => {
  for (const f of html) assert.equal(readFileSync(`artifact/${f}`, "utf8").split("window.U15Shramba = window.U15Shramba").length - 1, 1, f);
});

test("shramba je definirana pred prvo skripto strani", opts, () => {
  for (const f of html) {
    const t = readFileSync(`artifact/${f}`, "utf8");
    assert.ok(t.indexOf("window.U15Shramba = window.U15Shramba") < t.indexOf('<section class="pg"'), f);
  }
});

test("v HTML ni imen igralcev", opts, () => {
  const B = besede();
  for (const f of html) assert.deepEqual(najdi(readFileSync(`artifact/${f}`, "utf8"), B).length, 0, f);
});
