"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { VERZIJA } from "@/lib/sistem";

const skupine = [
  {
    naslov: "Glavno",
    glavna: true,
    povezave: [
      { href: "/", naslov: "Ta teden", ikona: "◆" },
      { href: "/treningi", naslov: "Treningi", ikona: "▦" },
      { href: "/tekme", naslov: "Tekme", ikona: "⚑" },
      { href: "/moduli", naslov: "Razvojni moduli", ikona: "◈" },
    ],
  },
  {
    naslov: "Načrtovanje",
    povezave: [
      { href: "/urnik", naslov: "Urnik", ikona: "▥" },
      { href: "/nov-trening", naslov: "Nov trening", ikona: "＋" },
      { href: "/prioritete", naslov: "Prioritete", ikona: "▲" },
      { href: "/priprave", naslov: "Priprave", ikona: "▤" },
      { href: "/priprave#ogrevanje", naslov: "Ogrevanje A/B/C", ikona: "↻" },
      { href: "/priprave#hitrost", naslov: "Hitrost", ikona: "➚" },
      { href: "/moduli#zakljucek", naslov: "Zaključek (modul 8)", ikona: "⚽" },
      { href: "/game-model", naslov: "Model igre", ikona: "◎" },
      { href: "/treningi/arhiv", naslov: "Arhiv in knjižnica vaj", ikona: "▣" },
      { href: "/treningi/arhiv#arhiv-cruyff", naslov: "Cruyffov načrt", ikona: "★" },
      { href: "/treningi/arhiv#arhiv-pritisk", naslov: "Igra pod pritiskom", ikona: "◆" },
      { href: "/treningi#vaje-drive", naslov: "Vaje iz Drivea (99)", ikona: "▦" },
      { href: "/treningi/periodizacija", naslov: "Treningi po periodizaciji", ikona: "▤" },
      { href: "/treningi/periodizacija#sklopi", naslov: "Sklopi: kondicija, tehnika, uigranost, sezona", ikona: "⚡" },
      { href: "/treningi#drive-gradivo", naslov: "Videi in mape (Drive)", ikona: "▶" },
    ],
  },
  {
    naslov: "Ekipa in analiza",
    povezave: [
      { href: "/ekipe", naslov: "Ekipe A / B / C", ikona: "♟" },
      { href: "/obremenitev", naslov: "Obremenitev", ikona: "⌁" },
      { href: "/razvoj", naslov: "Razvoj igralcev", ikona: "↗" },
      { href: "/analiza-tekme", naslov: "Analiza tekme", ikona: "◷" },
    ],
  },
  {
    naslov: "Sistem",
    povezave: [
      { href: "/sistem", naslov: `Sistem ${VERZIJA}`, ikona: "⌘" },
    ],
  },
  {
    naslov: "Arhiv",
    povezave: [
      { href: "/central-overload", naslov: "Centralna premoč", ikona: "◉" },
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
