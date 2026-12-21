// Varna gradnja javnega artifakta (npm run build:artifact):
// 1. prebere seznam imen iz podatki/ekipe.json (ostane samo v pomnilniku),
// 2. ekipe.json začasno umakne (gradnja ga ne vidi), zgradi artifakt in datoteko VEDNO vrne,
// 3. preveri vse HTML in PDF v artifact/ – če najde katerokoli ime, izbriše HTML in konča z napako.
import { existsSync, mkdtempSync, renameSync, copyFileSync, unlinkSync, readdirSync, readFileSync, statSync, rmSync } from "node:fs";
import { spawnSync, execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { besede, najdi, zakrij } from "./varovalo-imen.mjs";

const EKIPE = join("podatki", "ekipe.json");
const B = besede();
if (!B.length) console.warn("Varovalo: ni seznama imen (podatki/ekipe.json manjka) – preverjanje imen preskočeno.");

let umaknjeno = null;
function vrni() {
  if (!umaknjeno) return;
  try { renameSync(umaknjeno, EKIPE); } catch { copyFileSync(umaknjeno, EKIPE); unlinkSync(umaknjeno); }
  umaknjeno = null;
}
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => { vrni(); process.exit(130); });
process.on("exit", vrni);

if (existsSync(EKIPE)) {
  const dir = mkdtempSync(join(tmpdir(), "u15-ekipe-"));
  umaknjeno = join(dir, "ekipe.json");
  try { renameSync(EKIPE, umaknjeno); } catch { copyFileSync(EKIPE, umaknjeno); unlinkSync(EKIPE); }
}
let rc;
try {
  rc = spawnSync("next build && node scripts/build-artifact.mjs", { shell: true, stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } }).status;
} finally {
  vrni();
}
if (rc !== 0) { console.error(`Gradnja ni uspela (koda ${rc}).`); process.exit(rc ?? 1); }
if (!existsSync(EKIPE) && B.length) { console.error("NAPAKA: podatki/ekipe.json ni bil vrnjen!"); process.exit(1); }

function datoteke(d) { return readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? datoteke(p) : [p]; }); }
const vse = datoteke("artifact").filter((f) => /\.(html|js|css|json|txt|pdf)$/.test(f));
let pdfOrodje = true;
const najdeno = [];
for (const f of vse) {
  let t;
  if (f.endsWith(".pdf")) {
    if (!pdfOrodje) continue;
    try { t = execFileSync("pdftotext", [f, "-"], { maxBuffer: 1 << 28 }).toString(); } catch { pdfOrodje = false; console.warn("Varovalo: pdftotext ni na voljo – PDF niso preverjeni."); continue; }
  } else t = readFileSync(f, "utf8");
  const z = najdi(t, B);
  if (z.length) najdeno.push([f, z]);
}
if (najdeno.length) {
  console.error("\nVAROVALO IMEN: v javnem artifaktu so imena – objava ZAVRNJENA.");
  for (const [f, z] of najdeno) console.error(`  ${f}: ${z.map((x) => `${zakrij(x.beseda)} ×${x.n}`).join(", ")}`);
  console.error("HTML datoteke so izbrisane. Odstrani ime iz vsebine ali (če je navadna beseda) ga dodaj v podatki/varovalo-izjeme.txt.");
  for (const f of readdirSync("artifact")) if (f.endsWith(".html")) rmSync(join("artifact", f));
  process.exit(1);
}
console.log(`Varovalo imen: ${vse.length} datotek preverjenih, ${B.length} besed – brez zadetkov.`);
