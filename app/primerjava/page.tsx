"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import RichText from "../components/RichText";
import { PROFILES, ProfilePicker, type Profile } from "../components/ProfilePicker";

type Provider = "openai" | "claude" | "gemini" | "openrouter" | "perplexity";

type Answer =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "done"; text: string; model: string; ms: number }
  | { status: "error"; error: string };

const PROVIDERS: { id: Provider; name: string; color: string; note: string }[] = [
  { id: "openai", name: "ChatGPT", color: "#10a37f", note: "OpenAI" },
  { id: "claude", name: "Claude", color: "#d97757", note: "Anthropic" },
  { id: "gemini", name: "Gemini", color: "#4f8ff7", note: "Google · brezplačni paket" },
  { id: "openrouter", name: "OpenRouter", color: "#a78bfa", note: "brezplačen odprtokodni model" },
  { id: "perplexity", name: "Perplexity", color: "#22d3ee", note: "spletno iskanje z viri" },
];


const initialAnswers = (): Record<Provider, Answer> => ({
  openai: { status: "idle" },
  claude: { status: "idle" },
  gemini: { status: "idle" },
  openrouter: { status: "idle" },
  perplexity: { status: "idle" },
});

export default function PrimerjavaPage() {
  const [prompt, setPrompt] = useState("");
  const [profile, setProfile] = useState<Profile>("splosno");
  const current = PROFILES.find((p) => p.id === profile)!;
  const [answers, setAnswers] = useState<Record<Provider, Answer>>(initialAnswers);

  const isLoading = Object.values(answers).some((a) => a.status === "loading");

  async function ask(provider: Provider, question: string) {
    setAnswers((prev) => ({ ...prev, [provider]: { status: "loading" } }));
    try {
      const res = await fetch("/api/primerjava", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, profile, prompt: question }),
      });
      const data = await res.json();
      setAnswers((prev) => ({
        ...prev,
        [provider]: res.ok
          ? { status: "done", text: data.text, model: data.model, ms: data.ms }
          : { status: "error", error: data.error ?? `Napaka ${res.status}` },
      }));
    } catch {
      setAnswers((prev) => ({
        ...prev,
        [provider]: { status: "error", error: "Povezava s strežnikom ni uspela." },
      }));
    }
  }

  function compare(e: React.FormEvent) {
    e.preventDefault();
    const question = prompt.trim();
    if (!question || isLoading) return;
    // Vse zahteve gredo hkrati; vsaka kartica se izpolni, ko pride njen odgovor.
    PROVIDERS.forEach((p) => ask(p.id, question));
  }

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 24px 64px" }}>
        <h1 style={{ fontSize: 40, fontWeight: 700, marginBottom: 8 }}>Primerjava AI modelov</h1>
        <p style={{ color: "#94a3b8", fontSize: 18, marginBottom: 24 }}>
          Isto vprašanje pošlji vsem modelom in primerjaj odgovore.
        </p>

        <form onSubmit={compare}>
          <ProfilePicker value={profile} onChange={setProfile} disabled={isLoading} />
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) compare(e);
            }}
            placeholder={current.placeholder}
            rows={4}
            maxLength={4000}
            style={{
              width: "100%",
              padding: 16,
              fontSize: 17,
              borderRadius: 12,
              border: "1px solid #334155",
              background: "#0f172a",
              color: "white",
              resize: "vertical",
              boxSizing: "border-box",
            }}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "12px 0" }}>
            {current.examples.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setPrompt(ex)}
                style={{
                  padding: "6px 12px",
                  fontSize: 14,
                  borderRadius: 999,
                  border: "1px solid #334155",
                  background: "transparent",
                  color: "#cbd5e1",
                  cursor: "pointer",
                }}
              >
                {ex}
              </button>
            ))}
          </div>
          <button
            type="submit"
            disabled={!prompt.trim() || isLoading}
            style={{
              padding: "14px 36px",
              fontSize: 18,
              background: !prompt.trim() || isLoading ? "#1e3a8a" : "#2563eb",
              color: "white",
              border: "none",
              borderRadius: 12,
              cursor: !prompt.trim() || isLoading ? "not-allowed" : "pointer",
            }}
          >
            {isLoading ? "Čakam na odgovore…" : "Primerjaj"}
          </button>
        </form>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 20,
            marginTop: 32,
          }}
        >
          {PROVIDERS.map((p) => (
            <AnswerCard key={p.id} provider={p} answer={answers[p.id]} />
          ))}
        </div>
      </main>
    </>
  );
}

function AnswerCard({
  provider,
  answer,
}: {
  provider: (typeof PROVIDERS)[number];
  answer: Answer;
}) {
  return (
    <section
      style={{
        background: "#0f172a",
        border: "1px solid #1e293b",
        borderTop: `4px solid ${provider.color}`,
        borderRadius: 12,
        padding: 20,
        minHeight: 200,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: provider.color }}>{provider.name}</h2>
        <span style={{ fontSize: 13, color: "#64748b" }}>{provider.note}</span>
      </header>
      {answer.status === "done" && (
        <p style={{ fontSize: 13, color: "#64748b", margin: "4px 0 0" }}>
          {answer.model} · {(answer.ms / 1000).toFixed(1)} s
        </p>
      )}

      <div style={{ marginTop: 16, flex: 1 }}>
        {answer.status === "idle" && <p style={{ color: "#475569" }}>Odgovor se prikaže tukaj.</p>}
        {answer.status === "loading" && <p style={{ color: "#94a3b8" }}>Razmišlja…</p>}
        {answer.status === "error" && (
          <p style={{ color: "#f87171", lineHeight: 1.5 }}>{answer.error}</p>
        )}
        {answer.status === "done" && (
          <RichText text={answer.text} />
        )}
      </div>
    </section>
  );
}
