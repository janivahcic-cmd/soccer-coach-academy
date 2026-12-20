import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { skriptaShramba } from "../components/shramba";
import { skriptaVideo } from "./skripta";
import { IME_STRANI, EKIPA } from "@/lib/sistem";
import { VS_IZIDI, VS_POTRDITEV, VS_KOLEKTIV, VS_KOLEKTIV_OCENE, VS_ODGOVORNOST, VS_OCENE, VS_ORODJA, VS_PRINCIPI, VS_VERZIJA, VS_VRSTE } from "@/lib/video-studio";

export const metadata: Metadata = {
  title: `Video studio – ${IME_STRANI}`,
  description: `Video Review Studio ${VS_VERZIJA}: zamrznjen kader, risanje, počasni pregled in pravilna rešitev za ${EKIPA}`,
};

const vnos = "mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-sm";
const gumb = "rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:border-sky-400";
const blok = "rounded-2xl border border-slate-700 bg-slate-900/40 p-4";
const naslovBloka = "text-sm font-bold uppercase tracking-[0.14em] text-sky-300";

/** Taktična tabla (ko posnetek ni odprt): igrišče 1000 × 562, napadamo v desno. */
function Igrisce({ prazno = false }: { prazno?: boolean }) {
  const mi = [[60, 281], [210, 120], [200, 230], [200, 335], [210, 445], [390, 300], [470, 180], [480, 400], [650, 90], [690, 290], [650, 475]];
  const oni = [[940, 281], [800, 150], [810, 260], [810, 350], [800, 430], [600, 250], [610, 360], [520, 300], [430, 230], [440, 380], [360, 260]];
  const oz = ["1", "2", "4", "5", "3", "6", "8", "10", "7", "9", "11"];
  return (
    <g id={prazno ? undefined : "vr-igrisce"}>
      <rect width="1000" height="562" fill="#14532d" />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 100} width="50" height="562" fill="#166534" />)}
      <g fill="none" stroke="#dcfce7" strokeOpacity="0.7" strokeWidth="2">
        <rect x="10" y="10" width="980" height="542" />
        <line x1="500" y1="10" x2="500" y2="552" />
        <circle cx="500" cy="281" r="60" />
        <rect x="10" y="141" width="120" height="280" /><rect x="870" y="141" width="120" height="280" />
        <rect x="10" y="221" width="40" height="120" /><rect x="950" y="221" width="40" height="120" />
      </g>
      {!prazno && oni.map(([x, y], i) => <circle key={`o${i}`} cx={x} cy={y} r="11" fill="#ef4444" stroke="#fff" strokeWidth="2" />)}
      {!prazno && mi.map(([x, y], i) => (
        <g key={`m${i}`}>
          <circle cx={x} cy={y} r="12" fill="#2563eb" stroke="#fff" strokeWidth="2" />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">{oz[i]}</text>
        </g>
      ))}
      {!prazno && <circle cx="372" cy="288" r="6" fill="#fff" stroke="#111" />}
    </g>
  );
}

