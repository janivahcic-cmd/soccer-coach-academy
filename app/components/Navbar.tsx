"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IME_STRANI, VERZIJA } from "@/lib/sistem";

const skupine = [
  {
    naslov: "Pregled",
    povezave: [
      { href: "/", naslov: "Domov", ikona: "◆" },
      { href: "/sistem", naslov: `Sistem ${VERZIJA}`, ikona: "⌘" },
    ],
  },
  {
    naslov: "Igra",
    povezave: [
      { href: "/game-model", naslov: "Game Model", ikona: "◎" },
      { href: "/prioritete", naslov: "Prioritete", ikona: "▲" },
    ],
  },
  {
    naslov: "Treningi",
    povezave: [
      { href: "/treningi", naslov: "Treningi", ikona: "▦" },
      { href: "/nov-trening", naslov: "Nov trening", ikona: "＋" },
      { href: "/priprave", naslov: "Priprave", ikona: "▤" },
    ],
  },
  {
    naslov: "Ekipa",
    povezave: [
      { href: "/ekipe", naslov: "Ekipe A / B / C", ikona: "♟" },
      { href: "/obremenitev", naslov: "Obremenitev", ikona: "⌁" },
      { href: "/razvoj", naslov: "Razvoj igralcev", ikona: "↗" },
    ],
  },
  {
    naslov: "Tekma",
    povezave: [
      { href: "/tekme", naslov: "Tekme", ikona: "⚑" },
      { href: "/analiza-tekme", naslov: "Analiza tekme", ikona: "◷" },
    ],
  },
  {
    naslov: "Izobraževanje",
    povezave: [{ href: "/uefa-pro", naslov: "UEFA Pro", ikona: "★" }],
  },
];

/** Stranski meni (na telefonu vrstica na vrhu). V artifaktu aktivno povezavo nastavi skripta ob menjavi strani. */
export default function Navbar() {
  const pot = usePathname() ?? "/";
  const aktivna = (href: string) => (href === "/" ? pot === "/" : pot === href || (href === "/treningi" && pot.startsWith("/treningi/")));
  return (
    <nav className="stranska print:hidden" aria-label="Glavni meni">
      <Link href="/" className="znamka">
        <span className="znak">U15</span>
        <span>
          <strong>{IME_STRANI}</strong>
          <small>NK Ljubljana · 2026/27</small>
        </span>
      </Link>
      <div className="skupine">
        {skupine.map((s) => (
          <div key={s.naslov} className="skupina">
            <p className="oznaka">{s.naslov}</p>
            {s.povezave.map((p) => (
              <Link key={p.href} href={p.href} aria-current={aktivna(p.href) ? "page" : undefined}>
                <span className="ikona" aria-hidden="true">{p.ikona}</span>
                {p.naslov}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="cikel">
        <strong>MASTER PROMPT {VERZIJA}</strong>
        <span>OBSERVE → DIAGNOSE → PRIORITIZE → DESIGN → COACH → EVALUATE → ADAPT</span>
      </div>
    </nav>
  );
}
