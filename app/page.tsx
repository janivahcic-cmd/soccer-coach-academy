import Navbar from "./components/Navbar";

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
            fontSize: "64px",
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

        <button
          style={{
            marginTop: "40px",
            padding: "16px 40px",
            fontSize: "20px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
          }}
        >
          Začni brezplačno
        </button>

        {/* Statična stran iz public/ – navaden <a>, ne next/link */}
        <a
          href="/fcis-51.html"
          style={{
            marginTop: "20px",
            padding: "14px 32px",
            fontSize: "18px",
            color: "#60a5fa",
            border: "1px solid #60a5fa",
            borderRadius: "12px",
            textDecoration: "none",
          }}
        >
          FCIS 5.1 · Diagnostika
        </a>
      </main>
    </>
  );
}