import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import { IME_STRANI, EKIPA } from "@/lib/sistem";
import { treningi } from "@/lib/treningi";
import { vseTekme } from "@/lib/tekme";
import ZaganjalnikSkripte from "../components/ZaganjalnikSkripte";
import { skriptaShramba } from "../components/shramba";

export const metadata: Metadata = {
  title: `AI agenti – ${IME_STRANI}`,
  description: `Pomočniki štaba za ${EKIPA}: diagnostika, vaje, obremenitev, časovnica in izvoz`,
};

// Pošten opis: pomočniki delujejo po pravilih v brskalniku, brez pošiljanja podatkov in brez jezikovnega modela.
const AGENTI: { ime: string; ikona: string; naloga: string; vhod: string; izhod: string; href: string; gumb: string; prompt: string }[] = [
  {
    ime: "Diagnostik",
    ikona: "✚",
    naloga: "Od problema na tekmi do hipotez o vzroku in preverljivega merila.",
    vhod: "problem, opažanja, nasprotnikov pritisk",
    izhod: "hipoteze z razlago, kaj še manjka, merilo pred/po",
    href: "/analiziraj",
    gumb: "Odpri diagnostiko",
    prompt: "Si analitik nogometne igre. Iz podatkov spodaj postavi 3 hipoteze o vzroku glavnega problema na zadnji tekmi, za vsako navedi, kaj bi jo potrdilo ali ovrglo, in predlagaj eno merljivo merilo pred/po za naslednjo tekmo.",
  },
  {
    ime: "Generator vaj",
    ikona: "▦",
    naloga: "Za izbrano hipotezo sestavi vajo z diagramom.",
    vhod: "število igralcev, čas, raven A/B/C",
    izhod: "vaja s prostorom, pravili, progresijo in diagramom",
    href: "/analiziraj",
    gumb: "Sestavi vajo",
    prompt: "Si trener mladinskega nogometa. Za glavni problem iz podatkov spodaj sestavi 2 vaji (prostor, igralci, pravila, točkovanje, poudarki, progresija, regresija, napake s popravki, ravni A/B/C) za 28 igralcev in 3 vratarje na igrišču 65 × 30 m.",
  },
  {
    ime: "Opozorilo tekma–trening",
    ikona: "⚠",
    naloga: "Opozori, ko je trening po tekmi pretežek za igralce z veliko minutami.",
    vhod: "minute na tekmi, gostota igre, dan po tekmi",
    izhod: "priporočena obremenitev in dopolnilni trening",
    href: "/obremenitev",
    gumb: "Preveri obremenitev",
    prompt: "Si kondicijski trener mladinskega nogometa (U-15). Iz podatkov spodaj oceni, ali je obremenitev naslednjih treningov po tekmi primerna, in predlagaj prilagoditve za igralce z veliko minutami (brez odraslih intervalnih protokolov).",
  },
  {
    ime: "Minute × gostota",
    ikona: "◷",
    naloga: "Iz minut in gostote igre predlaga dopolnilni trening za MD+1.",
    vhod: "odigrane minute, ocena gostote",
    izhod: "obseg in vsebina dopolnilnega treninga",
    href: "/obremenitev#minute-gostota",
    gumb: "Odpri tabelo",
    prompt: "Si kondicijski trener mladinskega nogometa (U-15). Iz podatkov spodaj predlagaj dopolnilni trening MD+1 za igralce z malo minutami: obseg, vsebina, intenzivnost.",
  },
  {
    ime: "Kontrola časovnice",
    ikona: "▤",
    naloga: "Pri novem treningu preveri, da se časi vaj ujemajo in seštejejo v trajanje.",
    vhod: "vaje z začetkom, koncem in minutami",
    izhod: "opozorila o prekrivanju ali luknjah",
    href: "/nov-trening",
    gumb: "Nov trening",
    prompt: "Si pomočnik trenerja. Preveri spodnje treninge: ali se časi vaj ujemajo, ali je razmerje uvodni/glavni/zaključni del smiselno in ali je dovolj časa za prehode med vajami. Predlagaj popravke.",
  },
  {
    ime: "Izvoz v PDF",
    ikona: "▥",
    naloga: "Trening pripravi za tisk: pregled in vaje z diagrami na 3–4 straneh.",
    vhod: "katerikoli trening",
    izhod: "pregleden list za igrišče (tisk ali PDF iz brskalnika)",
    href: "/treningi",
    gumb: "Izberi trening",
    prompt: "Si pomočnik trenerja. Iz spodnjih treningov pripravi pregleden list za igrišče (eno stran na trening): časovnica, postavitev, ključni poudarki, merila uspeha.",
  },
];

