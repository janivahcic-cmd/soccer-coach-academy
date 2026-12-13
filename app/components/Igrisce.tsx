import Link from "next/link";
import { POSTAVITEV } from "../pozicije/data";

// Igrišče 1-4-3-3 (napad navzgor). Če je podan `aktivna`, so ostale pozicije zatemnjene.
export default function Igrisce({ aktivna }: { aktivna?: string }) {
  return (
    <svg
      viewBox="-4 -4 76 113"
      className="w-full h-auto"
      role="img"
      aria-label="Postavitev 1-4-3-3"
    >
      <rect x="-4" y="-4" width="76" height="113" rx="3" fill="#14532d" />
      <g fill="none" stroke="#86efac" strokeOpacity="0.55" strokeWidth="0.4">
        <rect x="0" y="0" width="68" height="105" />
        <line x1="0" y1="52.5" x2="68" y2="52.5" />
        <circle cx="34" cy="52.5" r="9.15" />
        <rect x="13.84" y="0" width="40.32" height="16.5" />
        <rect x="24.84" y="0" width="18.32" height="5.5" />
        <rect x="13.84" y="88.5" width="40.32" height="16.5" />
        <rect x="24.84" y="99.5" width="18.32" height="5.5" />
        <rect x="30.34" y="-1.5" width="7.32" height="1.5" />
        <rect x="30.34" y="105" width="7.32" height="1.5" />
      </g>
      {POSTAVITEV.map((p) => {
        const izbrana = !aktivna || aktivna === p.slug;
        return (
          <Link key={p.st} href={`/pozicije/${p.slug}`} aria-label={`Pozicija ${p.st}`}>
            <g opacity={izbrana ? 1 : 0.35} className="cursor-pointer">
              <circle
                cx={p.x}
                cy={p.y}
                r="4.2"
                fill={aktivna === p.slug ? "#facc15" : "#2563eb"}
                stroke="white"
                strokeWidth="0.5"
              />
              <text
                x={p.x}
                y={p.y + 1.5}
                textAnchor="middle"
                fontSize="4.2"
                fontWeight="700"
                fill={aktivna === p.slug ? "#0b172a" : "white"}
              >
                {p.st}
              </text>
            </g>
          </Link>
        );
      })}
    </svg>
  );
}
