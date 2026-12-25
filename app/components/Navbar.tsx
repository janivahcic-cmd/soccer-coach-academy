"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ZaganjalnikSkripte from "./ZaganjalnikSkripte";
import { skriptaShramba, skriptaKopija } from "./shramba";

// AI Trener Jani: 5 preprostih razdelkov. Vsak ima glavno stran in podstrani (vse strani ostanejo dosegljive).
export const RAZDELKI = [
  { naslov: "Domov", kratko: "Domov", ikona: "◆", povezave: [{ href: "/", naslov: "Domov – ta teden" }] },
  {
    naslov: "Treningi",
    kratko: "Treningi",
    ikona: "▦",
    povezave: [
      { href: "/treningi/periodizacija", naslov: "Periodizacija" },
      { href: "/zimske-priprave", naslov: "Zimske priprave" },
      { href: "/tekmovalna-sezona", naslov: "Tekmovalna sezona" },
      { href: "/treningi", naslov: "Vsi treningi" },
      { href: "/urnik", naslov: "Urnik tedna" },
      { href: "/priprave", naslov: "Program priprav (podrobno)" },
      { href: "/master-program", naslov: "Master program 2027" },
      { href: "/revidiran-program", naslov: "Revidiran program 2027" },
      { href: "/sestavi-teden", naslov: "Sestavi teden" },
      { href: "/vaje-po-periodizaciji", naslov: "Vaje po periodizaciji" },
      { href: "/treningi/arhiv", naslov: "Arhiv vaj" },
      { href: "/nov-trening", naslov: "Nov trening" },
    ],
  },
  {
    naslov: "Tekme",
    kratko: "Tekme",
    ikona: "◎",
    povezave: [
      { href: "/tekme", naslov: "Tekme in rezultati" },
      { href: "/analiza-tekme", naslov: "Analiza tekme" },
      { href: "/video", naslov: "Video studio" },
      { href: "/analiziraj", naslov: "Diagnostika problemov" },
    ],
  },
  {
    naslov: "Igralci",
    kratko: "Igralci",
    ikona: "♟",
    povezave: [
      { href: "/razvoj", naslov: "Razvoj igralcev" },
      { href: "/obremenitev", naslov: "Obremenitev" },
      { href: "/ekipe", naslov: "Ekipe" },
      { href: "/komunikacija", naslov: "Komunikacija" },
    ],
  },
  {
    naslov: "Znanje in gradivo",
    kratko: "Znanje",
    ikona: "★",
    povezave: [
      { href: "/metodika", naslov: "Metodika" },
      { href: "/viri", naslov: "Sodobni standardi in viri U-15" },
      { href: "/game-model", naslov: "Model igre" },
      { href: "/moduli", naslov: "Razvojni moduli" },
      { href: "/ball-mastery", naslov: "Ball Mastery" },
      { href: "/razvojna-baza", naslov: "Baza vaj po pozicijah" },
      { href: "/prioritete", naslov: "Prioritete" },
      { href: "/gradivo", naslov: "Dokumenti in gradivo" },
      { href: "/prilagodi-trening", naslov: "Prilagodi trening prostoru (urnik)" },
      { href: "/pomocnik", naslov: "AI pomočnik (teden treningov)" },
      { href: "/agenti", naslov: "AI agenti" },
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
  const naslovStrani = pot.startsWith("/treningi/") && !posebne.includes(pot) ? "Trening" : (vse.find((p) => p.href === pot)?.naslov ?? "Domov");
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
      <button type="button" data-kopija-odpri="" className="kopija-mobilno" aria-label="Varnostna kopija (izvoz in uvoz .json)" title="Varnostna kopija">💾</button>
      <div className="zgornja">
        <div>
          <p className="obrv">Delovno okolje <span aria-hidden="true">/</span> <span className="stran" data-naslov-strani="">{naslovStrani}</span></p>
        </div>
        <div className="dejanja">
          <button type="button" data-kopija-odpri="" className="gumb" title="Izvozi ali uvozi celotno varnostno kopijo (.json)">💾 Varnostna kopija</button>
          <span className="cip" title="Delovno okolje NK Ljubljana U-15. Kje so shranjeni tvoji zapisi, pove stanje shrambe v posameznem orodju (oblak ali ta naprava).">
            NK LJUBLJANA · U-15
          </span>
          <span className="avatar" title="Trener">JV</span>
        </div>
      </div>
    </nav>
  );
}

/** V Next.js (zunaj artifakta) zažene shrambo in gumb za kopijo; v artifaktu ju vstavi build-artifact enkrat na datoteko. */
export function NavbarSkripte() {
  return <ZaganjalnikSkripte koda={skriptaShramba + skriptaKopija} />;
}
