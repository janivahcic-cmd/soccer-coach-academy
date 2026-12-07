import { PROFILES, type ProfileId } from "./profiles";
import { describeExpert, determineExpert, expertPersona, pickSelector } from "./expert";
import { protocolFor, sourceCheckRole } from "./protocol";
import {
  askModel,
  askParticipant,
  availableParticipants,
  pickSynthesizer,
  ProviderError,
  type AskResult,
  type Participant,
} from "./providers";

/**
 * Načini dela AI asistenta:
 * - vsi:    VSI razpoložljivi AI odgovorijo hkrati → en model odgovore primerja in združi v najboljši odgovor.
 * - dual:   standard JANI AI (lib/ai/protocol.ts): glavni analitik (ChatGPT) → neodvisni recenzent (Claude)
 *           → končna strokovna sinteza.
 * - openai / claude / gemini / perplexity: odgovori samo izbrani AI.
 */
export type Mode = "vsi" | "dual" | "openai" | "claude" | "gemini" | "perplexity";
export const MODES: Mode[] = ["vsi", "dual", "openai", "claude", "gemini", "perplexity"];

/**
 * Dogodki, ki jih strežnik sproti pošilja brskalniku.
 * `kind` pove, kam v vmesniku sodi korak: končni odgovor ali vmesni korak.
 */
export type StepKind = "info" | "final" | "intermediate";
export type StepEvent =
  | { type: "plan"; steps: { id: string; label: string; kind: StepKind }[] }
  | { type: "step-start"; step: string }
  | { type: "step-done"; step: string; text: string; model: string; ms: number }
  | { type: "error"; step: string; error: string }
  | { type: "done" };

// Vloge so splošne; strokovna pravila pridejo iz izbranega področja.
const AUTHOR_ROLE = `Tvoja vloga: pripraviš čim boljši, praktično uporaben odgovor na uporabnikovo zahtevo.`;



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

/**
 * Kontekst enega vprašanja: pravila (izbrani strokovnjak + področje) in prednostni viri.
 * Vsi modeli v vseh načinih dobijo isti kontekst.
 */
type Ctx = { profile: ProfileId; system: string; sources: string; participants: Participant[] };

const withRole = (ctx: Ctx, role: string) => `${ctx.system}\n\n${role}`;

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

const ask = askParticipant;

async function runAll(ctx: Ctx, prompt: string, emit: Emit, onError: OnError) {
  const { participants } = ctx;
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
  const system = withRole(ctx, AUTHOR_ROLE);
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
      system: withRole(ctx, SYNTHESIZER_ROLE),
      prompt: `# Vprašanje uporabnika\n${prompt}\n\n${combined}`,
    }),
  );
}

/**
 * Izbere model za vlogo. Če želeni model ni povezan, vzame drugega – in to jasno zapiše v oznako,
 * da drugega mnenja nikoli ne predstavimo kot analizo modela, ki je dejansko ni pripravil.
 */
function pickForRole(
  participants: Participant[],
  preferred: "openai" | "claude",
  avoid?: Participant,
): { who: Participant; label: string } | undefined {
  const preferredName = preferred === "openai" ? "ChatGPT" : "Claude";
  const exact = participants.find((p) => p.provider === preferred && p.id !== avoid?.id);
  if (exact) return { who: exact, label: exact.name };
  const other = participants.find((p) => p.id !== avoid?.id) ?? avoid;
  if (!other) return undefined;
  const separate = avoid && other.id === avoid.id ? "ločen kritični pregled, " : "";
  return { who: other, label: `${other.name} (${separate}${preferredName} ni povezan)` };
}

