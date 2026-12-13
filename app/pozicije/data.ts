// Vsebina: zahteve po pozicijah v sistemu 1-4-3-3.
// Vse ocene so na lestvici 1–5 (glej LESTVICA). Številke niso uradne norme,
// temveč opazljiva vedenja, ki jih trener oceni na treningu in tekmi.

export type Vaja = {
  naziv: string;
  organizacija: string;
  cilj: string;
  poudarki: string[];
};

export type Merilo = {
  kriterij: string;
  // Kaj na tekmi/treningu pomeni ocena 5 (odlično).
  odlicno: string;
  // Kaj pomeni ocena 1–2 (potrebno delo).
  slabo: string;
};

export type Pozicija = {
  slug: string;
  stevilke: number[];
  ime: string;
  vzdevek: string;
  povzetek: string;
  // Trije ključni vprašanji, ki si jih postavi skavt (izhodišče iz karusela).
  kljucnaVprasanja: string[];
  znanje: {
    tehnika: string[];
    taktika: string[];
    fizicno: string[];
    mentalno: string[];
  };
  merila: Merilo[];
  selekcija: {
    profil: string;
    kljucniKazalniki: string[];
    trenirljivo: string[];
    tezjeTrenirljivo: string[];
    opozorila: string[];
  };
  trening: {
    vaje: Vaja[];
    tedenskiPoudarki: string[];
    predTekmo: string[];
  };
  taktika: {
    gradnja: string[];
    napad: string[];
    obramba: string[];
    prehodVObrambo: string[];
    prehodVNapad: string[];
    povezave: string[];
  };
};

export const LESTVICA = [
  { ocena: 5, opis: "Odlično – stalno na visoki ravni, tudi pod pritiskom in proti močnejšemu nasprotniku." },
  { ocena: 4, opis: "Dobro – večinoma zanesljivo, občasne napake pri visokem tempu." },
  { ocena: 3, opis: "Povprečno za starostno skupino – izvede, a ne vedno ob pravem času." },
  { ocena: 2, opis: "Pod pričakovanji – pogoste napake, potrebuje usmerjeno delo." },
  { ocena: 1, opis: "Še ne obvlada – element je treba zgraditi od osnov." },
];

