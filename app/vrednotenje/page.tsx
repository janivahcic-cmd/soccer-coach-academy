import type { Metadata } from "next";
import { IME_STRANI } from "@/lib/sistem";
import Link from "next/link";
import ZaganjalnikSkripte from "@/app/components/ZaganjalnikSkripte";
import Navbar from "../components/Navbar";
import { kazalniki, postopek, prilagoditve, type Kazalnik } from "@/lib/vrednotenje";
import { prioritete } from "@/lib/prioritete";
import { principiPoKodi } from "@/lib/game-model";
import { skriptaVrednotenja } from "./skripta";

export const metadata: Metadata = {
  title: `Vrednotenje tekme – ${IME_STRANI}`,
};

const gumb = "h-9 w-9 rounded-lg bg-slate-800 text-lg font-bold hover:bg-slate-700 print:hidden";

function Stevec({ k, label }: { k: string; label: string }) {
  return (
    <div data-stej={k} className="flex items-center gap-2">
      <span className="w-16 text-xs text-slate-400">{label}</span>
      <button type="button" data-minus className={gumb} aria-label={`${label} minus`}>−</button>
      <output className="w-8 text-center font-mono text-lg">0</output>
      <button type="button" data-plus className={gumb} aria-label={`${label} plus`}>+</button>
    </div>
  );
}

