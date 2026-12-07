/**
 * Prikaže odgovor AI: navadno besedilo ohrani prelome vrstic,
 * bloki kode (```) – npr. diagrami vaj – pa so v enakomerni pisavi, da se ne zamaknejo.
 */
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/```[^\n]*\n?([\s\S]*?)```/g);
  return (
    <div style={{ lineHeight: 1.6, fontSize: 15, color: "#e2e8f0" }}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <pre
            key={i}
            style={{
              fontFamily: "var(--font-geist-mono), ui-monospace, Menlo, Consolas, monospace",
              fontSize: 14,
              lineHeight: 1.35,
              background: "#020617",
              border: "1px solid #1e293b",
              borderRadius: 8,
              padding: 12,
              margin: "8px 0",
              overflowX: "auto",
            }}
          >
            {part.replace(/\n$/, "")}
          </pre>
        ) : (
          part && (
            <div key={i} style={{ whiteSpace: "pre-wrap" }}>
              {part}
            </div>
          )
        ),
      )}
    </div>
  );
}