export default function VideoPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">Video Review Studio · {VS_VERZIJA} · NK Ljubljana U-15</p>
        <h1 className="mt-2 text-4xl font-bold">Video studio</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Odpri posnetek tekme, ustavi kader, nariši, kaj je bilo narobe in kaj bi bilo prav, in to poveži s principom modela igre. Posnetek se predvaja v tvojem brskalniku in se nikamor ne naloži; shranijo se samo zapisi in risbe.
        </p>

        <div
          id="vr-studio"
          className="mt-8 grid gap-6"
          data-principi={JSON.stringify(VS_PRINCIPI)}
          data-vrste={JSON.stringify(VS_VRSTE)}
          data-orodja={JSON.stringify(VS_ORODJA)}
          data-kolektiv={JSON.stringify({ v: VS_KOLEKTIV, o: VS_KOLEKTIV_OCENE })}
        >
          {/* 1. Tekma in posnetek */}
          <section className={blok}>
            <p className={naslovBloka}>1 · Tekma in posnetek</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-5">
              <label className="text-sm sm:col-span-2">Tekma<input id="vr-tekma" type="text" maxLength={80} placeholder="npr. 8. krog, doma" className={vnos} /></label>
              <label className="text-sm">Datum<input id="vr-datum" type="date" className={vnos} /></label>
              <label className="text-sm">Polčas
                <select id="vr-polcas" className={vnos}><option>1. polčas</option><option>2. polčas</option><option>podaljšek</option></select>
              </label>
              <label className="text-sm">Posnetek (ostane v napravi)<input id="vr-datoteka" type="file" accept="video/*" className="mt-1 block w-full text-xs text-slate-300 file:mr-2 file:rounded-lg file:border-0 file:bg-sky-700 file:px-3 file:py-1.5 file:text-white" /></label>
            </div>
            <p id="vr-datoteka-ime" className="mt-2 text-xs text-slate-400">Brez posnetka deluje taktična tabla – nariši situacijo na igrišču.</p>
          </section>

          {/* 2. Kader in risanje */}
          <section className={blok}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className={naslovBloka}>2 · Zamrznjen kader in oznake</p>
              <p className="text-xs text-slate-400"><span className="text-blue-400">●</span> naši · <span className="text-red-400">●</span> nasprotniki · nariši na ustavljen kader</p>
            </div>
            <div className="mt-3 grid gap-4 lg:grid-cols-[1fr_220px]">
              <div>
                <div id="vr-oder" className="relative w-full overflow-hidden rounded-xl border border-slate-700 bg-black" style={{ aspectRatio: "16 / 9" }}>
                  <video id="vr-video" className="absolute inset-0 hidden h-full w-full" playsInline preload="metadata" />
                  <canvas id="vr-sled-platno" width={1000} height={562} className="pointer-events-none absolute inset-0 h-full w-full" />
                  <svg id="vr-tabla" viewBox="0 0 1000 562" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><Igrisce /></svg>
                  <svg id="vr-risbe" viewBox="0 0 1000 562" preserveAspectRatio="none" className="absolute inset-0 h-full w-full touch-none" style={{ cursor: "crosshair" }}>
                    <defs>
                      {VS_ORODJA.map((o) => (
                        <marker key={o.id} id={`vr-k-${o.id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                          <path d="M0 0L10 5L0 10z" fill={o.barva} />
                        </marker>
                      ))}
                    </defs>
                    <g id="vr-plast" />
                    <g id="vr-osnutek" />
                  </svg>
                  <div id="vr-cas-oznaka" className="pointer-events-none absolute left-2 top-2 rounded bg-black/70 px-2 py-0.5 font-mono text-xs text-white">00:00.0</div>
                </div>
                <div id="vr-kontrole" className="mt-3 flex flex-wrap items-center gap-2">
                  <button type="button" data-v="nazaj5" className={gumb} title="5 s nazaj">⟲ 5 s</button>
                  <button type="button" data-v="slicica-" className={gumb} title="sličica nazaj">◁ sličica</button>
                  <button type="button" data-v="igraj" id="vr-igraj" className="rounded-lg bg-sky-600 px-4 py-1.5 text-sm font-bold text-white hover:bg-sky-500">▶ Predvajaj</button>
                  <button type="button" data-v="slicica+" className={gumb} title="sličica naprej">sličica ▷</button>
                  <button type="button" data-v="naprej5" className={gumb} title="5 s naprej">5 s ⟳</button>
                  <span className="mx-1 text-xs text-slate-400">Hitrost</span>
                  {["1", "0.75", "0.5", "0.25"].map((h) => (
                    <button key={h} type="button" data-hitrost={h} className={`${gumb} ${h === "0.5" ? "border-sky-400 text-sky-200" : ""}`}>{h.replace(".", ",")}×</button>
                  ))}
                  <button type="button" data-v="izsek" className={gumb} title="predvajaj izsek v zanki">↻ Izsek v zanki</button>
                </div>
                <div id="vr-casovnica" className="relative mt-3 h-9 cursor-pointer overflow-hidden rounded-lg border border-slate-700 bg-slate-800" title="Časovnica: klik na oznako odpre dogodek, klik drugam premakne posnetek" />
                <p className="mt-1 text-[11px] text-slate-500"><span className="text-rose-300">▮</span> dogodek za izboljšati · <span className="text-emerald-300">▮</span> dober primer · spodnji pasovi = sledi igralcev</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {[["vr-cas", "Čas dogodka"], ["vr-od", "Izsek od"], ["vr-do", "Izsek do"]].map(([id, t]) => (
                    <label key={id} className="text-sm">
                      {t}
                      <span className="mt-1 flex gap-1">
                        <input id={id} type="text" placeholder="mm:ss" className={vnos + " mt-0 font-mono"} />
                        <button type="button" data-zdaj={id} className="shrink-0 rounded-lg border border-slate-600 px-2 text-xs hover:border-sky-400" title="nastavi na trenutni čas posnetka">zdaj</button>
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Dodaj oznako</p>
                <div id="vr-orodja" className="mt-2 grid gap-1">
                  {VS_ORODJA.map((o, i) => (
                    <button key={o.id} type="button" data-orodje={o.id} aria-pressed={i === 0} className="flex items-center gap-2 rounded-lg border border-slate-700 px-2 py-1.5 text-left text-sm hover:border-sky-400 aria-pressed:border-sky-400 aria-pressed:bg-sky-950">
                      <span className="inline-block h-3 w-3 rounded-full" style={{ background: o.barva }} />{o.vlecenje ? "＋ " : "✓ "}{o.naslov}
                    </button>
                  ))}
                </div>
                <label className="mt-2 block text-xs text-slate-400">Številka na oznaki (igralec / nasprotnik)
                  <input id="vr-oznaka-st" inputMode="numeric" maxLength={3} placeholder="prazno = analiziran igralec" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-sm text-white" />
                </label>
                <p className="mt-1 text-[11px] text-slate-500">Obstoječo oznako igralca premakneš tako, da jo povlečeš.</p>
                <div className="mt-2 flex gap-2">
                  <button type="button" data-v="razveljavi" className={gumb}>↶ Razveljavi</button>
                  <button type="button" data-v="pocisti" className={gumb}>Počisti</button>
                </div>
                <p id="vr-oznake" className="mt-2 text-xs text-slate-400">Oznake: še nobene.</p>
                <p className="mt-2 text-xs text-slate-500">Krog, besedilo: klik. Puščica, prostor, prosto risanje: povleci. Med predvajanjem so risbe skrite.</p>
              </div>
            </div>
          </section>

          {/* Sledenje igralcev: začasni ID, sled in smer na videu */}
          <section id="vr-sledenje" className={blok}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className={naslovBloka}>Sledenje igralcev · začasni ID</p>
              <p className="text-xs text-slate-400">Ustavi kader → vklopi način sledenja → klikni igralca → posnetek skoči naprej → klikni znova.</p>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-5">
              <label className="text-sm">Kdo
                <select id="vr-sled-ekipa" className={vnos}><option value="m">naš igralec (moder)</option><option value="o">nasprotnik (rdeč)</option><option value="z">žoga – samo, ko je jasno vidna</option></select>
              </label>
              <label className="text-sm">Številka (samo, če je vidna)<input id="vr-sled-st" inputMode="numeric" maxLength={2} placeholder="prazno = samo ID" className={vnos} /></label>
              <label className="text-sm">Po kliku skoči naprej
                <select id="vr-sled-skok" defaultValue="0.5" className={vnos}><option value="0">ostani na kadru</option><option value="0.2">0,2 s</option><option value="0.5">0,5 s</option><option value="1">1 s</option></select>
              </label>
              <label className="text-sm">Dolžina sledi na videu
                <select id="vr-sled-trajanje" defaultValue="2" className={vnos}><option value="1">1 s</option><option value="2">2 s</option><option value="4">4 s</option><option value="8">8 s</option></select>
              </label>
              <label className="text-sm">Samodejno največ
                <select id="vr-sled-dolzina" defaultValue="4" className={vnos}><option value="2">2 s</option><option value="4">4 s</option><option value="8">8 s</option></select>
              </label>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" data-v="sled-nacin" id="vr-sled-nacin" aria-pressed="false" className="rounded-lg border border-sky-600 px-3 py-1.5 text-sm font-bold text-sky-200 aria-pressed:bg-sky-600 aria-pressed:text-white">◎ Način sledenja: izklopljen</button>
              <button type="button" data-v="sled-nova" className={gumb}>＋ Nova sled (P01, P02 …)</button>
              <button type="button" data-v="sled-auto" id="vr-sled-auto" className={gumb}>⟿ Samodejno naprej (preverjeno)</button>
              <button type="button" data-v="sled-tocka-brisi" className={gumb}>Izbriši točko pri tem času</button>
              <button type="button" data-v="sled-oznake" id="vr-sled-oznake" aria-pressed="true" className={gumb}>Oznake na videu: vklop</button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-slate-300">Popravek zamenjave ID:</span>
              <select id="vr-sled-a" aria-label="Prva sled" className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-sm" />
              <span>⇄</span>
              <select id="vr-sled-b" aria-label="Druga sled" className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-sm" />
              <button type="button" data-v="sled-zamenjaj" className={gumb}>Zamenjaj od tega trenutka naprej</button>
            </div>
            <div id="vr-sled-seznam" className="mt-3 grid gap-2 text-sm md:grid-cols-2" />
            <p className="mt-2 text-xs text-slate-500">ID je začasen (P01 …) in ni ime; številko vpiši samo, ko jo na posnetku res vidiš. Samodejno sledenje je le pomoč (ni detektor igralcev): napove gibanje iz prejšnjih točk, ob nizkem zaupanju, možni zamenjavi ali menjavi kadra pa se varno ustavi in točko označi z ⚠ – popraviš jo s klikom na pravega igralca. Negotovi deli so na videu oranžni in črtkani. Vsako sled potrdi trener; shranijo se samo koordinate in časi.</p>
          </section>

          {/* Taktično igrišče: postavitev v istem trenutku kot kader */}
          <section className={blok}>
            <p className={naslovBloka}>Postavitev v trenutku · taktično igrišče</p>
            <p className="mt-1 text-xs text-slate-400">Prenesi situacijo s kadra na igrišče: klikni, kje so bili igralci in žoga ob <span id="vr-poz-cas" className="font-bold text-white">00:00.0</span>. Napadamo v desno. Klik na obstoječo oznako jo izbere, vlečenje jo premakne.</p>
            <div className="mt-3 grid gap-4 lg:grid-cols-[1fr_220px]">
              <svg id="vr-postavitev" viewBox="0 0 1000 562" className="w-full touch-none rounded-xl border border-slate-700"><Igrisce prazno /><g id="vr-poz" /></svg>
              <div className="grid content-start gap-2 text-sm">
                <label>Kdo<select id="vr-poz-ekipa" className={vnos}><option value="m">NK Ljubljana (modri)</option><option value="o">Nasprotnik (rdeči)</option><option value="z">Žoga</option><option value="c">Predlagani položaj (analizirani igralec)</option></select></label>
                <label>Številka<input id="vr-poz-st" inputMode="numeric" maxLength={2} placeholder="npr. 6" className={vnos} /></label>
                <div className="flex flex-wrap gap-1">
                  {[1, 2, 3].map((n) => <button key={n} type="button" data-v={`tr-${n - 1}`} data-tr={n - 1} className="rounded-lg border border-slate-600 px-2 py-1 text-xs aria-pressed:border-sky-400 aria-pressed:bg-sky-950">Trenutek {n}</button>)}
                </div>
                <div className="flex flex-wrap gap-1"><button type="button" data-v="tr-kopiraj" className="rounded-lg border border-slate-600 px-2 py-1 text-xs">Kopiraj prejšnji trenutek</button><button type="button" data-v="tr-predvajaj" className="rounded-lg bg-emerald-700 px-2 py-1 text-xs font-bold text-white">▶ Predvajaj trenutke</button></div>
                <p id="vr-poz-razlika" className="text-xs text-emerald-200" />
                <div className="flex gap-2"><button type="button" data-v="poz-razveljavi" className={gumb}>↶</button><button type="button" data-v="poz-pocisti" className={gumb}>Počisti</button><button type="button" data-v="poz-izbrisi" className={gumb}>Izbriši izbrano</button></div>
                <p id="vr-poz-stanje" className="text-xs text-slate-400">0 položajev</p>
                <p className="text-xs text-slate-500">Analizirani igralec ima rumen obroč; zelen črtkan krog je predlagani položaj. Do 3 trenutki (npr. izguba → napredovanje → pravilna reakcija). Položaji so ročni; za sled igralca na videu uporabi Sledenje igralcev.</p>
                <button type="button" data-v="ucni-primer" className="rounded-lg border border-amber-700 px-2 py-1 text-xs text-amber-200">Učni primer: prehod v obrambo (simulacija)</button>
              </div>
            </div>
          </section>

          {/* 3–4. Dogodek in model igre */}
          <section className={blok}>
            <p className={naslovBloka}>3 · Dogodek in povezava z modelom igre</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-4">
              <label className="text-sm">Igralec (številka)<input id="vr-igralec" type="number" min={1} max={99} placeholder="6" className={vnos} /></label>
              <label className="text-sm sm:col-span-2">Vrsta dogodka
                <select id="vr-vrsta" className={vnos}>{VS_VRSTE.map((v) => <option key={v.id} value={v.id}>{v.naslov}</option>)}</select>
              </label>
              <label className="text-sm">Princip
                <select id="vr-princip" className={vnos}>{VS_PRINCIPI.map((p) => <option key={p.koda} value={p.koda}>{p.koda} – {p.naslov}</option>)}</select>
              </label>
              <p id="vr-faza" className="text-xs text-slate-400 sm:col-span-4" />
              <label className="text-sm">Taktična odločitev
                <select id="vr-odlocitev" className={vnos}>{VS_OCENE.map((o) => <option key={o}>{o}</option>)}</select>
              </label>
              <label className="text-sm">Tehnična izvedba
                <select id="vr-izvedba" className={vnos}>{VS_OCENE.map((o) => <option key={o}>{o}</option>)}</select>
              </label>
              <label className="text-sm">Izid akcije
                <select id="vr-izid" className={vnos}>{VS_IZIDI.map((o) => <option key={o}>{o}</option>)}</select>
              </label>
              <p id="vr-diagnoza" className="self-end text-xs text-sky-200" />
              <label className="text-sm sm:col-span-4">Opis opaženega (dejstvo, brez razlage)<textarea id="vr-opis" rows={2} maxLength={400} placeholder="npr. Pred sprejemom ni pogledal čez ramo; sprejel z zaprtim telesom proti lastnemu golu." className={vnos} /></label>
              <label className="text-sm sm:col-span-2">Taktična posledica<textarea id="vr-posledica" rows={2} maxLength={300} placeholder="npr. Izguba žoge v sredini, nasprotnik v protinapadu 3 proti 2." className={vnos} /></label>
              <label className="text-sm sm:col-span-2">Možni vzrok – hipoteza, ne dejstvo<textarea id="vr-vzrok" rows={2} maxLength={300} placeholder="npr. Ne preveri prostora pred sprejemom? Slaba podpora soigralca?" className={vnos} /></label>
              <label className="text-sm">Potrditev trenerja
                <select id="vr-potrditev" className={vnos}>{VS_POTRDITEV.map((o) => <option key={o}>{o}</option>)}</select>
              </label>
              <label id="vr-zanesljivost-blok" className="text-sm">Zanesljivost ocene
                <select id="vr-zanesljivost" className={vnos}><option>zanesljivo</option><option>delno zanesljivo</option><option>ni mogoče zanesljivo oceniti</option></select>
              </label>
              <p className="self-end text-xs text-slate-400 sm:col-span-2">Opažanje = kar je na posnetku vidno; interpretacija = hipoteza o vzroku. Če ključni del ni v kadru ali je zakrit, izberi »ni mogoče zanesljivo oceniti« – ne ugibaj.</p>
              <details id="vr-kolektiv-blok" className="rounded-xl border border-amber-800/60 bg-amber-950/10 p-3 sm:col-span-4">
                <summary className="cursor-pointer text-sm font-bold text-amber-200">Kolektivna kontrola – ne iščemo krivca samo pri enem igralcu <span id="vr-kolektiv-povzetek" className="font-normal text-amber-100/80" /></summary>
                <p id="vr-kolektiv-faza" className="mt-2 text-xs text-slate-400" />
                <div id="vr-kolektiv" className="mt-2 grid gap-2" />
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <label className="text-sm">Odgovornost<select id="vr-odgovornost" className={vnos}>{VS_ODGOVORNOST.map((o) => <option key={o}>{o}</option>)}</select></label>
                  <label className="text-sm sm:col-span-2">Alternativna razlaga (kaj bi še lahko pojasnilo dogodek?)<textarea id="vr-alternativa" rows={2} maxLength={300} placeholder="npr. Soigralec ni pokril prostora, zato je moral izstopiti; posnetek ne pokaže, kaj je videl." className={vnos} /></label>
                </div>
                <p className="mt-2 text-xs text-slate-500">Pravilo: najprej to, kar je na posnetku vidno, nato hipoteza o vzroku, šele po širšem kontekstu odgovornost in cilj treninga.</p>
              </details>
              <p className="self-end text-xs text-slate-400 sm:col-span-3">Hipotezo preveri na več dogodkih ali s preizkusom na treningu → <a href="/analiziraj" className="text-sky-300 underline">Diagnostika problemov</a>.</p>
            </div>
            <p className="mt-2 text-xs text-amber-300">Samo številka igralca – imena ne piši v zapise.</p>
          </section>

          {/* 5. Pravilna rešitev */}
          <section className="rounded-2xl border border-emerald-800 bg-emerald-950/20 p-4">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-emerald-300">4 · Pravilna rešitev</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="text-sm">Kaj mora igralec narediti?<textarea id="vr-resitev" rows={3} maxLength={400} className={vnos} /></label>
              <label className="text-sm">Zaporedje pravilne izvedbe<textarea id="vr-zaporedje" rows={3} maxLength={300} className={vnos} /></label>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" data-v="animiraj" className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-bold text-white hover:bg-emerald-600">▶ Animiraj pravilno rešitev na tabli</button>
              <button type="button" data-v="korak" className={gumb}>Korak za korakom ▸</button>
              <select id="vr-primer" aria-label="Dober primer za primerjavo" className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-sm" />
              <button type="button" data-v="primerjaj" className={gumb}>⇆ Primerjaj z dobrim primerom</button>
            </div>
            <p id="vr-korak" className="mt-2 hidden rounded-lg border border-emerald-800 bg-emerald-950/40 px-3 py-2 text-sm text-emerald-100" />
            <p id="vr-primer-sporocilo" className="mt-2 text-xs text-slate-400" />
            <div id="vr-primerjava" className="mt-3 hidden grid gap-3 md:grid-cols-2">
              <figure><figcaption className="mb-1 text-xs font-bold text-rose-300">Naša izvedba</figcaption><video id="vr-v1" className="w-full rounded-lg border border-rose-800" muted playsInline /></figure>
              <figure><figcaption className="mb-1 text-xs font-bold text-emerald-300">Pravilna izvedba (naš dober primer)</figcaption><video id="vr-v2" className="w-full rounded-lg border border-emerald-800" muted playsInline /></figure>
            </div>
          </section>

          {/* 6. Razlaga in shranjevanje */}
          <section className={blok}>
            <p className={naslovBloka}>5 · Trenerjeva razlaga</p>
            <textarea id="vr-razlaga" rows={3} maxLength={600} placeholder="Kaj povem igralcu: vprašanje najprej, nato ena ključna stvar." className={vnos} />
            <label className="mt-3 block text-sm">Vadbena usmeritev (kaj na naslednjem treningu)<textarea id="vr-usmeritev" rows={2} maxLength={300} placeholder="npr. Rondo 4 proti 2 z obveznim pogledom čez ramo pred sprejemom; igra 6 proti 6 + 2 s točko za sprejem z odprtim telesom." className={vnos} /></label>
            <div id="vr-korektivno" className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="text-sm">Korektivna vaja<input id="vr-korektivna" type="text" maxLength={200} placeholder="npr. Smerni rondo 4 proti 2, sprejem z odprtim telesom" className={vnos} /></label>
              <label className="text-sm">Merilo uspeha (kdaj je popravljeno)<input id="vr-merilo" type="text" maxLength={160} placeholder="npr. 4 od 5 sprejemov z odprtim telesom na naslednji tekmi" className={vnos} /></label>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button type="button" data-v="shrani" id="vr-shrani" className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-bold text-white hover:bg-sky-500">Shrani videoanalizo</button>
              <button type="button" data-v="nova" className={gumb}>Nova analiza</button>
              <button type="button" data-v="slika" className={gumb}>Slika kadra (PNG)</button>
              <span id="vr-sporocilo" className="text-sm text-slate-400" />
            </div>
            <p data-shramba-stanje="" className="mt-2 text-sm text-slate-400" />
          </section>

          <section>
            <div id="vr-stevci" className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {[["s-vsi", "dogodkov"], ["s-odl", "neustreznih odločitev"], ["s-izv", "napak v izvedbi (odločitev ustrezna)"], ["s-dob", "dobrih primerov"], ["s-nej", "za ponovno oceno"]].map(([id, t]) => (
                <div key={id} className="rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2"><p id={id} className="text-2xl font-extrabold text-white">0</p><p className="text-xs text-slate-400">{t}</p></div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold">Shranjene analize <span id="vr-st" className="text-base font-normal text-slate-400" /></h2>
              <div className="flex flex-wrap gap-2">
                <select id="vr-filter" aria-label="Filter po igralcu" className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-sm" />
                <button type="button" id="vr-porocilo-tisk" data-v="porocilo-tisk" className={gumb}>Poročilo za tisk / PDF</button>
                <button type="button" data-v="porocilo" className={gumb}>Poročilo igralca (TXT)</button>
                <button type="button" data-v="izseki" className={gumb}>Seznam izsekov (TXT)</button>
                <button type="button" data-v="izseki-csv" className={gumb}>Izseki (CSV)</button>
                <button type="button" data-v="kopiraj" className={gumb}>Kopiraj vse</button>
              </div>
            </div>
            <div id="vr-seznam" className="mt-3 grid gap-3 md:grid-cols-2 text-sm text-slate-400">Nalagam …</div>
          </section>
        </div>

        <p className="mt-10 rounded-xl border border-slate-700 bg-slate-900/40 p-4 text-sm text-slate-300">
          <b>Zasebnost:</b> posnetek se ne naloži nikamor – brskalnik ga predvaja iz tvoje naprave. Ob ponovnem odprtju odpri isto datoteko in analize se poravnajo s časom. Posnetke mladoletnih hrani v zasebni mapi kluba, ne deli jih na omrežjih in jih po sezoni izbriši.
        </p>
        <ZaganjalnikSkripte koda={skriptaShramba + skriptaVideo} />
      </main>
    </>
  );
}
