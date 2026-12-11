"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const skupine = [
  {
    naslov: "Ta teden",
    povezave: [
      { href: "/", naslov: "Ta teden", ikona: "◆" },
      { href: "/urnik", naslov: "Urnik", ikona: "▥" },
      { href: "/tekme", naslov: "Tekme", ikona: "⚑" },
    ],
  },
  {
    naslov: "Treningi",
    povezave: [
      { href: "/treningi", naslov: "Treningi", ikona: "▦" },
      { href: "/nov-trening", naslov: "Nov trening", ikona: "＋" },
    ],
  },
  {
    naslov: "Načrt sezone",
    povezave: [
      { href: "/treningi/periodizacija", naslov: "Periodizacija", ikona: "▤" },
      { href: "/priprave", naslov: "Priprave", ikona: "⚡" },
      { href: "/prioritete", naslov: "Prioritete", ikona: "▲" },
    ],
  },
  {
    naslov: "Igra in metodika",
    povezave: [
      { href: "/metodika", naslov: "Metodika", ikona: "◎" },
      { href: "/game-model", naslov: "Model igre", ikona: "◉" },
      { href: "/moduli", naslov: "Razvojni moduli", ikona: "◈" },
      { href: "/treningi/arhiv", naslov: "Knjižnica vaj", ikona: "▣" },
    ],
  },
  {
    naslov: "Igralci",
    povezave: [
      { href: "/ekipe", naslov: "Ekipe A / B / C", ikona: "♟" },
      { href: "/obremenitev", naslov: "Obremenitev", ikona: "⌁" },
      { href: "/razvoj", naslov: "Razvoj igralcev", ikona: "↗" },
      { href: "/analiza-tekme", naslov: "Analiza tekme", ikona: "◷" },
    ],
  },
  {
    naslov: "Gradivo",
    povezave: [{ href: "/gradivo", naslov: "Gradivo", ikona: "☁" }],
  },
];

/** Stranski meni (na telefonu vrstica na vrhu). V artifaktu aktivno povezavo nastavi skripta ob menjavi strani. */
export default function Navbar() {
  const pot = usePathname() ?? "/";
  const [odprto, setOdprto] = useState(false);
  const posebne = ["/treningi/periodizacija", "/treningi/arhiv"];
  const aktivna = (href: string) => (href === "/" ? pot === "/" : pot === href || (href === "/treningi" && pot.startsWith("/treningi/") && !posebne.includes(pot)));
  const naslovStrani = pot.startsWith("/treningi/")
    ? "Trening"
    : (skupine.flatMap((s) => s.povezave).find((p) => p.href === pot)?.naslov ?? "Pregled");
  return (
    <nav className={`stranska print:hidden${odprto ? " odprto" : ""}`} aria-label="Glavni meni">
      <Link href="/" className="znamka">
        <span className="znak">SCA</span>
        <span>
          <strong>SOCCER COACH</strong>
          <small>Academy · U-15</small>
        </span>
      </Link>
      <div className="skupine">
        {skupine.map((s) => (
          <div key={s.naslov} className="skupina">
            <p className="oznaka">{s.naslov}</p>
            {s.povezave.map((p, i) => (
              <Link key={p.href} href={p.href} className={i > 0 ? "pod" : undefined} aria-current={aktivna(p.href) ? "page" : undefined}>
                <span className="ikona" aria-hidden="true">{p.ikona}</span>
                {p.naslov}
              </Link>
            ))}
          </div>
        ))}
        <button type="button" className="vec" data-vec="" aria-expanded={odprto} onClick={() => setOdprto(!odprto)}>
          {odprto ? "Manj ▴" : "Več ▾"}
        </button>
      </div>
      <div className="zgornja">
        <div>
          <p className="obrv">NK Ljubljana · uspešnost in razvoj</p>
          <p className="naslov-strani" data-naslov-strani="">{naslovStrani}</p>
        </div>
        <div className="dejanja">
          <Link href="/nov-trening" className="gumb glavni">＋ Nov trening</Link>
        </div>
      </div>
    </nav>
  );
}
