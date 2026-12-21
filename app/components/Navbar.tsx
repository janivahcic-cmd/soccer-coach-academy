"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// AI Trener Jani: 11 delovnih razdelkov. Vsak razdelek ima glavno stran in (po potrebi) podstrani.
export const RAZDELKI = [
  { naslov: "Nadzorna plošča", kratko: "Plošča", ikona: "◆", povezave: [{ href: "/", naslov: "Nadzorna plošča" }] },
  {
    naslov: "Tedenski načrt",
    kratko: "Teden",
    ikona: "▤",
    povezave: [
      { href: "/urnik", naslov: "Urnik tedna" },
      { href: "/treningi/periodizacija", naslov: "Periodizacija" },
      { href: "/priprave", naslov: "Priprave" },
      { href: "/prioritete", naslov: "Prioritete" },
    ],
  },
  {
    naslov: "Treningi",
    kratko: "Treningi",
    ikona: "▦",
    povezave: [
      { href: "/treningi", naslov: "Vsi treningi" },
      { href: "/nov-trening", naslov: "Nov trening" },
    ],
  },
  { naslov: "Arhiv vaj", kratko: "Vaje", ikona: "▣", povezave: [{ href: "/treningi/arhiv", naslov: "Arhiv vaj" }] },
  {
    naslov: "Analiza tekem",
    kratko: "Tekme",
    ikona: "◎",
    povezave: [
      { href: "/tekme", naslov: "Tekme in rezultati" },
      { href: "/analiza-tekme", naslov: "Analiza tekme" },
      { href: "/video", naslov: "Video studio" },
    ],
  },
  { naslov: "Diagnostika problemov", kratko: "Diagnoza", ikona: "✚", povezave: [{ href: "/analiziraj", naslov: "Diagnostika problemov" }] },
  {
    naslov: "Razvoj igralcev",
    kratko: "Igralci",
    ikona: "♟",
    povezave: [
      { href: "/razvoj", naslov: "Razvoj igralcev" },
      { href: "/obremenitev", naslov: "Obremenitev" },
      { href: "/ekipe", naslov: "Ekipe" },
    ],
  },
  { naslov: "Komunikacija", kratko: "Sporočila", ikona: "✉", povezave: [{ href: "/komunikacija", naslov: "Komunikacija" }] },
  {
    naslov: "Soccer Coach Academy",
    kratko: "Akademija",
    ikona: "★",
    povezave: [
      { href: "/metodika", naslov: "Metodika" },
      { href: "/game-model", naslov: "Model igre" },
      { href: "/moduli", naslov: "Razvojni moduli" },
      { href: "/ball-mastery", naslov: "Ball Mastery" },
      { href: "/razvojna-baza", naslov: "Baza vaj po pozicijah" },
    ],
  },
  { naslov: "AI agenti", kratko: "Agenti", ikona: "⚙", povezave: [{ href: "/agenti", naslov: "AI agenti" }] },
  {
    naslov: "Dokumenti in podatki",
    kratko: "Dokumenti",
    ikona: "▥",
    povezave: [
      { href: "/gradivo", naslov: "Dokumenti in gradivo" },
      { href: "/kakovost", naslov: "Center kakovosti" },
    ],
  },
];

/** Stranski meni (na telefonu vrstica na vrhu) in zgornja vrstica. V artifaktu aktivno povezavo nastavi skripta ob menjavi strani. */
export default function Navbar() {
  const pot = usePathname() ?? "/";
  const posebne = ["/treningi/periodizacija", "/treningi/arhiv"];
  const aktivna = (href: string) => (href === "/" ? pot === "/" : pot === href || (href === "/treningi" && pot.startsWith("/treningi/") && !posebne.includes(pot)));
  const vse = RAZDELKI.flatMap((s) => s.povezave);
  const naslovStrani = pot.startsWith("/treningi/") && !posebne.includes(pot) ? "Trening" : (vse.find((p) => p.href === pot)?.naslov ?? "Nadzorna plošča");
  return (
    <nav className="stranska print:hidden" aria-label="Glavni meni">
      <Link href="/" className="znamka">
        <span className="znak">NKL</span>
        <span>
          <strong>AI Trener Jani</strong>
          <small>NK Ljubljana · U-15</small>
        </span>
      </Link>
      <div className="skupine">
        {RAZDELKI.map((s) => {
          const odprta = s.povezave.some((p) => aktivna(p.href));
          return (
            <div key={s.naslov} className="skupina" data-odprta={odprta ? "" : undefined} data-ena={s.povezave.length === 1 ? "" : undefined}>
              <Link href={s.povezave[0].href} className="glavna" aria-current={odprta ? "page" : undefined}>
                <span className="ikona" aria-hidden="true">{s.ikona}</span>
                <span className="dolgo">{s.naslov}</span>
                <span className="kratko">{s.kratko}</span>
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
          <p className="obrv">Delovno okolje <span aria-hidden="true">/</span> <span className="stran" data-naslov-strani="">{naslovStrani}</span></p>
        </div>
        <div className="dejanja">
          <span className="cip lokalni" title="Vaši zapisi (RPE, preizkusi, opombe) so shranjeni samo v tem brskalniku – nič se ne pošilja drugam.">
            <span className="pika" aria-hidden="true">●</span> LOKALNI NAČIN
          </span>
          <span className="avatar" title="Trener">JV</span>
        </div>
      </div>
    </nav>
  );
}
