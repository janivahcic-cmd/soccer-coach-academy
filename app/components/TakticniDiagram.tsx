import type { Diagram, DiagramPuscica } from "@/lib/treningi";

const BARVE = {
  A: "#3b82f6",
  B: "#ef4444",
  N: "#9ca3af",
  GK: "#facc15",
} as const;

/** Izriše taktični diagram iz podatkov (enote = metri). */
/** animacija: igralci in žoga se premikajo po puščicah (skripta app/components/animacija-diagrama.ts). */
export default function TakticniDiagram({ d, id, animacija = false, anim3d }: { d: Diagram; id: string; animacija?: boolean; anim3d?: DiagramPuscica[] }) {
  // Velikost simbolov je sorazmerna z velikostjo prostora.
  const k = Math.max(d.sirina, d.visina) / 30;
  const r = 0.85 * k;
  const rob = 2 * k;
  const crta = 0.12 * k;

  return (
    <figure
      className="rounded-xl border border-slate-700 bg-slate-900 p-4"
      data-anim3d={anim3d?.length ? JSON.stringify({ k, i: d.igralci.map((g) => [g.x, g.y]), p: anim3d.map((q) => [q.od.x, q.od.y, q.do.x, q.do.y, q.vrsta[0], q.oznaka ?? ""]), z: d.zoge?.[0] ? [d.zoge[0].x, d.zoge[0].y] : null }) : undefined}
      data-anim={animacija && d.puscice?.length ? JSON.stringify({ k, i: d.igralci.map((g) => [g.x, g.y]), p: d.puscice.map((q) => [q.od.x, q.od.y, q.do.x, q.do.y, q.vrsta[0], q.oznaka ?? ""]), z: d.zoge?.[0] ? [d.zoge[0].x, d.zoge[0].y] : null }) : undefined}
    >
      <figcaption className="mb-3 flex items-center justify-between gap-2 text-sm font-semibold">
        <span>{d.naslov}</span>
        {animacija && !!d.puscice?.length && (
          <span className="flex shrink-0 gap-1">
            <button type="button" data-anim-igraj className="rounded-lg border border-slate-600 px-2 py-0.5 text-xs font-normal hover:border-sky-400" aria-label="Predvajaj animacijo">▶ Animacija</button>
            <button type="button" data-anim-znova className="rounded-lg border border-slate-600 px-2 py-0.5 text-xs font-normal hover:border-sky-400" aria-label="Znova od začetka">↺</button>
          </span>
        )}
      </figcaption>
      <svg
        viewBox={`${-rob} ${-rob} ${d.sirina + 2 * rob} ${d.visina + 2 * rob}`}
        className="h-auto w-full"
        role="img"
        aria-label={d.naslov}
      >
        <defs>
          <marker id={`${id}-p`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="white" />
          </marker>
          <marker id={`${id}-t`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#fde68a" />
          </marker>
        </defs>

        {/* Igrišče */}
        <rect x={-rob} y={-rob} width={d.sirina + 2 * rob} height={d.visina + 2 * rob} fill="#14532d" />
        <rect x={0} y={0} width={d.sirina} height={d.visina} fill="#166534" stroke="white" strokeWidth={crta} />

        {/* Cone */}
        {d.cone?.map((c, i) => (
          <g key={`c${i}`}>
            <rect
              x={c.x}
              y={c.y}
              width={c.s}
              height={c.v}
              fill={c.poudarjena ? "rgba(250,204,21,0.12)" : "rgba(255,255,255,0.04)"}
              stroke={c.poudarjena ? "#facc15" : "rgba(255,255,255,0.6)"}
              strokeWidth={crta}
              strokeDasharray={`${0.6 * k} ${0.4 * k}`}
            />
            {c.oznaka && (
              <text x={c.x + 0.4 * k} y={c.y + 1.1 * k} fontSize={0.8 * k} fill="rgba(255,255,255,0.85)">
                {c.oznaka}
              </text>
            )}
          </g>
        ))}

        {/* Goli */}
        {d.goli?.map((g, i) =>
          g.navpicen ? (
            <rect key={`g${i}`} x={g.x - 0.4 * k} y={g.y - g.velikost / 2} width={0.8 * k} height={g.velikost} fill="white" />
          ) : (
            <rect key={`g${i}`} x={g.x - g.velikost / 2} y={g.y - 0.4 * k} width={g.velikost} height={0.8 * k} fill="white" />
          ),
        )}

        {/* Stožci */}
        {d.stozci?.map((s, i) => (
          <polygon
            key={`s${i}`}
            points={`${s.x},${s.y - 0.5 * k} ${s.x - 0.4 * k},${s.y + 0.35 * k} ${s.x + 0.4 * k},${s.y + 0.35 * k}`}
            fill="#f97316"
          />
        ))}

        {/* Puščice */}
        <g data-anim-puscice="">
        {d.puscice?.map((p, i) => {
          const tek = p.vrsta !== "podaja";
          const mx = (p.od.x + p.do.x) / 2;
          const my = (p.od.y + p.do.y) / 2;
          return (
            <g key={`p${i}`}>
              <line
                x1={p.od.x}
                y1={p.od.y}
                x2={p.do.x}
                y2={p.do.y}
                stroke={tek ? "#fde68a" : "white"}
                strokeWidth={crta * 1.5}
                strokeDasharray={p.vrsta === "tek" ? `${0.5 * k} ${0.35 * k}` : p.vrsta === "vodenje" ? `${0.15 * k} ${0.25 * k}` : undefined}
                markerEnd={`url(#${id}-${tek ? "t" : "p"})`}
              />
              {p.oznaka && (
                <text
                  x={mx}
                  y={my - 0.5 * k}
                  fontSize={0.75 * k}
                  fill="white"
                  stroke="#14532d"
                  strokeWidth={0.25 * k}
                  paintOrder="stroke"
                  textAnchor="middle"
                >
                  {p.oznaka}
                </text>
              )}
            </g>
          );
        })}
        </g>

        {/* Igralci */}
        {d.igralci.map((ig, i) => (
          <g key={`i${i}`} data-ig={i}>
            <circle cx={ig.x} cy={ig.y} r={r} fill={BARVE[ig.ekipa]} stroke="white" strokeWidth={crta} />
            {ig.oznaka && (
              <text
                x={ig.x}
                y={ig.y + 0.3 * k}
                fontSize={0.8 * k}
                fontWeight="bold"
                textAnchor="middle"
                fill={ig.ekipa === "GK" || ig.ekipa === "N" ? "#111827" : "white"}
              >
                {ig.oznaka}
              </text>
            )}
          </g>
        ))}

        {/* Žoge */}
        {d.zoge?.map((z, i) => (
          <circle key={`z${i}`} cx={z.x} cy={z.y} r={0.4 * k} fill="white" stroke="#111827" strokeWidth={crta} />
        ))}

        {animacija && !!d.puscice?.length && <circle data-anim-zoga="" r={0.5 * k} fill="white" stroke="#111827" strokeWidth={crta * 1.2} style={{ display: "none" }} />}

        {/* Mera */}
        <text x={d.sirina} y={d.visina + 1.5 * k} fontSize={0.8 * k} fill="rgba(255,255,255,0.7)" textAnchor="end">
          {d.sirina} × {d.visina} m
        </text>
      </svg>

      {animacija && !!d.puscice?.length && <p data-anim-korak="" aria-live="polite" className="mt-2 min-h-[1.5rem] rounded-md bg-emerald-950 px-2 py-1 text-xs text-emerald-50">Pritisni ▶ Animacija.</p>}
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
        <span><span className="text-white">━▶</span> podaja</span>
        <span><span className="text-amber-200">╍▶</span> tek brez žoge</span>
        <span><span className="text-orange-500">▲</span> stožec</span>
        <span>○ žoga</span>
      </div>
      {d.legenda && (
        <ul className="mt-2 list-disc space-y-0.5 pl-5 text-xs text-slate-300">
          {d.legenda.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      )}
    </figure>
  );
}
