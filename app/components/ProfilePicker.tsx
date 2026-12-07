"use client";

/** Področja AI asistenta (morajo se ujemati s profili v lib/ai/profiles.ts). */
export type Profile = "splosno" | "nogomet";

export const PROFILES: { id: Profile; name: string; placeholder: string; examples: string[] }[] = [
  {
    id: "splosno",
    name: "Splošno",
    placeholder: "Vprašaj karkoli…",
    examples: [
      "Razloži mi, kako deluje obrestno obrestovanje, s primerom.",
      "Načrtuj 3-dnevni izlet po Istri za družino z otroki.",
      "Kakšne so prednosti in slabosti električnega avtomobila v Sloveniji?",
    ],
  },
  {
    id: "nogomet",
    name: "Nogomet",
    placeholder: "Opiši, kaj potrebuješ: starost, število igralcev, trajanje, cilj treninga…",
    examples: [
      "Pripravi 75-minutni trening za U12 (14 igralcev), poudarek na presingu.",
      "Pripravi trening za U15 za izgradnjo igre od vratarja proti visokemu presingu.",
      "Kako razvijati igralca na poziciji 6 v starosti 14–16 let?",
    ],
  },
];

export function ProfilePicker({
  value,
  onChange,
  disabled,
}: {
  value: Profile;
  onChange: (p: Profile) => void;
  disabled?: boolean;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
      <span style={{ color: "#94a3b8", fontSize: 15 }}>Področje:</span>
      {PROFILES.map((p) => (
        <button
          key={p.id}
          type="button"
          disabled={disabled}
          onClick={() => onChange(p.id)}
          style={{
            padding: "6px 16px",
            borderRadius: 999,
            fontSize: 15,
            border: `1px solid ${value === p.id ? "#2563eb" : "#334155"}`,
            background: value === p.id ? "#2563eb" : "transparent",
            color: "white",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        >
          {p.name}
        </button>
      ))}
    </div>
  );
}
