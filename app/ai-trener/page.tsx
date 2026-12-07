"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "../components/Navbar";

type Mode = "openai" | "claude" | "dual";
type StepId = "answer" | "draft" | "review" | "final";

type Step =
  | { status: "loading" }
  | { status: "done"; text: string; model: string; ms: number }
  | { status: "error"; error: string };

const MODES: { id: Mode; title: string; desc: string }[] = [
  { id: "openai", title: "ChatGPT", desc: "Samostojno pripravi trening ali analizo." },
  { id: "claude", title: "Claude", desc: "Samostojno pripravi trening ali analizo." },
  {
    id: "dual",
    title: "Dual AI",
    desc: "ChatGPT pripravi osnutek, Claude ga kritično pregleda, ChatGPT pripravi končno različico.",
  },
];

const STEP_INFO: Record<StepId, { title: string; who: string; color: string }> = {
  answer: { title: "Odgovor", who: "", color: "#60a5fa" },
  draft: { title: "1. Osnutek", who: "ChatGPT", color: "#10a37f" },
  review: { title: "2. Strokovni pregled", who: "Claude", color: "#d97757" },
  final: { title: "3. Končna različica", who: "ChatGPT po pregledu", color: "#60a5fa" },
};

const EXAMPLES = [
  "Pripravi 75-minutni trening za U12 (14 igralcev), poudarek na presingu.",
  "Pripravi trening za U15 za izgradnjo igre od vratarja proti visokemu presingu.",
  "Kako razvijati igralca na poziciji 6 v starosti 14–16 let?",
];

export default function AiTrenerPage() {
  const [mode, setMode] = useState<Mode>("dual");
  const [prompt, setPrompt] = useState("");
  const [steps, setSteps] = useState<Partial<Record<StepId, Step>>>({});
  const [running, setRunning] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    const question = prompt.trim();
    if (!question || running) return;

    setSteps({});
    setRequestError(null);
    setRunning(true);
    try {
      const res = await fetch("/api/ai-trener", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, prompt: question }),
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        setRequestError(data?.error ?? `Napaka ${res.status}`);
        return;
      }

      // Strežnik pošilja eno JSON vrstico na dogodek.
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += value;
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const ev = JSON.parse(line);
          if (ev.type === "step-start") {
            setSteps((s) => ({ ...s, [ev.step]: { status: "loading" } }));
          } else if (ev.type === "step-done") {
            setSteps((s) => ({
              ...s,
              [ev.step]: { status: "done", text: ev.text, model: ev.model, ms: ev.ms },
            }));
          } else if (ev.type === "error") {
            setSteps((s) => ({ ...s, [ev.step]: { status: "error", error: ev.error } }));
          }
        }
      }
    } catch {
      setRequestError("Povezava s strežnikom ni uspela.");
    } finally {
      setRunning(false);
    }
  }

  const order: StepId[] = mode === "dual" ? ["final", "review", "draft"] : ["answer"];
  const visible = order.filter((id) => steps[id]);

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px 64px" }}>
        <h1 style={{ fontSize: 40, fontWeight: 700, marginBottom: 8 }}>AI Trener</h1>
        <p style={{ color: "#94a3b8", fontSize: 18, marginBottom: 24 }}>
          Oba modela delata po istih strokovnih standardih Soccer Coach Academy.{" "}
          <Link href="/primerjava" style={{ color: "#60a5fa" }}>
            Primerjaj vse modele →
          </Link>
        </p>

        <form onSubmit={run}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 12,
              marginBottom: 16,
            }}
          >
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                disabled={running}
                style={{
                  textAlign: "left",
                  padding: 16,
                  borderRadius: 12,
                  border: `2px solid ${mode === m.id ? "#2563eb" : "#1e293b"}`,
                  background: mode === m.id ? "#172554" : "#0f172a",
                  color: "white",
                  cursor: running ? "not-allowed" : "pointer",
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 700 }}>{m.title}</div>
                <div style={{ fontSize: 14, color: "#94a3b8", marginTop: 4, lineHeight: 1.4 }}>
                  {m.desc}
                </div>
              </button>
            ))}
          </div>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) run(e);
            }}
            placeholder="Opiši, kaj potrebuješ: starost, število igralcev, trajanje, cilj treninga…"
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
            {EXAMPLES.map((ex) => (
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
            disabled={!prompt.trim() || running}
            style={{
              padding: "14px 36px",
              fontSize: 18,
              background: !prompt.trim() || running ? "#1e3a8a" : "#2563eb",
              color: "white",
              border: "none",
              borderRadius: 12,
              cursor: !prompt.trim() || running ? "not-allowed" : "pointer",
            }}
          >
            {running ? "Delam…" : "Pripravi"}
          </button>
        </form>

        {requestError && (
          <p style={{ color: "#f87171", marginTop: 24 }}>{requestError}</p>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 32 }}>
          {visible.map((id) => (
            <StepCard
              key={id}
              info={
                id === "answer"
                  ? { ...STEP_INFO.answer, who: mode === "claude" ? "Claude" : "ChatGPT" }
                  : STEP_INFO[id]
              }
              step={steps[id]!}
              collapsible={mode === "dual" && id !== "final"}
            />
          ))}
        </div>
      </main>
    </>
  );
}

function StepCard({
  info,
  step,
  collapsible,
}: {
  info: { title: string; who: string; color: string };
  step: Step;
  collapsible: boolean;
}) {
  const header = (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: info.color }}>
        {info.title}
        {info.who && <span style={{ color: "#94a3b8", fontWeight: 400 }}> · {info.who}</span>}
      </h2>
      {step.status === "done" && (
        <span style={{ fontSize: 13, color: "#64748b" }}>
          {step.model} · {(step.ms / 1000).toFixed(1)} s
        </span>
      )}
    </div>
  );

  const body =
    step.status === "loading" ? (
      <p style={{ color: "#94a3b8" }}>Razmišlja…</p>
    ) : step.status === "error" ? (
      <p style={{ color: "#f87171", lineHeight: 1.5 }}>{step.error}</p>
    ) : (
      <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.6, fontSize: 15, color: "#e2e8f0" }}>
        {step.text}
      </div>
    );

  const style: React.CSSProperties = {
    background: "#0f172a",
    border: "1px solid #1e293b",
    borderLeft: `4px solid ${info.color}`,
    borderRadius: 12,
    padding: 20,
  };

  // Osnutek in pregled sta po privzetem zložena, ko sta gotova; končna različica je vedno odprta.
  if (collapsible && step.status === "done") {
    return (
      <details style={style}>
        <summary style={{ cursor: "pointer", listStyle: "none" }}>{header}</summary>
        <div style={{ marginTop: 12 }}>{body}</div>
      </details>
    );
  }
  return (
    <section style={style}>
      {header}
      <div style={{ marginTop: 12 }}>{body}</div>
    </section>
  );
}
