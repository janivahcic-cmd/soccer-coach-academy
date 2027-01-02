/* eslint-disable @next/next/no-html-link-for-pages -- /index.html je statična datoteka iz public/, ne Next stran */
import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-10 sm:py-5"
      style={{
        background: "#0f172a",
        color: "white",
        borderBottom: "1px solid #1e293b",
      }}
    >
      <h2 className="m-0 text-lg sm:text-2xl">⚽ Soccer Coach Academy</h2>

      <div className="flex flex-wrap gap-x-5 gap-y-1 text-base sm:gap-x-8 sm:text-lg">
        {/* Samo povezave na strani, ki obstajajo; /index.html je statična, zato <a> */}
        <Link href="/">Domov</Link>
        <a href="/index.html">Treningi</a>
        <a href="/metodika.html">Metodika</a>
        <a href="/nacrt.html">Načrt</a>
      </div>
    </nav>
  );
}
