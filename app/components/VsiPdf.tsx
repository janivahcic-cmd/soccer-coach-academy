import Link from "next/link";
import { moduli } from "@/lib/moduli";
import { PDF_MODULI } from "@/lib/dokumenti";

type Dok = { href: string; naslov: string; opis: string };
const SKUPINE: { naslov: string; ikona: string; dok: Dok[] }[] = [
  { naslov: "Program in priprave", ikona: "🗓️", dok: [
    { href: "/pdf/program-po-dnevih.pdf", naslov: "Program priprav po dnevih", opis: "9 tednov, vsak trening z dnevom in vsebino" },
    { href: "/pdf/ogrevanje-vaje-abc.pdf", naslov: "Vaje ogrevanja – zaporedja A, B, C", opis: "4 strani: segrevanje, mobilnost, aktivacija, priprava" },
    { href: "/pdf/ogrevanja-vsa.pdf", naslov: "Vsa ogrevanja", opis: "56 ogrevanj z datumi izvedbe, opisom in diagramom" },
    { href: "/pdf/treningi-po-dnevih-1-stran.pdf", naslov: "Treningi po dnevih – vsak na 1 strani A4", opis: "69 strani, barvno po obdobjih in ciljih" },
    { href: "/pdf/program-2027-po-dnevih.pdf", naslov: "Program 2027 po dnevih – vse vaje z opisom", opis: "69 treningov, 317 strani, diagrami" },
    { href: "/pdf/periodizacija-vaj-barve.pdf", naslov: "Vaje po periodizaciji v barvah", opis: "380 vaj, barve obdobij in ciljev" },
    { href: "/pdf/prirocnik-t2b.pdf", naslov: "Tedenski priročnik T2-B", opis: "naslovnica, kontrolni list, 4 treningi" },
  ] },
  { naslov: "Priročniki vaj", ikona: "📘", dok: [
    { href: "/pdf/razvojna-baza.pdf", naslov: "Baza vaj po pozicijah", opis: "vse razvojne vaje z diagrami" },
    { href: "/pdf/ball-mastery.pdf", naslov: "Ball Mastery", opis: "72 vaj obvladovanja žoge" },
    { href: "/pdf/kondicija-z-zogo.pdf", naslov: "Kondicija z žogo", opis: "15 vaj" },
    { href: "/pdf/kondicija-u15.pdf", naslov: "Kondicijski modul U-15", opis: "8 področij z diagrami" },
    { href: "/pdf/tehnika-u15.pdf", naslov: "Tehnični modul U-15", opis: "5 vaj z diagrami" },
    { href: "/pdf/taktika-u15.pdf", naslov: "Taktični modul 1-4-3-3", opis: "6 situacij z diagrami" },
    { href: "/pdf/proti-sistemi.pdf", naslov: "Naš 1-4-3-3 proti drugim sistemom", opis: "skice in rešitve" },
  ] },
];

/** Vsi PDF-ji aplikacije na enem mestu, po skupinah. */
export default function VsiPdf() {
  const mod = moduli.filter((m) => PDF_MODULI[m.id]);
  return (
    <section id="vsi-pdf" className="mt-6 scroll-mt-24 rounded-2xl border border-slate-700 bg-slate-900/60 p-4 sm:p-5">
      <h2 className="text-xl font-bold">📄 Vsi PDF-ji</h2>
      <p className="mt-1 text-sm text-slate-400">Vsi dokumenti za tisk na enem mestu. PDF posameznega treninga je pri treningu (gumb »PDF«) – <Link href="/treningi" className="text-blue-300 hover:underline">Vsi treningi →</Link></p>
      <div className="mt-4 grid gap-5 lg:grid-cols-3">
        {SKUPINE.map((s) => (
          <div key={s.naslov}>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-cyan-300">{s.ikona} {s.naslov}</h3>
            <ul className="space-y-1.5">{s.dok.map((d) => (
              <li key={d.href}><a href={d.href} target="_blank" rel="noopener noreferrer" data-pdf-prenos={d.href.split("/").pop()} className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 hover:border-blue-500">
                <span><span className="block text-sm font-semibold text-slate-100">{d.naslov}</span><span className="block text-xs text-slate-400">{d.opis}</span></span><span className="text-xs font-bold text-blue-300">PDF</span>
              </a></li>
            ))}</ul>
          </div>
        ))}
        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-widest text-cyan-300">🧩 Razvojni moduli ({mod.length})</h3>
          <details className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2">
            <summary className="cursor-pointer text-sm font-semibold text-slate-100">Pokaži PDF-je modulov</summary>
            <ul className="mt-2 space-y-1 text-sm">{mod.map((m) => (
              <li key={m.id}><a href={PDF_MODULI[m.id]} target="_blank" rel="noopener noreferrer" data-pdf-prenos={`Modul-${moduli.indexOf(m) + 1}-${m.id}.pdf`} className="text-slate-200 hover:text-blue-300 hover:underline">Modul {moduli.indexOf(m) + 1} · {m.naslov}</a></li>
            ))}</ul>
          </details>
        </div>
      </div>
    </section>
  );
}
