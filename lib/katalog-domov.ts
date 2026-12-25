// Katalog modulov za domačo stran (4 področja + zavihki) in za hitro iskanje v artifaktu.
// Povezave so poti aplikacije; build artifakta jih pretvori v »datoteka.html#oznaka«.
export type PostavkaKataloga = { naslov: string; opis: string; href: string; kljucne: string };
export type PodrocjeKataloga = { id: string; naslov: string; ikona: string; opis: string; href: string; cipi: { naslov: string; href: string }[]; postavke: PostavkaKataloga[] };

export const KATALOG: PodrocjeKataloga[] = [
  {
    id: "treningi", naslov: "Treningi in sezona", ikona: "▦", opis: "Priprave T1–T9, pomlad P1–P13, december in urnik", href: "/treningi",
    cipi: [{ naslov: "Program priprav", href: "/priprave" }, { naslov: "Po dnevih", href: "/priprave#priprave-po-dnevih" }, { naslov: "Vsi treningi", href: "/treningi" }, { naslov: "Treningi T1–T9", href: "/treningi/2027-01-11" }, { naslov: "Pomlad P1–P13", href: "/treningi/2027-03-16" }, { naslov: "December", href: "/treningi/2026-12-04" }, { naslov: "Urnik", href: "/urnik" }],
    postavke: [
      { naslov: "Program priprav T1–T9", opis: "9 tednov do 13. 3.: faze, obremenitev, moč, hitrost, testi", href: "/priprave", kljucne: "program priprav priprave nacrt zimske faze osnovna specialna situacijska 30-15 testi tedni t1 t9" },
      { naslov: "Program priprav po dnevih", opis: "Vsak trening in tekma od 11. 1. do 13. 3.", href: "/priprave#priprave-po-dnevih", kljucne: "program po dnevih koledar dnevi razpored priprave datum" },
      { naslov: "Sestavi teden", opis: "Urnik → MD-oznake → treningi po periodizaciji", href: "/sestavi-teden", kljucne: "sestavi teden urnik mikrocikel md trening dan periodizacija predlog" },
      { naslov: "Zimske priprave", opis: "Vsi treningi T1–T9 po datumih (teden → dan → vaje) ali po namenu vaj", href: "/zimske-priprave", kljucne: "zimske priprave t1 t9 po datumih po namenu vaje treningi januar februar marec" },
      { naslov: "Tekmovalna sezona", opis: "Vsi treningi P1–P13 po datumih ali po namenu vaj", href: "/tekmovalna-sezona", kljucne: "tekmovalna sezona pomlad p1 p13 po datumih po namenu vaje treningi" },
      { naslov: "Master program 2027", opis: "22 tednov in 89 enot po datumih s 5 bloki, 6 načel 1-4-3-3, pravila, testi, sRPE in semafor", href: "/master-program", kljucne: "master program 2027 koledar po datumih enote bloki t1 t9 p1 p13 nacela pravila testni dan vift srpe semafor vratarji organizacija 65 x 30" },
      { naslov: "Revidiran program 2027", opis: "Priprave in pomlad po datumih: 4 enote na teden, naš trening ob vsakem datumu", href: "/revidiran-program", kljucne: "revidiran program 2027 koledar datumi periodizacija enote ponedeljek torek cetrtek sobota md-4 md-3 md-1 popravki 31 igralcev nadzor obremenitve srpe" },
      { naslov: "Banka vaj z opisom", opis: "26 vaj z diagrami: rondi, gradnja, pritisk, prehodi, zaključek, male igre, 1v1", href: "/vaje-po-periodizaciji#banka-vaj", kljucne: "banka vaj rondo sestkotnik gradnja vratar pritisk past sprozilec preventivna obramba prehod protinapad globinska podaja turnir 3v3 1v1 kotna vrata" },
      { naslov: "Vaje po periodizaciji", opis: "Vse vaje po stebrih, obdobjih in tednih", href: "/vaje-po-periodizaciji", kljucne: "vaje po periodizaciji kazalo stebri kondicija tehnika taktika vratarji md teden" },
      { naslov: "Svetovalec priprav", opis: "Teden + cilj → kaj narediti in najboljše vaje", href: "/priprave#svetovalec", kljucne: "svetovalec priporocilo cilj teden periodizacija forma 13.3" },
      { naslov: "Kondicija z žogo", opis: "15 vaj z diagrami in tedenski načrt T1–T9", href: "/priprave#priprave-kondicija-zoga", kljucne: "kondicija z zogo vzdrzljivost ssg rsa intervali vaje" },
      { naslov: "Kondicija brez žoge", opis: "Hitrost, moč, šprinti, preventiva – odmerki T1–T9", href: "/priprave#priprave-kondicija-brez-zoge", kljucne: "kondicija brez zoge hitrost pospesek moc pliometrija nordijski kopenhagenska preventiva sprinti test 5-10-5" },
      { naslov: "Kalkulator 30-15 IFT · sRPE · PHV", opis: "Razdalje 15/15, cone utripa, obremenitev tedna", href: "/priprave#priprave-kalkulator", kljucne: "kalkulator vift 30-15 ift cone utrip srpe phv razdalje" },
      { naslov: "Vsi treningi", opis: "Seznam vseh terminov in načrtov", href: "/treningi", kljucne: "treningi sezona termin seznam" },
      { naslov: "Treningi priprav T1–T9", opis: "Posamezni treningi od 11. 1. do 12. 3. 2027", href: "/treningi/2027-01-11", kljucne: "zima priprave t1 t2 t3 t4 t5 t6 t7 t8 t9" },
      { naslov: "Pomlad P1–P13", opis: "Spomladanski treningi do junija 2027", href: "/treningi/2027-03-16", kljucne: "pomlad p1 p13 sezona prvenstvo" },
      { naslov: "December in predloge", opis: "Decembrski treningi, predloge in programi", href: "/treningi/2026-12-04", kljucne: "december predloge program" },
      { naslov: "Urnik tedna", opis: "Tedenski razpored in obremenitve", href: "/urnik", kljucne: "urnik teden koledar razpored" },
      { naslov: "Moč, pliometrija in obnova", opis: "Struktura moči, kontakti, PHV in časi obnove", href: "/priprave#priprave-moc-obnova", kljucne: "moc pliometrija obnova regeneracija phv kontakti" },
      { naslov: "Periodizacija", opis: "MD-5 do MD-1 in pravila obnove", href: "/treningi/periodizacija", kljucne: "periodizacija md-4 md-3 md-2 md-1 obnova mikrocikel" },
      { naslov: "Program med odmorom", opis: "3-tedenski individualni program", href: "/priprave/odmor", kljucne: "odmor pocitnice moc doma individualni" },
      { naslov: "Nov trening", opis: "Sestavi nov trening iz vaj", href: "/nov-trening", kljucne: "nov trening sestavi kreator" },
    ],
  },
  {
    id: "vaje", naslov: "Vaje in metodika", ikona: "★", opis: "Model igre 1-4-3-3, 3D igrišče, Ball Mastery in viri", href: "/metodika",
    cipi: [{ naslov: "Metodika", href: "/metodika" }, { naslov: "Vaje v 3D", href: "#vaje-3d" }, { naslov: "Ball Mastery", href: "/ball-mastery" }, { naslov: "Baza vaj", href: "/razvojna-baza" }, { naslov: "Viri U-15", href: "/viri" }],
    postavke: [
      { naslov: "Igra in metodika", opis: "Temelji 1-4-3-3 in sklopi", href: "/metodika", kljucne: "metodika 1-4-3-3 sklopi principi" },
      { naslov: "Sodobni standardi in viri U-15", opis: "60 virov, 6 stebrov, 5 metodik", href: "/viri", kljucne: "viri standardi stebri metodike knjiznica" },
      { naslov: "Vaje v 3D", opis: "Interaktivno 3D igrišče z animacijami", href: "#vaje-3d", kljucne: "3d vaje animacije igrisce" },
      { naslov: "Ball Mastery", opis: "Animacije vseh sklopov A–H", href: "/ball-mastery", kljucne: "ball mastery tehnika podplat finte" },
      { naslov: "Baza vaj po pozicijah", opis: "Vaje za vsa igralna mesta", href: "/razvojna-baza", kljucne: "baza vaj pozicije vratar branilec vezist napadalec" },
      { naslov: "Model igre", opis: "Napad, obramba in prehodi", href: "/game-model", kljucne: "model igre faze napad obramba prehod" },
      { naslov: "Razvojni moduli", opis: "Učni cikli, rondoji, gradnja, pritisk", href: "/moduli", kljucne: "moduli rondo gradnja pritisk zakljucek" },
      { naslov: "Arhiv vaj", opis: "Knjižnica vseh preteklih vaj", href: "/treningi/arhiv", kljucne: "arhiv knjiznica vaj" },
      { naslov: "Dokumenti in PDF gradivo", opis: "PDF načrti, priročniki in videi", href: "/gradivo", kljucne: "gradivo pdf dokumenti prirocnik video" },
    ],
  },
  {
    id: "tekme", naslov: "Tekme in analiza", ikona: "◎", opis: "Rezultati, analiza tekme, video studio in diagnostika", href: "/tekme",
    cipi: [{ naslov: "Tekme", href: "/tekme" }, { naslov: "Analiza tekme", href: "/analiza-tekme" }, { naslov: "Video studio", href: "/video" }, { naslov: "Diagnostika", href: "/analiziraj" }],
    postavke: [
      { naslov: "Tekme in rezultati", opis: "Razpored, zapisniki in hitri zapis", href: "/tekme", kljucne: "tekme rezultati zimska liga zapisnik" },
      { naslov: "Analiza tekme", opis: "4 faze igre, diagnoza in prenos v trening", href: "/analiza-tekme", kljucne: "analiza tekme diagnoza ocena" },
      { naslov: "Video studio", opis: "Taktični posnetki in označevanje", href: "/video", kljucne: "video studio posnetki oznake" },
      { naslov: "Diagnostika problemov", opis: "Od težave na tekmi do vaje", href: "/analiziraj", kljucne: "diagnostika problemi analiza vzroki" },
    ],
  },
  {
    id: "ekipa", naslov: "Ekipa in obremenitev", ikona: "♟", opis: "sRPE, semafor obremenitve, razvoj igralcev in skupine", href: "/obremenitev",
    cipi: [{ naslov: "Obremenitev in sRPE", href: "/obremenitev" }, { naslov: "Razvoj (IDP)", href: "/razvoj" }, { naslov: "Ekipe", href: "/ekipe" }, { naslov: "Komunikacija", href: "/komunikacija" }],
    postavke: [
      { naslov: "Prisotnost in obremenitev", opis: "sRPE, ACWR semafor in kalkulator", href: "/obremenitev", kljucne: "obremenitev prisotnost rpe srpe acwr semafor" },
      { naslov: "Razvoj igralcev (IDP)", opis: "Profili, 90-dnevni načrti in analize", href: "/razvoj", kljucne: "razvoj igralci idp profili" },
      { naslov: "Ekipe", opis: "Razporeditev kadra 28 + 3 po skupinah", href: "/ekipe", kljucne: "ekipe skupine kader 28+3" },
      { naslov: "Individualizacija po testih", opis: "30-15 IFT, PHV in prilagoditve", href: "/priprave/individualizacija", kljucne: "individualizacija testi 30-15 phv" },
      { naslov: "Razvojne prioritete", opis: "Matrika blokov in ključni poudarki", href: "/prioritete", kljucne: "prioritete matrika bloki" },
      { naslov: "Komunikacija", opis: "Klici na igrišču, predloge in vprašanja", href: "/komunikacija", kljucne: "komunikacija klici starsi igralci" },
      { naslov: "AI pomočniki", opis: "Diagnostik, generator vaj in prompti", href: "/agenti", kljucne: "ai agenti pomocniki prompti generator" },
      { naslov: "Center kakovosti", opis: "Samodejna in ročna kontrola kakovosti", href: "/kakovost", kljucne: "kakovost kontrola standardi" },
    ],
  },
];
