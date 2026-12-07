"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { PROFILES, ProfilePicker, type Profile } from "../components/ProfilePicker";
import RichText from "../components/RichText";

type Mode = "vsi" | "dual" | "openai" | "claude" | "gemini" | "perplexity";
type StepKind = "info" | "final" | "intermediate";
type PlanStep = { id: string; label: string; kind: StepKind };

type Step =
  | { status: "waiting" }
  | { status: "loading" }
  | { status: "done"; text: string; model: string; ms: number }
  | { status: "error"; error: string };

const MODES: { id: Mode; title: string; desc: string }[] = [
  {
    id: "vsi",
    title: "Vsi AI",
    desc: "Vprašanje dobijo vsi AI hkrati, nato en model odgovore primerja in združi v najboljši odgovor.",
  },
  {
    id: "dual",
    title: "Dual AI",
    desc: "Standard JANI AI: ChatGPT analizira, Claude neodvisno pregleda, Perplexity preveri vire, sledi končna sinteza.",
  },
  { id: "openai", title: "ChatGPT", desc: "Odgovori samo ChatGPT." },
  { id: "claude", title: "Claude", desc: "Odgovori samo Claude." },
  { id: "gemini", title: "Gemini", desc: "Odgovori samo Gemini." },
  { id: "perplexity", title: "Perplexity", desc: "Išče po spletu in navede vire." },
];

const COLORS = ["#60a5fa", "#10a37f", "#d97757", "#4f8ff7", "#a78bfa", "#f59e0b", "#ec4899", "#14b8a6"];

export default function AiPage() {
  const [mode, setMode] = useState<Mode>("vsi");
  const [profile, setProfile] = useState<Profile>("auto");
  const current = PROFILES.find((p) => p.id === profile)!;
  const [prompt, setPrompt] = useState("");
  const [plan, setPlan] = useState<PlanStep[]>([]);
  const [steps, setSteps] = useState<Record<string, Step>>({});
  const [running, setRunning] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [available, setAvailable] = useState<string[] | null>(null);

  useEffect(() => {
    fetch("/api/ai")
      .then((r) => r.json())
      .then((d) => setAvailable(d.participants ?? []))
      .catch(() => setAvailable([]));
  }, []);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    const question = prompt.trim();
    if (!question || running) return;

    setPlan([]);
    setSteps({});
    setGeneralError(null);
    setRunning(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, profile, prompt: question }),
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        setGeneralError(data?.error ?? `Napaka ${res.status}`);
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
          if (ev.type === "plan") {
            // Načrt lahko pride v več delih (najprej izbor strokovnjaka, nato koraki načina).
            setPlan((p) => [...p, ...ev.steps]);
            setSteps((s) => ({
              ...s,
              ...Object.fromEntries(ev.steps.map((st: PlanStep) => [st.id, { status: "waiting" }])),
            }));
          } else if (ev.type === "step-start") {
            setSteps((s) => ({ ...s, [ev.step]: { status: "loading" } }));
          } else if (ev.type === "step-done") {
            setSteps((s) => ({
              ...s,
              [ev.step]: { status: "done", text: ev.text, model: ev.model, ms: ev.ms },
            }));
          } else if (ev.type === "error") {
            if (ev.step === "general") setGeneralError(ev.error);
            else setSteps((s) => ({ ...s, [ev.step]: { status: "error", error: ev.error } }));
          }
        }
      }
    } catch {
      setGeneralError("Povezava s strežnikom ni uspela.");
    } finally {
      setRunning(false);
    }
  }

  const finished = plan.filter((p) => p.kind === "intermediate" && steps[p.id]?.status === "done").length;
  const intermediates = plan.filter((p) => p.kind === "intermediate").length;

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px 64px" }}>
        <h1 style={{ fontSize: 40, fontWeight: 700, marginBottom: 8 }}>JANI AI</h1>
        <p style={{ color: "#94a3b8", fontSize: 18, marginBottom: 8 }}>
          Vprašaj karkoli – vsi AI delajo po istih pravilih izbranega področja.{" "}
          <Link href="/primerjava" style={{ color: "#60a5fa" }}>
            Primerjava drug ob drugem →
          </Link>
        </p>
        <p style={{ color: "#64748b", fontSize: 15, marginBottom: 24 }}>
          {available === null
            ? "Preverjam, kateri AI so na voljo…"
            : available.length === 0
              ? "Noben AI še ni povezan – vpiši API ključe v .env.local (glej .env.example)."
              : `Povezani AI (${available.length}): ${available.join(", ")}`}
        </p>

        <form onSubmit={run}>
          <ProfilePicker value={profile} onChange={setProfile} disabled={running} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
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
                <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 4, lineHeight: 1.4 }}>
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
            {running ? "Delam…" : "Vprašaj"}
          </button>
        </form>

        {generalError && <p style={{ color: "#f87171", marginTop: 24 }}>{generalError}</p>}

        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 32 }}>
          {plan
            .filter((p) => p.kind === "info")
            .map((p) => (
              <ExpertCard key={p.id} label={p.label} step={steps[p.id]} />
            ))}
          {plan
            .filter((p) => p.kind === "final")
            .map((p) => (
              <StepCard key={p.id} label={p.label} step={steps[p.id]} color={COLORS[0]} open />
            ))}

          {intermediates > 0 && (
            <h3 style={{ color: "#94a3b8", fontSize: 16, marginTop: 8 }}>
              {mode === "vsi" ? "Odgovori posameznih AI" : "Vmesni koraki"} ({finished}/{intermediates})
            </h3>
          )}
          {plan
            .filter((p) => p.kind === "intermediate")
            .map((p, i) => (
              <StepCard
                key={p.id}
                label={p.label}
                step={steps[p.id]}
                color={COLORS[(i + 1) % COLORS.length]}
                open={false}
              />
            ))}
        </div>
      </main>
    </>
  );
}

