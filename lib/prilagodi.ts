// Podatki za orodje »Prilagodi trening prostoru«: treningi 2027 (cilj, obdobje, ogrevanje, vaje s potrebnim prostorom),
// banka zamenjav z istim ciljem in obdobjem ter vaje kondicije brez žoge za tekaško progo. Brez imen igralcev.
import { treningi } from "./treningi.ts";
import { obdobjeIzId } from "./obdobja.ts";
import { PM_VAJE } from "./pomocnik.ts";
import { KBZ_VAJE } from "./kondicija-brez-zoge.ts";

const minute = (s: string) => { const m = String(s).match(/(\d+):(\d+)/); return m ? +m[1] * 60 + +m[2] : +(String(s).match(/\d+/)?.[0] ?? 0); };
const kratko = (s: string | undefined, n: number) => { const t = String(s ?? "").replace(/\s+/g, " ").trim(); return t.length <= n ? t : t.slice(0, n).replace(/\s\S*$/, "") + " …"; };
const DNI = ["ned", "pon", "tor", "sre", "čet", "pet", "sob"];

export type PrVaja = { st: number; n: string; d: string; m: number; c: string; p: string; pl: number; dol: number; prostor: string; igralci: string; cilj: string; rA: string; rC: string; prog: string };
export type PrTrening = { id: string; dan: string; o: string; teden: string; tema: string; cilj: string; trajanje: number; ura: string; lokacija: string; ogr: string; ogrDeli: string[]; vaje: PrVaja[] };
export type PrBanka = { id: string; o: string; c: string; p: string; m: number; n: string; pl: number; dol: number; cilj: string };
export type PrKbz = { id: string; n: string; blok: string; tedni: string[]; m: number; namen: string; prostor: string };

/** Potreben prostor vaje (m²) in najdaljša stranica enega polja (m) iz opisa prostora; sicer iz diagrama. */
export function potreba(prostor: string, s = 30, v = 30): { pl: number; dol: number } {
  const t = prostor.toLowerCase().replace(/,(\d)/g, ".$1");
  if (/^rob igrišča|ob robu igrišča/.test(t)) return { pl: 0, dol: 0 };
  const st = t.match(/(\d+)\s+(?:vzporedn\w+\s+)?(?:polj|kvadrat|kanal|mrež|igrišč|polovic|prog|postaj|koridor|peterokotnik)\w*\s+(?:po\s+)?(\d+(?:\.\d+)?)\s*×\s*(\d+(?:\.\d+)?)/);
  if (st) return { pl: Math.round(+st[1] * +st[2] * +st[3]), dol: Math.max(+st[2], +st[3]) };
  const ab = t.match(/(\d+(?:\.\d+)?)\s*×\s*(\d+(?:\.\d+)?)/);
  if (ab) return { pl: Math.round(+ab[1] * +ab[2]), dol: Math.max(+ab[1], +ab[2]) };
  if (/celo igrišče/.test(t)) return { pl: 7000, dol: 100 };
  if (/polovic\w* igrišča/.test(t)) return { pl: 1950, dol: 65 };
  if (/ob igrišču|garderob/.test(t)) return { pl: 0, dol: 0 };
  return { pl: s * v, dol: Math.max(s, v) };
}

const poNaslovu = new Map(PM_VAJE.map((v) => [v.n, v]));
const meraVaje = new Map<string, { pl: number; dol: number }>();

const tr = treningi.filter((t) => /^2027-/.test(t.id) && t.id >= "2027-01-11").sort((a, b) => a.id.localeCompare(b.id));

export const PR_TRENINGI: PrTrening[] = tr.map((t) => {
  const d = new Date(t.id.slice(0, 10) + "T12:00:00Z");
  const o = obdobjeIzId(t.id)?.kljuc ?? "tek";
  return {
    id: t.id,
    dan: `${DNI[d.getUTCDay()]} ${d.getUTCDate()}. ${d.getUTCMonth() + 1}.${t.id.endsWith("-b") ? " (B)" : ""}`,
    o,
    teden: t.sklop?.match(/\b([TP]\d{1,2})\b/)?.[1] ?? "",
    tema: kratko(t.tema, 160),
    cilj: kratko(t.ciljTreninga, 200),
    trajanje: t.trajanje,
    ura: t.ura,
    lokacija: t.lokacija,
    ogr: t.ogrevanje ? (t.ogrevanje.tip === "Test" ? "standardizirano pred testom" : `zaporedje ${t.ogrevanje.zaporedje}${t.ogrevanje.skrajsano ? " (skrajšano)" : ""} · priprava: ${t.ogrevanje.tip.toLowerCase()}`) : "",
    ogrDeli: t.ogrevanje ? t.ogrevanje.deli.map((x) => `${x.ime} ${x.min}: ${x.vaje.slice(0, 3).join("; ")}`) : [],
    vaje: t.vaje.map((v) => {
      const n = v.naslov.replace(/\s+/g, " ").trim();
      const pm = poNaslovu.get(n);
      const mera = potreba(v.prostor ?? "", v.diagram?.sirina, v.diagram?.visina);
      if (!meraVaje.has(n)) meraVaje.set(n, mera);
      return { st: v.st, n, d: v.del ?? "glavni", m: Math.max(0, minute(v.konec) - minute(v.zacetek)), c: pm?.c ?? (v.del === "uvodni" || v.del === "zakljucni" ? "uvod" : "taktika"), p: pm?.p ?? "", ...mera, prostor: kratko(v.prostor, 120), igralci: kratko(v.igralci, 100), cilj: kratko(v.cilj, 150), rA: kratko(v.abc?.A, 110), rC: kratko(v.abc?.C, 110), prog: kratko(v.progresija?.[0], 110) };
    }),
  };
});

export const PR_BANKA: PrBanka[] = PM_VAJE.filter((v) => v.d === "glavni").map((v) => {
  const mera = meraVaje.get(v.n) ?? potreba(v.prostor);
  return { id: v.id, o: v.o, c: v.c, p: v.p, m: v.m, n: v.n, ...mera, cilj: v.cilj };
});

export const PR_KBZ: PrKbz[] = KBZ_VAJE.map((v) => ({ id: v.id, n: v.naslov, blok: v.blok, tedni: v.tedni, m: v.minute, namen: kratko(v.namen, 140), prostor: kratko(v.prostor, 100) }));
