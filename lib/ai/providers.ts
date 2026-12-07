/* eslint-disable @typescript-eslint/no-explicit-any -- odgovori zunanjih API-jev nimajo tipov */
import Anthropic from "@anthropic-ai/sdk";
import { CATALOG, envList, resolveModels } from "./catalog.mjs";

/**
 * Skupni sloj za komunikacijo z vsemi AI ponudniki.
 * Vsak ponudnik dobi enako obliko vhoda (sistemsko navodilo + sporočilo uporabnika)
 * in vrne enako obliko izhoda, zato jih lahko poljubno kombiniramo.
 * API ključi se berejo samo na strežniku iz okoljskih spremenljivk.
 */

export type ProviderId = "openai" | "claude" | "gemini" | "openrouter" | "perplexity";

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
  perplexity: "Perplexity",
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
    input.model || (await openRouterModels())[0],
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

/**
 * PERPLEXITY – AI s spletnim iskanjem in viri.
 * Uporablja Perplexity Agent API (naslednik Sonar API), obliko, združljivo z OpenAI Responses.
 * Opomba: oblika odgovora je razbrana iz javnih opisov API-ja; branje je zato namenoma prilagodljivo.
 */
const PERPLEXITY_URL = "https://api.perplexity.ai/v1/responses";

type Source = { url: string; title?: string };

function collectPerplexity(data: any): { text: string; sources: Source[] } {
  let text: string = typeof data?.output_text === "string" ? data.output_text : "";
  const sources: Source[] = [];
  for (const item of Array.isArray(data?.output) ? data.output : []) {
    for (const part of Array.isArray(item?.content) ? item.content : []) {
      if (!data?.output_text && typeof part?.text === "string") text += part.text;
      for (const a of Array.isArray(part?.annotations) ? part.annotations : []) {
        if (a?.url) sources.push({ url: a.url, title: a.title });
      }
    }
  }
  for (const r of Array.isArray(data?.search_results) ? data.search_results : []) {
    if (r?.url) sources.push({ url: r.url, title: r.title });
  }
  for (const c of Array.isArray(data?.citations) ? data.citations : []) {
    if (typeof c === "string") sources.push({ url: c });
    else if (c?.url) sources.push({ url: c.url, title: c.title });
  }
  const unique = [...new Map(sources.map((s) => [s.url, s])).values()];
  return { text: text.trim(), sources: unique };
}

