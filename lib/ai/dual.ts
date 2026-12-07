import { PROFILES, type ProfileId } from "./profiles";
import { askModel, type AskResult } from "./providers";

/**
 * Načini dela AI asistenta:
 * - openai: ChatGPT pripravi odgovor sam.
 * - claude: Claude pripravi odgovor sam.
 * - dual:   ChatGPT pripravi osnutek → Claude ga kritično pregleda → ChatGPT pripravi končno različico.
 */
export type Mode = "openai" | "claude" | "dual";

export type StepId = "answer" | "draft" | "review" | "final";

export type StepEvent =
  | { type: "step-start"; step: StepId }
  | { type: "step-done"; step: StepId; text: string; model: string; ms: number }
  | { type: "error"; step: StepId; error: string }
  | { type: "done" };

export const MODES: Mode[] = ["openai", "claude", "dual"];

// Vloge so splošne; strokovna pravila pridejo iz izbranega profila (področja).
const AUTHOR_ROLE = `Tvoja vloga: pripraviš čim boljši, praktično uporaben odgovor na uporabnikovo zahtevo.`;

const REVIEWER_ROLE = `Tvoja vloga: NEODVISNI STROKOVNI PREGLEDNIK. Dobiš uporabnikovo zahtevo in odgovor drugega strokovnjaka.
Odgovora ne prepisuj. Kritično ga oceni glede na zgornja pravila in uporabnikovo zahtevo.

Odgovori v tej obliki:
## Ocena (1–10)
## Kaj je dobro
## Napake, pomanjkljivosti in tveganja
(vsebinske napake, zastarela ali nepreverjena dejstva, manjkajoči pomembni vidiki, nejasnosti)
## Konkretni predlogi izboljšav
(oštevilčeni, vsak izvedljiv)`;

const REVISER_ROLE = `Tvoja vloga: pripraviš KONČNO RAZLIČICO. Dobiš uporabnikovo zahtevo, svoj osnutek in kritični pregled
neodvisnega strokovnjaka. Upoštevaj utemeljene pripombe, neutemeljene pa lahko zavrneš.
Najprej vrni celoten izboljšan odgovor. Na koncu dodaj kratek razdelek "## Kaj sem spremenil po pregledu".`;

const withRole = (profile: ProfileId, role: string) => `${PROFILES[profile].system}\n\n${role}`;

async function timed(fn: () => Promise<AskResult>) {
  const started = Date.now();
  const result = await fn();
  return { ...result, ms: Date.now() - started };
}

/**
 * Izvede izbrani način in sproti sporoča korake prek `emit`,
 * da uporabnik vidi osnutek in pregled, še preden je končna različica gotova.
 */
export async function runMode(
  mode: Mode,
  profile: ProfileId,
  prompt: string,
  emit: (event: StepEvent) => void,
  onError: (error: unknown) => string,
) {
  let step: StepId = mode === "dual" ? "draft" : "answer";
  try {
    if (mode !== "dual") {
      emit({ type: "step-start", step });
      const r = await timed(() => askModel(mode, { system: withRole(profile, AUTHOR_ROLE), prompt }));
      emit({ type: "step-done", step, ...r });
      return;
    }

    emit({ type: "step-start", step: "draft" });
    const draft = await timed(() => askModel("openai", { system: withRole(profile, AUTHOR_ROLE), prompt }));
    emit({ type: "step-done", step: "draft", ...draft });

    step = "review";
    emit({ type: "step-start", step });
    const review = await timed(() =>
      askModel("claude", {
        system: withRole(profile, REVIEWER_ROLE),
        prompt: `# Zahteva uporabnika\n${prompt}\n\n# Odgovor v pregled\n${draft.text}`,
      }),
    );
    emit({ type: "step-done", step, ...review });

    step = "final";
    emit({ type: "step-start", step });
    const final = await timed(() =>
      askModel("openai", {
        system: withRole(profile, REVISER_ROLE),
        prompt:
          `# Zahteva uporabnika\n${prompt}\n\n# Tvoj osnutek\n${draft.text}\n\n` +
          `# Kritični pregled (Claude)\n${review.text}`,
      }),
    );
    emit({ type: "step-done", step, ...final });
  } catch (error) {
    emit({ type: "error", step, error: onError(error) });
  } finally {
    emit({ type: "done" });
  }
}
