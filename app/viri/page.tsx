import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { IME_STRANI } from "@/lib/sistem";
import { VIRI, TOP10, KATEGORIJE_VIROV, STEBRI, STANDARDI_U17, METODIKE, type Dostop } from "@/lib/viri-u15";

export const metadata: Metadata = { title: `Sodobni standardi in viri U-15 – ${IME_STRANI}` };

const BARVA_DOSTOPA: Record<Dostop, string> = {
  Brezplačno: "border-emerald-600 text-emerald-300",
  Freemium: "border-sky-600 text-sky-300",
  Plačljivo: "border-amber-600 text-amber-300",
};

const ZUNANJA = { target: "_blank", rel: "noopener noreferrer" } as const;

// Iskalnik in filtri: vanilla JS, brez zunanjih odvisnosti.
const skriptaViri = String.raw`
(function () {
  var box = document.getElementById("viri-knjiznica"); if (!box || box.dataset.zagnano) return; box.dataset.zagnano = "1";
  var vnos = box.querySelector("[data-vi-isci]"), kat = box.querySelector("[data-vi-kat]"), stevec = box.querySelector("[data-vi-stevec]");
  var dostop = "Vsi", kartice = box.querySelectorAll("[data-vi-kartica]");
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function osvezi() {
    var q = norm(vnos.value.trim()), k = kat.value, n = 0;
    kartice.forEach(function (c) {
      var ok = (!q || norm(c.dataset.besedilo).indexOf(q) >= 0) && (k === "Vse" || c.dataset.kat === k) && (dostop === "Vsi" || c.dataset.dostop === dostop);
      c.hidden = !ok; if (ok) n++;
    });
    box.querySelectorAll("[data-vi-skupina]").forEach(function (g) { g.hidden = !g.querySelector("[data-vi-kartica]:not([hidden])"); });
    stevec.textContent = n + " / " + kartice.length;
  }
  vnos.addEventListener("input", osvezi); kat.addEventListener("change", osvezi);
  box.querySelectorAll("[data-vi-dostop]").forEach(function (b) {
    b.addEventListener("click", function () {
      dostop = b.dataset.viDostop;
      box.querySelectorAll("[data-vi-dostop]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      osvezi();
    });
  });
  osvezi();
})();
`;

