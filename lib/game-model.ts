// GAME MODEL NK Ljubljana U-15
// Edini vir resnice: iz te datoteke se generira prompts/game-model.md
// (npm run gen:game-model) in prikazuje stran /game-model.

export const GAME_MODEL_VERZIJA = "0.4 (usklajeno z osnutkom modela igre U-15 → člani, 5. 12. 2026)";

export type Princip = {
  /** Koda principa, npr. "N4". Uporablja se v analizi tekme in IDP. */
  koda: string;
  naslov: string;
  opis: string;
  vedenja: string[];
  kazalnik: string;
};

export type Podfaza = {
  naslov: string;
  principi: Princip[];
};

export type FazaIgre = {
  id: "napad" | "obramba" | "prehod-napad" | "prehod-obramba";
  naslov: string;
  cilj: string;
  struktura?: string;
  podfaze: Podfaza[];
};

export const identiteta = [
  "Igro želimo nadzorovati z žogo: posest ni cilj, ampak sredstvo za napredovanje in ustvarjanje priložnosti.",
  "Brez žoge smo aktivni in povezani: žogo želimo osvojiti čim višje in čim hitreje.",
  "Igralci so samostojni odločevalci: principi dajejo okvir, rešitev izbere igralec na podlagi zaznave.",
  "Principi so opazljivi vedenjski opisi, ne toge formule: številčna prednost +1, 5 s protipritiska, 3 + 1, 35 m in 5 kanalov so orientacijska orodja, ki jih prilagodimo nasprotniku, prostoru in položaju žoge (MASTER PROMPT 8.3, pogl. 4).",
];

