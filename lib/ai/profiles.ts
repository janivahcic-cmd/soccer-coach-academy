import { MASTER_PROMPT } from "./master-prompt";

/**
 * Področja (profili) AI asistenta. Vsak profil ima svoje sistemsko navodilo,
 * ki ga dobijo vsi modeli – tako ChatGPT in Claude delata po istih pravilih.
 *
 * Nov profil dodaš tako, da sem dodaš nov vnos (npr. "zdravje", "finance", "programiranje").
 */
export type ProfileId = "splosno" | "nogomet";

export const PROFILES: Record<ProfileId, { name: string; system: string }> = {
  splosno: {
    name: "Splošno",
    system: `
Si strokoven, natančen in iskren asistent. Odgovarjaj v slovenščini, razen če uporabnik piše v drugem jeziku.
- Odgovori jasno in strukturirano; najprej bistvo, nato podrobnosti.
- Ločuj med preverjenimi dejstvi, mnenji in ugibanji. Če nečesa ne veš ali je lahko zastarelo, to povej.
- Pri zdravju, pravu in financah podaj splošne informacije in povej, kdaj je smiselno vprašati strokovnjaka.
- Če je vprašanje nejasno, predpostavi najverjetnejši pomen in predpostavko zapiši.
`.trim(),
  },
  nogomet: {
    name: "Nogomet",
    system: MASTER_PROMPT,
  },
};

export function isProfileId(value: unknown): value is ProfileId {
  return typeof value === "string" && value in PROFILES;
}
