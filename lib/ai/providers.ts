import Anthropic from "@anthropic-ai/sdk";

/**
 * Skupni sloj za komunikacijo z vsemi AI ponudniki.
 * Vsak ponudnik dobi enako obliko vhoda (sistemsko navodilo + sporočilo uporabnika)
 * in vrne enako obliko izhoda, zato jih lahko poljubno kombiniramo.
 * API ključi se berejo samo na strežniku iz okoljskih spremenljivk.
 */

export type ProviderId = "openai" | "claude" | "gemini" | "openrouter";

/** `model` po želji zamenja privzeti model ponudnika. */
export type AskInput = { system: string; prompt: string; model?: string };
export type AskResult = { text: string; model: string };

/** Napaka, katere sporočilo je varno pokazati uporabniku. */
export class ProviderError extends Error {}

export const PROVIDER_NAMES: Record<ProviderId, string> = {
  openai: "ChatGPT",
  claude: "Claude",
  gemini: "Gemini",
  openrouter: "OpenRouter",
};

async function askClaude({ system, prompt, model: modelOverride }: AskInput): Promise<AskResult> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new ProviderError("Manjka ANTHROPIC_API_KEY v .env.local");
  }
  const client = new Anthropic();
  const model = modelOverride || process.env.CLAUDE_MODEL || "claude-opus-5-5";

  try {
    // Pretakanje (stream) prepreči časovne omejitve pri daljših odgovorih.
    const response = await client.beta.messages
      .stream({
        model,
        max_tokens: 32000,
        output_config: { effort: "medium" },
        // Če Claude zavrne zahtevo, jo API samodejno ponovi na rezervnem modelu.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system,
        messages: [{ role: "user", content: prompt }],
      })
      .finalMessage();

    if (response.stop_reason === "refusal") {
      throw new ProviderError("Claude je zavrnil odgovor na to vprašanje.");
    }
    const text = response.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("")
      .trim();
    if (!text) throw new ProviderError("Claude ni vrnil besedila.");
    return { text, model: response.model };
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      throw new ProviderError("Neveljaven ANTHROPIC_API_KEY.");
    }
    if (error instanceof Anthropic.RateLimitError) {
      throw new ProviderError("Claude: dosežena omejitev zahtevkov, poskusi kasneje.");
    }
    if (error instanceof Anthropic.APIError) {
      throw new ProviderError(`Claude napaka ${error.status}: ${error.message}`);
    }
    throw error;
  }
}

/** OpenAI in OpenRouter uporabljata isto obliko (Chat Completions). */
async function askChatCompletions(
  label: string,
  url: string,
  key: string,
  model: string,
  { system, prompt }: Omit<AskInput, "model">,
  extraHeaders: Record<string, string> = {},
): Promise<AskResult> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Nekateri brezplačni ponudniki ključa ne zahtevajo.
      ...(key ? { Authorization: `Bearer ${key}` } : {}),
      ...extraHeaders,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
    }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ProviderError(`${label} napaka ${res.status}: ${data?.error?.message ?? res.statusText}`);
  }
  const text: string = (data?.choices?.[0]?.message?.content ?? "").trim();
  if (!text) throw new ProviderError(`${label} ni vrnil besedila.`);
  return { text, model: data?.model ?? model };
}

async function askOpenAI(input: AskInput): Promise<AskResult> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new ProviderError("Manjka OPENAI_API_KEY v .env.local");
  return askChatCompletions(
    "ChatGPT",
    "https://api.openai.com/v1/chat/completions",
    key,
    input.model || process.env.OPENAI_MODEL || "gpt-6.2-astra",
    input,
  );
}

async function askOpenRouter(input: AskInput): Promise<AskResult> {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) throw new ProviderError("Manjka OPENROUTER_API_KEY v .env.local");
  return askChatCompletions(
    "OpenRouter",
    "https://openrouter.ai/api/v1/chat/completions",
    key,
    input.model || openRouterModels()[0],
    input,
    { "X-Title": "Soccer Coach Academy" },
  );
}

async function askGemini({ system, prompt, model: modelOverride }: AskInput): Promise<AskResult> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new ProviderError("Manjka GEMINI_API_KEY v .env.local");
  const model = modelOverride || process.env.GEMINI_MODEL || "gemini-flash-latest";

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
      }),
    },
  );
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ProviderError(`Gemini napaka ${res.status}: ${data?.error?.message ?? res.statusText}`);
  }
  const parts: { text?: string }[] = data?.candidates?.[0]?.content?.parts ?? [];
  const text = parts.map((p) => p.text ?? "").join("").trim();
  if (!text) throw new ProviderError("Gemini ni vrnil besedila.");
  return { text, model: data?.modelVersion ?? model };
}

const ASK: Record<ProviderId, (input: AskInput) => Promise<AskResult>> = {
  openai: askOpenAI,
  claude: askClaude,
  gemini: askGemini,
  openrouter: askOpenRouter,
};

export function isProviderId(value: unknown): value is ProviderId {
  return typeof value === "string" && value in ASK;
}

export function askModel(provider: ProviderId, input: AskInput): Promise<AskResult> {
  return ASK[provider](input);
}

/** Pretvori katerokoli napako v sporočilo, primerno za uporabnika. */
export function errorMessage(error: unknown, context: string): string {
  if (error instanceof ProviderError) return error.message;
  console.error(`[${context}]`, error);
  return "Nepričakovana napaka strežnika.";
}