export default function ViriPage() {
  const top = TOP10.map((ime) => VIRI.find((v) => v.ime === ime)!).filter(Boolean);
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Link href="/metodika" className="text-sm text-blue-400 hover:underline">← Metodika</Link>
        <h1 className="mt-2 text-3xl font-extrabold">Sodobni standardi in viri U-15</h1>
        <p className="mt-1 text-sm text-slate-400">
          Kader 28 + 3 · 1-4-3-3 · gradnja po De Zerbiju, usmerjena igra po Grabiću, kondicija po Pocrnjiču. Številke v stebrih so ciljne vrednosti trenerja – izhodišče izmerimo na tekmah.
        </p>

        <section id="viri-top10" className="mt-6 scroll-mt-20 rounded-2xl border border-emerald-700/60 bg-emerald-950/20 p-4 sm:p-5">
          <h2 className="text-lg font-bold text-emerald-200">Top 10 brezplačnih virov za takojšen začetek</h2>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {top.map((v, i) => (
              <li key={v.ime}>
                <a href={v.url} {...ZUNANJA} className="flex h-full flex-col rounded-xl border border-slate-700 bg-slate-900/70 p-3 hover:border-emerald-500">
                  <span className="text-xs font-bold text-emerald-300">{i + 1} · {v.kategorija}</span>
                  <span className="mt-1 font-semibold text-slate-100">{v.ime} ↗</span>
                  <span className="mt-1 text-xs text-slate-400">{v.opis}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="viri-stebri" className="mt-8 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-100">1 · Kaj sodoben nogomet zahteva od vrhunske ekipe U-15</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {STEBRI.map((s) => (
              <article key={s.st} className="rounded-2xl border border-slate-700 bg-slate-900/50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-sky-300">Steber {s.st}</p>
                <h3 className="mt-1 font-bold text-slate-100">{s.naslov}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-300">{s.tocke.map((t) => <li key={t}>{t}</li>)}</ul>
                <Link href={s.povezava.href} className="mt-2 inline-block text-sm text-blue-400 hover:underline">{s.povezava.naslov} →</Link>
              </article>
            ))}
          </div>
          <h3 className="mt-6 font-bold text-slate-100">Standardi pred prehodom v U-17</h3>
          <ul className="mt-2 grid gap-2 md:grid-cols-2">
            {STANDARDI_U17.map((x) => (
              <li key={x.podrocje} className="rounded-xl border border-slate-700 bg-slate-950/50 p-3 text-sm">
                <p className="font-semibold text-slate-100">{x.podrocje}: <span className="text-emerald-200">{x.standard}</span></p>
                <p className="mt-1 text-slate-400">Merimo: {x.merimo} · <Link href={x.href} className="text-blue-400 hover:underline">odpri →</Link></p>
              </li>
            ))}
          </ul>
        </section>

        <section id="viri-metodike" className="mt-8 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-100">2 · Primerjava 5 sodobnih metodik treninga</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {METODIKE.map((m) => (
              <article key={m.ime} className="rounded-2xl border border-slate-700 bg-slate-900/50 p-4 text-sm">
                <h3 className="font-bold text-slate-100">{m.ime}</h3>
                <p className="text-xs text-slate-400">{m.izvor}</p>
                <p className="mt-2 text-slate-300"><b className="text-slate-200">Jedro:</b> {m.jedro}</p>
                <p className="mt-2 text-emerald-100"><b className="text-emerald-300">Pri nas:</b> {m.pri_nas}</p>
                <Link href={m.href} className="mt-2 inline-block text-blue-400 hover:underline">Odpri →</Link>
              </article>
            ))}
          </div>
          <p className="mt-3 rounded-xl border border-slate-700 bg-slate-900/40 p-3 text-sm text-slate-300">
            <b className="text-slate-100">Praktični povzetek za NK Ljubljana U-15:</b> teden gradimo po dnevih (MD-4 napetost, MD-3 prostor, MD-1 svežina), znotraj vaje učimo z 1–2 omejitvama namesto z ustavljanjem, rondo in pozicijska igra sta na vsakem treningu, variacije gibanja pa uporabljamo v ogrevanju in pri igralcih v hitri rasti.
          </p>
        </section>

        <section id="viri-knjiznica" className="mt-8 scroll-mt-20 rounded-2xl border border-slate-700 bg-slate-900/40 p-4 sm:p-5">
          <h2 className="text-xl font-bold text-slate-100">3 · Knjižnica virov</h2>
          <p className="mt-1 text-xs text-slate-400">Povezave se odprejo v novem zavihku. Oznaka dostopa je po trenerjevem seznamu; povezav nismo preverili.</p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <input data-vi-isci="" type="search" placeholder="Išči (npr. PHV, 1-4-3-3, video)…" aria-label="Išči vire" className="w-full rounded-xl border border-slate-600 bg-slate-950 px-3 py-2 text-base sm:w-72" />
            <select data-vi-kat="" aria-label="Kategorija" className="w-full rounded-xl border border-slate-600 bg-slate-950 px-3 py-2 text-sm sm:w-auto">
              <option value="Vse">Vse kategorije</option>
              {KATEGORIJE_VIROV.map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
            <div className="flex flex-wrap gap-1" role="group" aria-label="Dostop">
              {["Vsi", "Brezplačno", "Freemium", "Plačljivo"].map((d) => (
                <button key={d} type="button" data-vi-dostop={d} aria-pressed={d === "Vsi"} className="rounded-full border border-slate-600 px-3 py-1.5 text-sm aria-pressed:border-sky-400 aria-pressed:bg-sky-900/40 aria-pressed:text-sky-200">{d}</button>
              ))}
            </div>
            <span data-vi-stevec="" className="text-xs text-slate-400 sm:ml-auto">{VIRI.length} / {VIRI.length}</span>
          </div>
          {KATEGORIJE_VIROV.map((k) => (
            <div key={k} data-vi-skupina="" className="mt-4">
              <h3 className="text-sm font-bold uppercase tracking-wide text-sky-300">{k}</h3>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {VIRI.filter((v) => v.kategorija === k).map((v) => (
                  <li key={v.url + v.ime} data-vi-kartica="" data-kat={k} data-dostop={v.dostop} data-besedilo={`${v.ime} ${v.opis} ${k} ${v.dostop}`}>
                    <a href={v.url} {...ZUNANJA} className="flex h-full flex-col rounded-xl border border-slate-700 bg-slate-950/50 p-3 hover:border-sky-500">
                      <span className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-slate-100">{v.ime} ↗</span>
                        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] ${BARVA_DOSTOPA[v.dostop]}`}>{v.dostop}</span>
                      </span>
                      <span className="mt-1 text-xs text-slate-400">{v.opis}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <ZaganjalnikSkripte koda={skriptaViri} />
      </main>
    </>
  );
}