export const fazeIgre: FazaIgre[] = [
  {
    id: "napad",
    naslov: "Organizacija napada",
    cilj: "Z nadzorovano posestjo napredovati skozi linije in ustvariti kakovostne priložnosti v kazenskem prostoru.",
    struktura:
      "1-4-3-3: vratar + 2 centralna branilca široko, 6 med/pred njima, bočna branilca visoko ali v notranjost, 8-ki v polprostorih med linijami, krila na širini, 9 veže centralna branilca.",
    podfaze: [
      {
        naslov: "Gradnja (1. tretjina)",
        principi: [
          {
            koda: "N1",
            naslov: "Številčna prednost pri gradnji",
            opis: "Proti prvi liniji pritiska imamo vedno igralca več (+1); vratar je aktiven igralec.",
            vedenja: [
              "Centralna branilca se razmakneta do širine kazenskega prostora.",
              "Proti pritisku z dvema se 6 spusti med centralna branilca (3 v liniji) ali vratar postane tretji.",
              "Vratar ponuja kot za podajo nazaj in igra z obema nogama.",
            ],
            kazalnik: "% gradenj, ki nadzorovano premagajo prvo linijo pritiska.",
          },
          {
            koda: "N2",
            naslov: "Privabi in preigraj",
            opis: "Pritisk nasprotnika namerno privabimo, da se za njim odpre prostor; preigramo ga s tretjim igralcem.",
            vedenja: [
              "Igralec z žogo počaka, da ga nasprotnik napade, preden poda.",
              "Kratka podaja – vrnjena podaja – podaja tretjemu igralcu, ki je obrnjen naprej.",
              "Ko je prva linija preigrana, takoj napadamo prostor za njo.",
            ],
            kazalnik: "Število akcij s tretjim igralcem, ki pripeljejo do obrnjenega igralca v srednji tretjini.",
          },
          {
            koda: "N3",
            naslov: "Scanning in orientacija telesa pred sprejemom",
            opis: "Igralec pred sprejemom ve, kje so soigralci, nasprotniki in prostor; žogo sprejme z odprtim telesom.",
            vedenja: [
              "Vsaj en pogled čez ramo pred prihodom žoge.",
              "Sprejem z nogo, ki je dlje od nasprotnika, v smeri igre.",
              "Prvi dotik usmeri žogo stran od pritiska.",
            ],
            kazalnik: "% sprejemov 6 in centralnih branilcev z odprtim telesom (opazovalna lestvica).",
          },
        ],
      },
      {
        naslov: "Progresija (srednja tretjina)",
        principi: [
          {
            koda: "N4",
            naslov: "Igralec med linijami",
            opis: "Vsaj dva igralca zasedata prostor med nasprotnikovo vezno in obrambno linijo, predvsem v polprostorih.",
            vedenja: [
              "8-ka se postavita za hrbet nasprotnikovih veznih igralcev, ne v isto linijo z 6.",
              "Igralec med linijami se giblje, dokler ni na podajni liniji (\"pokaži se v luknji\").",
              "Ob sprejemu se obrne ali takoj igra s tretjim igralcem.",
            ],
            kazalnik: "Število prejetih podaj med linijami na polčas.",
          },
          {
            koda: "N5",
            naslov: "Širina in globina (pozicijska pravila)",
            opis: "Igrišče je razdeljeno na 5 vertikalnih kanalov; pozicije razporedimo tako, da raztegnemo nasprotnika.",
            vedenja: [
              "V vsakem kanalu je vsaj en igralec; v istem kanalu največ dva.",
              "Nikoli trije igralci v isti horizontalni liniji.",
              "Ko bočni branilec vstopi v notranjost, krilo drži širino (in obratno).",
              "9 ali krilo napada globino in potiska obrambno linijo nazaj.",
            ],
            kazalnik: "Opazovalna lestvica 1–5: zasedenost kanalov ob vstopu v srednjo tretjino.",
          },
          {
            koda: "N6",
            naslov: "Najdi prostega igralca",
            opis: "Žoga potuje k igralcu, ki je prost; ko je ena stran zaprta, menjamo stran hitro.",
            vedenja: [
              "Ne silimo skozi zaprto stran – raje podaja nazaj in menjava strani.",
              "Diagonalne podaje, ki preskočijo linijo, imajo prednost pred prečnimi.",
              "Po menjavi strani igralec na šibki strani takoj napade 1v1 ali poda v globino.",
            ],
            kazalnik: "Število menjav strani, ki vodijo do vstopa v zadnjo tretjino.",
          },
        ],
      },
      {
        naslov: "Zaključek (zadnja tretjina)",
        principi: [
          {
            koda: "N7",
            naslov: "Ustvarjanje 1v1 in 2v1 na krilu",
            opis: "Krilo izoliramo proti bočnemu branilcu ali ustvarimo številčno prednost s prekrivanjem/podkrivanjem.",
            vedenja: [
              "Krilo sprejme žogo široko in napade branilca, ko ni pomoči.",
              "8-ka ali bočni branilec podkrije (notranji tek) ali prekrije (zunanji tek).",
              "Odločitev: preigravanje, predložek, podaja v ozadje (cut-back) ali strel.",
            ],
            kazalnik: "Število uspešnih 1v1 in 2v1 situacij na krilu.",
          },
          {
            koda: "N8",
            naslov: "Napad kazenskega prostora",
            opis: "Ob predložku ali podaji v ozadje je kazenski prostor zaseden v vseh ključnih conah.",
            vedenja: [
              "Najmanj 3 igralci v kazenskem prostoru: prva vratnica, druga vratnica, prostor okoli 11 m.",
              "En igralec na robu kazenskega prostora za odbite žoge.",
              "Teki v kazenski prostor so časovno usklajeni (ne prezgodaj).",
            ],
            kazalnik: "Povprečno število igralcev v kazenskem prostoru ob predložku; streli iz kazenskega prostora.",
          },
        ],
      },
    ],
  },
  {
    id: "obramba",
    naslov: "Organizacija obrambe",
    cilj: "Kot povezana enota nasprotniku zapreti sredino, ga usmeriti na stran in žogo osvojiti čim višje.",
    struktura:
      "Visok presing v 1-4-3-3: trije napadalci pritiskajo nasprotnikovo zadnjo linijo, vezna trojka (6, 8, 8) ustvarja pritisk v sredini, obrambna linija stoji visoko, pokriva proste igralce in zgosti sredino. Ko presing ni mogoč: srednji blok 1-4-1-4-1. Razdalja med linijami okoli 10–12 m.",
    podfaze: [
      {
        naslov: "Visok pritisk",
        principi: [
          {
            koda: "O1",
            naslov: "Skupni sprožilci pritiska",
            opis: "Pritisk sprožimo skupaj na jasne signale – nikoli posameznik sam.",
            vedenja: [
              "Sprožilci: podaja nazaj, slab sprejem, nasprotnik obrnjen proti svojemu golu, podaja na bočnega branilca ob črti, visoka podaja vratarju.",
              "Prva linija (9, 7, 11) pritiska nasprotnikovo zadnjo linijo: 9 na centralnega branilca z žogo, krilo na drugega centralnega branilca in s senco zapira podajo na bočnega branilca.",
              "Vezna linija ustvari pritisk v sredini: 8-ki na nasprotnikova 6/8, 6 na njihovega 10 – vsak ima svojega igralca na razdalji, ki ne dovoli obrata.",
              "Obrambna linija ob sprožilcu stopi naprej (do sredine igrišča ali višje), pokrije nasprotnikove napadalce in proste igralce ter zgosti sredino.",
              "Vratar stoji visoko (okoli 25–30 m pred golom) in pokriva prostor za obrambno linijo.",
              "Brez sprožilca držimo strukturo 1-4-3-3 in zapiramo sredino; po 2–3 neuspešnih pritiskih zapored prestavimo v srednji blok in se zberemo.",
            ],
            kazalnik: "Število osvojenih žog na nasprotnikovi polovici.",
          },
          {
            koda: "O2",
            naslov: "Usmerjanje pritiska",
            opis: "Nasprotnika z zaprto senco usmerimo na stran, kjer je manj prostora in možnosti.",
            vedenja: [
              "9 teče v ukrivljenem loku in s senco zapre podajo na drugo stran.",
              "Ko gre žoga na bočnega branilca, krilo pritiska iz notranjosti navzven (zapre podajo v sredino); naš bočni branilec stopi na njihovo krilo, bližnja 8 na njihovega veznega.",
              "Šibka stran: oddaljeno krilo se pomakne v notranjost do višine 6, oddaljeni bočni branilec zgosti sredino.",
              "Ob črti nastane past: žoga, črta in 2–3 igralci. Prost igralec je vedno najdlje od žoge.",
            ],
            kazalnik: "Število nasprotnikovih podaj na našo obrambno akcijo na njihovi polovici (nižje = boljše).",
          },
        ],
      },
      {
        naslov: "Srednji blok",
        principi: [
          {
            koda: "O3",
            naslov: "Kompaktnost",
            opis: "Ekipa je kratka in ozka; ni prostora med linijami.",
            vedenja: [
              "Največ 35 m med prvo in zadnjo linijo (od 9 do obrambne linije) – pravilo za vse selekcije od U-15 do članov.",
              "Celotna ekipa se premika proti strani, kjer je žoga; šibka stran ostane pokrita le z enim igralcem.",
              "6 nikoli ne zapusti prostora pred obrambno linijo brez zamenjave.",
            ],
            kazalnik: "Število podaj, ki jih nasprotnik prejme med našimi linijami.",
          },
          {
            koda: "O4",
            naslov: "Pritisk – kritje – ravnotežje",
            opis: "Igralec ob žogi pritiska, najbližji ga varuje, ostali zagotavljajo ravnotežje.",
            vedenja: [
              "Pritisk na žogo na razdalji, ki preprečuje podajo v globino.",
              "Kritje pod kotom približno 45° za igralcem v pritisku.",
              "Igralci na šibki strani zapirajo prostor, ne igralca.",
            ],
            kazalnik: "Število nasprotnikovih prodorov skozi naš blok (opazovanje).",
          },
        ],
      },
      {
        naslov: "Obrambna linija in kazenski prostor",
        principi: [
          {
            koda: "O5",
            naslov: "Odprta in zaprta žoga",
            opis: "Obrambna linija se premika glede na to, ali ima nasprotnik z žogo čas za podajo v globino.",
            vedenja: [
              "Zaprta žoga (pritisk na žogo): linija stopi naprej in skrajša prostor.",
              "Odprta žoga (ni pritiska): linija se umakne in zaščiti prostor za seboj.",
              "Linijo vodita vratar in centralna branilca z enotnimi kratkimi klici: »GOR« (linija naprej), »STOJ« (linija drži), »NAZAJ« (umik), »SKUPAJ« (strnitev).",
              "Klici so enaki od U-15 do članov – glasno, kratko, ob vsaki podaji nasprotnika.",
            ],
            kazalnik: "Število prejetih podaj za našo obrambno linijo.",
          },
          {
            koda: "O6",
            naslov: "Obramba predložkov",
            opis: "Najprej preprečimo predložek, nato zaščitimo ključne cone v kazenskem prostoru.",
            vedenja: [
              "Igralec ob žogi blokira predložek.",
              "Zaščitimo prvo vratnico, prostor okoli 11 m in drugo vratnico.",
              "6 ali 8 pokrije rob kazenskega prostora za odbite žoge.",
            ],
            kazalnik: "Število nasprotnikovih strelov po predložkih.",
          },
        ],
      },
    ],
  },
  {
    id: "prehod-napad",
    naslov: "Prehod iz obrambe v napad",
    cilj: "Izkoristiti nasprotnikovo neorganiziranost ali žogo varno zadržati in preiti v organiziran napad.",
    podfaze: [
      {
        naslov: "Prve sekunde po osvojitvi",
        principi: [
          {
            koda: "PN1",
            naslov: "Prvi pogled naprej",
            opis: "Po osvojitvi je prva misel globina: ali lahko takoj ogrozimo nasprotnikov gol?",
            vedenja: [
              "Igralec, ki osvoji žogo, najprej pogleda naprej.",
              "Najbližji napadalci takoj ponudijo tek v globino.",
            ],
            kazalnik: "% osvojenih žog, po katerih je prva podaja naprej.",
          },
          {
            koda: "PN2",
            naslov: "Protinapad ali varovanje posesti",
            opis: "Odločitev temelji na položaju nasprotnika in prostoru, ne na navadi.",
            vedenja: [
              "Nasprotnik neorganiziran in je prostor za njegovo obrambo: protinapad v največ 3–4 podajah.",
              "Nasprotnik organiziran: žogo odnesemo iz cone pritiska in preidemo v gradnjo (N1–N6).",
            ],
            kazalnik: "% pravilnih odločitev (opazovanje posnetka).",
          },
          {
            koda: "PN3",
            naslov: "Izhod iz cone pritiska",
            opis: "Žogo hitro odigramo stran od cone, kjer smo jo osvojili, saj tam nasprotnik izvaja protipritisk.",
            vedenja: [
              "Prva podaja stran od pritiska ali na drugo stran.",
              "Krila in bočna branilca se takoj razširijo.",
            ],
            kazalnik: "% osvojenih žog, ki jih zadržimo več kot 5 s.",
          },
          {
            koda: "PN4",
            naslov: "Vključevanje v protinapad",
            opis: "V protinapadu sodelujejo vsaj 3–4 igralci s teki v različnih smereh.",
            vedenja: [
              "En igralec napade globino, en ponudi podporo, en napade drugo stran.",
              "Igralec z žogo vodi žogo v prostor in veže branilca, preden poda.",
            ],
            kazalnik: "Število protinapadov, ki se končajo s strelom.",
          },
        ],
      },
    ],
  },
  {
    id: "prehod-obramba",
    naslov: "Prehod iz napada v obrambo",
    cilj: "Glavni princip: žogo poskušamo osvojiti nazaj v 5 sekundah blizu mesta izgube. Ko to ni mogoče, preklopimo na umik in zaščito sredine.",
    struktura: "Predpogoj v napadu: vsaj 3 + 1 igralci varujejo za žogo (npr. 2 centralna branilca + bočni branilec šibke strani v notranjosti + 6).",
    podfaze: [
      {
        naslov: "Predpogoj (v napadu)",
        principi: [
          {
            koda: "PO1",
            naslov: "Zavarovanje med napadom 3 + 1 (rest defence)",
            opis: "Med napadom vsaj 3 + 1 igralci varujejo za žogo – brez tega protipritisk ni varen in nasprotnik ima odprt protinapad.",
            vedenja: [
              "Za žogo vedno vsaj 3 + 1: 2 centralna branilca + bočni branilec šibke strani v notranjosti + 6 pred njimi.",
              "Varovalci stojijo tako, da pokrijejo nasprotnikove napadalce in sredino (nasprotnikovi napadalci + 1).",
              "6 in centralni branilec nikoli v isti liniji z žogo; ko eden od 3 + 1 napade, ga drug nadomesti.",
            ],
            kazalnik: "Število nasprotnikovih protinapadov, ki pridejo do naše tretjine.",
          },
        ],
      },
      {
        naslov: "Po izgubi žoge",
        principi: [
          {
            koda: "PO2",
            naslov: "Protipritisk 5 sekund blizu mesta izgube",
            opis: "Žogo poskušamo osvojiti nazaj v 5 sekundah blizu mesta izgube, preden se nasprotnik obrne in organizira.",
            vedenja: [
              "Najbližji igralec takoj napade žogo in ji zapre pot naprej (telo med žogo in našim golom).",
              "Druga dva najbližja zapreta najbližji podaji – v presingu so najbližji trije igralci.",
              "Druga in tretja linija se strneta proti žogi; kdor ni v presingu, zapre podajo naprej in skozi sredino.",
              "Pritisk ostane blizu mesta izgube – ne lovimo žoge čez celo igrišče.",
            ],
            kazalnik: "Osvojene žoge v 5 s po izgubi (blizu mesta izgube).",
          },
          {
            koda: "PO3",
            naslov: "Preklop na umik in zaščito sredine",
            opis: "Če nosilec žoge ni pod pritiskom ali smo v manjšini (ali po 5 s brez osvojitve), preklopimo na umik in zaščito sredine.",
            vedenja: [
              "Sprožilci umika: nosilec žoge ni pod pritiskom (obrnjen, ima čas) ali smo v številčni manjšini okoli žoge.",
              "Igralci tečejo po najkrajši poti proti svojemu golu, za linijo žoge, najprej zaprejo sredino.",
              "Najbližji igralec upočasni nasprotnika (ne gre v tveganje); glasna komunikacija: kdo pokriva koga.",
              "Taktični prekršek: pri U-15 ga ne treniramo in ne zahtevamo (fair play, razvoj obrambe brez prekrška); pri članih samo zrelo, nikoli v kazenskem prostoru.",
            ],
            kazalnik: "Čas do vzpostavitve srednjega bloka po izgubi (opazovanje); nasprotnikovi protinapadi skozi sredino.",
          },
        ],
      },
    ],
  },
];

