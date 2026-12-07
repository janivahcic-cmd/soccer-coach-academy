import { MASTER_PROMPT } from "./master-prompt";
import { askModel, type AskResult } from "./providers";

/**
 * Načini dela AI trenerja:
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

const AUTHOR_SYSTEM = `${MASTER_PROMPT}

Tvoja vloga: pripraviš strokovni predlog (trening, analizo ali odgovor), ki ga bo trener uporabil v praksi.`;

const REVIEWER_SYSTEM = `${MASTER_PROMPT}

Tvoja vloga: NEODVISNI STROKOVNI PREGLEDNIK. Dobiš trenerjevo zahtevo in predlog drugega strokovnjaka.
Predloga ne prepisuj. Kritično ga oceni glede na zgornje standarde in zahtevo trenerja.

Odgovori v tej obliki:
## Ocena (1–10)
## Kaj je dobro
## Pomanjkljivosti in tveganja
(npr. neprimerna obremenitev za starost, napačen seštevek časov, nejasna organizacija, manjkajoči trenerski poudarki)
## Konkretni predlogi izboljšav
(oštevilčeni, vsak izvedljiv)`;

const REVISER_SYSTEM = `${MASTER_PROMPT}

Tvoja vloga: pripraviš KONČNO RAZLIČICO. Dobiš trenerjevo zahtevo, svoj osnutek in kritični pregled
neodvisnega strokovnjaka. Upoštevaj utemeljene pripombe, neutemeljene pa lahko zavrneš.
Najprej vrni celoten izboljšan predlog. Na koncu dodaj kratek razdelek "## Kaj sem spremenil po pregledu".`;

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
  prompt: string,
  emit: (event: StepEvent) => void,
  onError: (error: unknown) => string,
) {
  let step: StepId = mode === "dual" ? "draft" : "answer";
  try {
    if (mode !== "dual") {
      emit({ type: "step-start", step });
      const r = await timed(() => askModel(mode, { system: AUTHOR_SYSTEM, prompt }));
      emit({ type: "step-done", step, ...r });
      return;
    }

    emit({ type: "step-start", step: "draft" });
    const draft = await timed(() => askModel("openai", { system: AUTHOR_SYSTEM, prompt }));
    emit({ type: "step-done", step: "draft", ...draft });

    step = "review";
    emit({ type: "step-start", step });
    const review = await timed(() =>
      askModel("claude", {
        system: REVIEWER_SYSTEM,
        prompt: `# Zahteva trenerja\n${prompt}\n\n# Predlog v pregled\n${draft.text}`,
      }),
    );
    emit({ type: "step-done", step, ...review });

    step = "final";
    emit({ type: "step-start", step });
    const final = await timed(() =>
      askModel("openai", {
        system: REVISER_SYSTEM,
        prompt:
          `# Zahteva trenerja\n${prompt}\n\n# Tvoj osnutek\n${draft.text}\n\n` +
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
