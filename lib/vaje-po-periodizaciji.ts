// Kazalo vseh vaj po periodizaciji: steber → podsegment, obdobje (december, priprave T1–T9, pomlad P1–P13), dan (MD).
// Vir so naši treningi (lib/treningi) in vaje kondicije z žogo; razvrstitev je po naslovu in delu treninga.
import { treningi } from "./treningi.ts";
import { KOND_VAJE } from "./kondicija-z-zogo.ts";
import { KBZ_VAJE, tedniOznaka } from "./kondicija-brez-zoge.ts";
import { BANKA_VAJ } from "./banka-vaj.ts";
import { LESTVICA_VAJ } from "./lestvica-vaj.ts";

export type Podsegment = { id: string; naslov: string; vzorec: RegExp };
export type Steber = { id: string; naslov: string; ikona: string; opis: string; pod: Podsegment[] };

export const STEBRI: Steber[] = [
  { id: "kondicija", naslov: "Kondicija", ikona: "🏃", opis: "Vzdržljivost, hitrost, moč in obnova – z žogo in brez nje", pod: [
    { id: "aerobna", naslov: "Aerobna moč", vzorec: /15\/15|30-15|aerob|[Pp]odajni krog|neprekinjen|VIFT/ },
    { id: "male-igre", naslov: "Male igre (specialna vzdržljivost)", vzorec: /SSG|[Mm]ale igre|\b[234]v[234]\b|[Ss]pecialna vzdržljivost|[Tt]urnir/ },
    { id: "hitrost", naslov: "Hitrost in pospešek", vzorec: /[Šš]print|[Pp]ospeš|[Hh]itrost|[Ll]eteč|[Rr]eakcij/ },
    { id: "rsa", naslov: "Ponavljajoči šprinti", vzorec: /RSA|[Pp]onavljajoč|[Hh]itrostna vzdržljivost/ },
    { id: "moc", naslov: "Moč, pliometrija, preventiva", vzorec: /[Mm]oč|[Pp]liometr|[Oo]driv|[Nn]ordijsk|[Pp]reventiv/ },
    { id: "obnova", naslov: "Obnova in ohlajanje", vzorec: /[Oo]hlajanje|[Oo]bnov|[Rr]egener|nizke intenzivnosti|brez točkovanja/ },
  ] },
  { id: "tehnika", naslov: "Tehnika", ikona: "🎯", opis: "Ogrevanje, rondo, podaja in sprejem, 1v1, zaključevanje", pod: [
    { id: "ogrevanje", naslov: "Ogrevanje in aktivacija", vzorec: /[Oo]grevanje|[Aa]ktivacija/ },
    { id: "rondo", naslov: "Rondo in posest", vzorec: /[Rr]ondo|[Pp]osest/ },
    { id: "podaja", naslov: "Podaja, sprejem, prvi dotik", vzorec: /[Pp]odaj|[Ss]prejem|prvi dotik|[Ss]kenir|[Oo]bvladovanje žoge|[Vv]odenje|tehnične postaje|[Kk]lic »|[Tt]rojke/ },
    { id: "1v1", naslov: "1v1 in finta", vzorec: /1v1|1 proti 1|[Ff]inta|[Dd]vobo/ },
    { id: "zakljucek", naslov: "Zaključevanje", vzorec: /[Zz]aključ|[Ss]trel|[Pp]redlož/ },
  ] },
  { id: "taktika", naslov: "Taktika 1-4-3-3", ikona: "🧠", opis: "Faze in trenutki igre v našem modelu", pod: [
    { id: "gradnja", naslov: "Gradnja in igra med linijami", vzorec: /[Gg]radnj|[Ii]zhod|prvo tretjino|[Pp]rosti centralni|[Vv]ezna trojka|[Tt]retji igralec|[Mm]enjava strani|[Pp]ozicijsk|[Uu]čni cikel|med linijami|[Uu]smerjena igra|[Kk]oridor|polprostor|[Cc]entralnih branilcev/ },
    { id: "napad", naslov: "Napad in kombinacije", vzorec: /[Nn]apad|[Kk]ombinacij|[Pp]rekrivanj|2 proti 1|3 proti 2|[Kk]ril|[Bb]ok/ },
    { id: "pritisk", naslov: "Pritisk in protipritisk", vzorec: /[Pp]ritisk|[Pp]resing|[Oo]svoji/ },
    { id: "obramba", naslov: "Obramba in blok", vzorec: /[Oo]bramb|[Bb]lok|[Ll]inija štirih|[Kk]ompaktn|[Zz]avarovanj|[Pp]okrivanj|[Bb]ranjen|[Zz]apiranj/ },
    { id: "prehodi", naslov: "Prehodi", vzorec: /[Pp]rehod|[Pp]rotinapad|[Vv]alov/ },
    { id: "standardne", naslov: "Standardne situacije", vzorec: /[Ss]tandardn|\b[Kk]ot[ia]?\b|[Pp]rosti stre|[Pp]rekinitv|[Aa]vt\b|[Ee]najstmetr/ },
    { id: "igra", naslov: "Igra in interna tekma", vzorec: /[Ii]gra \d+ ?v ?\d+|[Ii]nterna igra|[Pp]rosta igra|\b\d+v\d+\b/ },
  ] },
  { id: "vratarji", naslov: "Vratarji", ikona: "🧤", opis: "Program vratarjev na vsakem treningu", pod: [
    { id: "vratarji", naslov: "Program vratarjev", vzorec: /$^/ },
  ] },
];

