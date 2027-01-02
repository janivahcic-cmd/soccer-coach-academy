/* eslint-disable @next/next/no-html-link-for-pages -- /index.html je statična datoteka iz public/, ne Next stran */
import Navbar from "./components/Navbar";

const modules = [
  { href: "/index.html", label: "Nadzorna plošča U-15" },
  { href: "/metodika.html", label: "Metodika" },
  { href: "/nacrt.html", label: "Načrt" },
  { href: "/december.html", label: "Treningi · december" },
  { href: "/zima.html", label: "Treningi · zima" },
  { href: "/pomlad.html", label: "Treningi · pomlad" },
  { href: "/fcis-51.html", label: "FCIS 5.1 · Diagnostika" },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "calc(100vh - 80px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(28px, 8vw, 64px)",
            lineHeight: 1.15,
            marginBottom: "20px",
          }}
        >
          ⚽ Soccer Coach Academy
        </h1>

        <h2
          style={{
            color: "#60a5fa",
          }}
        >
          Dobrodošel, Jani!
        </h2>

        <p
          style={{
            maxWidth: "700px",
            fontSize: "22px",
            lineHeight: "1.6",
          }}
        >
          Profesionalna platforma za nogometne trenerje z vajami,
          treningi, video analizo in umetno inteligenco.
        </p>

        <a
          href="/index.html"
          style={{
            marginTop: "40px",
            padding: "16px 40px",
            fontSize: "20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "12px",
            display: "inline-block",
            textDecoration: "none",
          }}
        >
          Začni brezplačno
        </a>

        {/* Statične strani iz public/ – navadni <a>, ne next/link */}
        <nav
          aria-label="Moduli"
          style={{
            marginTop: "20px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px",
            maxWidth: "700px",
          }}
        >
          {modules.map((m) => (
            <a
              key={m.href}
              href={m.href}
              style={{
                padding: "14px 28px",
                fontSize: "18px",
                color: "#60a5fa",
                border: "1px solid #60a5fa",
                borderRadius: "12px",
                textDecoration: "none",
              }}
            >
              {m.label}
            </a>
          ))}
        </nav>
      </main>
    </>
  );
}