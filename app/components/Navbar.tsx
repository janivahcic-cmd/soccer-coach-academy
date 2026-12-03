import Link from "next/link";

const povezave = [
  { href: "/", naslov: "Domov" },
  { href: "/sistem", naslov: "Sistem 4.1" },
  { href: "/game-model", naslov: "Game Model" },
  { href: "/analiza-tekme", naslov: "Analiza tekme" },
  { href: "/treningi", naslov: "Treningi" },
  { href: "/priprave", naslov: "Priprave" },
];

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#0f172a",
        color: "white",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #1e293b",
      }}
    >
      <h2>
        <Link href="/">⚽ Soccer Coach Academy</Link>
      </h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
          fontSize: "18px",
        }}
      >
        {povezave.map((p) => (
          <Link key={p.href} href={p.href} className="hover:text-blue-400">
            {p.naslov}
          </Link>
        ))}
        <span>Video</span>
        <span>AI Trener</span>
        <span>Kontakt</span>
      </div>
    </nav>
  );
}