// Gumb »Kopiraj prompt za AI«: sestavi prompt iz trenutnih podatkov (statični treningi in tekme + tvoja zasebna shramba).
// Imena igralcev se nikoli ne vključijo – samo ekipni kazalniki, analiza tekme in številke.
const skriptaPrompt = `(function () {
  var koren = document.getElementById("ag-prompt"); if (!koren || koren.dataset.zagnano) return; koren.dataset.zagnano = "1";
  var S = window.U15Shramba, TR = JSON.parse(koren.dataset.treningi), TK = JSON.parse(koren.dataset.tekme);
  var d = new Date(), danes = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  function sestavi(naloga) {
    function sveze(k) { return S ? S.nalozi(k).then(function () { return S.dobi(k); }) : Promise.resolve(null); }
    var p = [sveze("analize-tekem"), sveze("tekme")];
    return Promise.all(p).then(function (r) {
      var A = r[0] || {}, T = (r[1] && r[1].seznam) || [];
      var nasl = TR.filter(function (t) { return t.id >= danes; }).slice(0, 3);
      var zad = TK.filter(function (t) { return t.rezultat && t.datum <= danes; }).pop();
      var prih = TK.filter(function (t) { return t.datum >= danes; })[0];
      var an = Object.keys(A).map(function (k) { return A[k]; }).sort(function (a, b) { return String(b.datum).localeCompare(String(a.datum)); })[0];
      var rocne = T.filter(function (t) { return t.v; }).slice(-3).map(function (t) {
        var kaz = Object.keys(t.v).filter(function (k) { return t.v[k]; }).map(function (k) { return k + " = " + t.v[k]; }).join(", ");
        return "- " + (t.datum || "?") + " proti " + (t.nasprotnik || "?") + (t.rezultat ? " " + t.rezultat : "") + (kaz ? ": " + kaz : "");
      });
      var L = [naloga, "", "KONTEKST: NK Ljubljana U-15, sistem 1-4-3-3, 28 igralcev + 3 vratarji, zimsko igrišče 65 × 30 m. Starost 14–15 let: glava največ ~16 skokov na igralca na trening, drsni start samo s strani. Igralci samo s številkami, brez imen.", ""];
      if (zad) L.push("ZADNJA TEKMA: " + zad.datum + " " + zad.domaci + " " + zad.rezultat + " " + zad.gostje);
      if (an) { L.push("MOJA ANALIZA (" + an.datum + "): goli – " + (an.goli || "–")); (an.opazanja || []).filter(Boolean).forEach(function (o) { L.push("- opažanje: " + o); }); (an.kazalniki || []).filter(function (k) { return k.naziv; }).forEach(function (k) { L.push("- kazalnik: " + k.naziv + " = " + (k.vrednost || "?")); }); }
      if (rocne.length) { L.push("KAZALNIKI ZADNJIH TEKEM (vnos na strani Tekme):"); L = L.concat(rocne); }
      if (prih) L.push("NASLEDNJA TEKMA: " + prih.dan + " – " + prih.tekmovanje + (prih.potrdi ? " (termin še ni potrjen)" : ""));
      if (nasl.length) { L.push("NASLEDNJI TRENINGI:"); nasl.forEach(function (t) { L.push("- " + t.datum + " (" + t.trajanje + " min): " + t.tema); t.vaje.forEach(function (v) { L.push("    " + v); }); }); }
      L.push("", "Odgovori v slovenščini, konkretno in po točkah.");
      return L.join("\\n");
    });
  }
  koren.addEventListener("click", function (e) {
    var b = e.target.closest("[data-prompt]"); if (!b) return;
    var st = b.parentNode.querySelector("[data-prompt-stanje]");
    sestavi(b.getAttribute("data-prompt")).then(function (txt) {
      function rocno() { var t = document.createElement("textarea"); t.value = txt; t.rows = 12; t.className = "mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-xs text-slate-200"; b.parentNode.parentNode.appendChild(t); t.select(); st.textContent = "Označeno – kopiraj z Ctrl+C / Kopiraj."; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { st.textContent = "✓ Prompt kopiran – prilepi ga v AI orodje."; }, rocno); else rocno();
    });
  });
})();`;

export default function AgentiPage() {
  const naslednji = treningi.filter((t) => /^\d/.test(t.id)).map((t) => ({ id: t.id, datum: t.datum, trajanje: t.trajanje, tema: t.tema, vaje: t.vaje.map((v) => `${v.zacetek}–${v.konec} ${v.naslov}`) }));
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">AI Trener Jani · pomočniki</p>
        <h1 className="mt-2 text-4xl font-bold">AI agenti</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Šest pomočnikov za trenerja. Delujejo po pravilih metodike v tem brskalniku: nič se ne pošilja drugam, vsak predlog ima razlago, odločitev ostane trenerju.
        </p>
        <a href="/pomocnik" className="mt-6 block rounded-xl border border-blue-700 bg-blue-950/30 p-4 hover:border-blue-500"><span className="font-bold text-blue-100">Novo: AI pomočnik – teden treningov →</span><span className="block text-sm text-slate-300">Vpiši urnik tedna, pomočnik sestavi treninge iz banke vaj po periodizaciji (deluje v aplikaciji na claude.ai).</span></a>
        <div id="ag-prompt" data-treningi={JSON.stringify(naslednji)} data-tekme={JSON.stringify(vseTekme)} className="mt-8 grid gap-4 md:grid-cols-2">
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
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a href={a.href} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">{a.gumb} →</a>
                <button type="button" data-prompt={a.prompt} className="rounded-lg border border-emerald-600 px-4 py-2 text-sm font-semibold text-emerald-200 hover:bg-emerald-900/40">Kopiraj prompt za AI</button>
                <span data-prompt-stanje="" className="text-xs text-emerald-300" />
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 rounded-xl border border-amber-900/60 bg-amber-950/30 p-4 text-sm text-amber-100">
          Pomočniki ne nadomestijo opazovanja. Predlog je hipoteza – preveri ga na treningu in z merilom na naslednjih tekmah.
          »Kopiraj prompt za AI« sestavi besedilo iz trenutnih treningov, tekem in tvoje analize – brez imen igralcev; prilepiš ga v AI orodje po izbiri.
        </p>
        <ZaganjalnikSkripte koda={skriptaShramba + skriptaPrompt} />
      </main>
    </>
  );
}
