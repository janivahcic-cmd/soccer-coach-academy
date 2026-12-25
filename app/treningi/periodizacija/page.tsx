import type { Metadata } from "next";
import Link from "next/link";
import { IME_STRANI } from "@/lib/sistem";
import Navbar from "../../components/Navbar";
import { OBDOBJA, BREZ_DATUMA, SKUPAJ, kratko } from "@/lib/periodizacija";
import { testi, progresijaMoci, progresijaHitrosti, progresijaVzdrzljivosti, tedni as tedniPriprav } from "@/lib/priprave";
import { SPLOSNO_POMLAD } from "@/lib/sezona-pomlad";
import { PRO_STANDARD } from "@/lib/pro-pomlad";
import { PRO_TEDNI } from "@/lib/treningi-pomlad";
import { SKLOPI, treningiSklopa, type Sklop } from "@/lib/sklopi-periodizacije";
import ZaganjalnikSkripte from "../../components/ZaganjalnikSkripte";
import { obdobjeIzId } from "@/lib/obdobja";
import { ObdobjaLegenda } from "../../components/ObdobjeOznaka";
import { OBNOVA, OBNOVA_TEDEN } from "@/lib/obnova";
import { TEKMOVALNI_TEDEN, PRILAGODITEV_TEDNA, POPRAVKI_TEDNA } from "@/lib/tekmovalni-teden";

const skriptaSidra = String.raw`
(function () {
  function odpri(id) { for (var e = document.getElementById(id); e; e = e.parentElement) if (e.tagName === "DETAILS") e.open = true; }
  document.querySelectorAll('a[href^="#sklop-"], a[href^="#per-"]').forEach(function (a) {
    if (a.dataset.odpri) return; a.dataset.odpri = "1";
    a.addEventListener("click", function () { odpri(a.getAttribute("href").slice(1)); });
  });
  var h = location.hash.slice(1), t = h && document.getElementById(h);
  if (t) { for (var e = t; e; e = e.parentElement) if (e.tagName === "DETAILS") e.open = true; t.scrollIntoView(); }
})();
`;

export const metadata: Metadata = {
  title: `Treningi po periodizaciji – ${IME_STRANI}`,
};

const BARVE: Record<string, { rob: string; tekst: string; bar: string }> = {
  emerald: { rob: "border-emerald-700/60", tekst: "text-emerald-300", bar: "bg-emerald-500" },
  sky: { rob: "border-sky-700/60", tekst: "text-sky-300", bar: "bg-sky-500" },
  amber: { rob: "border-amber-700/60", tekst: "text-amber-300", bar: "bg-amber-500" },
  violet: { rob: "border-violet-700/60", tekst: "text-violet-300", bar: "bg-violet-500" },
  rose: { rob: "border-rose-700/60", tekst: "text-rose-300", bar: "bg-rose-500" },
};