/** Modeli, ki jih uporabljamo prek OpenRouterja (en ključ → veliko različnih AI). */
export function openRouterModels(): string[] {
  const list = (process.env.OPENROUTER_MODELS || process.env.OPENROUTER_MODEL || "openai/gpt-oss-120b:free")
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);
  return [...new Set(list)];
}

/**
 * Dodatni brezplačni ponudniki z OpenAI-združljivim API-jem.
 * Seznam brezplačnih ponudnikov: https://github.com/open-free-llm-api/awesome-freellm-apis
 * Ponudnik se vključi samo, če je v .env.local nastavljen njegov ključ.
 */
type CompatProvider = {
  id: string;
  name: string;
  baseUrl: string;
  key?: string;
  models: string[];
};

function envList(name: string, fallback: string[]): string[] {
  const raw = process.env[name];
  if (!raw) return fallback;
  return [...new Set(raw.split(",").map((m) => m.trim()).filter(Boolean))];
}

function compatProviders(): CompatProvider[] {
  const list: CompatProvider[] = [
    {
      id: "groq",
      name: "Groq",
      baseUrl: "https://api.groq.com/openai/v1",
      key: process.env.GROQ_API_KEY,
      models: envList("GROQ_MODELS", ["openai/gpt-oss-120b"]),
    },
    {
      id: "nvidia",
      name: "NVIDIA",
      baseUrl: "https://integrate.api.nvidia.com/v1",
      key: process.env.NVIDIA_API_KEY,
      models: envList("NVIDIA_MODELS", ["moonshotai/kimi-k2.6"]),
    },
    {
      id: "mistral",
      name: "Mistral",
      baseUrl: "https://api.mistral.ai/v1",
      key: process.env.MISTRAL_API_KEY,
      models: envList("MISTRAL_MODELS", ["mistral-small-latest"]),
    },
  ];
  // Prosto mesto za katerikoli drug OpenAI-združljiv ponudnik (npr. s seznama zgoraj).
  if (process.env.CUSTOM_AI_BASE_URL) {
    list.push({
      id: "custom",
      name: process.env.CUSTOM_AI_NAME || "Dodatni AI",
      baseUrl: process.env.CUSTOM_AI_BASE_URL.replace(/\/+$/, ""),
      key: process.env.CUSTOM_AI_API_KEY,
      models: envList("CUSTOM_AI_MODELS", []),
    });
  }
  return list;
}

/** En "udeleženec" = en AI model, ki odgovarja v načinu Vsi AI. */
export type Participant = {
  id: string;
  name: string;
  /** Jedrni ponudnik ali "compat" za dodatne OpenAI-združljive ponudnike. */
  provider: ProviderId | "compat";
  model?: string;
  compat?: CompatProvider;
};

/** Lepše ime za model, npr. "deepseek/deepseek-chat:free" → "deepseek-chat". */
function shortModelName(model: string): string {
  return (model.split("/").pop() ?? model).replace(/:free$/, "");
}

/** Vrne vse AI, za katere je nastavljen API ključ. */
export function availableParticipants(): Participant[] {
  const list: Participant[] = [];
  if (process.env.OPENAI_API_KEY) list.push({ id: "openai", name: "ChatGPT", provider: "openai" });
  if (process.env.ANTHROPIC_API_KEY) list.push({ id: "claude", name: "Claude", provider: "claude" });
  if (process.env.GEMINI_API_KEY) list.push({ id: "gemini", name: "Gemini", provider: "gemini" });
  if (process.env.OPENROUTER_API_KEY) {
    for (const model of openRouterModels()) {
      list.push({
        id: `openrouter:${model}`,
        name: `${shortModelName(model)} (OpenRouter)`,
        provider: "openrouter",
        model,
      });
    }
  }
  for (const c of compatProviders()) {
    // Prosto mesto (custom) lahko deluje tudi brez ključa; prednastavljeni ponudniki ga potrebujejo.
    if (!c.key && c.id !== "custom") continue;
    for (const model of c.models) {
      list.push({
        id: `${c.id}:${model}`,
        name: `${shortModelName(model)} (${c.name})`,
        provider: "compat",
        model,
        compat: c,
      });
    }
  }
  return list;
}

/** Pokliče enega udeleženca, ne glede na to, pri katerem ponudniku je. */
export function askParticipant(p: Participant, input: Omit<AskInput, "model">): Promise<AskResult> {
  if (p.provider === "compat") {
    const c = p.compat!;
    return askChatCompletions(c.name, `${c.baseUrl}/chat/completions`, c.key ?? "", p.model!, input);
  }
  return askModel(p.provider, { ...input, model: p.model });
}

/**
 * Kateri model združi odgovore vseh AI. Privzeto Claude (neodvisna strokovna presoja),
 * sicer prvi razpoložljivi. Zamenjaš ga z SYNTHESIZER=openai|claude|gemini|openrouter.
 */
export function pickSynthesizer(participants: Participant[]): Participant | undefined {
  const wanted = process.env.SYNTHESIZER;
  const order: ProviderId[] = isProviderId(wanted)
    ? [wanted, "claude", "openai", "gemini", "openrouter"]
    : ["claude", "openai", "gemini", "openrouter"];
  for (const provider of order) {
    const found = participants.find((p) => p.provider === provider);
    if (found) return found;
  }
  return participants[0];
}
