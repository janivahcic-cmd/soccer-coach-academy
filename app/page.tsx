import Link from "next/link";
import { NOVOSTI, POSODOBLJENO } from "@/lib/novosti";
import Navbar from "./components/Navbar";
import { EKIPA, razvojniPoudarek } from "@/lib/sistem";
import { treningi } from "@/lib/treningi";
import { vseTekme as koledarTekem } from "@/lib/tekme";
import { PDF_TRENINGI } from "@/lib/dokumenti";
import TekmaKartica from "./components/TekmaKartica";
import ZaganjalnikSkripte from "./components/ZaganjalnikSkripte";
import { skriptaShramba } from "./components/shramba";
import { aktualniTeden } from "@/lib/tedni";
import PregledTedna from "./components/PregledTedna";
import { skriptaSemafor } from "./components/semafor";
import { skriptaOpravila } from "./domov-opravila";
import { KATALOG } from "@/lib/katalog-domov";
// Statični izvoz: izbiro »naslednji / zadnji« ob odprtju popravi skripta glede na današnji datum.
const skriptaDanes = `(function () {
  var d = new Date();
  var danes = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  document.querySelectorAll("[data-izbira]").forEach(function (box) {
    var el = Array.prototype.slice.call(box.querySelectorAll(":scope > [data-datum]"));
    var nacin = box.getAttribute("data-izbira");
    var izbran = nacin === "zadnji"
      ? el.filter(function (x) { return x.getAttribute("data-datum") <= danes; }).pop()
      : el.filter(function (x) { return x.getAttribute("data-datum") >= danes; })[0];
    el.forEach(function (x) { x.hidden = x !== izbran; });
    var prazno = box.querySelector(":scope > [data-prazno]");
    if (prazno) prazno.hidden = !!izbran;
  });
})();`;
// Ročno vnesene tekme (stran Tekme, zasebna shramba): če je prihodnja ročna tekma bližje od tekme iz koledarja/programa, jo pokaži.
const skriptaRocneTekme = `(function () {
  var S = window.U15Shramba; var box = document.getElementById("domov-tekma");
  if (!S || !box || box.dataset.zagnano) return; box.dataset.zagnano = "1";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var d = new Date(), danes = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  S.nalozi("tekme").then(function (T) {
    var r = ((T && T.seznam) || []).filter(function (t) { return t.datum && t.datum >= danes && !t.rezultat; }).sort(function (a, b) { return String(a.datum).localeCompare(String(b.datum)); })[0];
    if (!r) return;
    var vidna = Array.prototype.slice.call(box.querySelectorAll(":scope > [data-datum]")).filter(function (x) { return !x.hidden; })[0];
    if (vidna && vidna.getAttribute("data-datum") <= r.datum) return;
    if (vidna) vidna.hidden = true;
    var p = box.querySelector(":scope > [data-prazno]"); if (p) p.hidden = true;
    var el = document.createElement("div"); el.className = "h-full"; el.setAttribute("data-rocna", "");
    el.innerHTML = '<article class="flex h-full flex-col rounded-2xl border border-amber-500/60 bg-amber-950/25 p-5"><div class="flex flex-wrap items-center justify-between gap-2 text-xs"><span class="font-semibold text-slate-300">' + esc(r.datum) + '</span><span class="rounded-md border border-amber-600 px-2 py-0.5 font-bold tracking-wider text-amber-300">TEKMA · ROČNI VNOS</span></div><h3 class="mt-2 text-lg font-bold leading-snug">NK Ljubljana U-15 – ' + esc(r.nasprotnik || "nasprotnik") + '</h3><p class="text-sm text-slate-400">Vneseno na strani Tekme</p></article>';
    box.appendChild(el);
  });
})();`;

