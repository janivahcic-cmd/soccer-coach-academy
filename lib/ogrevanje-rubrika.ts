// Rubrika »Ogrevanje« na vrhu vsakega treninga 2027: ogrevanje, ki pripada datumu in periodizaciji
// (zaporedje A/B/C po tipu dneva, blok priprav, priprava po tipu dneva) + uskladitev časov, da ima vsako
// ogrevanje vse 4 dele (segrevanje, mobilnost, aktivacija, priprava). Brez imen igralcev.
import { drazljajIzNaslova } from "./pomlad-raznolikost.ts";
import { ogrevanjeDeli, ogrevanjePriprava, ogrevanjeTreningov, IZBOR_MOB, IZBOR_AKT, type Zaporedje, type TipPriprave } from "./ogrevanje.ts";

export type DelRubrike = { ime: string; min: string; vaje: string[] };
export type RubrikaOgrevanja = {
  zaporedje: Zaporedje;
  tip: TipPriprave | "Test";
  skrajsano: boolean;
  minut: number;
  blok: string;
  deli: DelRubrike[];
  opomba?: string;
};

type V = { st: number; naslov: string; zacetek: string; konec: string; del?: string; potek: string[]; izvedba?: string[]; intervali?: string; pravila: string[] };
type T = { id: string; vaje: V[]; ogrevanje?: RubrikaOgrevanja };

const STOLPEC: Record<Zaporedje, 1 | 2 | 3> = { A: 1, B: 2, C: 3 };
const malo = (s: string) => s.replace(/^./, (c) => c.toLowerCase());
const seg = (z: Zaporedje) => ogrevanjeDeli[0].vrstice.map((r) => r[STOLPEC[z]]);
const mob = (z: Zaporedje, n?: number) => IZBOR_MOB[z].slice(0, n).map((i) => ogrevanjeDeli[1].vrstice[i][STOLPEC[z]]);
const akt = (z: Zaporedje, n?: number) => IZBOR_AKT[z].slice(0, n).map((i) => `${ogrevanjeDeli[2].vrstice[i][0]}: ${malo(ogrevanjeDeli[2].vrstice[i][STOLPEC[z]])}`);
const prip = (tip: TipPriprave) => ogrevanjePriprava.find((p) => p.tip === tip)!.vsebina;

const dan = (id: string) => new Date(id.slice(0, 10) + "T12:00:00Z").getUTCDay();
const blokZa = (id: string) =>
  id < "2027-02-08" ? "Blok I (T1–T4): tehnika doskoka in drže, nižji poskoki"
  : id <= "2027-03-13" ? "Blok II (T5–T9): višji poskoki, enonožne in zaporedne različice"
  : "Tekmovalna sezona: vzdrževanje; pred hitrostjo vedno polna aktivacija, dan pred tekmo skrajšano";

/** Zaporedje in priprava po datumu (tip dneva v tednu in obdobje). */
export function zaporedjeZa(id: string): [Zaporedje, TipPriprave, boolean] {
  const m = ogrevanjeTreningov[id];
  if (m) return m;
  const d = dan(id);
  if (id > "2027-03-13") return d === 2 ? ["A", "Sprememba smeri", false] : d === 3 ? ["B", "Vzdržljivost", false] : ["B", "Pred igro (praksa)", true];
  return d === 1 ? ["A", "Sprememba smeri", false] : d === 4 ? ["C", "Pospešek", false] : d >= 5 || d === 0 ? ["B", "Pred igro (praksa)", true] : ["B", "Vzdržljivost", false];
}

const preventivaA = "Preventiva: nordijski upogib in kopenhagenska opora sta na ta dan v bloku moči (en odmerek na dan).";