function StepCard({
  label,
  step,
  color,
  open,
}: {
  label: string;
  step: Step | undefined;
  color: string;
  open: boolean;
}) {
  const s = step ?? { status: "waiting" };
  const status =
    s.status === "waiting"
      ? "čaka"
      : s.status === "loading"
        ? "razmišlja…"
        : s.status === "error"
          ? "napaka"
          : `${s.model} · ${(s.ms / 1000).toFixed(1)} s`;

  const header = (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
      <h2 style={{ fontSize: open ? 20 : 17, fontWeight: 700, color }}>{label}</h2>
      <span style={{ fontSize: 13, color: s.status === "error" ? "#f87171" : "#64748b" }}>
        {status}
      </span>
    </div>
  );

  const body =
    s.status === "done" ? (
      <RichText text={s.text} />
    ) : s.status === "error" ? (
      <p style={{ color: "#f87171", lineHeight: 1.5 }}>{s.error}</p>
    ) : open ? (
      <p style={{ color: "#94a3b8" }}>
        {s.status === "loading" ? "Razmišlja…" : "Čaka na odgovore ostalih AI…"}
      </p>
    ) : null;

  const style: React.CSSProperties = {
    background: "#0f172a",
    border: "1px solid #1e293b",
    borderLeft: `4px solid ${color}`,
    borderRadius: 12,
    padding: open ? 20 : "14px 20px",
  };

  // Glavni odgovor je vedno odprt; posamezni odgovori so zloženi in se razprejo s klikom.
  if (!open && (s.status === "done" || s.status === "error")) {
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
      {body && <div style={{ marginTop: 12 }}>{body}</div>}
    </section>
  );
}

/** Kompaktna kartica z izbranim strokovnjakom, ki odgovarja na vprašanje. */
function ExpertCard({ label, step }: { label: string; step: Step | undefined }) {
  const s = step ?? { status: "waiting" };
  return (
    <section
      style={{
        background: "#0b1324",
        border: "1px dashed #334155",
        borderRadius: 12,
        padding: "12px 20px",
        fontSize: 14,
        color: "#cbd5e1",
      }}
    >
      <div style={{ color: "#94a3b8", marginBottom: 4 }}>🎓 {label}</div>
      {s.status === "done" && <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.5 }}>{s.text}</div>}
      {(s.status === "loading" || s.status === "waiting") && <div>Izbiram najprimernejšega strokovnjaka…</div>}
      {s.status === "error" && <div style={{ color: "#fbbf24" }}>{s.error}</div>}
    </section>
  );
}
