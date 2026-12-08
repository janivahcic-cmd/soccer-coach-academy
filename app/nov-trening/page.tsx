import type { Metadata } from "next";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { skriptaShramba } from "../components/shramba";
import { IME_STRANI, VERZIJA, protokol83 } from "@/lib/sistem";
import { treningi, DELI_TRENINGA } from "@/lib/treningi";
import { fazeIgre } from "@/lib/game-model";
import { glavniProblem } from "@/lib/protokol83";
import { skriptaNovTrening } from "./skripta";

export const metadata: Metadata = { title: `Nov trening ${VERZIJA} – ${IME_STRANI}` };

function zacetniSeznam(): string {
  const pot = join(process.cwd(), "podatki", "ekipe.json");
  return existsSync(pot) ? JSON.stringify(JSON.parse(readFileSync(pot, "utf8"))) : '{"verzija":"","igralci":[]}';
}

const min = (h: string) => (h.includes(":") ? h.split(":").map(Number).reduce((a, b) => a * 60 + b) : parseInt(h, 10));

/** Predloge: vseh 35 treningov kot izhodišče za novega (brez imen). */
const predloge = treningi.map((t) => {
  const gp = glavniProblem(t);
  return {
    id: t.id,
    naslov: `${t.id} · ${t.tema.split(":")[0]}`,
    tema: t.tema,
    trajanje: t.trajanje,
    prostor: t.lokacija,
    faza: gp.faza.replace(/^Prekinitve – /, "").replace(/^./, (c) => c.toUpperCase()),
    problem: gp.problem,
    razlaga: gp.razlaga,
    izKaj: t.ucniIzidi?.kaj ?? "",
    izOdl: t.ucniIzidi?.odlocitev ?? "",
    izPrenos: t.ucniIzidi?.prenos ?? "",
    principi: [...new Set(t.vaje.filter((v) => v.del === "glavni").flatMap((v) => v.principi))],
    vaje: t.vaje.map((v) => ({
      del: v.del ?? "glavni",
      naslov: v.naslov,
      min: min(v.konec) - min(v.zacetek),
      org: [v.prostor, v.igralci].filter(Boolean).join(" · "),
      coaching: v.poudarki.slice(0, 3).join(" · "),
      a: v.abc?.A ?? "",
      b: v.abc?.B ?? "",
      c: v.abc?.C ?? "",
    })),
  };
});

const principi = fazeIgre.flatMap((f) => f.podfaze.flatMap((p) => p.principi.map((x) => ({ koda: x.koda, naslov: x.naslov }))));

const polje = "mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-slate-100";
const oznaka = "block text-xs text-slate-400";
const gumb = "rounded-lg px-4 py-2 text-sm font-semibold";

function Polje({ p, naslov, vrsta = "text", ph, vrstic }: { p: string; naslov: string; vrsta?: string; ph?: string; vrstic?: number }) {
  return (
    <label className={oznaka}>
      {naslov}
      {vrstic ? <textarea data-p={p} rows={vrstic} placeholder={ph} className={polje} /> : <input data-p={p} type={vrsta} placeholder={ph} className={polje} />}
    </label>
  );
}

