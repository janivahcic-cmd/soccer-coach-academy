// Modul »Sodobni standardi in viri U-15«.
// Po trenerjevi odločitvi (24. 12. 2026) so imena virov, avtorjev in organizacij dovoljena SAMO v tem modulu;
// ostali moduli in treningi ostanejo brez imen virov. Povezave niso preverjene (oznaka na strani).
// Številke v stebrih in standardih so ciljne vrednosti, ki jih je določil trener – izhodišče izmerimo na tekmah.

export type Dostop = "Brezplačno" | "Freemium" | "Plačljivo";

export type Vir = { ime: string; url: string; dostop: Dostop; kategorija: string; opis: string };

export const KATEGORIJE_VIROV = [
  "Zveze in metodike",
  "Baze vaj in načrtovanje",
  "Taktika, pozicijska igra in De Zerbi",
  "Kondicija, PHV in preventiva",
  "Kognicija, skeniranje in psihologija",
  "Video, podatki in orodja",
  "Literatura in metodične šole",
] as const;

const k = KATEGORIJE_VIROV;

export const VIRI: Vir[] = [
  // Zveze in metodike
  { kategorija: k[0], ime: "FIFA Training Centre", dostop: "Brezplačno", url: "https://www.fifatrainingcentre.com/", opis: "Vaje, analize turnirjev in strokovni članki; dobro za ideje igralnih oblik in razvoj mladih." },
  { kategorija: k[0], ime: "UEFA Technical Reports", dostop: "Brezplačno", url: "https://www.uefatechnicalreports.com/", opis: "Tehnična poročila tekmovanj, tudi mladinskih – trendi v gradnji, pritisku in prehodih." },
  { kategorija: k[0], ime: "UEFA Academy", dostop: "Freemium", url: "https://uefaacademy.com/", opis: "Spletni tečaji in gradiva za trenerje in vodje akademij." },
  { kategorija: k[0], ime: "England Football Learning (FA, model 4 kotov)", dostop: "Brezplačno", url: "https://learn.englandfootball.com/", opis: "Model 4 kotov (tehnično, telesno, psihološko, socialno) – osnova za IDP in letne ocene." },
  { kategorija: k[0], ime: "DFB-Akademie", dostop: "Brezplačno", url: "https://www.dfb-akademie.de/", opis: "Strokovni prispevki in vaje nemške zveze; dobre igralne oblike za pritisk in prehode." },
  { kategorija: k[0], ime: "KNVB Rinus – baza treningov 1-4-3-3", dostop: "Brezplačno", url: "https://rinus.knvb.nl/", opis: "Baza vaj po nalogah v 1-4-3-3 – hiter vir za vaje po linijah in pozicijah." },
  { kategorija: k[0], ime: "ZNTS – Zveza nogometnih trenerjev Slovenije", dostop: "Brezplačno", url: "https://znts.si/", opis: "Seminarji, licenciranje in strokovna gradiva v slovenščini." },
  { kategorija: k[0], ime: "NZS – trenerska organizacija in metodika", dostop: "Brezplačno", url: "https://www.nzs.si/podrocja/trenerji/organizacija-znts/predstavitev-znts", opis: "Trenerska organizacija pri NZS – licence, izobraževanja, kontakti." },
  { kategorija: k[0], ime: "U.S. Soccer Learning Center", dostop: "Freemium", url: "https://learning.ussoccer.com/", opis: "Tečaji in gradiva za trenerje mladih; dober okvir za načrtovanje treninga po fazah igre." },
  { kategorija: k[0], ime: "Scottish FA Coaching", dostop: "Brezplačno", url: "https://www.scottishfa.co.uk/football-development/coaching/", opis: "Trenerski razvoj in gradiva škotske zveze." },
  { kategorija: k[0], ime: "Barça Innovation Hub", dostop: "Freemium", url: "https://barcainnovationhub.fcbarcelona.com/", opis: "Članki o pozicijski igri, mikrociklu, športni znanosti in razvoju mladih." },
  // Baze vaj in načrtovanje
  { kategorija: k[1], ime: "The Coaches' Voice Academy", dostop: "Plačljivo", url: "https://academy.coachesvoice.com/", opis: "Tečaji z vrhunskimi trenerji – razlaga idej igre in treninga." },
  { kategorija: k[1], ime: "The Coaching Manual", dostop: "Freemium", url: "https://www.thecoachingmanual.com/", opis: "Velika baza vaj z animacijami in načrtovalnikom treningov." },
  { kategorija: k[1], ime: "Modern Soccer Coach", dostop: "Freemium", url: "https://www.modernsoccercoach.com/", opis: "Vaje in članki o pozicijski igri in igralnih oblikah." },
  { kategorija: k[1], ime: "SoccerSpecific", dostop: "Plačljivo", url: "https://www.soccerspecific.com/", opis: "Video vaje in predavanja za trenerje mladih." },
  { kategorija: k[1], ime: "CoachBetter", dostop: "Freemium", url: "https://www.coachbetter.com/", opis: "Aplikacija za načrtovanje treningov, prisotnost in komunikacijo z ekipo." },
  { kategorija: k[1], ime: "Planet Training", dostop: "Freemium", url: "https://planet.training/", opis: "Risanje vaj in načrtovanje sezone." },
  { kategorija: k[1], ime: "XPS Network / Sideline Sports", dostop: "Plačljivo", url: "https://sidelinesports.com/", opis: "Profesionalno načrtovanje, baza vaj in spremljanje igralcev za klube." },
  { kategorija: k[1], ime: "Footy4Kids", dostop: "Brezplačno", url: "https://www.footy4kids.co.uk/", opis: "Preproste vaje in nasveti – bolj za mlajše selekcije in ogrevanja." },
  { kategorija: k[1], ime: "Soccer Coach Weekly", dostop: "Freemium", url: "https://www.soccercoachweekly.net/", opis: "Tedenske vaje in igralne oblike." },
  { kategorija: k[1], ime: "SoccerTutor", dostop: "Plačljivo", url: "https://www.soccertutor.com/", opis: "Knjige in vaje po taktičnih temah ter sistemih (tudi 1-4-3-3)." },
  // Taktika
  { kategorija: k[2], ime: "Spielverlagerung", dostop: "Brezplačno", url: "https://spielverlagerung.com/", opis: "Poglobljene taktične analize in teorija (pozicijska igra, pritisk, strukture)." },
  { kategorija: k[2], ime: "Total Football Analysis", dostop: "Freemium", url: "https://totalfootballanalysis.com/", opis: "Taktične analize tekem in trenerjev s skicami." },
  { kategorija: k[2], ime: "The Coaches' Voice – Masterclass", dostop: "Brezplačno", url: "https://www.coachesvoice.com/", opis: "Trenerji sami razložijo svoje ideje igre na tabli – dobro za video sestanke." },
  { kategorija: k[2], ime: "Breaking The Lines", dostop: "Brezplačno", url: "https://breakingthelines.com/", opis: "Taktične analize ekip in igralcev." },
  { kategorija: k[2], ime: "Between The Posts", dostop: "Freemium", url: "https://betweentheposts.net/", opis: "Analize ekip, trenerjev in taktičnih trendov." },
  { kategorija: k[2], ime: "Hudl StatsBomb", dostop: "Brezplačno", url: "https://statsbomb.com/", opis: "Članki in odprti podatki o igri – ideje za merila na naših tekmah." },
  { kategorija: k[2], ime: "FBref", dostop: "Brezplačno", url: "https://fbref.com/", opis: "Statistika tekem in igralcev – primerjava profilov pozicij." },
  { kategorija: k[2], ime: "The Athletic FC / Tifo (YouTube)", dostop: "Brezplačno", url: "https://www.youtube.com/@TheAthleticFC", opis: "Kratki razlagalni videi taktike – primerni tudi za igralce." },
  { kategorija: k[2], ime: "Piotr Foot (YouTube) – analize De Zerbija", dostop: "Brezplačno", url: "https://www.youtube.com/@PiotrFoot", opis: "Video analize gradnje in vabljenja pritiska." },
  { kategorija: k[2], ime: "Football Meta (YouTube)", dostop: "Brezplačno", url: "https://www.youtube.com/@FootballMeta", opis: "Razlage taktičnih konceptov z animacijami." },
  { kategorija: k[2], ime: "@fudbalobjasnjen (Instagram)", dostop: "Brezplačno", url: "https://www.instagram.com/fudbalobjasnjen/", opis: "Kratke taktične razlage v regionalnem jeziku." },
  // Kondicija
  { kategorija: k[3], ime: "30-15 IFT – Martin Buchheit", dostop: "Brezplačno", url: "https://30-15ift.com/", opis: "Protokol testa 30-15 IFT in izračun VIFT za intervalne cone (naši testi T1, T8)." },
  { kategorija: k[3], ime: "HIIT Science", dostop: "Freemium", url: "https://hiitscience.com/", opis: "Načrtovanje intervalnih treningov in igralnih oblik po ciljni obremenitvi." },
  { kategorija: k[3], ime: "FIFA – bio-banding in PHV (Sean Cumming)", dostop: "Brezplačno", url: "https://www.fifatrainingcentre.com/en/environment/science-explained/high-performance/talent-pathways/sean-cumming-on-bio-banding.php", opis: "Razvrščanje po biološki zrelosti in delo z igralci v hitri rasti." },
  { kategorija: k[3], ime: "FIFA Medical Network / FIFA 11+", dostop: "Brezplačno", url: "https://www.fifamedicalnetwork.com/", opis: "Preventivni program ogrevanja in medicinska gradiva." },
  { kategorija: k[3], ime: "Aspetar Sports Medicine Journal", dostop: "Brezplačno", url: "https://journal.aspetar.com/", opis: "Strokovni članki o preventivi, vrnitvi po poškodbi in obremenitvi." },
  { kategorija: k[3], ime: "Science for Sport", dostop: "Freemium", url: "https://www.scienceforsport.com/", opis: "Pregledni članki o moči, hitrosti, testih in obnovi." },
  { kategorija: k[3], ime: "Sportsmith", dostop: "Freemium", url: "https://www.sportsmith.co/", opis: "Članki in predavanja strokovnjakov za telesno pripravo." },
  { kategorija: k[3], ime: "British Journal of Sports Medicine (BJSM)", dostop: "Freemium", url: "https://bjsm.bmj.com/", opis: "Znanstvene raziskave o poškodbah, obremenitvi in preventivi." },
  // Kognicija
  { kategorija: k[4], ime: "Geir Jordet – skeniranje in pritisk", dostop: "Brezplačno", url: "https://www.geirjordet.com/", opis: "Raziskave skeniranja (pogled čez ramo pred sprejemom) in psihologije pritiska." },
  { kategorija: k[4], ime: "Be Your Best – VR skeniranje", dostop: "Freemium", url: "https://www.beyourbest.com/", opis: "Trening skeniranja in odločanja z navidezno resničnostjo." },
  { kategorija: k[4], ime: "Frans Bosch Systems", dostop: "Freemium", url: "https://www.fransbosch.systems/", opis: "Koordinacija, motorično učenje in tehnika teka." },
  { kategorija: k[4], ime: "BelievePerform", dostop: "Freemium", url: "https://believeperform.com/", opis: "Športna psihologija: samozavest, motivacija, rutine pred tekmo." },
  { kategorija: k[4], ime: "Youth Sport Trust", dostop: "Brezplačno", url: "https://www.youthsporttrust.org/", opis: "Šport mladih in dobro počutje otrok." },
  // Video
  { kategorija: k[5], ime: "Metrica Sports – Play", dostop: "Freemium", url: "https://www.metrica-sports.com/", opis: "Video analiza z risanjem na posnetku." },
  { kategorija: k[5], ime: "Kinovea – odprtokodna video analiza", dostop: "Brezplačno", url: "https://www.kinovea.org/", opis: "Brezplačen program za počasne posnetke, risanje in merjenje – dovolj za naš video studio." },
  { kategorija: k[5], ime: "LongoMatch", dostop: "Freemium", url: "https://longomatch.com/", opis: "Označevanje dogodkov na posnetku tekme." },
  { kategorija: k[5], ime: "TacticalPad", dostop: "Freemium", url: "https://www.tacticalpad.com/", opis: "Taktična tabla in risanje vaj." },
  { kategorija: k[5], ime: "KlipDraw", dostop: "Plačljivo", url: "https://www.klipdraw.com/", opis: "Risanje na video posnetkih za sestanke z ekipo." },
  { kategorija: k[5], ime: "Once Video Analyser", dostop: "Plačljivo", url: "https://once.sport/", opis: "Označevanje in analiza tekem." },
  { kategorija: k[5], ime: "Veo – AI kamera", dostop: "Plačljivo", url: "https://www.veo.co/", opis: "Samodejno snemanje tekem s pregledom akcij." },
  { kategorija: k[5], ime: "Hudl Wyscout", dostop: "Plačljivo", url: "https://www.hudl.com/products/wyscout", opis: "Profesionalna baza posnetkov in podatkov za skavting." },
  { kategorija: k[5], ime: "Nacsport", dostop: "Plačljivo", url: "https://www.nacsport.com/", opis: "Označevanje in video analiza tekem." },
  // Literatura
  { kategorija: k[6], ime: "Strukturirani mikrocikel MD-5 do MD+1 (Barça)", dostop: "Brezplačno", url: "https://barcainnovationhub.fcbarcelona.com/blog/microcycles-in-football-weekly-structure-from-md-5-to-md1/", opis: "Članek o tedenski strukturi od MD-5 do MD+1." },
  { kategorija: k[6], ime: "Taktična periodizacija – vodnik", dostop: "Brezplačno", url: "https://bcoach.app/en/tactical-periodization-in-football-2026-full-guide/", opis: "Pregled morfocikla in tedenske alternacije obremenitev." },
  { kategorija: k[6], ime: "Perception & Action – CLA (Rob Gray)", dostop: "Brezplačno", url: "https://perceptionaction.com/", opis: "Podkast in članki o pristopu z omejitvami in učenju odločanja." },
  { kategorija: k[6], ime: "World Football Academy – Raymond Verheijen", dostop: "Freemium", url: "https://worldfootballacademy.com/", opis: "Nogometna periodizacija in preprečevanje utrujenosti." },
  { kategorija: k[6], ime: "Fakulteta za šport UL (Pocrnjič – kondicijska priprava)", dostop: "Brezplačno", url: "https://www.fsp.uni-lj.si/", opis: "Slovenska strokovna literatura o kondicijski pripravi nogometašev." },
  { kategorija: k[6], ime: "D. Grabić – hitrost usmerjene igre (ZNTS)", dostop: "Brezplačno", url: "https://znts.si/", opis: "Usmerjena igra proti golu – osnova našega modula usmerjene igre." },
];

