import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "@/app/components/ZaganjalnikSkripte";
import { skriptaShramba } from "@/app/components/shramba";
import { skriptaRazvoj, skriptaRazvojAnalize } from "./skripta";
import { skriptaRazvojZapisi } from "./zapisi";
import ProgramRazvoja, { skriptaProfil } from "./ProgramRazvoja";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { IME_STRANI, VERZIJA, razvojnaPodrocja, elementiOcene } from "@/lib/sistem";
import { treningi } from "@/lib/treningi";
import { kazalniki } from "@/lib/vrednotenje";
import { EKIPE_TEKME } from "@/lib/ekipe";
import * as T from "@/lib/temelj-razvoja";
import * as RN from "@/lib/razvojne-naloge";
import * as POZ from "@/lib/profili-pozicij";
import IkonaLastnosti from "../components/IkonaLastnosti";
import { PODROCJA, razvojTreningov, trendi, pravilaAnalize, signaliIgralcev, type KodaPodrocja } from "@/lib/razvoj";

export const metadata: Metadata = { title: `Razvoj igralcev – ${IME_STRANI}` };

const kratkiDatum = (id: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(id)) return id.replace(/^predloga-/, "predloga: ").replace(/-/g, " ");
  const [, m, d] = id.split("-").map(Number);
  return `${d}. ${m}.`;
};

const BARVA: Record<number, string> = {
  0: "bg-slate-900 text-slate-700",
  1: "bg-blue-950 text-blue-300",
  2: "bg-blue-800 text-blue-100",
  3: "bg-blue-500 text-white font-bold",
};

const BARVA_DOKAZOV = { močni: "border-green-600 text-green-300", zmerni: "border-amber-600 text-amber-300", nastajajoči: "border-slate-500 text-slate-300" };

function zacetniSeznam(): string {
  const pot = join(process.cwd(), "podatki", "ekipe.json");
  return existsSync(pot) ? JSON.stringify(JSON.parse(readFileSync(pot, "utf8"))) : '{"verzija":"","igralci":[]}';
}

const polje = "mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-slate-100";
const oz = "block text-xs text-slate-400";

