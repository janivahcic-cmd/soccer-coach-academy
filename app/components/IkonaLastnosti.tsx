import type { Ikona } from "@/lib/profili-pozicij";

const BARVE = ["#16a34a", "#eab308", "#2563eb", "#dc2626"];

/** Preprosta ikona v barvnem krogu (lastna risba, brez zunanjih slik). */
export default function IkonaLastnosti({ ikona, barva }: { ikona: Ikona; barva: number }) {
  const b = BARVE[barva % BARVE.length];
  const c = { fill: "none", stroke: "white", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 40 40" width="44" height="44" aria-hidden="true" className="shrink-0">
      <circle cx="20" cy="20" r="18" fill={b} stroke="white" strokeOpacity="0.85" strokeWidth="2" />
      {ikona === "zoga" && (<g {...c}><circle cx="20" cy="20" r="9" /><path d="M20 15l4 3-1.5 4.5h-5L16 18z" fill="white" /></g>)}
      {ikona === "glava" && (<g {...c}><path d="M14 28v-4c-2-1.5-3-4-3-6a9 9 0 0118 0c0 2-1 3.5-2 4l1.5 3H26v3" /><circle cx="20" cy="18" r="2.5" fill="white" /></g>)}
      {ikona === "scit" && (<g {...c}><path d="M20 10l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z" /><path d="M20 13v13" /></g>)}
      {ikona === "tek" && (<g {...c}><circle cx="23" cy="11.5" r="2" fill="white" /><path d="M14 19l5-4 4 3 3 3M19 15l-2 7 4 3-1 5M17 22l-4 6" /></g>)}
      {ikona === "srce" && (<g {...c}><path d="M20 28s-9-5.5-9-11a5 5 0 019-3 5 5 0 019 3c0 5.5-9 11-9 11z" /><path d="M12 20h5l2-3 2 5 2-2h5" /></g>)}
      {ikona === "oko" && (<g {...c}><path d="M9 20s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" /><circle cx="20" cy="20" r="3" fill="white" /></g>)}
      {ikona === "tarca" && (<g {...c}><circle cx="20" cy="20" r="9" /><circle cx="20" cy="20" r="5" /><circle cx="20" cy="20" r="1.5" fill="white" /></g>)}
      {ikona === "graf" && (<g fill="white"><rect x="12" y="21" width="4" height="7" rx="1" /><rect x="18" y="16" width="4" height="12" rx="1" /><rect x="24" y="11" width="4" height="17" rx="1" /></g>)}
      {ikona === "ljudje" && (<g fill="white"><circle cx="20" cy="14" r="3" /><circle cx="13" cy="17" r="2.5" /><circle cx="27" cy="17" r="2.5" /><path d="M14.5 28a5.5 5.5 0 0111 0z" /><path d="M8.5 28a4.5 4.5 0 016-4.2 7 7 0 00-1.5 4.2zM31.5 28a4.5 4.5 0 00-6-4.2 7 7 0 011.5 4.2z" /></g>)}
    </svg>
  );
}
