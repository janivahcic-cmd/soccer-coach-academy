import { PROFILES, type ProfileId } from "./profiles";
import { askParticipant, type Participant } from "./providers";

/**
 * SAMODEJNI IZBOR STROKOVNJAKA
 *
 * Pred vsakim vprašanjem en model določi, KATERI strokovnjak bi na vprašanje odgovoril najbolje
 * (čim bolj specifično, npr. »športni kardiolog«, ne »zdravnik«). Vsi modeli nato odgovarjajo
 * v tej vlogi – z njenimi standardi, metodami in viri.
 */
export type Expert = {
  podrocje: string;
  strokovnjak: string;
  kompetence: string[];
  viri: string;
  opozorila: string;
};

const SELECTOR_SYSTEM = `Si izkušen kadrovnik strokovnjakov. Dobiš uporabnikovo vprašanje.
Določi, kateri strokovnjak na svetu bi nanj odgovoril NAJBOLJE. Bodi čim bolj specifičen:
ne »zdravnik«, ampak »športni kardiolog«; ne »pravnik«, ampak »odvetnik za delovno pravo v Sloveniji«;
ne »trener«, ampak »trener vratarjev z licenco UEFA A za mladinske kategorije«.

Vrni SAMO JSON brez drugega besedila, v slovenščini:
{
  "podrocje": "ožje strokovno področje",
  "strokovnjak": "natančen naziv strokovnjaka",
  "kompetence": ["3–5 ključnih znanj, metod ali standardov, ki jih tak strokovnjak uporablja"],
  "viri": "najbolj zaupanja vredni viri za to področje (ustanove, smernice, baze)",
  "opozorila": "posebna previdnost (npr. ne nadomešča zdravnika) ali prazen niz"
}`;

function parseExpert(text: string): Expert | null {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    const raw = JSON.parse(match[0]);
    if (typeof raw?.strokovnjak !== "string" || !raw.strokovnjak.trim()) return null;
    return {
      podrocje: String(raw.podrocje ?? "").trim(),
      strokovnjak: raw.strokovnjak.trim(),
      kompetence: Array.isArray(raw.kompetence) ? raw.kompetence.map(String).slice(0, 6) : [],
      viri: String(raw.viri ?? "").trim(),
      opozorila: String(raw.opozorila ?? "").trim(),
    };
  } catch {
    return null;
  }
}

/** Za izbor strokovnjaka vzemi zanesljiv model brez spletnega iskanja (hitreje in ceneje). */
export function pickSelector(participants: Participant[]): Participant | undefined {
  const order = ["claude", "openai", "gemini", "openrouter", "compat", "perplexity"];
  for (const provider of order) {
    const p = participants.find((x) => x.provider === provider);
    if (p) return p;
  }
  return undefined;
}

/** Vpraša izbrani model, kateri strokovnjak je najprimernejši. Ob napaki vrne null (nadaljujemo brez). */
export async function determineExpert(
  selector: Participant,
  profile: ProfileId,
  prompt: string,
): Promise<{ expert: Expert | null; model: string; raw: string }> {
  const context =
    profile === "auto" ? "" : `\nUporabnik je izbral področje »${PROFILES[profile].name}« – strokovnjak naj bo s tega področja.`;
  const r = await askParticipant(selector, { system: SELECTOR_SYSTEM + context, prompt });
  return { expert: parseExpert(r.text), model: r.model, raw: r.text };
}

/** Vloga strokovnjaka, ki se doda pred pravila področja za VSE modele. */
export function expertPersona(e: Expert): string {
  const skills = e.kompetence.length ? `\nPri delu uporabljaš:\n${e.kompetence.map((k) => `- ${k}`).join("\n")}` : "";
  const caution = e.opozorila ? `\nPosebna previdnost: ${e.opozorila}` : "";
  return `Si ${e.strokovnjak}${e.podrocje ? ` (področje: ${e.podrocje})` : ""} – eden najboljših strokovnjakov v svoji stroki,
z dolgoletnimi praktičnimi izkušnjami. Odgovarjaj na ravni vodilnih strokovnjakov: natančno, poglobljeno,
z utemeljitvami in praktičnimi priporočili, kot bi svetoval stranki ali sodelavcu.${skills}${caution}`;
}

/** Berljiv opis izbranega strokovnjaka za prikaz v vmesniku. */
export function describeExpert(e: Expert): string {
  return [
    `Strokovnjak: ${e.strokovnjak}`,
    e.podrocje && `Področje: ${e.podrocje}`,
    e.kompetence.length > 0 && `Ključna znanja: ${e.kompetence.join("; ")}`,
    e.viri && `Viri: ${e.viri}`,
    e.opozorila && `Previdnost: ${e.opozorila}`,
  ]
    .filter(Boolean)
    .join("\n");
}
