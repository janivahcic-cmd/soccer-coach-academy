import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import VajaKartica from "../components/VajaKartica";
import TakticniDiagram from "../components/TakticniDiagram";
import { IME_STRANI } from "@/lib/sistem";
import { principiPoKodi } from "@/lib/game-model";
import {
  RB_BLOK, RB_KAZALNIKI, RB_NACELA, RB_OCENJEVANJE, RB_POGOJI, RB_POZICIJE, RB_TRENING, RB_TRENING_VAJE, RB_VPRASANJE, RB_VSE_VAJE,
} from "@/lib/razvojna-baza";

export const metadata: Metadata = {
  title: `Baza vaj po pozicijah – ${IME_STRANI}`,
  description: "Razvojni model U-15: baza vaj po pozicijah, trening Skeniranje in odločanje, 4-tedenski blok",
};

const blok = "rounded-2xl border border-slate-700 bg-slate-900/40 p-4";
const nb = "text-xs font-bold uppercase tracking-[0.16em] text-sky-300";

export default function RazvojnaBazaPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <header id="rb-vrh">
          <h1 className="text-3xl font-black tracking-tight">Razvojni model U-15 – baza vaj po pozicijah</h1>
          <p className="mt-2 text-slate-300">
            {RB_POGOJI.igralci} igralcev · igrišče {RB_POGOJI.igrisce} · {RB_POGOJI.trajanje} · {RB_VSE_VAJE.length} vaj za 6 pozicij · trening »Skeniranje in odločanje« · 4-tedenski blok
          </p>
        </header>

        <nav className="sticky top-0 z-10 mt-5 flex flex-wrap gap-2 bg-slate-950/90 py-2 text-sm backdrop-blur">
          <a href="#rb-model" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400">Model</a>
          <a href="#rb-blok" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400">4-tedenski blok</a>
          <a href="#rb-skeniranje" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400">Trening Skeniranje</a>
          {RB_POZICIJE.map((p) => (
            <a key={p.id} href={`#rb-${p.id}`} className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400"><b className="text-sky-300">{p.kratica}</b> {p.pozicija}</a>
          ))}
          <a href="#rb-profil" className="rounded-lg border border-slate-700 px-3 py-1 hover:border-sky-400">Profil igralca</a>
        </nav>

        <section id="rb-model" className={`mt-6 scroll-mt-16 ${blok}`}>
          <h2 className={nb}>Razvojni model – pet stebrov</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {RB_NACELA.map((n, i) => (
              <div key={n.naslov} className="rounded-xl border border-slate-700 bg-slate-950/60 p-3">
                <p className="font-bold text-amber-300">{i + 1}. {n.naslov}</p>
                <p className="mt-1 text-xs text-slate-300">{n.opis}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-slate-700 p-3 text-sm">
              <p className="font-semibold">Organizacija ({RB_POGOJI.igralci} igralcev, {RB_POGOJI.igrisce})</p>
              <p className="mt-1 text-slate-300">Skupine: {RB_POGOJI.skupine.map((s) => `${s.ime} (${s.st})`).join(" · ")}</p>
              <p className="mt-1 text-slate-300">{RB_POGOJI.povrsina}</p>
              <p className="mt-1 text-slate-400">{RB_POGOJI.nacelo}</p>
            </div>
            <div className="rounded-xl border border-amber-700/60 bg-amber-950/20 p-3 text-sm">
              <p className="font-semibold text-amber-300">Kontrolno vprašanje pri vsaki vaji</p>
              <p className="mt-1 text-slate-200">{RB_VPRASANJE}</p>
            </div>
          </div>
        </section>

        <section id="rb-blok" className={`mt-6 scroll-mt-16 ${blok}`}>
          <h2 className={nb}>4-tedenski razvojni blok – gradnja napada, igra med linijami, reakcija po izgubi</h2>
          <p className="mt-1 text-xs text-slate-400">3 treningi na teden (90 min) + tekma. Vsak trening se poveže z vajami v aplikaciji.</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {RB_BLOK.map((t) => (
              <div key={t.teden} className="rounded-xl border border-slate-700 bg-slate-950/60 p-3">
                <p className="font-bold">Teden {t.teden} · <span className="text-sky-300">{t.tema}</span></p>
                <p className="mt-0.5 text-xs text-amber-200">{t.poudarek}</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {t.treningi.map((x) => (
                    <li key={x.naslov}>
                      <Link href={x.href} className="font-semibold text-blue-300 hover:underline">{x.naslov}</Link>
                      <span className="text-slate-300"> – {x.vsebina}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="rb-skeniranje" className="mt-10 scroll-mt-16">
          <h2 className="text-2xl font-black">Trening: {RB_TRENING.naslov}</h2>
          <p className="mt-1 text-sm text-slate-400">U-15 · 90 min · {RB_POGOJI.igralci} igralcev · 4 postaje</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <div className={blok}><p className={nb}>Cilj</p><p className="mt-1 text-sm">{RB_TRENING.cilj}</p></div>
            <div className={blok}>
              <p className={nb}>Učni rezultati</p>
              <ul className="mt-1 list-disc pl-5 text-sm">{RB_TRENING.rezultati.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            <div className={blok}><p className={nb}>Merjenje</p><p className="mt-1 text-sm">{RB_TRENING.meritev}</p></div>
          </div>
          <ol className="mt-4 grid gap-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {RB_TRENING_VAJE.map((v) => <li key={v.st} className="rounded-lg bg-slate-900 px-3 py-1.5"><b className="text-sky-300">{v.zacetek}–{v.konec} min</b> · {v.naslov}</li>)}
          </ol>
          {RB_TRENING_VAJE.map((v) => (
            <div key={v.st} id={`rb-skeniranje-vaja-${v.st}`} className="scroll-mt-16">
              <VajaKartica v={v} predpona={`rbs${v.st}`} />
            </div>
          ))}
        </section>

        {RB_POZICIJE.map((p) => (
          <section key={p.id} id={`rb-${p.id}`} className="mt-12 scroll-mt-16">
            <h2 className="text-2xl font-black"><span className="text-sky-300">{p.kratica}</span> · {p.pozicija}</h2>
            <p className="mt-1 text-sm text-slate-300"><b>Fokus:</b> {p.fokus}</p>
            <p className="mt-1 text-sm text-slate-300"><b>Individualni cilji (izberi enega za 4–6 tednov):</b> {p.cilji.join(" · ")}</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {p.vaje.map((v) => (
                <article key={v.id} id={`rb-${v.id}`} className="scroll-mt-16 rounded-2xl border border-slate-700 bg-slate-950/60 p-4">
                  <h3 className="text-lg font-bold"><span className="text-sky-300">{v.id}</span> {v.naslov}</h3>
                  <p className="mt-1 text-xs text-slate-400">{v.organizacija} · {v.doza}</p>
                  <div className="mt-3"><TakticniDiagram d={v.diagram} id={`rbd-${v.id}`} /></div>
                  <ol className="mt-3 list-decimal space-y-0.5 pl-5 text-sm">{v.potek.map((x) => <li key={x}>{x}</li>)}</ol>
                  <p className="mt-2 text-sm text-amber-200"><b>Poudarki:</b> {v.poudarki.join(" · ")}</p>
                  <div className="mt-2 grid gap-1 text-xs text-slate-300 sm:grid-cols-2">
                    <p><b className="text-emerald-300">Individualni cilj:</b> {v.cilj}</p>
                    <p><b className="text-emerald-300">Merilo:</b> {v.merilo}</p>
                    <p><b className="text-slate-100">Progresija ↑</b> {v.progresija}</p>
                    <p><b className="text-slate-100">Regresija ↓</b> {v.regresija}</p>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">Principi: {v.principi.map((k) => `${k} ${principiPoKodi[k]?.naslov ?? ""}`.trim()).join(" · ")}</p>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section id="rb-profil" className={`mt-12 scroll-mt-16 ${blok}`}>
          <h2 className={nb}>Razvojni profil igralca – 9 kazalnikov</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {RB_KAZALNIKI.map(([k, o]) => (
              <div key={k} className="rounded-lg border border-slate-700 p-2 text-sm"><b>{k}</b><span className="block text-xs text-slate-400">{o}</span></div>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-300"><b>Ocenjevanje:</b> {RB_OCENJEVANJE.join(" → ")}. Oceno gradimo na več igralnih situacijah, nikoli na enem treningu.</p>
          <p className="mt-2 text-sm">
            Zapis opažanj in naloge: <Link href="/razvoj#rz-naloge" className="text-blue-300 hover:underline">Razvoj igralcev → razvojne naloge</Link> ·{" "}
            <Link href="/razvoj#rz-pozicije" className="text-blue-300 hover:underline">profili pozicij</Link> ·{" "}
            <Link href="/video" className="text-blue-300 hover:underline">Video studio</Link>
          </p>
        </section>
      </main>
    </>
  );
}
