// Shramba (U15Shramba) s simulirano oblačno shrambo v brskalniku.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { skriptaShramba } from "../app/components/shramba.ts";

const { chromium } = createRequire(import.meta.url)("playwright");
let b;
before(async () => { b = await chromium.launch(); });
after(async () => { await b?.close(); });

const P = "data/users/u1/kljuc";
const mock = (o) => `
window.__db = ${JSON.stringify(o.db || {})}; window.__log = []; var __useFail = ${o.useFail || 0}, __setFail = ${o.setFail || 0};
window.claude = { use: function (n) {
  if (__useFail > 0) { __useFail--; return Promise.reject(new Error("ni")); }
  if (n === "user") return Promise.resolve({ id: function () { return "u1"; } });
  if (n === "db") return Promise.resolve({ doc: function (p) { return {
    get: function () { return Promise.resolve({ exists: p in window.__db, data: function () { return window.__db[p]; } }); },
    set: function (v) { if (__setFail > 0) { __setFail--; window.__log.push("napaka"); return Promise.reject({ code: "x" }); } window.__db[p] = v; window.__log.push("zapis"); return Promise.resolve(); } }; } });
} };`;
async function stran(o) {
  const p = await b.newPage();
  const html = `<meta charset="utf-8"><div data-shramba-stanje></div><script>${mock(o)}</script><script>${skriptaShramba}</script>`;
  await p.route("http://test.local/", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: html }));
  await p.goto("http://test.local/");
  return p;
}
const cakaj = (p, ms) => p.waitForTimeout(ms);
const stanje = (p) => p.textContent("[data-shramba-stanje]");
const vOblaku = (p) => p.evaluate((k) => window.__db[k]?.v, P);

test("običajno: nalaganje in zapis v oblak", async () => {
  const p = await stran({});
  await p.evaluate(async () => { await window.U15Shramba.nalozi("kljuc"); window.U15Shramba.nastavi("kljuc", { a: 1 }); });
  await cakaj(p, 1500);
  assert.deepEqual(await vOblaku(p), { a: 1 });
  assert.match(await stanje(p), /zasebni shrambi/);
  await p.close();
});

test("izpad ob nalaganju + v oblaku že podatki: oblak NI prepisan, vnos ostane v napravi", async () => {
  const p = await stran({ useFail: 1, db: { [P]: { v: { star: "oblak" } } } });
  await p.evaluate(async () => { await window.U15Shramba.nalozi("kljuc"); window.U15Shramba.nastavi("kljuc", { nov: 1 }); });
  await cakaj(p, 1500);
  assert.deepEqual(await vOblaku(p), { star: "oblak" });
  assert.deepEqual(await p.evaluate(() => JSON.parse(localStorage.getItem("u15:kljuc"))), { nov: 1 });
  assert.match(await stanje(p), /osveži stran/);
  await p.close();
});

test("izpad ob nalaganju + prazen oblak: zapis v oblak", async () => {
  const p = await stran({ useFail: 1 });
  await p.evaluate(async () => { await window.U15Shramba.nalozi("kljuc"); window.U15Shramba.nastavi("kljuc", { nov: 1 }); });
  await cakaj(p, 1500);
  assert.deepEqual(await vOblaku(p), { nov: 1 });
  await p.close();
});

test("zapis 2-krat ne uspe: tretji poskus uspe", async () => {
  const p = await stran({ setFail: 2 });
  await p.evaluate(async () => { await window.U15Shramba.nalozi("kljuc"); window.U15Shramba.nastavi("kljuc", { a: 2 }); });
  await cakaj(p, 10000);
  assert.deepEqual(await p.evaluate(() => window.__log), ["napaka", "napaka", "zapis"]);
  assert.deepEqual(await vOblaku(p), { a: 2 });
  await p.close();
});

test("zapis 4-krat ne uspe: napaka, nato zapis ob vrnitvi omrežja", async () => {
  const p = await stran({ setFail: 4 });
  await p.evaluate(async () => { await window.U15Shramba.nalozi("kljuc"); window.U15Shramba.nastavi("kljuc", { a: 3 }); });
  await cakaj(p, 23000);
  assert.match(await stanje(p), /ni uspelo/);
  await p.evaluate(() => window.dispatchEvent(new Event("online")));
  await cakaj(p, 500);
  assert.deepEqual(await vOblaku(p), { a: 3 });
  await p.close();
});

test("brez okolja claude.ai: lokalni način", async () => {
  const p = await b.newPage();
  await p.route("http://test.local/", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: `<meta charset="utf-8"><div data-shramba-stanje></div><script>${skriptaShramba}</script>` }));
  await p.goto("http://test.local/");
  await p.evaluate(async () => { await window.U15Shramba.nalozi("kljuc"); window.U15Shramba.nastavi("kljuc", { l: 1 }); });
  await cakaj(p, 1000);
  assert.deepEqual(await p.evaluate(() => JSON.parse(localStorage.getItem("u15:kljuc"))), { l: 1 });
  assert.match(await stanje(p), /samo v tej napravi/);
  await p.close();
});
