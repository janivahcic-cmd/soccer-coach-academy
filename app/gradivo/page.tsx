import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import PdfGumb from "../components/PdfGumb";
import VsiPdf from "../components/VsiPdf";
import { skriptaPdfPrenos } from "../components/pdf-prenos";
import { DRIVE_MAPA, PDF_KARTICE } from "@/lib/dokumenti";
import { POPIS_VAJ_DRIVE } from "@/lib/vaje-drive";
import { ONEDRIVE_DOKUMENTI, ONEDRIVE_KOREN, ONEDRIVE_MAPE, ONEDRIVE_VIDEI } from "@/lib/onedrive-gradivo";
import { DRIVE_MAPE_TRENINGI, DRIVE_MAPE_VIDEI, DRIVE_PREDAVANJA, DRIVE_DOKUMENTI_VAJE, DRIVE_TRENINGI_SEZONE, DRIVE_VIDEI, type Povezava } from "@/lib/drive-gradivo";

export const metadata: Metadata = { title: `Gradivo – ${IME_STRANI}` };

const skriptaOdpri = String.raw`
(function () {
  var h = location.hash.slice(1), c = h && document.getElementById(h);
  for (var d = c; d; d = d.parentElement) if (d.tagName === "DETAILS") d.open = true;
  if (c) c.scrollIntoView();
})();
`;

