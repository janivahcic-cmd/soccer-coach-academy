// Profesionalni standard ekipe U-15 Jani Vahčič – zaveza, kako delamo.
// Načelo: rezultat ni naključje, ampak posledica dela po programu.

export const MOTO = "Rezultat sledi programu.";

export const motoRazlaga =
  "Rezultat ni naključje. Je posledica dela, ki ga vsak dan opravimo kakovostno in po programu: jasen model igre, načrtovan vsak trening, merjen vsak napredek in prilagoditev na podlagi podatkov. Če proces izpeljemo profesionalno, rezultat sledi.";

export type Steber = { ikona: string; naslov: string; opis: string; povezava?: { href: string; naslov: string } };

export const stebri: Steber[] = [
  {
    ikona: "🧭",
    naslov: "Jasen model igre",
    opis: "Vsi igramo isti nogomet: 1-4-3-3, pozicijska igra, principi N1–N8, O1–O6 in prehodi. Vsaka vaja je povezana z njimi.",
    povezava: { href: "/game-model", naslov: "Model igre" },
  },
  {
    ikona: "🎯",
    naslov: "Jasne prioritete",
    opis: "Racionalnost v posesti, obrambna organizacija, tehnična kakovost. Delamo na tem, kar ekipo najbolj dvigne – ne na vsem hkrati.",
    povezava: { href: "/prioritete", naslov: "Prioritete" },
  },
  {
    ikona: "📋",
    naslov: "Vsak trening načrtovan",
    opis: "Cilj in 3 učni izidi, 17 elementov vsake vaje (z A/B/C prilagoditvami), diagram, časovnica, vratarski del in kontrola kakovosti. PDF pripravljen pred treningom.",
    povezava: { href: "/treningi", naslov: "Treningi" },
  },
  {
    ikona: "📈",
    naslov: "Merimo, ne ugibamo",
    opis: "Testi (30-15 IFT, CMJ, šprint, rast), obremenitev (sRPE) in kazalniki prioritet na vsaki tekmi. Napredek vidimo v številkah.",
    povezava: { href: "/tekme", naslov: "Tekme" },
  },
  {
    ikona: "🔁",
    naslov: "Prilagajamo na podlagi podatkov",
    opis: "Cikel OBSERVE → DIAGNOSE → PRIORITIZE → DESIGN → COACH → EVALUATE → ADAPT. Vsaka tekma določi poudarek naslednjega tedna.",
    povezava: { href: "/sistem", naslov: "Sistem 8.2" },
  },
  {
    ikona: "👤",
    naslov: "Vsak igralec posebej",
    opis: "Osebne razdalje za intervale po VIFT, prilagoditve v obdobju hitre rasti (PHV), individualni cilji in povratna informacija.",
    povezava: { href: "/priprave/individualizacija", naslov: "Individualizacija" },
  },
  {
    ikona: "🛡️",
    naslov: "Zdravje na prvem mestu",
    opis: "Preventiva (FIFA 11+, Nordic, Copenhagen), postopno stopnjevanje obremenitve, spremljanje počutja. Zdrav igralec je pogoj za napredek.",
    povezava: { href: "/priprave", naslov: "Priprave" },
  },
];

/** Standard vsakdanjega dela – za trenerje in igralce. */
export const standardTrenerjev = [
  "Trening je postavljen 15 min pred začetkom: stožci, žoge, majice, voda.",
  "Vsak trening ima en jasen cilj, ki ga igralci slišijo na začetku in ubesedijo na koncu.",
  "Korekcija kratka (do 30 s), konkretna in usmerjena v rešitev; pohvala za pravo odločitev, ne samo za uspeh.",
  "Po vsakem treningu: ocena kakovosti (kontrolni list) in sRPE; po vsaki tekmi: kazalniki in poudarek za naslednji teden.",
  "Odločitve o minutah in vlogah temeljijo na razvoju igralca in podatkih, ne na trenutnem vtisu.",
];

export const standardIgralcev = [
  "Točnost: na igrišču pripravljen 10 min pred začetkom.",
  "Oprema: pravilna obutev, oblačila za vreme, steklenica vode.",
  "Odnos: polna zbranost v vsaki vaji, spoštovanje soigralcev, trenerjev, sodnikov in nasprotnikov.",
  "Odgovornost: program med odmorom in domače naloge opraviš sam – rezultat je tudi tvoj.",
  "Komunikacija: bolečino, bolezen ali odsotnost sporočiš trenerju vnaprej.",
];

export const casovnica = [
  { obdobje: "December 2026", vsebina: "Prioriteta 1 – racionalnost v posesti; kontrolna igra z meritvijo 16. 12.", href: "/treningi" },
  { obdobje: "19. 12. – 10. 1.", vsebina: "Program med odmorom (počitek, nato 3 treningi na teden)", href: "/priprave/odmor" },
  { obdobje: "11. 1. – 12. 3. 2027", vsebina: "Zimske priprave: testi, 3 mezocikli, zimska liga vsakih 14 dni", href: "/priprave" },
  { obdobje: "13. 3. 2027", vsebina: "Prva prvenstvena tekma – pripravljeni po programu", href: "/tekme" },
];
