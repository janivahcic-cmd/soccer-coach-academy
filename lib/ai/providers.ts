import Anthropic from "@anthropic-ai/sdk";

/**
 * Skupni sloj za komunikacijo z vsemi AI ponudniki.
 * Vsak ponudnik dobi enako obliko vhoda (sistemsko navodilo + sporočilo uporabnika)
 * in vrne enako obliko izhoda, zato jih lahko poljubno kombiniramo.
 * API ključi se berejo samo na strežniku iz okoljskih spremenljivk.
 */

export type ProviderId = "openai" | "claude" | "gemini" | "openrouter";

export type AskInput = { system: string; prompt: string };
export type AskResult = { text: string; model: string };

/** Napaka, katere sporočilo je varno pokazati uporabniku. */
export class ProviderError extends Error {}

export const PROVIDER_NAMES: Record<ProviderId, string> = {
  openai: "ChatGPT",
  claude: "Claude",
  gemini: "Gemini",
  openrouter: "OpenRouter",
};

async function askClaude({ system, prompt }: AskInput): Promise<AskResult> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new ProviderError("Manjka ANTHROPIC_API_KEY v .env.local");
  }
  const client = new Anthropic();
  const model = process.env.CLAUDE_MODEL || "claude-opus-5-5";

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
  { system, prompt }: AskInput,
  extraHeaders: Record<string, string> = {},
): Promise<AskResult> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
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
    process.env.OPENAI_MODEL || "gpt-6.2-astra",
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
    process.env.OPENROUTER_MODEL || "openai/gpt-oss-120b:free",
    input,
    { "X-Title": "Soccer Coach Academy" },
  );
}

async function askGemini({ system, prompt }: AskInput): Promise<AskResult> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new ProviderError("Manjka GEMINI_API_KEY v .env.local");
  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";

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