/** Top 10 brezplačnih virov za takojšen začetek (po imenu iz VIRI). */
export const TOP10 = [
  "FIFA Training Centre",
  "UEFA Technical Reports",
  "KNVB Rinus – baza treningov 1-4-3-3",
  "DFB-Akademie",
  "ZNTS – Zveza nogometnih trenerjev Slovenije",
  "Spielverlagerung",
  "30-15 IFT – Martin Buchheit",
  "FIFA – bio-banding in PHV (Sean Cumming)",
  "Geir Jordet – skeniranje in pritisk",
  "Kinovea – odprtokodna video analiza",
];

export type Steber = { st: number; naslov: string; tocke: string[]; povezava: { href: string; naslov: string } };

export const STEBRI: Steber[] = [
  { st: 1, naslov: "Gradnja iz zadnje linije in igra pod pritiskom", povezava: { href: "/moduli", naslov: "Razvojni moduli → gradnja" }, tocke: [
    "1-4-3-3 v napadu → 3-2-5; različica De Zerbijeve 4-2-4 (dva centralna vezista, vratar v gradnji).",
    "Vabljenje pritiska: centralni z vodenjem privabi napadalca, šele nato poda.",
    "Tek tretjega igralca (third-man run) za preigravanje linije.",
    "≤ 2 dotika v sredini igrišča.",
    "≥ 75 % uspešnih izhodov iz gradnje v srednjo tretjino.",
  ] },
  { st: 2, naslov: "Skeniranje in hitrost odločanja pred sprejemom", povezava: { href: "/metodika", naslov: "Metodika → odločanje" }, tocke: [
    "Po raziskavah Geirja Jordeta: ≥ 2 pogleda čez ramo v zadnjih 3 s pred sprejemom.",
    "Pogostost skeniranja 0,5–0,8 pogleda na sekundo pri vezistih.",
    "Odprt prvi dotik v smeri naslednje akcije.",
    "Podaja naprej v prvih 2 s po sprejemu, ko je mogoča.",
    "Glasna komunikacija: »sam«, »hrbet«, »obrni«.",
  ] },
  { st: 3, naslov: "Preventivna obramba in 5-sekundni protipritisk", povezava: { href: "/game-model", naslov: "Model igre → PO1, PO2" }, tocke: [
    "Zavarovanje med napadom (rest defense) 3 + 2 ali 2 + 3; v naših tednih osnova 3 + 1, proti dvema napadalcema 3 + 2.",
    "Po izgubi v ≤ 5 s lov na prvo podajo nasprotnika.",
    "Razdalja od zadnje linije do napada ≤ 30–35 m.",
  ] },
  { st: 4, naslov: "Telesna priprava, PHV / bio-banding in preventiva poškodb", povezava: { href: "/obremenitev#semafor", naslov: "Obremenitev → semafor" }, tocke: [
    "Mesečno merjenje višine (PHV); v fazi hitre rasti −10 % volumna in razdalj.",
    "Razmerje akutne in kronične obremenitve (ACWR) 0,8–1,3.",
    "Intervalne cone po %VIFT iz testa 30-15 IFT.",
    "Odmori pri šprintu 2–3 min med ponovitvami, 7–10 min med serijami.",
    "FIFA 11+ (preventivno ogrevanje); igra z glavo ~16 udarcev na trening.",
    "Po Pocrnjiču: moč 50 % osnovna / 30 % repetitivna / 20 % eksplozivna; obnova po moči in hitrosti 72–84 h.",
  ] },
  { st: 5, naslov: "Individualni razvojni načrti (IDP) in pozicijska vsestranskost", povezava: { href: "/razvoj", naslov: "Razvoj igralcev" }, tocke: [
    "2–3 cilji na igralca za 1–2 meseca.",
    "Mesečni video izseki za vsakega igralca (samo številka, brez imen).",
    "Vsak igralec igra na vsaj 2 sorodnih položajih.",
    "Jasna delitev v skupine A/B/C za vseh 28 + 3 igralcev.",
  ] },
  { st: 6, naslov: "Sodobni vratar in standardne situacije", povezava: { href: "/moduli", naslov: "Razvojni moduli → vratarji, standardi" }, tocke: [
    "Vratar kot 11. igralec v gradnji 3v2.",
    "≥ 80 % natančnih kratkih in srednjih podaj vratarja.",
    "Vsi 3 vratarji v taktičnih vajah ekipe.",
    "Standardne situacije – ciljni delež 25–30 % golov; jasne vloge con in osebnega kritja.",
  ] },
];

