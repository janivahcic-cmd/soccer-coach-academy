// Sličica za deljenje artifakta (1200 × 630) → artifact/thumb.png. Brez podatkov igralcev.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

// 1-4-3-3 na polovici igrišča (x, y v %).
const igralci = [
  [50, 88, "1"], [18, 68, "3"], [38, 72, "4"], [62, 72, "5"], [82, 68, "2"],
  [50, 54, "6"], [32, 44, "8"], [68, 44, "8"], [20, 24, "11"], [50, 18, "9"], [80, 24, "7"],
];
const pike = igralci
  .map(([x, y, n]) => `<div class="ig" style="left:${x}%;top:${y}%">${n}</div>`)
  .join("");

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
 background:radial-gradient(circle at 20% 10%,#1e3a8a 0,#0f172a 55%,#020617 100%);color:#f8fafc;display:flex;overflow:hidden}
.lev{flex:1;padding:70px 0 60px 72px;display:flex;flex-direction:column}
.znak{font-size:22px;letter-spacing:.18em;text-transform:uppercase;color:#93c5fd;font-weight:600}
h1{font-size:92px;line-height:1;font-weight:800;margin-top:22px;letter-spacing:-.02em}
h1 span{color:#60a5fa}
.moto{margin-top:30px;font-size:40px;font-weight:700;color:#fde68a}
.opis{margin-top:auto;font-size:24px;color:#cbd5e1;line-height:1.5}
.opis b{color:#f8fafc}
.desno{margin:50px 72px 0 0;display:flex;flex-direction:column;align-items:center}
.igrisce{width:400px;height:500px;overflow:hidden;border:3px solid rgba(255,255,255,.55);border-radius:14px;position:relative;
 background:repeating-linear-gradient(180deg,#166534 0 51px,#15803d 51px 102px)}
.igrisce:before{content:"";position:absolute;left:25%;right:25%;bottom:0;height:18%;border:3px solid rgba(255,255,255,.55);border-bottom:0}
.igrisce:after{content:"";position:absolute;left:50%;top:-60px;width:120px;height:120px;margin-left:-60px;border:3px solid rgba(255,255,255,.55);border-radius:50%}
.ig{position:absolute;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#2563eb;border:3px solid #fff;
 display:flex;align-items:center;justify-content:center;font-weight:800;font-size:19px;box-shadow:0 4px 10px rgba(0,0,0,.4)}
.ig:first-child{background:#facc15;color:#0f172a}
.sis{margin-top:12px;font-size:22px;font-weight:700;color:#93c5fd}
</style></head><body>
<div class="lev">
 <p class="znak">NK Ljubljana · U-15</p>
 <h1>U-15<br><span>Jani Vahčič</span></h1>
 <p class="moto">Rezultat sledi programu.</p>
 <p class="opis"><b>Game Model · Prioritete · Treningi · Priprave</b><br>Tekme, ekipe A·B·C in obremenitev – vse v enem sistemu.</p>
</div>
<div class="desno"><div class="igrisce">${pike}</div><p class="sis">1-4-3-3 · visok presing</p></div>
</body></html>`;

mkdirSync(new URL("../artifact/", import.meta.url), { recursive: true });
const pot = new URL("../artifact/thumb.png", import.meta.url).pathname;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await p.setContent(html);
await p.screenshot({ path: pot });
await b.close();
console.log("Zapisano:", pot);
