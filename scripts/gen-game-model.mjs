// Generira prompts/game-model.md iz lib/game-model.ts (edini vir resnice).
// Zagon: npm run gen:game-model
import { writeFileSync } from "node:fs";
import {
  GAME_MODEL_VERZIJA,
  fazeIgre,
  identiteta,
  odprtaVprasanja,
  prilagoditveU15,
  sekundarniSistem,
  vloge,
} from "../lib/game-model.ts";

const L = [];
L.push(`# GAME MODEL – NK Ljubljana U-15`, "");
L.push(`**Verzija:** ${GAME_MODEL_VERZIJA}  `);
L.push(`**Del sistema:** [MASTER PROMPT 4.1](./master-prompt-4.1.md), poglavje 1  `);
L.push(`**Uporablja:** [MATCH ANALYSIS 4.1](./moduli/match-analysis-4.1.md) – igro ocenjuje po kodah principov (N1, O3, PN2 …)`, "");
L.push(`> Ta datoteka je generirana iz \`lib/game-model.ts\`. Spremembe vnašaj tam in zaženi \`npm run gen:game-model\`.`, "");
L.push(`## Igralna identiteta`, "");
identiteta.forEach((i) => L.push(`- ${i}`));
L.push("");
for (const f of fazeIgre) {
  L.push(`## ${f.naslov}`, "", `**Cilj:** ${f.cilj}`, "");
  if (f.struktura) L.push(`**Struktura:** ${f.struktura}`, "");
  for (const p of f.podfaze) {
    L.push(`### ${p.naslov}`, "");
    for (const pr of p.principi) {
      L.push(`#### ${pr.koda} – ${pr.naslov}`, "", pr.opis, "", "Ključna vedenja:");
      pr.vedenja.forEach((v) => L.push(`- ${v}`));
      L.push("", `*Kazalnik:* ${pr.kazalnik}`, "");
    }
  }
}
L.push(`## Vloge v 1-4-3-3`, "", `| Pozicija | V posesti | Brez posesti |`, `|---|---|---|`);
vloge.forEach((v) => L.push(`| ${v.pozicija} | ${v.vPosesti} | ${v.brezPosesti} |`));
L.push("", `## Sekundarni sistem: ${sekundarniSistem.sistem}`, "", "Kdaj:");
sekundarniSistem.kdaj.forEach((k) => L.push(`- ${k}`));
L.push("", "Kaj se spremeni:");
sekundarniSistem.spremembe.forEach((k) => L.push(`- ${k}`));
L.push("", `## Prilagoditve za U-15`, "");
prilagoditveU15.forEach((k) => L.push(`- ${k}`));
L.push("", `## Odprta vprašanja za trenerja`, "");
odprtaVprasanja.forEach((k) => L.push(`- ${k}`));
L.push("");

const out = new URL("../prompts/game-model.md", import.meta.url);
writeFileSync(out, L.join("\n"));
console.log("Zapisano:", out.pathname);
