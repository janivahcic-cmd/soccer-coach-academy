#!/usr/bin/env node
/**
 * Samodejna nastavitev AI ponudnikov.
 *
 *   npm run ai:nastavi   – za vsakega ponudnika pokaže, kje dobiš ključ, ga preveri in zapiše v .env.local
 *   npm run ai:preveri   – samo preveri obstoječe ključe in pokaže, katere modele bo aplikacija uporabila
 *
 * Ključi ostanejo samo na tvojem računalniku v .env.local (ta datoteka se ne shrani v git).
 */
import { existsSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { resolve } from "node:path";
import { createInterface } from "node:readline";
import { CATALOG, resolveModels, validateKey } from "../lib/ai/catalog.mjs";

const ENV_PATH = resolve(process.cwd(), ".env.local");
const CHECK_ONLY = process.argv.includes("--preveri");

const c = {
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
  bold: (s) => `\x1b[1m${s}\x1b[0m`,
};

// ── .env.local: preberi in zapiši, ne da bi pokvarili ostale vrstice ──
function readEnv() {
  const lines = existsSync(ENV_PATH) ? readFileSync(ENV_PATH, "utf8").split("\n") : [];
  const values = {};
  for (const line of lines) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) values[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return { lines, values };
}

function writeEnv(lines, updates) {
  const out = [...lines];
  let addedBlank = false;
  for (const [key, value] of Object.entries(updates)) {
    const idx = out.findIndex((l) => new RegExp(`^\\s*${key}\\s*=`).test(l));
    if (value === null) {
      if (idx >= 0) out.splice(idx, 1);
    } else if (idx >= 0) {
      out[idx] = `${key}=${value}`;
    } else {
      while (out.length && out[out.length - 1] === "") out.pop();
      if (!addedBlank && out.length) out.push("");
      addedBlank = true;
      out.push(`${key}=${value}`);
    }
  }
  writeFileSync(ENV_PATH, out.join("\n").replace(/\n*$/, "\n"));
  try {
    chmodSync(ENV_PATH, 0o600); // samo lastnik lahko bere
  } catch {
    // Windows – ni pomembno
  }
}

// ── Vnos ključa brez izpisa na zaslon ──
// Vrstice beremo zaporedno prek iteratorja, da se nobena ne izgubi med preverjanjem ključa.
function createPrompter() {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY });
  const lines = rl[Symbol.asyncIterator]();
  let muted = false;
  const original = rl._writeToOutput?.bind(rl);
  if (original) {
    rl._writeToOutput = (s) => {
      if (!muted) original(s);
      else original(s.includes("\n") || s.includes("\r") ? "\n" : "*".repeat(s.length));
    };
  }
  return {
    async askHidden(question) {
      process.stdout.write(question);
      muted = true;
      const { value, done } = await lines.next();
      muted = false;
      if (!process.stdin.isTTY) process.stdout.write("\n");
      return done ? "" : String(value).trim();
    },
    close: () => rl.close(),
  };
}

const mask = (key) => (key.length > 10 ? `${key.slice(0, 4)}…${key.slice(-4)}` : "****");

async function check(entry, key) {
  process.stdout.write(c.dim("   preverjam … "));
  const r = await validateKey(entry, key);
  console.log(r.ok ? c.green("✓ deluje") : c.red(`✗ ${r.message}`));
  return r.ok;
}

async function main() {
  console.log(c.bold("\n⚽ Soccer Coach Academy – nastavitev AI ponudnikov\n"));
  const { lines, values } = readEnv();
  const updates = {};
  const prompter = CHECK_ONLY ? null : createPrompter();

  for (const entry of CATALOG) {
    const current = values[entry.envKey];
    const tag = entry.free ? c.green("BREZPLAČNO") : c.dim("plačljivo");
    console.log(`${c.bold(entry.name)}  ${tag}  ${c.dim(entry.note)}`);

    if (CHECK_ONLY) {
      if (current) {
        console.log(c.dim(`   ključ ${mask(current)}`));
        await check(entry, current);
      } else {
        console.log(c.dim(`   ni ključa – dobiš ga na ${entry.signupUrl}`));
      }
      console.log();
      continue;
    }

    if (current) {
      console.log(c.dim(`   obstoječi ključ ${mask(current)}`));
      const ok = await check(entry, current);
      const hint = ok ? "Enter = obdrži" : "Enter = obdrži vseeno";
      const answer = await prompter.askHidden(`   Nov ključ (${hint}, "-" = odstrani): `);
      if (answer === "-") updates[entry.envKey] = null;
      else if (answer) {
        if (await check(entry, answer)) updates[entry.envKey] = answer;
        else console.log(c.dim("   Ključ ni deloval, ostaja obstoječi."));
      }
    } else {
      console.log(`   Ključ dobiš na: ${entry.signupUrl}`);
      const answer = await prompter.askHidden("   Prilepi ključ (Enter = preskoči): ");
      if (answer) {
        if (await check(entry, answer)) updates[entry.envKey] = answer;
        else console.log(c.dim("   Ključ ni deloval, preskočeno. Poženi ukaz znova, ko ga popraviš."));
      }
    }
    console.log();
  }
  prompter?.close();

  if (Object.keys(updates).length > 0) {
    writeEnv(lines, updates);
    console.log(c.green(`✓ Shranjeno v ${ENV_PATH}\n`));
  }

  // ── Kateri modeli bodo sodelovali v načinu "Vsi AI" ──
  const env = { ...process.env, ...readEnv().values };
  const active = CATALOG.filter((e) => env[e.envKey]);
  if (active.length === 0) {
    console.log(c.red("Noben ponudnik še ni nastavljen. Začni z brezplačnim: Gemini ali Groq."));
    return;
  }
  console.log(c.bold("Modeli, ki bodo odgovarjali v načinu »Vsi AI«:"));
  for (const entry of active) {
    let models;
    if (entry.kind === "openai") models = [env.OPENAI_MODEL || "gpt-6.2-astra"];
    else if (entry.kind === "anthropic") models = [env.CLAUDE_MODEL || "claude-opus-5-5"];
    else if (entry.kind === "gemini") models = [env.GEMINI_MODEL || "gemini-flash-latest"];
    else if (entry.kind === "perplexity") models = [env.PERPLEXITY_MODEL || "sonar-pro"];
    else models = await resolveModels(entry, env);
    console.log(`  ${entry.name}: ${models.join(", ")}`);
  }
  console.log(c.dim("\nČe aplikacija že teče, jo ponovno zaženi (npm run dev), da prebere nove ključe.\n"));
}

main().catch((e) => {
  console.error(c.red(`Napaka: ${e instanceof Error ? e.message : e}`));
  process.exit(1);
});
