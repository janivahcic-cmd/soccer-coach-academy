import Link from "next/link";

const POVEZAVE = [
  { href: "/", ime: "Domov" },
  { href: "/pozicije", ime: "Pozicije 1-4-3-3" },
  { href: "/sezona", ime: "Sezona" },
  { href: "/ocenjevanje", ime: "Ocenjevanje" },
  { href: "#", ime: "Treningi" },
  { href: "#", ime: "Video" },
  { href: "#", ime: "AI Trener" },
  { href: "#", ime: "Kontakt" },
];

export default function Navbar() {
  return (
    <nav className="bg-[#0f172a] text-white border-b border-slate-800 px-5 py-4 md:px-10 md:py-5 flex flex-wrap items-center justify-between gap-3">
      <Link href="/" className="text-xl md:text-2xl font-bold">
        ⚽ Soccer Coach Academy
      </Link>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:text-lg">
        {POVEZAVE.map((p) =>
          p.href === "#" ? (
            <span key={p.ime} className="text-slate-400">
              {p.ime}
            </span>
          ) : (
            <Link key={p.ime} href={p.href} className="hover:text-blue-400">
              {p.ime}
            </Link>
          ),
        )}
      </div>
    </nav>
  );
}
