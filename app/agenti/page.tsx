import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import { IME_STRANI, EKIPA } from "@/lib/sistem";

export const metadata: Metadata = {
  title: `AI agenti – ${IME_STRANI}`,
  description: `Pomočniki štaba za ${EKIPA}: diagnostika, vaje, obremenitev, časovnica in izvoz`,
};

// Pošten opis: pomočniki delujejo po pravilih v brskalniku, brez pošiljanja podatkov in brez jezikovnega modela.
const AGENTI: { ime: string; ikona: string; naloga: string; vhod: string; izhod: string; href: string; gumb: string }[] = [
  {
    ime: "Diagnostik",
    ikona: "✚",
    naloga: "Od problema na tekmi do hipotez o vzroku in preverljivega merila.",
    vhod: "problem, opažanja, nasprotnikov pritisk",
    izhod: "hipoteze z razlago, kaj še manjka, merilo pred/po",
    href: "/analiziraj",
    gumb: "Odpri diagnostiko",
  },
  {
    ime: "Generator vaj",
    ikona: "▦",
    naloga: "Za izbrano hipotezo sestavi vajo z diagramom.",
    vhod: "število igralcev, čas, raven A/B/C",
    izhod: "vaja s prostorom, pravili, progresijo in diagramom",
    href: "/analiziraj",
    gumb: "Sestavi vajo",
  },
  {
    ime: "Opozorilo tekma–trening",
    ikona: "⚠",
    naloga: "Opozori, ko je trening po tekmi pretežek za igralce z veliko minutami.",
    vhod: "minute na tekmi, gostota igre, dan po tekmi",
    izhod: "priporočena obremenitev in dopolnilni trening",
    href: "/obremenitev",
    gumb: "Preveri obremenitev",
  },
  {
    ime: "Minute × gostota",
    ikona: "◷",
    naloga: "Iz minut in gostote igre predlaga dopolnilni trening za MD+1.",
    vhod: "odigrane minute, ocena gostote",
    izhod: "obseg in vsebina dopolnilnega treninga",
    href: "/obremenitev#minute-gostota",
    gumb: "Odpri tabelo",
  },
  {
    ime: "Kontrola časovnice",
    ikona: "▤",
    naloga: "Pri novem treningu preveri, da se časi vaj ujemajo in seštejejo v trajanje.",
    vhod: "vaje z začetkom, koncem in minutami",
    izhod: "opozorila o prekrivanju ali luknjah",
    href: "/nov-trening",
    gumb: "Nov trening",
  },
  {
    ime: "Izvoz v PDF",
    ikona: "▥",
    naloga: "Trening pripravi za tisk: pregled in vaje z diagrami na 3–4 straneh.",
    vhod: "katerikoli trening",
    izhod: "pregleden list za igrišče (tisk ali PDF iz brskalnika)",
    href: "/treningi",
    gumb: "Izberi trening",
  },
];

export default function AgentiPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">AI Trener Jani · pomočniki</p>
        <h1 className="mt-2 text-4xl font-bold">AI agenti</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Šest pomočnikov za trenerja. Delujejo po pravilih metodike v tem brskalniku: nič se ne pošilja drugam, vsak predlog ima razlago, odločitev ostane trenerju.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {AGENTI.map((a) => (
            <article key={a.ime} className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/40 p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-800 text-lg text-emerald-300" aria-hidden="true">{a.ikona}</span>
                <div>
                  <h2 className="text-lg font-bold">{a.ime}</h2>
                  <p className="text-xs text-emerald-400">● deluje lokalno</p>
                </div>
              </div>
              <p className="mt-3 text-slate-300">{a.naloga}</p>
              <dl className="mt-3 grid grid-cols-[70px_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-slate-500">Vhod</dt><dd className="text-slate-300">{a.vhod}</dd>
                <dt className="text-slate-500">Izhod</dt><dd className="text-slate-300">{a.izhod}</dd>
              </dl>
              <a href={a.href} className="mt-4 self-start rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">{a.gumb} →</a>
            </article>
          ))}
        </div>
        <p className="mt-8 rounded-xl border border-amber-900/60 bg-amber-950/30 p-4 text-sm text-amber-100">
          Pomočniki ne nadomestijo opazovanja. Predlog je hipoteza – preveri ga na treningu in z merilom na naslednjih tekmah.
        </p>
      </main>
    </>
  );
}
