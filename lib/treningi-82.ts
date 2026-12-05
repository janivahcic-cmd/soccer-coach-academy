// Dopolnitve po MASTER PROMPT 8.2 za treninge, ki so bili napisani pred 8.2
// (učni izidi, del treninga, začetni položaji, vloge, napake s popravki, A/B/C, merila).
// Uporabi jih lib/treningi.ts – polja, ki jih trening že ima, ostanejo nespremenjena.
import type { UcniIzidi, Vaja } from "./treningi";

export type Dopolnitev = Partial<
  Pick<Vaja, "del" | "zacetniPolozaji" | "vloge" | "napake" | "abc" | "merila" | "kognitivniCilj" | "rotacije" | "intervali">
>;

export type Dopolnitve82 = { ucniIzidi?: UcniIzidi; vaje: Record<number, Dopolnitev> };

/** Prehodi (voda, menjava organizacije), ki so bili prej luknje v časovnici – zdaj del vaje (min). */
export const prehodi82: Record<string, Record<number, number>> = {
  "2026-12-04": { 2: 2, 3: 2 },
  "2026-12-15": { 1: 1, 2: 2, 3: 1 },
  "2026-12-17": { 1: 1, 2: 2, 3: 1 },
  "2026-12-18": { 1: 2, 2: 1 },
  "2027-01-11": { 3: 3 },
  "2027-01-13": { 2: 3, 3: 2 },
  "2027-01-14": { 2: 2 },
  "2027-01-18": { 3: 2 },
  "2027-01-20": { 2: 3, 3: 2 },
  "2027-01-22": { 2: 2 },
  "2027-01-25": { 3: 2 },
  "2027-01-27": { 2: 2, 3: 2 },
  "2027-01-28": { 2: 2 },
  "2027-02-01": { 3: 2 },
  "2027-02-03": { 2: 2, 3: 3 },
  "2027-02-05": { 2: 2 },
  "2027-02-08": { 3: 2 },
  "2027-02-10": { 2: 2, 3: 3 },
  "2027-02-11": { 2: 2 },
};

// --- Ponavljajoči se deli ------------------------------------------------

const ohlajanje = (vprasanje: string): Dopolnitev => ({
  del: "zakljucni",
  intervali: "Neprekinjeno: 2–3 min lahek tek in hoja, 3 min pogovor.",
  rotacije: "Brez rotacij.",
  kognitivniCilj: `Igralec z lastnimi besedami pove ključno odločitev treninga (${vprasanje}).`,
  zacetniPolozaji: "Krog ob igrišču, trener med igralci (ne pred njimi).",
  vloge: "Vsi igralci; 2–3 igralci odgovorijo, ostali dopolnijo ali se strinjajo z dvigom roke.",
  napake: [
    { napaka: "Trener govori več kot igralci.", popravek: "Vprašanje, 10 s tišine, šele nato namig – odgovor pove igralec." },
    { napaka: "Dolgo stanje v mrazu.", popravek: "Pogovor največ 3 min, raztezanje v garderobi." },
  ],
  abc: {
    A: "Odgovor s primerom iz igre (kdo, kje, zakaj).",
    B: "Odgovor s primerom iz lastne igre.",
    C: "Odgovor s pomočjo trenerjevega podvprašanja (da/ne → zakaj).",
  },
  merila: ["Vsaj 3 igralci (iz različnih ravni) odgovorijo s konkretnim primerom.", "RPE zapisan za vse igralce."],
});

const fifa11 = (stopnja: string): Dopolnitev => ({
  del: "uvodni",
  kognitivniCilj: "Igralec sam nadzoruje kakovost izvedbe (koleno nad prsti, mehak doskok) – trener popravi le izjeme.",
  zacetniPolozaji: "6 vrst po 6 ob stožcih na razdalji 20 m, vratarji s trenerjem vratarjev.",
  vloge: "Prvi v vrsti začne, ostali sledijo v razmaku 3–4 m; igralec na koncu vrste opazuje in pove eno napako.",
  rotacije: "Po vsaki vaji nov igralec vodi vrsto.",
  intervali: "Neprekinjeno po programu FIFA 11+, prehodi s hojo.",
  napake: [
    { napaka: "Koleno pade navznoter pri doskoku ali počepu.", popravek: "Ustavi, pokaži »koleno nad drugi prst«, 2 ponovitvi počasi." },
    { napaka: "Hitenje – vaje opravljene površno.", popravek: "Štetje ponovitev na glas, kakovost pred hitrostjo." },
  ],
  abc: {
    A: `FIFA 11+ ${stopnja}, polna amplituda in hitrost.`,
    B: `FIFA 11+ ${stopnja}; pri skokih stopnja nižje, če doskok ni stabilen.`,
    C: "FIFA 11+ stopnja nižje; poudarek na tehniki doskoka, manj ponovitev.",
  },
  merila: ["≥ 90 % doskokov s kolenom nad prsti (opazovanje trenerja).", "Ogrevanje konča v predvidenem času brez čakanja."],
});

const sprintAbeceda: Dopolnitev = {
  del: "uvodni",
  kognitivniCilj: "Igralec zazna razliko med pospeškom (nagib, kratki koraki) in tekom pri največji hitrosti (pokončno).",
  zacetniPolozaji: "6 vrst po 6 na startni črti prog, stožec na 10, 20 in 30 m.",
  vloge: "Tekač, naslednji v vrsti štarta, ko prvi preteče 10 m; zadnji v vrsti vrača stožce.",
  rotacije: "Vsak igralec po vsaki ponovitvi na konec vrste.",
  intervali: "Neprekinjeno; med stopnjevanji hoja nazaj (~45 s).",
  napake: [
    { napaka: "Pokončen trup v prvih korakih.", popravek: "»Padi naprej« – start iz nagiba ob steni ali partnerju." },
    { napaka: "Roke čez telo.", popravek: "Roke naprej-nazaj, komolec 90°, palec do brade." },
  ],
  abc: {
    A: "Stopnjevanja do 90 %.",
    B: "Stopnjevanja do 85 %.",
    C: "Stopnjevanja do 80 %, poudarek na tehniki rok (rast – koordinacija).",
  },
  merila: ["Vsak igralec opravi vse ponovitve brez bolečine.", "Trener pri vsaki skupini popravi največ 1 tehnično točko."],
};

const programMoci = (stopnja: string): Dopolnitev => ({
  del: "glavni",
  kognitivniCilj: "Igralec sam prepozna slabo izvedbo (koleno navznoter, ukrivljen hrbet) in zmanjša obremenitev, preden se izvedba poruši.",
  zacetniPolozaji: "18 parov v 3 vrstah po 6, razdalja med pari 3 m, obrnjeni proti trenerju.",
  vloge: "Izvajalec in partner (štetje, pomoč pri nordijskem upogibu in Kopenhagenski opori, opozorilo na koleno).",
  rotacije: "Menjava izvajalca in partnerja po vsaki seriji.",
  intervali: "Serije po programu, odmor med serijami 60–90 s (partner izvaja).",
  napake: [
    { napaka: "Koleno pade navznoter pri počepu ali enonožni vaji.", popravek: "Manj globine, roka partnerja ob kolenu kot opozorilo, 2 ponovitvi počasi." },
    { napaka: "Nordijski upogib – padec brez nadzora.", popravek: "Krajša amplituda (do 30°), počasi 3 s navzdol, roke ujamejo." },
    { napaka: "Hiter tempo zaradi štetja.", popravek: "Tempo 2 s navzdol – 1 s gor, partner šteje na glas." },
  ],
  abc: {
    A: `${stopnja}; polno število ponovitev.`,
    B: `${stopnja}; ponovitve −2, če izvedba ni čista.`,
    C: "Stopnja nižje (biološka zrelost, rastni sunek): manj ponovitev, brez dodatnega bremena, poudarek na tehniki.",
  },
  merila: ["Vsi pari končajo program s čisto tehniko (≤ 2 opozorili na par).", "Brez bolečine v kolenu ali petah (Osgood/Sever) – sicer prilagoditev."],
});

const rondoAktivacija = (poudarek: string): Dopolnitev => ({
  del: "uvodni",
  kognitivniCilj: `Pred sprejemom igralec ve, kje sta branilca in komu bo podal (${poudarek}).`,
  zacetniPolozaji: "5 mrež 12 × 12 m: napadalci na robovih, po 2 branilca v sredini; žoga pri igralcu na robu.",
  vloge: "Napadalci na robu (odpirajo kot med branilcema), branilca (eden pritiska, drugi zapira podajo skozi sredino).",
  rotacije: "Branilec, ki osvoji žogo, zamenja igralca, ki je izgubil; po vsaki seriji obvezna menjava branilcev.",
  intervali: "Serije po 2 min, 30 s menjava.",
  napake: [
    { napaka: "Sprejem z zaprtim telesom, žoga pod nogami.", popravek: "Sprejem z nogo, ki je dlje od branilca, telo odprto proti naslednji podaji." },
    { napaka: "Podaja soigralcu v senci branilca.", popravek: "Premik 1–2 m na robu, da se odpre podajna linija." },
  ],
  abc: {
    A: "6v2 ali 5v2 z 2 dotikoma.",
    B: "5v2, 2–3 dotiki.",
    C: "4v2 ali 5v2 brez omejitve dotikov.",
  },
  merila: ["Razcepna podaja vsaj 1-krat na serijo v vsaki mreži.", "Branilci v sredini ne dlje kot 1 serijo."],
});

const reakcijskiSprinti: Dopolnitev = {
  rotacije: "Branilci se menjajo po vsaki seriji ronda; pri šprintih vsi hkrati v svoji mreži.",
};

const planMinut: Dopolnitev = {
  del: "zakljucni",
  intervali: "Neprekinjeno, največ 8 min (garderoba, če je mraz).",
  rotacije: "Brez rotacij.",
  kognitivniCilj: "Igralec ve svojo vlogo in minute ter razume, zakaj je minutaža omejena (razvoj in obremenitev, ne kazen).",
  zacetniPolozaji: "Modri in Beli ločeno v polkrogu, trener z listom postave.",
  vloge: "Trener predstavi plan; kapetana ponovita ključno sporočilo za tekmo.",
  napake: [
    { napaka: "Plan minut nejasen – igralci ne vedo, kdaj vstopijo.", popravek: "Bloki po 10–15 min zapisani na listu, ki ga ima pomočnik na klopi." },
    { napaka: "Preveč informacij pred tekmo.", popravek: "Eno ključno sporočilo za tekmo (1 stavek)." },
  ],
  abc: {
    A: "Vloga in odgovornost na tekmi (vodenje linije, sprožilci).",
    B: "Vloga in ena konkretna naloga.",
    C: "Ena preprosta naloga in pohvala za trud – minute niso nagrada.",
  },
  merila: ["Vsak igralec zna povedati svoj blok minut.", "Kapetana pravilno ponovita ključno sporočilo."],
};