export const POZICIJE: Pozicija[] = [
  // ───────────────────────────── 1 VRATAR
  {
    slug: "vratar",
    stevilke: [1],
    ime: "Vratar",
    vzdevek: "Prvi napadalec, zadnji branilec",
    povzetek:
      "V sistemu 1-4-3-3 vratar ni le tisti, ki brani strele. Je prvi igralec v gradnji igre, »11. igralec v polju« za visoko postavljeno obrambno linijo in glas, ki organizira celoten blok.",
    kljucnaVprasanja: [
      "Podaja z nogo: zna začeti napad z nogami?",
      "Odločanje pod pritiskom: kdaj iti ven in kdaj ostati na črti?",
      "Poveljevanje v kazenskem prostoru: ali njegova prisotnost organizira celo obrambo?",
    ],
    znanje: {
      tehnika: [
        "Lovljenje in odbijanje žoge (nizke, srednje, visoke žoge) z varno tehniko rok.",
        "Padci in odrivi v obe strani, hitro vstajanje za drugo obrambo.",
        "Sprejem in podaja z obema nogama pod pritiskom napadalca.",
        "Kratka podaja po tleh na branilce in šestico ter dolga podaja v prazen prostor ali na krilo.",
        "Hitri izmet z roko in izbijanje iz rok (iz voleja / polvoleja) za protinapad.",
        "Ukrepanje 1 na 1: zmanjševanje kota, »zvezda«, blok z nogami in telesom.",
        "Lovljenje predložkov v gneči.",
      ],
      taktika: [
        "Postavljanje glede na žogo (kotna črta, simetrala kota) in višina postavitve za obrambno linijo.",
        "Igranje za hrbtom obrambne linije – pokrivanje prostora za visoko linijo.",
        "Odločitev ven/ostani pri predložkih in podajah v globino.",
        "Izbira podaje v gradnji: kratko (prost branilec) ali preko pritiska (dolgo).",
        "Organizacija živega zidu, postavitev pri prekinitvah.",
      ],
      fizicno: [
        "Eksplozivnost (prvi korak, odriv).",
        "Reakcijska hitrost in koordinacija.",
        "Gibljivost (kolki, ramenski obroč) za varne padce.",
        "Moč trupa za stabilnost pri kontaktu.",
      ],
      mentalno: [
        "Komunikacija: jasni, kratki ukazi (»moja«, »ven«, »obrni«, »čas«).",
        "Hitro pozabljanje napak – naslednja akcija je najpomembnejša.",
        "Pogum pri izhodih in v gneči.",
        "Koncentracija tudi, ko dolgo ni dela.",
      ],
    },
    merila: [
      { kriterij: "Zaustavljanje strelov", odlicno: "Varno lovi ali odbija vstran, malo odbitih žog na sredino.", slabo: "Žoge odbija pred sebe, tehnika rok ni varna." },
      { kriterij: "Igra z nogo v gradnji", odlicno: "Miren pod pritiskom, igra z obema nogama, izbere pravega prostega igralca.", slabo: "Pod pritiskom brca naprej, ne vidi prostega igralca." },
      { kriterij: "Igra za obrambno linijo", odlicno: "Pravočasno pobira podaje v globino, postavljen visoko.", slabo: "Ostaja na črti, nasprotnik lahko igra za linijo." },
      { kriterij: "Predložki in izhodi", odlicno: "Pravilne odločitve ven/ostani, varno lovljenje v gneči.", slabo: "Neodločen, izhodi prepozno ali sploh ne." },
      { kriterij: "Ukrepanje 1 na 1", odlicno: "Zmanjša kot, ostane na nogah dolgo, blokira s telesom.", slabo: "Prehitro leže ali ostane predaleč." },
      { kriterij: "Komunikacija in vodenje", odlicno: "Stalno usmerja obrambo, ukazi so jasni.", slabo: "Tih, obramba ne ve, kdo pokriva." },
    ],
    selekcija: {
      profil:
        "Pogumen, miren pod pritiskom, vodja z glasom. Pri U-15 izbiramo predvsem po odločanju, tehniki rok in igri z nogo – ne le po trenutni višini.",
      kljucniKazalniki: [
        "Odločanje (ven/ostani) in branje situacije.",
        "Kakovost igre z nogo z obema nogama.",
        "Varna tehnika lovljenja.",
        "Komunikacija in vpliv na soigralce.",
        "Odziv po napaki.",
      ],
      trenirljivo: ["Tehnika lovljenja in padcev", "Podaje z nogo", "Postavljanje", "Komunikacijski ukazi"],
      tezjeTrenirljivo: ["Pogum in osebnost", "Reakcijska hitrost", "Končna telesna višina (genetika)"],
      opozorila: [
        "Ne izločaj vratarja samo zaradi trenutne višine – rast se pri 13–15 letih zelo razlikuje.",
        "Vratar, ki se boji igre z nogo, bo v 1-4-3-3 hitro postal omejitev za ekipo.",
      ],
    },
    trening: {
      vaje: [
        {
          naziv: "Gradnja 4+V proti 3",
          organizacija: "Polovica igrišča, vratar + 4 branilci proti 3 napadalcem, ki pritiskajo. Cilj: podaja v enega od dveh malih golov na sredinski črti.",
          cilj: "Odločanje vratarja v gradnji pod pritiskom.",
          poudarki: ["Telesna drža odprta proti igri", "Prvi dotik stran od pritiska", "Če so vsi pokriti – dolga podaja v prostor"],
        },
        {
          naziv: "Podaja v globino + 1 na 1",
          organizacija: "Trener podaja za obrambno linijo, napadalec in branilec tečeta, vratar odloča: ven ali ostani.",
          cilj: "Igra za visoko obrambno linijo.",
          poudarki: ["Začetna postavitev 8–12 m pred golom", "Odločitev pred prvim dotikom napadalca", "Če ostane: dolgo na nogah, zmanjšaj kot"],
        },
        {
          naziv: "Predložki v gneči",
          organizacija: "Predložki z obeh strani, 2 napadalca + 2 branilca v kazenskem prostoru.",
          cilj: "Odločanje in varno lovljenje predložkov.",
          poudarki: ["Klic »moja« pred skokom", "Odriv z ene noge, koleno za zaščito", "Lovljenje v najvišji točki"],
        },
        {
          naziv: "Serije strelov z drugo obrambo",
          organizacija: "Strel s 16 m, takoj nato odbita žoga ali drugi strel z druge strani.",
          cilj: "Tehnika, padci in hitro vstajanje.",
          poudarki: ["Odbijanje vstran, ne na sredino", "Hitra pripravljalna drža", "Kakovost pred številom ponovitev"],
        },
      ],
      tedenskiPoudarki: [
        "2× tedensko specifični vratarski trening (30–45 min) pred ekipnim delom.",
        "Vratar vedno sodeluje v igralnih oblikah gradnje igre z ekipo.",
        "1× tedensko eksplozivnost in koordinacija (odrivi, lestev, reakcija na signal).",
        "Video: 2–3 izseki lastnih odločitev (ven/ostani, izbira podaje).",
      ],
      predTekmo: [
        "Postopno ogrevanje rok in nog (lovljenje → padci → streli).",
        "Nekaj dolgih podaj in izbijanj za občutek žoge in vetra.",
        "Dogovor z branilci: višina linije, ukazi, prekinitve.",
      ],
    },
    taktika: {
      gradnja: [
        "Postavi se med centralna branilca, ki se razmakneta do roba kazenskega prostora.",
        "Ustvari številčno premoč (vratar + 2 CB proti 1–2 napadalcema).",
        "Če nasprotnik pritiska visoko: dolga podaja na 9 ali na krilo v prostor za bočnim branilcem.",
      ],
      napad: [
        "Postavljen visoko (blizu roba kazenskega prostora), na voljo za podajo nazaj.",
        "Pripravljen na hitro igro po prestreženi žogi.",
      ],
      obramba: [
        "Pokriva prostor za visoko obrambno linijo.",
        "Usmerja linijo: »gor«, »stop«, »levo/desno«.",
        "Organizira zid in coniranje pri prekinitvah.",
      ],
      prehodVObrambo: [
        "Takoj se pomakne v prostor za linijo in kliče prvega branilca.",
        "Bere podajo v globino in je pripravljen izteči.",
      ],
      prehodVNapad: [
        "Po ulovljeni žogi takoj pogleda naprej – hitri izmet ali izbijanje na prosto krilo.",
        "Če protinapada ni: umiri igro in začni gradnjo.",
      ],
      povezave: ["Centralna branilca (4, 5)", "Šestica (6)", "Bočna branilca (2, 3)"],
    },
  },

  // ───────────────────────────── 2/3 BOČNI BRANILEC
  {
    slug: "bocni-branilec",
    stevilke: [2, 3],
    ime: "Bočni branilec",
    vzdevek: "Motor bočne linije",
    povzetek:
      "Desni (2) in levi (3) bočni branilec v 1-4-3-3 brani 1 na 1 proti krilu, v napadu pa daje širino, ko krilo zaide v notranjost, ali vstopa v sredino kot dodatni vezni igralec.",
    kljucnaVprasanja: [
      "Obramba 1 na 1: zna sam ustaviti krilnega igralca?",
      "Kakovost zadnje podaje: predložki, podaje nazaj (cut-back), kombinacije.",
      "Vzdržljivost: pokriva celo bočno linijo vseh 90 minut (pri U-15 celotno tekmo)?",
    ],
    znanje: {
      tehnika: [
        "Obrambni položaj (bočna drža) in pravilen pristop k igralcu z žogo.",
        "Odvzem žoge s pravilno nogo, drsni start kot zadnja možnost.",
        "Sprejem žoge v teku in orientiran sprejem naprej po bočni liniji.",
        "Predložki: v teku, iz globine, nizki pod pritiskom in podaja nazaj na rob 11-metrskega prostora.",
        "Kombinacije 1-2 s krilom in osmico.",
        "Dolga diagonalna podaja na nasprotno krilo.",
      ],
      taktika: [
        "Zapiranje notranje ali zunanje poti glede na dogovor ekipe (usmerjanje ven).",
        "Pozicija glede na centralnega branilca (razdalja, zavarovanje).",
        "Odločitev: preklop (overlap) zunaj ali vstop v notranjost (underlap).",
        "Pokrivanje zadnje palice pri predložkih z nasprotne strani.",
        "Prepoznavanje trenutka za visok pritisk na nasprotnega bočnega branilca.",
      ],
      fizicno: [
        "Ponavljajoči se šprinti (vzdržljivost v hitrosti).",
        "Hitrost spremembe smeri v obrambi.",
        "Aerobna vzdržljivost za celotno tekmo.",
      ],
      mentalno: [
        "Disciplina pri vračanju – ne ostane visoko po izgubi žoge.",
        "Samozavest v dvoboju 1 na 1.",
        "Koncentracija na zadnji palici, ko je žoga na drugi strani.",
      ],
    },
    merila: [
      { kriterij: "Obramba 1 na 1", odlicno: "Krilo redko preigra, ga usmeri ven in pravočasno odvzame.", slabo: "Pogosto preigran, napada žogo prehitro ali obrnjen narobe." },
      { kriterij: "Pozicija v liniji", odlicno: "Pravilna razdalja do CB, sledi liniji in zavaruje.", slabo: "Lomi linijo ofsajda, pušča prostor med seboj in CB." },
      { kriterij: "Zadnja podaja / predložek", odlicno: "Predložki pridejo do soigralca, izbere pravo vrsto.", slabo: "Predložki brez cilja ali v prvega branilca." },
      { kriterij: "Podpora v napadu", odlicno: "Pravočasni preklopi, ne zapusti obrambe ob napačnem trenutku.", slabo: "Ne prihaja naprej ali pa ostaja visoko brez kritja." },
      { kriterij: "Ponavljajoči šprinti", odlicno: "Tempo vzdrži do konca tekme.", slabo: "V drugem polčasu se ne vrača več." },
      { kriterij: "Igra z žogo v gradnji", odlicno: "Miren sprejem pri bočni črti, varna podaja naprej ali v notranjost.", slabo: "Izgublja žogo ob črti, igra samo nazaj." },
    ],
    selekcija: {
      profil:
        "Hiter, vzdržljiv, zanesljiv v dvoboju 1 na 1 in z dobro zadnjo podajo. Pogosto nekdanji krilni igralci, ki se jih nauči obrambe.",
      kljucniKazalniki: [
        "Obramba 1 na 1 in obrambna drža.",
        "Kakovost predložka s pravo (tudi slabšo) nogo.",
        "Ponavljajoči se šprinti.",
        "Taktična disciplina pri vračanju.",
      ],
      trenirljivo: ["Obrambna drža in pristop", "Vrsta in tehnika predložka", "Pozicioniranje v liniji", "Timing preklopa"],
      tezjeTrenirljivo: ["Najvišja hitrost", "Vzdržljivost (deloma)", "Volja do vračanja"],
      opozorila: [
        "Pri U-15 pazi na zgodnje razvite igralce, ki zmagujejo samo s hitrostjo – ocenjuj tudi tehniko obrambe.",
        "Levonogi bočni branilec je dragocen – razvijaj ga dolgoročno.",
      ],
    },
    trening: {
      vaje: [
        {
          naziv: "1 na 1 v koridorju",
          organizacija: "Koridor 12 × 25 m ob bočni črti. Krilo napada, bočni branilec brani. Krilo zadene v mali gol, branilec po odvzemu poda v drugi mali gol.",
          cilj: "Obramba 1 na 1 in usmerjanje ven.",
          poudarki: ["Bočna drža, težišče nizko", "Zapri notranjo pot", "Napadi žogo ob slabem dotiku napadalca"],
        },
        {
          naziv: "Preklop in predložek 3 na 2",
          organizacija: "Bočni branilec + krilo + osmica proti 2 branilcema na strani, v kazenskem prostoru 2 napadalca proti 1 + vratar.",
          cilj: "Timing preklopa in izbira predložka.",
          poudarki: ["Teci za hrbtom krila, ko vstopi v notranjost", "Predložek v prostor, ne na igralca", "Nizek predložek ali podaja nazaj pod pritiskom"],
        },
        {
          naziv: "Linija 4 + vratar proti 6",
          organizacija: "Obrambna linija proti napadu s 6 igralci, trener premika žogo po širini.",
          cilj: "Premikanje linije, zavarovanje, zadnja palica.",
          poudarki: ["Bočni na strani žoge pritisne", "Nasprotni bočni se zoži in pokriva zadnjo palico", "Komunikacija s CB"],
        },
        {
          naziv: "Intervalni šprinti po bočni liniji",
          organizacija: "Šprint naprej 30 m – predložek – vračanje 40 m v obrambni položaj. 6–8 ponovitev, polni odmor.",
          cilj: "Specifična vzdržljivost v hitrosti.",
          poudarki: ["Kakovost predložka tudi utrujen", "Vračanje v šprintu, ne v kasu"],
        },
      ],
      tedenskiPoudarki: [
        "1× tedensko blok dvobojev 1 na 1 (obramba in napad).",
        "1× tedensko predložki z obeh strani in obeh nog.",
        "Ponavljajoči šprinti v igralnih oblikah na širokem igrišču.",
        "Video: pozicija v liniji pri napadu nasprotnika na drugi strani.",
      ],
      predTekmo: [
        "Dinamično ogrevanje z akcelaracijami.",
        "Nekaj predložkov v teku.",
        "Dogovor s krilom pred sabo: kdo pritiska koga.",
      ],
    },
    taktika: {
      gradnja: [
        "Široko, ob bočni črti, na višini ali malo pred centralnim branilcem.",
        "Alternativa: vstop v notranjost (»invertirani« bočni), ko krilo drži širino.",
        "Odprta drža – vidi igro in podajo naprej po liniji.",
      ],
      napad: [
        "Preklop zunaj krila, ko krilo vstopi v sredino.",
        "Predložek ali podaja nazaj iz globine.",
        "Bočni na nasprotni strani ostane nižje za zavarovanje (3 + 1 za žogo).",
      ],
      obramba: [
        "Brani 1 na 1 nasprotno krilo, usmerja ga ven.",
        "Ko je žoga na nasprotni strani: zoži se, pokriva zadnjo palico.",
        "Pri visokem pritisku ekipe pritisne nasprotnega bočnega branilca.",
      ],
      prehodVObrambo: [
        "Šprint nazaj v linijo; če je daleč, šestica ali osmica začasno pokrije njegov prostor.",
        "Upočasni nasprotnikovo krilo, dokler se linija ne postavi.",
      ],
      prehodVNapad: [
        "Po odvzemu takoj ponudi širino ali poda naprej v prostor za krilo.",
        "Pri protinapadu teče visoko le, če je zadaj zavarovanje.",
      ],
      povezave: ["Krilo na isti strani (7/11)", "Centralni branilec (4/5)", "Osmica ali desetka na isti strani", "Vratar"],
    },
  },

  // ───────────────────────────── 4/5 CENTRALNI BRANILEC
  {
    slug: "centralni-branilec",
    stevilke: [4, 5],
    ime: "Centralni branilec",
    vzdevek: "Bralec igre in prvi gradnik",
    povzetek:
      "Centralna branilca (4 in 5) vodita obrambno linijo, branita prostor za njo in sta prva gradnika igre. V 1-4-3-3 morata biti mirna z žogo, saj se gradnja začne pri njiju.",
    kljucnaVprasanja: [
      "Branje igre, preden pride nevarnost: ne reagiraj, predvidi.",
      "Mirnost z žogo: skavti iščejo branilce, ki gradijo igro od zadaj.",
      "Agresivnost z disciplino: dobi dvoboj brez prekrška.",
    ],
    znanje: {
      tehnika: [
        "Igra z glavo v obrambi (višina, smer, odbijanje izven nevarnega območja).",
        "Odvzem žoge in pravilni drsni start.",
        "Sprejem z odprto držo in prvi dotik naprej.",
        "Natančna podaja po tleh skozi linije (na 6, 8 ali 10).",
        "Dolga podaja na krilo ali za obrambo nasprotnika.",
        "Vodenje žoge naprej v prost prostor (»preboj z vodenjem«).",
      ],
      taktika: [
        "Vodenje linije: dvig, spust, ofsajd past.",
        "Zavarovanje partnerja in bočnega branilca (diagonalno kritje).",
        "Pokrivanje igralca ali prostora v kazenskem prostoru.",
        "Odločitev: izstop za napadalcem med linijami ali ostani v liniji.",
        "Izbira v gradnji: podaja skozi linijo, širitev igre ali vodenje.",
        "Organizacija pri prekinitvah (obramba in napad).",
      ],
      fizicno: [
        "Moč v dvoboju in odrivna moč za skok.",
        "Hitrost na prvih 5–10 m in obrat.",
        "Stabilnost trupa.",
      ],
      mentalno: [
        "Vodenje in komunikacija z linijo in vratarjem.",
        "Mirnost po napaki – ne prevzame nepotrebnega tveganja.",
        "Koncentracija 90 minut; ena napaka pomeni gol.",
        "Pogum za igro z žogo pod pritiskom.",
      ],
    },
    merila: [
      { kriterij: "Branje igre / predvidevanje", odlicno: "Prestreže podaje, pravočasno zapre prostor, redko mora šprintati nazaj.", slabo: "Vedno reagira prepozno, lovi napadalca." },
      { kriterij: "Dvoboj v zraku", odlicno: "Dobi večino zračnih dvobojev, odbija iz nevarnega območja.", slabo: "Slab timing skoka, odbija na sredino." },
      { kriterij: "Dvoboj na tleh brez prekrška", odlicno: "Odvzema čisto, malo prekrškov in kartonov.", slabo: "Pogosti prekrški, nepotrebni drsni starti." },
      { kriterij: "Igra z žogo pod pritiskom", odlicno: "Prvi dotik naprej, igra skozi linije z obema nogama.", slabo: "Igra samo vstran/nazaj ali izbija." },
      { kriterij: "Vodenje linije", odlicno: "Linija je kompaktna, pravočasno dvigne ali spusti.", slabo: "Linija razbita, nasprotnik pogosto v ofsajd ni ujet." },
      { kriterij: "Komunikacija", odlicno: "Stalno govori s soigralci in vratarjem.", slabo: "Tih, ne prevzame odgovornosti." },
    ],
    selekcija: {
      profil:
        "Inteligenten, miren in pogumen branilec z dobro igro z žogo. Višina pomaga, a v U-15 sta branje igre in igra z žogo pomembnejša od trenutne fizične razvitosti.",
      kljucniKazalniki: [
        "Predvidevanje (prestrežene žoge, pozicija).",
        "Kakovost prve podaje v gradnji.",
        "Dvoboji (zrak in tla) z malo prekrški.",
        "Vodenje in komunikacija.",
      ],
      trenirljivo: ["Tehnika podaje in sprejema", "Tehnika igre z glavo", "Pozicioniranje in vodenje linije", "Odvzem žoge"],
      tezjeTrenirljivo: ["Končna telesna višina", "Hitrost", "Vodstvene lastnosti (deloma)"],
      opozorila: [
        "Fizično zgodnje razviti branilci pri 14 letih pogosto dominirajo – preveri, ali znajo tudi brati igro in igrati z žogo.",
        "Daj priložnost tudi nižjemu igralcu z odličnim branjem igre (relativni starostni učinek).",
      ],
    },
    trening: {
      vaje: [
        {
          naziv: "Gradnja 3 na 2 + izhod",
          organizacija: "Vratar + 2 CB proti 2 napadalcema. Cilj: podaja v šestico ali v vrata na sredini skozi linijo napadalcev.",
          cilj: "Igra z žogo pod pritiskom in podaja skozi linijo.",
          poudarki: ["Razmik do širine kazenskega prostora", "Odprta drža", "Ko je prostor – vodi žogo naprej"],
        },
        {
          naziv: "Obramba kazenskega prostora 4 na 4 + predložki",
          organizacija: "Predložki z obeh strani, 2 CB + 2 bočna proti 4 napadalcem.",
          cilj: "Igra z glavo, pokrivanje, prve in druge žoge.",
          poudarki: ["Telo med napadalcem in golom", "Napadaj žogo v najvišji točki", "Odbij visoko in široko"],
        },
        {
          naziv: "Linija 4 proti podajam v globino",
          organizacija: "4 branilci proti 3 napadalcem + 2 podajalca. Trener daje signal za dvig/spust.",
          cilj: "Vodenje linije in timing ofsajda.",
          poudarki: ["Pritisk na podajalca = linija gor", "Prost podajalec = linija nazaj", "Glas: »gor«, »stop«, »nazaj«"],
        },
        {
          naziv: "Dvoboji 1 na 1 iz kontrole",
          organizacija: "Napadalec sprejme z hrbtom proti golu, CB brani od zadaj.",
          cilj: "Obramba proti napadalcu, ki zadržuje žogo.",
          poudarki: ["Bližina, a ne pretesno", "Ne dovoli obrata", "Napadi žogo ob slabem sprejemu"],
        },
      ],
      tedenskiPoudarki: [
        "Vsak teden igralna oblika gradnje igre od vratarja.",
        "1× tedensko obramba predložkov in zračni dvoboji.",
        "Moč in stabilnost (lastna teža, skoki) 2× tedensko po 15–20 min.",
        "Video: pozicija pred napadi in odločitve v gradnji.",
      ],
      predTekmo: [
        "Nekaj glav in dolgih podaj.",
        "Kratke podaje pod pritiskom z vratarjem in šestico.",
        "Dogovor o višini linije in prekinitvah.",
      ],
    },
    taktika: {
      gradnja: [
        "Razmakneta se široko (do roba kazenskega prostora), vratar med njima.",
        "Iščeta podajo skozi linijo na 6, 8 ali 10; če ni – širita na bočnega.",
        "Če je prostor pred njim prost – vodi žogo naprej in privabi nasprotnika.",
      ],
      napad: [
        "Linija na sredini ali višje, kratka razdalja do vezne vrste.",
        "Skupaj z bočnim na nasprotni strani in šestico tvorita zavarovanje (3 + 1).",
        "Pri prekinitvah: pomembna tarča v kazenskem prostoru.",
      ],
      obramba: [
        "Kompaktnost: razdalja med CB 8–12 m, linija na enaki višini.",
        "Branilec na strani žoge napade, drugi zavaruje.",
        "Izstop proti napadalcu med linijami le, če je zavarovanje.",
      ],
      prehodVObrambo: [
        "Prvi ukaz: linija nazaj in zapri sredino.",
        "Upočasni protinapad (ne napadaj žoge prezgodaj), dokler se ekipa ne vrne.",
      ],
      prehodVNapad: [
        "Po prestrežni žogi prva podaja naprej (na 6, 8 ali krilo) – ne vstran.",
        "Ko ni možnosti: varno na vratarja in začni gradnjo.",
      ],
      povezave: ["Drugi centralni branilec", "Vratar (1)", "Šestica (6)", "Bočni branilec na isti strani"],
    },
  },

  // ───────────────────────────── 6 ZADNJI VEZNI
  {
    slug: "zadnji-vezni",
    stevilke: [6],
    ime: "Zadnji vezni (šestica)",
    vzdevek: "Os ekipe",
    povzetek:
      "Šestica je edini zadnji vezni v 1-4-3-3. Ščiti obrambno linijo, povezuje branilce z vezno vrsto in usmerja igro. Je igralec, ki mora žogo zahtevati tudi v najtežjih situacijah.",
    kljucnaVprasanja: [
      "Skeniranje pred sprejemom: kolikokrat pogleda okoli, preden žoga pride?",
      "Hitrost odločanja: sprejmi, oceni, odigraj – največ dva dotika.",
      "Pozicija pred obrambo: zapira podaje v sredino in ščiti centralna branilca?",
    ],
    znanje: {
      tehnika: [
        "Orientiran sprejem z obrnjenim telesom (»odprti boki«) za igro naprej.",
        "Igra z enim ali dvema dotikoma pod pritiskom.",
        "Kratka in srednja podaja z obema nogama, menjava strani igre.",
        "Odvzem in prestrezanje žoge v sredini.",
        "Varno ščitenje žoge s telesom.",
      ],
      taktika: [
        "Skeniranje (pogled čez ramo) pred vsakim sprejemom.",
        "Pozicija v trikotniku med CB in osmico/desetko.",
        "Spust med centralna branilca (tvori trojko v gradnji), ko nasprotnik pritiska z dvema.",
        "Zapiranje sredine pred obrambo in kritje izstopov CB ali bočnih.",
        "Taktični prekršek v prehodu (premišljeno, brez rdečega kartona).",
        "Ritem igre: kdaj pospešiti in kdaj umiriti.",
      ],
      fizicno: [
        "Aerobna vzdržljivost (veliko pretečenih metrov).",
        "Agilnost in obrati na majhnem prostoru.",
        "Moč v dvoboju za ščitenje žoge.",
      ],
      mentalno: [
        "Odgovornost: vedno se ponudi za žogo.",
        "Taktična inteligenca in disciplina pozicije.",
        "Vodenje sredine igrišča (komunikacija z 8 in 10).",
        "Mirnost pri izgubi žoge – takoj nazaj na položaj.",
      ],
    },
    merila: [
      { kriterij: "Skeniranje", odlicno: "Pred skoraj vsakim sprejemom pogleda vsaj 2× čez ramo.", slabo: "Sprejme brez informacij, pogosto obrnjen proti lastnemu golu." },
      { kriterij: "Hitrost odločanja (1–2 dotika)", odlicno: "Igra hitro, ritem ekipe se pospeši.", slabo: "Zadržuje žogo, igra počasi in predvidljivo." },
      { kriterij: "Igra naprej skozi linije", odlicno: "Pogosto najde 8, 10 ali 9 med linijami.", slabo: "Igra skoraj samo vstran in nazaj." },
      { kriterij: "Zaščita obrambe", odlicno: "Zapira podaje v sredino, prestreže veliko žog.", slabo: "Pušča prostor pred obrambo." },
      { kriterij: "Pozicijska disciplina", odlicno: "Vedno na pravem mestu, ko ekipa izgubi žogo.", slabo: "Preveč naprej, ekipa brez zavarovanja." },
      { kriterij: "Komunikacija", odlicno: "Usmerja 8 in 10, kliče pritisk.", slabo: "Igra sam zase." },
    ],
    selekcija: {
      profil:
        "Inteligenten igralec z odlično orientacijo, mirom pod pritiskom in obrnjenim sprejemom. Ni nujno najvišji – pomembnejši so vid, odločanje in disciplina.",
      kljucniKazalniki: [
        "Skeniranje in odločanje.",
        "Orientiran sprejem in igra z 1–2 dotikoma.",
        "Prestrežene žoge in pozicija.",
        "Odstotek točnih podaj naprej (ne le skupna točnost).",
      ],
      trenirljivo: ["Navada skeniranja", "Orientiran sprejem", "Pozicioniranje", "Podaja z obema nogama"],
      tezjeTrenirljivo: ["Igralna inteligenca", "Vztrajnost in odgovornost", "Hitrost obdelave informacij (deloma)"],
      opozorila: [
        "Visoka točnost podaj sama po sebi ne pove veliko – preveri, koliko podaj gre naprej.",
        "Mali, a pametni šestice pogosto spregledamo pri 13–14 letih.",
      ],
    },
    trening: {
      vaje: [
        {
          naziv: "Rondo 4 na 2 s šestico v sredini",
          organizacija: "Kvadrat 10 × 10 m, en igralec stalno v sredini (šestica) in je vedno napadalec.",
          cilj: "Skeniranje, orientiran sprejem, igra z dvema dotikoma.",
          poudarki: ["Pogled pred podajo k tebi", "Prvi dotik stran od pritiska", "Podaja v nogo, ki je dlje od branilca"],
        },
        {
          naziv: "Igra skozi 3 cone",
          organizacija: "Igrišče 40 × 30 m v 3 cone. V sredinski coni šestica + 1 proti 1 branilcu. Točka, ko žoga pride iz prve v tretjo cono preko sredine.",
          cilj: "Igra skozi linije in obrat v sredini.",
          poudarki: ["Telo odprto proti napadu", "Če obrat ni mogoč – igra z enim dotikom na tretjega igralca"],
        },
        {
          naziv: "Pozicijska igra 6 + 4 CB/bočni proti 3",
          organizacija: "Gradnja od vratarja, šestica se ponudi ali spusti med CB.",
          cilj: "Prepoznavanje, kdaj se spustiti v linijo branilcev.",
          poudarki: ["Spust samo, ko nasprotnik pritiska z dvema", "Bočna branilca se ob spustu dvigneta"],
        },
        {
          naziv: "Zaščita obrambe 4 + 6 proti 5",
          organizacija: "Obrambna linija + šestica brani pred napadom s 5 igralci.",
          cilj: "Zapiranje podaj v sredino, kritje izstopov CB.",
          poudarki: ["Vedno med žogo in golom", "Ko CB izstopi – šestica pokrije njegov prostor"],
        },
      ],
      tedenskiPoudarki: [
        "Rondi vsak trening (10–15 min) z vlogo šestice.",
        "1× tedensko pozicijska igra z vodilno temo gradnje.",
        "Vaje skeniranja (trener pokaže barvo/številko pred podajo).",
        "Video: skeniranje pred sprejemom in odločitve.",
      ],
      predTekmo: [
        "Kratek rondo s 2 dotikoma.",
        "Nekaj menjav strani igre z dolgo podajo.",
        "Dogovor z 8 in 10 o pozicijah v pritisku.",
      ],
    },
    taktika: {
      gradnja: [
        "Ponudi se med linijami napadalcev nasprotnika, za njihovim hrbtom.",
        "Če nasprotnik pritiska z dvema: spust med CB (trojka zadaj), bočna se dvigneta.",
        "Menja stran igre, ko je ena stran zaprta.",
      ],
      napad: [
        "Ostane za žogo kot zavarovanje (ne vstopa v kazenski prostor).",
        "Pobira odbite žoge na robu kazenskega prostora, strel ali ponovna podaja.",
        "Sodeluje v protipritisku takoj po izgubi.",
      ],
      obramba: [
        "Pred obrambno linijo, zapira podaje v sredino.",
        "Pokriva prostor, ko CB ali bočni izstopi.",
        "Pri visokem pritisku pritisne nasprotnikovo šestico ali desetko.",
      ],
      prehodVObrambo: [
        "Prva naloga: zapri sredino in upočasni protinapad.",
        "Taktični prekršek, ko je nevarnost velika (premišljeno).",
      ],
      prehodVNapad: [
        "Po odvzemu takoj podaja naprej na 10, krilo ali 9.",
        "Če ni možnosti: varna podaja in umirjanje igre.",
      ],
      povezave: ["Centralna branilca (4, 5)", "Osmica (8)", "Desetka (10)", "Vratar (1)"],
    },
  },

  // ───────────────────────────── 8 VEZNI BOX-TO-BOX
  {
    slug: "vezni-osmica",
    stevilke: [8],
    ime: "Vezni igralec (osmica)",
    vzdevek: "Box-to-box",
    povzetek:
      "Osmica pokriva prostor od enega do drugega kazenskega prostora. Pomaga šestici v obrambi, v napadu vstopa v prostor med branilci in prihaja v kazenski prostor iz drugega vala.",
    kljucnaVprasanja: [
      "Motor: pokrije vsak meter igrišča in se v zadnjih minutah še vedno dobro odloča?",
      "Hitrost odločanja: sprejmi, oceni, odigraj – največ dva dotika.",
      "Vstop v kazenski prostor iz drugega vala: zadeva in ustvarja priložnosti?",
    ],
    znanje: {
      tehnika: [
        "Sprejem v gibanju in obrat pod pritiskom.",
        "Kratka in srednja podaja, podaja v globino za obrambo.",
        "Vodenje žoge v prostor (preboj z žogo skozi linijo).",
        "Strel z razdalje in zaključek iz drugega vala.",
        "Odvzem in prestrezanje žoge.",
      ],
      taktika: [
        "Gibanje v prostor med nasprotnikovim bočnim in centralnim branilcem (polprostor).",
        "Timing vstopa v kazenski prostor (ne prehitro).",
        "Ravnotežje: ko gre osmica naprej, ostane šestica; ko gre desetka, osmica počaka.",
        "Pritisk na nasprotnikove vezne igralce.",
        "Pomoč bočnemu branilcu v obrambi na strani.",
      ],
      fizicno: [
        "Visoka aerobna vzdržljivost.",
        "Ponavljajoči se šprinti v obe smeri.",
        "Moč v dvoboju.",
      ],
      mentalno: [
        "Delavnost in vztrajnost.",
        "Kakovost odločitev tudi pod utrujenostjo.",
        "Pogum za zaključek in igro naprej.",
      ],
    },
    merila: [
      { kriterij: "Pretečeni prostor / delavnost", odlicno: "Prisoten v obeh kazenskih prostorih, tempo vzdrži do konca.", slabo: "Ostaja na enem mestu, v drugem polčasu izgine." },
      { kriterij: "Odločanje pod utrujenostjo", odlicno: "Tudi v zadnjih minutah prave odločitve.", slabo: "Utrujen izgublja žoge in igra brez glave." },
      { kriterij: "Vstop v kazenski prostor", odlicno: "Pravočasni vstopi, strel ali podaja nazaj.", slabo: "Ne prihaja ali pride prehitro in stoji." },
      { kriterij: "Obramba v sredini", odlicno: "Dobi veliko dvobojev in odbitih žog.", slabo: "Ne vrača se, izgublja dvoboje." },
      { kriterij: "Igra naprej", odlicno: "Vodi ali poda skozi linijo, ustvarja priložnosti.", slabo: "Igra samo nazaj." },
      { kriterij: "Ravnotežje s 6 in 10", odlicno: "Vedno ve, kdo pokriva, ko gre on naprej.", slabo: "Vezna vrsta ostane prazna." },
    ],
    selekcija: {
      profil:
        "Vzdržljiv, delaven in vsestranski igralec, ki zna tudi zaključiti. Pri mladih je pogosto najboljši v ekipi po »vplivu na igro«, ne nujno po golih.",
      kljucniKazalniki: [
        "Vzdržljivost in ponavljajoči šprinti.",
        "Kakovost odločitev v zadnjih 15 minutah.",
        "Vstopi v kazenski prostor in prispevek pri golih.",
        "Dobljeni dvoboji v sredini.",
      ],
      trenirljivo: ["Timing vstopa", "Orientiran sprejem", "Strel z razdalje", "Pozicijsko ravnotežje"],
      tezjeTrenirljivo: ["Delavnost in vztrajnost", "Aerobna kapaciteta (deloma)"],
      opozorila: [
        "Ne zamenjuj »veliko teče« z »dobro igra« – oceni tudi, kam teče in zakaj.",
      ],
    },
    trening: {
      vaje: [
        {
          naziv: "Igra 4 na 4 + 2 vratarja, velika gola",
          organizacija: "Igrišče 40 × 25 m, 4 × 4 min, 2 min odmora.",
          cilj: "Prehodi v obe smeri, vstopi v napad in vračanje.",
          poudarki: ["Po izgubi takoj pritisk", "Po odvzemu takoj naprej", "Strel, ko se odpre prostor"],
        },
        {
          naziv: "Vstop iz drugega vala",
          organizacija: "Krilo pride do črte, osmica teče iz globine na rob 11-metrskega prostora za podajo nazaj.",
          cilj: "Timing vstopa in zaključek.",
          poudarki: ["Začni teči, ko krilo prejme žogo", "Zaključek z enim dotikom", "Ne pridi prehitro"],
        },
        {
          naziv: "Polprostor 3 na 2",
          organizacija: "Osmica + krilo + bočni proti bočnemu in centralnemu branilcu nasprotnika.",
          cilj: "Gibanje v prostor med nasprotnikovima branilcema.",
          poudarki: ["Ko krilo vleče bočnega ven – teci v vrzel", "Podaja v globino ali predložek"],
        },
        {
          naziv: "Intervalni tek z žogo",
          organizacija: "Krog: šprint z vodenjem – podaja – vračanje v obrambni položaj. 4 × 4 min.",
          cilj: "Specifična vzdržljivost.",
          poudarki: ["Kakovost podaje tudi utrujen"],
        },
      ],
      tedenskiPoudarki: [
        "Igralne oblike majhnih skupin z visoko intenzivnostjo (aerobna moč).",
        "1× tedensko zaključek iz drugega vala in streli z razdalje.",
        "Rondi s poudarkom na igri z dvema dotikoma.",
        "Video: ravnotežje v vezni vrsti (kdo gre naprej, kdo ostane).",
      ],
      predTekmo: [
        "Dinamično ogrevanje in nekaj šprintov.",
        "Nekaj strelov z razdalje.",
        "Dogovor s 6 in 10 o pritisku.",
      ],
    },
    taktika: {
      gradnja: [
        "Ponudi se v polprostoru na svoji strani, med linijami nasprotnika.",
        "Če je bočni branilec pod pritiskom – spust k njemu za trikotnik.",
      ],
      napad: [
        "Vstop v prostor med nasprotnikovim bočnim in centralnim branilcem.",
        "Prihod v kazenski prostor iz drugega vala (rob 11-metrskega prostora).",
        "Kombinacije s krilom in bočnim na svoji strani.",
      ],
      obramba: [
        "V bloku 1-4-5-1 (krila nazaj) je ena od treh veznih.",
        "Pritisk na nasprotnikovega veznega igralca na svoji strani.",
        "Pomoč bočnemu branilcu, ko je nasprotnik 2 na 1.",
      ],
      prehodVObrambo: [
        "Takoj protipritisk na žogo (5 sekund), če je blizu.",
        "Če ne – šprint nazaj v blok.",
      ],
      prehodVNapad: [
        "Teče naprej v podporo protinapadu.",
        "Ponudi se za hitro podajo naprej ali odpre prostor z gibanjem.",
      ],
      povezave: ["Šestica (6)", "Desetka (10)", "Krilo na svoji strani", "Bočni branilec na svoji strani"],
    },
  },

  // ───────────────────────────── 10 OFENZIVNI VEZNI
  {
    slug: "ofenzivni-vezni",
    stevilke: [10],
    ime: "Ofenzivni vezni (desetka)",
    vzdevek: "Ustvarjalec",
    povzetek:
      "Desetka v 1-4-3-3 igra kot napadalnejši od dveh notranjih veznih. Deluje med linijami, odpira obrambo z zadnjo podajo in sam prihaja do strela.",
    kljucnaVprasanja: [
      "Igra med linijami: zna prejeti žogo za hrbtom nasprotnikovih veznih in se obrniti?",
      "Zadnja podaja: ustvarja priložnosti za 9 in krila?",
      "Skeniranje: ve, kaj bo naredil z žogo, še preden jo prejme?",
    ],
    znanje: {
      tehnika: [
        "Sprejem v tesnem prostoru in obrat (z zunanjim/notranjim delom stopala).",
        "Podaja v globino skozi obrambno linijo.",
        "Igra z enim dotikom (stena, podaja tretjemu igralcu).",
        "Preigravanje na majhnem prostoru.",
        "Strel z roba kazenskega prostora z obema nogama.",
      ],
      taktika: [
        "Iskanje prostora med linijami (za nasprotnikovimi veznimi).",
        "Prepoznavanje trenutka za podajo v globino.",
        "Kombinacijska igra s 9 in krilom.",
        "Gibanje brez žoge, da odpre prostor za druge.",
        "Prvi pritisk na nasprotnikovo šestico.",
      ],
      fizicno: [
        "Agilnost in hitrost na prvih korakih.",
        "Ravnotežje in moč trupa za ščitenje žoge.",
        "Vzdržljivost za protipritisk.",
      ],
      mentalno: [
        "Ustvarjalnost in pogum za tvegano podajo.",
        "Odgovornost tudi v obrambi.",
        "Vztrajnost, ko podaje ne uspejo.",
      ],
    },
    merila: [
      { kriterij: "Igra med linijami", odlicno: "Pogosto prost med linijami, se obrne in igra naprej.", slabo: "Spušča se globoko ali stoji v senci branilca." },
      { kriterij: "Zadnja podaja", odlicno: "Ustvari več priložnosti na tekmo.", slabo: "Malo podaj v nevarni prostor." },
      { kriterij: "Igra v tesnem prostoru", odlicno: "Obdrži žogo pod pritiskom, preigra prvega.", slabo: "Izgublja žoge v sredini." },
      { kriterij: "Strel in zaključek", odlicno: "Zadeva in strelja z obema nogama.", slabo: "Ne poizkusi ali strelja nenatančno." },
      { kriterij: "Skeniranje", odlicno: "Igra z enim dotikom, ker že ve, kam.", slabo: "Po sprejemu šele išče rešitev." },
      { kriterij: "Delo v obrambi", odlicno: "Pritiska šestico nasprotnika, sodeluje v protipritisku.", slabo: "Po izgubi stoji." },
    ],
    selekcija: {
      profil:
        "Tehnično najboljši in najbolj ustvarjalen igralec, ki vidi podajo pred drugimi. Pri U-15 je pogosto fizično manjši – ocenjuj ga po vplivu na igro.",
      kljucniKazalniki: [
        "Ustvarjene priložnosti in asistence.",
        "Sprejem in obrat med linijami.",
        "Skeniranje in igra z enim dotikom.",
        "Strel z roba kazenskega prostora.",
      ],
      trenirljivo: ["Strel", "Obrat in sprejem", "Pozicioniranje med linijami", "Delo v protipritisku"],
      tezjeTrenirljivo: ["Ustvarjalnost in vid igre", "Hitrost obdelave informacij"],
      opozorila: [
        "Tehnično nadarjeni, a pozno razviti igralci so pri 13–15 letih najbolj ogroženi za izločitev.",
        "Ne kaznuj tvegane, a pametne podaje – kaznuj le napačno odločitev.",
      ],
    },
    trening: {
      vaje: [
        {
          naziv: "Igra med linijami 4 + 2 proti 4",
          organizacija: "Dve coni, desetka in 9 v zadnji coni med branilci, 4 igralci v prvi coni iščejo podajo v desetko.",
          cilj: "Prejem med linijami in obrat.",
          poudarki: ["Odpri se za hrbtom vezne linije nasprotnika", "Skeniraj pred podajo", "Obrni se, ko branilec ni blizu"],
        },
        {
          naziv: "Podaja v globino + zaključek",
          organizacija: "Desetka z žogo na robu 25 m, 9 in krilo tečeta za linijo 3 branilcev.",
          cilj: "Timing podaje v globino.",
          poudarki: ["Podaj, ko napadalec začne teči in branilec ne vidi", "Uteži podajo v prostor"],
        },
        {
          naziv: "Kombinacije 3. igralca",
          organizacija: "Desetka – 9 – krilo: stena in podaja tretjemu v gibanju, zaključek na gol.",
          cilj: "Kombinacijska igra z enim dotikom.",
          poudarki: ["Natančna podaja v nogo", "Gibanje po podaji"],
        },
        {
          naziv: "Streli z roba kazenskega prostora",
          organizacija: "Podaja s strani, sprejem in strel z obema nogama.",
          cilj: "Zaključek z razdalje.",
          poudarki: ["Sprejem stran od branilca", "Nizek in natančen strel"],
        },
      ],
      tedenskiPoudarki: [
        "Igralne oblike na majhnem prostoru (tesen prostor, veliko dotikov).",
        "1× tedensko zadnja podaja in zaključek.",
        "Dodatnih 10–15 min strela po treningu.",
        "Video: pozicije med linijami in priložnosti za podajo v globino.",
      ],
      predTekmo: [
        "Rondi z enim dotikom.",
        "Nekaj strelov z roba kazenskega prostora.",
        "Dogovor z 9 o gibanju za linijo.",
      ],
    },
    taktika: {
      gradnja: [
        "Ostane visoko med linijami, da potisne nasprotnikovo vezno vrsto nazaj.",
        "Spust globlje samo, ko šestica in osmica ne moreta igrati naprej.",
      ],
      napad: [
        "Prejema med linijami, obrat in podaja v globino na 9 ali krilo.",
        "Vstopa v kazenski prostor, ko krilo pride do črte.",
        "Strel z roba kazenskega prostora.",
      ],
      obramba: [
        "Pri visokem pritisku stopi ob 9 in pritiska nasprotnikovo šestico (1-4-4-2).",
        "V srednjem bloku zapira podaje v nasprotnikovo šestico.",
      ],
      prehodVObrambo: [
        "Takojšen protipritisk na žogo – ne zapušča, dokler ekipa ne pride.",
      ],
      prehodVNapad: [
        "Najpomembnejši igralec v protinapadu: prejme in takoj igra v globino.",
      ],
      povezave: ["Napadalec (9)", "Krili (7, 11)", "Šestica (6)", "Osmica (8)"],
    },
  },

  // ───────────────────────────── 7/11 KRILO
  {
    slug: "krilo",
    stevilke: [7, 11],
    ime: "Krilni igralec",
    vzdevek: "Preigravanje in učinek",
    povzetek:
      "Desno (7) in levo (11) krilo dajeta širino in globino ter preigravata 1 na 1. V 1-4-3-3 sta glavni vir golov poleg napadalca, v obrambi pa prvi filter pred bočnim branilcem nasprotnika.",
    kljucnaVprasanja: [
      "Zna konstantno premagati svojega branilca 1 na 1?",
      "Učinek: goli, asistence, ustvarjene priložnosti – skavti to štejejo.",
      "Delo brez žoge: vračanje v obrambo ga naredi nenadomestljivega.",
    ],
    znanje: {
      tehnika: [
        "Preigravanje 1 na 1 z obema smerema (navznoter in po črti).",
        "Sprejem v teku in vodenje v visoki hitrosti.",
        "Predložek po tleh in v zrak, podaja nazaj.",
        "Zaključek: strel po vstopu v notranjost, zaključek na zadnji palici.",
        "Sprememba ritma in smeri z žogo.",
      ],
      taktika: [
        "Širina: ostane ob črti, da raztegne obrambo, in vstopi v notranjost ob pravem času.",
        "Tek za obrambo (v globino) med bočnim in centralnim branilcem.",
        "Vstop na zadnjo palico, ko je žoga na drugi strani.",
        "Izbira: preigravanje, kombinacija ali predložek.",
        "Pritisk na nasprotnikovega bočnega ali centralnega branilca (zapiranje podaje).",
      ],
      fizicno: [
        "Najvišja hitrost in pospešek.",
        "Agilnost in hitra sprememba smeri.",
        "Ponavljajoči šprinti (tudi nazaj v obrambo).",
      ],
      mentalno: [
        "Pogum za ponovne poizkuse 1 na 1 po neuspehu.",
        "Usmerjenost v gol (želja po učinku).",
        "Disciplina pri vračanju v obrambo.",
      ],
    },
    merila: [
      { kriterij: "1 na 1 v napadu", odlicno: "Redno preigra branilca v obe smeri.", slabo: "Ne poizkusi ali izgubi žogo v dvoboju." },
      { kriterij: "Učinek (goli + asistence)", odlicno: "Redno prispeva gole in asistence.", slabo: "Veliko akcij, malo učinka." },
      { kriterij: "Zadnja podaja / predložek", odlicno: "Predložki pridejo do soigralca.", slabo: "Predložki brez cilja." },
      { kriterij: "Gibanje brez žoge", odlicno: "Teki v globino in na zadnjo palico.", slabo: "Čaka žogo v noge." },
      { kriterij: "Vračanje v obrambo", odlicno: "Vedno se vrne in pomaga bočnemu.", slabo: "Po izgubi stoji, bočni ostane 1 na 2." },
      { kriterij: "Hitrost z žogo", odlicno: "Pri visoki hitrosti ohranja nadzor nad žogo.", slabo: "Žogo pri hitrosti izgubi predaleč od sebe." },
    ],
    selekcija: {
      profil:
        "Hiter, pogumen in učinkovit igralec, ki išče dvoboj in gol. Pomembno: tudi brez žoge dela za ekipo.",
      kljucniKazalniki: [
        "Uspešna preigravanja 1 na 1.",
        "Goli + asistence + ustvarjene priložnosti.",
        "Hitrost z žogo in brez nje.",
        "Delo v obrambi.",
      ],
      trenirljivo: ["Tehnika preigravanja", "Zaključek", "Predložek", "Delo v obrambi"],
      tezjeTrenirljivo: ["Najvišja hitrost", "Pogum in samozavest v dvoboju (deloma)"],
      opozorila: [
        "Pri U-15 je hitrost pogosto posledica zgodnejše zrelosti – preveri, ali ima krilo tudi tehniko in odločanje.",
        "Spodbujaj krila, ki igrajo na nasprotno nogo (vstop v notranjost), in krila na isto nogo – oba profila sta potrebna.",
      ],
    },
    trening: {
      vaje: [
        {
          naziv: "1 na 1 z zaključkom",
          organizacija: "Krilo z žogo s strani, branilec pred njim; po preigravanju strel ali predložek na 9.",
          cilj: "Preigravanje in zaključek akcije.",
          poudarki: ["Napadi branilca s hitrostjo", "Spremeni ritem tik pred njim", "Akcija se konča s strelom ali predložkom"],
        },
        {
          naziv: "Zadnja palica",
          organizacija: "Predložki z ene strani, krilo z nasprotne strani vstopa na zadnjo palico.",
          cilj: "Gibanje in zaključek na zadnji palici.",
          poudarki: ["Začni zunaj vidnega polja branilca", "Teci v prostor v trenutku predložka"],
        },
        {
          naziv: "Igra 6 na 6 s stranskimi conami",
          organizacija: "V stranskih conah sta lahko samo krili (brez pritiska prve 3 s).",
          cilj: "Širina, 1 na 1 in predložki v igralni situaciji.",
          poudarki: ["Raztegni obrambo", "Iz cone v notranjost ob pravem trenutku"],
        },
        {
          naziv: "Šprinti s prehodom",
          organizacija: "Po strelu takoj šprint 30 m nazaj na obrambni položaj.",
          cilj: "Delo v obrambi po napadu.",
          poudarki: ["Vrni se na položaj pred nasprotnikovim bočnim"],
        },
      ],
      tedenskiPoudarki: [
        "Vsak teden blok 1 na 1 in zaključka.",
        "Hitrost: 2× tedensko kratki šprinti (5–30 m) s polnim odmorom, ko so igralci spočiti.",
        "Zaključek z obema nogama.",
        "Video: gibanje brez žoge in vračanje.",
      ],
      predTekmo: [
        "Akceleracije in šprinti.",
        "Nekaj preigravanj in strelov.",
        "Dogovor z bočnim branilcem in osmico.",
      ],
    },
    taktika: {
      gradnja: [
        "Široko ob črti na višini nasprotnikove obrambe – raztegne obrambo.",
        "Ko bočni branilec vstopi v notranjost, krilo ostaja široko.",
      ],
      napad: [
        "1 na 1 proti bočnemu branilcu, preigravanje navznoter ali po črti.",
        "Tek v globino, ko 10 ali 6 ima žogo z odprto držo.",
        "Krilo na nasprotni strani pride na zadnjo palico.",
      ],
      obramba: [
        "Pri visokem pritisku: pritisk na centralnega branilca z zapiranjem podaje na bočnega.",
        "V srednjem in nizkem bloku: nazaj v vezno vrsto (1-4-5-1).",
      ],
      prehodVObrambo: [
        "Takoj pritisk ali hitro nazaj na svoj položaj pred bočnim.",
      ],
      prehodVNapad: [
        "Glavna možnost za protinapad – takoj tek v globino.",
      ],
      povezave: ["Bočni branilec na isti strani", "Osmica ali desetka na isti strani", "Napadalec (9)"],
    },
  },

  // ───────────────────────────── 9 NAPADALEC
  {
    slug: "napadalec",
    stevilke: [9],
    ime: "Napadalec (devetka)",
    vzdevek: "Zaključevalec in prvi branilec",
    povzetek:
      "Devetka v 1-4-3-3 je edini središčni napadalec. Zaključuje akcije, zadržuje žogo za ekipo in vodi pritisk na nasprotnikovo gradnjo.",
    kljucnaVprasanja: [
      "Gibanje brez žoge: ustvari prostor, preden žoga pride?",
      "Zaključek pod pritiskom: ne le prazni goli, tudi težke situacije.",
      "Igra s hrbtom proti golu in zadrževanje žoge: zna vključiti soigralce, ko je sam?",
    ],
    znanje: {
      tehnika: [
        "Zaključek z obema nogama in glavo, z enim dotikom.",
        "Sprejem s hrbtom proti golu in zaščita žoge.",
        "Stena in podaja na tretjega igralca.",
        "Obrat z žogo okoli branilca.",
        "Zaključek 1 na 1 proti vratarju.",
      ],
      taktika: [
        "Gibanje v kazenskem prostoru (prva palica, druga palica, prostor na 11 m).",
        "Teki v globino in igra na liniji ofsajda.",
        "Odvlečenje branilca za odpiranje prostora soigralcem.",
        "Vodenje pritiska: usmerjanje gradnje nasprotnika na eno stran.",
        "Kdaj se spustiti po žogo in kdaj ostati visoko.",
      ],
      fizicno: [
        "Eksplozivnost in pospešek.",
        "Moč za zadrževanje žoge in dvoboje.",
        "Odrivna moč za igro z glavo.",
      ],
      mentalno: [
        "Mirnost pred golom.",
        "Odpornost po zgrešenih priložnostih.",
        "Vztrajnost v pritisku, tudi ko ni žoge.",
      ],
    },
    merila: [
      { kriterij: "Zaključek", odlicno: "Zadeva tudi iz težkih situacij, z obema nogama in glavo.", slabo: "Zgreši veliko čistih priložnosti." },
      { kriterij: "Gibanje brez žoge", odlicno: "Pravočasni teki, vedno prost v kazenskem prostoru.", slabo: "Stoji med branilci, čaka žogo." },
      { kriterij: "Zadrževanje žoge", odlicno: "Obdrži žogo pod pritiskom in vključi soigralce.", slabo: "Hitro izgubi žogo z hrbtom proti golu." },
      { kriterij: "Kombinacije", odlicno: "Igra steno in podaje na tretjega.", slabo: "Igra samo sam zase." },
      { kriterij: "Vodenje pritiska", odlicno: "Pametno usmerja nasprotnikovo gradnjo.", slabo: "Teče brez načrta ali sploh ne." },
      { kriterij: "Igra v ofsajd liniji", odlicno: "Redko v ofsajdu, dobro izkoristi prostor za linijo.", slabo: "Pogosto v ofsajdu." },
    ],
    selekcija: {
      profil:
        "Učinkovit pred golom z dobrim gibanjem v kazenskem prostoru. Lahko je močna tarča ali hiter, gibljiv napadalec – oba profila sta v 1-4-3-3 uporabna, pomembni sta učinkovitost in igra za ekipo.",
      kljucniKazalniki: [
        "Goli in kakovost priložnosti (ne le število strelov).",
        "Gibanje v kazenskem prostoru.",
        "Zadrževanje žoge in kombinacije.",
        "Delo v pritisku.",
      ],
      trenirljivo: ["Tehnika zaključka", "Gibanje v kazenskem prostoru", "Igra s hrbtom proti golu", "Vodenje pritiska"],
      tezjeTrenirljivo: ["Instinkt za gol in mirnost", "Eksplozivnost"],
      opozorila: [
        "Pri U-15 zgodaj razviti napadalci pogosto zabijajo z močjo – preveri, ali znajo tudi zaključiti tehnično in se gibati.",
        "Število golov je odvisno od ekipe – ocenjuj tudi priložnosti, ki si jih napadalec ustvari sam.",
      ],
    },
    trening: {
      vaje: [
        {
          naziv: "Zaključek po gibanju",
          organizacija: "Predložki s strani, napadalec izbira prvo ali drugo palico proti branilcu.",
          cilj: "Gibanje v kazenskem prostoru in zaključek z enim dotikom.",
          poudarki: ["Gibanje proti in nato stran od branilca", "Zaključek v nasprotno smer od vratarja"],
        },
        {
          naziv: "Stena in obrat 1 na 1",
          organizacija: "Podaja od zadaj, branilec za hrbtom. Napadalec se obrne ali odigra steno.",
          cilj: "Igra s hrbtom proti golu.",
          poudarki: ["Telo med žogo in branilcem", "Začuti branilca z roko", "Če ni obrata – stena"],
        },
        {
          naziv: "Pritisk 3 na 4",
          organizacija: "9 + 2 krili proti 4 branilcem nasprotnika in vratarju v gradnji.",
          cilj: "Vodenje pritiska in usmerjanje na eno stran.",
          poudarki: ["Teci v loku, zapri podajo na drugega CB", "Signal kril za skupni pritisk"],
        },
        {
          naziv: "Zaključek pod pritiskom",
          organizacija: "Napadalec dobi žogo na robu kazenskega prostora, branilec ga lovi od zadaj (3 s za strel).",
          cilj: "Zaključek pod časovnim pritiskom.",
          poudarki: ["Hiter sprejem v smeri strela", "Strel z manj kot 2 dotikoma"],
        },
      ],
      tedenskiPoudarki: [
        "Vsak trening 10–15 min zaključka (raznolike situacije).",
        "1× tedensko igra s hrbtom proti golu.",
        "Eksplozivnost (kratki šprinti, skoki).",
        "Video: gibanje v kazenskem prostoru in pritisk.",
      ],
      predTekmo: [
        "Akceleracije in nekaj strelov z enim dotikom.",
        "Nekaj glav po predložkih.",
        "Dogovor s krili o pritisku.",
      ],
    },
    taktika: {
      gradnja: [
        "Visoko, potiska nasprotnikovo obrambo nazaj.",
        "Na voljo za dolgo podajo pod pritiskom (zadrževanje žoge).",
      ],
      napad: [
        "Napada kazenski prostor (prva palica ali prostor na 11 m).",
        "Odvleče centralnega branilca, da odpre prostor za 10 ali krilo.",
        "Teki za obrambno linijo ob podaji 10 ali 6.",
      ],
      obramba: [
        "Prvi branilec: vodi pritisk in usmeri gradnjo nasprotnika.",
        "Zapira podajo na nasprotnikovo šestico s telesom (senca).",
      ],
      prehodVObrambo: [
        "Takojšen pritisk na igralca z žogo, da zaustavi protinapad.",
      ],
      prehodVNapad: [
        "Teče v globino ali se spusti za zadrževanje žoge, odvisno od prostora.",
      ],
      povezave: ["Desetka (10)", "Krili (7, 11)", "Osmica (8)"],
    },
  },
];

