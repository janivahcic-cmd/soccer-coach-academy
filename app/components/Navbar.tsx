import Link from "next/link";
import { IME_STRANI, VERZIJA } from "@/lib/sistem";

const povezave = [
  { href: "/", naslov: "Domov" },
  { href: "/sistem", naslov: `Sistem ${VERZIJA}` },
  { href: "/game-model", naslov: "Game Model" },
  { href: "/prioritete", naslov: "Prioritete" },
  { href: "/ekipe", naslov: "Ekipe" },
  { href: "/treningi", naslov: "Treningi" },
  { href: "/nov-trening", naslov: "Nov trening" },
  { href: "/razvoj", naslov: "Razvoj" },
  { href: "/priprave", naslov: "Priprave" },
  { href: "/analiza-tekme", naslov: "Analiza tekme" },
  { href: "/tekme", naslov: "Tekme" },
  { href: "/obremenitev", naslov: "Obremenitev" },
  { href: "/uefa-pro", naslov: "UEFA Pro" },
];

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#0f172a",
        color: "white",
        padding: "16px clamp(16px, 4vw, 40px)",
        display: "flex",
        flexWrap: "wrap",
        gap: "12px 30px",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #1e293b",
      }}
    >
      <h2>
        <Link href="/">⚽ {IME_STRANI}</Link>
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px 22px",
          fontSize: "17px",
        }}
      >
        {povezave.map((p) => (
          <Link key={p.href} href={p.href} className="hover:text-blue-400">
            {p.naslov}
          </Link>
        ))}
      </div>
    </nav>
  );
}
