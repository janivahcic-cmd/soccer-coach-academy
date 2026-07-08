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
      <h2>⚽ Soccer Coach Academy</h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
          fontSize: "18px",
        }}
      >
        <span>Domov</span>
        <span>Treningi</span>
        <span>Video</span>
        <span>AI Trener</span>
        <span>Kontakt</span>
      </div>
    </nav>
  );
}