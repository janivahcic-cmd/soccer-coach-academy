// Pravila obnove (regeneracijski časi po vrsti obremenitve) in zakaj so dnevi tekmovalnega tedna postavljeni tako.
// Prikaz na vrhu strani Periodizacija. Brez imen virov – lastna razlaga.

export const OBNOVA: { vrsta: string; cas: string; primer: string; barva: "emerald" | "sky" | "amber" | "rose" }[] = [
  { vrsta: "Aerobna obremenitev", cas: "12–24 h", primer: "lahek tek, iztek, tehnika pri nizkem tempu, rondo z nizko intenzivnostjo", barva: "emerald" },
  { vrsta: "Anaerobna obremenitev", cas: "48–72 h", primer: "igralne oblike z visokim tempom, ponavljajoči šprinti s kratkimi odmori, intervali nad pragom", barva: "amber" },
  { vrsta: "Moč in hitrost", cas: "72–84 h", primer: "blok moči, nordijski upogib (ekscentrika), skoki, maksimalni šprinti", barva: "rose" },
  { vrsta: "Koordinacija in tehnika pri visoki intenzivnosti", cas: "~72 h", primer: "hitre spremembe smeri, zahtevna tehnika pod pritiskom, dvoboji v majhnem prostoru", barva: "sky" },
];

export const OBNOVA_TEDEN: { dan: string; ure: string; zakaj: string }[] = [
  { dan: "Tor · MD-4", ure: "≈ 72–96 h pred tekmo", zakaj: "Edini dan za moč, ekscentriko in dvoboje v majhnem prostoru: obnova po moči in hitrosti traja 72–84 h, zato je do sobote končana. Nordijski upogib je samo v bloku moči (en odmerek), maksimalni šprint ne sledi ekscentrični obremenitvi zadnje lože." },
  { dan: "Sre · MD-3", ure: "≈ 66–72 h pred tekmo", zakaj: "Prostor in trajanje (večje igre): anaerobna in aerobna obremenitev se obnovi v 48–72 h – do tekme smo sveži." },
  { dan: "Čet · MD-2", ure: "≈ 48 h", zakaj: "Prosto: čas za obnovo po torku in sredi." },
  { dan: "Pet · MD-1", ure: "≈ 24 h pred tekmo", zakaj: "Samo svežina: kratki reakcijski šprinti z dolgimi odmori (2–3 min med ponovitvami, 7–10 min med serijama) aktivirajo živčni sistem brez utrujanja; ostalo je aerobno (obnova 12–24 h)." },
  { dan: "Ned · MD+1", ure: "po tekmi", zakaj: "Prosto ali aerobni iztek (12–24 h) – igralci z manj kot 45 min igranja 20 min lahkega teka in mobilnost." },
];
