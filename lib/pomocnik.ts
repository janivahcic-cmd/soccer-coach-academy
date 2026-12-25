// Podatki za AI pomočnika: banka vaj 2027 (unikatne vaje s cilji) in tedenski načrt periodizacije.
// Brez imen igralcev – samo vsebina treningov.
import { treningi } from "./treningi.ts";
import { STEBRI, razvrsti } from "./vaje-po-periodizaciji.ts";
import { LESTVICA_VAJ } from "./lestvica-vaj.ts";
import { obdobjeIzId } from "./obdobja.ts";

const PREDNOST = ["standardne", "rsa", "1v1", "pritisk", "obramba", "prehodi", "gradnja", "zakljucek", "napad", "hitrost", "rondo", "podaja", "moc", "male-igre", "aerobna", "igra", "ogrevanje", "obnova"];
const podIme = (id: string) => STEBRI.flatMap((s) => s.pod).find((p) => p.id === id)?.naslov ?? "Igra";
const minute = (s: string) => { const m = String(s).match(/(\d+):(\d+)/); return m ? +m[1] * 60 + +m[2] : +(String(s).match(/\d+/)?.[0] ?? 0); };
const kratko = (s: string | undefined, n: number) => { const t = String(s ?? "").replace(/\s+/g, " ").trim(); return t.length <= n ? t : t.slice(0, n).replace(/\s\S*$/, "") + " …"; };

export type PmVaja = { id: string; o: string; c: string; p: string; m: number; d: string; n: string; cilj: string; prostor: string; igralci: string; intervali: string };
export type PmTeden = { pon: string; o: string; tema: string[]; vaje: number[] };

const tr = treningi.filter((t) => /^2027-/.test(t.id) && t.id >= "2027-01-11").sort((a, b) => a.id.localeCompare(b.id));

const videne = new Set<string>();
export const PM_VAJE: PmVaja[] = [];
const ponedeljek = (iso: string) => { const d = new Date(iso.slice(0, 10) + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
const tedni = new Map<string, PmTeden>();

for (const t of tr) {
  const o = obdobjeIzId(t.id)?.kljuc ?? "tek";
  const pon = ponedeljek(t.id);
  if (!tedni.has(pon)) tedni.set(pon, { pon, o, tema: [], vaje: [] });
  const ted = tedni.get(pon)!;
  ted.tema.push(kratko(t.tema, 110));
  for (const v of t.vaje) {
    const id = `${t.id}-${v.st}`;
    const kljuc = v.naslov.replace(/\s+/g, " ").trim();
    if (videne.has(kljuc)) { const i = PM_VAJE.findIndex((x) => x.n === kljuc); if (!ted.vaje.includes(i)) ted.vaje.push(i); continue; }
    videne.add(kljuc);
    ted.vaje.push(PM_VAJE.length);
    const r = razvrsti(v.naslov, v.del ?? "");
    const lv = LESTVICA_VAJ.find((l) => l.naslov === v.naslov);
    const vsi = lv ? lv.pod : r.pod;
    let pod = v.del === "uvodni" ? "ogrevanje" : v.del === "zakljucni" ? "obnova" : /[Ii]zbijanje|[Oo]dvzem/.test(v.naslov) ? "obramba" : PREDNOST.find((x) => vsi.includes(x)) ?? vsi[0] ?? "igra";
    let c = STEBRI.find((s) => s.pod.some((p) => p.id === pod))?.id ?? "taktika";
    if (/^Fartlek|[Vv]zdržljivost|[Ii]ntervaln|[Pp]onavljaln|[Kk]ontrastn|30-15|[Pp]oligon z žogo/.test(v.naslov)) { c = "kondicija"; pod = /[Kk]ontrastn|[Mm]oč/.test(v.naslov) ? "moc" : "aerobna"; }
    else if (pod === "ogrevanje" || pod === "obnova") c = "uvod";
    PM_VAJE.push({
      id, o, c, p: podIme(pod), m: Math.max(0, minute(v.konec) - minute(v.zacetek)), d: v.del ?? "glavni", n: kljuc,
      cilj: kratko(v.cilj, 160), prostor: kratko(v.prostor, 110), igralci: kratko(v.igralci, 110), intervali: kratko(v.intervali, 110),
    });
  }
}
export const PM_TEDNI: PmTeden[] = [...tedni.values()];