export function najdiPozicijo(slug: string) {
  return POZICIJE.find((p) => p.slug === slug);
}

// Postavitev na igrišču (x 0–68 širina, y 0–105 dolžina; napad navzgor).
export const POSTAVITEV: { st: number; x: number; y: number; slug: string }[] = [
  { st: 1, x: 34, y: 98, slug: "vratar" },
  { st: 2, x: 59, y: 76, slug: "bocni-branilec" },
  { st: 4, x: 43, y: 84, slug: "centralni-branilec" },
  { st: 5, x: 25, y: 84, slug: "centralni-branilec" },
  { st: 3, x: 9, y: 76, slug: "bocni-branilec" },
  { st: 6, x: 34, y: 68, slug: "zadnji-vezni" },
  { st: 8, x: 48, y: 54, slug: "vezni-osmica" },
  { st: 10, x: 20, y: 50, slug: "ofenzivni-vezni" },
  { st: 7, x: 58, y: 30, slug: "krilo" },
  { st: 9, x: 34, y: 22, slug: "napadalec" },
  { st: 11, x: 10, y: 30, slug: "krilo" },
];

export const EKIPNA_NACELA = [
  {
    faza: "Gradnja igre",
    nacela: [
      "Vratar + 2 CB ustvarijo številčno premoč proti napadalcem nasprotnika.",
      "Bočna branilca široko, šestica med linijami ali spust med CB.",
      "Igramo skozi linije, ko je mogoče; menjamo stran, ko je stran zaprta.",
      "Pod visokim pritiskom: dolga podaja na 9 ali krilo v prostor.",
    ],
  },
  {
    faza: "Napad (zadnja tretjina)",
    nacela: [
      "Širina s krili ali bočnimi, globina z 9 in teki kril.",
      "8 in 10 napadata polprostore med nasprotnikovimi branilci.",
      "V kazenskem prostoru vsaj 3 igralci ob predložku (prva palica, druga palica, 11 m).",
      "Zavarovanje 3 + 1: dva CB + bočni na nasprotni strani + šestica.",
    ],
  },
  {
    faza: "Obramba",
    nacela: [
      "Visoki pritisk: 9 + 10 spredaj, krili zapirata bočna (1-4-4-2 v pritisku).",
      "Srednji / nizki blok 1-4-5-1: krili nazaj v vezno vrsto.",
      "Razdalja med linijami 10–15 m, ekipa kompaktna po širini.",
      "Usmerjamo nasprotnika na stran in tam napadamo z več igralci.",
    ],
  },
  {
    faza: "Prehod v obrambo (izguba žoge)",
    nacela: [
      "Protipritisk 5 sekund z najbližjimi 2–3 igralci.",
      "Ostali zapirajo sredino in podaje v globino.",
      "Če pritisk ne uspe: hitro nazaj v blok, taktični prekršek kot zadnja možnost.",
    ],
  },
  {
    faza: "Prehod v napad (odvzem žoge)",
    nacela: [
      "Prvi pogled naprej – iščemo krila in 9 v globini.",
      "Prva podaja stran od pritiska.",
      "Če protinapad ni mogoč: obdržimo žogo in začnemo novo gradnjo.",
    ],
  },
];