function Korak({ st, children, opis }: { st: number; children: React.ReactNode; opis?: string }) {
  const k = protokol83[st - 1];
  return (
    <section className="mt-6 rounded-xl border border-slate-700 bg-slate-900 p-5 break-inside-avoid">
      <h2 className="text-lg font-semibold">
        <span className="mr-2 rounded bg-blue-600 px-2 py-0.5 text-sm">{st}</span>
        {k.korak}
      </h2>
      <p className="mt-1 text-xs text-slate-400">{opis ?? k.opis}</p>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default function NovTreningPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm uppercase tracking-widest text-blue-400">Operativni protokol {VERZIJA}</p>
        <h1 className="mt-2 text-4xl font-bold">Nov trening</h1>
        <p className="mt-2 max-w-3xl text-slate-300">
          Devet korakov od konteksta do evalvacije. Kontrola na desni sproti pokaže, kaj še manjka. Treningi se shranijo v tvojo zasebno shrambo
          (enako na vseh napravah) in so vključeni v varnostno kopijo na strani Ekipe.
        </p>
        <p data-shramba-stanje="" className="mt-2 text-sm text-slate-400 print:hidden" />

        <div id="nt-orodje" data-zacetni={zacetniSeznam()} data-predloge={JSON.stringify(predloge)} data-deli={JSON.stringify(DELI_TRENINGA)}>
          <section className="mt-6 flex flex-wrap items-end gap-3 rounded-xl border border-blue-800 bg-slate-900 p-4 print:hidden">
            <label className={oznaka}>
              Moji treningi
              <select id="nt-izbira" className={`${polje} min-w-64`} />
            </label>
            <button type="button" id="nt-nov" className={`${gumb} bg-blue-600 text-white hover:bg-blue-500`}>➕ Nov</button>
            <button type="button" id="nt-podvoji" className={`${gumb} bg-slate-700 hover:bg-slate-600`}>⧉ Podvoji</button>
            <button type="button" id="nt-brisi" className="text-sm text-red-400 hover:underline">Izbriši</button>
            <label className={`${oznaka} ml-auto`}>
              Začni iz predloge (eden od 35 treningov)
              <select id="nt-predloga" className={`${polje} min-w-72`}>
                <option value="">– izberi –</option>
                {predloge.map((p) => (
                  <option key={p.id} value={p.id}>{p.naslov}</option>
                ))}
              </select>
            </label>
          </section>

          <p id="nt-prazno" className="mt-6 text-slate-400">Klikni »Nov« ali izberi predlogo.</p>

          <div id="nt-urejanje" hidden className="mt-2 grid gap-6 lg:grid-cols-[1fr_280px]">
            <div>
              <label className={`${oznaka} mt-4`}>
                Tema treninga
                <input data-p="tema" className={`${polje} text-lg font-semibold`} placeholder="npr. Prehod napad → obramba: pravilo 5 sekund" />
              </label>

              <Korak st={1}>
                <div className="grid gap-3 sm:grid-cols-3">
                  <Polje p="datum" naslov="Datum" vrsta="date" />
                  <Polje p="ura" naslov="Začetek" vrsta="time" />
                  <label className={oznaka}>
                    Trajanje (min)
                    <input data-p="trajanje" type="number" min={30} max={150} step={5} className={polje} />
                  </label>
                  <Polje p="prostor" naslov="Prostor" ph="npr. ½ igrišča, umetna trava" />
                  <div>
                    <Polje p="igralci" naslov="Igralci (dejansko)" ph="npr. 22 + 3 vratarji" />
                    <button type="button" id="nt-prestej" className="mt-1 text-xs text-blue-400 hover:underline print:hidden">Preštej prisotne iz Ekipe</button>
                  </div>
                  <Polje p="trenerji" naslov="Trenerji" ph="kdo vodi katero skupino" />
                  <Polje p="oprema" naslov="Oprema" ph="žoge, stožci, mini goli …" />
                  <Polje p="vreme" naslov="Vreme" />
                  <label className={oznaka}>
                    Dan do tekme
                    <select data-p="md" className={polje}>
                      {["", "MD-5", "MD-4", "MD-3", "MD-2", "MD-1", "MD+1", "MD+2", "brez tekme"].map((x) => (
                        <option key={x} value={x}>{x || "–"}</option>
                      ))}
                    </select>
                  </label>
                </div>
              </Korak>

              <Korak st={2}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className={oznaka}>
                    Faza Game Modela
                    <select data-p="faza" className={polje}>
                      {["", "Organiziran napad", "Organizirana obramba", "Pozitivna tranzicija (obramba → napad)", "Negativna tranzicija (napad → obramba)", "Prekinitve"].map((x) => (
                        <option key={x} value={x}>{x || "–"}</option>
                      ))}
                    </select>
                  </label>
                  <Polje p="problem" naslov="Problem (en sam)" />
                  <Polje p="opazanje" naslov="Opažanje – kaj se je zgodilo" vrstic={3} />
                  <Polje p="dokaz" naslov="Dokaz – posnetek, kazalnik, tekma (prazno = še ni dokaza)" vrstic={3} />
                  <Polje p="razlaga" naslov="Razlaga – hipoteza, zakaj se dogaja" vrstic={2} />
                  <div>
                    <span className={oznaka}>Principi Game Modela</span>
                    <div id="nt-principi" className="mt-1 flex flex-wrap gap-1">
                      {principi.map((p) => (
                        <label key={p.koda} title={p.naslov} className="cursor-pointer rounded-full border border-slate-600 px-2 py-0.5 text-xs has-[:checked]:border-blue-400 has-[:checked]:bg-blue-900">
                          <input type="checkbox" value={p.koda} className="sr-only" />
                          {p.koda}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </Korak>

              <Korak st={3}>
                <div className="grid gap-3 md:grid-cols-3">
                  <Polje p="izKaj" naslov="1 · KAJ se igralec nauči" vrstic={3} />
                  <Polje p="izOdl" naslov="2 · Katero ODLOČITEV izboljša" vrstic={3} />
                  <Polje p="izPrenos" naslov="3 · KAKO preverimo prenos v tekmo" vrstic={3} />
                </div>
              </Korak>

              <Korak st={4} opis={`${protokol83[3].opis} Koraka 6 (coaching) in 7 (A/B/C) vpiši pri vsaki vaji.`}>
                <div id="nt-vaje" />
                <button type="button" id="nt-dodaj" className="mt-2 text-sm text-blue-400 hover:underline print:hidden">➕ Dodaj vajo</button>
                <p id="nt-cas" className="mt-2 text-sm" />
              </Korak>

              <Korak st={5}>
                <Polje p="odvecni" naslov="Odvečni ali manjkajoči igralci, rezervna različica" vrstic={2} ph="npr. +2 → joker; −4 → 3v3 namesto 4v4" />
              </Korak>

              <Korak st={8}>
                <div className="grid gap-3 sm:grid-cols-3">
                  <label className={oznaka}>
                    Predvidena intenzivnost
                    <select data-p="intenzivnost" className={polje}>
                      {["", "nizka", "srednja", "visoka"].map((x) => (
                        <option key={x} value={x}>{x || "–"}</option>
                      ))}
                    </select>
                  </label>
                  <Polje p="srpe" naslov="Predviden RPE (1–10)" vrsta="number" />
                  <Polje p="dobrobit" naslov="Dobrobit, rast, bolečine – brez imen" ph="npr. 2 igralca v hitri rasti: manj skokov" />
                </div>
              </Korak>

              <Korak st={9}>
                <div className="grid gap-3 md:grid-cols-3">
                  {[1, 2, 3].map((i) => (
                    <label key={i} className={oznaka}>
                      Učni izid {i}
                      <select data-p={`evIzid${i}`} className={polje}>
                        {["", "doseženo", "delno", "ne"].map((x) => (
                          <option key={x} value={x}>{x || "–"}</option>
                        ))}
                      </select>
                    </label>
                  ))}
                  <Polje p="evOrg" naslov="Organizacija" vrstic={2} />
                  <Polje p="evAktivni" naslov="Aktivni čas in čakanje" vrstic={2} />
                  <Polje p="evOdlocitve" naslov="Število odločitev v glavni igri" vrstic={2} />
                  <Polje p="evVedenje" naslov="Opaženo vedenje (konkretno)" vrstic={2} />
                  <Polje p="evPrilagoditev" naslov="Prilagoditev naslednjega treninga" vrstic={2} />
                </div>
              </Korak>

              <div className="mt-6 flex flex-wrap gap-3 print:hidden">
                <button type="button" id="nt-kopiraj" className={`${gumb} bg-slate-700 hover:bg-slate-600`}>📋 Kopiraj kot besedilo</button>
                <button type="button" id="nt-natisni" className={`${gumb} bg-slate-700 hover:bg-slate-600`}>🖨 Natisni / PDF</button>
                <span id="nt-sporocilo" className="self-center text-sm text-green-300" />
              </div>
            </div>

            <aside className="print:hidden">
              <div className="sticky top-4 rounded-xl border border-green-800 bg-green-950/20 p-4">
                <h2 className="font-semibold text-green-300">Kontrola {VERZIJA}</h2>
                <ul id="nt-kontrola" className="mt-2 space-y-1 text-sm" />
                <p className="mt-3 text-xs text-slate-400">Brez imen igralcev v besedilu treninga. Številčni cilji šele po izhodiščni meritvi.</p>
              </div>
            </aside>
          </div>
        </div>
        <ZaganjalnikSkripte koda={skriptaShramba + skriptaNovTrening} />
      </main>
    </>
  );
}