export type Vloga = { pozicija: string; vPosesti: string; brezPosesti: string };

/** Ključne naloge po pozicijah v 1-4-3-3 (osnova za IDP). */
export const vloge: Vloga[] = [
  { pozicija: "Vratar (1)", vPosesti: "Dodatni igralec pri gradnji (N1), igra z obema nogama, izbira med kratko in dolgo podajo.", brezPosesti: "Med presingom stoji 25–30 m pred golom in pokriva prostor za visoko linijo (izhod na dolge žoge); vodi obrambo pri predložkih." },
  { pozicija: "Centralni branilec (4, 5)", vPosesti: "Široka postavitev, vodenje žoge v prostor, podaje skozi prvo linijo.", brezPosesti: "Vodi visoko obrambno linijo (O5): ob presingu stopi naprej, pokrije nasprotnikovega napadalca in zgosti sredino; zavarovanje med napadom (PO1)." },
  { pozicija: "Bočni branilec (2, 3)", vPosesti: "Širina ali notranja pozicija glede na krilo (N5), prekrivanje/podkrivanje (N7).", brezPosesti: "Ob presingu stopi na nasprotnikovo krilo (O2); na šibki strani v notranjost – zgosti sredino." },
  { pozicija: "Zadnji vezni (6)", vPosesti: "Povezava gradnje, spust med branilca (N1), menjava strani (N6).", brezPosesti: "V presingu pokrije nasprotnikovega 10 / najvišjega veznega; varuje prostor pred obrambno linijo (O3), sidro zavarovanja (PO1)." },
  { pozicija: "Vezna igralca (8)", vPosesti: "Igra med linijami v polprostorih (N4), teki v kazenski prostor (N8).", brezPosesti: "Pritisk v sredini: pokrije nasprotnikovega 6/8 (O1), ob podaji na bočnega branilca drsi na stran; protipritisk (PO2)." },
  { pozicija: "Krilo (7, 11)", vPosesti: "Širina (N5), 1v1 (N7), napad druge vratnice (N8).", brezPosesti: "Pritiska centralnega branilca in s senco zapira bočnega (O1, O2); ob podaji na bočnega branilca pritisk iz notranjosti navzven; umik na pozicijo (PO3)." },
  { pozicija: "Napadalec (9)", vPosesti: "Veže centralna branilca, napada globino, igra s hrbtom proti golu za tretjega igralca.", brezPosesti: "Pritiska centralnega branilca z žogo, usmerja pritisk in zapira podajo na drugo stran (O2)." },
];

