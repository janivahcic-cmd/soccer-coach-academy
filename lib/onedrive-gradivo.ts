import type { Povezava, VideoSkupina } from "./drive-gradivo";

/**
 * Gradivo na OneDrivu (zasebne povezave – odpre jih le lastnik, prijavljen v svoj Microsoftov račun).
 * Samo trenersko gradivo; brez osebnih podatkov, imen igralcev in imen virov v naslovih.
 */
const CID = "75d206e5e93c7376";

/** Iz OneDrive id-ja ("s" + 32 hex ali številka) naredi spletno povezavo. */
export function od(id: string): string {
  let guid: string;
  if (id.startsWith("s")) {
    const h = id.slice(1);
    guid = `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  } else {
    const n = Number(id);
    const le = [0, 1, 2, 3].map((i) => ((n >> (8 * i)) & 0xff).toString(16).padStart(2, "0")).join("");
    guid = `e93c7376-06e5-20d2-8075-${le}0000`;
  }
  return `https://onedrive.live.com/?id=${guid}&cid=${CID}`;
}

const p = (naslov: string, opis: string, id: string): Povezava => ({ naslov, opis, href: od(id) });
const v = (naslov: string, id: string) => ({ naslov, href: od(id) });

export const ONEDRIVE_KOREN = `https://onedrive.live.com/?cid=${CID}`;

export const ONEDRIVE_MAPE: Povezava[] = [
  p("Cruyffov načrt treningov", "tedenski treningi, slike postavitev", "s7340e1bba64e4ab785ad3f2791c423a8"),
  p("Cruyffov načrt – U-16", "treningi po tednih", "s57bf03665be04e138c5a6d6acde817bb"),
  p("Cruyffov načrt – U-12", "treningi po tednih", "s47eb8db583f342b2a26a6e6978c393c1"),
  p("Cruyffov načrt – U-9", "treningi po tednih", "scf0e922d53064c2fb62773c8584c449a"),
  p("Cruyffov načrt – U-21", "treningi po tednih", "s871870d9a8884b87b7a5ab749770f8f2"),
  p("Cruyffov načrt – slike 1. tedna", "postavitve igralnih oblik", "s62defd09835243a1ae9f639290e67711"),
  p("Gradiva UEFA A", "metodika, taktika, kondicija, programi U-8 do U-18", "se6e8fb77d7954c2bb2821bc27858c768"),
  p("Standardne situacije", "koti, kratki koti, začetni udarec", "s7d6f480b76bb49dc8f48da2754106877"),
  p("Gradiva trenerskih seminarjev", "predavanja, izročki", "s00b0ee7ac9b44656a7b6f1dede0847d1"),
  p("Medicina športa", "poškodbe, prva pomoč, prehrana", "s18881e761a014a1b91f7b5729ae18197"),
  p("Posnetki seminarja UEFA A", "igre v conah, situacijska tehnika (velike datoteke)", "4731"),
  p("Spletni treningi", "4 celotni posnetki", "1494"),
];

export const ONEDRIVE_DOKUMENTI: { naslov: string; povezave: Povezava[] }[] = [
  {
    naslov: "Metodika in načrtovanje",
    povezave: [
      p("Teorija treniranja nogometašev", "UEFA A 2019 · PDF", "s09957ecc86a64d99b3517c1062a9f330"),
      p("Metodika treniranja in učenja v nogometu", "PDF", "s1338f74cd21f45eeac85e8fede8f47c2"),
      p("Kaj učimo in vadimo v nogometu", "strukturne enote · PDF", "sddc380f12dea4a50bf7aff4b2862cf9e"),
      p("Programiranje treninga", "PDF", "sed3f71033afe45f8a992db2ceb32b906"),
      p("Načrtovanje pripravljalnega obdobja – nasveti", "PDF", "s5619c3930166461185f45153193e354f"),
      p("Pripravljalno obdobje", "izroček · PDF", "s5c794f73bd334a28b2328df0d1971877"),
      p("Tedenski načrt v tekmovalnem obdobju po modelu igre", "PDF", "s53729d9165684dd8ad8a94ee95b81fbf"),
      p("Zapiski s seminarjev UEFA A", "trenerjevi zapiski · dokument", "s9bdb77f8c1674c3cb7d5f475ef2729b8"),
      p("Starostne kategorije in faze razvoja", "dokument", "s64d39a12dd5e4b308c7e919dc3f5a5bd"),
      p("Stili učenja", "dokument", "sea59101529cb43aa9a7d8ba7a8b8efca"),
      p("Metodologija treninga", "dokument", "sa1404df0fe6947dcbf73c9527a5890c0"),
      p("Kako izboljšati delo z mladimi nogometaši", "PDF", "sbdb321f2e7674bfd9272265591942867"),
      p("Vadba z žogo in brez nje", "PDF", "scf4db1d6a28b4da397116317e09c2dde"),
      p("Celoletni program akademije U-13 do U-15", "vzorec · PDF", "10099"),
      p("Analiza igre", "PDF", "sf24eb27c030149df99523bdb5e2bc263"),
    ],
  },
  {
    naslov: "Taktika in model igre",
    povezave: [
      p("Teorija in metodika taktike", "PDF", "sb5a7b8a5049e48c7bdab923e0022c351"),
      p("Osnove taktike", "PDF", "s6241832ad39344da8f857a0b2bfac327"),
      p("Sistemi igre – prednosti in slabosti", "PDF", "s57ed1dcca6934f55814c92297fc63764"),
      p("Sistemi igre in variacije", "PDF", "s0d3f3769d3644b7dafa0a5cc73e4c2bd"),
      p("Model igre mlajših kategorij", "dokument", "s35bc83601e324e0e817e95c7acdb3199"),
      p("Conska obramba kota – desno", "slika", "s9bd6326e5d76440d88faa993d10d2a7a"),
      p("Conska obramba kota – levo", "slika", "s147eda8aeed241e3b0ee17c5760fbfc6"),
      p("Prosti strel s strani – conska obramba (levo, sredina, desno)", "slika", "s179823014df6459ea6b203655bc55307"),
      p("Učenje in razvoj igre v napadu", "PDF", "s412e0cc36f5d4ddeae4ac07cab039859"),
      p("Zaključek napada prek sredine in s krila", "metodika · PDF", "sdf81f890ebf2430ba594e9a5ed428297"),
      p("Vaje za razvoj igre v napadu", "UEFA A · PDF", "s7bb21d648b78487fbe08e88b4ecb0574"),
      p("Vaje za razvoj igre v obrambi", "UEFA A · PDF", "s3c215c814a63439988733f759a180cc8"),
      p("Igralne oblike za uigravanje v napadu in obrambi", "PDF", "s2163d3a33545432bb0596c4dbc186ab1"),
      p("Igralne oblike za napad in obrambo", "PDF", "sa9f3c7f42db84550b02679a9eb646b64"),
      p("Standardne situacije – skripta", "PDF", "s6945930110224736a4791a20d38c66e2"),
      p("Nogometna terminologija 2022", "PDF", "s7568bb03f23e4e779edea3bcc08b1423"),
    ],
  },
  {
    naslov: "Priročniki vaj",
    povezave: [
      p("Igralne oblike – ogrevalne vaje", "dokument", "s3762dadd24864b55b518175c89425523"),
      p("Rondi, posest in krogi – 85 vaj", "priročnik · PDF", "10080"),
      p("Trening visokega pritiska", "priročnik · PDF", "10079"),
      p("Sistem 4-2-3-1", "priročnik · PDF", "6298"),
      p("Protipresing in prehodi", "priročnik · PDF", "6296"),
    ],
  },
  {
    naslov: "Tehnika",
    povezave: [
      p("Metodika učenja tehničnih elementov", "PDF", "s9dd9efbf05a548dbae255d2dc970ba6b"),
      p("Nogometna tehnika", "PDF", "s8e689687fcfd4d0e8a04340213c6188d"),
      p("Tehnični izročki 2019", "PDF", "s20d9ab07d9654b768fd3294dccc2d7bf"),
      p("Zaustavljanje žoge", "PDF", "s716febdd56be44deb39490aead4ed79d"),
      p("Vaje s pripomočki", "slike · PDF", "sc3c53484fc074a768c807019db015805"),
    ],
  },
  {
    naslov: "Kondicija",
    povezave: [
      p("Kondicijska priprava (2017)", "PDF", "se7a32fa50d4c4a32a26dcf401f84ad29"),
      p("Načela za varnejšo kondicijsko pripravo", "PDF", "sf6b6d3072e33453db59bc9262e0d40c4"),
      p("Uvod in teorija kondicije", "PDF", "sceb57255456e4f99abd7d89b4f14f274"),
      p("Kondicija – mladi in člani", "PDF", "s7fe2094074de4ec28b7f863920ab706e"),
      p("Postopnost: kondicija + načrtovanje", "shema · PDF", "see3d6a2b1ab9453783d847a898a16f73"),
      p("Hitrost, agilnost, odzivnost", "predavanje · PDF", "6288"),
      p("Odrivna in eksplozivna moč – skoki", "PDF", "s751f453c757945c291a52d6e038a1f78"),
      p("Krepilne vaje – primeri", "PDF", "sa5a01ea3125e4b469d89b4af2058c42e"),
      p("Raztezne vaje", "PDF", "sf9be27b46f954355822149058fb3d21e"),
      p("Ogrevanje", "PDF", "s329dd1ad3f5e45afa59db6ed0a84486e"),
      p("Fitnes test", "PDF", "sf34bb8454713480087793852a42b20ed"),
      p("Fiziologija telesnega napora", "PDF", "s9bd9bf9a13d84515a9eed000f5bcf4ed"),
      p("Vzdržljivost v športu", "seminar · PDF", "s18c33e2257a44698b7d5496a729bf969"),
    ],
  },
  {
    naslov: "Programi po starostih",
    povezave: [
      p("Program U-8", "PDF", "sbdf3cca635f545d6b826eaf14408b7e1"),
      p("Program U-10", "PDF", "saaee9cb6ee3b46d3be7afc07c52c530e"),
      p("Program U-12", "PDF", "sd3af37e23f38418fa3f696cb0fbed69d"),
      p("Program U-14", "PDF", "s375eaea4449c4dcc8ae4dd28fc468c9b"),
      p("Program U-16", "PDF", "s0078c4f0b0e44832a9f1e88bf9e47e3b"),
      p("Program U-18", "PDF", "sefb15edc287742f9b4c3cd90fc77cf82"),
      p("Cilji po letih", "dokument", "sd526cc1a501a4030ba58b2ab1f427f16"),
    ],
  },
  {
    naslov: "Zdravje in prva pomoč",
    povezave: [
      p("Šport in poškodbe", "PDF", "s88eaf1c84a79435697348d3e39de33c3"),
      p("Prva pomoč", "PDF", "s451c3ef9ecd34374ba62357b7946a417"),
      p("Temeljni postopki oživljanja", "PDF", "sdf24b7eab38b47b5b0aa858ad39cc44f"),
      p("Poškodbe zadnje lože", "PDF", "s1d2294e19bff4f219881df598c97a082"),
      p("Pretreniranost", "PDF", "s831f436764d9427ba33298693a1cc6df"),
      p("Prehrana športnika – osnove", "PDF", "saad25aa64ed94d58b1866873ec45e7d2"),
      p("Poškodbe sklepov in skeleta", "PDF", "sc596abc50ce44896b44b75ff0702ec8a"),
      p("Uvod v funkcionalno anatomijo", "PDF", "s3871be944752465982f790142bec4aae"),
    ],
  },
];

export const ONEDRIVE_VIDEI: VideoSkupina[] = [
  {
    kljuc: "od-seminar",
    naslov: "Seminar UEFA A – igre v conah in situacijska tehnika",
    videi: [
      v("Ogrevanje – dinamična tehnika", "5627"),
      v("Ogrevanje s podajami", "5632"),
      v("Podajanje v dveh skupinah", "5628"),
      v("Dinamična tehnika – branilci", "5635"),
      v("Dinamična tehnika – vezni in napadalci", "5633"),
      v("Situacijska tehnika – branilci", "5616"),
      v("Situacijska tehnika – branilci (2)", "5626"),
      v("Situacijska tehnika – napadalci", "5618"),
      v("Situacijska tehnika – napadalci (2)", "5622"),
      v("Situacijska tehnika – branilci, vezni, napadalci", "5621"),
      v("Situacijska tehnika – štoper, bočni, vezni, krilo, napadalec", "5614"),
      v("Situacijska tehnika – zadnja štirica", "5623"),
      v("Situacijska taktika – branilci", "5625"),
      v("Tehnika + taktika – branilci", "5615"),
      v("Tehnika + taktika – branilci in zadnji vezni", "5617"),
      v("Tehnika + taktika – napadalci", "4757"),
      v("Tehnika + taktika – ločeno po položajih", "4755"),
      v("Tehnika + taktika – skupno", "4756"),
      v("3 proti 3", "5641"),
      v("6 proti 6", "5639"),
      v("6:4 na 4 gole", "5638"),
      v("6:4 v 1. coni → 6:5 v manjku (po odvzemu 10:4)", "5642"),
      v("Igra v 2. coni 6:0", "5716"),
      v("Igra v 2. coni 8:10", "5721"),
      v("8:10 – branjenje v manjku po drugi žogi", "5637"),
      v("9:6 – reakcija na prebit pritisk v 1. coni", "5636"),
    ],
  },
  {
    kljuc: "od-kondicija",
    naslov: "Kondicijska predavanja",
    videi: [
      v("Kondicijska priprava – predavanje", "5629"),
      v("Hitrost – praktični prikaz", "5634"),
      v("Moč in vzdržljivost – praktični prikaz", "5711"),
      v("Tempo, agilnost, prehodi – praktični prikaz", "5624"),
    ],
  },
  {
    kljuc: "od-aktivacija",
    naslov: "Aktivacija in igre za ogrevanje",
    videi: [
      v("Aktivacija – postavitev", "s4912c12af7244fdaae5de51d8fb1f557"),
      v("Aktivacija z žogo", "s2d1e165205ff4727aa80c5e3ee70fb3f"),
      v("Aktivacija nizke intenzivnosti", "sae06e762fbe54d3d8e375add0d0f65d2"),
      v("Zabavna aktivacija", "sd2a83e9efff9465e863421f3bff4687e"),
      v("Tehnična aktivacija", "s02482d3eb36f42edb3c91ccc08a4b5e8"),
      v("Kratka in ostra aktivacija", "s21f3dab04dc5406db4e4687ca43e9352"),
      v("Kratka in ostra aktivacija (2)", "sbacc3d8109af458d80a3d3ad01651f30"),
      v("Lovljenje v parih", "sf8a229c107944a87847641d8ae5a9957"),
      v("Igra za povezovanje ekipe", "s52b57d22e3fb4995b4f47f9086a06f30"),
      v("Zabavna igra", "s6b5841adf4504ee7ac0f87272a85739f"),
    ],
  },
  {
    kljuc: "od-rondo",
    naslov: "Rondo, posest in pozicijska igra",
    videi: [
      v("Rondo – različica", "s6e7abe2584674653af744677941fa317"),
      v("Neprekinjeni rondo 4:2", "s3e3d0ea141cd4ceaa284d3682956082d"),
      v("Rondo s prebojem", "sb8f1fc08ca88483da8ba9b3f0e5de90d"),
      v("Kondicijski rondo", "s22809db69d2d4f38aba7566013678bec"),
      v("Diferencialni rondo 3:1", "sc9ffc12655724fdf9ecc3f0e33b2ecaa"),
      v("Posest z odzivom na signal", "sd578f6cc377e4e449d9890d057ea16d7"),
      v("Pozicijska igra", "saffd79a1e2b84fd09f055d05244bd376"),
      v("6:6 + 1", "s42442764180a4544977dac9411a54f04"),
      v("5:5 + 1 s prebojem", "s92f33b81e4de44f28fd22bb3ad921a59"),
      v("5:5 + 2", "sbe836f82003049d8a7fa684985ab5fa6"),
      v("3:3 + 2", "sc1760af6b25c4b01a11d50e2a7f0a49b"),
      v("5:5 – prodor med linijami", "s715dd67a5b4146b6b859bcf7a8fe9bf1"),
      v("Zaščita žoge v kvadratu", "sbc097c2ea1da44fcb71017b8b3786262"),
      v("Igra s stožci (podiranje)", "s62f86730c88f48d988c930842110c824"),
    ],
  },
  {
    kljuc: "od-kombinacije",
    naslov: "Kombinacije in zaključek",
    videi: [
      v("Kombinacija – postavitev A", "s98ea1399caed4bdfa40946462dc4a47a"),
      v("Kombinacija – postavitev B", "s29e8afd4479a4f63ad6b265baecdfb69"),
      v("Kombinacija – postavitev C", "s8a6008544ff541c1b02597452428bc1d"),
      v("Kombinacija – različica", "s30beba7bbac04747ad9c1189ec4b48b6"),
      v("Kombinacija in zaključek", "s41ddafc36a404cc4b58091431a8f560d"),
      v("Kombinacija – postavitev D", "s9547c2c8e1a94303932da3d8ee449ad0"),
      v("Neprekinjeno predložki in zaključek", "s29efe4d89a9341ac9abe205a0c282ef0"),
      v("Štafeta z zaključkom", "s5e772c3098b141b983c3d6bc75ee4c8f"),
      v("Štafete z zaključkom (2)", "s32d716ab381344bf8a3b546da7508925"),
      v("Tehnična osnova – igra z glavo", "s84aade7bd66b4a34ba20758aa1d65b42"),
      v("Vaja po položajih", "sb16319c6d7be4ae5ba70415b5a577710"),
      v("Sodelovanje v napadu – 4 igralci (1)", "6449"),
      v("Sodelovanje v napadu – 4 igralci (2)", "6448"),
      v("Sodelovanje v napadu – 4 igralci (3)", "6447"),
    ],
  },
  {
    kljuc: "od-premoc",
    naslov: "Premoč, 1:1, obramba in vratarji",
    videi: [
      v("Igra s premočjo – postavitev", "s4a2f70e4ad884edbb1b90de001b7e16a"),
      v("Obramba in igra s premočjo", "s5e0150693d424f3d975effb04e0e8713"),
      v("3:2 → 2:1", "s668c8ed4ff024e3681531c3b3d0daf14"),
      v("Dvoboji 1:1", "sd2d9b71a7b484a8e9af2c4c64e237dfe"),
      v("Vratarji – postavitev", "se94a5ffd0da842da85e170885e46e1fa"),
    ],
  },
  {
    kljuc: "od-hitrost",
    naslov: "Hitrost, eksplozivnost in štafete",
    videi: [
      v("Eksplozivna moč – štafeta", "s7b2013c9265a4dcba13bdfcac2613cf3"),
      v("Eksplozivna moč", "s81894d87c2694e7bb970dd299cfcaa6a"),
      v("Reakcijska štafeta", "sfc5fbc6d692343f192e6b44dcc6ac7ec"),
      v("Štafeta drug ob drugem", "s4b43ec3a936e42fabfd151a9983b3f19"),
      v("Štafeta – postavitev", "s051020e018f54427a503e181ed5cf661"),
      v("Kondicija z žogo – postavitev", "sbb150a76ba1649f0b2c6099ff66f8f83"),
      v("Tehnična osnova in kondicija", "sfad4dfb05f0545a8a88bcc348febe081"),
    ],
  },
  {
    kljuc: "od-seje",
    naslov: "Celotne seje",
    videi: [
      ...[
        ["1", "sfb57a90002d74bcba04624258bede90d"],
        ["2", "s477ade805bbe46ce920f87e796888fe3"],
        ["3", "sbf652c0a5ac244338dbc3cf2e03c0214"],
        ["5", "sd08f905f4071476cacf5ce38b3bcc16e"],
        ["6", "se252ecf5b16e4783af9b685a69d2784c"],
        ["7", "s29db03c29f9a4ee38ee49f7a5a39dd5f"],
        ["8", "s8ba790539b8d40cc95db7cf1320626ee"],
        ["9", "sba9990c864e44b87859529a7f3ae807f"],
        ["10", "s3a33050f2fc44691b65240ca479a1b85"],
      ].map(([n, id]) => v(`Pritisk in intenzivnost – seja ${n}`, id)),
      ...[
        ["1", "s1bd500e3efc1470cbbe136767aad86c4"],
        ["2", "s7567f8bd81104777ab374980fcf2a7c1"],
        ["3", "s99f0b5574b5e49628c40c63705ceb998"],
        ["4", "s64b1463843d44167bec932f33ba7a129"],
      ].map(([n, id]) => v(`Pozicijska igra – seja ${n}`, id)),
      v("Spletni trening 2", "1555"),
      v("Spletni trening 3", "1554"),
      v("Spletni trening 4", "1552"),
      v("Spletni trening 12", "1553"),
    ],
  },
];
