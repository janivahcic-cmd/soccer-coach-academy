import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "@/app/components/ZaganjalnikSkripte";
import { skriptaShramba } from "@/app/components/shramba";
import { skriptaRazvoj } from "./skripta";
import { skriptaRazvojZapisi } from "./zapisi";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { IME_STRANI, VERZIJA, razvojnaPodrocja, elementiOcene } from "@/lib/sistem";
import { treningi } from "@/lib/treningi";
import { kazalniki } from "@/lib/vrednotenje";
import { EKIPE_TEKME } from "@/lib/ekipe";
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
        <p className="text-sm uppercase tracking-widest text-blue-400">MASTER PROMPT {VERZIJA} · razvoj igralca 14–15 let</p>
        <h1 className="mt-2 text-4xl font-bold">Razvoj igralcev</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Vsak trening gledamo tudi skozi oči posameznika: katera razvojna področja gradi, kateri izziv dobi igralec, kaj trener opazuje za
          razvojni načrt (IDP) in kje igralci odločajo sami. Analize tekem se samodejno prevedejo v predloge za naslednje treninge.
        </p>
        <p data-shramba-stanje="" className="mt-2 text-sm text-slate-400 print:hidden" />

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

          <section className="mt-10">
            <h2 className="text-2xl font-semibold">2 · Razvojni signali posameznikov</h2>
            <p className="mt-1 text-sm text-slate-400">Iz minut in ocen na tekmah: kdo potrebuje razvojne minute, pogovor ali višji izziv.</p>
            <div id="rz-igralci" className="mt-3 text-sm text-slate-400">Nalagam …</div>
          </section>
        </div>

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
            <div className="flex gap-3 md:col-span-3">
              <button id="rz-z-shrani" type="submit" className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-500">Shrani zapis</button>
              <button id="rz-z-preklici" type="button" className="text-sm text-slate-400 hover:underline">Počisti</button>
            </div>
          </form>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <select id="rz-z-filter" aria-label="Filter" className="rounded-lg border border-slate-600 bg-slate-950 px-2 py-1 text-sm text-slate-100" />
            <span id="rz-z-povzetek" className="text-sm text-slate-400" />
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

        <ZaganjalnikSkripte koda={skriptaShramba + skriptaRazvoj + skriptaRazvojZapisi} />
      </main>
    </>
  );
}