async function askPerplexity({ system, prompt, model: modelOverride }: AskInput): Promise<AskResult> {
  const key = process.env.PERPLEXITY_API_KEY;
  if (!key) throw new ProviderError("Manjka PERPLEXITY_API_KEY v .env.local");
  const model = modelOverride || process.env.PERPLEXITY_MODEL || "sonar-pro";
  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${key}` };

  const res = await fetch(PERPLEXITY_URL, {
    method: "POST",
    headers,
    body: JSON.stringify({
      model,
      instructions: system,
      input: prompt,
      tools: [{ type: "web_search" }],
    }),
  });
  let data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data?.error?.message ?? data?.detail ?? res.statusText;
    const hint = res.status === 400 || res.status === 404 ? " (preveri PERPLEXITY_MODEL v .env.local)" : "";
    throw new ProviderError(`Perplexity napaka ${res.status}: ${typeof msg === "string" ? msg : JSON.stringify(msg)}${hint}`);
  }

  // Če je odgovor še v obdelavi, počakaj nanj (največ 3 minute).
  const deadline = Date.now() + 180_000;
  while (["queued", "in_progress"].includes(data?.status) && data?.id && Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, 2000));
    const poll = await fetch(`${PERPLEXITY_URL}/${encodeURIComponent(data.id)}`, { headers });
    data = await poll.json().catch(() => null);
    if (!poll.ok) throw new ProviderError(`Perplexity napaka ${poll.status} pri čakanju na odgovor.`);
  }
  if (data?.status === "failed") {
    throw new ProviderError(`Perplexity: ${data?.error?.message ?? "odgovor ni uspel."}`);
  }

  const { text, sources } = collectPerplexity(data);
  if (!text) throw new ProviderError("Perplexity ni vrnil besedila.");
  const sourceList = sources.length
    ? `\n\n## Viri (Perplexity, spletno iskanje)\n${sources
        .map((s, i) => `${i + 1}. ${s.title ? `${s.title} – ` : ""}${s.url}`)
        .join("\n")}`
    : "";
  return { text: text + sourceList, model: data?.model ?? model };
}

const ASK: Record<ProviderId, (input: AskInput) => Promise<AskResult>> = {
  openai: askOpenAI,
  claude: askClaude,
  gemini: askGemini,
  openrouter: askOpenRouter,
  perplexity: askPerplexity,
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

const OPENROUTER_ENTRY = CATALOG.find((e) => e.id === "openrouter")!;

/** Modeli prek OpenRouterja: vpisani v OPENROUTER_MODELS ali samodejno najdeni brezplačni. */
export function openRouterModels(): Promise<string[]> {
  return resolveModels(OPENROUTER_ENTRY, process.env);
}

/**
 * Dodatni ponudniki z OpenAI-združljivim API-jem (Groq, NVIDIA, Mistral … iz lib/ai/catalog.mjs)
 * in prosto mesto CUSTOM_AI_* za katerikoli drug ponudnik.
 * Seznam brezplačnih ponudnikov: https://github.com/open-free-llm-api/awesome-freellm-apis
 */
type CompatProvider = {
  id: string;
  name: string;
  baseUrl: string;
  key?: string;
  models: string[];
};

async function compatProviders(): Promise<CompatProvider[]> {
  const entries = CATALOG.filter((e) => e.kind === "compat" && process.env[e.envKey]);
  const list: CompatProvider[] = await Promise.all(
    entries.map(async (e) => ({
      id: e.id,
      name: e.name,
      baseUrl: e.baseUrl!,
      key: process.env[e.envKey],
      models: await resolveModels(e, process.env),
    })),
  );
  // Prosto mesto za katerikoli drug OpenAI-združljiv ponudnik (deluje tudi brez ključa).
  if (process.env.CUSTOM_AI_BASE_URL) {
    list.push({
      id: "custom",
      name: process.env.CUSTOM_AI_NAME || "Dodatni AI",
      baseUrl: process.env.CUSTOM_AI_BASE_URL.replace(/\/+$/, ""),
      key: process.env.CUSTOM_AI_API_KEY,
      models: envList(process.env.CUSTOM_AI_MODELS),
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

/** Vrne vse AI, za katere je nastavljen API ključ (modeli se po potrebi poiščejo samodejno). */
export async function availableParticipants(): Promise<Participant[]> {
  const list: Participant[] = [];
  if (process.env.OPENAI_API_KEY) list.push({ id: "openai", name: "ChatGPT", provider: "openai" });
  if (process.env.ANTHROPIC_API_KEY) list.push({ id: "claude", name: "Claude", provider: "claude" });
  if (process.env.GEMINI_API_KEY) list.push({ id: "gemini", name: "Gemini", provider: "gemini" });
  if (process.env.PERPLEXITY_API_KEY) {
    list.push({ id: "perplexity", name: "Perplexity", provider: "perplexity" });
  }
  if (process.env.OPENROUTER_API_KEY) {
    for (const model of await openRouterModels()) {
      list.push({
        id: `openrouter:${model}`,
        name: `${shortModelName(model)} (OpenRouter)`,
        provider: "openrouter",
        model,
      });
    }
  }
  for (const c of await compatProviders()) {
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
  // Če imata dva modela enako kratko ime, pokaži polno ime modela.
  const counts = new Map<string, number>();
  for (const p of list) counts.set(p.name, (counts.get(p.name) ?? 0) + 1);
  return list.map((p) =>
    (counts.get(p.name) ?? 0) > 1 && p.model
      ? { ...p, name: p.name.replace(/^[^(]+/, `${p.model.replace(/:free$/, "")} `) }
      : p,
  );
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
    ? [wanted, "claude", "openai", "gemini", "openrouter", "perplexity"]
    : ["claude", "openai", "gemini", "openrouter", "perplexity"];
  for (const provider of order) {
    const found = participants.find((p) => p.provider === provider);
    if (found) return found;
  }
  return participants[0];
}
