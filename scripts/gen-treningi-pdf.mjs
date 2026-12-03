// PDF za vsak trening (A4, svetlo za tisk) iz statičnega izvoza out/.
// Zagon: npm run gen:treningi-pdf [-- id ...]  (najprej: STATIC_EXPORT=1 next build)
// Izhod: dokumenti/treningi/<id>.pdf
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { mkdirSync, readdirSync } from "node:fs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const OUT = new URL("../out/", import.meta.url).pathname;
const DEST = new URL("../dokumenti/treningi/", import.meta.url).pathname;
const PORT = 8765;

const vsi = readdirSync(OUT + "treningi").filter((f) => f.endsWith(".html")).map((f) => f.replace(/\.html$/, ""));
// Neobvezno: samo izbrani treningi, npr. `npm run gen:treningi-pdf -- 2026-12-08 2026-12-10`
const ids = process.argv.length > 2 ? process.argv.slice(2).filter((id) => vsi.includes(id)) : vsi;

const TISK = `
  nav { display: none !important; }
  html, body { background: #fff !important; }
  main { max-width: none !important; padding: 0 !important; }
  main *:not(svg):not(svg *) {
    color: #0f172a !important; background: transparent !important; border-color: #cbd5e1 !important;
  }
  main h1 { font-size: 22pt !important; }
  main h3, main h4 { color: #1e3a8a !important; }
  main figure, main article, main tr, main dl > div { break-inside: avoid; }
  main section { break-inside: auto !important; margin-top: 18px !important; }
  main figure svg { max-height: 150mm; }
  main a { text-decoration: none !important; }
`;

const server = spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1"], { cwd: OUT, stdio: "ignore" });
await new Promise((r) => setTimeout(r, 800));

mkdirSync(DEST, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
try {
  for (const id of ids) {
    await page.goto(`http://127.0.0.1:${PORT}/treningi/${id}.html`, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: TISK });
    await page.pdf({
      path: `${DEST}${id}.pdf`,
      format: "A4",
      printBackground: true,
      scale: 0.65,
      margin: { top: "12mm", bottom: "14mm", left: "12mm", right: "12mm" },
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate:
        '<div style="font-size:8px;width:100%;text-align:center;color:#64748b">U-15 Jani Vahčič · NK Ljubljana · trening ' +
        id + ' · stran <span class="pageNumber"></span>/<span class="totalPages"></span></div>',
    });
    console.log("Zapisano:", `dokumenti/treningi/${id}.pdf`);
  }
} finally {
  await browser.close();
  server.kill();
}
