// Sestavi public/*.html iz izvornih delov v strani/.
// Vrstica <!--@del:pot--> se zamenja z vsebino datoteke strani/pot.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const koren = new URL("../", import.meta.url);
const izvor = new URL("strani/", koren);

const preberi = (pot) =>
  readFileSync(new URL(pot, izvor), "utf8").replace(
    /<!--@del:([^>]+?)-->/g,
    (_, del) => preberi(del),
  );

for (const ime of readdirSync(fileURLToPath(izvor))) {
  if (!ime.endsWith(".html")) continue;
  writeFileSync(new URL(`public/${ime}`, koren), preberi(ime));
  console.log(`sestavljeno: public/${ime}`);
}
