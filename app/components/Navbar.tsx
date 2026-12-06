"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IME_STRANI, VERZIJA } from "@/lib/sistem";

const skupine = [
  {
    naslov: "Ta teden",
    glavna: true,
    povezave: [
      { href: "/", naslov: "Domov", ikona: "◆" },
      { href: "/urnik", naslov: "Urnik", ikona: "▥" },
      { href: "/treningi", naslov: "Treningi", ikona: "▦" },
      { href: "/tekme", naslov: "Tekme", ikona: "⚑" },
    ],
  },
  {
    naslov: "Načrtovanje",
    povezave: [
      { href: "/nov-trening", naslov: "Nov trening", ikona: "＋" },
      { href: "/priprave", naslov: "Priprave", ikona: "▤" },
      { href: "/moduli", naslov: "Razvojni moduli", ikona: "◈" },
      { href: "/central-overload", naslov: "Central Overload", ikona: "◉" },
      { href: "/prioritete", naslov: "Prioritete", ikona: "▲" },
      { href: "/game-model", naslov: "Game Model", ikona: "◎" },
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
    naslov: "Več",
    povezave: [
      { href: "/analiza-tekme", naslov: "Analiza tekme", ikona: "◷" },
      { href: "/sistem", naslov: `Sistem ${VERZIJA}`, ikona: "⌘" },
      { href: "/uefa-pro", naslov: "UEFA Pro", ikona: "★" },
    ],
  },
];

/** Stranski meni (na telefonu vrstica na vrhu). V artifaktu aktivno povezavo nastavi skripta ob menjavi strani. */
export default function Navbar() {
  const pot = usePathname() ?? "/";
  const [odprto, setOdprto] = useState(false);
  const aktivna = (href: string) => (href === "/" ? pot === "/" : pot === href || (href === "/treningi" && pot.startsWith("/treningi/")));
  const naslovStrani = pot.startsWith("/treningi/")
    ? "Trening"
    : (skupine.flatMap((s) => s.povezave).find((p) => p.href === pot)?.naslov ?? "Pregled").replace(/^Domov$/, "Ta teden");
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
          <div key={s.naslov} className={s.glavna ? "skupina" : "skupina dodatna"}>
            <p className="oznaka">{s.naslov}</p>
            {s.povezave.map((p) => (
              <Link key={p.href} href={p.href} aria-current={aktivna(p.href) ? "page" : undefined}>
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
          <p className="obrv">NK Ljubljana · Performance &amp; Development</p>
          <p className="naslov-strani" data-naslov-strani="">{naslovStrani}</p>
        </div>
        <div className="dejanja">
          <span className="cip">1-4-3-3 · {IME_STRANI}</span>
          <Link href="/ekipe#kopija" className="gumb">↓ Varnostna kopija</Link>
          <Link href="/nov-trening" className="gumb glavni">＋ Nov trening</Link>
        </div>
      </div>
    </nav>
  );
}