export default function GradivoPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-3xl font-extrabold">Gradivo</h1>
        <p className="mt-1 text-sm text-slate-400">Vse zunanje gradivo na enem mestu: PDF-ji treningov, vaje iz Drivea, videi in mape, OneDrive. Klikni naslov, da se odpre.</p>
        <VsiPdf />
        <section className="mt-6 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">PDF-ji na Google Drivu</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            <PdfGumb href={DRIVE_MAPA} oznaka="Vsi PDF-ji (mapa)" />
            {PDF_KARTICE.map((k) => <PdfGumb key={k.href} href={k.href} oznaka={k.oznaka} />)}
          </div>
        </section>
        <details id="vaje-drive" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#5ce1d2]">
            <span className="transition group-open:rotate-90">▸</span>
            Vaje iz Drivea – {POPIS_VAJ_DRIVE.reduce((n, v) => n + v.vaje.length, 0)} vaj iz {POPIS_VAJ_DRIVE.length} datotek <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 text-sm text-slate-400">Popis vseh vaj iz priročnikov in katalogov na Drive. Skice in podroben potek so v PDF-ju posamezne datoteke.</p>
          {POPIS_VAJ_DRIVE.map((v, i) => (
            <details key={v.datoteka} open={i === 0} className="mt-4 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2 font-semibold text-slate-100">
                <span>{v.naslov} <span className="text-sm font-normal text-slate-400">· {v.vaje.length} vaj · {v.datum.split("-").reverse().map(Number).join(". ")}</span></span>
                <PdfGumb href={v.pdf} oznaka="PDF" />
              </summary>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-xs">
                  <thead className="text-slate-400">
                    <tr><th className="py-1 pr-3">Vaja</th><th className="pr-3">Sklop</th><th className="pr-3">Oblika</th><th className="pr-3">Prostor</th><th className="pr-3">Kategorija · faza</th><th>Opomba</th></tr>
                  </thead>
                  <tbody>
                    {v.vaje.map(([ime, sklop, oblika, prostor, kat, faza, opomba], j) => (
                      <tr key={j} className="border-t border-slate-800 align-top text-slate-300">
                        <td className="py-1.5 pr-3 font-medium text-slate-100">{ime}</td>
                        <td className="pr-3">{sklop}</td>
                        <td className="pr-3">{oblika}</td>
                        <td className="pr-3">{prostor}</td>
                        <td className="pr-3">{[kat, faza].filter(Boolean).join(" · ")}</td>
                        <td className="text-slate-400">{opomba}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          ))}
        </details>
        <details id="drive-gradivo" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-violet-300">
            <span className="transition group-open:rotate-90">▸</span>
            Videi in mape s treningi (Drive) <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 text-sm text-slate-400">Povezave odprejo zasebne datoteke na tvojem Drivu. Videi so razvrščeni po temah; naslovi so poenoteni (oblika igre · poudarek).</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <SeznamPovezav naslov="Mape s treningi in vajami" povezave={DRIVE_MAPE_TRENINGI} />
            <SeznamPovezav naslov="Mape z videi" povezave={DRIVE_MAPE_VIDEI} />
            <SeznamPovezav naslov="Zbirke vaj in kondicija (dokumenti)" povezave={DRIVE_DOKUMENTI_VAJE} />
            <SeznamPovezav naslov="Predavanja in seminarji" povezave={DRIVE_PREDAVANJA} />
          </div>
          <h3 className="mt-6 text-sm font-bold text-slate-200">Videi vaj po temah – {DRIVE_VIDEI.reduce((n, g) => n + g.videi.length, 0)} posnetkov</h3>
          {DRIVE_VIDEI.map((g) => (
            <details key={g.kljuc} className="mt-3 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">{g.naslov} <span className="text-sm font-normal text-slate-400">· {g.videi.length}</span></summary>
              <ol className="mt-3 grid gap-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {g.videi.map((v, i) => (
                  <li key={v.href}><a href={v.href} target="_blank" rel="noopener noreferrer" className="text-violet-200 hover:underline">▶ {i + 1}. {v.naslov}</a></li>
                ))}
              </ol>
            </details>
          ))}
          <h3 className="mt-6 text-sm font-bold text-slate-200">Treningi prejšnjih sezon</h3>
          {DRIVE_TRENINGI_SEZONE.map((s) => (
            <details key={s.sezona} className="mt-3 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">Sezona {s.sezona} <span className="text-sm font-normal text-slate-400">· {s.treningi.length} datotek</span></summary>
              <a href={s.mapa} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-blue-400 hover:underline">Odpri mapo na Drivu →</a>
              <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {s.treningi.map((t) => (
                  <li key={t.href}><a href={t.href} target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:underline">{t.naslov}</a> <span className="text-xs text-slate-500">{t.opis}</span></li>
                ))}
              </ul>
            </details>
          ))}
        </details>
        <details id="onedrive-gradivo" className="group mt-4 rounded-2xl border border-slate-800 bg-slate-900/30 px-4 py-3">
          <summary className="flex cursor-pointer items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
            <span className="transition group-open:rotate-90">▸</span>
            Gradivo na OneDrivu – mape, metodika, videi <span className="h-px flex-1 bg-slate-800" />
          </summary>
          <p className="mt-2 text-sm text-slate-400">Povezave odprejo zasebne datoteke na tvojem OneDrivu (prijava z Microsoftovim računom). Izbrano je samo trenersko gradivo; naslovi so poenoteni v slovenščini. <a href={ONEDRIVE_KOREN} target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">Odpri OneDrive →</a></p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <SeznamPovezav naslov="Mape" povezave={ONEDRIVE_MAPE} />
            {ONEDRIVE_DOKUMENTI.map((g) => <SeznamPovezav key={g.naslov} naslov={g.naslov} povezave={g.povezave} />)}
          </div>
          <h3 className="mt-6 text-sm font-bold text-slate-200">Videi po temah – {ONEDRIVE_VIDEI.reduce((n, g) => n + g.videi.length, 0)} posnetkov</h3>
          {ONEDRIVE_VIDEI.map((g) => (
            <details key={g.kljuc} className="mt-3 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
              <summary className="cursor-pointer font-semibold text-slate-100">{g.naslov} <span className="text-sm font-normal text-slate-400">· {g.videi.length}</span></summary>
              <ol className="mt-3 grid gap-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {g.videi.map((x, i) => (
                  <li key={x.href}><a href={x.href} target="_blank" rel="noopener noreferrer" className="text-sky-200 hover:underline">▶ {i + 1}. {x.naslov}</a></li>
                ))}
              </ol>
            </details>
          ))}
        </details>
        <ZaganjalnikSkripte koda={skriptaOdpri + skriptaPdfPrenos} />
      </main>
    </>
  );
}

function SeznamPovezav({ naslov, povezave }: { naslov: string; povezave: Povezava[] }) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
      <h3 className="text-sm font-bold text-slate-200">{naslov}</h3>
      <ul className="mt-2 space-y-1.5 text-sm">
        {povezave.map((p) => (
          <li key={p.href}><a href={p.href} target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:underline">{p.naslov}</a> <span className="text-xs text-slate-500">– {p.opis}</span></li>
        ))}
      </ul>
    </div>
  );
}
