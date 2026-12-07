// @ts-check
/**
 * KATALOG AI PONUDNIKOV + SAMODEJNO ISKANJE MODELOV
 *
 * Ena datoteka, ki jo uporabljata:
 *  - aplikacija (lib/ai/providers.ts) – katere modele vprašati,
 *  - ukaz `npm run ai:nastavi` (scripts/ai-nastavi.mjs) – preverjanje ključev.
 *
 * Napisano v navadnem JavaScriptu, da deluje tudi brez prevajanja (node scripts/...).
 */
import Anthropic from "@anthropic-ai/sdk";

/**
 * @typedef {{
 *   id: string,
 *   name: string,
 *   envKey: string,
 *   modelsEnv?: string,
 *   signupUrl: string,
 *   free: boolean,
 *   note: string,
 *   kind: "openai" | "anthropic" | "gemini" | "openrouter" | "perplexity" | "compat",
 *   baseUrl?: string,
 *   defaultModels?: string[],
 * }} CatalogEntry
 */

/** @type {CatalogEntry[]} */
export const CATALOG = [
  {
    id: "gemini",
    name: "Gemini (Google)",
    envKey: "GEMINI_API_KEY",
    signupUrl: "https://aistudio.google.com/apikey",
    free: true,
    note: "brezplačno, brez kartice",
    kind: "gemini",
  },
  {
    id: "groq",
    name: "Groq",
    envKey: "GROQ_API_KEY",
    modelsEnv: "GROQ_MODELS",
    signupUrl: "https://console.groq.com/keys",
    free: true,
    note: "brezplačno, brez kartice, zelo hiter",
    kind: "compat",
    baseUrl: "https://api.groq.com/openai/v1",
    defaultModels: ["openai/gpt-oss-120b"],
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    envKey: "OPENROUTER_API_KEY",
    modelsEnv: "OPENROUTER_MODELS",
    signupUrl: "https://openrouter.ai/keys",
    free: true,
    note: "brezplačni modeli, en ključ za veliko AI – modeli se poiščejo samodejno",
    kind: "openrouter",
  },
  {
    id: "nvidia",
    name: "NVIDIA NIM",
    envKey: "NVIDIA_API_KEY",
    modelsEnv: "NVIDIA_MODELS",
    signupUrl: "https://build.nvidia.com",
    free: true,
    note: "brezplačno, potrebna potrditev s telefonom",
    kind: "compat",
    baseUrl: "https://integrate.api.nvidia.com/v1",
    defaultModels: ["moonshotai/kimi-k2.6"],
  },
  {
    id: "mistral",
    name: "Mistral",
    envKey: "MISTRAL_API_KEY",
    modelsEnv: "MISTRAL_MODELS",
    signupUrl: "https://console.mistral.ai/api-keys",
    free: true,
    note: "brezplačni paket (pogoji se spreminjajo)",
    kind: "compat",
    baseUrl: "https://api.mistral.ai/v1",
    defaultModels: ["mistral-small-latest"],
  },
  {
    id: "openai",
    name: "ChatGPT (OpenAI)",
    envKey: "OPENAI_API_KEY",
    signupUrl: "https://platform.openai.com/api-keys",
    free: false,
    note: "plačljivo, ločeno od naročnine ChatGPT Plus",
    kind: "openai",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    envKey: "PERPLEXITY_API_KEY",
    signupUrl: "https://www.perplexity.ai/account/api",
    free: false,
    note: "plačljivo, išče po spletu in navaja vire – v Dual AI preveri strokovne vire",
    kind: "perplexity",
  },
  {
    id: "claude",
    name: "Claude (Anthropic)",
    envKey: "ANTHROPIC_API_KEY",
    signupUrl: "https://console.anthropic.com",
    free: false,
    note: "plačljivo, nov račun dobi majhen začetni kredit",
    kind: "anthropic",
  },
];

/** Modeli, ki niso za klepet (vgrajevanje, govor, slike, varnostni filtri …). */
const NON_CHAT = /(embed|whisper|tts|speech|transcrib|audio|rerank|guard|safeguard|moderation|image|vision-only|ocr|parse|retriever|reward|clip)/i;

/** Seznam iz okoljske spremenljivke, ločen z vejico. */
export function envList(/** @type {string | undefined} */ raw) {
  if (!raw) return [];
  return [...new Set(raw.split(",").map((m) => m.trim()).filter(Boolean))];
}

/** @param {string} url @param {Record<string,string>} headers */
async function getJson(url, headers = {}) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data?.error?.message ?? data?.error ?? data?.message ?? res.statusText;
    throw new Error(`${res.status}: ${typeof msg === "string" ? msg : JSON.stringify(msg)}`);
  }
  return data;
}

// ── Predpomnilnik (cache), da seznamov modelov ne beremo ob vsakem vprašanju ──
const CACHE_MS = 6 * 60 * 60 * 1000; // 6 ur
/** @type {Map<string, { at: number, models: string[] }>} */
const cache = new Map();