export const sekundarniSistem = {
  sistem: "1-4-3-1-2",
  kdaj: [
    "Proti ekipi z dvema centralnima branilcema in šibkim povezovanjem v sredini.",
    "Ko želimo več igralcev v centralnem koridorju in dva napadalca v kazenskem prostoru.",
  ],
  spremembe: [
    "Širino dajeta izključno bočna branilca – zato morata biti visoko (N5).",
    "10 je stalno med linijami (N4); 8-ki pokrivata polprostore in podpirata bočna branilca.",
    "Zavarovanje (PO1) je bolj izpostavljeno: 6 in centralna branilca ne smeta biti v isti liniji z žogo.",
    "Brez žoge: 1-4-3-1-2 je ozek – strani nasprotnika moramo pokriti z drsenjem 8-k.",
  ],
};

export const prilagoditveU15 = [
  "Principi so okvir za odločanje, ne pravila za mehansko izvajanje: igralec lahko izbere drugo rešitev, če jo zna utemeljiti.",
  "Napake pri gradnji iz ozadja so del učnega procesa; ne kaznujemo jih z dolgo žogo.",
  "Rotacija igralcev po več pozicijah (vsaj dve na igralca) za razumevanje igre.",
  "Upoštevamo biološko zrelost (PHV): višina in trajanje pritiska ter ocenjevanje igralcev sta prilagojena dejanski zrelosti.",
  "Taktični prekrški niso del našega modela – v prehodu v obrambo jih ne učimo.",
];

export const odprtaVprasanja = [
  "Ali bočna branilca v gradnji vstopata v notranjost (obrnjen bočni branilec) ali ostajata na širini? Odvisno od profila igralcev.",
  "Ali je dolga podaja na 9 ali za obrambno linijo sprejemljiva rešitev pri gradnji pod pritiskom? Kdaj?",
  "Kateri igralci v trenutni ekipi dejansko zmorejo igrati med linijami (N4)? Model mora slediti sposobnostim igralcev.",
  "Standardne situacije še niso del osnutka.",
];

/** Vsi principi po kodi – za povezave iz analize tekme. */
export const principiPoKodi: Record<string, Princip> = Object.fromEntries(
  fazeIgre.flatMap((f) => f.podfaze.flatMap((p) => p.principi)).map((p) => [p.koda, p]),
);
