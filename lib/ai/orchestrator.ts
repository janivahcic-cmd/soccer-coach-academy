import { PROFILES, type ProfileId } from "./profiles";
import {
  askModel,
  availableParticipants,
  pickSynthesizer,
  ProviderError,
  type AskInput,
  type AskResult,
  type Participant,
} from "./providers";

/**
 * Načini dela AI asistenta:
 * - vsi:    VSI razpoložljivi AI odgovorijo hkrati → en model odgovore primerja in združi v najboljši odgovor.
 * - dual:   ChatGPT pripravi osnutek → Claude ga kritično pregleda → ChatGPT pripravi končno različico.
 * - openai / claude / gemini: odgovori samo izbrani AI.
 */
export type Mode = "vsi" | "dual" | "openai" | "claude" | "gemini";
export const MODES: Mode[] = ["vsi", "dual", "openai", "claude", "gemini"];

/**
 * Dogodki, ki jih strežnik sproti pošilja brskalniku.
 * `kind` pove, kam v vmesniku sodi korak: končni odgovor ali vmesni korak.
 */
export type StepKind = "final" | "intermediate";
export type StepEvent =
  | { type: "plan"; steps: { id: string; label: string; kind: StepKind }[] }
  | { type: "step-start"; step: string }
  | { type: "step-done"; step: string; text: string; model: string; ms: number }
  | { type: "error"; step: string; error: string }
  | { type: "done" };

// Vloge so splošne; strokovna pravila pridejo iz izbranega področja.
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

const SYNTHESIZER_ROLE = `Tvoja vloga: GLAVNI UREDNIK. Na isto uporabnikovo vprašanje je neodvisno odgovorilo več različnih AI modelov.
Kritično jih primerjaj in pripravi EN najboljši končni odgovor:
- Vzemi najboljše in najbolj preverljive dele vseh odgovorov.
- Kjer se modeli strinjajo, je to močnejši znak; kjer si nasprotujejo, presodi sam, kdo ima prav, in to utemelji.
- Popravi napake, ki jih opaziš v kateremkoli odgovoru. Ne dodajaj trditev, ki jih ne moreš utemeljiti.
- Ne omenjaj modelov v glavnem odgovoru; ta naj bo samostojen in neposredno uporaben.

Na koncu dodaj kratka razdelka:
## Kje so se modeli razlikovali
## Zanesljivost odgovora
(visoka / srednja / nizka, z enim stavkom razloga)`;

const withRole = (profile: ProfileId, role: string) => `${PROFILES[profile].system}\n\n${role}`;

async function timed(fn: () => Promise<AskResult>) {
  const started = Date.now();
  const result = await fn();
  return { ...result, ms: Date.now() - started };
}

type Emit = (event: StepEvent) => void;
type OnError = (error: unknown) => string;

/** Izvede en korak in sporoči njegov začetek, rezultat ali napako. */
async function runStep(
  step: string,
  emit: Emit,
  onError: OnError,
  ask: () => Promise<AskResult>,
): Promise<AskResult | null> {
  emit({ type: "step-start", step });
  try {
    const r = await timed(ask);
    emit({ type: "step-done", step, ...r });
    return r;
  } catch (error) {
    emit({ type: "error", step, error: onError(error) });
    return null;
  }
}

function ask(p: Participant, input: Omit<AskInput, "model">) {
  return askModel(p.provider, { ...input, model: p.model });
}