export default function PeriodizacijaPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Link href="/treningi" className="text-sm text-blue-400 hover:underline">← Treningi</Link>
        <h1 className="mt-2 text-3xl font-extrabold">Periodizacija – sezona 2026/27</h1>
        <p className="mt-1 text-sm text-slate-400">
          {SKUPAJ} datiranih treningov + načrt tekmovalnega dela. Dva pogleda: po <b>sklopih</b> (kondicija, tehnika, uigranost, sezona) ali <b>po času</b> (obdobja → tedni). Klikni naslov, da se odpre. <Link href="/razvoj#rz-temelj" className="text-emerald-300 hover:underline">Temelj: teorija treniranja →</Link> <Link href="/metodika#obramba-metodika" className="text-orange-300 hover:underline">Metodika obrambe →</Link> <Link href="/metodika#bocni-branilci" className="text-cyan-300 hover:underline">Bočni branilec →</Link>
        </p>
        <ObdobjaLegenda className="mt-3" />

        <section id="pravila-obnove" className="mt-6 scroll-mt-20 rounded-2xl border border-emerald-700/60 bg-emerald-950/20 p-5">
          <h2 className="text-xl font-bold text-emerald-200">Pravila obnove – koliko časa telo potrebuje</h2>
          <p className="mt-1 text-sm text-slate-300">Vrsta obremenitve določa, kdaj je igralec spet svež. Zato so dnevi tekmovalnega tedna postavljeni tako, da je vsaka obremenitev do sobote obnovljena.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {OBNOVA.map((o) => (
              <div key={o.vrsta} className={`rounded-xl border ${BARVE[o.barva].rob} bg-slate-900/70 p-3`}>
                <p className={`text-2xl font-extrabold ${BARVE[o.barva].tekst}`}>{o.cas}</p>
                <p className="text-sm font-semibold text-slate-100">{o.vrsta}</p>
                <p className="mt-1 text-xs text-slate-400">{o.primer}</p>
              </div>
            ))}
          </div>
          <ul className="mt-3 grid gap-2 md:grid-cols-2 lg:grid-cols-5">
            {OBNOVA_TEDEN.map((d) => (
              <li key={d.dan} className="rounded-xl border border-slate-700 bg-slate-950/50 p-3 text-sm">
                <p className="font-bold text-slate-100">{d.dan} <span className="font-normal text-emerald-200">· {d.ure}</span></p>
                <p className="mt-1 text-slate-300">{d.zakaj}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="sklopi" className="mt-6 scroll-mt-20 rounded-2xl border border-slate-700 bg-slate-900/40 p-5">
          <h2 className="text-xl font-bold text-slate-100">1. pogled – sklopi</h2>
          <p className="mt-1 text-sm text-slate-400">Načela, načrt po fazah in treningi po tednih z minutami sklopa.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {SKLOPI.map((k) => (
              <a key={k.id} href={`#sklop-${k.id}`} className={`rounded-xl border ${BARVE[k.barva].rob} bg-slate-900/70 p-3 hover:bg-slate-800`}>
                <span className={`text-lg font-bold ${BARVE[k.barva].tekst}`}>{k.ikona} {k.naslov}</span>
                <span className="mt-1 block text-xs text-slate-400">{k.opis}</span>
              </a>
            ))}
          </div>
        </section>
        {SKLOPI.map((k) => <SklopSekcija key={k.id} s={k} />)}

        <h2 className="mt-12 text-xl font-bold text-slate-100">2. pogled – po času</h2>
        <nav className="mt-3 flex flex-wrap gap-2 text-sm">
          {OBDOBJA.map((o) => (
            <a key={o.id} href={`#per-${o.id}`} className={`rounded-full border ${BARVE[o.barva].rob} px-3 py-1 ${BARVE[o.barva].tekst} hover:bg-slate-800`}>
              {o.naslov.replace(/^\d\.\s*/, "")}
            </a>
          ))}
          <a href="#per-predloge" className="rounded-full border border-slate-600 px-3 py-1 text-slate-300 hover:bg-slate-800">Predloge brez datuma</a>
        </nav>

        <div className="mt-6 flex h-3 overflow-hidden rounded-full" aria-hidden>
          {OBDOBJA.map((o) => {
            const dni = (Date.parse(o.do) - Date.parse(o.od)) / 864e5;
            return <div key={o.id} className={BARVE[o.barva].bar} style={{ flex: dni }} title={o.naslov} />;
          })}
        </div>

        {OBDOBJA.map((o) => {
          const b = BARVE[o.barva];
          const st = o.mezocikli.reduce((n, m) => n + m.tedni.reduce((k, t) => k + Math.max(t.treningi.length, t.nacrt?.length ?? 0), 0), 0);
          return (
            <details key={o.id} id={`per-${o.id}`} open={o.id === "zimska-liga"} className={`group mt-3 scroll-mt-20 rounded-2xl border ${b.rob} bg-slate-900/40 p-5`}>
              <summary className="flex cursor-pointer flex-wrap items-baseline gap-x-3">
                <span className={`text-xl font-bold ${b.tekst}`}><span className="inline-block transition group-open:rotate-90">▸</span> {o.naslov}</span>
                <span className="text-sm text-slate-400">{kratko(o.od)} {o.od.slice(0, 4)} – {kratko(o.do)} {o.do.slice(0, 4)} · {st} treningov</span>
              </summary>
              <p className="mt-2 text-sm text-slate-300">{o.cilj}</p>
              {o.opomba && (
                <p className="mt-1 text-xs text-slate-400">
                  {o.opomba} <Link href="/priprave/odmor" className="text-blue-400 hover:underline">Odpri odmor →</Link>
                </p>
              )}
              {o.id === "zimske-priprave" && <KontrolaPriprav />}
              {o.id === "pomlad" && <OkvirPomladi />}
              {o.mezocikli.map((m) => (
                <div key={m.naslov} className="mt-5">
                  <h3 className="font-semibold text-slate-100">{m.naslov}</h3>
                  <p className="text-sm text-slate-400">{m.cilj}</p>
                  {m.nacrti && m.nacrti.length > 0 && (
                    <details className="mt-2 text-sm">
                      <summary className="cursor-pointer text-xs text-slate-400">Tedenski načrti na Drivu ({m.nacrti.length})</summary>
                      <ul className="mt-1 space-y-0.5">
                        {m.nacrti.map((n) => (
                          <li key={n.href + n.tema}>
                            <a href={n.href} target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:underline">{n.obdobje} – {n.tema}</a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    {m.tedni.map((t) => (
                      <div key={t.ponedeljek} className="rounded-xl border border-slate-700 bg-slate-900/70 p-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-semibold text-slate-100">{t.naslov}</span>
                          {t.obremenitev !== undefined && <span className="text-xs text-slate-400">obremenitev {t.obremenitev} %</span>}
                        </div>
                        {t.obremenitev !== undefined && (
                          <div className="mt-1 h-1.5 rounded bg-slate-800"><div className={`h-1.5 rounded ${b.bar}`} style={{ width: `${t.obremenitev}%` }} /></div>
                        )}
                        {t.fokus && <p className="mt-1 text-xs text-slate-400">{t.fokus}</p>}
                        {t.tekme.length > 0 && <p className="mt-1 text-xs text-amber-200">⚽ {t.tekme.join(" · ")}</p>}
                        {t.merilo && <p className="mt-1 text-xs text-emerald-200">◎ Merilo na tekmi: {t.merilo}</p>}
                        {t.posebnost && <p className="mt-1 text-xs text-rose-200">! {t.posebnost}</p>}
                        {t.nacrt && (
                          <details className="mt-2 rounded-lg border border-slate-700/70 bg-slate-950/40 p-2">
                            <summary className="cursor-pointer text-xs font-semibold text-slate-200">{t.treningi.length ? "Okvir tedna (minute po delih)" : `Treningi tedna (${t.nacrt.length})`} – {t.nacrt.map((n) => `${n.dan.slice(0, 3)} ${n.md}`).join(" · ")}</summary>
                            {t.nacrt.map((n) => (
                              <div key={n.dan} className="mt-2">
                                <p className="text-xs font-semibold text-slate-100">{n.dan} · {n.md} · {n.trajanje} min · sRPE {n.srpe}</p>
                                <p className="text-[11px] text-slate-400">{n.namen}</p>
                                <ol className="mt-1 space-y-0.5 text-xs text-slate-300">
                                  {n.deli.map(([v, min], k) => (
                                    <li key={k} className="flex gap-2"><span className="w-8 shrink-0 text-right text-slate-500">{min}′</span><span>{v}</span></li>
                                  ))}
                                </ol>
                              </div>
                            ))}
                            {t.osnova && t.osnova.length > 0 && (
                              <p className="mt-2 text-[11px] text-slate-400">Podrobna izvedba vaj: {t.osnova.map((x, k) => (
                                <span key={x.id}>{k > 0 && " · "}<Link href={`/treningi/${x.id}`} className="text-blue-300 hover:underline">{x.oznaka}</Link></span>
                              ))}</p>
                            )}
                          </details>
                        )}
                        {t.nacrt && t.treningi.length === 0 ? null : t.treningi.length > 0 ? (
                          <ul className="mt-2 space-y-1 text-sm">
                            {t.treningi.map((x) => (
                              <li key={x.href + x.datum} className="flex gap-2">
                                {(() => { const o = obdobjeIzId(x.href.replace(/^\/treningi\//, "")); return <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${o ? o.pika : "bg-transparent"}`} title={o?.ime} />; })()}
                                <span className="w-12 shrink-0 text-xs text-slate-500">{kratko(x.datum)}</span>
                                {x.vrsta === "trening" ? (
                                  <Link href={x.href} className="text-slate-100 hover:text-blue-300 hover:underline">▸ {x.tema}</Link>
                                ) : (
                                  <a href={x.href} target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-blue-300 hover:underline">
                                    <span className="mr-1 rounded bg-slate-700 px-1 text-[10px] text-slate-300">PDF</span>{x.tema}
                                  </a>
                                )}
                                <span className="ml-auto shrink-0 text-[11px] text-slate-500">{x.oznaka}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mt-2 text-xs italic text-slate-500">Ni zapisanih treningov.</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </details>
          );
        })}

        <details id="per-teden" className="group mt-3 scroll-mt-20 rounded-2xl border border-rose-700/60 bg-slate-900/40 p-5">
          <summary className="cursor-pointer text-xl font-bold text-slate-200"><span className="inline-block transition group-open:rotate-90">▸</span> Vzorec tekmovalnega tedna (od 15. 3.): torek MD-4 · sreda MD-3 · četrtek prost · petek MD-1</summary>
          <p className="mt-1 text-sm text-slate-400">Vsak dan ima temo, postajni krog P1–P4 (4 skupine po 7, menjava na 5 min, največ 2–3 min čakanja), merilo za vsak del in različico za 18–22 igralcev. Vsebino tedna (teme P1–P13) vstaviš v ta okvir.</p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {TEKMOVALNI_TEDEN.map((d) => (
              <article key={d.id} id={`teden-${d.id}`} className="rounded-xl border border-slate-700 bg-slate-950/60 p-4">
                <p className="text-xs font-bold tracking-widest text-rose-300">{d.dan.toUpperCase()} · {d.md}{d.trajanje ? ` · ${d.trajanje} min` : ""}</p>
                <p className="mt-1 font-bold">{d.tema}</p>
                {d.postaje && (
                  <ul className="mt-2 space-y-0.5 text-xs text-cyan-200">
                    {d.postaje.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                )}
                <table className="mt-3 w-full text-left text-xs">
                  <tbody>
                    {d.deli.map((x) => (
                      <tr key={x.del} className="border-t border-slate-800 align-top">
                        <td className="py-1 pr-2 font-bold text-slate-400">{x.min}′</td>
                        <td className="py-1 text-slate-200"><b>{x.del}:</b> {x.kaj}<span className="block text-emerald-300/80">✓ {x.merilo}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {d.manjsa && <p className="mt-2 text-xs text-slate-300"><b className="text-amber-300">18–22 igralcev:</b> {d.manjsa}</p>}
                {d.pozor && <p className="mt-1 text-xs text-red-300">⚠ {d.pozor}</p>}
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm">
            <div>
              <h3 className="font-semibold text-slate-200">Prilagoditev glede na dan tekme</h3>
              <ul className="mt-1 space-y-1 text-slate-300">{PRILAGODITEV_TEDNA.map((p) => <li key={p.kdaj}><b>{p.kdaj}:</b> {p.kaj}</li>)}</ul>
            </div>
            <div className="rounded-lg border border-amber-700 bg-amber-950/20 p-3 text-amber-100">
              <h3 className="font-semibold">Popravljeno glede na gradivo</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5">{POPRAVKI_TEDNA.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </div>
        </details>

        <details id="per-predloge" className="group mt-3 scroll-mt-20 rounded-2xl border border-slate-700 bg-slate-900/40 p-5">
          <summary className="cursor-pointer text-xl font-bold text-slate-200"><span className="inline-block transition group-open:rotate-90">▸</span> Predloge in programi brez datuma ({BREZ_DATUMA.length})</summary>
          <p className="text-sm text-slate-400">Vstavi jih v katerikoli mikrocikel glede na temo tedna.</p>
          <ul className="mt-3 space-y-1 text-sm">
            {BREZ_DATUMA.map((t) => (
              <li key={t.id}>
                <Link href={`/treningi/${t.id}`} className="text-slate-100 hover:text-blue-300 hover:underline">▸ {t.tema}</Link>
                <span className="ml-2 text-xs text-slate-500">{t.sklop}</span>
              </li>
            ))}
          </ul>
        </details>
        <ZaganjalnikSkripte koda={skriptaSidra} />
      </main>
    </>
  );
}

function Progresije({ naslov, p }: { naslov: string; p: typeof progresijaMoci }) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-3">
      <h4 className="text-sm font-semibold text-slate-100">{naslov}</h4>
      <ul className="mt-1 space-y-1 text-xs text-slate-300">
        {p.map((x) => (
          <li key={x.faza}><span className="font-semibold text-violet-200">{x.tedni} · {x.faza}:</span> {x.vsebina.join(" ")} <span className="text-slate-500">({x.volumen})</span></li>
        ))}
      </ul>
    </div>
  );
}

function KontrolaPriprav() {
  return (
    <details className="mt-4 rounded-xl border border-violet-800/60 bg-violet-950/20 p-3" open>
      <summary className="cursor-pointer text-sm font-semibold text-violet-200">Kontrola priprav – obremenitev, testi, progresije</summary>
      <div className="mt-3 flex h-24 items-end gap-1.5" aria-label="Načrtovana tedenska obremenitev">
        {tedniPriprav.map((t) => (
          <div key={t.st} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-[10px] text-slate-400">{t.obremenitev}%</span>
            <div className={`w-full rounded-t ${t.obremenitev <= 75 ? "bg-violet-400/50" : "bg-violet-500"}`} style={{ height: `${t.obremenitev * 0.6}px` }} />
            <span className="text-[10px] text-slate-400">T{t.st}</span>
          </div>
        ))}
      </div>
      <p className="mt-1 text-[11px] text-slate-500">Valovita obremenitev: T5 vrh mezocikla 2, T6 razbremenitev, T7 ponovni vrh, T9 zmanjševanje volumna pred 13. 3.</p>
      <h4 className="mt-3 text-sm font-semibold text-slate-100">Testi</h4>
      <ul className="mt-1 space-y-0.5 text-xs text-slate-300">
        {testi.map((t) => <li key={t.test}><span className="font-semibold">{t.test}</span> – {t.kaj} · <span className="text-violet-200">{t.kdaj}</span></li>)}
      </ul>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        <Progresije naslov="Moč" p={progresijaMoci} />
        <Progresije naslov="Hitrost" p={progresijaHitrosti} />
        <Progresije naslov="Vzdržljivost" p={progresijaVzdrzljivosti} />
      </div>
      <p className="mt-2 text-xs text-slate-400">Podrobno: <Link href="/priprave" className="text-blue-300 hover:underline">stran Priprave</Link> (mikrocikel, rezervni plan, spremljanje).</p>
    </details>
  );
}

function OkvirPomladi() {
  return (
    <>
    <details id="per-pro" className="mt-4 scroll-mt-20 rounded-xl border border-amber-600/60 bg-amber-950/20 p-3" open>
      <summary className="cursor-pointer text-sm font-semibold text-amber-200">★ Pro program pomlad – {PRO_TEDNI.length} tednov, {PRO_TEDNI.reduce((n, t) => n + (t.tor ? 3 : 2), 0)} treningov v celoti</summary>
      <p className="mt-2 text-xs text-slate-300">Vsak trening ima vse sestavine: 3 učne izide, problem, cilj in kognitivni cilj vsake vaje, organizacijo za 28 + 3 vratarje, intervale, rotacije, položaje, vloge, potek, pravila, poudarke, kode modela igre, progresijo in regresijo, napake s popravki, ravni A/B/C, merila, prenos v tekmo in diagram. Tema tedna teče od torka do petka in se izmeri na tekmi.</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2 text-xs text-slate-300">
        <div><h4 className="text-sm font-semibold text-slate-100">Načela</h4><ul className="mt-1 list-disc space-y-1 pl-4">{PRO_STANDARD.nacela.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div>
          <h4 className="text-sm font-semibold text-slate-100">Tekmovalni teden</h4>
          <table className="mt-1 w-full text-left"><tbody>{PRO_STANDARD.mikrocikel.map(([d, t, v, o]) => (
            <tr key={d} className="border-t border-slate-800 align-top"><td className="py-1 pr-2 font-semibold text-amber-200">{d}</td><td className="pr-2">{t}</td><td className="pr-2">{v}</td><td className="whitespace-nowrap text-slate-400">{o}</td></tr>
          ))}</tbody></table>
        </div>
        <div><h4 className="text-sm font-semibold text-slate-100">Spremljanje igralcev</h4><ul className="mt-1 list-disc space-y-1 pl-4">{PRO_STANDARD.spremljanje.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h4 className="text-sm font-semibold text-slate-100">Tekma</h4><ul className="mt-1 list-disc space-y-1 pl-4">{PRO_STANDARD.tekma.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
      <p className="mt-3 rounded-lg border border-lime-700/60 bg-lime-950/20 p-2 text-xs text-lime-100">Dodatne tekmovalne vaje po tednih (P1–P11, 12 vaj z diagrami): <Link href="/metodika#tekmovalne-vaje" className="font-semibold underline">Metodika → Tekmovalne vaje</Link>.</p>
      <h4 className="mt-3 text-sm font-semibold text-slate-100">Učni izidi po tednih</h4>
      <ol className="mt-1 space-y-1 text-xs text-slate-300">
        {PRO_TEDNI.map((t) => <li key={t.st}><span className="font-semibold text-amber-200">P{t.st}</span> – {t.kaj}</li>)}
      </ol>
    </details>
    <details className="mt-4 rounded-xl border border-rose-800/60 bg-rose-950/20 p-3" open>
      <summary className="cursor-pointer text-sm font-semibold text-rose-200">Okvir tekmovalnega tedna, pravila in testi</summary>
      <div className="mt-3 grid gap-3 md:grid-cols-3 text-xs text-slate-300">
        <div><h4 className="text-sm font-semibold text-slate-100">Mikrocikel</h4><ul className="mt-1 space-y-1">{SPLOSNO_POMLAD.mikrocikel.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h4 className="text-sm font-semibold text-slate-100">Pravila</h4><ul className="mt-1 space-y-1">{SPLOSNO_POMLAD.pravila.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h4 className="text-sm font-semibold text-slate-100">Testi</h4><ul className="mt-1 space-y-1">{SPLOSNO_POMLAD.testi.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
    </details>
    </>
  );
}

function SklopSekcija({ s }: { s: Sklop }) {
  const b = BARVE[s.barva];
  const obdobja = treningiSklopa(s);
  const najvec = Math.max(...obdobja.flatMap((o) => o.tedni.map((t) => t.minute)), 1);
  return (
    <details id={`sklop-${s.id}`} className={`group mt-3 scroll-mt-20 rounded-2xl border ${b.rob} bg-slate-900/40 p-5`}>
      <summary className="cursor-pointer">
        <span className="flex flex-wrap items-baseline justify-between gap-2">
          <span className={`text-2xl font-bold ${b.tekst}`}><span className="inline-block text-lg transition group-open:rotate-90">▸</span> {s.ikona} {s.naslov}</span>
          <span className="text-sm text-slate-400">{obdobja.reduce((n, o) => n + o.tedni.reduce((k, t) => k + t.enote.length, 0), 0)} treningov · {obdobja.reduce((n, o) => n + o.minute, 0)} min</span>
        </span>
        <span className="mt-1 block text-sm text-slate-300">{s.opis}</span>
      </summary>
      <details className="mt-3 rounded-xl border border-slate-700 bg-slate-900/70 p-3" open>
        <summary className="cursor-pointer text-sm font-semibold text-slate-100">Načela</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
          {s.nacela.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </details>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-xs">
          <thead className="text-slate-400"><tr><th className="py-1 pr-3">Faza</th><th className="pr-3">Kdaj</th><th className="pr-3">Cilj</th><th className="pr-3">Vsebina</th><th>Doza</th></tr></thead>
          <tbody>
            {s.faze.map((f) => (
              <tr key={f.faza} className="border-t border-slate-800 align-top text-slate-300">
                <td className={`py-1.5 pr-3 font-semibold ${b.tekst}`}>{f.faza}</td><td className="pr-3">{f.kdaj}</td><td className="pr-3">{f.cilj}</td><td className="pr-3">{f.vsebina}</td><td>{f.doza}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-4 text-sm font-semibold text-slate-100">Minute sklopa po tednih</h3>
      <div className="mt-2 flex h-20 items-end gap-px overflow-hidden" aria-label={`Minute sklopa ${s.naslov} po tednih`}>
        {obdobja.flatMap((o) => o.tedni.map((t) => (
          <div key={o.id + t.naslov} className={`flex-1 rounded-t ${b.bar}`} style={{ height: `${Math.max(4, (t.minute / najvec) * 100)}%`, opacity: o.id === "pomlad" ? 0.6 : 1 }} title={`${t.naslov}: ${t.minute} min`} />
        )))}
      </div>
      <p className="text-[11px] text-slate-500">Od avgusta 2026 do junija 2027; svetlejši stolpci = načrt tekmovalnega dela.</p>
      {obdobja.map((o) => (
        <details key={o.id} className="mt-3 rounded-xl border border-slate-700 bg-slate-900/70 p-3" open={o.id === "zimske-priprave"}>
          <summary className="cursor-pointer font-semibold text-slate-100">
            {o.naslov} <span className="text-sm font-normal text-slate-400">· {o.tedni.reduce((n, t) => n + t.enote.length, 0)} treningov · {o.minute} min</span>
          </summary>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {o.tedni.map((t) => (
              <div key={t.naslov} className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-slate-100">{t.naslov}</span>
                  <span className={`text-xs ${b.tekst}`}>{t.minute} min</span>
                </div>
                {t.tekme.length > 0 && <p className="mt-1 text-xs text-amber-200">⚽ {t.tekme.join(" · ")}</p>}
                <ul className="mt-2 space-y-2 text-sm">
                  {t.enote.map((e) => (
                    <li key={e.href + e.datum + e.oznaka}>
                      <div className="flex gap-2">
                        <span className="w-12 shrink-0 text-xs text-slate-500">{kratko(e.datum)}</span>
                        {e.vrsta === "pdf" ? (
                          <a href={e.href} target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:underline"><span className="mr-1 rounded bg-slate-700 px-1 text-[10px]">PDF</span>{e.tema}</a>
                        ) : (
                          <Link href={e.href} className="text-slate-100 hover:text-blue-300 hover:underline">▸ {e.tema}</Link>
                        )}
                        <span className="ml-auto shrink-0 text-[11px] text-slate-500">{e.oznaka}</span>
                      </div>
                      <ul className="ml-14 mt-0.5 space-y-0.5 text-xs text-slate-400">
                        {e.izbrani.map((d, i) => <li key={i}><span className={b.tekst}>{d.min}′</span> {d.vsebina}</li>)}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      ))}
    </details>
  );
}