/** Uskladi uvodno vajo (vsi 4 deli, isti skupni čas) in zapiše rubriko v trening. Teče zadnji v verigi. */
export function uskladiOgrevanja(treningi: T[]) {
  for (const t of treningi) {
    if (!/^2027-/.test(t.id) || t.id < "2027-01-11") continue;
    const v = t.vaje[0];
    if (!v || v.del !== "uvodni") continue;
    const [z, tip, skr] = zaporedjeZa(t.id);
    const blok = blokZa(t.id);
    const poskoki = t.id < "2027-02-08" ? " (nizko, tih doskok)" : t.id <= "2027-03-13" ? " (tudi enonožno)" : "";
    const mobT = mob(z, 3).join("; ");
    const sp = (a: string) => (/nizki/i.test(a) ? a : a + poskoki);
    const aktT = akt(z, 2).map(sp).join("; ");
    let r: Omit<RubrikaOgrevanja, "zaporedje" | "tip" | "skrajsano" | "blok"> | null = null;
    const n = v.naslov;

    if (/^Fartlek z žogo \(10'\)/.test(n)) {
      const korak = v.potek[2]?.replace(/^10'–15':\s*/, "").replace(/^dinamično raztezanje \(2 min\)(,| in)?\s*/i, "").replace(/^nato\s+/i, "") ?? "";
      const dodatek = tip === "Največja hitrost" ? " Ritmično »dribljanje« s stopali 2 × 15 m pred teki." : "";
      v.naslov = n.replace("(10')", "(8')").replace(/ \+ priprava:.*$/, ` + ogrevanje ${z} + priprava: ${tip.toLowerCase()}`);
      v.potek = [
        "0'–3': lahkotno vodenje, naloge vsakih 30 s (rez za 90°, podplat in obrat, 5 dotikov žongliranja).",
        "3'–8': igra tempa – 20 s lahkotno + 10 s srednje hitro vodenje proti stožcu in rez stran (10 ponovitev).",
        `8'–11': žoga ob stožec – mobilnost ${z}: ${mobT}; aktivacija ${z}: ${aktT}.${z === "A" ? " " + preventivaA : ""}`,
        `11'–15': priprava – ${tip.toLowerCase()}: ${korak.replace(/^./, (c) => c.toUpperCase())}${dodatek}`,
      ];
      v.intervali = `Fartlek z žogo 8′ (neprekinjeno, igra tempa) · mobilnost in aktivacija ${z} 3′ · priprava 4′ = 15′`;
      if (v.izvedba?.length) v.izvedba = [...v.izvedba.slice(0, -1), `Po 8 min žoga ob stožec: 3 min mobilnost in aktivacija ${z} (vodijo kapetani), nato 4 min priprave po zapisu.`];
      v.pravila = [...v.pravila.filter((p) => !/statičn/i.test(p)), "Brez statičnega raztezanja – mobilnost in aktivacija v gibanju."];
      const vv = v as V & { poudarki?: string[]; cilj?: string };
      if (vv.poudarki) vv.poudarki = vv.poudarki.map((p) => p.replace("vseh 10 min", "vseh 8 min"));
      r = { minut: 15, deli: [
        { ime: "Segrevanje z žogo", min: "8′", vaje: ["Lahkotno vodenje z nalogami (rez, podplat in obrat, žongliranje) – 3′", "Igra tempa: 20 s lahkotno + 10 s srednje hitro, rez stran – 5′"] },
        { ime: `Mobilnost ${z}`, min: "1½′", vaje: mob(z, 3) },
        { ime: `Aktivacija ${z}`, min: "1½′", vaje: [...akt(z, 2).map(sp), ...(z === "A" ? [preventivaA] : [])] },
        { ime: `Priprava – ${tip.toLowerCase()}`, min: "4′", vaje: [korak.replace(/^./, (c) => c.toUpperCase()), ...(dodatek ? [dodatek.trim()] : [])] },
      ] };
    } else if (/^Fartlek z žogo: vodenje z menjavo tempa/.test(n)) {
      v.potek = [
        "0'–4': lahkotno vodenje po celi polovici (notranji, zunanji del, obe nogi); vsakih 30 s trener zakliče nalogo: »rez« (oster rez za 90°), »podplat« (vlečenje nazaj in obrat), »5 dotikov« (žongliranje 5 dotikov in naprej).",
        `4'–6': mobilnost A z žogo v rokah: ${mob("A", 3).join("; ")} – po 10 m.`,
        `6'–8': aktivacija A: ${akt("A", 2).map(sp).join("; ")}.`,
        "8'–12': priprava – sprememba smeri z igro tempa: 20 s lahkotno vodenje + 10 s srednje hitro (ne šprint) proti stožcu in oster rez stran; 8 ponovitev brez prekinitve.",
      ];
      v.intervali = "4 min vodenje + 2 min mobilnost A + 2 min aktivacija A + 4 min igra tempa (neprekinjeno, 12 min)";
      if (v.izvedba?.length) v.izvedba = [v.izvedba[0], v.izvedba[1].replace("nadaljujejo z vodenjem.", "nadaljujejo z vodenjem (4 min)."), "Po 4 min igralci primejo žogo v roke: 2 min mobilnost A po 10 m naprej in nazaj, nato 2 min aktivacija A (nizki poskoki, doskok v polčep).", "Zadnje 4 min igra tempa: pisk = 10 s srednje hitro vodenje proti stožcu, drugi pisk = rez stran in 20 s lahkotno.", v.izvedba.at(-1)!];
      r = { minut: 12, deli: [
        { ime: "Segrevanje z žogo", min: "4′", vaje: ["Lahkotno vodenje z nalogami: rez, podplat in obrat, 5 dotikov žongliranja"] },
        { ime: "Mobilnost A", min: "2′", vaje: mob("A", 3) },
        { ime: "Aktivacija A", min: "2′", vaje: akt("A", 2).map(sp) },
        { ime: "Priprava – sprememba smeri", min: "4′", vaje: ["Igra tempa z žogo: 10 s srednje hitro proti stožcu in oster rez stran, 8 ponovitev"] },
      ], opomba: "Prvi dan priprav: 2. vaja (koordinacijski poligon z žogo) nadaljuje ogrevanje kot tehnično-koordinacijski del." };
    } else if (/^Dinamična tehnika po linijah/.test(n)) {
      v.intervali = "12 min: tek z žogo 2′ · mobilnost in aktivacija B 2′ · 3 × 2:20 tehnike z rastočim tempom (7′) · priprava – vzdržljivost 1′";
      v.potek = [...v.potek.map((p) => p.replace("Vsaka 3-minutna serija", "Vsaka serija (2:20)")), `Pred tehniko: mobilnost B (${mob("B", 3).join("; ")}) in aktivacija B (${akt("B", 2).map(sp).join("; ")}). Na koncu 2 stopnjevanji 40 m (70 %, 80 %).`];
      if (v.izvedba?.length) v.izvedba = [v.izvedba[0], "2 min lahkega teka z žogo, nato 2 min mobilnosti in aktivacije B (kolki, gležnji, nizki poskoki).", "3 serije po 2:20, med serijami 20 s za menjavo mest.", ...v.izvedba.slice(3), "Za konec 2 stopnjevanji 40 m (70 %, 80 %) – priprava za vzdržljivost."];
      r = { minut: 12, deli: [
        { ime: "Segrevanje z žogo", min: "2′", vaje: ["Lahek tek z žogo po liniji"] },
        { ime: "Mobilnost B", min: "1′", vaje: mob("B", 3) },
        { ime: "Aktivacija B", min: "1′", vaje: akt("B", 2).map(sp) },
        { ime: "Tehnika po linijah z rastočim tempom", min: "7′", vaje: ["Branilci: podaja 20–25 m, sprejem v smer, vodenje, podaja nazaj", "Vezni in napadalci: trikotnik, sprejem z obratom, odložitev tretjemu", "3 × 2:20 pri 50 %, 70 %, 85 %"] },
        { ime: "Priprava – vzdržljivost", min: "1′", vaje: prip("Vzdržljivost").slice(0, 1) },
      ] };
    } else if (/^Ogrevanje B \(skrajšano\) \+ rondo 5v2/.test(n)) {
      v.naslov = `Ogrevanje ${z} (skrajšano) + rondo 5v2`;
      v.potek = [
        `Segrevanje ${z} (3 min): ${seg(z).join("; ")}.`,
        `Mobilnost ${z} (2 min): ${mob(z, 3).join("; ")}.`,
        `Aktivacija ${z} (2 min): ${akt(z, 2).map(sp).join("; ")}.`,
        "Rondo 5v2: 3 serije po 2 min, 30 s odmora (7 min).",
        `Priprava – pred igro (1 min): ${prip("Pred igro (praksa)")[0]}`,
      ];
      v.intervali = `Zaporedje ${z}: segrevanje 3′ · mobilnost 2′ · aktivacija 2′ · rondo 5v2 3 × 2′ (7′) · priprava pred igro 1′ = 15′`;
      if (v.izvedba?.length) v.izvedba = [v.izvedba[0], `Segrevanje ${z} (3 min) in mobilnost ${z} (2 min) ob mrežah, nato aktivacija ${z} (2 min): nizki poskoki, poskoki v višino.`, v.izvedba[2], "Rondo 5v2: 3 serije po 2 min, 30 s odmora (7 min); kdor izgubi žogo, gre v sredino.", v.izvedba[4], "Za konec 1 min priprave pred igro: bočni korak → prekoračni → tek (5–5–20 m), L in D."];
      r = { minut: 15, deli: [
        { ime: `Segrevanje ${z}`, min: "3′", vaje: seg(z) },
        { ime: `Mobilnost ${z}`, min: "2′", vaje: mob(z, 3) },
        { ime: `Aktivacija ${z}`, min: "2′", vaje: akt(z, 2).map(sp) },
        { ime: "Rondo 5v2 (z žogo)", min: "7′", vaje: ["3 serije po 2 min, 30 s odmora; razcepna podaja = točka"] },
        { ime: "Priprava – pred igro", min: "1′", vaje: prip("Pred igro (praksa)") },
      ] };
    } else if (/^Ogrevanje z igralnimi oblikami – 4 postaje/.test(n)) {
      v.intervali = "Segrevanje B 1′ + mobilnost in aktivacija B 2′ · 4 postaje × 2′, 3 × 30 s menjava (9:30) · priprava – vzdržljivost 2:30 = 15′";
      v.potek = [`0'–3': segrevanje B v teku okoli postaj (1 min), mobilnost B (${mob("B", 3).join("; ")}) in aktivacija B (${akt("B", 2).map(sp).join("; ")}) – 2 min.`, ...v.potek, `12:30–15': priprava – vzdržljivost: ${prip("Vzdržljivost").join(" ")}`];
      if (v.izvedba?.length) v.izvedba = [v.izvedba[0], "1 min lahkega teka okoli postaj, nato 2 min mobilnosti in aktivacije B (brez statičnega raztezanja), nato pisk za začetek.", "Na vsaki postaji 2 min igre; branilci se menjajo po 40 s ali ob osvojitvi žoge.", v.izvedba[3], "Po 4 postajah 2 stopnjevanji 40–50 m (70 %, 80 %) in takoj prehod v glavni del."];
      v.pravila = v.pravila.map((p) => p.replace("V prvi minuti", "Na prvi postaji"));
      r = { minut: 15, deli: [
        { ime: "Segrevanje B", min: "1′", vaje: ["Lahek tek okoli postaj z bočnimi in prekoračnimi koraki"] },
        { ime: "Mobilnost in aktivacija B", min: "2′", vaje: [...mob("B", 3), ...akt("B", 2).map(sp)] },
        { ime: "Igralne oblike – 4 postaje", min: "9:30", vaje: ["P1 1 + 2 : 2", "P2 sredine 4 : 2 (tri barve)", "P3 3 : 1 z menjavo mest", "P4 2 + 2 : 2", "4 × 2′, 30 s menjava"] },
        { ime: "Priprava – vzdržljivost", min: "2:30", vaje: prip("Vzdržljivost") },
      ] };
    } else if (/^Ogrevanje: podajalni vzorec v dveh skupinah/.test(n)) {
      v.intervali = "12 min: tek z žogo 1′ · mobilnost in aktivacija B 2′ · 3 × 2:40 vzorec (50 %, 70 %, 85 %) · priprava – vzdržljivost 1′";
      v.potek = [`Pred vzorcem: mobilnost B (${mob("B", 3).join("; ")}) in aktivacija B (${akt("B", 2).join("; ")}).`, ...v.potek.map((p) => p.replace("4 pospeški po 15 m", "2 stopnjevanji 40 m (70 %, 80 %)"))];
      if (v.izvedba?.length) v.izvedba = [v.izvedba[0], "1 min tek z žogo, nato 2 min mobilnosti in aktivacije B.", "3 serije po 2:40 z rastočim tempom; trener popravlja orientacijo telesa.", "1 min priprave: 2 stopnjevanji 40 m (70 %, 80 %), nato pitje in prehod v glavni del."];
      r = { minut: 12, deli: [
        { ime: "Segrevanje z žogo", min: "1′", vaje: ["Lahek tek z žogo"] },
        { ime: "Mobilnost in aktivacija B", min: "2′", vaje: [...mob("B", 3), ...akt("B", 2)] },
        { ime: "Podajalni vzorec (5 koridorjev)", min: "8′", vaje: ["Štoper → bočni → osmica → krilo v globino → napadalec odloži osmici", "3 × 2:40 pri 50 %, 70 %, 85 %"] },
        { ime: "Priprava – vzdržljivost", min: "1′", vaje: prip("Vzdržljivost").slice(0, 1) },
      ] };
    } else if (/^Standardizirano ogrevanje pred testom/.test(n)) {
      r = { minut: 15, deli: [
        { ime: "Segrevanje A", min: "3½′", vaje: seg("A") },
        { ime: "Mobilnost A", min: "3½′", vaje: mob("A") },
        { ime: "Aktivacija", min: "4′", vaje: ["Doskok z zaustavitvijo", "Enonožna stabilnost 2 × 20 s"] },
        { ime: "Priprava – test", min: "4′", vaje: ["3 progresivni teki 40 m (60 %, 75 %, 85 %), nazaj hoja", "Voda in 2 min mirovanja na startu"] },
      ], opomba: "Na dan testa vedno isto ogrevanje kot pri prvem testu – le tako so rezultati primerljivi." };
      t.ogrevanje = { zaporedje: "A", tip: "Test", skrajsano: false, blok, ...r };
      continue;
    } else if (/^Ogrevanje C \+ priprava/.test(n)) {
      r = { minut: 15, deli: [
        { ime: "Segrevanje C", min: "3′", vaje: seg("C") },
        { ime: "Mobilnost C", min: "3′", vaje: mob("C") },
        { ime: "Aktivacija C", min: "4′", vaje: akt("C").map(sp) },
        { ime: "Priprava – pospešek", min: "5′", vaje: ["4 × 10 m iz različnih začetnih položajev (stoje, bočno, vznak, iz teka)", ...prip("Pospešek")] },
      ] };
    } else if (/^Ogrevanje A \+ priprava: sprememba smeri/.test(n)) {
      r = { minut: 10, deli: [
        { ime: "Segrevanje A", min: "3′", vaje: seg("A") },
        { ime: "Mobilnost A", min: "2′", vaje: mob("A", 3) },
        { ime: "Aktivacija A in preventiva", min: "3′", vaje: akt("A", 2) },
        { ime: "Priprava – sprememba smeri", min: "2′", vaje: prip("Sprememba smeri") },
      ] };
    } else if (/^Ogrevanje B z žogo: podajalni vzorec/.test(n)) {
      r = { minut: 12, deli: [
        { ime: "Segrevanje z žogo – vzorec teme tedna", min: "6′", vaje: ["Vratar – centralni – 6: privabi z vodenjem, sprejem z obratom, podaja bočnemu", "2 × 3 min, menjava smeri"] },
        { ime: "Mobilnost B", min: "1½′", vaje: mob("B", 3) },
        { ime: "Aktivacija B", min: "1½′", vaje: akt("B", 2) },
        { ime: "Priprava – vzdržljivost", min: "3′", vaje: ["3 × 15 m pospešek", ...prip("Vzdržljivost").slice(0, 1)] },
      ] };
    } else if (/^Aktivacija B \(skrajšana\) \+ reakcijski šprinti/.test(n)) {
      r = { minut: 12, deli: [
        { ime: "Segrevanje B", min: "2′", vaje: seg("B") },
        { ime: "Mobilnost B", min: "2′", vaje: mob("B", 3) },
        { ime: "Aktivacija B", min: "2′", vaje: akt("B", 2) },
        { ime: `Priprava – reakcijski šprinti: ${drazljajIzNaslova(n).ime}`, min: "6′", vaje: [drazljajIzNaslova(n).opis, "1 serija × 3–4 šprinte, 2–3 min aktivnega odmora", "Vsak šprint polno (≥ 95 %), naslednji šele spočit"] },
      ], opomba: "Dan pred tekmo (MD-1): skrajšano zaporedje B." };
    }
    if (r) t.ogrevanje = { zaporedje: z, tip, skrajsano: skr, blok, ...r };
  }
}