async function runDual(ctx: Ctx, prompt: string, emit: Emit, onError: OnError) {
  const { participants, system } = ctx;
  const analyst = pickForRole(participants, "openai")!;
  const reviewer = pickForRole(participants, "claude", analyst.who)!;
  const roles = protocolFor(ctx.profile);

  // Perplexity (če je povezan) s spletnim iskanjem preveri strokovne vire za končno sintezo.
  const sourceChecker = participants.find((p) => p.provider === "perplexity");

  emit({
    type: "plan",
    steps: [
      { id: "final", label: `3. Končna strokovna sinteza · ${analyst.label}`, kind: "final" },
      ...(sourceChecker
        ? [{ id: "sources", label: "Preverjanje strokovnih virov · Perplexity (spletno iskanje)", kind: "intermediate" as const }]
        : []),
      { id: "review", label: `2. Neodvisni recenzent · ${reviewer.label}`, kind: "intermediate" },
      { id: "draft", label: `1. Glavni analitik · ${analyst.label}`, kind: "intermediate" },
    ],
  });

  const draft = await runStep("draft", emit, onError, () =>
    ask(analyst.who, { system: `${system}\n\n${roles.analyst}`, prompt }),
  );
  if (!draft) return;

  const review = await runStep("review", emit, onError, () =>
    ask(reviewer.who, {
      system: `${system}\n\n${roles.reviewer}`,
      prompt: `# Zahteva uporabnika\n${prompt}\n\n# Analiza glavnega analitika\n${draft.text}`,
    }),
  );
  if (!review) return;

  // Preverjanje virov ni obvezno: če ne uspe, sinteza vseeno nadaljuje (in to ve).
  const sources = sourceChecker
    ? await runStep("sources", emit, onError, () =>
        ask(sourceChecker, {
          system: `${system}\n\n${sourceCheckRole(ctx.sources)}`,
          prompt: `# Zahteva uporabnika\n${prompt}\n\n# Analiza za preverjanje\n${draft.text}`,
        }),
      )
    : null;
  const sourcesSection = sources
    ? `\n\n# Preverjeni strokovni viri (Perplexity, spletno iskanje)\n${sources.text}`
    : "\n\n# Preverjeni strokovni viri\nSpletno preverjanje virov ni bilo izvedeno – vire navajaj samo, če jih zanesljivo poznaš.";

  await runStep("final", emit, onError, () =>
    ask(analyst.who, {
      system: `${system}\n\n${roles.synthesis}`,
      prompt:
        `# Zahteva uporabnika\n${prompt}\n\n# Analiza glavnega analitika\n${draft.text}\n\n` +
        `# Neodvisni pregled (${reviewer.label})\n${review.text}` +
        sourcesSection,
    }),
  );
}

const SINGLE_NAMES = {
  openai: "ChatGPT",
  claude: "Claude",
  gemini: "Gemini",
  perplexity: "Perplexity (s spletnimi viri)",
} as const;

/**
 * Pripravi kontekst: samodejno določi najprimernejšega strokovnjaka za vprašanje
 * in ga doda pravilom izbranega področja. Če izbor ne uspe, nadaljuje s pravili področja.
 */
async function buildContext(
  profile: ProfileId,
  prompt: string,
  participants: Participant[],
  emit: Emit,
  onError: OnError,
): Promise<Ctx> {
  const base: Ctx = {
    profile,
    system: PROFILES[profile].system,
    sources: PROFILES[profile].sources,
    participants,
  };
  if (process.env.EXPERT_AUTO === "off") return base;
  const selector = pickSelector(participants);
  if (!selector) return base;

  emit({
    type: "plan",
    steps: [{ id: "expert", label: `Izbrani strokovnjak · določil ${selector.name}`, kind: "info" }],
  });
  emit({ type: "step-start", step: "expert" });
  const started = Date.now();
  try {
    const { expert, model } = await determineExpert(selector, profile, prompt);
    if (!expert) {
      emit({ type: "error", step: "expert", error: "Strokovnjaka ni bilo mogoče določiti – nadaljujem s pravili področja." });
      return base;
    }
    emit({ type: "step-done", step: "expert", text: describeExpert(expert), model, ms: Date.now() - started });
    return {
      ...base,
      system: `${expertPersona(expert)}\n\n${base.system}`,
      sources: expert.viri ? `${expert.viri}; ${base.sources}` : base.sources,
    };
  } catch (error) {
    emit({ type: "error", step: "expert", error: `${onError(error)} – nadaljujem s pravili področja.` });
    return base;
  }
}

/** Izvede izbrani način in sproti sporoča korake prek `emit`. */
export async function runMode(
  mode: Mode,
  profile: ProfileId,
  prompt: string,
  emit: Emit,
  onError: OnError,
) {
  try {
    const participants = await availableParticipants();
    if (participants.length === 0) {
      throw new ProviderError(
        "Ni nastavljenega nobenega API ključa. Poženi npm run ai:nastavi ali vpiši ključe v .env.local.",
      );
    }
    const ctx = await buildContext(profile, prompt, participants, emit, onError);

    if (mode === "vsi") {
      await runAll(ctx, prompt, emit, onError);
    } else if (mode === "dual") {
      await runDual(ctx, prompt, emit, onError);
    } else {
      emit({ type: "plan", steps: [{ id: "answer", label: SINGLE_NAMES[mode], kind: "final" }] });
      await runStep("answer", emit, onError, () =>
        askModel(mode, { system: withRole(ctx, AUTHOR_ROLE), prompt }),
      );
    }
  } catch (error) {
    emit({ type: "error", step: "general", error: onError(error) });
  } finally {
    emit({ type: "done" });
  }
}

/** Imena AI, ki so trenutno na voljo (za prikaz v vmesniku; brez ključev). */
export async function participantNames(): Promise<string[]> {
  return (await availableParticipants()).map((p) => p.name);
}
