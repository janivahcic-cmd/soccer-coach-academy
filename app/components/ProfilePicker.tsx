"use client";

/** Področja AI asistenta (morajo se ujemati s profili v lib/ai/profiles.ts). */
export type Profile =
  | "auto"
  | "splosno"
  | "nogomet"
  | "zdravje"
  | "finance"
  | "pravo"
  | "tehnologija"
  | "posel"
  | "ucenje";

export const PROFILES: { id: Profile; name: string; placeholder: string; examples: string[] }[] = [
  {
    id: "auto",
    name: "Samodejno",
    placeholder: "Vprašaj karkoli – JANI AI sam izbere najboljšega strokovnjaka za tvoje vprašanje…",
    examples: [
      "Kako naj 45-letni rekreativec varno začne trenirati za polmaraton?",
      "Ali se mi splača sončna elektrarna na strehi hiše v Sloveniji?",
      "Pripravi trening za vratarje U14: igra z nogo pod pritiskom.",
    ],
  },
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
  {
    id: "zdravje",
    name: "Zdravje in šport",
    placeholder: "Vprašanje o zdravju, prehrani ali vadbi…",
    examples: [
      "Pripravi 8-tedenski načrt teka za začetnika, 3-krat na teden.",
      "Koliko beljakovin potrebuje 15-letni nogometaš na dan?",
      "Kako preprečiti poškodbe kolena pri rekreativnem športu?",
    ],
  },
  {
    id: "finance",
    name: "Finance",
    placeholder: "Vprašanje o varčevanju, naložbah, kreditih, davkih…",
    examples: [
      "Primerjaj varčevanje v banki, skladih in ETF-jih za 200 € na mesec.",
      "Kako izračunam, ali se mi splača refinancirati stanovanjski kredit?",
      "Kaj moram vedeti o dohodnini, če prodam delnice?",
    ],
  },
  {
    id: "pravo",
    name: "Pravo",
    placeholder: "Pravno vprašanje (splošne informacije, ne pravni nasvet)…",
    examples: [
      "Kakšne pravice imam, če mi spletna trgovina ne vrne denarja?",
      "Kaj mora vsebovati pogodba za najem stanovanja?",
      "Kakšna so pravila za fotografiranje otrok na nogometnih tekmah (GDPR)?",
    ],
  },
  {
    id: "tehnologija",
    name: "Tehnologija",
    placeholder: "Vprašanje o programiranju, računalnikih, napravah, AI…",
    examples: [
      "Kako varno shranim API ključe v Next.js aplikaciji?",
      "Kateri prenosnik je primeren za montažo videa do 1.200 €?",
      "Razloži razliko med ChatGPT, Claude in Gemini za vsakdanjo rabo.",
    ],
  },
  {
    id: "posel",
    name: "Posel in marketing",
    placeholder: "Vprašanje o podjetništvu, prodaji, marketingu…",
    examples: [
      "Pripravi marketinški načrt za spletno nogometno akademijo za prvih 6 mesecev.",
      "Ali je za začetek bolje odpreti s.p. ali d.o.o.?",
      "Kako določim ceno mesečne naročnine za trenerske vsebine?",
    ],
  },
  {
    id: "ucenje",
    name: "Učenje in šola",
    placeholder: "Kaj bi se rad naučil ali razložil?",
    examples: [
      "Razloži Pitagorov izrek za 8. razred s primeri.",
      "Pomagaj mi pripraviti načrt učenja angleščine v 3 mesecih.",
      "Kako deluje fotosinteza? Razloži preprosto.",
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
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginBottom: 16 }}>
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
