// Master program 2027 (različica 5.2): 22 tednov, 89 enot po datumih (T1–T9 priprave, P1–P13 tekmovalni del).
// Ustvarjeno iz trenerjevega PDF-ja (scripts – enkratna pretvorba); besedila očiščena imen virov.
export type MpBlok = { ime: string; cas: string; tekst: string };
export type MpEnota = { datum: string; dan: string; enota: string; naslov: string; oznaka: string; obseg: string; bloki: MpBlok[] };
export type MpTeden = { id: string; od: string; do: string; faza: string; indeks: number; tema: string; razmerje: string; poudarek: string; opomba: string; enote: MpEnota[] };
export const MP_TEDNI: MpTeden[] = [
 {
  "id": "T1",
  "od": "2027-01-11",
  "do": "2027-01-17",
  "faza": "FAZA 1 — KONDICIJSKA BAZA",
  "indeks": 58,
  "tema": "Uvodna aktivacija, izhodiščni 30-15 IFT in osnovne navade (orientacija, skeniranje, GK+4+6)",
  "razmerje": "60 % kondicija / 40 % osnovni principi 1-4-3-3",
  "poudarek": "30-15 IFT 12. 1. + aerobna baza + osnove moči",
  "opomba": "Pon 11. 1. lahka 24 h aktivacija (RPE 4) · Tor 12. 1. testni dan (CMJ, 10/30 m, COD po postajah → 30-15 IFT)",
  "enote": [
   {
    "datum": "2027-01-11",
    "dan": "pon",
    "enota": "Enota A",
    "naslov": "Lahka 24-urna aktivacija pred testom (RPE 4)",
    "oznaka": "24 h aktivacija · RPE 4",
    "obseg": "65 min (12' + 15' + 24' + 9' + 5' = 65') · RPE 4",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A / B / C + preventivno ogrevanje + Mobilnost kolkov + kopenhagenska opora (nizka intenzivnost)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "15 min",
      "tekst": "Propriocepcija na penastem rolerju (2 × 25 s) + Preventiva Ahilove tetive (2 × 12) — brez intervalov in brez moči (zadnja težka obremenitev ≥ 48–72 h prej)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "Aktivacija z žogo – orientacija telesa → Izhod z vratarjem in šestico (raven C, tehnični ritem) · 2 polji 30 × 25 m (2 × 14, menjava 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "9 min",
      "tekst": "Rondo 5v2 s tekom za menjavo (3 skupine po 9–10, lahek ritem) — brez moči 24 h pred testom"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK vključeni v gradnjo z nogo (menjava na 5 min) · PHV: individualno prilagojena aktivacija, nadzor počutja pred testom"
     }
    ]
   },
   {
    "datum": "2027-01-12",
    "dan": "tor",
    "enota": "Enota B",
    "naslov": "IZHODIŠČNI CELOVITI TESTNI DAN (CMJ, 10/30 m, COD po postajah → 30-15 IFT)",
    "oznaka": "Celovit test · 90 min",
    "obseg": "90 min (12' + 49' + 24' + 0' + 5' = 90') · RPE 8–9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Standardizirano ogrevanje pred testom (identična podlaga, obutev, oprema in protokol skozi sezono)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "49 min",
      "tekst": "3 postaje za skupine 10 / 10 / 11: 3 × 15 min + 2 menjavi po 2 min. CMJ: 3 skoki, velja najboljši · šprint 10/30 m: 2 teka, odmor vsaj 3 min · COD 5–10–5: 2 ponovitvi v vsako smer. Na vsaki postaji merilec in zapisovalec. Vsaka skupina na vseh testnih dneh začne na isti postaji (razpored v D2)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "4 min odmor in navodila + 20 min 30-15 IFT, vedno zadnji test. Vseh 31 igralcev hkrati na VU (proga 40 m, 1,5 m na igralca), 4 zapisovalci. VIFT se ne ocenjuje na pamet"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "0 min",
      "tekst": "BREZ moči in brez dodatne igre (48 h obnova do Čet 14. 1.). Višina in masa: 15 min pred začetkom enote. Vpis VIFT con po enoti, samo veljavni testi"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min",
      "tekst": "Lahek iztek; sRPE 15–30 min po enoti · 3 GK opravijo identičen vrstni red testov · PHV: ponavljajoča standardizirana meritev višine (datum, merilec, oprema); o PHV se ne sklepa iz 1–2 meritev, oceno opravi usposobljena oseba"
     }
    ]
   },
   {
    "datum": "2027-01-14",
    "dan": "čet",
    "enota": "Enota C",
    "naslov": "Aerobna baza, skeniranje & osnove moči",
    "oznaka": "48 h po testu · osnove moči",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 6",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + Preventiva Ahilove tetive (dvigi na prste, 2 × 12) + Skeniranje ob steni z barvnim signalom + obrat vezista"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Podajni krog s tekom na 4 postajah (neprekinjeno, 2 × 6 min, 2 min odmor — aerobna baza po testu)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Učni cikel 1/6 · 5 + vratar proti 3 – izigraj prvo linijo (osnovna gradnja GK+4+6) · 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (28 + 3)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – osnovna: 5 vaj z lastno težo × 2 obhoda, 30 s dela / 30 s odmora (10 min), počasna in nadzorovana izvedba; odmor je raztezanje obremenjene mišice"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: 15 min uvodne tehnike lovljenja + 2 GK v 5+GK vs 3, 1 GK rotira · PHV: −15 % volumna počepov, glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-01-16",
    "dan": "sob",
    "enota": "Enota D",
    "naslov": "Kontrolirana igra & osnovne navade",
    "oznaka": "Igra 11v11",
    "obseg": "80 min (12' + 20' + 30' + 13' + 5' = 80') · RPE 6–7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Krožno ogrevanje hitrosti in agilnosti + rondo 5:2"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "20 min",
      "tekst": "Tehnika pospeška — potisk tal nazaj (5–10 m, 4 × pri ~85 %, odmor 2 min; 4 valovi po 7). Prvi trening maksimalne hitrosti je v T2"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "30 min",
      "tekst": "11v11 na celotnem igrišču VU: organizacija in korekcije 4 min + 2 × 12 min igre, 2 min odmora. 8 igralcev in 3. GK zunaj z aktivno nalogo, menjave na 6 min. Fokus: orientacija telesa, skeniranje in kratek izhod GK+4+6"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "13 min",
      "tekst": "Iztek 8 min + Mobilnost kolkov + kopenhagenska opora (lahek)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK po ~16 min (vnaprej določene menjave) · PHV: individualno dozirana minutaža + vpis sRPE (15–30 min po enoti)"
     }
    ]
   }
  ]
 },
 {
  "id": "T2",
  "od": "2027-01-18",
  "do": "2027-01-24",
  "faza": "FAZA 1 — KONDICIJSKA BAZA",
  "indeks": 68,
  "tema": "Aerobna baza 15/15 pri 85 % VIFT, pospešek 5–10 m in osnovna gradnja GK+4+6",
  "razmerje": "65 % kondicija / 35 % osnovni principi 1-4-3-3",
  "poudarek": "Pospešek 5–20 m + Intervali 15/15 po VIFT (85 %) + osnove moči",
  "opomba": "Postopno dvigovanje volumna, brez ponavljajočih šprintov",
  "enote": [
   {
    "datum": "2027-01-18",
    "dan": "pon",
    "enota": "Enota A",
    "naslov": "Pospešek 5–20 m & osnovna gradnja",
    "oznaka": "Hitrost pred taktiko",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 6–7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Elastika okoli gležnjev (koordinacijski uvod, 2 × 15 s) + preventivno ogrevanje + Aktivacija z žogo – orientacija telesa"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Pospešek — potisk tal nazaj (5–10 m, 3 ×) + Program hitrosti priprav: pospešek 0–20 m (3 × 15–20 m), odmor 2–3 min + pogo skoki 2 × 8 (odmor 90 s)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Izhod iz prve linije presinga — trikotnik GK + štoperja + 6 · 2 polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14 + 3 GK)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "nordijski upogib za zadnjo ložo (z elastiko, 2 × 3–4, počasi — samo 1× v dnevu) + Ohlajanje, krog trupa (moč B)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: Kondicija & eksplozivnost za 3 vratarje (15 min) nato vključitev v trikotnik gradnje · PHV: pogo −30 %, brez maksimalnega nordijskega upogiba"
     }
    ]
   },
   {
    "datum": "2027-01-19",
    "dan": "tor",
    "enota": "Enota B",
    "naslov": "Aerobni intervali 15/15 pri 85 % VIFT",
    "oznaka": "Aerobna moč · 12–24 h obnova",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Skeniranje ob steni z barvnim signalom + obrat vezista (4 min v parih)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Intervali 15/15 po VIFT (85 %) — 2 × 6 min (15 s tek / 15 s pasivno, 3 min med serijama, 4 VIFT skupine po testu 12. 1.; razdalje v D4)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Progresivni rondo z izhodom v drugi kvadrat (2 × 14) — kratek taktični del, poudarek na orientaciji telesa in skeniranju"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Obnovitveni krog z žogo (6 min) + raztezanje zadnje lože in primikalk"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: Vratar – anaerobna agilnost, delo nog in posredovanje v prostoru (2 × 5 min vzporedno z 15/15) · PHV: 2 × 5 min 15/15 (−15 %)"
     }
    ]
   },
   {
    "datum": "2027-01-21",
    "dan": "čet",
    "enota": "Enota C",
    "naslov": "Skeniranje, gradnja GK+4+6 & osnove moči",
    "oznaka": "Osnove moči · 72–84 h",
    "obseg": "80 min (12' + 20' + 30' + 13' + 5' = 80') · RPE 7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Propriocepcija na penastem rolerju + Dinamično ogrevanje z žogo in orientacija"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "20 min",
      "tekst": "Igra na 4 kotna vrata za skeniranje in odločanje (2 polji 25 × 20 m, 3 × 3 min / 90 s)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "30 min",
      "tekst": "Izhod z vratarjem in šestico proti pritisku → Gradnja 7 + vratar proti 5 – izhod proti dvema in trem (osnovna gradnja GK+4+6, 2 polji)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "13 min",
      "tekst": "Moč – osnovna: počep, stopanje na škatlo, enonožni most, izpadni počep in krog trupa × 2 obhoda, 30 s dela / 30 s odmora (10 min) + raztezanje"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "2 GK v gradnji 7+GK vs 5, 1 GK na vzporedni postaji distribucije · PHV: lastna teža, skoki prilagojeni posamezniku, glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-01-23",
    "dan": "sob",
    "enota": "Enota D",
    "naslov": "Interna tekma 11v11 · osnovne navade",
    "oznaka": "Tekma 2 × 35 min",
    "obseg": "A: 70 min igra (2×35') · B: 95–100 min skupaj (15–20' ogrevanje + 70' igra (2×35', ~50'/igralca) + 10' iztek/sRPE = 95–100' skupaj) · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Ogrevanje pred tekmo 1/5 → 5/5: šprinti v parih (18 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Tekmovalna obremenitev 2 × 35 min (interna 11v11: 20 mest za 28 igralcev, menjave na ~18 min = povprečno 50 min/igralca)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "Fokus v igri 1-4-3-3: orientacija telesa, skeniranje pred sprejemom in kratek izhod od vratarja na šestico (GK+4+6)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + kratka analiza 2 ključnih situacij iz gradnje + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "3 GK po ~47 min (dva gola) · PHV: max 45–50 min igralnega časa"
     }
    ]
   }
  ]
 },
 {
  "id": "T3",
  "od": "2027-01-25",
  "do": "2027-01-31",
  "faza": "FAZA 1 — KONDICIJSKA BAZA",
  "indeks": 76,
  "tema": "Progresija 20/20 pri 85–88 % VIFT, zaviranje in osnovna gradnja z reakcijo 5 s",
  "razmerje": "65 % kondicija / 35 % osnovni principi 1-4-3-3",
  "poudarek": "5 vaj za hitrost + zaviranje + 20/20 (85–88 % VIFT) + moč stopnja 2",
  "opomba": "Dvig specifične intenzivnosti, brez ponavljajočih šprintov",
  "enote": [
   {
    "datum": "2027-01-25",
    "dan": "pon",
    "enota": "Enota A",
    "naslov": "Hitrost 5–20 m, zaviranje & orientacija",
    "oznaka": "Hitrost + zaviranje",
    "obseg": "80 min (12' + 20' + 30' + 13' + 5' = 80') · RPE 7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Elastika okoli gležnjev + preventivno ogrevanje + Preventiva Ahilove tetive (2 × 12) + Aktivacija z žogo – orientacija telesa"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "20 min",
      "tekst": "5 vaj za hitrost (5 šprintov: 1 × 10 m, 2 × 15 m, 2 × 20 m, odmor 2–3 min; skupaj ~12 min) + Zaviranje z elastiko (2 × 4 na nogo, odmor 90 s)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "30 min",
      "tekst": "Skeniranje pred sprejemom – 4 vprašanja & barvni signali → Izhod iz prve linije presinga — trikotnik GK + štoperja + 6 (2 polji po 14)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "13 min",
      "tekst": "nordijski upogib za zadnjo ložo (2 × 4 z elastiko, počasi) + Mobilnost kolkov + kopenhagenska opora (2 × 15 s)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: eksplozivni štarti 5 m + bočno zaviranje na 1 nogi · PHV: enonožne skoke zamenjaj s sonožnimi, zaviranje brez elastike"
     }
    ]
   },
   {
    "datum": "2027-01-26",
    "dan": "tor",
    "enota": "Enota B",
    "naslov": "Aerobna progresija 20/20 pri 85–88 % VIFT",
    "oznaka": "20/20 · 85–88 % VIFT · 24 h obnova",
    "obseg": "80 min (12' + 20' + 30' + 13' + 5' = 80') · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Skeniranje ob steni z barvnim signalom + obrat vezista (4 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "20 min",
      "tekst": "Intervali 15/15 z vodenjem po VIFT, podaljšani v 20/20 (20 s tek / 20 s odmor) pri 85–88 % VIFT — 2 × 8 min, 3 min med serijama, 4 VIFT skupine; razdalje v D4"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "30 min",
      "tekst": "Igra 7v7: pravilo 5 sekund in zapiranje sredine (2 polji, kratek taktični del po intervalih)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "13 min",
      "tekst": "Obnovitveni krog z žogo + vnos sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: Vratar – anaerobna agilnost, delo nog in posredovanje v prostoru (vzporedno z 20/20) · PHV: 2 × 6 min 20/20 (−15 %)"
     }
    ]
   },
   {
    "datum": "2027-01-28",
    "dan": "čet",
    "enota": "Enota C",
    "naslov": "Osnovna gradnja, reakcija 5 s & moč stopnja 2",
    "oznaka": "Moč stopnja 2 · 72–84 h",
    "obseg": "70 min (12' + 16' + 26' + 11' + 5' = 70') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + Dinamično ogrevanje z žogo in orientacija"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "16 min",
      "tekst": "Zaviranje z elastiko (2 × 4 na stran, odmor 90 s) + kratki pospeški 10 m (3 ×, odmor 2–3 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "26 min",
      "tekst": "Izhod z vratarjem in šestico proti pritisku + Rondo 4v2 + 1 med linijama, po izgubi 5 s protipritiska (2 polji za 28 + 3)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "11 min",
      "tekst": "Moč – osnovna, stopnja 2: 5 vaj v paru × 2 obhoda, 30 s dela / 30 s odmora (10 min; brez nordijskega upogiba — opravljen v ponedeljek)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v izhodu z vratarjem in šestico · PHV: −15 % volumna, glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-01-30",
    "dan": "sob",
    "enota": "Enota D",
    "naslov": "Pripravljalna tekma #1 · osnovne navade",
    "oznaka": "Tekma 2 × 35 min",
    "obseg": "A: 70 min igra (2×35') · B: 95–100 min skupaj (15–20' ogrevanje + 70' igra + 10' iztek/sRPE = 95–100' skupaj) · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Ogrevanje pred tekmo 1/5–5/5 (18 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Tekma 2 × 35 min (polna rotacija 28 igralcev = povprečno 25 min/igralca, največ 35 min; igralce menjaj postopoma, ne cele postave ob polčasu)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: orientacija, skeniranje, osnovna gradnja GK+4+6 in reakcija 5 s po izgubi"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + kompenzacijski blok (10 min aerobni tek) za igralce z < 30 min + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "3 GK po ~23 min · PHV: max 35 min"
     }
    ]
   }
  ]
 },
 {
  "id": "T4",
  "od": "2027-02-01",
  "do": "2027-02-07",
  "faza": "FAZA 1 — KONDICIJSKA BAZA",
  "indeks": 82,
  "tema": "Začetek edinega zimskega bloka ponavljajočih šprintov (T4–T5), 20/20 pri 90 % VIFT in reakcija 5 s",
  "razmerje": "65 % kondicija / 35 % osnovni principi 1-4-3-3",
  "poudarek": "Nadzorovan pospešek 10/20 m (Pon) → 1. zimski ponavljajoči šprinti (Tor) → moč brez pliometrije (Čet) → tekma kot del obremenitve (Sob)",
  "opomba": "Razbremenjeno kopičenje: brez težkih skokov pred ponavljajočimi šprinti in brez pliometrije v četrtek po ponavljajočih šprintih",
  "enote": [
   {
    "datum": "2027-02-01",
    "dan": "pon",
    "enota": "Enota A",
    "naslov": "Nadzorovan pospešek 10/20 m & osnovna gradnja",
    "oznaka": "Pospešek · brez težkih skokov",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 6–7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Elastika okoli gležnjev + Propriocepcija na penastem rolerju + dinamična mobilnost"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Nadzorovan pospešek 10 m (3 ×) in 20 m (2 ×), odmor 2–3 min med ponovitvami (4 kolone po 7) — BREZ težkih skokov in BREZ preobremenitve nordijskega upogiba 24 h pred ponavljajočimi šprinti"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Kratek vs. dolg udarec od vrat — vabljenje presinga → Izhod iz prve linije presinga (trikotnik GK + štoperja + 6) · 2 polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Kratka preventiva Ahilove tetive (2 × 12) + lahek trup in raztezanje — sveže noge za torkov ponavljajoči šprinti"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: eksplozivni 5–10 m štarti + distribucija z nogo · PHV: individualno prilagojeno št. ponovitev glede na tehniko in počutje"
     }
    ]
   },
   {
    "datum": "2027-02-02",
    "dan": "tor",
    "enota": "Enota B",
    "naslov": "1. ponavljajoči šprinti ZIMSKEGA BLOKA & kondicija z žogo",
    "oznaka": "ponavljajoči šprinti · 48–72 h obnova",
    "obseg": "80 min (12' + 20' + 30' + 13' + 5' = 80') · RPE 8–9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Skeniranje ob steni z barvnim signalom (3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "20 min",
      "tekst": "Standardizirani ponavljajoči šprinti šprinti (izmerjena fiksna razdalja 30 m, določen start, časovni cilj < 5 s in kriterij prekinitve ob padcu kakovosti/simptomih): 1 × 8 ponovitev, odmor 20 s (4 vzporedni valovi po 7) — začetek edinega zimskega bloka ponavljajočih šprintov"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "30 min",
      "tekst": "Specialna vzdržljivost – mala igra 3v3 + joker na mala vrata + Igra 7v7: pravilo 5 sekund in zapiranje sredine (kondicija z žogo, 2 polji)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "13 min",
      "tekst": "Daljše ohlajanje (8 min lahek tek + dihanje) — BREZ moči (48 h obnova po ponavljajočih šprintih)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: Vratar – ponavljajoče reakcije in zaporedne obrambe (ponavljajoči šprinti GK, 1 × 6 serij) · PHV: 1 × 6 šprintov, odmor 25 s"
     }
    ]
   },
   {
    "datum": "2027-02-04",
    "dan": "čet",
    "enota": "Enota C",
    "naslov": "Preventivna obramba 3+2 & kontrolirana moč (brez pliometrije)",
    "oznaka": "48 h po ponavljajočih šprintih · brez pliometrije",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 6–7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + Aktivacija z žogo – orientacija telesa"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Aerobno-tehnični blok 20/20 pri 90 % VIFT (skrajšano 2 × 5 min, 3 min odmor; izvedba, polovična količina ali izpust po merilih D3; razdalje v D4) + Zaviranje z elastiko (2 × 4, odmor 90 s)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Preventivna obramba 3+2 med napadom + Igra 7v7: posest, gradnja GK+4+6 in 5 s protipritisk (2 polji 30 × 28 m na 65 × 30 m (večji prostor samo na celotnem igrišču VU), 2 × 14 + 3 GK rotacija na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – repetitivna z lastno težo: enonožna stabilnost, počep, izpadni korak, trup × 2 obhoda, 10–12 ponovitev v srednjem tempu (8 min) — rumena: 1 obhod brez ekscentrike, rdeča: brez moči (D3); BREZ pliometrije in skokov na škatlo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v 7v7 in vzporedna postaja distribucije · PHV: individualna prilagoditev volumna moči in 20/20 po sRPE, glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-02-06",
    "dan": "sob",
    "enota": "Enota D",
    "naslov": "Pripravljalna tekma #2 · šteta kot del tedenske obremenitve",
    "oznaka": "Tekma 2 × 35 min",
    "obseg": "A: 70 min igra (2×35') · B: 95–100 min skupaj (15–20' ogrevanje + 70' igra + 10' iztek/sRPE = 95–100' skupaj) · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Ogrevanje pred tekmo 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Tekmovalna obremenitev 2 × 35 min (izrecno šteta v tedenski kondicijski proračun, ne dodatek k preobremenjenemu tednu; igralce menjaj postopoma, ne cele postave ob polčasu)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: osnovna gradnja GK+4+6 in takojšnja reakcija 5 s po izgubi (še ne polno uigravanje)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + kompenzacijski blok za < 30 min + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "3 GK enakovredna minutaža · PHV: max 45–50 min"
     }
    ]
   }
  ]
 },
 {
  "id": "T5",
  "od": "2027-02-08",
  "do": "2027-02-14",
  "faza": "FAZA 1 — KONDICIJSKA BAZA",
  "indeks": 88,
  "tema": "Vrh kondicijske baze: zaključek zimskega bloka ponavljajočih šprintov (ločeno od največje hitrosti), prehodi in lahka moč",
  "razmerje": "60 % kondicija / 40 % osnovni principi 1-4-3-3",
  "poudarek": "Ločitev hitrosti in ponavljajoči šprinti: Pon posest + nordijski upogib 2×5 → Tor glavni ponavljajoči šprinti 2×7–8 → Čet prehodi + lahka moč (brez pliometrije) → Sob tekma",
  "opomba": "Nadzorovan vrh brez kopičenja: brez letečih šprintov/pogo pred ponavljajočimi šprinti in brez 30–40 pliometričnih kontaktov po ponavljajočih šprintih",
  "enote": [
   {
    "datum": "2027-02-08",
    "dan": "pon",
    "enota": "Enota A",
    "naslov": "Tehnično-taktična šestkotna posest & kontroliran nordijski upogib 2×5",
    "oznaka": "Ločeno od ponavljajočih šprintov · brez skokov",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 6–7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + preventivno ogrevanje + dinamična mobilnost kolkov"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Tehnično-taktična aktivacija vodenja in podaj z orientacijo telesa (BREZ letečih šprintov ≥ 95 % in BREZ pogo skokov 24 h pred glavnim ponavljajoči šprinti!)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Šestkotni rondo 6+3 → osnovna postavitev 6-ice in osmic (orientacija, podpora tretjega igralca) · 2 vzporedni polji 30 × 28 m (2 × 14, menjava nevtralnih na 3 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Kontroliran nordijski upogib za zadnjo ložo z elastiko (2 × 5, počasi — edini nordijski upogib ta teden) + krog trupa in mobilnost"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: tehnična distribucija pod pritiskom in komunikacija z zadnjo linijo · PHV: individualna prilagoditev obremenitve zadnje lože"
     }
    ]
   },
   {
    "datum": "2027-02-09",
    "dan": "tor",
    "enota": "Enota B",
    "naslov": "GLAVNI ZIMSKI ponavljajoči šprinti (2×7–8) & KRATEK KONTROLIRAN 3v3",
    "oznaka": "Glavni ponavljajoči šprinti zime · 48–72 h obnova",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 8–9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + kratka nevromišična aktivacija"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Standardizirani ponavljajoči šprinti šprinti (izmerjena fiksna razdalja 30 m, določen start, časovni cilj in kriterij prekinitve ob padcu kakovosti/simptomih): 2 × 7 ali 2 × 8 ponovitev (odmor 20 s med ponovitvami, 4 min med serijama, 4 valovi po 7) — zadnji zimski ponavljajoči šprinti"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Organizacija 3 min + 3v3 2 × 5 min, menjave na 60 s, 3 min med serijama (4 igrišča 22 × 13 m na 65 × 30 m ali 22 × 16 m na VU/2, skici v D6) + 12 min postavitev 1-4-3-3 v hoji in lahkem teku (nizka intenzivnost po ponavljajočih šprintih)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Iztek 8 min + hlajenje + takojšnja hidracija in individualni vpis sRPE — BREZ moči"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: ponavljajoči šprinti GK (2 × 6 zaporednih obramb) + rotacija v 3v3 · PHV: individualno dozirano 1 × 7–8 ponavljajoči šprinti z daljšim odmorom (25 s)"
     }
    ]
   },
   {
    "datum": "2027-02-11",
    "dan": "čet",
    "enota": "Enota C",
    "naslov": "Taktični prehodi 3v2 → 4v3 & lahka moč (brez pliometrije)",
    "oznaka": "48 h po ponavljajočih šprintih · brez pliometrije",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 6–7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + Dinamično ogrevanje z žogo in orientacija telesa"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Hitrost z žogo in nadzorovano vodenje na srednji intenzivnosti (BREZ 30–40 pliometričnih kontaktov in BREZ srednje pliometrije po torkovem ponavljajoči šprinti!)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Taktični prehodi 3v2 → 4v3 na dva gola + Gor–nazaj–skozi (vezna trojka + 4 zunanji proti 3 s 5 s protipritiskom) · 2 vzporedni polji 30 × 28 m na 65 × 30 m (večji prostor samo na celotnem igrišču VU) (2 × 14 + 3 GK)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – repetitivna z lastno težo: 4 vaje × 2 obhoda, 10–12 ponovitev v srednjem tempu (8 min) — rumena 1 obhod, rdeča brez moči (D3); brez nordijskega upogiba in brez skokov"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: situacijsko branjenje 3v2 → 4v3 in hitra distribucija · PHV: individualna prilagoditev volumna po sRPE, glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-02-13",
    "dan": "sob",
    "enota": "Enota D",
    "naslov": "Pripravljalna tekma #3 · 2. glavni dražljaj tedna",
    "oznaka": "Tekma 2 × 40 min",
    "obseg": "A: 80 min igra (2×40') · B: 105–110 min skupaj (15–20' ogrevanje + 80' igra (2×40') + 10' iztek/sRPE = 105–110' skupaj (polčas potrdi po pravilih tekmovanja)) · RPE 8–9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Ogrevanje pred tekmo 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Tekma 2 × 40 min — izrecno šteta kot drugi glavni dražljaj tedna (menjave postopoma, ne cela postava ob polčasu; osnova za primerjavo sRPE proti razbremenitvi T6)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: preveri osnovne navade faze 1 — orientacija, skeniranje, gradnja GK+4+6 in reakcija 5s"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE nadzor za T6 razbremenitev"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "3 GK po ~27 min vsak · PHV: max 50 min"
     }
    ]
   }
  ]
 },
 {
  "id": "T6",
  "od": "2027-02-15",
  "do": "2027-02-21",
  "faza": "PREKLOP / RAZBREMENITEV",
  "indeks": 60,
  "tema": "Preklop po 5-tedenski kondicijski bazi: −20 % volumna, sveža hitrost in taktični principi",
  "razmerje": "45 % regeneracija & sveža hitrost / 55 % taktični principi",
  "poudarek": "Razbremenitev −20 do −30 % realnega individualnega sRPE proti T5 · svežina hitrosti · kontrolna tekma max 30–35 min/igralca",
  "opomba": "Preverba po igralcu: dejanski sRPE v T6 mora biti −20 do −30 % pod T5 · Sob tekma 30–35 min/igralca",
  "enote": [
   {
    "datum": "2027-02-15",
    "dan": "pon",
    "enota": "Enota A",
    "naslov": "Regeneracija, svež pospešek & principi",
    "oznaka": "Preklop −20 % · brez ponavljajočih šprintov",
    "obseg": "65 min (12' + 15' + 24' + 9' + 5' = 65') · RPE 5–6",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Mobilnost kolkov + kopenhagenska opora (6 min) + Preventiva Ahilove tetive (2 × 12)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "15 min",
      "tekst": "Pospešek — potisk tal nazaj (5–10 m, samo 4 ×, odmor 2,5 min na polno svežino)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "Skeniranje ob steni z barvnim signalom + obrat vezista → Pozicijska posest z nevtralnimi igralci 6v6 + 2 nevtralna (6/8) na vsakem polju (principi orientacije in podpore) · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "9 min",
      "tekst": "Lahek rondo 5v2 + statična mobilnost (brez težke moči)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: tehnična igra z nogo in kratke reakcije (nizka obremenitev) · PHV: idealen teden za popolno obnovo"
     }
    ]
   },
   {
    "datum": "2027-02-16",
    "dan": "tor",
    "enota": "Enota B",
    "naslov": "Taktični principi gradnje & svežina",
    "oznaka": "brez ponavljajočih šprintov · nizki sRPE",
    "obseg": "65 min (12' + 15' + 24' + 9' + 5' = 65') · RPE 6",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Krožno ogrevanje: hitrost, agilnost in tehnika (lahek ritem)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "15 min",
      "tekst": "Hitrost (svežina): 4 reakcijski šprinti 5–10 m (odmor 2 min) in 2 leteča teka ≥ 95 % (odmor 3 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "Štoper pod pritiskom — ustavljanje pod podplatom pred podajo → Izhod z vratarjem in šestico proti pritisku (principi gradnje, 2 polji)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "9 min",
      "tekst": "Obnovitveni krog z žogo + vnos sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v izhodu z nogo (menjava na 5 min) · PHV: polna udeležba pri znižanem volumnu"
     }
    ]
   },
   {
    "datum": "2027-02-18",
    "dan": "čet",
    "enota": "Enota C",
    "naslov": "Principi prehoda & vzdrževanje moči (−20 %)",
    "oznaka": "Moč −20 %",
    "obseg": "70 min (12' + 16' + 26' + 11' + 5' = 70') · RPE 6",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + Skeniranje pred sprejemom in igra naprej"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "16 min",
      "tekst": "Kratki COD štarti 5 m z žogo (4 ×, odmor 2 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "26 min",
      "tekst": "Preventivna obramba 3+2 med napadom → ▶ Situacija 3:2 proti vratom in podaja na tretjega (uvod v principe faze 2, 2 polji)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "11 min",
      "tekst": "Moč – repetitivna, 4 vaje × 2 obhoda, 30 s / 30 s (8 min, brez nordijskega upogiba) + krog trupa"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v prehodih 3:2 · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-02-20",
    "dan": "sob",
    "enota": "Enota D",
    "naslov": "Kontrolna igra principov (max 30–35 min/igralca · polna rotacija 28 + 3)",
    "oznaka": "Max 30–35 min/igralca",
    "obseg": "A: 70 min igra (2×35') · B: 95–100 min skupaj (15–20' ogrevanje + 70' igra (2×35', 30–35'/igralca) + 10' iztek/sRPE = 95–100' skupaj) · RPE 7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Ogrevanje pred tekmo 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Kontrolna tekma 2 × 35 min z obvezno omejitvijo 30–35 min na igralca in popolno rotacijo vseh 28 + 3; igralce menjaj postopoma, ne cele postave ob polčasu"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: mirna gradnja, orientacija in prvi dogovor o principih za uigravanje v T7"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + obvezna individualna primerjava tedenskega sRPE (T6 proti T5: cilj realni padec −20 do −30 % na igralca) pred vstopom v fazo 2"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "3 GK po ~23 min vsak · PHV: 30–35 min, potrditev realne svežine za T7–T9"
     }
    ]
   }
  ]
 },
 {
  "id": "T7",
  "od": "2027-02-22",
  "do": "2027-02-28",
  "faza": "FAZA 2 — UIGRAVANJE EKIPE, PRINCIPI IGRE IN PRIPRAVA NA PRVENSTVO",
  "indeks": 78,
  "tema": "Uigravanje 1-4-3-3: gradnja, prehodi, 3+2, prekinitve in 11v11 — brez ponavljajočih šprintov",
  "razmerje": "25 % vzdrževanje hitrosti in eksplozivnosti / 75 % uigravanje 1-4-3-3",
  "poudarek": "Kratka sveža hitrost/COD (2–3 min odmor) + vzdrževalna moč · brez ponavljajočih šprintov",
  "opomba": "Težki torek ponavljajoči šprinti (2 × 6 × 20 m) odstranjen · namesto njega polno taktično uigravanje",
  "enote": [
   {
    "datum": "2027-02-22",
    "dan": "pon",
    "enota": "Enota A",
    "naslov": "gradnja proti 4-4-2 & svež COD",
    "oznaka": "Uigravanje · brez ponavljajočih šprintov",
    "obseg": "80 min (12' + 20' + 30' + 13' + 5' = 80') · RPE 7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + preventivno ogrevanje + Aktivacija z žogo – orientacija telesa"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "20 min",
      "tekst": "Program hitrosti priprav: pospešek 0–20 m, COD & krivuljni šprint (samo 4 kratke ponovitve, odmor 2–3 min, sveže noge)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "30 min",
      "tekst": "Štoper pod pritiskom — ustavljanje pod podplatom pred podajo → Gradnja 7 + vratar proti 5 (nasprotnik v 4-4-2: vaba prve linije, izhod na 6/8) · 2 polji"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "13 min",
      "tekst": "Moč – nordijski upogib 2 × 4 (3 min) + repetitivna, 4 vaje × 2 obhoda, 30 s / 30 s (8 min) + preventiva Ahilove tetive"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: 12 min eksplozivnost + igra z nogo v gradnji proti 4-4-2 · PHV: −15 % volumna šprintov"
     }
    ]
   },
   {
    "datum": "2027-02-23",
    "dan": "tor",
    "enota": "Enota B",
    "naslov": "UIGRAVANJE: gradnja proti 3-5-2 in visokemu pritisku",
    "oznaka": "Taktično uigravanje · brez ponavljajočih šprintov",
    "obseg": "65 min (12' + 15' + 24' + 9' + 5' = 65') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Prehodni 6v3 rondo s komunikacijo"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "15 min",
      "tekst": "Hitrost: 3 reakcijski šprinti 5–10 m in 2 leteča teka ≥ 95 % (odmor 2–3 min), 11 min → eksplozivna moč, 4 vaje, 20 s hitro / 40 s odmora, 4 min — brez ponavljajočih šprintov"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "Uvod v hoji: naša postavitev proti 3-5-2, 4 min → 10v10 na ¾ igrišča VU: gradnja proti visokemu pritisku, 2 × 8 min (+ 4 min organizacije in odmora). Zunanji igralci: aktivna naloga, menjave na 4 min"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "9 min",
      "tekst": "Krog trupa (počasi) + iztek"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v gradnji proti visokemu pritisku · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-02-25",
    "dan": "čet",
    "enota": "Enota C",
    "naslov": "11v11, preventivna obramba 3+2 & prekinitve",
    "oznaka": "11v11 uigravanje",
    "obseg": "65 min (12' + 15' + 24' + 9' + 5' = 65') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + preventivno ogrevanje"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "15 min",
      "tekst": "Kratki COD štarti 5–10 m (4 ×, odmor 2–3 min), 10 min → postavitev preventivne obrambe 3+2 v hoji, 5 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "11v11 na VU: struktura napada 2-3-5 in zavarovanje 3+2 / 3+1, 2 × 7 min (+ 2 min odmora) → standardne situacije (koti + prosti streli), 8 min. 8 igralcev zunaj z aktivno nalogo, menjave na 3–4 min"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "9 min",
      "tekst": "Krog trupa in iztek, brez težke moči"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v 11v11 in na prekinitvah · PHV: glava ≤ 10 (pazi pri kotih) (samo na celotnem igrišču VU)"
     }
    ]
   },
   {
    "datum": "2027-02-27",
    "dan": "sob",
    "enota": "Enota D",
    "naslov": "Pripravljalna tekma #4 · preverjanje principov",
    "oznaka": "Tekma 2 × 40 min",
    "obseg": "A: 80 min igra (2×40') · B: 105–110 min skupaj (15–20' ogrevanje + 80' igra (2×40') + 10' iztek/sRPE = 105–110' skupaj (polčas potrdi po pravilih tekmovanja)) · RPE 8–9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Ogrevanje pred tekmo 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Tekma 2 × 40 min proti močnemu tekmecu"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: gradnja, vertikalni prehod, preventivna obramba 3+2 in prekinitve"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE — sobotna tekma je zadnja težka enota pred T8 testiranjem (Ned prost, Pon lahka 24 h aktivacija RPE 4)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "3 GK: 2 polčasa + rotacija · PHV: max 55 min"
     }
    ]
   }
  ]
 },
 {
  "id": "T8",
  "od": "2027-03-01",
  "do": "2027-03-07",
  "faza": "FAZA 2 — UIGRAVANJE EKIPE, PRINCIPI IGRE IN PRIPRAVA NA PRVENSTVO",
  "indeks": 70,
  "tema": "Kontrolni testi na sveže noge, polno taktično uigravanje in Generalka 6. 3.",
  "razmerje": "30 % vzdrževanje svežine / 70 % uigravanje 1-4-3-3",
  "poudarek": "Pon brez moči → Tor 2. 3. kontrolni testi → Čet uigravanje + prekinitve → Sob Generalka",
  "opomba": "Pon 1. 3. lahka 24 h aktivacija (RPE 4) · Tor 2. 3. testi (CMJ, 10/30 m, COD po postajah → 30-15 IFT) · Generalka Sob 6. 3.",
  "enote": [
   {
    "datum": "2027-03-01",
    "dan": "pon",
    "enota": "Enota A",
    "naslov": "Lahka 24-urna aktivacija pred testom (RPE 4)",
    "oznaka": "24 h aktivacija · RPE 4",
    "obseg": "55 min (15' + 10' + 18' + 8' + 4' = 55') · RPE 4",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15 min",
      "tekst": "Mobilnost kolkov + kopenhagenska opora (lahek) + Propriocepcija na penastem rolerju"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "10 min",
      "tekst": "BREZ MOČI, brez ponavljajočih šprintov, BREZ TEŽKIH MALIH IGER — le 3 × 10 m sproščeni teki (odmor 2 min); zadnja težka enota je bila sobotna tekma (48–72 h prej)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "18 min",
      "tekst": "Prehodni 6v3 rondo s komunikacijo (3 rondoji po 9–10, 15 × 15 m, lahek tehnični ritem) · 3 GK po eden v vsakem rondoju"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "8 min",
      "tekst": "Taktični video/tablica (6 načel igre) + zgodnji konec za popolno svežino pred torkovim testiranjem"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: lahek tehnični uvod z nogo · PHV: lahka 24-urna aktivacija za objektivno primerjavo s T1"
     }
    ]
   },
   {
    "datum": "2027-03-02",
    "dan": "tor",
    "enota": "Enota B",
    "naslov": "KONTROLNI CELOVITI TESTNI DAN (CMJ, 10/30 m, COD po postajah → 30-15 IFT)",
    "oznaka": "Celovit test · 90 min",
    "obseg": "90 min (12' + 49' + 24' + 0' + 5' = 90') · RPE 8–9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Standardizirano ogrevanje pred testom (enaka podlaga, obutev, oprema in protokol kot 12. 1.)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "49 min",
      "tekst": "3 postaje za skupine 10 / 10 / 11: 3 × 15 min + 2 menjavi po 2 min. CMJ: 3 skoki, velja najboljši · šprint 10/30 m: 2 teka, odmor vsaj 3 min · COD 5–10–5: 2 ponovitvi v vsako smer. Na vsaki postaji merilec in zapisovalec. Vsaka skupina na vseh testnih dneh začne na isti postaji (razpored v D2)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "4 min odmor in navodila + 20 min 30-15 IFT, vedno zadnji test. Vseh 31 igralcev hkrati na VU (proga 40 m, 1,5 m na igralca), 4 zapisovalci. VIFT se ne ocenjuje na pamet"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "0 min",
      "tekst": "BREZ moči in brez dodatne igre (48 h do Čet 4. 3.). Višina in masa: 15 min pred začetkom enote. Primerjava T1 (12. 1.) → T8 (2. 3.) po enoti, samo pri enakih pogojih"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min",
      "tekst": "Lahek iztek; sRPE 15–30 min po enoti · 3 GK opravijo identičen vrstni red testov · PHV: ponavljajoča standardizirana meritev višine (datum, merilec) za oceno rasti s strani usposobljene osebe"
     }
    ]
   },
   {
    "datum": "2027-03-04",
    "dan": "čet",
    "enota": "Enota C",
    "naslov": "Polno taktično uigravanje & prekinitve",
    "oznaka": "48 h po testu · uigravanje",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 6–7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + Skeniranje pred sprejemom in igra naprej"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Reakcijski šprinti 5–10 m (4 ×, odmor 2–3 min) — brez težke moči 48 h pred generalko"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "11v11 na VU: 1. del naš pritisk proti nasprotnikovi gradnji, 2. del struktura napada 2-3-5 in zavarovanje 3+1; 2 × 6 min + 2 min odmora + 4 min korekcij → prehod 2 min → standardne situacije – 2. različica, 8 min"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Kratek krog trupa + raztezanje + določitev ogrodja za generalko"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v 11v11 in na prekinitvah · PHV: glava ≤ 10 (samo na celotnem igrišču VU)"
     }
    ]
   },
   {
    "datum": "2027-03-06",
    "dan": "sob",
    "enota": "Enota D",
    "naslov": "GENERALKA PRED PRVENSTVOM",
    "oznaka": "Generalka 2 × 40 min",
    "obseg": "A: 80 min igra (2×40') · B: 105–110 min skupaj (15–20' ogrevanje + 80' igra (2×40') + 10' iztek/sRPE = 105–110' skupaj (polčas potrdi po pravilih tekmovanja)) · RPE 8–9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Polno tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Generalka 2 × 40 min (tekmovalna minutaža 55–65 min + kompenzacija za < 30 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3 v polni tekmovalni različici (gradnja, presing, prehodi, prekinitve)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + analiza za T9 (1. kolo prvenstva)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Prvi in drugi GK po polčas, tretji GK aktivna priprava · PHV: max 60 min"
     }
    ]
   }
  ]
 },
 {
  "id": "T9",
  "od": "2027-03-08",
  "do": "2027-03-13",
  "faza": "FAZA 2 — UIGRAVANJE EKIPE, PRINCIPI IGRE IN PRIPRAVA NA PRVENSTVO",
  "indeks": 64,
  "tema": "Tekmovalni taper za 1. kolo prvenstva (Sob 13. 3.): MD-4 / MD-3 / MD-1",
  "razmerje": "25 % svežina / 75 % uigravanje in priprava na 1. kolo",
  "poudarek": "Tekmovalna svežina (−25 % volumna) + reakcija + prekinitve",
  "opomba": "Tor 9. 3. MD-4 · Sre 10. 3. MD-3 · Pet 12. 3. MD-1 · Sob 13. 3. 1. kolo",
  "enote": [
   {
    "datum": "2027-03-09",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Spremembna hitrost, presing & moč (−25 %)",
    "oznaka": "MD-4 · 96 h do 1. kola",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + priprava: sprememba smeri (12 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "1v1 iz obrata v kanalu 10 × 20 m na mini gol (4 × 20 s, odmor 90 s) → eksplozivna moč, 4 vaje, 20 s hitro / 40 s odmora, 4 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Gradnja 4 + V proti 3: izhod na 2 mini gola na črti 30 m → 5v5 + 2 nevtralna: točka za podajo skozi linijo dveh (2 polji)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – vzdrževanje: enonožna moč in preventiva zadnje lože / primikalk (1 obhod, znižan volumen −25 %, zadnja moč 96 h pred tekmo)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v gradnji 4+GK vs 3 + 12 min reakcij · PHV: −20 % volumna, polna svežina"
     }
    ]
   },
   {
    "datum": "2027-03-10",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Taktični 1-4-3-3 na velikem prostoru",
    "oznaka": "MD-3 · 72 h do 1. kola",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo: podajalni vzorec teme tedna + priprava za vzdržljivost"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Usmerjena igra · Podaja na tretjega – kombinacija, ki napreduje (2 polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m))"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "8v8 + V na 3 cone: gradnja iz zadnje tretjine, gol po izhodu po tleh velja dvojno, 8 min → 10v10 na ¾ igrišča, 2 × 8 min (+ 4 min organizacije) (samo na celotnem igrišču VU)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Iztek, 2 posnetka iz generalke (1 dobro, 1 za popraviti) in sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v 8v8+V in 10v10 (komunikacija linije) · PHV: glava ≤ 10 (samo na celotnem igrišču VU)"
     }
    ]
   },
   {
    "datum": "2027-03-12",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Svežina, reakcija & prekinitve",
    "oznaka": "MD-1 · 24 h do 1. kola",
    "obseg": "55 min (12' + 12' + 20' + 7' + 4' = 55') · RPE 4–5",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Aktivacija B (skrajšana) + reakcijski šprinti 5–10 m – 1. serija (odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 5v2 / 6v3 na 2 dotika – hitrost igre → Reakcijski šprinti 5–10 m – 2. serija (po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "20 min",
      "tekst": "Koti v napadu (2 različici) + obramba kotov (cona + 2 človek-človek) + 7v7 na pol igrišča: sprožilci pritiska (nizka intenzivnost)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "7 min",
      "tekst": "Postava, naloge za tekmo in ekipni dogovor (3 ključi) — brez utrujanja"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: prekinitve + kratki odzivni streli · PHV: brez nordijskega upogiba (MD-1), skoki individualno"
     }
    ]
   },
   {
    "datum": "2027-03-13",
    "dan": "sob",
    "enota": "MD",
    "naslov": "1. KOLO PRVENSTVA",
    "oznaka": "1. kolo prvenstva",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5 (20 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok po tekmi (MD+0 za igralce < 30 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: uresničitev zimskega modela igre"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Ohlajanje + vpis sRPE vseh 28 + 3"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK + rezervni GK (kompenzacijski blok 10 min) · PHV: spremljanje utrujenosti Tekmovalni mikrocikel: Tor MD-4 · Sre MD-3 · Pet MD-1 · Sob MD (1.–14. kolo, okvirno, do uradnega razporeda) · razbremenitvena tedna P5 in P9 (−20 %) · 14. kolo Sob 12. 6. · delni zaključni profil Tor 15. 6. 2027"
     }
    ]
   }
  ]
 },
 {
  "id": "P1",
  "od": "2027-03-15",
  "do": "2027-03-21",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 76,
  "tema": "Gradnja iz zadnje tretjine proti visokemu pritisku",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "COD & 1v1 + 8v8 na 3 cone + vzdrževanje moči",
  "opomba": "Standardni pomladni ritem: Tor MD-4 · Sre MD-3 · Pet MD-1 · Sob MD",
  "enote": [
   {
    "datum": "2027-03-16",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Spremembna moč & izhod iz pritiska",
    "oznaka": "MD-4 · 72 h po tekmi",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + priprava: sprememba smeri + Preventiva Ahilove tetive (2 × 12)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "1v1 v kanalu: usmeri in odvzemi (brez drsnega starta) · 4 × 20 s / 90 s odmor"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Učni cikel 3/6 · 6 + vratar proti 3 – privabi in izberi rešitev → 5v5 + 2 nevtralna (2 polji za 28 + 3)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – osnovna moč, 4 vaje × 2 obhoda, 30 s dela / 30 s odmora (8 min) + nordijski upogib 2 × 4 — edini ta teden"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v 6+GK vs 3 + 15 min eksplozivnosti · PHV: −15 % volumna moči"
     }
    ]
   },
   {
    "datum": "2027-03-17",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Gradnja 10v10 proti visokemu pritisku",
    "oznaka": "MD-3 · Glavna taktična enota",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo: podajalni vzorec teme tedna"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Usmerjena igra · Sredina v treh conah – obrni se, odbij ali zavaruj"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "10v10 na ¾ igrišča: gradnja proti visokemu pritisku (2 × 12 min, menjava 8 igralcev na 6 min) (samo na celotnem igrišču VU)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Iztek + 2 video posnetka iz 1. kola + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK rotacija v 10v10 (igra z nogo pod pritiskom) · PHV: glava ≤ 10 (samo na celotnem igrišču VU)"
     }
    ]
   },
   {
    "datum": "2027-03-19",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija, prosti streli z boka & kompaktnost",
    "oznaka": "MD-1 · Svežina",
    "obseg": "55 min (12' + 12' + 20' + 7' + 4' = 55') · RPE 4–5",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Aktivacija B (skrajšana) + reakcijski šprinti 5–10 m – 1. serija (odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 5v2 / 6v3 na 2 dotika → Reakcijski šprinti 5–10 m – 2. serija (po 7–10 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "20 min",
      "tekst": "Prosti streli z boka (2 različici) + obramba prostih strelov + 7v7 + bočni jokerji (nizka intenzivnost) · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "7 min",
      "tekst": "Postava in 3 taktični ključi za 2. kolo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK na prostih strelih z boka · PHV: nizka obremenitev"
     }
    ]
   },
   {
    "datum": "2027-03-20",
    "dan": "sob",
    "enota": "MD",
    "naslov": "2. KOLO PRVENSTVA",
    "oznaka": "20. 3. A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10'",
    "obseg": "2. kolo prvenstva iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: mirna gradnja proti visokemu pritisku"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK + priprava rezerv · PHV: nadzor minutaže"
     }
    ]
   }
  ]
 },
 {
  "id": "P2",
  "od": "2027-03-22",
  "do": "2027-03-28",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 78,
  "tema": "Igra med linijami in sprejem v polprostorih (osmici 8/10)",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "Agilnost + 7v7 + 3 jokerji na 3 cone + enonožna moč",
  "opomba": "Poudarek na skeniranju in podaji med linijama",
  "enote": [
   {
    "datum": "2027-03-23",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Sprejem med linijama & moč",
    "oznaka": "MD-4",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + Skeniranje ob steni z barvnim signalom + obrat vezista"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Sprejem med linijama: podaja v noge → obrat ali odložitev tretjemu (4 postaje za 28 + 3)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "4v4 + 4 zunanji: menjava notranji ↔ zunanji (2 polji 25 × 20 m, 4 × 3 min / 90 s)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – osnovna moč, 4 vaje × 2 obhoda, 30 s dela / 30 s odmora (8 min) + nordijski upogib 2 × 4 + kopenhagenska opora"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: 15 min delo nog + podaje v polprostor · PHV: −15 % volumna"
     }
    ]
   },
   {
    "datum": "2027-03-24",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Napredovanje skozi igralca med linijami",
    "oznaka": "MD-3",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Potrpežljiva igra med linijami — taktično ogrevanje"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "7v7 + 3 jokerji na 3 cone: napredovanje skozi igralca med linijami, po izgubi 5 s pritiska (2 × 8 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "2v1 + zaključek iz sprejema med linijama, 2 gola z vratarjem → 10v10 na ¾ igrišča (samo na celotnem igrišču VU)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Iztek + analiza 2 posnetkov + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK na 2 golih (hiter izhod po podaji med linijama) · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-03-26",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija, hitro preigravanje & koti",
    "oznaka": "MD-1",
    "obseg": "55 min (12' + 12' + 20' + 7' + 4' = 55') · RPE 4–5",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Aktivacija B + reakcijski šprinti 5–10 m – 1. serija (2 ×, odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 5v2 / 6v3 na 2 dotika – hitrost igre → reakcijski šprinti 5–10 m – 2. serija (2 ×, po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "20 min",
      "tekst": "8v8 na pol igrišča: hitro preigravanje proti srednjemu bloku + Koti v obrambi + izhod v protinapad"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "7 min",
      "tekst": "Postava in ekipni dogovor"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: koti v obrambi + hiter izmet v protinapad · PHV: svežina"
     }
    ]
   },
   {
    "datum": "2027-03-27",
    "dan": "sob",
    "enota": "MD",
    "naslov": "3. KOLO PRVENSTVA",
    "oznaka": "3. kolo prvenstva",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: sprejem osmic v polprostorih"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK · PHV: sRPE, počutje, bolečine in pomožni ACWR"
     }
    ]
   }
  ]
 },
 {
  "id": "P3",
  "od": "2027-03-29",
  "do": "2027-04-04",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 82,
  "tema": "Visoki presing, trojka na trojko in 5-sekundni protipritisk",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "Ponavljajoči protipritisk 6 s + pritisk 6 proti 8 +V",
  "opomba": "Visok tekmovalni ritem — pazi na 48–72 h obnovo po MD-3",
  "enote": [
   {
    "datum": "2027-03-30",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Protipritisk & dvoboji 1v1",
    "oznaka": "MD-4",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + priprava: sprememba smeri + preventivno ogrevanje"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "▶ Protipritisk: Igra 4(+2) v 4 – reakcija po izgubi žoge (2 polji 22 × 18 m, 4 × 3 min / 90 s)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Cona presinga, cona blokade in sprožilec »podaja nazaj« (2 polji)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – repetitivna moč, 4 vaje × 2 obhoda, 10–15 ponovitev v srednjem tempu, 30 s / 30 s (8 min) + nordijski upogib 2 × 4"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: Vratar – anaerobna agilnost (15 min) + igra z nogo · PHV: −15 % volumna"
     }
    ]
   },
   {
    "datum": "2027-03-31",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Pritisk 6 proti 8 + vratar & 10v10",
    "oznaka": "MD-3",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Rondo 6v3 s komunikacijo"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Podtema 2: pritisk 6 proti 8 + vratar – trojka na trojko, skok 8 in kritje 6"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Osvoji in zaključi: pritisk 4v4 → protinapad 4v3 na velik gol (2 polji za 28 + 3)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Iztek + 2 video posnetka + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v 6 vs 8+GK in 4v3 na velik gol · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-04-02",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija, kompaktnost & prosti streli od daleč",
    "oznaka": "MD-1",
    "obseg": "55 min (12' + 12' + 20' + 7' + 4' = 55') · RPE 4–5",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Aktivacija B + reakcijski šprinti 5–10 m – 1. serija (2 ×, odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 5v2 na 2 dotika → reakcijski šprinti 5–10 m – 2. serija (2 ×, po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "20 min",
      "tekst": "8v8 na pol igrišča: kompaktnost proti nasprotnikovi gradnji + Prosti streli od daleč + auti blizu kazenskega"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "7 min",
      "tekst": "Postava in 3 ključi za 4. kolo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: prosti streli od daleč + živi zid · PHV: svežina"
     }
    ]
   },
   {
    "datum": "2027-04-03",
    "dan": "sob",
    "enota": "MD",
    "naslov": "4. KOLO PRVENSTVA",
    "oznaka": "4. kolo prvenstva",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: skok osmice in 5 s protipritisk"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK · PHV: sRPE, počutje, bolečine in pomožni ACWR"
     }
    ]
   }
  ]
 },
 {
  "id": "P4",
  "od": "2027-04-05",
  "do": "2027-04-11",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 80,
  "tema": "Prehodi po osvojeni žogi in valovi v globino",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "Tek za hrbet 1v1 + valovi 5 proti 3 + 1 + V + hitrost",
  "opomba": "Priprava na P5 spomladansko razbremenitev",
  "enote": [
   {
    "datum": "2027-04-06",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Tek za hrbet 1v1 & prehodi 4v4 → 4v3",
    "oznaka": "MD-4",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + Preventiva Ahilove tetive (2 × 12)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Tek za hrbet z dvobojem 1v1 (4 × 20 m, odmor 2–3 min na sveže noge)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Prehod 4v4 → 4v3: prva podaja ven in 3 teki v prostor (2 polji za 28 + 3)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – eksplozivna moč, 4 vaje × 2 obhoda, 20 s hitro / 40 s odmora (8 min), izvedi pred taktičnim blokom + nordijski upogib 2 × 5 na koncu enote"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: branjenje 1v1 po teku za hrbet · PHV: −15 % volumna"
     }
    ]
   },
   {
    "datum": "2027-04-07",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Valovi v globino z linijo prepovedanega položaja",
    "oznaka": "MD-3",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Rotacijske kombinacije podaj s prehitevanjem tretjega igralca"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Valovi v globino: 5 proti 3 + 1 + vratar z linijo prepovedanega položaja (2 postaji)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Igra 7v7: končna cona – pravočasen vtek in tretji igralec (2 polji 30 × 28 m na 65 × 30 m (večji prostor samo na celotnem igrišču VU))"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Iztek + 2 video posnetka + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: branje globinskih žog in čiščenje prostora · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-04-09",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija, koti A–C & sprožilci pritiska",
    "oznaka": "MD-1",
    "obseg": "55 min (12' + 12' + 20' + 7' + 4' = 55') · RPE 4–5",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Aktivacija B + reakcijski šprinti 5–10 m – 1. serija (2 ×, odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 5v2 / 6v3 na 2 dotika → reakcijski šprinti 5–10 m – 2. serija (2 ×, po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "20 min",
      "tekst": "Koti v napadu: 3 različice (prva vratnica, druga vratnica, kratko) + 7v7 z vratarjema (nizka intenzivnost) · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "7 min",
      "tekst": "Postava in 3 ključi za 5. kolo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: koti na 1. in 2. vratnico · PHV: svežina"
     }
    ]
   },
   {
    "datum": "2027-04-10",
    "dan": "sob",
    "enota": "MD",
    "naslov": "5. KOLO PRVENSTVA",
    "oznaka": "5. kolo prvenstva",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: hitra prva podaja ven in 3 teki v globino"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK · PHV: priprava na P5 razbremenitev"
     }
    ]
   }
  ]
 },
 {
  "id": "P5",
  "od": "2027-04-12",
  "do": "2027-04-18",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 62,
  "tema": "SPOMLADANSKI RAZBREMENITVENI TEDEN (−20 %): svežina in zaključki",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "Znižan volumen, kratka hitrost + tehnični zaključki + moč −25 %",
  "opomba": "Prvi spomladanski razbremenitev (ACWR samo kot opisni podatek)",
  "enote": [
   {
    "datum": "2027-04-13",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Svežina, finta 1v1 & skrajšana moč",
    "oznaka": "Razbremenitev −20 %",
    "obseg": "65 min (12' + 15' + 24' + 9' + 5' = 65') · RPE 6",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Mobilnost kolkov + kopenhagenska opora (6 min) + Propriocepcija na rolerju"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "15 min",
      "tekst": "Finta in 1v1 v kanalu na 2 mala vrata (samo 3 × 20 s, odmor 2 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "krog podaj – podaj-vrni in podaja v ciljna vrata → 4v4 na 4 mala vrata (nizki volumen) · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "9 min",
      "tekst": "Moč – osnovna, 3 vaje × 2 obhoda, 30 s / 30 s (6 min, brez nordijskega upogiba)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: lahka tehnika lovljenja in igra z nogo · PHV: polna obnova"
     }
    ]
   },
   {
    "datum": "2027-04-14",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Zaključki po kombinacijah & 8v8",
    "oznaka": "MD-3 (skrajšan)",
    "obseg": "65 min (12' + 15' + 24' + 9' + 5' = 65') · RPE 6–7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Skeniranje pred sprejemom"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "15 min",
      "tekst": "Zaključek po kombinaciji: stena, prvi dotik in odbitek (2 postaji za 28 + 3)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "8v8 + 6v6 vzporedno — 2 × 9 min v čistem ritmu · VU, dve ločeni polji: 8v8 z 2 GK (16 igralcev) + 6v6 z 1 GK proti 2 malima goloma (12 igralcev); menjava polj po 1. polčasu"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "9 min",
      "tekst": "Iztek + 2 video posnetka + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK na zaključkih (menjava na 5 žog) · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-04-16",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija & ponovitev kotov A–C",
    "oznaka": "MD-1 · Svežina",
    "obseg": "50 min (10' + 12' + 18' + 6' + 4' = 50') · RPE 4",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "10 min",
      "tekst": "Aktivacija B + reakcijski šprinti 5–10 m – 1. serija (2 ×, odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 5v2 na 2 dotika → reakcijski šprinti 5–10 m – 2. serija (2 ×, po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "18 min",
      "tekst": "Prekinitve: ponovitev kotov A–C v napadu in kombinirane obrambe + lahek 7v7 · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "6 min",
      "tekst": "Postava in dogovor za 6. kolo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: prekinitve + odzivni streli · PHV: sveže noge"
     }
    ]
   },
   {
    "datum": "2027-04-17",
    "dan": "sob",
    "enota": "MD",
    "naslov": "6. KOLO PRVENSTVA",
    "oznaka": "6. kolo prvenstva",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: svežina in mirnost v zaključku"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK · PHV: optimalna svežina"
     }
    ]
   }
  ]
 },
 {
  "id": "P6",
  "od": "2027-04-19",
  "do": "2027-04-25",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 78,
  "tema": "Menjava strani, širina kril in nizki predložki",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "Hitrost in koordinacija pod koti + 4v4 + 4 bočni + moč",
  "opomba": "Vrnitev na polni tekmovalni ritem po P5 razbremenitvi",
  "enote": [
   {
    "datum": "2027-04-20",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Šprinti pod koti & menjava strani",
    "oznaka": "MD-4",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + preventivno ogrevanje"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Hitrost in koordinacija gibanja nog s šprintom pod različnimi koti (odmor 2–3 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "4v4 + 4 bočni na 2 gola z vratarjema: gol iz prve velja 2 (2 igrišči za 28 + 3)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – osnovna moč, 4 vaje × 2 obhoda, 30 s dela / 30 s odmora (8 min) + nordijski upogib 2 × 4"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v 4v4+4 bočni (zapiranje bližnje vratnice) · PHV: −15 % volumna"
     }
    ]
   },
   {
    "datum": "2027-04-21",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Kombinirane akcije, predložki & 10v10",
    "oznaka": "MD-3",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Vodenje, podaja na bok, predložek in zaključek"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Kombinirane akcije: menjava strani, predložek in zaključek (2 vzporedni polovici)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "10v10 na ¾ igrišča: gol po menjavi strani in nizkem predložku velja dvojno (samo na celotnem igrišču VU)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Iztek + 2 video posnetka + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: nizki predložki in pobiranje pred 1. vratnico · PHV: glava ≤ 10 (poudarek na nizkih predložkih!)"
     }
    ]
   },
   {
    "datum": "2027-04-23",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija, bočni jokerji & prosti streli",
    "oznaka": "MD-1",
    "obseg": "55 min (12' + 12' + 20' + 7' + 4' = 55') · RPE 4–5",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Aktivacija B + reakcijski šprinti 5–10 m – 1. serija (2 ×, odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 6v3 na 2 dotika → reakcijski šprinti 5–10 m – 2. serija (2 ×, po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "20 min",
      "tekst": "7v7 + bočni jokerji (nizka intenzivnost) + Prosti streli z boka (2 različici) · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "7 min",
      "tekst": "Postava in 3 ključi za 7. kolo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK na prostih strelih z boka · PHV: svežina"
     }
    ]
   },
   {
    "datum": "2027-04-24",
    "dan": "sob",
    "enota": "MD",
    "naslov": "7. KOLO PRVENSTVA",
    "oznaka": "24. 4. A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10'",
    "obseg": "7. kolo prvenstva iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: hitra menjava strani in napad na kazenski prostor"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK · PHV: sRPE, počutje, bolečine in pomožni ACWR"
     }
    ]
   }
  ]
 },
 {
  "id": "P7",
  "od": "2027-04-26",
  "do": "2027-05-02",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 80,
  "tema": "Vezna trojka v fazi branjenja in zapiranje sredine",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "5v5 + 4 nevtralni + vezna trojka (V + 4 + 3 proti 7) + moč",
  "opomba": "Praznični teden (27. 4. / 1. 5.) — prilagodi uro, ohrani MD-4/MD-3/MD-1",
  "enote": [
   {
    "datum": "2027-04-27",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Zapiranje sredine & enonožna moč",
    "oznaka": "MD-4",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + priprava: sprememba smeri + Preventiva Ahilove tetive"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "2v2 + 2 podajalca (intenzivni dvoboji, 4 × 90 s / 90 s odmor)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "5v5 + 4 nevtralni: zapiranje sredine v skupini (2 polji 30 × 24 m za 28 + 3)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – repetitivna moč, 4 vaje × 2 obhoda, 10–15 ponovitev v srednjem tempu, 30 s / 30 s (8 min) + nordijski upogib 2 × 4 + kopenhagenska opora"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: 15 min eksplozivnost + vodenje obrambe · PHV: −15 % volumna"
     }
    ]
   },
   {
    "datum": "2027-04-28",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Vezna trojka v branjenju (V + 4 + 3 proti 7)",
    "oznaka": "MD-3",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Šestkotni rondo 6+3"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Vezna trojka v fazi branjenja: vratar + 4 + 3 proti 7 (pol igrišča, 2 skupini v rotaciji)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Podtema 2: pritisk 6 proti 8 + vratar – 6 se spusti med centralna branilca · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Iztek + 2 video posnetka + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v V+4+3 vs 7 (vodenje zamika) · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-04-30",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija, kompaktnost & standardne situacije",
    "oznaka": "MD-1",
    "obseg": "55 min (12' + 12' + 20' + 7' + 4' = 55') · RPE 4–5",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Aktivacija B + reakcijski šprinti 5–10 m – 1. serija (2 ×, odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 5v2 na 2 dotika → reakcijski šprinti 5–10 m – 2. serija (2 ×, po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "20 min",
      "tekst": "8v8 na pol igrišča: kompaktnost proti gradnji + Standardne situacije – ponovitev in prosti udarci v obrambi"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "7 min",
      "tekst": "Postava in 3 ključi za 8. kolo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: prosti udarci v obrambi · PHV: svežina"
     }
    ]
   },
   {
    "datum": "2027-05-01",
    "dan": "sob",
    "enota": "MD",
    "naslov": "8. KOLO PRVENSTVA",
    "oznaka": "8. kolo prvenstva",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: kompaktna vezna trojka in zapiranje sredine"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK · PHV: nadzor utrujenosti"
     }
    ]
   }
  ]
 },
 {
  "id": "P8",
  "od": "2027-05-03",
  "do": "2027-05-09",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 84,
  "tema": "Intenzivni dvoboji 1v1, osvoji-in-zaključi in moč hitrosti",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "Ponavljajoči šprinti z zaključkom + 4v4 → 4v2 + moč",
  "opomba": "Zadnji močnejši teden pred P9 majsko razbremenitvijo",
  "enote": [
   {
    "datum": "2027-05-04",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Dvoboji 1v1 & šprinti z zaključkom",
    "oznaka": "MD-4",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + Telesna finta 1v1 na dvoja vrata – živi dvoboj"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Ponavljajoči šprinti z zaključkom (1 × 6, odmor 2–3 min med ponovitvami — polna kakovost)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "1v1 v kanalu: pokrivanje, usmerjanje in odvzem (drsni start na koncu) → 4v4 na 4 mala vrata · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – eksplozivna moč, 4 vaje × 2 obhoda, 20 s hitro / 40 s odmora (8 min), izvedi pred taktičnim blokom + nordijski upogib 2 × 5 na koncu enote — zadnji polni pred P9"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK na šprintih z zaključkom (1v1 branjenje) · PHV: 4 šprinti namesto 6"
     }
    ]
   },
   {
    "datum": "2027-05-05",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Osvoji in zaključi (4v4 → 4v2) & 9v9",
    "oznaka": "MD-3",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Dvojni podaj-vrni in strel v vaji hitrosti in agilnosti"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Osvoji in zaključi: 4v4 v coni pritiska → napad 4v2 na velik gol (2 polji za 28 + 3)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Igra 9v9 + 2 vratarja – 3 ekipe, dvojni gol (visok ritem, 3 × 7 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Iztek + 2 video posnetka + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: branjenje 4v2 in 9v9 · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-05-07",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija, koti v napadu & nizki 7v7",
    "oznaka": "MD-1",
    "obseg": "55 min (12' + 12' + 20' + 7' + 4' = 55') · RPE 4–5",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Aktivacija B + reakcijski šprinti 5–10 m – 1. serija (2 ×, odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 5v2 na 2 dotika → reakcijski šprinti 5–10 m – 2. serija (2 ×, po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "20 min",
      "tekst": "Koti v napadu: 3 različice – ponovitev + 7v7 na pol igrišča: sprožilci pritiska (nizko)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "7 min",
      "tekst": "Postava in 3 ključi za 9. kolo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: koti in kratki odzivi · PHV: svežina"
     }
    ]
   },
   {
    "datum": "2027-05-08",
    "dan": "sob",
    "enota": "MD",
    "naslov": "9. KOLO PRVENSTVA",
    "oznaka": "9. kolo prvenstva",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: agresivni dvoboji in hitri zaključki"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK · PHV: priprava na P9 razbremenitev"
     }
    ]
   }
  ]
 },
 {
  "id": "P9",
  "od": "2027-05-10",
  "do": "2027-05-16",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 60,
  "tema": "MAJSKI RAZBREMENITVENI TEDEN (−20 %): posest, užitek in obnova",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "Znižan volumen, rondoji, zaključki izven kazenskega, moč −25 %",
  "opomba": "Drugi spomladanski razbremenitev pred zaključno četrtino P10–P13",
  "enote": [
   {
    "datum": "2027-05-11",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Tehnična svežina & kratka moč",
    "oznaka": "Razbremenitev −20 %",
    "obseg": "65 min (12' + 15' + 24' + 9' + 5' = 65') · RPE 5–6",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Mobilnost kolkov + kopenhagenska opora + Preventiva Ahilove tetive (2 × 12)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "15 min",
      "tekst": "Agilnost, podaj-vrni in strel izven kazenskega prostora (lahek, kakovosten ritem)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "Turnir 4v4 na 4 mala vrata – gol po finti dvojno (uvod v finto 8 min + 3 × 4 min / 2 min odmor) · 3 igrišča 25 × 18 m, 7 ekip po 4: 3 tekme hkrati, 1 ekipa aktivno počiva"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "9 min",
      "tekst": "Moč – osnovna, 3 vaje × 2 obhoda, 30 s / 30 s (6 min, brez nordijskega upogiba)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: branjenje strelov z razdalje · PHV: popolna regeneracija"
     }
    ]
   },
   {
    "datum": "2027-05-12",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Tekoča posest & igra 7v7",
    "oznaka": "MD-3 (skrajšan)",
    "obseg": "65 min (12' + 15' + 24' + 9' + 5' = 65') · RPE 6–7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Igra z enim dotikom v krožnem ogrevanju"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "15 min",
      "tekst": "Posest 6v6 + 2 jokerja na vsakem od 2 polj 30 × 28 m (2 × 6 min / 2 min odmor)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "Igra 8v8 + 6v6 vzporedno: gol po tretjem igralcu = 2 · VU, dve ločeni polji: 8v8 z 2 GK (16 igralcev) + 6v6 z 1 GK proti 2 malima goloma (12 igralcev); menjava polj po 1. polčasu"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "9 min",
      "tekst": "Iztek + 2 video posnetka + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: mirna distribucija v 8v8/6v6 · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-05-14",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija & koti v obrambi",
    "oznaka": "MD-1 · Svežina",
    "obseg": "50 min (10' + 12' + 18' + 6' + 4' = 50') · RPE 4",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "10 min",
      "tekst": "Aktivacija B + reakcijski šprinti 5–10 m – 1. serija (2 ×, odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 5v2 na 2 dotika → reakcijski šprinti 5–10 m – 2. serija (2 ×, po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "18 min",
      "tekst": "Koti v obrambi + izhod v protinapad + lahek 7v7 · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "6 min",
      "tekst": "Postava in dogovor za 10. kolo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: koti v obrambi · PHV: svežina"
     }
    ]
   },
   {
    "datum": "2027-05-15",
    "dan": "sob",
    "enota": "MD",
    "naslov": "10. KOLO PRVENSTVA",
    "oznaka": "10. kolo prvenstva",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: sveža, kreativna igra v zaključni tretjini"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK · PHV: sveže noge"
     }
    ]
   }
  ]
 },
 {
  "id": "P10",
  "od": "2027-05-17",
  "do": "2027-05-23",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 78,
  "tema": "ZAKLJUČNA FAZA: podtema A1 ↔ D3 (gradnja proti presingu)",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "Hitrost z žogo + 7 + V proti 5 + moč",
  "opomba": "Vrhunska tekmovalna zrelost v 1-4-3-3",
  "enote": [
   {
    "datum": "2027-05-18",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Hitrost z žogo & podaje skozi linije",
    "oznaka": "MD-4",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + preventivno ogrevanje"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Vodenje, dolga podaja, podaj-vrni in strel (hitrost in agilnost, odmor 2 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Odločitve pri podajah za prebijanje linij glede na pritisk nasprotnika → 5v5 + vratarja na dveh poljih"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – osnovna moč, 4 vaje × 2 obhoda, 30 s dela / 30 s odmora (8 min) + nordijski upogib 2 × 4"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v 5v5 + dolge podaje · PHV: −15 % volumna"
     }
    ]
   },
   {
    "datum": "2027-05-19",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Podtema 1: gradnja 7 + V proti 5 (A1 ↔ D3)",
    "oznaka": "MD-3",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Usmerjena igra · Podaja na tretjega"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Podtema 1: gradnja 7 + vratar proti 5 – tema A1 ↔ protitema D3 (2 polji v rotaciji)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "10v10 na ¾ igrišča: preklop med gradnjo po tleh in napadom v globino (samo na celotnem igrišču VU)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Iztek + 2 video posnetka + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: vodilna vloga v A1 ↔ D3 · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-05-21",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija, prosti streli & 8v8 srednji blok",
    "oznaka": "MD-1",
    "obseg": "55 min (12' + 12' + 20' + 7' + 4' = 55') · RPE 4–5",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Aktivacija B + reakcijski šprinti 5–10 m – 1. serija (2 ×, odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 6v3 na 2 dotika → reakcijski šprinti 5–10 m – 2. serija (2 ×, po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "20 min",
      "tekst": "8v8 na pol igrišča: hitro preigravanje proti srednjemu bloku + Prosti streli z boka"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "7 min",
      "tekst": "Postava in 3 ključi za 11. kolo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: prosti streli · PHV: svežina"
     }
    ]
   },
   {
    "datum": "2027-05-22",
    "dan": "sob",
    "enota": "MD",
    "naslov": "11. KOLO PRVENSTVA",
    "oznaka": "11. kolo prvenstva",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: zrela izbira rešitve A1 ↔ D3"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK · PHV: sRPE, počutje, bolečine in pomožni ACWR"
     }
    ]
   }
  ]
 },
 {
  "id": "P11",
  "od": "2027-05-24",
  "do": "2027-05-30",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 76,
  "tema": "Pozicijska igra 6:6 (+2), hitri prehodi in zaključevanje",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "mala igra 3v3 + joker + pozicijska 6:6 (+2) + moč",
  "opomba": "Ohranjanje ostrine ob visokih majskih temperaturah (hidracija!)",
  "enote": [
   {
    "datum": "2027-05-25",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "mala igra 3v3 + joker & hitrost zaključevanja",
    "oznaka": "MD-4",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + priprava: sprememba smeri + Preventiva Ahilove tetive"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Povratna podaja, podaja na bok, predložek in zaključek (hitrost, odmor 2 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "mala igra 3v3 + joker na 4 mala vrata (4 polja 22 × 13 m na 65 × 30 m ali 22 × 16 m na VU/2, skici v D6; za vseh 28 + 3)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Moč – repetitivna moč, 4 vaje × 2 obhoda, 10–15 ponovitev v srednjem tempu, 30 s / 30 s (8 min) + nordijski upogib 2 × 4"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK na zaključkih po predložku · PHV: −15 % volumna, dodatni odmori za vodo"
     }
    ]
   },
   {
    "datum": "2027-05-26",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Pozicijska igra 6:6 (+2) & igra 1-4-3-3",
    "oznaka": "MD-3",
    "obseg": "75 min (12' + 18' + 28' + 12' + 5' = 75') · RPE 8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + 3:1 + povratna podaja in zaključek"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "18 min",
      "tekst": "Pozicijska igra 6:6 (+2) – posest in prehodi (2 × 14, 2 polji 30 × 28 m na 65 × 30 m (večji prostor samo na celotnem igrišču VU))"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "28 min",
      "tekst": "Igra 1-4-3-3 na 2 gola – kombinacije v igri (2 × 11 min) · (2 polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m), 2 × 14 + 3 GK rotacija na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "12 min",
      "tekst": "Iztek + 2 video posnetka + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v 1-4-3-3 na 2 gola · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-05-28",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija, koti & auti",
    "oznaka": "MD-1",
    "obseg": "55 min (12' + 12' + 20' + 7' + 4' = 55') · RPE 4–5",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Aktivacija B + reakcijski šprinti 5–10 m – 1. serija (2 ×, odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 5v2 na 2 dotika → reakcijski šprinti 5–10 m – 2. serija (2 ×, po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "20 min",
      "tekst": "Koti v napadu (2 različici) + Prosti streli od daleč + auti blizu kazenskega · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "7 min",
      "tekst": "Postava in 3 ključi za 12. kolo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: prekinitve · PHV: svežina"
     }
    ]
   },
   {
    "datum": "2027-05-29",
    "dan": "sob",
    "enota": "MD",
    "naslov": "12. KOLO PRVENSTVA",
    "oznaka": "12. kolo prvenstva",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: hitri prehodi in disciplina v fazi obrambe"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK · PHV: nadzor hidracije"
     }
    ]
   }
  ]
 },
 {
  "id": "P12",
  "od": "2027-05-31",
  "do": "2027-06-06",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 72,
  "tema": "Predzadnje kolo: stabilnost 1-4-3-3, zaključki in svežina",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "Hitri zaključki 1–2 dotika + 8v8 na 3 cone + vzdrževanje moči",
  "opomba": "Postopno spuščanje volumna pred zaključnim tednom P13",
  "enote": [
   {
    "datum": "2027-06-01",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Hitri zaključki 1–2 dotika & kratka moč",
    "oznaka": "MD-4",
    "obseg": "70 min (12' + 16' + 26' + 11' + 5' = 70') · RPE 7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje A + Mobilnost kolkov + kopenhagenska opora"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "16 min",
      "tekst": "Hitre spremembe smeri, dvojni podaj-vrni in strel (odmor 2 min)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "26 min",
      "tekst": "Mala igra visoke intenzivnosti s hitrimi zaključki 1–2 dotika (2 polji za 28 + 3)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "11 min",
      "tekst": "Moč – osnovna, 4 vaje × 2 obhoda, 30 s / 30 s (8 min, zadnji močnostni blok sezone, brez nordijskega upogiba)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: refleksni streli iz bližine · PHV: −20 % volumna"
     }
    ]
   },
   {
    "datum": "2027-06-02",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "8v8 + V na 3 cone & 11v11 brez prekinitev",
    "oznaka": "MD-3",
    "obseg": "70 min (12' + 16' + 26' + 11' + 5' = 70') · RPE 7–8",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Rondo 6v3 s komunikacijo"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "16 min",
      "tekst": "8v8 + V na 3 cone: gradnja iz zadnje tretjine, gol po izhodu po tleh velja dvojno"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "26 min",
      "tekst": "11v11 brez prekinitev, 2 × 8 min (tekoč tekmovalni ritem) (samo na celotnem igrišču VU)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "11 min",
      "tekst": "Iztek + 2 video posnetka + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK v 8v8+V in 11v11 · PHV: glava ≤ 10 (samo na celotnem igrišču VU)"
     }
    ]
   },
   {
    "datum": "2027-06-04",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Reakcija, standardne situacije & sproščena igra",
    "oznaka": "MD-1",
    "obseg": "50 min (10' + 12' + 18' + 6' + 4' = 50') · RPE 4",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "10 min",
      "tekst": "Aktivacija B + reakcijski šprinti 5–10 m – 1. serija (2 ×, odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo turnir 5v2 → reakcijski šprinti 5–10 m – 2. serija (2 ×, po 7–10 min odmora)"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "18 min",
      "tekst": "Prekinitve: ponovitev kotov A–C + 8v8 s prostimi dotiki – igralci izberejo pravilo (nizko) · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "6 min",
      "tekst": "Postava in dogovor za 13. kolo"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: prekinitve + sodelovanje v rondoju · PHV: popolna svežina"
     }
    ]
   },
   {
    "datum": "2027-06-05",
    "dan": "sob",
    "enota": "MD",
    "naslov": "13. KOLO PRVENSTVA",
    "oznaka": "13. kolo prvenstva",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "Prvenstvena tekma 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) + Kompenzacijski blok za < 30 min"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: predzadnja prvenstvena preizkušnja"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Tekmovalni GK · PHV: priprava na zaključni teden P13"
     }
    ]
   }
  ]
 },
 {
  "id": "P13",
  "od": "2027-06-07",
  "do": "2027-06-15",
  "faza": "POMLADNI TEKMOVALNI DEL (datumi kol okvirni)",
  "indeks": 56,
  "tema": "14. KOLO (ZADNJE KOLO Sob 12. 6.) & ZAKLJUČNE MERITVE PO SEZONI (Tor 15. 6.)",
  "razmerje": "25–30 % vzdrževanje / 70–75 % tekmovalno uigravanje",
  "poudarek": "Svež tekmovalni teden za 14. kolo (brez testov pred tekmo) → končne meritve 72 h po tekmi (Tor 15. 6.)",
  "opomba": "14. kolo Sob 12. 6. (okvirno, do uradnega razporeda) · Končne meritve prestavljene na Tor 15. 6. (72 h po tekmi)",
  "enote": [
   {
    "datum": "2027-06-08",
    "dan": "tor",
    "enota": "MD-4",
    "naslov": "Lahka tehnična aktivacija & zabavni turnir 4v4 (brez testov pred tekmo)",
    "oznaka": "MD-4 · svežina za 14. kolo",
    "obseg": "65 min (12' + 15' + 24' + 9' + 5' = 65') · RPE 5–6",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje pred tekmo 2/5: dinamične vaje, mobilnost in aktivacija z žogo"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "15 min",
      "tekst": "Kratki igrivi reakcijski štarti 5–10 m (4 ×, odmor 2–3 min) — BREZ maksimalnih testov 4 dni pred zadnjim kolom!"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "24 min",
      "tekst": "Zabavni turnir 4v4 (3 igrišča 25 × 18 m, 7 ekip po 4: 3 tekme hkrati, 1 ekipa aktivno počiva na postaji zaključevanja z GK; tekme po 4 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "9 min",
      "tekst": "Brez težke moči — sproščeno raztezanje in vpis sRPE za popolno svežino v zadnjem tekmovalnem tednu"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK rotirajo v turnirju 4v4 in tekmovanju zaključevanja · PHV: polna svežina pred 14. kolom"
     }
    ]
   },
   {
    "datum": "2027-06-09",
    "dan": "sre",
    "enota": "MD-3",
    "naslov": "Zaključni klubski turnir 7v7 (1-3-2-1)",
    "oznaka": "Ekipni duh · 28 + 3",
    "obseg": "70 min (12' + 16' + 26' + 11' + 5' = 70') · RPE 6–7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Ogrevanje B z žogo + Rondo turnir 5v2"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "16 min",
      "tekst": "Zaključna igra – skupinski del turnirja 7v7 (1-3-2-1), 4 ekipe po 7 na 2 igriščih"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "26 min",
      "tekst": "Finale in tekma za 3. mesto 7v7 (1-3-2-1) – razpored vseh 28 + 3 · (2 polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m), 2 × 14 + 3 GK rotacija na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "11 min",
      "tekst": "Iztek + sRPE"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK rotirajo po vseh 4 ekipah · PHV: glava ≤ 10"
     }
    ]
   },
   {
    "datum": "2027-06-11",
    "dan": "pet",
    "enota": "MD-1",
    "naslov": "Lahka aktivacija & priprava na 14. kolo (zadnje kolo)",
    "oznaka": "MD-1 · 14. kolo",
    "obseg": "50 min (10' + 12' + 18' + 6' + 4' = 50') · RPE 4",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "10 min",
      "tekst": "Aktivacija B (skrajšana) + 3 × 10 m sproščeni reakcijski šprinti (odmor 2–3 min)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "12 min",
      "tekst": "Rondo 5v2 na 2 dotika + sproščeni zaključki"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "18 min",
      "tekst": "Kratka ponovitev kotov in prostih strelov + 7v7 (nizka intenzivnost) · Org. 28 + 3: 2 vzporedni polji 30 × 28 m (max 32,5 × 30 m na 65 × 30 m) (2 × 14, rotacija 3 GK na 5 min)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "6 min",
      "tekst": "Postava in dogovor za 14. kolo (zadnje kolo prvenstva)"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "4 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK: kratki odzivni streli · PHV: polna svežina"
     }
    ]
   },
   {
    "datum": "2027-06-12",
    "dan": "sob",
    "enota": "MD",
    "naslov": "14. KOLO PRVENSTVA (ZADNJE KOLO) & ZAKLJUČEK SEZONE",
    "oznaka": "14. kolo · 12. 6. 2027",
    "obseg": "A: 70' (2×35') / 80' (2×40') · B: 95–100' / 105–110' skupaj (15–20' ogrevanje + A: 70' (2×35') ali 80' (2×40') + 10' iztek/sRPE = B: 95–100' oz. 105–110' (preveri pravila tekmovanja)) · RPE 8–9",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "15–20 min",
      "tekst": "Tekmovalno ogrevanje 1/5–5/5"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "Tekma",
      "tekst": "14. kolo prvenstva (zadnja tekma sezone) 2 × 35 ali 2 × 40 min (po pravilih tekmovanja) — okvirni datum do objave uradnega razporeda"
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "Taktični fokus",
      "tekst": "1-4-3-3: zaključni prikaz celoletnega napredka"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "10 min",
      "tekst": "Zaključek sezone: razglasitev, 3 stavki sezone, sRPE in navodila za poletno vzdrževanje"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "Tekmovalno + sRPE",
      "tekst": "Vsi 3 GK del zaključnega dogodka · PHV: individualna poletna priporočila za rast"
     }
    ]
   },
   {
    "datum": "2027-06-15",
    "dan": "tor",
    "enota": "EVALVACIJA",
    "naslov": "DELNI ZAKLJUČNI PROFIL SEZONE 2027 (brez 30-15 IFT · 72 h po 14. kolu)",
    "oznaka": "Delni zaključni profil",
    "obseg": "85 min (12' + 50' + 10' + 8' + 5' = 85') · RPE 6–7",
    "bloki": [
     {
      "ime": "Uvod in preventiva",
      "cas": "12 min",
      "tekst": "Standardizirano ogrevanje pred meritvami (enaka obutev, podlaga in protokol kot 12. 1. in 2. 3.)"
     },
     {
      "ime": "Kondicija / tehnika",
      "cas": "50 min",
      "tekst": "Delni zaključni profil za 31 igralcev (4 skupine po 7–8, 4 postaje po 11 min + 3 menjave po 2 min): CMJ 3 skoki · šprint 10/30 m 2 teka (odmor vsaj 3 min) · COD 5–10–5 2 × v vsako smer · višina/masa. OPOZORILO: 30-15 IFT ni vključen, zato ta termin ni neposredno primerljiv s celotnim testnim sklopom 12. 1. in 2. 3."
     },
     {
      "ime": "Taktika 1-4-3-3",
      "cas": "10 min",
      "tekst": "Sproščena zaključna igra 7v7 / rondo 5v2 po meritvah (2 polji 30 × 28 m na 65 × 30 m, 2 × 14 + 3 GK, brez tekmovalnega pritiska)"
     },
     {
      "ime": "Moč ali zaključek",
      "cas": "8 min",
      "tekst": "Pregled delnega zaključnega profila (CMJ, 10/30 m, COD) in ponavljajočih meritev rasti + individualna poletna priporočila za vsakega igralca"
     },
     {
      "ime": "Vratarji, PHV in sRPE",
      "cas": "5 min zaključek/sRPE + vzporedno",
      "tekst": "3 GK opravijo identičen delni zaključni profil (CMJ → 10/30 m → COD) · PHV: ponavljajoča standardizirana meritev višine (oceno rasti opravi usposobljena oseba)"
     }
    ]
   }
  ]
 }
];