export type Obdobje = "december" | "priprave" | "pomlad" | "vse";
export type VnosVaje = {
  naslov: string; href: string; obdobje: Obdobje; teden: string; md: string; datum: string; minute: string;
  del: string; prostor: string; igralci: string; opis: string; stebri: string[]; pod: string[]; kljuc: string;
};

const DEL: Record<string, string> = { uvodni: "uvodni del", glavni: "glavni del", zakljucni: "zaključni del" };
const kratko = (s: string, n = 150) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + " …" : s);
const datumKratko = (d: string) => d.replace(/\s*\(.*$/, "").replace(/ 20\d\d$/, "");

function obdobjeOd(id: string): Obdobje {
  if (/^2027-/.test(id)) return id < "2027-03-14" ? "priprave" : "pomlad";
  return "december";
}

export function razvrsti(naslov: string, del: string): { stebri: string[]; pod: string[] } {
  const pod: string[] = [], stebri = new Set<string>();
  for (const s of STEBRI) for (const p of s.pod) if (p.vzorec.test(naslov)) { pod.push(p.id); stebri.add(s.id); }
  if (del === "uvodni" && !pod.includes("ogrevanje")) { pod.push("ogrevanje"); stebri.add("tehnika"); }
  if (del === "zakljucni" && !pod.length) { pod.push("obnova"); stebri.add("kondicija"); }
  return { stebri: [...stebri], pod };
}

export function kazaloVaj(): VnosVaje[] {
  const out: VnosVaje[] = [];
  for (const k of KOND_VAJE) {
    const r = razvrsti(k.naslov + " " + k.kategorija, "glavni");
    const st = new Set(["kondicija", ...r.stebri]), pod = new Set(r.pod);
    if (k.kategorija === "Aerobna moč") pod.add("aerobna");
    if (k.kategorija === "Aerobno-anaerobna") pod.add("male-igre");
    if (/šprint|Hitrostna/.test(k.kategorija)) pod.add("rsa");
    if (k.kategorija === "Obnova in aktivacija") pod.add("obnova");
    out.push({ naslov: k.naslov, href: `/priprave#kond-${k.id}`, obdobje: "priprave", teden: k.tedni, md: "", datum: "Kondicija z žogo",
      minute: k.odmerek, del: "glavni del", prostor: k.prostor, igralci: k.igralci, opis: kratko(k.namen), stebri: [...st], pod: [...pod],
      kljuc: `${k.naslov} ${k.namen} ${k.kategorija}`.toLowerCase() });
  }
  const POD_KBZ: Record<string, string[]> = { hitrost: ["hitrost"], moc: ["moc"], rsa: ["rsa"], preventiva: ["moc"], test: ["hitrost"], zaznavanje: ["podaja", "ogrevanje"] };
  for (const k of KBZ_VAJE) {
    const pod = k.id === "kbz-blok-hitrost-moc" ? ["hitrost", "moc"] : POD_KBZ[k.blok];
    out.push({ naslov: k.naslov, href: `/priprave#${k.id}`, obdobje: "priprave", teden: tedniOznaka(k.tedni),
      md: "", datum: "Kondicija brez žoge", minute: `≈ ${k.minute} min`, del: "kondicijski blok", prostor: kratko(k.prostor, 70), igralci: "28 + 3",
      opis: kratko(k.namen), stebri: k.blok === "zaznavanje" ? ["tehnika"] : ["kondicija"], pod, kljuc: `${k.naslov} ${k.namen} ${k.kategorija}`.toLowerCase() });
  }
  for (const b of [...BANKA_VAJ, ...LESTVICA_VAJ]) {
    const st = new Set(STEBRI.filter((s) => s.pod.some((p) => b.pod.includes(p.id))).map((s) => s.id));
    out.push({ naslov: b.naslov, href: `/vaje-po-periodizaciji#${b.id}`, obdobje: "vse", teden: b.tedni, md: b.md[0], datum: b.id.startsWith("lv-") ? "Metodična lestvica" : "Banka vaj", minute: `≈ ${b.minute} min`,
      del: b.pod.includes("ogrevanje") || b.id === "bv-rondo-63-klici" ? "uvodni del" : "glavni del", prostor: kratko(b.prostor, 70), igralci: "28 + 3", opis: kratko(b.namen), stebri: [...st], pod: b.pod, kljuc: `${b.naslov} ${b.namen} ${b.skupina}`.toLowerCase() });
  }
  for (const t of treningi) {
    const ob = obdobjeOd(t.id);
    const teden = t.sklop?.match(/\b([TP]\d{1,2})\b/)?.[1] ?? (ob === "december" ? (/^\d/.test(t.id) ? "December" : "Predloga") : "");
    const md = t.datum.match(/MD[-+]\d/)?.[0] ?? "";
    for (const v of t.vaje) {
      const r = razvrsti(v.naslov, v.del ?? "");
      out.push({ naslov: v.naslov, href: `/treningi/${t.id}#${t.id}-vaja-${v.st}`, obdobje: ob, teden, md, datum: datumKratko(t.datum),
        minute: `${v.zacetek}–${v.konec}`, del: DEL[v.del ?? ""] ?? "", prostor: kratko(v.prostor ?? "", 70), igralci: kratko(v.igralci ?? "", 60),
        opis: kratko(v.cilj ?? ""), stebri: r.stebri, pod: r.pod, kljuc: `${v.naslov} ${v.cilj ?? ""} ${t.tema ?? ""}`.toLowerCase() });
    }
    if (t.vratarji?.length) out.push({ naslov: `Program vratarjev – ${t.tema ? kratko(t.tema, 70) : "trening"}`, href: `/treningi/${t.id}`, obdobje: ob, teden, md,
      datum: datumKratko(t.datum), minute: `${t.trajanje} min`, del: "vratarji", prostor: "", igralci: "3 vratarji", opis: kratko(t.vratarji.join(" · ")),
      stebri: ["vratarji"], pod: ["vratarji"], kljuc: `vratarji ${t.vratarji.join(" ")}`.toLowerCase() });
  }
  return out;
}