/**
 * Brezplačni modeli na OpenRouterju, najnovejši najprej. Javni seznam, ključ ni potreben.
 * @param {number} max
 */
export async function discoverOpenRouterFree(max = 3) {
  const data = await getJson("https://openrouter.ai/api/v1/models");
  /** @type {any[]} */
  const all = Array.isArray(data?.data) ? data.data : [];
  return all
    .filter((m) => {
      const free =
        String(m.id).endsWith(":free") ||
        (String(m.pricing?.prompt) === "0" && String(m.pricing?.completion) === "0");
      const outputs = m.architecture?.output_modalities;
      const textOut = !Array.isArray(outputs) || outputs.includes("text");
      return free && textOut && !NON_CHAT.test(m.id);
    })
    .sort((a, b) => (b.created ?? 0) - (a.created ?? 0))
    .slice(0, max)
    .map((m) => String(m.id));
}

/**
 * Modeli, ki jih ponudnik ponuja s tem ključem (OpenAI-združljiv /models).
 * @param {string} baseUrl @param {string} key
 */
async function listCompatModels(baseUrl, key) {
  const data = await getJson(`${baseUrl}/models`, { Authorization: `Bearer ${key}` });
  /** @type {any[]} */
  const all = Array.isArray(data?.data) ? data.data : [];
  return all.map((m) => String(m.id)).filter((id) => !NON_CHAT.test(id));
}

/**
 * Katere modele vprašati pri ponudniku.
 * - Če so modeli vpisani v .env.local (npr. GROQ_MODELS=a,b), uporabi te.
 * - Sicer ("auto") jih poišči sam: privzeti model, če obstaja, drugače prvi primeren s seznama.
 * Ob napaki pri iskanju vrne privzete modele, da aplikacija vseeno deluje.
 * @param {CatalogEntry} entry
 * @param {Record<string, string | undefined>} env
 * @returns {Promise<string[]>}
 */
export async function resolveModels(entry, env) {
  const configured = entry.modelsEnv ? envList(env[entry.modelsEnv]) : [];
  if (configured.length > 0 && !(configured.length === 1 && configured[0] === "auto")) {
    return configured;
  }

  const cacheKey = `${entry.id}:${env[entry.envKey]?.slice(-6) ?? ""}`;
  const hit = cache.get(cacheKey);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.models;

  let models = entry.defaultModels ?? [];
  try {
    if (entry.kind === "openrouter") {
      const max = Number(env.OPENROUTER_MAX) || 3;
      const found = await discoverOpenRouterFree(max);
      if (found.length > 0) models = found;
    } else if (entry.kind === "compat" && entry.baseUrl && env[entry.envKey]) {
      const available = await listCompatModels(entry.baseUrl, /** @type {string} */ (env[entry.envKey]));
      const keep = models.filter((m) => available.includes(m));
      models = keep.length > 0 ? keep : available.slice(0, 1);
    }
  } catch {
    // Iskanje ni uspelo (omrežje, omejitev) – ostanemo pri privzetih modelih.
  }
  if (entry.kind === "openrouter" && models.length === 0) models = ["openai/gpt-oss-120b:free"];

  cache.set(cacheKey, { at: Date.now(), models });
  return models;
}

/**
 * Preveri, ali API ključ deluje (brez porabe – kliče samo seznam modelov).
 * @param {CatalogEntry} entry @param {string} key
 * @returns {Promise<{ ok: boolean, message: string }>}
 */
export async function validateKey(entry, key) {
  try {
    switch (entry.kind) {
      case "anthropic": {
        const client = new Anthropic({ apiKey: key });
        await client.models.list({ limit: 1 });
        break;
      }
      case "gemini":
        await getJson("https://generativelanguage.googleapis.com/v1beta/models", { "x-goog-api-key": key });
        break;
      case "openai":
        await getJson("https://api.openai.com/v1/models", { Authorization: `Bearer ${key}` });
        break;
      case "openrouter":
        await getJson("https://openrouter.ai/api/v1/key", { Authorization: `Bearer ${key}` });
        break;
      case "compat":
        await getJson(`${entry.baseUrl}/models`, { Authorization: `Bearer ${key}` });
        break;
      case "perplexity": {
        // Perplexity nima brezplačnega preverjanja ključa – pošljemo zelo kratko vprašanje (strošek < 0,01 $).
        const res = await fetch("https://api.perplexity.ai/v1/responses", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
          body: JSON.stringify({ model: process.env.PERPLEXITY_MODEL || "sonar-pro", input: "Reply with OK." }),
          signal: AbortSignal.timeout(30000),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(`${res.status}: ${data?.error?.message ?? res.statusText}`);
        }
        break;
      }
    }
    return { ok: true, message: "deluje" };
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) return { ok: false, message: "neveljaven ključ" };
    if (error instanceof Anthropic.APIError) return { ok: false, message: `napaka ${error.status}` };
    const msg = error instanceof Error ? error.message : String(error);
    return { ok: false, message: /^40[13]/.test(msg) ? "neveljaven ključ" : msg };
  }
}