/** Standardi pred prehodom v U-17: ciljna vrednost (trener) in kako jo merimo v aplikaciji. */
export const STANDARDI_U17: { podrocje: string; standard: string; merimo: string; href: string }[] = [
  { podrocje: "Gradnja", standard: "≥ 75 % uspešnih izhodov v srednjo tretjino", merimo: "Štetje na tekmi (Analiza tekme 4.1)", href: "/analiza-tekme" },
  { podrocje: "Igra v sredini", standard: "≤ 2 dotika; podaja naprej v ≤ 2 s po sprejemu", merimo: "10 posnetkov vezistov na mesec", href: "/video" },
  { podrocje: "Skeniranje", standard: "≥ 2 pogleda čez ramo v zadnjih 3 s pred sprejemom", merimo: "Video: 10 sprejemov na igralca (6, 8, 10)", href: "/video" },
  { podrocje: "Protipritisk", standard: "Lov na prvo podajo v ≤ 5 s po izgubi", merimo: "Štetje izgub in odzivov v 5 s na polčas", href: "/analiza-tekme" },
  { podrocje: "Kompaktnost", standard: "Zadnja linija – napad ≤ 30–35 m", merimo: "Posnetek s široko kamero, 5 zamrznitev na polčas", href: "/video" },
  { podrocje: "Telesna priprava", standard: "ACWR 0,8–1,3; napredek VIFT od T1 do T8", merimo: "sRPE × minute, testi 30-15 IFT", href: "/obremenitev" },
  { podrocje: "Rast (PHV)", standard: "Mesečna meritev; −10 % volumna v hitri rasti", merimo: "Semafor obremenitve", href: "/obremenitev#semafor" },
  { podrocje: "IDP in vsestranskost", standard: "2–3 cilji na igralca; ≥ 2 sorodna položaja", merimo: "Razvojni karton, mesečna ocena", href: "/razvoj" },
  { podrocje: "Vratar", standard: "≥ 80 % natančnih kratkih in srednjih podaj", merimo: "Štetje na tekmi", href: "/analiza-tekme" },
  { podrocje: "Standardne situacije", standard: "Ciljni delež 25–30 % golov", merimo: "Evidenca golov po vrsti akcije", href: "/tekme" },
];