export default function RazvojPage() {
  const sklopi = [...new Set(treningi.map((t) => t.sklop ?? "Ostalo"))];
  const vsota = (ids: string[], k: KodaPodrocja) => ids.reduce((s, id) => s + (razvojTreningov[id]?.fokus[k] ?? 0), 0);
  const vsiIds = treningi.map((t) => t.id);
  const skupaj = PODROCJA.map((p) => ({ ...p, s: vsota(vsiIds, p.koda) }));
  const najvec = Math.max(...skupaj.map((p) => p.s));
  const sibka = skupaj.filter((p) => p.s < najvec * 0.5);
  const uporabaTrenda = (id: string) => treningi.filter((t) => razvojTreningov[t.id]?.trendi.includes(id));

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm uppercase tracking-widest text-blue-400">razvoj igralca 14–15 let · temelj: teorija treniranja</p>
        <h1 className="mt-2 text-4xl font-bold">Razvoj igralcev</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Vsak trening gledamo tudi skozi oči posameznika: katera razvojna področja gradi, kateri izziv dobi igralec, kaj trener opazuje za
          razvojni načrt (IDP) in kje igralci odločajo sami. Analize tekem se samodejno prevedejo v predloge za naslednje treninge.
        </p>
        <p data-shramba-stanje="" className="mt-2 text-sm text-slate-400 print:hidden" />

        <TemeljRazvoja />

        <div
          id="rz-orodje"
          data-kazalniki={JSON.stringify(kazalniki.map(({ id, prioriteta, naslov, smer, vrsta }) => ({ id, prioriteta, naslov, smer, vrsta })))}
          data-pravila={JSON.stringify(pravilaAnalize)}
          data-treningi={JSON.stringify(treningi.map((t) => ({ id: t.id, datum: kratkiDatum(t.id) })))}
          data-signali={JSON.stringify(signaliIgralcev)}
          data-ekipe={JSON.stringify(Object.fromEntries(EKIPE_TEKME.map((e) => [e.koda, e.naziv])))}
        >
          <section className="mt-10">
            <h2 className="text-2xl font-semibold">1 · Iz analize tekme v naslednji trening</h2>
            <p className="mt-1 text-sm text-slate-400">
              Kazalniki s strani <Link href="/tekme" className="text-blue-400 hover:underline">Tekme</Link> (MATCH ANALYSIS) → pravila prilagoditve →
              konkreten vzorčni trening in naslednji termini. Zaporedje {VERZIJA}: problem → dokazi → diagnoza → prioriteta → rešitev.
            </p>
            <div id="rz-ekipno" className="mt-2 text-sm text-slate-400">Nalagam …</div>
          </section>

          <section id="rz-analize" className="mt-10 scroll-mt-20">
            <h2 className="text-2xl font-semibold">1b · Analize tekem: EVALUATE → ADAPT</h2>
            <p className="mt-1 text-sm text-slate-400">
              Iz hitrega obrazca na strani <Link href="/tekme" className="text-blue-400 hover:underline">Tekme</Link> (goli, 3 opažanja, 3 kazalniki):
              kazalniki postanejo izhodišče, ki ga primerjamo na naslednji tekmi; opažanja usmerijo poudarke naslednjih 3 treningov.
            </p>
            <div id="rz-analize-seznam" className="mt-2 text-sm text-slate-400">Nalagam …</div>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-semibold">2 · Razvojni signali posameznikov</h2>
            <p className="mt-1 text-sm text-slate-400">Iz minut in ocen na tekmah: kdo potrebuje razvojne minute, pogovor ali višji izziv.</p>
            <div id="rz-igralci" className="mt-3 text-sm text-slate-400">Nalagam …</div>
          </section>
        </div>

        <section id="rz-pozicije" className="mt-12 scroll-mt-20 rounded-xl border border-cyan-800 bg-slate-900 p-5">
          <h2 className="text-2xl font-semibold">Profili pozicij – kaj opazujemo</h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">{POZ.POZ_UVOD}</p>
          <div id="rz-plakat" className="mt-4 grid gap-px overflow-hidden rounded-xl border border-slate-700 bg-slate-700 sm:grid-cols-2 lg:grid-cols-3">
            {POZ.POZ_PROFILI.map((p, pi) => (
              <article key={p.id} className="bg-slate-950 p-4">
                <h3 className="text-2xl font-black uppercase leading-none tracking-tight text-white">{p.pozicija}</h3>
                <div className="mt-2 h-1 w-24 rounded" style={{ background: ["#16a34a", "#2563eb", "#dc2626", "#eab308", "#f97316", "#dc2626", "#16a34a"][pi % 7] }} />
                <ul className="mt-3 space-y-3">
                  {p.lastnosti.map((l, i) => (
                    <li key={l.ime} className="flex items-start gap-3">
                      <IkonaLastnosti ikona={l.ikona} barva={pi + i} />
                      <p className="text-sm leading-snug"><span className="font-bold text-white">{l.ime}:</span> <span className="text-slate-300">{l.igralcu}</span></p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-cyan-300">Za trenerja: vprašanje za opazovanje in merilo</h3>
          <div className="mt-2 grid gap-3 lg:grid-cols-2">
            {POZ.POZ_PROFILI.map((p) => (
              <details key={p.id} id={`poz-${p.id}`} className="rounded-xl border border-slate-700 bg-slate-950/50 p-4">
                <summary className="cursor-pointer font-semibold text-slate-100">
                  <span className="mr-2 rounded bg-cyan-700 px-2 py-0.5 text-xs text-white">{p.stevilke}</span>{p.pozicija}
                  <span className="ml-2 text-xs font-normal text-slate-400">{p.lastnosti.map((l) => l.ime).join(" · ")}</span>
                </summary>
                <ol className="mt-3 space-y-3 text-sm">
                  {p.lastnosti.map((l, i) => (
                    <li key={l.ime}>
                      <p className="font-semibold text-cyan-200">{i + 1}. {l.ime}</p>
                      <p className="text-slate-300">{l.vprasanje}</p>
                      <p className="text-xs text-slate-400">Merilo: {l.merilo}</p>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="text-slate-400">Vaje:</span>
                  {p.vaje.map((v) => <Link key={v.href} href={v.href} className="rounded border border-cyan-700 px-2 py-0.5 text-cyan-200 hover:bg-cyan-950/40">{v.naslov} →</Link>)}
                </p>
              </details>
            ))}
          </div>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {POZ.POZ_U15.map((x) => <li key={x}>{x}</li>)}
          </ul>
          <p className="mt-2 text-xs text-slate-400">Naloge po pozicijah v posesti in brez nje: <Link href="/game-model" className="text-cyan-300 underline">Model igre</Link>.</p>
        </section>

        <ProgramRazvoja />

        <section id="rz-zapisi" data-zacetni={zacetniSeznam()} data-podrocja={JSON.stringify(razvojnaPodrocja)} className="mt-12">
          <h2 className="text-2xl font-semibold">Razvojni zapisi posameznikov (IDP)</h2>
          <p className="mt-1 text-sm text-slate-400">
            {VERZIJA}, pogl. 14 – vsak zapis ima: {elementiOcene.join(" · ").toLowerCase()}. Opažanje ločimo od razlage; razlaga je hipoteza. Zapisi so v
            tvoji zasebni shrambi in v varnostni kopiji (Ekipe).
          </p>
          <form id="rz-z-obrazec" className="mt-4 grid gap-3 rounded-xl border border-purple-800 bg-purple-950/20 p-5 md:grid-cols-3 print:hidden">
            <label className={oz}>Igralec<select name="pid" className={polje} /></label>
            <label className={oz}>
              Področje
              <select name="podrocje" className={polje}>
                {razvojnaPodrocja.map((p) => (
                  <option key={p.koda} value={p.koda}>{p.koda} – {p.naslov}</option>
                ))}
              </select>
            </label>
            <label className={oz}>Datum ocene<input name="datum" type="date" className={polje} /></label>
            <label className={oz}>Kaj ocenjujemo (definicija)<input name="definicija" className={polje} placeholder="npr. pregled pred sprejemom v gradnji" /></label>
            <label className={oz}>Metoda<input name="metoda" className={polje} placeholder="npr. posnetek 2 tekem, štetje" /></label>
            <label className={oz}>Datum ponovne ocene<input name="ponovno" type="date" className={polje} /></label>
            <label className={`${oz} md:col-span-3`}>Opažanje / dokaz – kaj se je dejansko zgodilo (začetno stanje)<textarea name="dokaz" rows={2} className={polje} /></label>
            <label className={oz}>Razlaga – hipoteza<textarea name="razlaga" rows={2} className={polje} /></label>
            <label className={oz}>Razvojni cilj (kadar je smiseln)<textarea name="cilj" rows={2} className={polje} /></label>
            <label className={oz}>Priporočilo / naslednji korak<textarea name="korak" rows={2} className={polje} /></label>
            <label className={oz}>
              Stanje ob ponovni oceni
              <select name="stanje" className={polje}>
                <option value="">odprto (še ni ponovne ocene)</option>
                <option value="napreduje">napreduje</option>
                <option value="brez sprememb">brez sprememb</option>
                <option value="nazaduje">nazaduje</option>
                <option value="cilj dosežen">cilj dosežen</option>
              </select>
            </label>
            <label className={`${oz} md:col-span-2`}>Rezultat ponovne ocene (isto merilo kot na začetku)<textarea name="rezultat" rows={2} className={polje} placeholder="npr. 6/10 sprejemov s pogledom (prej 3/10)" /></label>
            <div className="flex gap-3 md:col-span-3">
              <button id="rz-z-shrani" type="submit" className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500">Shrani zapis</button>
              <button id="rz-z-preklici" type="button" className="text-sm text-slate-400 hover:underline">Počisti</button>
            </div>
          </form>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <select id="rz-z-filter" aria-label="Filter" className="rounded-lg border border-slate-600 bg-slate-950 px-2 py-1 text-sm text-slate-100" />
            <span id="rz-z-povzetek" className="text-sm text-slate-400" />
            <button id="rz-z-txt" type="button" className="rounded-lg border border-slate-600 px-3 py-1 text-sm hover:border-purple-500 print:hidden">Izvozi pregled (TXT)</button>
          </div>
          <div id="rz-z-seznam" className="mt-3 grid gap-3 md:grid-cols-2 text-sm text-slate-400">Nalagam …</div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">3 · Razvojna pokritost treningov</h2>
          <p className="mt-1 text-sm text-slate-400">1 = prisotno · 2 = pomembno · 3 = glavni fokus. Klik na datum odpre trening.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-center text-sm">
              <thead className="text-xs text-slate-400">
                <tr>
                  <th className="py-2 pr-3 text-left">Trening</th>
                  {PODROCJA.map((p) => (
                    <th key={p.koda} className="px-1 py-2" title={p.naslov}>{p.naslov}</th>
                  ))}
                  <th className="py-2 pl-3 text-left">Izziv dneva</th>
                </tr>
              </thead>
              <tbody>
                {sklopi.map((s) => {
                  const ts = treningi.filter((t) => (t.sklop ?? "Ostalo") === s);
                  return [
                    <tr key={s} className="border-t border-slate-700">
                      <td colSpan={8} className="pt-4 pb-1 text-left text-xs font-semibold uppercase tracking-wide text-blue-300">
                        {s} · skupaj {PODROCJA.map((p) => `${p.kratko} ${vsota(ts.map((t) => t.id), p.koda)}`).join(" · ")}
                      </td>
                    </tr>,
                    ...ts.map((t) => {
                      const r = razvojTreningov[t.id];
                      return (
                        <tr key={t.id} className="border-t border-slate-800">
                          <td className="py-1 pr-3 text-left">
                            <Link href={`/treningi/${t.id}`} className="text-blue-400 hover:underline">{kratkiDatum(t.id)}</Link>
                          </td>
                          {PODROCJA.map((p) => {
                            const v = r?.fokus[p.koda] ?? 0;
                            return (
                              <td key={p.koda} className="px-1 py-1">
                                <span className={`inline-block w-8 rounded py-0.5 ${BARVA[v]}`}>{v || "·"}</span>
                              </td>
                            );
                          })}
                          <td className="py-1 pl-3 text-left text-slate-300">{r?.izziv}</td>
                        </tr>
                      );
                    }),
                  ];
                })}
              </tbody>
            </table>
          </div>
          {sibka.length > 0 && (
            <p className="mt-4 rounded-xl border border-amber-700 bg-amber-950/30 p-4 text-sm text-amber-100">
              ⚠️ Najmanj zastopano: <strong>{sibka.map((p) => p.naslov).join(", ")}</strong>. Pri 14–15 letih so psihosocialne veščine enako
              pomembne kot taktika – zato ima vsak trening <em>izziv dneva</em> in <em>glas igralca</em>, ki ju štejemo kot vadbo teh področij, ne kot
              dodatek.
            </p>
          )}
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">4 · Sodobni trendi razvoja igralcev 14–15 let</h2>
          <p className="mt-1 text-sm text-slate-400">
            Vsak trend ima raven dokazov (dokaz ≠ domneva) in konkretno uporabo pri nas. Trendi so zapisani pri treningih, ki jih uporabljajo.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {trendi.map((tr) => {
              const upor = uporabaTrenda(tr.id);
              return (
                <article key={tr.id} id={`trend-${tr.id}`} className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold">{tr.naslov}</h3>
                    <span className={`shrink-0 rounded-full border px-2 py-0.5 text-xs ${BARVA_DOKAZOV[tr.dokazi]}`}>dokazi: {tr.dokazi}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{tr.zakaj}</p>
                  <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm text-slate-200">
                    {tr.pri_nas.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  {tr.pozor && <p className="mt-2 text-xs text-amber-300">Pozor: {tr.pozor}</p>}
                  {upor.length > 0 && (
                    <p className="mt-2 text-xs text-slate-400">
                      V treningih:{" "}
                      {upor.map((t, i) => (
                        <span key={t.id}>
                          {i > 0 && ", "}
                          <Link href={`/treningi/${t.id}`} className="text-blue-400 hover:underline">{kratkiDatum(t.id)}</Link>
                        </span>
                      ))}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="rz-naloge" className="mt-12 scroll-mt-20 rounded-xl border border-purple-800 bg-slate-900 p-5">
          <h2 className="text-xl font-semibold">Ista igra, različna naloga – igralec v središču</h2>
          <p className="mt-2 text-sm text-slate-300">{RN.NACELO_NALOG}</p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-purple-300">Primer: {RN.PRIMER_NALOG.igra}</h3>
              <table className="mt-2 w-full text-left text-sm">
                <thead className="text-xs text-slate-400"><tr><th className="py-1 pr-2">Igralec</th><th className="py-1 pr-2">Naloga</th><th className="py-1">Opazujem</th></tr></thead>
                <tbody>{RN.PRIMER_NALOG.naloge.map((n) => (
                  <tr key={n.igralec} className="border-t border-slate-800 align-top"><td className="py-1 pr-2 text-slate-400">{n.igralec}</td><td className="py-1 pr-2 font-medium">{n.naloga}</td><td className="py-1 text-slate-300">{n.opazuj}</td></tr>
                ))}</tbody>
              </table>
              <h3 className="mt-4 text-sm font-semibold text-purple-300">Kako</h3>
              <dl className="mt-1 space-y-1 text-sm">{RN.KORAKI_NALOG.map(([a, b]) => <div key={a}><dt className="font-semibold text-slate-200">{a}</dt><dd className="text-slate-300">{b}</dd></div>)}</dl>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-purple-300">6-tedenski razvojni cikel – najprej samoocena</h3>
              <ol className="mt-2 space-y-2 text-sm">{RN.CIKEL_6_TEDNOV.map((c) => <li key={c.teden}><span className="font-semibold text-slate-200">{c.teden}: </span><span className="text-slate-300">{c.kaj}</span></li>)}</ol>
              <h3 className="mt-4 text-sm font-semibold text-purple-300">Vprašanja za samooceno</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-300">{RN.VPRASANJA_SAMOOCENE.map((x) => <li key={x}>{x}</li>)}</ul>
              <h3 className="mt-4 text-sm font-semibold text-purple-300">Opombe</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-300">{RN.OPOMBE_NALOG.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="mt-12 rounded-xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="text-xl font-semibold">Pravila: analiza tekme → trening</h2>
          <table className="mt-3 w-full text-left text-sm">
            <thead className="text-xs text-slate-400">
              <tr>
                <th className="py-2 pr-3">Kazalnik</th>
                <th className="py-2 pr-3">Sproži</th>
                <th className="py-2 pr-3">Prilagoditev ekipe</th>
                <th className="py-2">Razvoj posameznika</th>
              </tr>
            </thead>
            <tbody>
              {pravilaAnalize.map((p) => {
                const k = kazalniki.find((x) => x.id === p.kazalnik);
                return (
                  <tr key={p.kazalnik} className="border-t border-slate-800 align-top">
                    <td className="py-2 pr-3 font-medium">{k?.naslov}</td>
                    <td className="py-2 pr-3 text-slate-300">{p.sprozi === "slabse" ? "slabše kot prejšnja tekma" : `${k?.smer === "vec" ? "≤" : "≥"} ${p.prag}${p.kazalnik === "podaje-pritisk" ? " %" : ""}`}</td>
                    <td className="py-2 pr-3 text-slate-200">
                      {p.prilagoditev} <Link href={`/treningi/${p.vzorec}`} className="text-blue-400 hover:underline">(vzorec {kratkiDatum(p.vzorec)})</Link>
                    </td>
                    <td className="py-2 text-green-200">{p.razvoj}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <ZaganjalnikSkripte koda={skriptaShramba + skriptaRazvoj + skriptaRazvojZapisi + skriptaProfil + skriptaRazvojAnalize} />
      </main>
    </>
  );
}

function Kartica({ naslov, children }: { naslov: string; children: React.ReactNode }) {
  return (
    <details className="group mt-3 rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
      <summary className="flex cursor-pointer items-center gap-2 font-semibold text-slate-100">
        <span className="text-slate-500 transition group-open:rotate-90">▸</span>
        {naslov}
      </summary>
      <div className="mt-3 text-sm text-slate-300">{children}</div>
    </details>
  );
}

function TemeljRazvoja() {
  return (
    <section id="rz-temelj" className="mt-10 rounded-2xl border border-emerald-800 bg-emerald-950/20 p-5">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">Temelj razvoja</p>
      <h2 className="mt-1 text-2xl font-semibold">Teorija treniranja → naš sistem U-15</h2>
      <p className="mt-2 max-w-3xl text-sm text-slate-300">
        Vse v aplikaciji sloni na istem krogu: ugotovimo stanje, načrtujemo, izberemo vaje, izvedemo, preverimo, analiziramo in popravimo.
        Spodaj so ključna načela, povzeta s svojimi besedami in prenesena na naš teden (MD-4 · MD-3 · MD-1 · tekma).{" "}
        <a href={T.TEMELJ_VIR} target="_blank" rel="noopener noreferrer" className="text-emerald-300 hover:underline">Celotna skripta (OneDrive) →</a>{" "}
        <Link href="/metodika#obramba-metodika" className="text-emerald-300 hover:underline">Metodika obrambe →</Link>
      </p>

      <ol className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-7">
        {T.KROG_VODENJA.map((k, i) => (
          <li key={k.korak}>
            <Link href={k.href} className="block h-full rounded-xl border border-slate-700 bg-slate-900 p-3 hover:border-emerald-500">
              <span className="block text-xs text-slate-500">{i + 1}.</span>
              <span className="block font-semibold text-emerald-200">{k.korak}</span>
              <span className="mt-1 block text-xs text-slate-400">{k.pomen}</span>
              <span className="mt-1 block text-xs text-blue-300">{k.orodje} →</span>
            </Link>
          </li>
        ))}
      </ol>

      <Kartica naslov="Dejavniki uspešnosti – kaj lahko spreminjamo">
        <div className="grid gap-3 md:grid-cols-2">
          {T.DEJAVNIKI.map((d) => (
            <div key={d.raven} className="rounded-xl border border-slate-700 p-3">
              <p className="font-semibold text-slate-100">{d.raven}</p>
              <p className="mt-1 text-xs text-slate-400">{d.kaj.join(" · ")}</p>
              <p className="mt-2">{d.vpliv}</p>
              <p className="mt-1 text-xs text-slate-400">V sistemu: {d.href ? <Link href={d.href} className="text-blue-300 hover:underline">{d.kjeVSistemu}</Link> : d.kjeVSistemu}</p>
            </div>
          ))}
        </div>
      </Kartica>

      <Kartica naslov="Začetno → vmesno → končno stanje (kdaj preverjamo)">
        <ul className="space-y-2">
          {T.STANJA.map((s) => (
            <li key={s.oznaka}><span className="font-semibold text-slate-100">{s.oznaka}</span> – {s.kdaj}. <span className="text-slate-400">{s.kaj}</span></li>
          ))}
        </ul>
      </Kartica>

      <Kartica naslov="Športna forma ni isto kot periodizacija">
        <table className="w-full text-left text-xs">
          <thead className="text-slate-400"><tr><th className="py-1 pr-3">Faza forme</th><th className="pr-3">Obdobje</th><th>Pri nas (U-15)</th></tr></thead>
          <tbody>
            {T.FORMA.map((f) => (
              <tr key={f.faza} className="border-t border-slate-800 align-top"><td className="py-1.5 pr-3 font-medium text-slate-100">{f.faza}</td><td className="pr-3">{f.obdobje}</td><td>{f.u15}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-slate-400">{T.FORMA_OPOMBA}</p>
      </Kartica>

      <Kartica naslov="Kako izbiramo vaje – 3 kriteriji in 6 načel">
        <div className="grid gap-3 md:grid-cols-3">
          {T.KRITERIJI_VAJ.map((k, i) => (
            <div key={k.naslov} className="rounded-xl border border-emerald-800/60 p-3"><p className="font-semibold text-emerald-200">{i + 1}. {k.naslov}</p><p className="mt-1">{k.opis}</p></div>
          ))}
        </div>
        <ul className="mt-3 grid gap-2 md:grid-cols-2">
          {T.NACELA.map((n) => (<li key={n.naslov}><span className="font-semibold text-slate-100">{n.naslov}:</span> {n.opis}</li>))}
        </ul>
      </Kartica>

      <Kartica naslov="Obremenitev = energija + informacija">
        <p className="font-mono text-xs text-emerald-200">{T.OBREMENITEV.formula}</p>
        <p className="mt-2">{T.OBREMENITEV.u15}</p>
        <ul className="mt-2 grid gap-1 md:grid-cols-2">
          {T.OBREMENITEV.sestavine.map((x) => (<li key={x.ime}><span className="font-semibold text-slate-100">{x.ime}</span> – {x.opis}</li>))}
        </ul>
      </Kartica>

      <Kartica naslov="Metode za energijo – kdaj katera (z nogometnimi primeri)">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="text-slate-400"><tr><th className="py-1 pr-3">Metoda</th><th className="pr-3">Intenzivnost</th><th className="pr-3">Napor</th><th className="pr-3">Odmor</th><th className="pr-3">Primer</th><th>Pri U-15</th></tr></thead>
            <tbody>
              {T.ENERGIJSKE_METODE.map((m) => (
                <tr key={m.metoda} className="border-t border-slate-800 align-top"><td className="py-1.5 pr-3 font-medium text-slate-100">{m.metoda}</td><td className="pr-3">{m.intenzivnost}</td><td className="pr-3">{m.napor}</td><td className="pr-3">{m.odmor}</td><td className="pr-3">{m.primer}</td><td>{m.u15}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Kartica>

      <Kartica naslov="Vrste treningov in kje so v našem tednu">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead className="text-slate-400"><tr><th className="py-1 pr-3">Vrsta</th><th className="pr-3">Namen</th><th className="pr-3">Metode</th><th>Kdaj pri nas</th></tr></thead>
            <tbody>
              {T.VRSTE_TRENINGOV.map((v) => (
                <tr key={v.vrsta} className="border-t border-slate-800 align-top"><td className="py-1.5 pr-3 font-medium text-slate-100">{v.vrsta}</td><td className="pr-3">{v.namen}</td><td className="pr-3">{v.metode}</td><td>{v.kdaj}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Kartica>

      <Kartica naslov="Učne metode, oblike dela in organizacija">
        <ul className="space-y-1">
          {T.UCNE_METODE.map((m) => (<li key={m.ime}><span className="font-semibold text-slate-100">{m.ime}:</span> {m.kdaj}</li>))}
        </ul>
        <p className="mt-2 text-slate-400">{T.VERBALNO}</p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div>
            <p className="font-semibold text-slate-100">Oblike dela</p>
            <ul className="mt-1 space-y-1">{T.OBLIKE_DELA.map((o) => (<li key={o.ime}><span className="text-emerald-200">{o.ime}</span> – {o.opis}</li>))}</ul>
          </div>
          <div>
            <p className="font-semibold text-slate-100">Organizacija</p>
            <ul className="mt-1 space-y-1">{T.ORGANIZACIJA.map((o) => (<li key={o.ime}><span className="text-emerald-200">{o.ime}</span> – {o.opis}</li>))}</ul>
          </div>
        </div>
      </Kartica>

      <Kartica naslov="Smeri, ki jih vgrajujemo v vsak teden">
        <ol className="list-decimal space-y-1 pl-5">{T.USMERITVE.map((u) => (<li key={u}>{u}</li>))}</ol>
      </Kartica>
    </section>
  );
}
