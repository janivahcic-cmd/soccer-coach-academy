import Link from "next/link";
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
            fontSize: "clamp(36px, 8vw, 64px)",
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

        <Link
          href="/pozicije"
          style={{
            marginTop: "40px",
            padding: "16px 40px",
            fontSize: "20px",
            background: "#2563eb",
            color: "white",
            borderRadius: "12px",
          }}
        >
          Pozicije v sistemu 1-4-3-3
        </Link>
      </main>
    </>
  );
}