async function runAll(profile: ProfileId, prompt: string, emit: Emit, onError: OnError) {
  const participants = availableParticipants();
  if (participants.length === 0) {
    throw new ProviderError(
      "Ni nastavljenega nobenega API ključa. Vpiši vsaj enega v .env.local (glej .env.example).",
    );
  }
  const synthesizer = participants.length > 1 ? pickSynthesizer(participants) : undefined;

  emit({
    type: "plan",
    steps: [
      ...(synthesizer
        ? [{ id: "synthesis", label: `Skupni odgovor · uredil ${synthesizer.name}`, kind: "final" as const }]
        : []),
      ...participants.map((p) => ({
        id: p.id,
        label: p.name,
        kind: (synthesizer ? "intermediate" : "final") as StepKind,
      })),
    ],
  });

  // Vsi AI odgovarjajo hkrati; če kateri odpove, ostali nadaljujejo.
  const system = withRole(profile, AUTHOR_ROLE);
  const results = await Promise.all(
    participants.map((p) => runStep(p.id, emit, onError, () => ask(p, { system, prompt }))),
  );

  if (!synthesizer) return;
  const answers = participants
    .map((p, i) => ({ name: p.name, result: results[i] }))
    .filter((a): a is { name: string; result: AskResult } => a.result !== null);

  if (answers.length === 0) {
    emit({ type: "error", step: "synthesis", error: "Noben AI ni vrnil odgovora." });
    return;
  }
  if (answers.length === 1) {
    emit({
      type: "error",
      step: "synthesis",
      error: `Odgovoril je samo ${answers[0].name}, zato ni kaj združiti – glej njegov odgovor spodaj.`,
    });
    return;
  }

  const combined = answers
    .map((a, i) => `# Odgovor ${String.fromCharCode(65 + i)} (${a.name})\n${a.result.text}`)
    .join("\n\n");
  await runStep("synthesis", emit, onError, () =>
    ask(synthesizer, {
      system: withRole(profile, SYNTHESIZER_ROLE),
      prompt: `# Vprašanje uporabnika\n${prompt}\n\n${combined}`,
    }),
  );
}

async function runDual(profile: ProfileId, prompt: string, emit: Emit, onError: OnError) {
  emit({
    type: "plan",
    steps: [
      { id: "final", label: "3. Končna različica · ChatGPT po pregledu", kind: "final" },
      { id: "review", label: "2. Strokovni pregled · Claude", kind: "intermediate" },
      { id: "draft", label: "1. Osnutek · ChatGPT", kind: "intermediate" },
    ],
  });

  const draft = await runStep("draft", emit, onError, () =>
    askModel("openai", { system: withRole(profile, AUTHOR_ROLE), prompt }),
  );
  if (!draft) return;

  const review = await runStep("review", emit, onError, () =>
    askModel("claude", {
      system: withRole(profile, REVIEWER_ROLE),
      prompt: `# Zahteva uporabnika\n${prompt}\n\n# Odgovor v pregled\n${draft.text}`,
    }),
  );
  if (!review) return;

  await runStep("final", emit, onError, () =>
    askModel("openai", {
      system: withRole(profile, REVISER_ROLE),
      prompt:
        `# Zahteva uporabnika\n${prompt}\n\n# Tvoj osnutek\n${draft.text}\n\n` +
        `# Kritični pregled (Claude)\n${review.text}`,
    }),
  );
}

const SINGLE_NAMES = { openai: "ChatGPT", claude: "Claude", gemini: "Gemini" } as const;

/** Izvede izbrani način in sproti sporoča korake prek `emit`. */
export async function runMode(
  mode: Mode,
  profile: ProfileId,
  prompt: string,
  emit: Emit,
  onError: OnError,
) {
  try {
    if (mode === "vsi") {
      await runAll(profile, prompt, emit, onError);
    } else if (mode === "dual") {
      await runDual(profile, prompt, emit, onError);
    } else {
      emit({ type: "plan", steps: [{ id: "answer", label: SINGLE_NAMES[mode], kind: "final" }] });
      await runStep("answer", emit, onError, () =>
        askModel(mode, { system: withRole(profile, AUTHOR_ROLE), prompt }),
      );
    }
  } catch (error) {
    emit({ type: "error", step: "general", error: onError(error) });
  } finally {
    emit({ type: "done" });
  }
}

/** Imena AI, ki so trenutno na voljo (za prikaz v vmesniku; brez ključev). */
export function participantNames(): string[] {
  return availableParticipants().map((p) => p.name);
}