function Okvir({ naslov, povezava, children }: { naslov: string; povezava?: { href: string; naslov: string }; children: React.ReactNode }) {
  return (
    <section className="flex flex-col">
      <div className="mb-2 flex items-end justify-between gap-2">
        <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-300">{naslov}</h2>
        {povezava && (
          <Link href={povezava.href} className="text-xs text-blue-400 hover:underline">
            {povezava.naslov} →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const danes = new Date().toISOString().slice(0, 10);
  const tedenZdaj = aktualniTeden(danes);
  const datirani = treningi.filter((t) => /^\d/.test(t.id));
  const nasl = datirani.find((t) => t.id >= danes)?.id;
  const prihodnje = koledarTekem.filter((k) => !k.rezultat);
  const naslTekma = prihodnje.find((k) => k.datum >= danes)?.datum;
  // Opravila: vse odigrane tekme do konca leta gradnje; skripta sama filtrira zadnje 3 tedne po današnjem datumu naprave.
  const danesOpravila = "9999-12-31";
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-8">
        <section id="domov-iskanje" className="u15-home-hero" aria-label="Danes na igrišču">
          <div className="u15-hero-top">
            <div>
              <p className="u15-hero-eyebrow">{EKIPA} · 28 + 3 · 1-4-3-3</p>
              <h1 className="u15-hero-title">Danes na igrišču</h1>
              <p className="u15-hero-sub">Samo glavno za vodenje ekipe – vse ostalo je v »Vsa orodja« spodaj.</p>
            </div>
            <nav aria-label="Glavno" className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[
                { href: "/zimske-priprave", ikona: "❄️", naslov: "Zimske priprave", opis: "T1–T9 · po datumih in namenu" },
                { href: "/tekmovalna-sezona", ikona: "🏆", naslov: "Tekmovalna sezona", opis: "P1–P13 · po datumih in namenu" },
                { href: "/treningi/periodizacija", ikona: "📊", naslov: "Periodizacija", opis: "obremenitev po tednih" },
                { href: "/vaje-po-periodizaciji", ikona: "⚽", naslov: "Vaje", opis: "poišči · banka · lestvica" },
                { href: "/tekme", ikona: "🎯", naslov: "Tekme", opis: "koledar, vnos, analiza" },
                { href: "/obremenitev", ikona: "📈", naslov: "Ekipa", opis: "prisotnost, RPE, semafor" },
              ].map((g) => (
                <Link key={g.href} href={g.href} className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900/80 px-3 py-3 hover:border-cyan-400">
                  <span className="text-2xl" aria-hidden="true">{g.ikona}</span>
                  <span className="min-w-0"><span className="block font-semibold leading-tight text-slate-100">{g.naslov}</span><span className="hidden text-xs text-slate-400 sm:block">{g.opis}</span></span>
                </Link>
              ))}
            </nav>
          </div>
          <div className="u15-home-search-wrap">
            <span className="u15-home-search-ic" aria-hidden="true">🔍</span>
            <input id="u15-home-search" className="u15-home-search" type="search" placeholder="Hitro iskanje: trening, 3D vaje, sRPE, PDF …" autoComplete="off" aria-label="Hitro iskanje modulov" />
            <div id="u15-home-search-results" className="u15-search-results" hidden />
          </div>
        </section>
        <div className="u15-section-head" style={{ marginTop: 0 }}>
          <h2>Ta teden</h2>
          <span>Samodejno iz urnika in baze</span>
        </div>
        <div className="u15-today-grid grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <Okvir naslov="Naslednji trening" povezava={{ href: "/treningi", naslov: "Vsi treningi" }}>
            <div data-izbira="naslednji" className="flex-1">
              {datirani.map((t) => (
                <article key={t.id} data-datum={t.id} hidden={t.id !== nasl} className="flex h-full flex-col rounded-2xl border border-blue-700/70 bg-blue-950/30 p-4">
                  <p className="text-xs font-semibold text-slate-300">
                    {t.datum} · {t.ura} · {t.trajanje} min
                  </p>
                  <h3 className="mt-1 text-lg font-bold leading-snug">{t.tema}</h3>
                  <p data-fokus-domov="" hidden className="mt-2 rounded-lg border border-amber-600/70 bg-amber-950/30 px-2 py-1 text-sm text-amber-100" />
                  <div className="mt-auto flex flex-wrap gap-2 pt-3">
                    <Link href={`/treningi/${t.id}`} className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500">
                      Odpri · prisotnost · 5 min
                    </Link>
                    {PDF_TRENINGI[t.id] && (
                      <a href={PDF_TRENINGI[t.id]} target="_blank" rel="noreferrer" className="rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/10">
                        PDF ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
              <p data-prazno hidden={!!nasl} className="rounded-2xl border border-dashed border-slate-600 p-5 text-sm text-slate-400">
                Ni načrtovanega treninga – pošlji tedenski urnik.
              </p>
            </div>
          </Okvir>

          <Okvir naslov="Naslednja tekma" povezava={{ href: "/tekme", naslov: "Tekme" }}>
            <div id="domov-tekma" data-izbira="naslednji" className="flex-1">
              {prihodnje.map((k) => (
                <div key={k.datum + k.ura} data-datum={k.datum} hidden={k.datum !== naslTekma} className="h-full">
                  <TekmaKartica tekma={k} />
                </div>
              ))}
              <p data-prazno hidden={!!naslTekma} className="rounded-2xl border border-dashed border-slate-600 p-5 text-sm text-slate-400">
                V koledarju in programu ni prihodnje tekme – vnesi jo na strani Tekme.
              </p>
            </div>
          </Okvir>

          <Okvir naslov="Odprta opravila tedna" povezava={{ href: "/obremenitev#semafor", naslov: "Semafor" }}>
            <div
              id="domov-opravila"
              data-podatki={JSON.stringify({
                tekme: koledarTekem.filter((k) => !k.potrdi && k.datum <= danesOpravila).map((k) => ({ id: `${k.datum}-${k.ekipa}`, datum: k.datum, opis: `${k.domaci} ${k.rezultat ?? ""} ${k.gostje}`, analiza: !!k.analiza })),
                treningi: datirani.filter((t) => t.id.length === 10).map((t) => ({ datum: t.id })),
              })}
              className="flex h-full flex-col rounded-2xl border border-slate-600 bg-slate-900/70 p-4"
            >
              <p className="text-xs font-semibold text-slate-300">Odprto: <span data-stevilo="" className="text-base font-extrabold text-white">…</span></p>
              <a data-lnk="zapis" href="/tekme#hitri-zapis" hidden>hitri zapis</a>
              <a data-lnk="obremenitev" href="/obremenitev" hidden>obremenitev</a>
              <a data-lnk="semafor" href="/obremenitev#semafor" hidden>semafor</a>
              <ul data-seznam="" className="mt-2 space-y-2 text-sm">
                <li className="text-slate-400">Nalagam …</li>
              </ul>
            </div>
          </Okvir>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <Link href="/obremenitev" className="rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500">+ Vnesi trening</Link>
          <Link href="/tekme" className="rounded-xl border border-slate-600 px-4 py-2 font-semibold hover:border-cyan-400">+ Vnesi tekmo</Link>
          <Link href="/nov-trening" className="rounded-xl border border-slate-600 px-4 py-2 font-semibold hover:border-cyan-400">+ Nov trening</Link>
          <Link href="/gradivo#vsi-pdf" className="rounded-xl border border-slate-600 px-4 py-2 font-semibold hover:border-cyan-400">📄 Vsi PDF-ji</Link>
        </div>

        <section id="novo" className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/50 p-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Zadnje novosti · {POSODOBLJENO}</h2>
          <ul className="mt-2 space-y-1.5">
            {NOVOSTI.slice(0, 3).map((n) => (
              <li key={n.href + n.naslov}>
                <Link href={n.href} className="block rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2 hover:border-amber-400">
                  <span className="block text-xs text-slate-400">{n.kje}</span>
                  <span className="line-clamp-2 text-sm text-slate-100">{n.naslov}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <details id="vsa-orodja" className="mt-6 rounded-2xl border border-slate-700 bg-slate-900/40 p-4">
          <summary className="cursor-pointer text-lg font-bold">🧰 Vsa orodja in moduli</summary>
        <div className="u15-section-head">
          <h2>4 glavna področja</h2>
          <span>Vse ključno na en klik</span>
        </div>
        <div className="u15-core-grid">
          {KATALOG.map((p) => (
            <article key={p.id} className="u15-core-card">
              <Link className="u15-core-top" href={p.href}>
                <span className="u15-core-icon" aria-hidden="true">{p.ikona}</span>
                <div>
                  <h3>{p.naslov}</h3>
                  <p>{p.opis}</p>
                </div>
              </Link>
              <div className="u15-core-links">
                {p.cipi.map((c) => (
                  <Link key={c.href + c.naslov} className="u15-chip" href={c.href}>{c.naslov}</Link>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="u15-section-head">
          <h2>Vsi moduli</h2>
          <span>Razvrščeni po področjih</span>
        </div>
        <div id="u15-mod-tabs" className="u15-mod-tabs" role="tablist">
          {KATALOG.map((p, i) => (
            <button key={p.id} type="button" role="tab" className={i === 0 ? "u15-mod-tab is-active" : "u15-mod-tab"} data-mod-tab={p.id}>{p.naslov}</button>
          ))}
        </div>
        {KATALOG.map((p, i) => (
          <div key={p.id} className="u15-mod-panel" data-mod-panel={p.id} hidden={i !== 0}>
            {p.postavke.map((x) => (
              <Link key={x.href + x.naslov} className="u15-drawer-link" href={x.href}>
                <strong>{x.naslov}</strong>
                <span>{x.opis}</span>
              </Link>
            ))}
          </div>
        ))}

        {tedenZdaj && (
          <section className="mt-8">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <h2 className="text-xl font-bold">
                Urnik · {tedenZdaj.od} – {tedenZdaj.do}
              </h2>
              <Link href="/urnik" className="text-sm text-blue-400 hover:underline">
                Celoten urnik →
              </Link>
            </div>
            <PregledTedna teden={tedenZdaj} kompakten />
          </section>
        )}

        <details className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/40 p-4">
          <summary className="cursor-pointer text-lg font-bold">Razvojni poudarek tedna</summary>
          <div className="mb-3 mt-2 flex flex-wrap items-end justify-between gap-2">
            <Link href="/prioritete" className="text-sm text-blue-400 hover:underline">
              Prioritete →
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {razvojniPoudarek.map((r, i) => (
              <Link key={r.modul} href={`/moduli#${r.modul}`} className="block rounded-2xl border border-slate-700 bg-slate-900 p-5 hover:border-blue-500">
                <span className="text-xs font-semibold text-amber-300">POUDAREK {i + 1} · {i === 0 ? "torek" : "sreda"}</span>
                <span className="mt-1 block text-lg font-semibold">{r.naslov}</span>
                <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm text-slate-300">
                  {r.tocke.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </details>        </details>

        <ZaganjalnikSkripte koda={skriptaDanes + skriptaShramba + skriptaRocneTekme + skriptaSemafor + skriptaOpravila} />
      </main>
    </>
  );
}
