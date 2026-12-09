// Pro program pomlad 2027: vsi treningi P1–P13 v celoti (lib/pro-pomlad*.ts).
import type { Trening } from "./treningi.ts";
import { treningiTedna, type ProTeden } from "./pro-pomlad.ts";
import { P1, P2, P3, P4 } from "./pro-pomlad-s1.ts";
import { P5, P6, P7, P8 } from "./pro-pomlad-s2.ts";
import { P9, P10, P11, P12, P13 } from "./pro-pomlad-s3.ts";

export const PRO_TEDNI: ProTeden[] = [P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, P13];
export const treningiPomlad: Trening[] = PRO_TEDNI.flatMap(treningiTedna);

/** Kontrola globine: vsaka glavna vaja ima vse sestavine pro standarda. */
export function preveriGlobino(t: Trening): string[] {
  const n: string[] = [];
  for (const v of t.vaje) {
    if (v.del !== "glavni") continue;
    const k = (ime: string, x: unknown[] | undefined, min: number) => { if ((x?.length ?? 0) < min) n.push(`${t.id} v${v.st} ${ime} < ${min}`); };
    k("potek", v.potek, 2); k("pravila", v.pravila, 2); k("poudarki", v.poudarki, 2);
    k("progresija", v.progresija, 1); k("regresija", v.regresija, 1); k("napake", v.napake, 2); k("merila", v.merila, 1);
    if (!v.diagram && v.principi.length) n.push(`${t.id} v${v.st} brez diagrama`);
  }
  return n;
}
