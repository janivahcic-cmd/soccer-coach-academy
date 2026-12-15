"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// 5 zavihkov po pogostosti uporabe; podstrani so razvrščene od najpogostejše do najredkejše.
const skupine = [
  {
    naslov: "Teden",
    ikona: "◆",
    povezave: [
      { href: "/", naslov: "Pregled" },
      { href: "/urnik", naslov: "Urnik" },
      { href: "/tekme", naslov: "Tekme" },
    ],
  },
  {
    naslov: "Treningi",
    ikona: "▦",
    povezave: [
      { href: "/treningi", naslov: "Vsi treningi" },
      { href: "/nov-trening", naslov: "Nov trening" },
      { href: "/treningi/arhiv", naslov: "Knjižnica vaj" },
      { href: "/gradivo", naslov: "Gradivo" },
    ],
  },
  {
    naslov: "Igralci",
    ikona: "♟",
    povezave: [
      { href: "/obremenitev", naslov: "Obremenitev" },
      { href: "/ekipe", naslov: "Ekipe" },
      { href: "/razvoj", naslov: "Razvoj" },
      { href: "/analiza-tekme", naslov: "Analiza tekme" },
    ],
  },
  {
    naslov: "Igra",
    ikona: "◎",
    povezave: [
      { href: "/metodika", naslov: "Metodika" },
      { href: "/game-model", naslov: "Model igre" },
      { href: "/moduli", naslov: "Razvojni moduli" },
      { href: "/analiziraj", naslov: "Analiziraj problem" },
    ],
  },
  {
    naslov: "Načrt",
    ikona: "▤",
    povezave: [
      { href: "/treningi/periodizacija", naslov: "Periodizacija" },
      { href: "/priprave", naslov: "Priprave" },
      { href: "/prioritete", naslov: "Prioritete" },
    ],
  },
];

/** Stranski meni (na telefonu vrstica na vrhu). V artifaktu aktivno povezavo nastavi skripta ob menjavi strani. */
export default function Navbar() {
  const pot = usePathname() ?? "/";
  const posebne = ["/treningi/periodizacija", "/treningi/arhiv"];
  const aktivna = (href: string) => (href === "/" ? pot === "/" : pot === href || (href === "/treningi" && pot.startsWith("/treningi/") && !posebne.includes(pot)));
  const vse = skupine.flatMap((s) => s.povezave);
  const naslovStrani = pot.startsWith("/treningi/") && !posebne.includes(pot) ? "Trening" : (vse.find((p) => p.href === pot)?.naslov ?? "Pregled");
  return (
    <nav className="stranska print:hidden" aria-label="Glavni meni">
      <Link href="/" className="znamka">
        <span className="znak">SCA</span>
        <span>
          <strong>SOCCER COACH</strong>
          <small>Academy · U-15</small>
        </span>
      </Link>
      <div className="skupine">
        {skupine.map((s) => {
          const odprta = s.povezave.some((p) => aktivna(p.href));
          return (
            <div key={s.naslov} className="skupina" data-odprta={odprta ? "" : undefined}>
              <Link href={s.povezave[0].href} className="glavna" aria-current={odprta ? "page" : undefined}>
                <span className="ikona" aria-hidden="true">{s.ikona}</span>
                {s.naslov}
              </Link>
              <div className="pod-strani">
                {s.povezave.map((p) => (
                  <Link key={p.href} href={p.href} aria-current={aktivna(p.href) ? "page" : undefined}>
                    {p.naslov}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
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
