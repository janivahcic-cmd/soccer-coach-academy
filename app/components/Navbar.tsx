import Link from "next/link";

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
      <Link href="/">
        <h2>⚽ Soccer Coach Academy</h2>
      </Link>

      <div
        style={{
          display: "flex",
          gap: "30px",
          fontSize: "18px",
        }}
      >
        <Link href="/">Domov</Link>
        <span>Treningi</span>
        <span>Video</span>
        <Link href="/primerjava">AI Trener</Link>
        <span>Kontakt</span>
      </div>
    </nav>
  );
}