function Vnos({ k }: { k: Kazalnik }) {
  if (k.vrsta === "ocena") {
    return (
      <div className="flex flex-wrap gap-4">
        {[1, 2].map((p) => (
          <label key={p} className="flex items-center gap-2 text-xs text-slate-400">
            {p}. polčas
            <select data-ocena={`${k.id}:${p}`} className="rounded-lg border border-slate-600 bg-slate-950 px-2 py-1 text-base text-slate-100">
              <option value="">–</option>
              {[1, 2, 3, 4, 5].map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
    );
  }
  if (k.id === "podaje-pritisk") {
    return (
      <div className="grid gap-2 sm:grid-cols-2">
        <Stevec k={`${k.id}:u:1`} label="✔ 1. polč." />
        <Stevec k={`${k.id}:u:2`} label="✔ 2. polč." />
        <Stevec k={`${k.id}:n:1`} label="✘ 1. polč." />
        <Stevec k={`${k.id}:n:2`} label="✘ 2. polč." />
      </div>
    );
  }
  return (
    <div className="flex flex-wrap gap-4">
      <Stevec k={`${k.id}:1`} label="1. polčas" />
      <Stevec k={`${k.id}:2`} label="2. polčas" />
    </div>
  );
}

const polje = "mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-slate-100";

export default function VrednotenjePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm text-slate-400">Razvojni cikel: EVALUATE → ADAPT</p>
        <h1 className="mt-2 text-4xl font-bold">Vrednotenje tekme</h1>
        <p className="mt-2 text-lg text-slate-300">
          Merljivi kazalniki razvojnih prioritet. Prva tekma zimske lige (16./17. 1.) je izhodišče, nato primerjava
          vsakih 14 dni.
        </p>

        <section className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="text-xl font-semibold">Postopek</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {postopek.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section
          id="vr-obrazec"
          data-kazalniki={JSON.stringify(kazalniki.map(({ id, prioriteta, naslov, smer, vrsta }) => ({ id, prioriteta, naslov, smer, vrsta })))}
          className="mt-10"
        >
          <h2 className="text-2xl font-semibold">Obrazec za tekmo</h2>
          <p className="mt-1 text-sm text-slate-400 print:hidden">
            Vnosi se sproti shranjujejo v tej napravi (telefon ob igrišču). Za tisk: natisni stran in štej s črtami.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-5">
            <label className="text-xs text-slate-400">
              Ekipa
              <select data-meta="ekipa" className={polje}>
                <option value="">–</option>
                <option value="A">A ekipa</option>
                <option value="B">B ekipa</option>
                <option value="C">C ekipa</option>
              </select>
            </label>
            <label className="text-xs text-slate-400">Datum<input type="date" data-meta="datum" className={polje} /></label>
            <label className="text-xs text-slate-400">Nasprotnik<input data-meta="nasprotnik" className={polje} /></label>
            <label className="text-xs text-slate-400">Rezultat<input data-meta="rezultat" placeholder="npr. 2:1" className={polje} /></label>
            <label className="text-xs text-slate-400">
              Moč nasprotnika
              <select data-meta="moc" className={polje}>
                <option value="">–</option>
                <option>slabši</option>
                <option>enak</option>
                <option>močnejši</option>
              </select>
            </label>
          </div>

          {prioritete.map((p) => (
            <div key={p.rang} className="mt-6">
              <h3 className="text-lg font-semibold text-blue-300">Prioriteta {p.rang}: {p.naslov}</h3>
              <div className="mt-3 space-y-3">
                {kazalniki
                  .filter((k) => k.prioriteta === p.rang)
                  .map((k) => (
                    <article key={k.id} className="break-inside-avoid rounded-xl border border-slate-700 bg-slate-950/60 p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-semibold">
                          {k.naslov}{" "}
                          <span className="text-xs font-normal text-slate-400">({k.smer === "vec" ? "več je bolje" : "manj je bolje"})</span>
                        </h4>
                        <span className="text-sm">
                          Skupaj: <strong id={`vr-sk-${k.id}`} className="font-mono">–</strong>
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-400">
                        {k.kako}{" "}
                        {k.principi.map((c) => (
                          <Link key={c} href={`/game-model#${c}`} className="ml-1 text-xs text-blue-400 hover:underline" title={principiPoKodi[c]?.naslov}>
                            {c}
                          </Link>
                        ))}
                      </p>
                      <div className="mt-3">
                        <Vnos k={k} />
                      </div>
                    </article>
                  ))}
              </div>
            </div>
          ))}

          <label className="mt-6 block text-xs text-slate-400">
            Opombe (kaj je izstopalo, posnetek, poškodbe)
            <textarea data-meta="opombe" rows={3} className={polje} />
          </label>

          <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
            <button type="button" id="vr-shrani" className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-500">💾 Shrani tekmo</button>
            <button type="button" id="vr-kopiraj" className="rounded-lg bg-slate-700 px-4 py-2 font-semibold hover:bg-slate-600">📋 Kopiraj povzetek</button>
            <button type="button" id="vr-nova" className="rounded-lg border border-slate-600 px-4 py-2 hover:bg-slate-800">Nova tekma</button>
            <span id="vr-sporocilo" className="text-sm text-green-300" />
          </div>
          <textarea id="vr-izpis" hidden readOnly rows={10} className={`${polje} mt-3 font-mono text-sm`} />

          <h2 className="mt-12 text-2xl font-semibold">Zgodovina in trend</h2>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <p className="text-sm text-slate-400">▲▼ glede na prejšnjo tekmo iste ekipe; zelena = izboljšanje.</p>
            <label className="text-xs text-slate-400">
              Prikaži{" "}
              <select id="vr-filter" className="ml-1 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1 text-sm text-slate-100">
                <option value="">vse ekipe</option>
                <option value="A">A ekipa</option>
                <option value="B">B ekipa</option>
                <option value="C">C ekipa</option>
              </select>
            </label>
          </div>
          <div id="vr-zgodovina" className="mt-3" />
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Prilagoditev (ADAPT) – kaj spremenimo naslednji teden</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {prilagoditve.map((p) => (
              <article key={p.ce} className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm">
                <p className="font-semibold">Če: {p.ce}</p>
                <p className="mt-1 text-slate-300">→ {p.potem}</p>
              </article>
            ))}
          </div>
        </section>
        <ZaganjalnikSkripte koda={skriptaVrednotenja} />
      </main>
    </>
  );
}