const standardne = (vsebina: string): Dopolnitev => ({
  del: "glavni",
  kognitivniCilj: "Vsak igralec brez opozorila zavzame svoje mesto in ve, koga ali kateri prostor pokriva.",
  zacetniPolozaji: "Kazenski prostor: 3 igralci v prostoru (prva vratnica, 6 m, druga vratnica), ostali ob nasprotnikih; 1 na robu, 1–2 zavarovanje za protinapad.",
  vloge: "Izvajalec, napadalci prve in druge vratnice, igralec na robu, zavarovanje; v obrambi conski igralci, pokrivalci, igralec za odbito žogo.",
  rotacije: "Ekipe izmenično napadajo in branijo; po 2 izvedbah menjava.",
  intervali: "Hoja in razlaga 3 min, nato izvedbe brez čakanja; največ ~5 udarcev z glavo na igralca.",
  napake: [
    { napaka: "Rob kazenskega prostora ostane prazen.", popravek: "Ime odgovornega igralca na listu; ob vsaki izvedbi ga trener pokliče, preden se žoga izvede." },
    { napaka: "Igralci gledajo samo žogo in izgubijo nasprotnika.", popravek: "Roka na nasprotniku, telo med nasprotnikom in golom." },
  ],
  abc: {
    A: `${vsebina}; vse različice in odločitev izvajalca glede na postavitev obrambe.`,
    B: `${vsebina}; osnovne različice.`,
    C: "Ena osnovna naloga (npr. rob ali zavarovanje), brez udarcev z glavo v gneči.",
  },
  merila: ["Vsi igralci zavzamejo mesto v < 10 s.", "V 4 izvedbah največ 1 nepokrit nasprotnik."],
});

// Ohlajanje v treningih 8.–11. 12. (že po 8.2) – manjkajo le položaji, vloge in napake.
const ohlajanjeOrg: Dopolnitev = {
  zacetniPolozaji: "Krog ob igrišču, trener med igralci.",
  vloge: "2–3 igralci odgovorijo, ostali dopolnijo.",
  napake: [{ napaka: "Trener govori več kot igralci.", popravek: "Vprašanje, 10 s tišine, odgovor pove igralec." }],
};

// --- Dopolnitve po treningih ------------------------------------------------

