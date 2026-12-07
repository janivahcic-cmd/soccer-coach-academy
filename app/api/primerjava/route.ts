import Anthropic from "@anthropic-ai/sdk";

// Vsi ponudniki dobijo isto sistemsko navodilo, da je primerjava poštena.
const SYSTEM_PROMPT =
  "Si izkušen nogometni trener in metodik (UEFA licenca). Odgovarjaj v slovenščini, " +
  "jasno in praktično. Ko pripravljaš trening, navedi dele (ogrevanje, glavni del, zaključek), " +
  "trajanje, število igralcev, velikost prostora in ključne trenerske poudarke.";

const MAX_PROMPT_CHARS = 4000;

type Provider = "claude" | "gemini" | "openrouter";

type Result = { text: string; model: string };

class ProviderError extends Error {}

async function askClaude(prompt: string): Promise<Result> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new ProviderError("Manjka ANTHROPIC_API_KEY v .env.local");
  }
  const client = new Anthropic();
  const model = process.env.CLAUDE_MODEL || "claude-opus-5-5";

  try {
    const response = await client.beta.messages.create({
      model,
      max_tokens: 16000,
      output_config: { effort: "medium" },
      // Če Claude zavrne zahtevo, jo API samodejno ponovi na rezervnem modelu.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: prompt }],
    });

    if (response.stop_reason === "refusal") {
      throw new ProviderError("Claude je zavrnil odgovor na to vprašanje.");
    }
    const text = response.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("")
      .trim();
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

async function askGemini(prompt: string): Promise<Result> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new ProviderError("Manjka GEMINI_API_KEY v .env.local");
  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
      }),
    },
  );
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ProviderError(
      `Gemini napaka ${res.status}: ${data?.error?.message ?? res.statusText}`,
    );
  }
  const parts: { text?: string }[] = data?.candidates?.[0]?.content?.parts ?? [];
  const text = parts.map((p) => p.text ?? "").join("").trim();
  if (!text) throw new ProviderError("Gemini ni vrnil besedila.");
  return { text, model: data?.modelVersion ?? model };
}

async function askOpenRouter(prompt: string): Promise<Result> {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) throw new ProviderError("Manjka OPENROUTER_API_KEY v .env.local");
  const model = process.env.OPENROUTER_MODEL || "openai/gpt-oss-120b:free";

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
      "X-Title": "Soccer Coach Academy",
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
    }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ProviderError(
      `OpenRouter napaka ${res.status}: ${data?.error?.message ?? res.statusText}`,
    );
  }
  const text: string = (data?.choices?.[0]?.message?.content ?? "").trim();
  if (!text) throw new ProviderError("OpenRouter ni vrnil besedila.");
  return { text, model: data?.model ?? model };
}

const PROVIDERS: Record<Provider, (prompt: string) => Promise<Result>> = {
  claude: askClaude,
  gemini: askGemini,
  openrouter: askOpenRouter,
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const provider = body?.provider as Provider | undefined;
  const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";

  if (!provider || !(provider in PROVIDERS)) {
    return Response.json({ error: "Neznan ponudnik." }, { status: 400 });
  }
  if (!prompt) {
    return Response.json({ error: "Vprašanje je prazno." }, { status: 400 });
  }
  if (prompt.length > MAX_PROMPT_CHARS) {
    return Response.json(
      { error: `Vprašanje je predolgo (največ ${MAX_PROMPT_CHARS} znakov).` },
      { status: 400 },
    );
  }

  const started = Date.now();
  try {
    const result = await PROVIDERS[provider](prompt);
    return Response.json({ ...result, ms: Date.now() - started });
  } catch (error) {
    const message =
      error instanceof ProviderError ? error.message : "Nepričakovana napaka strežnika.";
    if (!(error instanceof ProviderError)) console.error(`[primerjava/${provider}]`, error);
    return Response.json({ error: message, ms: Date.now() - started }, { status: 502 });
  }
}