export const METODIKE: { ime: string; izvor: string; jedro: string; pri_nas: string; href: string }[] = [
  { ime: "Taktična periodizacija", izvor: "Vítor Frade, Xavier Tamarit", jedro: "Morfocikel: model igre vodi ves trening; vodoravna alternacija dni – MD-4 moč/napetost, MD-3 vzdržljivost/prostor, MD-2/MD-1 hitrost.", pri_nas: "Naš tekmovalni teden: tor MD-4 napetost, sre MD-3 prostor, pet MD-1 hitrost in svežina; tema tedna teče skozi vse tri dni.", href: "/treningi/periodizacija" },
  { ime: "Strukturirani mikrocikel", izvor: "Paco Seirul·lo, FC Barcelona", jedro: "Teden od MD-5 do MD+1; situacije prednostne simulacije (SSP), rondoji in pozicijske igre.", pri_nas: "Rondo in pozicijska igra na vsakem treningu; pozicijska igra v sredo MD-3.", href: "/metodika" },
  { ime: "Pristop z omejitvami (CLA, ekološka dinamika)", izvor: "Keith Davids, Rob Gray", jedro: "Učenje prek 1–2 pametnih omejitev (dimenzije, cone, jokerji, dotiki) brez dolgega ustavljanja igre.", pri_nas: "Vsaka glavna vaja ima pravilo tedna (npr. točka za razcepno podajo); trener ustavi največ 3 ×.", href: "/metodika" },
  { ime: "Diferencialno učenje", izvor: "Wolfgang Schöllhorn", jedro: "Nadzorovane variacije gibanja namesto ponavljanja ene »pravilne« izvedbe.", pri_nas: "Ogrevanja, Ball Mastery, zaključki in vratarji – posebej v fazi hitre rasti.", href: "/ball-mastery" },
  { ime: "Združeni model NK Ljubljana U-15", izvor: "De Zerbi + Grabić + Pocrnjič", jedro: "Gradnja in vabljenje pritiska, usmerjena igra proti golu, kondicija po pravilih obnove.", pri_nas: "Veriga v 5 korakih (igra → prepoznaj → odločitev → izvedba → tekma) za 28 + 3 z A/B/C ravnmi ter nadzorom sRPE in PHV.", href: "/treningi" },
];
