"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { LESTVICA, POZICIJE, najdiPozicijo } from "../pozicije/data";
import { OCENJEVALNE_TOCKE } from "../sezona/data";
import {
  getServerSnapshot,
  getSnapshot,
  kljucOcene,
  povprecje,
  shrani,
  subscribe,
  zamenjaj,
  type Stanje,
} from "./shramba";

const SEZONE = ["2025/26", "2026/27", "2027/28"];

function privzetaSezona() {
  const d = new Date();
  const zacetek = d.getMonth() >= 6 ? d.getFullYear() : d.getFullYear() - 1;
  const s = `${zacetek}/${String(zacetek + 1).slice(-2)}`;
  return SEZONE.includes(s) ? s : SEZONE[1];
}

const fmt = (n: number | null) => (n === null ? "–" : n.toFixed(1).replace(".", ","));

const gumb = "rounded-lg px-4 py-2 font-semibold";
const polje =
  "rounded-lg bg-slate-900 border border-slate-600 px-3 py-2 text-white focus:border-blue-500 outline-none";

export default function Ocenjevanje() {
  const stanje = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [sezona, setSezona] = useState(privzetaSezona);
  const [tocka, setTocka] = useState(OCENJEVALNE_TOCKE[0].id);
  const [izbranId, setIzbranId] = useState<string | null>(null);
  const [ime, setIme] = useState("");
  const [letnik, setLetnik] = useState("");
  const [pozicija, setPozicija] = useState(POZICIJE[0].slug);
  const uvozRef = useRef<HTMLInputElement>(null);

  const igralci = [...stanje.igralci].sort(
    (a, b) =>
      POZICIJE.findIndex((p) => p.slug === a.pozicija) -
        POZICIJE.findIndex((p) => p.slug === b.pozicija) || a.ime.localeCompare(b.ime, "sl"),
  );
  const izbran = igralci.find((i) => i.id === izbranId) ?? igralci[0];
  const poz = izbran ? najdiPozicijo(izbran.pozicija) : undefined;
  const trenutna = izbran ? stanje.ocene[kljucOcene(izbran.id, sezona, tocka)] : undefined;

  function dodaj(e: React.FormEvent) {
    e.preventDefault();
    if (!ime.trim()) return;
    const id = crypto.randomUUID();
    shrani((s) => ({
      ...s,
      igralci: [...s.igralci, { id, ime: ime.trim(), letnik: letnik.trim(), pozicija }],
    }));
    setIzbranId(id);
    setIme("");
    setLetnik("");
  }

  function odstrani(id: string, imeIgralca: string) {
    if (!confirm(`Izbrišem igralca ${imeIgralca} in vse njegove ocene?`)) return;
    shrani((s) => ({
      igralci: s.igralci.filter((i) => i.id !== id),
      ocene: Object.fromEntries(Object.entries(s.ocene).filter(([k]) => !k.startsWith(`${id}|`))),
    }));
    setIzbranId(null);
  }

  function spremeniPozicijo(id: string, slug: string) {
    shrani((s) => ({
      ...s,
      igralci: s.igralci.map((i) => (i.id === id ? { ...i, pozicija: slug } : i)),
    }));
  }

  function oceni(kriterij: string, vrednost: number) {
    if (!izbran) return;
    const k = kljucOcene(izbran.id, sezona, tocka);
    shrani((s) => {
      const prej = s.ocene[k] ?? { ocene: {}, opomba: "", datum: "" };
      const ocene = { ...prej.ocene };
      if (ocene[kriterij] === vrednost) delete ocene[kriterij];
      else ocene[kriterij] = vrednost;
      return {
        ...s,
        ocene: { ...s.ocene, [k]: { ...prej, ocene, datum: new Date().toISOString().slice(0, 10) } },
      };
    });
  }

  function opomba(besedilo: string) {
    if (!izbran) return;
    const k = kljucOcene(izbran.id, sezona, tocka);
    shrani((s) => {
      const prej = s.ocene[k] ?? { ocene: {}, opomba: "", datum: "" };
      return { ...s, ocene: { ...s.ocene, [k]: { ...prej, opomba: besedilo } } };
    });
  }

  function izvozi() {
    const blob = new Blob([JSON.stringify(stanje, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `ocene-igralcev-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function uvozi(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      const data = JSON.parse(await f.text()) as Stanje;
      if (!Array.isArray(data.igralci) || typeof data.ocene !== "object") throw new Error();
      if (!confirm(`Uvozim ${data.igralci.length} igralcev? Trenutni podatki bodo zamenjani.`)) return;
      zamenjaj(data);
      setIzbranId(null);
    } catch {
      alert("Datoteka ni veljavna varnostna kopija ocen.");
    }
  }

  return (
    <div className="mt-8 space-y-6">
      {/* Izbira sezone in točke */}
      <div className="flex flex-wrap gap-4 items-end">
        <label className="grid gap-1 text-sm">
          Sezona
          <select className={polje} value={sezona} onChange={(e) => setSezona(e.target.value)}>
            {SEZONE.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <div className="grid gap-1 text-sm">
          Ocenjevalna točka
          <div className="flex flex-wrap gap-2">
            {OCENJEVALNE_TOCKE.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTocka(t.id)}
                className={`${gumb} text-sm ${tocka === t.id ? "bg-blue-600" : "bg-slate-800 border border-slate-600"}`}
              >
                {t.ime}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr] items-start">
        {/* Seznam igralcev */}
        <aside className="rounded-xl bg-slate-800/70 border border-slate-700 p-4 space-y-4">
          <form onSubmit={dodaj} className="grid gap-2">
            <p className="font-bold">Dodaj igralca</p>
            <input className={polje} placeholder="Ime in priimek" value={ime} onChange={(e) => setIme(e.target.value)} />
            <input className={polje} placeholder="Letnik (npr. 2012)" inputMode="numeric" value={letnik} onChange={(e) => setLetnik(e.target.value)} />
            <select className={polje} value={pozicija} onChange={(e) => setPozicija(e.target.value)}>
              {POZICIJE.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.stevilke.join("/")} · {p.ime}
                </option>
              ))}
            </select>
            <button className={`${gumb} bg-blue-600 hover:bg-blue-500`}>Dodaj</button>
          </form>

          <div>
            <p className="font-bold mb-2">Igralci ({igralci.length})</p>
            {igralci.length === 0 && <p className="text-sm text-slate-400">Še ni igralcev.</p>}
            <ul className="space-y-1">
              {igralci.map((i) => {
                const p = najdiPozicijo(i.pozicija);
                const avg = povprecje(stanje.ocene[kljucOcene(i.id, sezona, tocka)]);
                return (
                  <li key={i.id}>
                    <button
                      type="button"
                      onClick={() => setIzbranId(i.id)}
                      className={`w-full text-left rounded-lg px-3 py-2 flex justify-between gap-2 ${izbran?.id === i.id ? "bg-blue-600" : "hover:bg-slate-700"}`}
                    >
                      <span>
                        <span className="text-xs opacity-75 mr-2">{p?.stevilke.join("/")}</span>
                        {i.ime}
                      </span>
                      <span className="font-mono text-sm">{fmt(avg)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border-t border-slate-700 pt-3 text-xs text-slate-400 space-y-2">
            <p>Podatki so shranjeni samo v tem brskalniku. Občasno naredi varnostno kopijo.</p>
            <div className="flex gap-2">
              <button type="button" onClick={izvozi} className="rounded border border-slate-600 px-3 py-1.5 text-slate-200 hover:border-blue-500">
                Izvozi
              </button>
              <button type="button" onClick={() => uvozRef.current?.click()} className="rounded border border-slate-600 px-3 py-1.5 text-slate-200 hover:border-blue-500">
                Uvozi
              </button>
              <input ref={uvozRef} type="file" accept="application/json" className="hidden" onChange={uvozi} />
            </div>
          </div>
        </aside>

        {/* Ocenjevanje izbranega igralca */}
        <section className="space-y-6 min-w-0">
          {!izbran || !poz ? (
            <div className="rounded-xl border border-dashed border-slate-600 p-8 text-center text-slate-300">
              Dodaj prvega igralca na levi in začni ocenjevati.
            </div>
          ) : (
            <>
              <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-5">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-bold">{izbran.ime}</h2>
                    <p className="text-sm text-slate-400">
                      {izbran.letnik && `Letnik ${izbran.letnik} · `}
                      <Link href={`/pozicije/${poz.slug}`} className="text-blue-400 hover:underline">
                        {poz.ime}
                      </Link>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 items-start">
                    <select
                      className={`${polje} text-sm`}
                      value={izbran.pozicija}
                      onChange={(e) => spremeniPozicijo(izbran.id, e.target.value)}
                      aria-label="Spremeni pozicijo"
                    >
                      {POZICIJE.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.stevilke.join("/")} · {p.ime}
                        </option>
                      ))}
                    </select>
                    <button type="button" onClick={() => odstrani(izbran.id, izbran.ime)} className="rounded-lg border border-red-500/60 text-red-300 px-3 py-2 text-sm hover:bg-red-500/10">
                      Izbriši
                    </button>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-300">
                  {sezona} · {OCENJEVALNE_TOCKE.find((t) => t.id === tocka)?.ime}
                  {trenutna?.datum && ` · zadnja sprememba ${trenutna.datum.split("-").reverse().join(". ")}`}
                  {" · povprečje "}
                  <strong className="text-white">{fmt(povprecje(trenutna))}</strong>
                </p>

                <div className="mt-4 space-y-3">
                  {poz.merila.map((m) => {
                    const v = trenutna?.ocene[m.kriterij];
                    return (
                      <div key={m.kriterij} className="rounded-lg bg-slate-900/60 p-3 grid gap-2 md:grid-cols-[1fr_auto] md:items-center">
                        <div>
                          <p className="font-semibold">{m.kriterij}</p>
                          <p className="text-xs text-slate-400">5: {m.odlicno}</p>
                        </div>
                        <div className="flex gap-1.5">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => oceni(m.kriterij, n)}
                              title={LESTVICA.find((l) => l.ocena === n)?.opis}
                              className={`w-10 h-10 rounded-lg font-bold ${
                                v === n
                                  ? n >= 4
                                    ? "bg-green-600"
                                    : n === 3
                                      ? "bg-yellow-500 text-slate-900"
                                      : "bg-red-600"
                                  : "border border-slate-600 text-slate-300 hover:border-blue-500"
                              }`}
                            >
                              {n}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <label className="mt-4 grid gap-1 text-sm">
                  Opomba trenerja (cilji za naslednje obdobje)
                  <textarea
                    className={`${polje} min-h-24`}
                    value={trenutna?.opomba ?? ""}
                    onChange={(e) => opomba(e.target.value)}
                    placeholder="Npr. delati na igri s slabšo nogo, več skeniranja pred sprejemom …"
                  />
                </label>
              </div>

              {/* Napredek skozi sezono */}
              <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-5">
                <h3 className="font-bold text-lg">Napredek v sezoni {sezona}</h3>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-slate-400">
                        <th className="py-2 pr-3 font-medium">Kriterij</th>
                        {OCENJEVALNE_TOCKE.map((t) => (
                          <th key={t.id} className="py-2 px-1 font-medium text-center">{t.ime}</th>
                        ))}
                        <th className="py-2 pl-2 font-medium text-center" title="Razlika med prvo in zadnjo oceno">±</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                      {[...poz.merila.map((m) => m.kriterij), "Povprečje"].map((kr) => {
                        const vrednosti = OCENJEVALNE_TOCKE.map((t) => {
                          const o = stanje.ocene[kljucOcene(izbran.id, sezona, t.id)];
                          return kr === "Povprečje" ? povprecje(o) : (o?.ocene[kr] ?? null);
                        });
                        const znane = vrednosti.filter((x): x is number => x !== null);
                        const razlika = znane.length >= 2 ? znane[znane.length - 1] - znane[0] : null;
                        return (
                          <tr key={kr} className={kr === "Povprečje" ? "font-bold" : ""}>
                            <td className="py-2 pr-3">{kr}</td>
                            {vrednosti.map((x, i) => (
                              <td key={i} className="py-2 px-2 text-center font-mono">{kr === "Povprečje" ? fmt(x) : (x ?? "–")}</td>
                            ))}
                            <td
                              className={`py-2 pl-2 text-center font-mono whitespace-nowrap ${
                                razlika === null ? "text-slate-500" : razlika > 0 ? "text-green-400" : razlika < 0 ? "text-red-400" : "text-slate-300"
                              }`}
                            >
                              {razlika === null ? "–" : `${razlika > 0 ? "+" : ""}${fmt(razlika)}`}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                {OCENJEVALNE_TOCKE.map((t) => {
                  const o = stanje.ocene[kljucOcene(izbran.id, sezona, t.id)];
                  return o?.opomba ? (
                    <p key={t.id} className="mt-3 text-sm text-slate-300">
                      <strong className="text-slate-100">{t.ime}:</strong> {o.opomba}
                    </p>
                  ) : null;
                })}
              </div>
            </>
          )}

          {/* Ekipni pregled */}
          {igralci.length > 0 && (
            <div className="rounded-xl bg-slate-800/70 border border-slate-700 p-5">
              <h3 className="font-bold text-lg">Ekipni pregled – povprečja {sezona}</h3>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-400">
                      <th className="py-2 pr-3 font-medium">Igralec</th>
                      <th className="py-2 pr-3 font-medium">Pozicija</th>
                      {OCENJEVALNE_TOCKE.map((t) => (
                        <th key={t.id} className="py-2 px-2 font-medium text-center">{t.ime}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {igralci.map((i) => (
                      <tr key={i.id} className="cursor-pointer hover:bg-slate-700/40" onClick={() => setIzbranId(i.id)}>
                        <td className="py-2 pr-3">{i.ime}</td>
                        <td className="py-2 pr-3 text-slate-400">{najdiPozicijo(i.pozicija)?.stevilke.join("/")}</td>
                        {OCENJEVALNE_TOCKE.map((t) => (
                          <td key={t.id} className="py-2 px-2 text-center font-mono">
                            {fmt(povprecje(stanje.ocene[kljucOcene(i.id, sezona, t.id)]))}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