export const dopolnitve82: Record<string, Dopolnitve82> = {
  // 8. 12.: brez napak pri ohlajanju – sicer PDF preseže 4 strani (vaja 3 ne more začeti na novi strani).
  "2026-12-08": { vaje: { 5: { zacetniPolozaji: ohlajanjeOrg.zacetniPolozaji, vloge: ohlajanjeOrg.vloge } } },
  "2026-12-09": { vaje: { 5: ohlajanjeOrg } },
  "2026-12-11": { vaje: { 5: ohlajanjeOrg } },
  "2026-12-04": {
    ucniIzidi: {
      kaj: "Povratna in dvojna podaja ter tretji igralec kot rešitev, ko je podaja naprej zaprta.",
      odlocitev: "Kombinacija namesto duela, ko je soigralec prost (»kdo je bil prost?«).",
      prenos: "Na naslednji tekmi štejemo nepotrebne duele in kombinacije do obrnjenega igralca.",
    },
    vaje: {
      1: {
        del: "uvodni",
        zacetniPolozaji: "Pari na razdalji 8–10 m po polovici igrišča, en igralec z žogo.",
        vloge: "Podajalec in sprejemalec; sprejemalec pred sprejemom pogleda čez ramo.",
        napake: [
          { napaka: "Sprejem pod sabo, telo zaprto.", popravek: "Sprejem z nogo, ki je dlje od soigralca, v smer naslednje akcije." },
          { napaka: "Povratna podaja v noge namesto v tek.", popravek: "Podaja 1 m pred soigralca v smer gibanja." },
        ],
      },
      2: {
        del: "uvodni",
        zacetniPolozaji: "Napadalci enakomerno na robovih mreže, 2 branilca v sredini, žoga pri igralcu na robu.",
        vloge: "Napadalci na robu odpirajo kot med branilcema; branilca – eden pritiska, drugi zapira razcepno podajo.",
        napake: [
          { napaka: "Podaja soigralcu v senci branilca.", popravek: "Premik 1–2 m na robu, da se odpre linija." },
          { napaka: "Branilca pritiskata hkrati na žogo.", popravek: "Eden na žogo, drugi zapre sredino." },
        ],
      },
      3: {
        del: "glavni",
        zacetniPolozaji: "Na vsakem igrišču 5v5 v polju, 2 stranska jokerja na bočnih črtah, globinska jokerja (vratarja) na koncih.",
        vloge: "Ekipa v posesti: širina (jokerji), globina (igralec med linijami), tretji igralec obrnjen; ekipa brez žoge pritiska in zapira sredino.",
        napake: [
          { napaka: "Igralec z žogo išče samo podajo naprej in izgubi žogo v duelu.", popravek: "Ustavi: »kdo je bil prost?« – povratna podaja in tretji igralec." },
          { napaka: "Stranski jokerji se približajo žogi in zaprejo prostor.", popravek: "Jokerji na črti, 1 korak noter šele ob podaji." },
        ],
      },
      4: {
        del: "glavni",
        zacetniPolozaji: "Postavitev 1-4-3-3 pri gradnji: centralna branilca široko na robu kazenskega prostora, 6 pred njima, krila na širini.",
        vloge: "Vratar začne akcijo; 6 in 8-ki iščejo tretjega igralca; krila držijo širino; čakajoča ekipa rondo.",
        napake: [
          { napaka: "Vsi proti žogi – ni menjave strani.", popravek: "Krilo na nasprotni strani na črti; po 2 podajah na eni strani pogled na drugo." },
          { napaka: "Duel, ko je soigralec prost.", popravek: "Po akciji kratko vprašanje »kdo je bil prost?«, brez ustavljanja igre." },
        ],
      },
      5: {
        del: "zakljucni",
        zacetniPolozaji: "Krog ob igrišču.",
        vloge: "2–3 igralci odgovorijo na vprašanji, ostali dopolnijo.",
        napake: [{ napaka: "Trener govori več kot igralci.", popravek: "Vprašanje, 10 s tišine, odgovor pove igralec." }],
      },
    },
  },

  "2026-12-15": {
    ucniIzidi: {
      kaj: "Zasedenost 5 kanalov in dolga podaja po tleh za menjavo strani.",
      odlocitev: "Kdaj žogo obdržati na eni strani (privabiti) in kdaj menjati stran (druga stran prosta).",
      prenos: "Na tekmi štejemo menjave strani, ki pripeljejo do napada na prosti strani (cilj ≥ 6 na tekmo).",
    },
    vaje: {
      1: {
        del: "uvodni",
        kognitivniCilj: "Pred sprejemom igralec pogleda, kam bo naslednja podaja, in se orientira s prvim dotikom.",
        intervali: "3 min + 7 min neprekinjeno.",
        zacetniPolozaji: "Pari na širini polovice igrišča, najprej 10 m, nato 25–30 m narazen.",
        vloge: "Podajalec (dolga podaja po tleh) in sprejemalec (orientiran sprejem stran od navideznega nasprotnika).",
        rotacije: "Po 5 podajah menjava podajne noge (desna/leva).",
        napake: [
          { napaka: "Stojna noga predaleč, žoga se dvigne.", popravek: "Stojna noga ob žogi, telo nad žogo, udarec s sredino narta." },
          { napaka: "Sprejem v mirovanju.", popravek: "Sprejem v gibanju v smer naslednje podaje." },
        ],
        abc: {
          A: "25–30 m, 2 dotika.",
          B: "20–25 m, 2–3 dotiki.",
          C: "15–20 m, brez omejitve dotikov; tehnika pred razdaljo.",
        },
        merila: ["≥ 70 % podaj po tleh pride do soigralca brez koraka v stran (A).", "Vsak igralec izvede vsaj 10 podaj s šibkejšo nogo."],
      },
      2: {
        del: "glavni",
        kognitivniCilj: "Igralec prepozna, da je stran z žogo zaprta (nasprotniki zgoščeni), in poišče prosto stran.",
        intervali: "3 serije × 4 min, 1 min aktivni odmor.",
        zacetniPolozaji: "5v5 v polju, 2 stranska jokerja na bočnih črtah, globinski joker (vratar) na vsakem koncu.",
        vloge: "Ekipa v posesti: 1 igralec vedno na nasprotni strani; jokerji držijo širino; brez žoge: kompaktno proti žogi.",
        rotacije: "Stranska jokerja se zamenjata vsake 2 min.",
        napake: [
          { napaka: "Vsi igralci se zgostijo ob žogi.", popravek: "Ustavi in pokaži prazno stran – en igralec jo drži na širini." },
          { napaka: "Menjava strani prepočasna (3+ dotiki).", popravek: "Pravilo: ko je menjava odprta, največ 2 dotika." },
        ],
        abc: {
          A: "Največ 2 dotika; točka za menjavo strani v 3 podajah.",
          B: "3 dotiki; točka za menjavo strani.",
          C: "Brez omejitve dotikov; joker obvezno po 4 podajah na eni strani.",
        },
        merila: ["≥ 3 menjave strani na serijo na igrišče.", "Izgube žoge po zgostitvi ob žogi se zmanjšajo iz 1. v 3. serijo."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Igralec ve, kateri kanal zaseda glede na položaj žoge in soigralcev (nikoli 2 v istem kanalu).",
        intervali: "5 tekem × 4 min, menjava 30 s.",
        zacetniPolozaji: "Ekipa v posesti 1-4-3-3: bočna na širini, krila/8-ki v polovičnih prostorih, 9 v sredini; čakajoča ekipa ob strani v 2 rondih.",
        vloge: "Bočna in krila – širina; 8-ki – polovični prostori; 9 – globina; 6 in centralna branilca – menjava strani.",
        rotacije: "2 menjavi na ekipo vsake 3 min; zmagovalec ostane.",
        napake: [
          { napaka: "Dva igralca v istem kanalu.", popravek: "Kanali označeni s stožci – trener zakliče »kanal!«, igralec se premakne." },
          { napaka: "Po izgubi žoge so igralci razpršeni na širini.", popravek: "Igralci v sredini takoj kompaktno (PO1/PO2)." },
        ],
        abc: {
          A: "Gol po menjavi strani šteje dvojno.",
          B: "Enako; trener med igro kliče kanale.",
          C: "V mešani ekipi C igralec v kanalu ob črti (jasna referenca).",
        },
        merila: ["Vsaj 4 od 5 kanalov zasedenih ob gradnji (opazovanje pomočnika).", "≥ 2 zaključka po menjavi strani na tekmo."],
      },
      4: ohlajanje("kdaj je bila druga stran prosta"),
    },
  },

  "2026-12-17": {
    ucniIzidi: {
      kaj: "Brez navodil v igri uporabiti vse 4 vsebine meseca (povratna, dvojna podaja, tretji igralec, širina in globina).",
      odlocitev: "Igralec sam izbere kombinacijo namesto duela, ko je soigralec prost.",
      prenos: "Primerjava števila nepotrebnih duelov in kombinacij z izhodiščem; ponovna meritev po odmoru (interna igra 23. 1.).",
    },
    vaje: {
      1: {
        ...rondoAktivacija("brez navodil trenerja"),
        intervali: "4 min ogrevanje + 5 serij po 2 min, vključno s 1 min prehoda.",
        merila: ["Točke (razcepne podaje + 10 podaj) zapisane za vsako mrežo.", "Primerjava s 4. 12."],
      },
      2: {
        del: "glavni",
        kognitivniCilj: "Igralec brez trenerjevega opozorila prepozna, kdaj je pravi trenutek za vtek v končno cono.",
        intervali: "3 serije × 4 min, 1 min odmor.",
        zacetniPolozaji: "6v6 na vsakem igrišču, ekipa v posesti začne v svoji tretjini, končna cona prazna.",
        vloge: "Ekipa v posesti: širina, globina, tretji igralec; ekipa brez žoge brani končno cono.",
        rotacije: "Po vsaki seriji nasprotnik z drugega igrišča.",
        napake: [
          { napaka: "Vtek v cono prezgodaj (zaprta žoga).", popravek: "Po seriji vprašanje: »Je imel soigralec čas za podajo?«" },
          { napaka: "Ni podpore igralcu z žogo.", popravek: "Po seriji: »Kdo je bil tretji?«" },
        ],
        abc: {
          A: "Točka samo po kombinaciji (dvojna podaja ali tretji igralec).",
          B: "Vsaka točka velja, kombinacija dvojno.",
          C: "Vsaka točka velja.",
        },
        merila: ["Trener ne korigira med igro.", "Vsaka ekipa doseže ≥ 1 točko po kombinaciji."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Igra brez navodil – trener meri, ali so odločitve postale samostojne.",
        intervali: "3 tekme × 5 min + 30 s menjave, vključno z 1 min prehoda.",
        zacetniPolozaji: "1-4-3-3 pri gradnji iz vratarja; čakajoča ekipa rondo ob strani.",
        vloge: "Pomožni trener za vsako ekipo šteje nepotrebne duele in kombinacije do obrnjenega igralca.",
        rotacije: "2 menjavi na ekipo vsake 3 min.",
        napake: [
          { napaka: "Trener ustavlja igro in s tem pokvari meritev.", popravek: "Samo štetje – korekcije šele po turnirju." },
          { napaka: "Štetje nedosledno med pomočniki.", popravek: "Pred začetkom 1 primer »nepotrebnega duela« in »kombinacije« za vse merilce." },
        ],
        abc: {
          A: "Merimo enako za vse – rezultat po ekipah.",
          B: "Enako.",
          C: "V mešani ekipi – rezultat C igralcev zapišemo ločeno (razvojna primerjava, ne selekcija).",
        },
        merila: ["Zapisani kazalniki za vse 3 ekipe.", "Cilj: manj nepotrebnih duelov kot 4. 12. (izhodišče)."],
      },
      4: ohlajanje("katera od 4 vsebin ti gre najbolje"),
    },
  },

  "2026-12-18": {
    ucniIzidi: {
      kaj: "Tehnična kakovost (sprejem, podaja z obema nogama, žongliranje) v tekmovalni obliki.",
      odlocitev: "Igralec sam izbere pravilo igre in ga uporabi v igri (odgovornost za učenje).",
      prenos: "Rezultati tehničnih izzivov so izhodišče za ponovitev v pripravah; v turnirju štejemo kombinacije po izbranem pravilu.",
    },
    vaje: {
      1: {
        del: "uvodni",
        kognitivniCilj: "Igralec sam oceni svoj rezultat in si postavi cilj za ponovitev v januarju.",
        intervali: "6 postaj × 3 min 30 s, menjava 30 s (vključno z 2 min prehoda na turnir).",
        zacetniPolozaji: "6 skupin po 6, vsaka ob svoji postaji.",
        vloge: "Izvajalec, števec (zapisuje rezultat), čakajoči igralci izvajajo ponovitve.",
        rotacije: "Skupine v smeri urinega kazalca vsake 3,5 min.",
        napake: [
          { napaka: "Hitrost pred kakovostjo.", popravek: "Šteje le pravilna izvedba." },
          { napaka: "Izogibanje šibkejši nogi.", popravek: "Polovica poskusov obvezno s šibkejšo nogo; pohvala za poskus." },
        ],
        abc: {
          A: "Vrata 1 m na 15 m, sprejem pod aktivnim pritiskom.",
          B: "Vrata 1,5 m na 12 m.",
          C: "Vrata 2 m na 10 m, pasiven pritisk.",
        },
        merila: ["Rezultat vsakega igralca zapisan (osebni cilj, ne lestvica).", "Vsak igralec ≥ 5 poskusov s šibkejšo nogo."],
      },
      2: {
        del: "glavni",
        kognitivniCilj: "Ekipa skupaj izbere pravilo in ga načrtno uporabi (kdo bo tretji igralec, kdo bo menjal stran).",
        intervali: "6 tekem × 4 min, zmagovalec ostane, vključno z 1 min prehoda.",
        zacetniPolozaji: "1-4-3-3; kapetan pred tekmo pove izbrano pravilo.",
        vloge: "Kapetan izbere pravilo; ekipa ga izvaja; čakajoča ekipa rondo.",
        rotacije: "2 menjavi na ekipo vsake 3 min.",
        napake: [
          { napaka: "Pravilo izbrano, a se v igri ne uporablja.", popravek: "Po tekmi kapetan pove, kolikokrat so ga uporabili." },
          { napaka: "Trener korigira – izgubi se veselje do igre.", popravek: "Trener samo spodbuja." },
        ],
        abc: {
          A: "Izbrano pravilo + največ 3 dotiki.",
          B: "Izbrano pravilo.",
          C: "Izbrano pravilo; C igralec lahko izbere svoje pravilo ekipe enkrat.",
        },
        merila: ["Vsaka ekipa doseže ≥ 1 točko po izbranem pravilu.", "Vsi igralci odigrajo podobno število minut."],
      },
      3: ohlajanje("kaj si se ta mesec naučil"),
    },
  },

  "2027-01-11": {
    ucniIzidi: {
      kaj: "Izhodiščne meritve (rast, VIFT) in varen povratek k žogi po odmoru.",
      odlocitev: "Igralec zna oceniti svojo obremenitev (RPE 1–10) in poročati o počutju.",
      prenos: "VIFT določi individualne razdalje intervalnega teka 13. 1.; rast določi odmik od PHV in prilagoditve C/B.",
    },
    vaje: {
      1: {
        del: "uvodni",
        kognitivniCilj: "Igralec razume, zakaj merimo rast (prilagoditev obremenitve, ne selekcija).",
        intervali: "3 postaje × 6 min 40 s.",
        zacetniPolozaji: "3 skupine po 12 ob svojih postajah.",
        vloge: "Trener 1 – višini, trener 2 – masa in dnevniki, igralci na 3. postaji samostojno s podajami.",
        rotacije: "Skupine po 6 min 40 s na naslednjo postajo.",
        napake: [
          { napaka: "Meritev v obutvi ali na neravni podlagi.", popravek: "Brez obutve, ravna podlaga, 2 meritvi, povprečje." },
          { napaka: "Rezultati glasno med igralci.", popravek: "Rezultati samo trenerju – zdravstveni podatki ostanejo zaupni (lokalno v napravi)." },
        ],
        abc: { A: "Enako za vse.", B: "Enako za vse.", C: "Enako za vse; pri C igralcih ocena rastnega sunka posebej pomembna." },
        merila: ["Vsi igralci izmerjeni (2 meritvi, razlika ≤ 0,5 cm).", "Podatki vneseni lokalno, ne v skupni dokument."],
      },
      2: {
        del: "uvodni",
        kognitivniCilj: "Igralec si zapomni zaporedje standardiziranega ogrevanja (ponovimo ga pred vsakim testom).",
        intervali: "8 + 4 + 3 min neprekinjeno.",
        zacetniPolozaji: "6 vrst po 6 na polovici VU.",
        vloge: "Vsi izvajajo; trener vodi tempo.",
        rotacije: "Brez rotacij – vse vrste hkrati.",
        napake: [
          { napaka: "Maksimalni šprinti pred testom.", popravek: "Progresivni teki do 85 % – ne več." },
          { napaka: "Odmori predolgi – telo se ohladi.", popravek: "Neprekinjeno, hoja nazaj kot odmor." },
        ],
        abc: { A: "Polno ogrevanje.", B: "Polno ogrevanje.", C: "Polno ogrevanje, poudarek na tehniki." },
        merila: ["Ogrevanje enako kot v T8 (zapisano zaporedje).", "Konec točno ob 35'."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Igralec vztraja do konca maksimalnega testa in pozna svojo stopnjo.",
        intervali: "Test ~19 min + 3 min hoje po testu (prehod).",
        zacetniPolozaji: "12 igralcev na vsaki progi na startni črti, razmik 1,5 m.",
        vloge: "Tekači; 3 merilci (en na progo) beležijo izstope; trener vodi zvočni signal.",
        rotacije: "Brez rotacij – vsak teče do izstopa.",
        napake: [
          { napaka: "Igralec prehiti signal in se ustavi pred črto.", popravek: "Tempo po signalu – ne prej, ne kasneje." },
          { napaka: "Izstop ni pravilno zabeležen.", popravek: "Igralec ob izstopu pove ime, merilec takoj zapiše zadnjo celo stopnjo." },
        ],
        abc: {
          A: "Test do izčrpanja.",
          B: "Test do izčrpanja.",
          C: "Test do izčrpanja; ob bolečini (rast) prekinitev in opomba.",
        },
        merila: ["VIFT zapisan za vse igralce.", "Po testu hoja, nihče ne sede."],
      },
      4: {
        ...rondoAktivacija("ponovni stik z žogo"),
        del: "glavni",
        intervali: "Serije po 2 min z menjavo branilcev, skupaj ~16 min; nizka intenzivnost po testu.",
      },
      5: {
        del: "zakljucni",
        kognitivniCilj: "Igralec razume RPE in vprašalnik o počutju ter zakaj omejujemo minute.",
        zacetniPolozaji: "Polkrog ob igrišču ali garderoba.",
        vloge: "Trener predstavi cilje priprav; igralci vprašajo.",
        intervali: "3 min hoja + 8 min sestanek.",
        rotacije: "Brez rotacij.",
        napake: [{ napaka: "Predolg sestanek na mrazu.", popravek: "Sestanek v garderobi, največ 8 min." }],
        abc: { A: "Cilji priprav in osebni cilj.", B: "Cilji priprav in osebni cilj.", C: "Cilji priprav; osebni cilj s pomočjo trenerja." },
        merila: ["Vsak igralec zna razložiti RPE 1–10.", "Vsi igralci vedo datum prve tekme."],
      },
    },
  },

  "2027-01-13": {
    ucniIzidi: {
      kaj: "Povratna podaja in tretji igralec pri preigravanju pritiska; individualno dozirana aerobna moč.",
      odlocitev: "Ko je naprej zaprto – povratna podaja in tretji igralec namesto duela.",
      prenos: "Na tekmi 16. 1. izhodiščna meritev kazalnikov prioritete 1 (nepotrebni dueli, kombinacije do obrnjenega igralca).",
    },
    vaje: {
      1: {
        del: "uvodni",
        kognitivniCilj: "Tretji igralec začne gibanje, ko je povratna podaja na poti.",
        intervali: "6 min FIFA 11+ + 9 min vzorec.",
        zacetniPolozaji: "6 trikotnikov 12 m, po 2 igralca na vsakem vogalu.",
        vloge: "A (začne), B (stena, povratna podaja), C (tretji igralec, vodi naprej).",
        rotacije: "Vsak sledi svoji podaji na naslednje mesto.",
        napake: [
          { napaka: "Povratna podaja v zadnjo nogo.", popravek: "Podaja v sprednjo nogo soigralca, ki gleda naprej." },
          { napaka: "Tretji igralec stoji.", popravek: "Gibanje ob podaji steni, sprejem v teku." },
        ],
        abc: { A: "Vse 1 dotik, 12 m.", B: "Stena 1 dotik, ostali 2.", C: "2 dotika, 10 m." },
        merila: ["≥ 80 % kombinacij brez napake (A).", "Pogled čez ramo pred sprejemom pri vsakem igralcu."],
      },
      2: {
        del: "glavni",
        kognitivniCilj: "Igralec razporedi tempo (enakomerno) in pozna svojo skupino VIFT.",
        intervali: "2 seriji × 6 min (15 s / 15 s), 3 min hoje in pitja; vključno s 3 min prehoda.",
        zacetniPolozaji: "3 skupine na startni črti, stožci na individualni razdalji (60 / 67 / 74 m).",
        vloge: "Tekači; trener daje signal; pomočnik spremlja doseganje stožcev.",
        rotacije: "Prehod v nižjo skupino po 2 nedoseženih stožcih.",
        napake: [
          { napaka: "Šprint na začetku, kasneje ne doseže stožca.", popravek: "Enakomeren tempo – stožec dosežeš ob signalu, ne prej." },
          { napaka: "Igralec ostane v previsoki skupini.", popravek: "2-krat zapored ne doseže → nižja skupina." },
        ],
        abc: {
          A: "Skupina po VIFT (običajno 2 ali 3).",
          B: "Skupina po VIFT.",
          C: "Skupina po VIFT; pri rastnem sunku −10 % razdalje.",
        },
        merila: ["≥ 90 % ponovitev doseže stožec.", "RPE po vaji 6–7."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Igralec prepozna zaprto podajo naprej in poišče tretjega igralca, ki je obrnjen.",
        intervali: "3 serije × 5 min, 1,5 min aktivnega odmora; vključno z 2 min prehoda.",
        zacetniPolozaji: "5v5 v polju, stranska jokerja na bočnih črtah, globinska jokerja (vratarja) na koncih.",
        vloge: "Ekipa v posesti: tretji igralec, širina (jokerji); ekipa brez žoge pritiska.",
        rotacije: "Stranska jokerja vsake 2 min.",
        napake: [
          { napaka: "Duel, ko je soigralec prost.", popravek: "Po akciji: »kdo je bil prost?«" },
          { napaka: "Jokerji zapirajo prostor.", popravek: "Jokerji na črti (N5)." },
        ],
        abc: {
          A: "2 dotika; točka za igro od jokerja do jokerja s tretjim igralcem.",
          B: "3 dotiki.",
          C: "Brez omejitve; C igralec v mešani ekipi ima vlogo jokerja 1 serijo.",
        },
        merila: ["≥ 2 kombinaciji s tretjim igralcem na serijo na igrišče.", "Manj izgub žoge v duelu kot v 1. seriji."],
      },
      4: {
        del: "glavni",
        kognitivniCilj: "Igralec v strukturi 1-4-3-3 ve, kje je prost soigralec, preden prejme žogo.",
        intervali: "6 tekem × 3,5 min, zmagovalec ostane.",
        zacetniPolozaji: "1-4-3-3 pri gradnji iz vratarja; čakajoča ekipa rondo 6v3 ob strani.",
        vloge: "Vratar začne; centralna branilca široko; 6 med linijama; krila na širini.",
        rotacije: "2 menjavi na ekipo vsake 3 min.",
        napake: [
          { napaka: "6 se skrije za nasprotnikom.", popravek: "6 se premakne v linijo med nasprotnikoma (N1)." },
          { napaka: "Duel namesto proste podaje.", popravek: "Kratko vprašanje po akciji." },
        ],
        abc: {
          A: "Gol po kombinaciji dvojno.",
          B: "Enako.",
          C: "C igralci v mešani ekipi – jasna pozicija (krilo ali bočni).",
        },
        merila: ["≥ 3 kombinacije do obrnjenega igralca na tekmo.", "RPE 6–7 (zmerna obremenitev)."],
      },
      5: ohlajanje("RPE in primerjava s pričakovanim"),
    },
  },

  "2027-01-14": {
    ucniIzidi: {
      kaj: "Tehnika osnovnih vaj moči in izhodiščne vrednosti šprinta 30 m in CMJ.",
      odlocitev: "V 3v3 + 1: povratna podaja jokerju, nato napad prostora namesto duela.",
      prenos: "Meritve se ponovijo v T8; v 3v3 štejemo uspešne uporabe jokerja.",
    },
    vaje: {
      1: fifa11("1. in 2. del"),
      2: {
        del: "glavni",
        kognitivniCilj: "Igralec ve, da test zahteva največji napor, in se zbere pred vsakim poskusom.",
        intervali: "3 postaje × 7 min, vključno z 2 min prehoda na program moči.",
        zacetniPolozaji: "3 skupine po 12 ob postajah (šprint, CMJ, aktivna postaja).",
        vloge: "Tekač/skakalec, merilec (telefon na stativu), čakajoči na aktivni postaji.",
        rotacije: "Skupine vsakih 7 min.",
        napake: [
          { napaka: "Start s premikom nazaj.", popravek: "Start iz mirovanja 0,5 m za črto, brez zibanja." },
          { napaka: "CMJ z zamahom kolen ob doskoku.", popravek: "Roke na bokih, doskok na isto mesto." },
        ],
        abc: { A: "Enako za vse.", B: "Enako za vse.", C: "Enako; rezultat primerjamo z biološko starostjo, ne z A." },
        merila: ["Vsi igralci 2 šprinta in 3 CMJ.", "Snemanje pravokotno na ciljno črto."],
      },
      3: programMoci("Osnovni program"),
      4: {
        del: "glavni",
        kognitivniCilj: "Igralec prepozna, kdaj je joker boljša rešitev kot duel.",
        intervali: "3 serije × 2 min, odmor 2 min.",
        zacetniPolozaji: "3v3 v polju, joker v sredini, ekipi na končnih conah.",
        vloge: "Napad, obramba, joker (vedno z ekipo v posesti).",
        rotacije: "Po vsaki seriji nov joker.",
        napake: [
          { napaka: "Po izgubi žoge hoja.", popravek: "Takoj pritisk (PO2), 3 s pravilo." },
          { napaka: "Podaja jokerju, nato stoji.", popravek: "Po podaji takoj napad prostora (N2)." },
        ],
        abc: { A: "2 dotika jokerja.", B: "Joker brez omejitve.", C: "Igrišče 20 × 16 m." },
        merila: ["≥ 1 točka po jokerju na serijo.", "Visoka intenzivnost v vseh serijah (RPE ≥ 7)."],
      },
      5: ohlajanje("RPE"),
    },
  },

  "2027-01-15": {
    ucniIzidi: {
      kaj: "Osnovna organizacija standardnih situacij in struktura gradnje 1-4-3-3.",
      odlocitev: "Kje stojim in koga/kateri prostor pokrivam ob kotu in prostem udarcu.",
      prenos: "Na tekmi 16. 1.: število nepokritih nasprotnikov pri standardnih situacijah (cilj 0) in izhodiščna meritev prioritete 1.",
    },
    vaje: {
      1: { ...rondoAktivacija("hitrost odločitve"), ...reakcijskiSprinti, intervali: "5 min FIFA 11+, 4 × 2 min rondo, 4 reakcijski šprinti 5 m." },
      2: {
        del: "glavni",
        kognitivniCilj: "Igralec pozna svoje mesto v strukturi gradnje za tekmo.",
        intervali: "2 × 6 min, 2 min odmor.",
        zacetniPolozaji: "Postave za tekmo: centralna branilca široko, 6 med njima, krila na širini.",
        vloge: "Začetna postava gradi, rezerve pritiskajo na pol hitrosti.",
        rotacije: "Po 1. seriji menjava gradnje in pritiska.",
        napake: [
          { napaka: "Centralna branilca preblizu.", popravek: "Širina kazenskega prostora." },
          { napaka: "Previsoka intenzivnost (MD-1).", popravek: "Pritisk na pol hitrosti." },
        ],
        abc: { A: "Modri: postava za tekmo.", B: "Beli: postava za tekmo.", C: "Beli: jasna pozicija, 1 naloga." },
        merila: ["Struktura vidna pri vsaki gradnji.", "RPE ≤ 4."],
      },
      3: standardne("Kot in prosti udarec v obrambi in napadu"),
      4: planMinut,
    },
  },

  "2027-01-18": {
    ucniIzidi: {
      kaj: "Sprejem z odprtim telesom in prvi dotik stran od pritiska.",
      odlocitev: "Obrat, ko je prostor, povratna podaja, ko je branilec preblizu.",
      prenos: "Na naslednji tekmi štejemo izgube žoge po sprejemu pod pritiskom.",
    },
    vaje: {
      1: fifa11("1. in 2. del, stopnja 1→2"),
      2: {
        del: "glavni",
        kognitivniCilj: "Pogled čez ramo tik preden podajalec poda – odločitev pred sprejemom.",
        intervali: "3 serije × 4 ponovitve na vlogo, ~12 min.",
        zacetniPolozaji: "Podajalec na enem koncu kanala, sprejemalec v sredini, branilec 1 m za njim, prejemnik na drugem koncu.",
        vloge: "Podajalec, sprejemalec, branilec (pasiven → polaktiven → aktiven), prejemnik.",
        rotacije: "Menjava vlog po 4 ponovitvah.",
        napake: [
          { napaka: "Sprejem z nogo bližje branilcu.", popravek: "Sprejem z nogo, ki je dlje od branilca." },
          { napaka: "Obrat, ko je branilec preblizu.", popravek: "Povratna podaja podajalcu – racionalna rešitev." },
        ],
        abc: { A: "Aktiven branilec že v 2. seriji.", B: "Po programu.", C: "Pasiven branilec 2 seriji." },
        merila: ["≥ 70 % uspešnih obratov/povratnih podaj v 3. seriji.", "Pogled čez ramo pri vsakem sprejemu."],
      },
      3: { ...programMoci("Stopnja 2"), intervali: "2 kroga po programu, vključno z 2 min prehoda." },
      4: {
        del: "glavni",
        kognitivniCilj: "Joker kot rešitev, ko je naprej zaprto.",
        intervali: "4 serije × 2,5 min, odmor 2 min.",
        zacetniPolozaji: "3v3 v polju, joker v sredini.",
        vloge: "Napad, obramba, joker.",
        rotacije: "Po vsaki seriji nov joker.",
        napake: [
          { napaka: "Po izgubi žoge hoja.", popravek: "Takoj pritisk (PO2)." },
          { napaka: "Duel namesto jokerja.", popravek: "Vprašanje po seriji: »Kdaj je bil joker prost?«" },
        ],
        abc: { A: "Joker 2 dotika.", B: "Joker brez omejitve.", C: "Manjše igrišče (20 × 16 m)." },
        merila: ["≥ 1 točka po jokerju na serijo.", "RPE ≥ 7."],
      },
      5: {
        ...ohlajanje("RPE"),
        kognitivniCilj: "Igralci z malo minutami dopolnijo obremenitev; vsi poročajo RPE.",
        vloge: "Dopolnilna skupina (< 20 min na tekmi) igra 3v3; ostali ohlajanje.",
      },
    },
  },

  "2027-01-20": {
    ucniIzidi: {
      kaj: "Gradnja 1-4-3-3 proti pritisku: številčna prednost, povratna podaja vratarju, tretji igralec.",
      odlocitev: "Kdaj vtek v globino (odprta žoga) in kdaj povratna podaja in menjava strani.",
      prenos: "Na interni igri 23. 1. štejemo kombinacije do obrnjenega igralca in nepotrebne duele.",
    },
    vaje: {
      1: {
        del: "uvodni",
        kognitivniCilj: "Tretji igralec se odpre ob povratni podaji, ne prej.",
        intervali: "6 min FIFA 11+ + 9 min romb.",
        zacetniPolozaji: "6 rombov (stranica 12 m), po 1–2 igralca na vogalu.",
        vloge: "A, B (povratna podaja), C (tretji igralec), D (menjava strani).",
        rotacije: "Vsak sledi svoji podaji.",
        napake: [
          { napaka: "Tretji igralec se odpre prezgodaj.", popravek: "Gibanje ob povratni podaji – časovna usklajenost." },
          { napaka: "Menjava strani po zraku.", popravek: "Podaja po tleh, na pravo nogo." },
        ],
        abc: { A: "1 dotik.", B: "2 dotika.", C: "Brez omejitve, krajša stranica (10 m)." },
        merila: ["≥ 80 % kombinacij brez napake.", "Konec ob 15'."],
      },
      2: {
        del: "glavni",
        kognitivniCilj: "Enakomeren tempo pri 90 % VIFT.",
        intervali: "2 seriji × 7 min (15 s / 15 s), 3 min hoje; vključno s 3 min prehoda.",
        zacetniPolozaji: "3 skupine na startni črti, stožci na 64 / 71 / 79 m.",
        vloge: "Tekači, trener (signal), pomočnik (doseganje stožcev).",
        rotacije: "Prehod v nižjo skupino po 2 nedoseženih stožcih.",
        napake: [
          { napaka: "Šprint na začetku.", popravek: "Stožec ob signalu, ne prej." },
          { napaka: "Previsoka skupina.", popravek: "2-krat ne doseže → nižja skupina." },
        ],
        abc: { A: "Skupina po VIFT.", B: "Skupina po VIFT.", C: "Skupina po VIFT; pri rastnem sunku −10 %." },
        merila: ["≥ 90 % ponovitev doseže stožec.", "RPE 7."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Vtek ob pravem trenutku – ko ima soigralec z žogo čas za podajo.",
        intervali: "4 serije × 4 min, odmor 1,5 min; vključno z 2 min prehoda.",
        zacetniPolozaji: "6v6 na vsakem igrišču, končni coni 5 m prazni.",
        vloge: "Širina (1 igralec na vsaki strani), globina (vtek), tretji igralec.",
        rotacije: "Po 2. seriji drug nasprotnik.",
        napake: [
          { napaka: "Vtek ob zaprti žogi – ofsajd ali izguba.", popravek: "Vtek šele, ko je soigralec obrnjen in nepokrit." },
          { napaka: "Ni širine.", popravek: "Po en igralec na vsaki strani (N5)." },
        ],
        abc: { A: "Točka samo po vteku iz globine.", B: "Vsaka točka.", C: "Končna cona 6 m." },
        merila: ["≥ 2 točki po pravočasnem vteku na serijo.", "Manj ofsajdov/izgub po vteku kot v 1. seriji."],
      },
      4: {
        del: "glavni",
        kognitivniCilj: "Igralec prepozna številčno prednost pri gradnji in izbere prostega igralca (tudi vratarja).",
        intervali: "3 serije × 6 min, odmor 1 min.",
        zacetniPolozaji: "Modri vratar + 4 branilci + 6 + dva 8 v 1-4-3; rdeči 3 napadalci + 3 vezni; joker 9 v ciljni coni.",
        vloge: "Vratar (11. igralec), centralna branilca široko, 6 med njima, 8-ki tretji igralec; rdeči pritiskajo.",
        rotacije: "Rezerve zamenjajo rdeče po vsaki seriji; po 2. seriji zamenjava vezistov.",
        napake: [
          { napaka: "Strah pred povratno podajo vratarju.", popravek: "Vratar je 11. igralec – povratna podaja je del gradnje." },
          { napaka: "6 se ne spusti proti pritisku z dvema.", popravek: "6 med centralna branilca – 3 proti 2." },
        ],
        abc: { A: "Rdeči pritiskajo s 6.", B: "Rdeči pritiskajo s 5.", C: "Rdeči s 4, več časa za odločitev." },
        merila: ["≥ 50 % akcij pride do ciljne cone.", "Povratna podaja vratarju brez izgube žoge."],
      },
      5: ohlajanje("kdaj je bila povratna podaja vratarju prava odločitev"),
    },
  },

  "2027-01-22": {
    ucniIzidi: {
      kaj: "Pospešek in reakcija; odločanje v prehodu v napad v številčni prednosti.",
      odlocitev: "Vezati branilca z vodenjem in podati ob pravem trenutku.",
      prenos: "Na interni igri štejemo prehode z zaključkom v 10 s.",
    },
    vaje: {
      1: sprintAbeceda,
      2: {
        del: "glavni",
        kognitivniCilj: "Reakcija na vizualni signal, ne na soigralca.",
        intervali: "4 × 10 m, 3 × lovljenje, 2 × 20 m; popoln odmor (hoja nazaj); vključno z 2 min prehoda.",
        zacetniPolozaji: "6 prog po 20 m, igralci v vrstah na startu.",
        vloge: "Tekač, lovec (pri lovljenju), čakajoči.",
        rotacije: "Menjava lovca in bežečega po vsaki ponovitvi.",
        napake: [
          { napaka: "Dolgi prvi koraki.", popravek: "Prvi 3 koraki kratki in močni." },
          { napaka: "Reakcija na soigralca.", popravek: "Pogled na trenerja, signal z roko." },
        ],
        abc: { A: "Polno.", B: "Polno.", C: "Lovljenje z 3 m prednosti." },
        merila: ["Vsi igralci popoln odmor.", "Kakovost prvih korakov pri ≥ 80 % igralcev."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Prvi pogled naprej po osvojitvi in odločitev: vodenje v branilca ali podaja.",
        intervali: "3 serije × 6 min, odmor 2 min.",
        zacetniPolozaji: "Modri v vrstah na sredini, rdeči branilci pred golom; vratarja v golih.",
        vloge: "Trije napadalci (vodenje v sredini, dva široko), dva branilca, nov igralec v valu.",
        rotacije: "Menjava barv po 2. seriji.",
        napake: [
          { napaka: "Podaja prezgodaj – branilec ni vezan.", popravek: "Vodi v branilca, poda šele, ko se odloči." },
          { napaka: "Zunanja napadalca tečeta proti žogi.", popravek: "Široko – raztegniti obrambo." },
        ],
        abc: { A: "Zaključek v 8 s.", B: "Zaključek v 10 s.", C: "Zaključek v 12 s." },
        merila: ["≥ 50 % akcij 3v2 z zaključkom.", "Prvi pogled naprej pri vsaki akciji (opazovanje)."],
      },
      4: { ...ohlajanje("napoved interne igre"), vloge: "Trener napove ekipe A, B, C in nalogo opazovanja." },
    },
  },

  "2027-01-23": {
    ucniIzidi: {
      kaj: "Prenos racionalne igre v posesti v igro na celem igrišču.",
      odlocitev: "Kombinacija namesto duela, ko je soigralec prost.",
      prenos: "Druga meritev kazalnikov prioritete 1; primerjava s tekmo 16. 1.",
    },
    vaje: {
      1: {
        del: "uvodni",
        kognitivniCilj: "Rutina pred tekmo – igralec jo pozna brez navodil.",
        intervali: "6 + 5 + 6 min.",
        zacetniPolozaji: "Ekipe ločeno na polovici VU.",
        vloge: "Kapetan vodi ogrevanje svoje ekipe.",
        rotacije: "Brez rotacij – ekipe ločeno.",
        napake: [{ napaka: "Rutina se spremeni.", popravek: "Ista rutina kot pred tekmo zimske lige." }],
        abc: { A: "Kapetan vodi.", B: "Kapetan vodi.", C: "Enako v mešani ekipi." },
        merila: ["Ogrevanje brez trenerjevih navodil.", "Konec ob 17'."],
      },
      2: {
        del: "glavni",
        kognitivniCilj: "Igralec brez navodil izbere kombinacijo; opazovalci analizirajo eno odločitev.",
        intervali: "3 × 20 min, 4 min menjave.",
        zacetniPolozaji: "1-4-3-3 v strukturi tekme; čakajoča ekipa rondo nato opazovanje.",
        vloge: "Trener 1 šteje duele, trener 2 kombinacije; čakajoča ekipa opazuje.",
        rotacije: "A–B, B–C, A–C.",
        napake: [
          { napaka: "Ustavljanje igre.", popravek: "Le kratke individualne korekcije." },
          { napaka: "Opazovalci ne spremljajo.", popravek: "Vsak opazovalec ima 1 nalogo." },
        ],
        abc: { A: "Merimo enako.", B: "Merimo enako.", C: "Mešane ekipe – rezultat C ločeno (razvoj)." },
        merila: ["Kazalniki zapisani za vse 3 tekme.", "Vsak igralec 40 min."],
      },
      3: ohlajanje("primerjava številk s tekmo 16. 1."),
    },
  },

  "2027-01-25": {
    ucniIzidi: {
      kaj: "Tretji igralec pod aktivnim pritiskom; protipritisk v 5 s.",
      odlocitev: "Stena: povratna podaja (branilec blizu) ali obrat (branilec daleč).",
      prenos: "Na tekmi štejemo protipritiske v 5 s z osvojitvijo.",
    },
    vaje: {
      1: fifa11("1. in 2. del, stopnja 2"),
      2: {
        del: "glavni",
        kognitivniCilj: "Stena pogleda čez ramo in odloči: povratna podaja ali obrat.",
        intervali: "Serija 1 4 min, serija 2 4 min + 5 min ponovitve z rotacijo vlog.",
        zacetniPolozaji: "Podajalec na dnu sektorja, stena v sredini z branilcem za hrbtom, tretji igralec ob strani.",
        vloge: "Podajalec, stena, tretji igralec, branilec, 2 v vrsti.",
        rotacije: "Po 3 ponovitvah.",
        napake: [
          { napaka: "Stena se obrne v branilca.", popravek: "Pogled čez ramo – blizu = povratna podaja." },
          { napaka: "Tretji igralec začne prepozno.", popravek: "Gibanje ob podaji steni." },
        ],
        abc: { A: "Aktiven branilec od začetka.", B: "Po programu.", C: "Polaktiven branilec obe seriji." },
        merila: ["≥ 70 % pravilnih odločitev stene.", "Podaja na sprednjo nogo tretjega."],
      },
      3: { ...programMoci("Razvoj – enonožna moč"), intervali: "3 serije po programu, vključno z 2 min prehoda." },
      4: {
        del: "glavni",
        kognitivniCilj: "Igralec prepozna, kdaj je soigralec pod pritiskom, in se odpre kot tretji; po izgubi takoj na žogo.",
        intervali: "5 serij × 3 min, odmor 2 min.",
        zacetniPolozaji: "4v4 v polju, 2 stranska in 2 končna jokerja.",
        vloge: "Ekipa v posesti s tretjim igralcem; ob izgubi najbližji na žogo, ostali zaprejo podaje.",
        rotacije: "Jokerji se zamenjajo z eno ekipo po vsaki seriji.",
        napake: [
          { napaka: "Po izgubi vsi na žogo.", popravek: "Najbližji na žogo, ostali zaprejo najbližje podaje (PO2)." },
          { napaka: "Protipritisk, ko nosilec žoge ni pod pritiskom ali smo v manjšini.", popravek: "Preklop na umik in zaščito sredine (PO3) – tudi pred 5 s." },
        ],
        abc: { A: "2 dotika.", B: "3 dotiki.", C: "Brez omejitve." },
        merila: ["≥ 50 % protipritiskov z osvojitvijo v 5 s.", "≥ 2 kombinaciji s tretjim igralcem na serijo."],
      },
      5: ohlajanje("kdaj je bila povratna podaja boljša rešitev kot obrat"),
    },
  },

  "2027-01-27": {
    ucniIzidi: {
      kaj: "Tretji igralec v pozicijski igri in pri gradnji proti pritisku; prehod v obrambo v 5 s.",
      odlocitev: "Ko je 6 pokrit: povratna podaja in 8 kot tretji igralec.",
      prenos: "Na tekmi 30./31. 1. druga meritev prioritete 1 in protipritiskov.",
    },
    vaje: {
      1: { ...rondoAktivacija("razcepna podaja"), intervali: "6 min FIFA 11+ + 4 × 2 min rondo." },
      2: {
        del: "glavni",
        kognitivniCilj: "Igralec ve, komu bo podal, preden prejme žogo.",
        intervali: "4 serije × 4 min, odmor 1,5 min; vključno z 2 min prehoda.",
        zacetniPolozaji: "5v5 v polju s srednjo cono 10 m, stranska jokerja, globinska jokerja.",
        vloge: "Tretji igralec se odpre za pritiskom; po izgubi najbližji na žogo.",
        rotacije: "Stranska jokerja vsake 2 min.",
        napake: [
          { napaka: "Sprejem brez pogleda.", popravek: "Pogled pred sprejemom." },
          { napaka: "Tretji igralec ostane v senci.", popravek: "Odpri se v prostor za pritiskom." },
        ],
        abc: { A: "2 dotika.", B: "3 dotiki.", C: "Brez omejitve." },
        merila: ["≥ 2 preigravanji srednje cone na serijo.", "Protipritisk v 5 s ≥ 50 %."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Igralec prepozna, ko je 6 pokrit, in izbere povratno podajo z 8 kot tretjim.",
        intervali: "3 serije × 6 min (vsaka ekipa gradi, pritiska, čaka); vključno z 2 min prehoda.",
        zacetniPolozaji: "Modri: vratar + 4 + 6 + 2 × 8 + joker 9; rdeči pritiskajo s 6; tretja ekipa v 2 rondih.",
        vloge: "Gradnja, pritisk, zavarovanje (6 in centralni branilec nikoli v isti liniji).",
        rotacije: "Vsakih 6 min.",
        napake: [
          { napaka: "6 in centralni branilec v isti liniji.", popravek: "Zavarovanje med napadom (PO1)." },
          { napaka: "Po izgubi ni protipritiska.", popravek: "Najbližji takoj na žogo." },
        ],
        abc: { A: "Rdeči s 6.", B: "Rdeči s 5.", C: "Rdeči s 4." },
        merila: ["≥ 50 % akcij do ciljne cone.", "Nasprotnik ne zaključi po izgubi v ≥ 70 %."],
      },
      4: {
        del: "glavni",
        kognitivniCilj: "Prenos tretjega igralca in prehoda v obrambo v igro na velika gola.",
        intervali: "3 igre × 8 min, odmor 2 min.",
        zacetniPolozaji: "1-4-3-3 obe ekipi; čakajoča ekipa v 2 rondih 4v2.",
        vloge: "Vse pozicije po Game Modelu.",
        rotacije: "2 menjavi na ekipo vsake 3 min; A–B, B–C, A–C.",
        napake: [
          { napaka: "Duel pred prosto podajo.", popravek: "Kratko vprašanje po akciji." },
          { napaka: "Po 5 s še vedno pritisk ali pritisk v manjšini.", popravek: "Umik in zaščita sredine (PO3)." },
        ],
        abc: { A: "Polna igra.", B: "Polna igra.", C: "Jasna pozicija v mešani ekipi." },
        merila: ["≥ 3 kombinacije do obrnjenega igralca na igro.", "≥ 2 osvojitvi v 5 s po izgubi na igro."],
      },
      5: ohlajanje("kaj narediš prvih 5 sekund po izgubi žoge"),
    },
  },

  "2027-01-28": {
    ucniIzidi: {
      kaj: "Pospešek in sprememba smeri; hiter napad s številčno premočjo in zaključek s krila.",
      odlocitev: "Napad na zunanjo polovico branilca in podaja v pravem trenutku.",
      prenos: "Na tekmi štejemo protinapade z zaključkom in protipritiske napadalcev.",
    },
    vaje: {
      1: sprintAbeceda,
      2: {
        del: "glavni",
        kognitivniCilj: "Zaviranje v nizkem položaju pred spremembo smeri.",
        intervali: "4 × 10 m, 2 × 505/stran, 2 × 20 m; popoln odmor; vključno z 2 min prehoda.",
        zacetniPolozaji: "6 prog po 20 m, igralci v vrstah.",
        vloge: "Tekač, čakajoči.",
        rotacije: "Po vsaki ponovitvi na konec vrste.",
        napake: [
          { napaka: "Zaviranje pokončno.", popravek: "Nizek položaj, kratki koraki." },
          { napaka: "Obrat čez notranjo nogo.", popravek: "Obrat čez zunanjo nogo." },
        ],
        abc: { A: "Polno.", B: "Polno.", C: "505 kot vaja na 80 %." },
        merila: ["Kakovost zaviranja pri ≥ 80 %.", "Popoln odmor."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Napadalec izbere: napad na branilca ali podaja; po izgubi takoj protipritisk.",
        intervali: "2 × 4 min (3v2, 4v3) + rotacija skupin vsakih 7 min.",
        zacetniPolozaji: "Modri in rdeči v vrstah na sredini, vratarja v golih.",
        vloge: "Napadalci, branilci, nov igralec v valu; 3. skupina zaključek s 3. trenerjem.",
        rotacije: "Vsakih 7 min.",
        napake: [
          { napaka: "Podaja prezgodaj.", popravek: "Napad na zunanjo polovico branilca." },
          { napaka: "Po izgubi napadalci stojijo.", popravek: "5 s protipritisk." },
        ],
        abc: { A: "Zaključek v 8 s.", B: "Zaključek v 10 s.", C: "Zaključek v 12 s." },
        merila: ["≥ 50 % zaključkov.", "Protipritisk po vsaki izgubi."],
      },
      4: {
        del: "glavni",
        kognitivniCilj: "Krilo izbere: prodor v prostor pred branilcem ali predložek.",
        intervali: "2 × 5 min (leva, desna stran).",
        zacetniPolozaji: "Krilo z žogo ob črti, bočni branilec pred njim; 9 in 8-ki pred kazenskim prostorom.",
        vloge: "Krilo, bočni branilec, 9 (prva vratnica), 8 (druga vratnica), 8 (rob).",
        rotacije: "Po 3 izvedbah.",
        napake: [
          { napaka: "Predložek visoko na vratarja.", popravek: "Nizek predložek med vratarja in branilce." },
          { napaka: "Teki v cono prezgodaj.", popravek: "V zadnjem trenutku." },
        ],
        abc: { A: "Aktiven branilec.", B: "Aktiven branilec.", C: "Polaktiven branilec." },
        merila: ["≥ 50 % predložkov v nevarno cono.", "≥ 3 zaključki na stran."],
      },
      5: ohlajanje("RPE"),
    },
  },

  "2027-01-29": {
    ucniIzidi: {
      kaj: "2. različica standardnih situacij in tretji igralec pri gradnji v postavi za tekmo.",
      odlocitev: "Ko je 6 pokrit: povratna podaja in 8 kot tretji igralec.",
      prenos: "Na tekmi 30./31. 1. druga meritev prioritete 1 in nepokriti nasprotniki pri standardnih situacijah.",
    },
    vaje: {
      1: { ...rondoAktivacija("hitrost odločitve"), ...reakcijskiSprinti, intervali: "5 min FIFA 11+, 4 × 2 min rondo, 4 reakcijski šprinti." },
      2: {
        del: "glavni",
        kognitivniCilj: "Igralec v postavi za tekmo prepozna, kdaj je 6 pokrit.",
        intervali: "2 × 5 min, 2 min odmor.",
        zacetniPolozaji: "6v6 v postavah za tekmo; 1 igrišče Modri, 2 Beli.",
        vloge: "Začetna postava gradi, rezerve pritiskajo s 50 %.",
        rotacije: "Po 1. seriji menjava.",
        napake: [
          { napaka: "Previsoka intenzivnost.", popravek: "50 % pritisk (MD-1)." },
          { napaka: "8 ne ponudi tretje rešitve.", popravek: "8 se odpre za pritiskom na 6." },
        ],
        abc: { A: "Modri: postava za tekmo.", B: "Beli: postava za tekmo.", C: "Beli: jasna pozicija." },
        merila: ["≥ 2 kombinaciji 6–CB–8 na serijo.", "RPE ≤ 4."],
      },
      3: standardne("2. različica kota v napadu in prosti udarec z boka"),
      4: planMinut,
    },
  },

  "2027-02-01": {
    ucniIzidi: {
      kaj: "Individualni del presinga: približevanje v loku, usmerjanje, kritje pod 45°.",
      odlocitev: "Kdaj ekipa skupaj stopi na sprožilec in kdaj čaka kompaktno.",
      prenos: "Na interni igri 6. 2. štejemo osvojene žoge po skupnem sprožilcu.",
    },
    vaje: {
      1: fifa11("1. in 2. del, stopnja 2–3"),
      2: {
        del: "glavni",
        kognitivniCilj: "Branilec z lokom zapre notranjo stran in usmeri nasprotnika ob črto.",
        intervali: "3 serije × 4 min.",
        zacetniPolozaji: "Branilec s žogo na eni ciljni črti, napadalec na drugi.",
        vloge: "Branilec 1 (pritisk v loku), branilec 2 (kritje pod 45°), napadalca, ciljni igralec (serija 3).",
        rotacije: "Menjava vlog po vsaki seriji.",
        napake: [
          { napaka: "Ravno na nasprotnika – preigran z obratom.", popravek: "Lok, ki zapre notranjo stran." },
          { napaka: "Kritje preblizu ali predaleč.", popravek: "Dovolj blizu za pomoč, da ga ena podaja ne preigra." },
        ],
        abc: { A: "2v2 + ciljni igralec takoj.", B: "Po programu.", C: "1v1 dlje, 2v2 v 3. seriji." },
        merila: ["≥ 60 % akcij brez vodenja čez črto.", "Lok pri vsakem približevanju."],
      },
      3: { ...programMoci("Razvoj – stopnja 3"), intervali: "3 serije po programu, vključno z 2 min prehoda." },
      4: {
        del: "glavni",
        kognitivniCilj: "Ekipa skupaj prepozna sprožilec (»SKUPAJ!«).",
        intervali: "5 serij × 3 min, odmor 2 min.",
        zacetniPolozaji: "5v5 v polju, stranska jokerja.",
        vloge: "Najbližji pritiska v loku, drugi kritje, ostali zaprejo podaje.",
        rotacije: "Jokerji vsake serije.",
        napake: [
          { napaka: "En igralec pritiska sam.", popravek: "»SKUPAJ!« – vsi ob sprožilcu." },
          { napaka: "Pritisk brez sprožilca.", popravek: "Kompaktno, zapremo sredino, čakamo." },
        ],
        abc: { A: "Osvojitev v 6 s.", B: "Osvojitev v 8 s.", C: "Osvojitev v 8 s, sprožilec kliče trener." },
        merila: ["≥ 2 osvojitvi po sprožilcu na serijo.", "Prehod v napad po osvojitvi v 6 s."],
      },
      5: { ...ohlajanje("kdaj stopimo skupaj"), vloge: "Dopolnilna skupina (< 30 min na tekmi) igra 5v5; ostali ohlajanje." },
    },
  },

  "2027-02-03": {
    ucniIzidi: {
      kaj: "Vloge vseh linij in vratarja v visokem presingu 1-4-3-3.",
      odlocitev: "Kdaj skupaj naprej (sprožilec) in kdaj umik in kompaktnost.",
      prenos: "Na interni igri 6. 2. prva meritev prioritete 2 (osvojene žoge na nasprotnikovi polovici).",
    },
    vaje: {
      1: { ...rondoAktivacija("pritisk v paru"), intervali: "6 min FIFA 11+ + 4 × 2 min rondo." },
      2: {
        del: "glavni",
        kognitivniCilj: "Šprint v loku z zapiranjem sence.",
        intervali: "2 × 6 × 20 m, 20 s odmor, 4 min med serijama; vključno z 2 min prehoda.",
        zacetniPolozaji: "6 prog po 20 m, stožec = nasprotnik.",
        vloge: "Tekač, čakajoči (aktiven odmor s podajami).",
        rotacije: "Po vsakem šprintu.",
        napake: [
          { napaka: "Ravna linija na stožec.", popravek: "Lok – zapiranje sence." },
          { napaka: "Zaviranje pozno.", popravek: "Zadnji 3 m kratki koraki." },
        ],
        abc: { A: "2 × 6.", B: "2 × 6.", C: "2 × 5." },
        merila: ["Kakovost loka pri ≥ 80 %.", "Brez padca hitrosti > 10 % (opazovanje)."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Vsak igralec pozna svojo vlogo v presingu in jo izvede na sprožilec.",
        intervali: "3 serije × 7 min, 1,5 min menjava; vključno s 3 min prehoda.",
        zacetniPolozaji: "Modri 1-4-3-3 visoko; rdeči gradijo iz vratarja; tretja ekipa v 2 rondih.",
        vloge: "9 (lok na CB), krila (med CB in bočnim), 8-ki in 6 (vezni), obrambna linija (prosti), vratar (za linijo).",
        rotacije: "Vsakih 7 min.",
        napake: [
          { napaka: "9 teče naravnost.", popravek: "Lok, senca zapre 6." },
          { napaka: "Obrambna linija ostane nizko.", popravek: "Linija naprej skupaj s pritiskom." },
        ],
        abc: { A: "Rdeči igrajo brez omejitev.", B: "Enako.", C: "C igralci pri rdečih (gradnja) ali kot 8 pri modrih." },
        merila: ["≥ 40 % akcij z osvojitvijo na nasprotnikovi polovici.", "Zamrznjena slika – vse vloge pravilne."],
      },
      4: {
        del: "glavni",
        kognitivniCilj: "Po uspešnem presingu takoj zaključek; ob neuspehu umik.",
        intervali: "3 igre × 8 min, odmor 2 min.",
        zacetniPolozaji: "1-4-3-3 obe ekipi; čakajoča ekipa v rondih.",
        vloge: "Vse pozicije po Game Modelu.",
        rotacije: "2 menjavi na ekipo vsake 3 min.",
        napake: [
          { napaka: "Po osvojitvi podaja nazaj.", popravek: "Prvi pogled naprej." },
          { napaka: "Presing brez sprožilca.", popravek: "»SKUPAJ!« samo ob sprožilcu." },
        ],
        abc: { A: "Polna igra.", B: "Polna igra.", C: "Jasna pozicija." },
        merila: ["≥ 3 osvojitve na nasprotnikovi polovici na igro.", "Zaključek v 10 s po osvojitvi ≥ 1 na igro."],
      },
      5: ohlajanje("kdo je prost, ko presingamo"),
    },
  },

  "2027-02-05": {
    ucniIzidi: {
      kaj: "Pospešek in reakcija; po osvojitvi hiter zaključek v 10 s.",
      odlocitev: "Prvi pogled naprej – podaja v globino ali izhod iz pritiska.",
      prenos: "Na interni igri 6. 2. štejemo zaključke v 10 s po osvojitvi.",
    },
    vaje: {
      1: sprintAbeceda,
      2: {
        del: "glavni",
        kognitivniCilj: "Reakcija na signal (barva stožca).",
        intervali: "4 × 10 m, 4 × 20 m, 2 × reakcija; popoln odmor; vključno z 2 min prehoda.",
        zacetniPolozaji: "6 prog po 20 m, pari na startu.",
        vloge: "Lovec, bežeči.",
        rotacije: "Menjava v paru po vsaki ponovitvi.",
        napake: [
          { napaka: "Prvi koraki dolgi.", popravek: "Kratki in močni." },
          { napaka: "Predčasen start.", popravek: "Ponovitev." },
        ],
        abc: { A: "1 m prednosti.", B: "1,5 m.", C: "2 m." },
        merila: ["Popoln odmor.", "Kakovost starta pri ≥ 80 %."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Po osvojitvi prvi pogled naprej; prva podaja stran od pritiska.",
        intervali: "Rotacija vsakih 6 min (3 postaje).",
        zacetniPolozaji: "Cona presinga z 4v4; pred njo 2 rdeča branilca in vratar; za cono mali gol.",
        vloge: "Modri presingajo in napadajo; rdeči gradijo in ob izgubi protipritisk.",
        rotacije: "Vsakih 6 min.",
        napake: [
          { napaka: "Po osvojitvi vodenje v pritisk.", popravek: "Prva podaja stran od pritiska (PN3)." },
          { napaka: "Tekači čakajo žogo.", popravek: "Takoj v globino." },
        ],
        abc: { A: "Zaključek v 8 s.", B: "10 s.", C: "12 s." },
        merila: ["≥ 50 % osvojitev z zaključkom.", "Protipritisk rdečih ≥ 50 % uspešen."],
      },
      4: {
        del: "glavni",
        kognitivniCilj: "Igralec z žogo veže branilca in poda v pravem trenutku.",
        intervali: "2v1 5 min + 3v2 5 min.",
        zacetniPolozaji: "Napadalci 35 m od gola, branilci pred kazenskim prostorom.",
        vloge: "Napadalci, branilci, vratar.",
        rotacije: "Po vsaki akciji.",
        napake: [
          { napaka: "Podaja prezgodaj.", popravek: "Napad zunanje polovice branilca." },
          { napaka: "Ni napada druge vratnice.", popravek: "Drugi napadalec na drugo vratnico." },
        ],
        abc: { A: "Aktiven branilec.", B: "Aktiven.", C: "Polaktiven." },
        merila: ["≥ 50 % zadetkov v okvir.", "Vsaka akcija ≤ 8 s."],
      },
      5: ohlajanje("kaj narediš prvo, ko osvojiš žogo"),
    },
  },

  "2027-02-06": {
    ucniIzidi: {
      kaj: "Visok presing 1-4-3-3 v igri na celem igrišču.",
      odlocitev: "Skupno na sprožilec, umik ob odprti žogi.",
      prenos: "Prva meritev prioritete 2: osvojene žoge na nasprotnikovi polovici, podaje med linijami in za linijo.",
    },
    vaje: {
      1: {
        del: "uvodni",
        kognitivniCilj: "Rutina pred tekmo brez navodil.",
        intervali: "6 + 4 + 4 min.",
        zacetniPolozaji: "Ekipe ločeno na polovici VU.",
        vloge: "Kapetan vodi.",
        rotacije: "Brez rotacij – ekipe ločeno.",
        napake: [{ napaka: "Rutina se spremeni.", popravek: "Ista rutina kot pred tekmo." }],
        abc: { A: "Kapetan vodi.", B: "Kapetan vodi.", C: "Enako." },
        merila: ["Brez trenerjevih navodil.", "Konec ob 14'."],
      },
      2: {
        del: "glavni",
        kognitivniCilj: "Presing brez navodil; opazovalci spremljajo eno odločitev.",
        intervali: "3 × 22 min, 3 min menjave.",
        zacetniPolozaji: "1-4-3-3; čakajoča ekipa rondo nato opazovanje.",
        vloge: "Trener 1 – osvojene žoge; trener 2 – podaje med linijami in za linijo; trener 3 – tretji igralec.",
        rotacije: "A–B, B–C, A–C.",
        napake: [
          { napaka: "Ustavljanje igre.", popravek: "Kratke individualne korekcije." },
          { napaka: "Posameznik teče sam.", popravek: "Pohvali skupne pritiske." },
        ],
        abc: { A: "Merimo enako.", B: "Merimo enako.", C: "Rezultat C ločeno." },
        merila: ["Kazalniki zapisani.", "Vsak igralec 44 min."],
      },
      3: ohlajanje("3 številke presinga"),
    },
  },

  "2027-02-08": {
    ucniIzidi: {
      kaj: "Tretji igralec brez vzorca; presing na sprožilec visoko.",
      odlocitev: "Kdaj je tretji igralec prava rešitev in kdaj se obrnem sam.",
      prenos: "Na tekmi 13./14. 2. štejemo kombinacije s tretjim igralcem in osvojitve na nasprotnikovi polovici.",
    },
    vaje: {
      1: fifa11("1. in 2. del, stopnja 3"),
      2: {
        del: "glavni",
        kognitivniCilj: "Igralec s hrbtom prepozna, kdo je tretji in obrnjen.",
        intervali: "3 serije × 3 min, odmor 1 min.",
        zacetniPolozaji: "3 napadalci na zadnji črti sektorja, 2 branilca v sredini, 1 v vrsti.",
        vloge: "Napadalci (brez vzorca), branilci, podajalec iz vrste.",
        rotacije: "Kdor izgubi žogo, gre v vrsto; po seriji menjava branilcev.",
        napake: [
          { napaka: "Kombinacija na silo, ko je prostor za obrat.", popravek: "Če je prostor – obrni se sam." },
          { napaka: "Tretji se odpre prepozno.", popravek: "Ko podajalec dobi žogo." },
        ],
        abc: { A: "Takojšen pritisk že od 1. serije.", B: "Po programu.", C: "Prvi sprejem prost vse serije." },
        merila: ["≥ 50 % akcij do ciljne cone.", "Pravilna izbira (kombinacija/obrat) ≥ 70 %."],
      },
      3: { ...programMoci("Največji volumen (T5)"), intervali: "3 serije po programu, vključno z 2 min prehoda." },
      4: {
        del: "glavni",
        kognitivniCilj: "Ekipa skupaj prepozna sprožilec in stopi visoko.",
        intervali: "6 serij × 2,5 min, odmor 1,5 min.",
        zacetniPolozaji: "5v5 v polju, stranska jokerja, sredinska črta označena.",
        vloge: "Najbližji pritiska, drugi kritje, zadnja vrsta naprej.",
        rotacije: "Jokerji vsake serije.",
        napake: [
          { napaka: "Zadnja vrsta ostane – razdalja med linijami velika.", popravek: "Zadnja vrsta stopi naprej skupaj s pritiskom." },
          { napaka: "Po osvojitvi zadrževanje.", popravek: "Prvi pogled naprej, zaključek v 6 s." },
        ],
        abc: { A: "Osvojitev na nasprotnikovi polovici šteje dvojno.", B: "Enako.", C: "Sprožilec kliče trener." },
        merila: ["≥ 2 osvojitvi na nasprotnikovi polovici na serijo.", "Zaključek v 6 s ≥ 1 na serijo."],
      },
      5: ohlajanje("kateri sprožilec smo najpogosteje izkoristili"),
    },
  },

  "2027-02-10": {
    ucniIzidi: {
      kaj: "Presing, ki prepreči tudi dolgo podajo (zaprta žoga); vloge v 11v11.",
      odlocitev: "Zaprta žoga – linija naprej; odprta žoga – linija nazaj.",
      prenos: "Na tekmi 13./14. 2. štejemo podaje za našo obrambno linijo (cilj ≤ 3) in osvojitve visoko.",
    },
    vaje: {
      1: { ...rondoAktivacija("pritisk v paru: lok + kritje"), intervali: "5 min tek z žogo + 3 × 3 min rondo." },
      2: {
        del: "glavni",
        kognitivniCilj: "Šprint v loku z zapiranjem sence.",
        intervali: "2 × 7 × 20 m, 20 s, 4 min med serijama; vključno z 2 min prehoda.",
        zacetniPolozaji: "6 prog po 20 m.",
        vloge: "Tekač, čakajoči.",
        rotacije: "Po vsakem šprintu.",
        napake: [
          { napaka: "Ravna linija.", popravek: "Lok." },
          { napaka: "Pozno zaviranje.", popravek: "Zadnji 3 m kratki koraki." },
        ],
        abc: { A: "2 × 7.", B: "2 × 6.", C: "2 × 5." },
        merila: ["Kakovost loka ≥ 80 %.", "Brez padca hitrosti > 10 %."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Obrambna linija prepozna zaprto/odprto žogo.",
        intervali: "3 serije × 7 min, 1,5 min menjava; vključno s 3 min prehoda.",
        zacetniPolozaji: "Modri 1-4-3-3 visoko; rdeči gradijo iz vratarja (kratko ali dolgo).",
        vloge: "9 in krila zapirajo kratke, 8-ki in 6 vezne, linija pokriva proste, vratar visoko za linijo.",
        rotacije: "Vsakih 7 min.",
        napake: [
          { napaka: "Linija naprej ob odprti žogi.", popravek: "Odprta žoga – linija nazaj (O5)." },
          { napaka: "Vratar ostane na golu.", popravek: "Visoko za linijo, prvi na dolgo žogo." },
        ],
        abc: { A: "Rdeči brez omejitev.", B: "Enako.", C: "C pri rdečih kot podajalec dolge žoge." },
        merila: ["≤ 2 podaji za linijo na serijo.", "≥ 40 % osvojitev na nasprotnikovi polovici."],
      },
      4: {
        del: "glavni",
        kognitivniCilj: "Vsak igralec izvaja svojo vlogo v posesti in brez posesti.",
        intervali: "3 igre × 10 min, odmor 1 min.",
        zacetniPolozaji: "1-4-3-3 po pozicijah; čakajoča ekipa v rondih.",
        vloge: "Vloge po Game Modelu 0.2.",
        rotacije: "2 menjavi na ekipo vsakih 5 min.",
        napake: [
          { napaka: "Tretji igralec ne ponudi rešitve.", popravek: "»Kdo je tretji?«" },
          { napaka: "Po izgubi protipritisk predolgo.", popravek: "5 s, nato umik." },
        ],
        abc: { A: "Polna igra.", B: "Polna igra.", C: "Jasna pozicija." },
        merila: ["≥ 3 kombinacije s tretjim igralcem na igro.", "≥ 3 osvojitve visoko na igro."],
      },
      5: ohlajanje("kdaj smo linijo potisnili naprej"),
    },
  },

  "2027-02-11": {
    ucniIzidi: {
      kaj: "Največja hitrost (leteči šprint); protinapad 4v3 in zaključek po predložku.",
      odlocitev: "Protinapad ali zadržanje žoge (PN2).",
      prenos: "Na tekmi štejemo protinapade z zaključkom in zadetke po predložku.",
    },
    vaje: {
      1: sprintAbeceda,
      2: {
        del: "glavni",
        kognitivniCilj: "Sproščenost pri največji hitrosti.",
        intervali: "5 ponovitev, odmor 2–3 min; vključno z 2 min prehoda.",
        zacetniPolozaji: "6 prog: zalet 20 m, leteča cona, zaviranje.",
        vloge: "Tekač, merilec časa (po želji).",
        rotacije: "Po vsaki ponovitvi.",
        napake: [
          { napaka: "Napet obraz in ramena.", popravek: "Sproščeno, aktiven odriv pod telesom." },
          { napaka: "Največja hitrost pred cono.", popravek: "Postopen zalet." },
        ],
        abc: { A: "5 ponovitev.", B: "5 ponovitev.", C: "4 ponovitve, 20 m cona." },
        merila: ["Popoln odmor.", "Sproščena tehnika pri ≥ 80 %."],
      },
      3: {
        del: "glavni",
        kognitivniCilj: "Po osvojitvi odločitev: protinapad ali zadržanje.",
        intervali: "3 serije × 6 min (rotacija postaj).",
        zacetniPolozaji: "Cona presinga 4v4; pred golom 2 rdeča branilca, tretji se vrača.",
        vloge: "2 tekača v globino, 1 podpora; rdeči protipritisk.",
        rotacije: "Vsakih 6 min.",
        napake: [
          { napaka: "Protinapad brez prednosti.", popravek: "Zadrži žogo (PN2)." },
          { napaka: "Brez podpore za žogo.", popravek: "1 podpora (PN4)." },
        ],
        abc: { A: "Zaključek v 8 s.", B: "10 s.", C: "12 s." },
        merila: ["≥ 50 % protinapadov z zaključkom.", "Pravilna odločitev protinapad/zadržanje ≥ 70 %."],
      },
      4: {
        del: "glavni",
        kognitivniCilj: "Tek v cono v zadnjem trenutku.",
        intervali: "2 × 5 min + 3 min 3v2.",
        zacetniPolozaji: "Krila ob strani, 9 + 8 + 8 pred kazenskim prostorom, vratar.",
        vloge: "Krilo (predložek), 9 (bližnja vratnica), 8 (druga vratnica), 8 (rob).",
        rotacije: "Po 3 izvedbah.",
        napake: [
          { napaka: "Tek prezgodaj.", popravek: "V zadnjem trenutku." },
          { napaka: "Rob prazen.", popravek: "8 na robu za odbito žogo." },
        ],
        abc: { A: "3v2 v kazenskem prostoru.", B: "Enako.", C: "Brez branilcev." },
        merila: ["≥ 40 % zaključkov v okvir.", "Vse 3 cone zasedene ob predložku."],
      },
      5: ohlajanje("kdaj smo napadli takoj in kdaj zadržali žogo"),
    },
  },

  "2027-02-12": {
    ucniIzidi: {
      kaj: "Sprožilci presinga v ekipah za tekmo; prosti udarec v obrambi.",
      odlocitev: "Kdo pritiska na kateri sprožilec in kdaj »BLOK!«.",
      prenos: "Na tekmi 13./14. 2. merimo prioriteto 2 (prva tekma z visokim presingom) in prioriteto 1 (tretja meritev).",
    },
    vaje: {
      1: { ...rondoAktivacija("hitro, sproščeno"), ...reakcijskiSprinti, intervali: "2 × 4 min rondo, 4 reakcijski šprinti." },
      2: {
        del: "glavni",
        kognitivniCilj: "Ekipa skupaj reagira na trenerjev klic sprožilca.",
        intervali: "4 min hoja + 3 × 4 min na 60 %.",
        zacetniPolozaji: "Začetna postava proti rezervam (6v6 + vratar).",
        vloge: "Začetna postava presinga, rezerve gradijo.",
        rotacije: "Po 4 min.",
        napake: [
          { napaka: "En igralec gre sam.", popravek: "Vsi ob sprožilcu." },
          { napaka: "Previsoka intenzivnost.", popravek: "60 % (MD-1)." },
        ],
        abc: { A: "Modri.", B: "Beli.", C: "Beli – jasna naloga." },
        merila: ["Vsi reagirajo v 1 s na klic.", "RPE ≤ 4."],
      },
      3: standardne("Kot (obe različici) in prosti udarec v obrambi"),
      4: planMinut,
    },
  },
};
