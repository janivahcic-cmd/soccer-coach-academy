// Priprava na UEFA Pro: lekcije, preverjanja, odgovori na Pro ravni in povezava z delom pri U-15.
// Brez imen igralcev (javni repozitorij).

export type Lekcija = {
  id: string;
  steber: string;
  naslov: string;
  bistvo: string;
  vsebina: { naslov: string; tocke: string[] }[];
  preverjanje: string;
  odgovor: string;
  dopolnitve?: string[];
  napake: string[];
  u15: string[];
  /** Neobvezno: konkreten načrt (npr. teden po dnevih). */
  nacrt?: { naslov: string; uvod?: string; dnevi: { dan: string; vsebina: string[] }[]; spremljanje?: string[] };
  opomba?: string;
};

export const STEBRI = [
  { id: "2", naslov: "Točka 2: Vodenje in odnosi", opis: "Disciplina, uprava, mediji in javnost." },
  {
    id: "3",
    naslov: "Točka 3: Igralec in ekipa",
    opis: "Razvoj posameznika, samoregulacija in kultura visoke uspešnosti; profil pozicije in profiliranje igralcev (UEFA učni načrt).",
  },
];

export const lekcije: Lekcija[] = [
  {
    id: "2-2",
    steber: "2",
    naslov: "Disciplina: najboljši igralec drugič zamudi pred derbijem",
    bistvo: "Posledica ni tvoja odločitev o igralcu, ampak izvedba pravila, ki velja za vseh 25.",
    vsebina: [
      {
        naslov: "Kaj komisija preverja",
        tocke: [
          "Jasna odločitev: igra ali ne.",
          "Doslednost: kaj bi naredil z 18. igralcem v kadru? Enako mora veljati za najboljšega.",
          "Vnaprej dogovorjena pravila: posledice določiš na začetku sezone, najbolje s kapetani.",
          "Imenovana vrednota: povej, katero vrednoto ščitiš.",
        ],
      },
    ],
    preverjanje: "Najboljši igralec je drugič zamudil, pred vami je derbi. Ali igra?",
    odgovor:
      "Ščitim vrednoto odgovornosti do ekipe in verodostojnost pravil, ki smo jih na začetku sezone dogovorili s kapetani. Najprej se z igralcem pogovorim na štiri oči in ugotovim razlog. Če je upravičen, posledice ni; ekipi povem, da je bil razlog upravičen, podrobnosti ostanejo zasebne. Če ni upravičen, izvedem dogovorjen korak: druga zamuda pomeni, da na derbiju začne na klopi, enako kot bi začel kdorkoli od 25. Kapetan in štab izvesta pred ekipo. Igralcu povem, kako se vrne v začetno postavo – ukrep zadeva vedenje, ne njegove vrednosti.",
    dopolnitve: [
      "Vrednota na začetek odgovora, ne na konec.",
      "Lestvica posledic (primer): 1. zamuda opomin, 2. začne na klopi, 3. izven kadra – enako za vse.",
      "Natančen ukrep: »začne na klopi« (lahko vstopi) ali »ne igra«, kot je dogovorjeno.",
    ],
    napake: [
      "Opomin brez posledice pri drugi zamudi – ekipa razume, da pravila za najboljše ne veljajo.",
      "Posledica, izmišljena na dan dogodka.",
      "Javno razkritje zasebnega razloga.",
    ],
    u15: [
      "Najprej vzrok, nato ukrep: mladostnik pogosto ni sam kriv zamude (prevoz, šola, starši).",
      "Pravila ekipe in lestvico posledic dogovori na začetku sezone s kapetani; staršem jih pošlji pisno.",
    ],
  },
  {
    id: "2-3",
    steber: "2",
    naslov: "Odnos z upravo in športnim direktorjem",
    bistvo:
      "Predsednika spoštljivo poslušaš, odločitev o postavi ostane pri tebi in jo utemeljiš z dogovorjenimi merili; športni direktor za klic izve od tebe še isti dan.",
    vsebina: [
      {
        naslov: "Ključne točke",
        tocke: [
          "Trenerji redko izgubijo službo zaradi taktike, pogosto zaradi razhajanja pričakovanj z upravo.",
          "Struktura kluba: uprava (finance, vizija), športni direktor (tvoj neposredni nadrejeni), trener (ekipa in tekme).",
          "Cilji morajo biti dogovorjeni in zapisani na začetku sezone.",
          "Proaktivno poročanje: uprava izve od tebe, preden vpraša.",
          "Potrebe po igralcih opišeš kot profil, ne z imenom.",
        ],
      },
    ],
    preverjanje:
      "Po desetih krogih si na 8. mestu, cilj je bil 5. mesto. Predsednik te pokliče neposredno, mimo športnega direktorja, in zahteva, da začne igrati njegov priljubljeni igralec. Kaj narediš?",
    odgovor:
      "Predsednika spoštljivo poslušam in mu povem, da odločitve o postavi sprejemam po dogovorjenih merilih. Še isti dan o klicu obvestim športnega direktorja, ker je moj neposredni nadrejeni in ne sme biti presenečen. Igralca pošteno ocenim: če si zasluži priložnost, jo dobi zaradi meril, ne zaradi pritiska. Športnemu direktorju sam prinesem kratko poročilo po desetih krogih: stanje glede na zapisane cilje, vzroke za zaostanek in konkreten načrt za naslednje kroge. Tako ščitim linijo odločanja, verodostojnost izbire pri igralcih in zaupanje uprave.",
    napake: [
      "Tiho ubogaš – izgubiš slačilnico, postavo določa predsednik.",
      "Spreš se s predsednikom ali greš v medije.",
      "Športnemu direktorju ne poveš – tudi ti greš mimo linije.",
      "Odgovarjaš samo s taktiko, brez ciljev in meril.",
    ],
    u15: [
      "Zapisani cilji: rezultatski (zimska liga, prvenstvo) in razvojni (prehodi med skupinami A, B, C, razvojne minute).",
      "Enak postopek ob pritisku starša ali vodstva za minute: poslušaš, se skličeš na merila, obvestiš svojo linijo, pokažeš pot igralca.",
    ],
  },
  {
    id: "2-4",
    steber: "2",
    naslov: "Mediji in javnost",
    bistvo:
      "Vsaka izjava gre do treh občinstev hkrati: igralcev, uprave in navijačev. Igralci tvojo novinarsko konferenco preberejo prvi.",
    vsebina: [
      {
        naslov: "1. Zlato pravilo: hvali javno, kritiziraj zasebno",
        tocke: [
          "✗ »Naš branilec je naredil otroško napako.«",
          "✓ »Kot ekipa nismo bili dovolj zbrani pri prekinitvah. To bomo popravili.«",
        ],
      },
      {
        naslov: "2. Tri ključna sporočila (primer po porazu)",
        tocke: ["Rezultat ni dober in prevzemam odgovornost.", "V igri vidim stvari, na katerih gradimo.", "Fokus je na naslednji tekmi."],
      },
      {
        naslov: "3. Nevarna vprašanja",
        tocke: [
          "Sodnik: »Analiziram svojo ekipo, ne sodnika.«",
          "Odstop ali služba: »To vprašanje je za upravo. Jaz delam na naslednji tekmi.«",
          "Posameznik: »O posameznikih govorim z igralci, ne preko medijev.«",
          "Prestopi: »O igralcih drugih klubov ne govorim.«",
        ],
      },
      {
        naslov: "4. Starši in navijači",
        tocke: [
          "Starši: jasna pravila na začetku sezone, določeni termini za pogovor, nikoli pogovor tik po tekmi.",
          "Navijači: spoštovanje tudi ob žvižgih; nikoli ne odgovarjaj na tribuno ali na družbenih omrežjih.",
        ],
      },
    ],
    preverjanje: "Izgubili ste derbi 0:3, vratar je naredil dve napaki. Novinar vpraša: »Ali boste vratarja na naslednji tekmi zamenjali?«",
    odgovor:
      "Danes smo izgubili kot ekipa in odgovornost prevzemam jaz. Pri golih smo naredili več napak, ne samo ena. Vratar ima moje zaupanje. O postavi bomo kot vedno odločili med tednom na treningih in je ne bom napovedoval tukaj. Zdaj je pomembno, da se hitro poberemo za naslednjo tekmo. (Če vztraja:) Analizo naredimo v slačilnici, ne prek medijev. Kritike posameznega igralca od mene ne boste slišali.",
    dopolnitve: [
      "Ne obljubiš (»seveda bo branil«) in ne napoveš (»bomo videli«) – oboje te veže ali javno obsodi.",
      "Za kamero: pogovor z vratarjem na štiri oči, video analiza s trenerjem vratarjev, odločitev po merilih; če ga zamenjaš, mu poveš sam pred objavo postave.",
    ],
    napake: ["»Bomo videli …«", "»Napake vratarja so nas stale tekme.«", "Sodnik, teren, utrujenost.", "»Brez komentarja« ali nervozen ton."],
    u15: [
      "Namesto novinarjev: starši ob ograji, WhatsApp skupine, govor v slačilnici, ki ga igralci povedo doma.",
      "Takoj po tekmi samo: »Izgubili smo kot ekipa, pogovorimo se na treningu.«",
      "Na naslednjem treningu vratarja namenoma postaviš v podobne situacije in pohvališ pogum, ne samo izid.",
    ],
  },
  {
    id: "3-1",
    steber: "3",
    naslov: "Profil pozicije in profil igralca",
    bistvo: "Razlika med profilom pozicije (iz modela igre) in profilom igralca je individualni razvojni načrt (IRN), ki ga igralec soustvarja.",
    vsebina: [
      {
        naslov: "1. Profil pozicije izhaja iz modela igre (vseh 5 trenutkov)",
        tocke: [
          "Primer – bočni branilec v 1-4-3-3 z visokimi bočnimi:",
          "Napad: širina, 1:1, predložki iz globine.",
          "Obramba: 1:1 proti krilu, pokrivanje za stoperjem.",
          "Prehod v obrambo: sprint nazaj ali takojšen pritisk, če je blizu žoge.",
          "Prehod v napad: hiter vtek po boku.",
          "Prekinitve: vloga pri kotih.",
        ],
      },
      {
        naslov: "2. Profil igralca (1–5) po štirih področjih",
        tocke: [
          "Tehnika: sprejem, podaja, predložek.",
          "Taktika: postavljanje, odločanje, branje igre.",
          "Fizika: hitrost, vzdržljivost, ponovljivi šprinti.",
          "Psihosocialno: samozavest, vodenje, odziv na napake.",
        ],
      },
      {
        naslov: "3. IRN",
        tocke: [
          "Dve močni točki, ki ju okrepiš.",
          "Ena do dve šibki točki, ki ju izboljšaš.",
          "Merljiv cilj in rok (npr. 8 tednov).",
          "Kdo v štabu je odgovoren in kako se spremlja (video, GPS, trening).",
        ],
      },
      {
        naslov: "4. Samoregulacija: igralec je soavtor",
        tocke: ["Igralec oceni sebe, primerjata oceni in skupaj določita cilj – tako se nauči sam spremljati svoj razvoj."],
      },
    ],
    preverjanje:
      "Stoper je močan v igri v zraku in v duelih, a pod pritiskom slabo gradi igro od zadaj. Model zahteva gradnjo od zadaj. Zapiši IRN: dve močni točki, ena šibka, merljiv cilj in rok.",
    odgovor:
      "IRN – stoper, 8 tednov. Močni točki: (1) igra v zraku – obdrži uspešnost zračnih duelov nad 70 %; (2) dueli 1:1 – postane vodja obrambne linije pri pokrivanju. Šibka točka: gradnja pod pritiskom – sprejem z odprtim telesom in podaja skozi prvo linijo nasprotnika. Merljivi cilji: podaje pod pritiskom z 68 % na 80 %; vsaj 3 progresivne podaje na tekmo (zdaj 1); vsaj enkrat na tekmo sam vnese žogo v prostor, ko ga nihče ne pokriva. Kako: 2× tedensko 15 min individualno pred treningom (sprejem s pogledom čez ramo, rondo 4:2 pod časovnim pritiskom); v igralnih vajah vloga prvega graditelja, ki dobi žogo od vratarja; tedenski 10-min video pogovor (2 dobri, 2 slabi situaciji). Odgovornost: pomočnik vodi individualno delo, analitik meri, igralec vsak teden sam oceni napredek 1–5. Kontrola po 4 in 8 tednih s primerjavo podatkov, nato nov cilj.",
    dopolnitve: [
      "Izmeri tudi močne točke: »vodja linije« → npr. ocena štaba ≥ 4/5 pri dvigu linije.",
      "Opredeli pojme: progresivna podaja = vsaj 10 m proti golu ali čez linijo nasprotnika.",
      "Vmesni cilj: 74 % do 4. tedna, 80 % do 8. tedna.",
      "Načrt, če napredka ni: zmanjšamo pritisk v vajah in z videom iščemo vzrok (tehnika, odločanje ali strah pred napako).",
      "Psihosocialno: za poskus podaje skozi linijo ga nikoli ne kritiziram, tudi če ne uspe.",
    ],
    napake: [
      "Splošen »dober stoper« brez povezave z modelom igre.",
      "Cilji brez meritve ali roka.",
      "Trener načrt narekuje, igralec ga samo posluša.",
      "Delo samo na šibkosti – močne točke so igralčeva identiteta.",
    ],
    u15: [
      "En cilj namesto treh, trener vodi več, šteje poskus in ne samo izid.",
      "Sistem že meri kazalnik »podaje pod pritiskom« (stran Tekme, pravilo na strani Razvoj).",
      "Razvoj profila stoperja: U-15 pogum za gradnjo in odprto telo → U-17 podaje skozi linijo in vodenje žoge v prostor → člani gradnja pod visokim pritiskom in vodenje linije.",
    ],
  },
  {
    id: "3-2",
    steber: "3",
    naslov: "Kultura visoke uspešnosti: varnost in standardi po porazih",
    bistvo:
      "Po porazih ne nižaš standardov in ne stopnjuješ pritiska. Dvigneš psihološko varnost in vrneš odgovornost igralcem – tako ekipa pride v kvadrant visoke uspešnosti (visoka varnost + visoki standardi).",
    vsebina: [
      {
        naslov: "Štirje kvadranti (varnost × standardi)",
        tocke: [
          "Nizka varnost, nizki standardi: apatija.",
          "Visoka varnost, nizki standardi: udobje – prijetno, a brez napredka.",
          "Nizka varnost, visoki standardi: tesnoba – strah pred napako, mladi ne poskušajo.",
          "Visoka varnost, visoki standardi: visoka uspešnost – drzni poskusi in tekmovalna raven.",
        ],
      },
      {
        naslov: "Trije ukrepi za naslednji teden",
        tocke: [
          "Sestanek s 3–5 vodji pred zborom ekipe: dejstva (standardi in rezultat), en fokus tedna, ki ga vodje predstavijo in nadzorujejo.",
          "Varnost za mlade: hvalim odločitev in poskus, ne izida; bonus točka za drzno rešitev; mentor med izkušenimi; napaka je podatek za učenje.",
          "Tekmovalnost nazaj: kratke tekmovalne vaje z vidnim rezultatom, mešane ekipe, ekipa tedna; izkušeni so odgovorni za korak svojega mladinca.",
        ],
      },
    ],
    preverjanje:
      "Ekipa je izgubila več tekem zapored. Izkušeni igralci so popustili pri intenzivnosti in odnosu, mladi se bojijo napak in ne poskušajo. Kaj narediš naslednji teden?",
    odgovor:
      "Za naslednji teden predlagam tri ukrepe. Prvič, v ponedeljek pred zborom ekipe sestanek s 3–5 vodji: pregledamo, kaj se je pokvarilo pri standardih in kaj pri rezultatu, in se dogovorimo za en fokus tedna, na primer »vsaka vaja na tekmovalni ravni«; vodje ga predstavijo ekipi in ga nadzorujejo, tako standard nosijo igralci, ne samo trener. Drugič, varnost za mlade: hvalim odločitev in poskus, ne izida, v igralnih oblikah dam bonus točko za drzno rešitev, vsak mladinec dobi mentorja med izkušenimi, napaka je podatek za učenje, ne razlog za kazen. Tretjič, tekmovalnost nazaj na trening: kratke tekmovalne vaje z vidnim rezultatom, mešane ekipe izkušenih in mladih, ekipa tedna; izkušeni dobijo odgovornost, da njihov mladinec naredi korak naprej. Opazujem, kdo se vrne na tekmovalno raven – to mi pomaga pri postavi in pri naslednjem sestanku z vodji. Bistvo: po porazih ne nižam standardov in ne stopnjujem pritiska, dvignem varnost in vrnem odgovornost igralcem.",
    dopolnitve: [
      "Merila za kvadrant: več poskusov skozi linijo in več dobljenih dvobojev kot prejšnji teden, RPE v načrtovanem območju.",
      "Neformalni negativni vodje ne gredo v skupino vodij – z njimi govoriš posebej.",
      "Rezultat ni edini kriterij tedna: če tekmo izgubimo, a se kazalniki izboljšajo, je teden uspešen – to pred tekmo poveš tudi upravi (Lekcija 2.3).",
      "Konkreten načrt treningov po dnevih (spodaj) pokaže, da ukrepi niso samo besede.",
    ],
    napake: [
      "Več teka in kazni po porazu – ekipa pade v tesnobo, mladi nehajo poskušati.",
      "Znižanje zahtev, »da se sprostijo« – ekipa pade v udobje.",
      "Trener sam nosi standard, vodje pa samo poslušajo.",
      "Javna analiza napak posameznikov pred ekipo.",
    ],
    u15: [
      "Pri 14–15 letih je strah pred napako še močnejši: pohvala poskusa (»dobro, da si igral skozi linijo«) je del vsakega treninga.",
      "Vodje so kapetani in igralci, ki jih izbere ekipa; mentor je starejši ali bolj izkušen igralec iste skupine.",
      "Kazalniki iz sistema: podaje pod pritiskom, osvojitve v 5 s, dueli (strani Tekme in Razvoj).",
    ],
    nacrt: {
      naslov: "Teden po porazih po dnevih (tekma v soboto, 5 treningov)",
      uvod:
        "Fokus tedna izberejo vodje: »Vsaka vaja na tekmovalni ravni.« Štiri stalne ekipe tedna, izkušeni in mladi skupaj, vsak mladinec ima mentorja v isti ekipi. Lestvica dvobojev in ekipa tedna sta vsak dan na tabli v slačilnici.",
      dnevi: [
        {
          dan: "Ponedeljek (MD-5): reset in odgovornost",
          vsebina: [
            "30 min s 3–5 vodji pred zborom: standardi in rezultat, en fokus, kdo ga predstavi.",
            "10 min ekipa: vodje predstavijo fokus, razglasijo ekipe tedna in pare mentor–mladinec.",
            "10 min video: 3 dobre situacije s tekme; napake samo na individualnih pogovorih.",
            "60 min nizka obremenitev: regeneracija za igralce z veliko minutami, rondo 5v2 s točkovanjem, 5v5 za igralce brez minut.",
          ],
        },
        {
          dan: "Torek (MD-4): tekmovalnost in dvoboji",
          vsebina: [
            "Turnir 1v1 in 2v2 na mala gola, 6–8 krogov po 45 s – točke na lestvico dvobojev.",
            "4v4 + 2 vratarja, mešane ekipe, 4 × 4 min: bonus točka za drzno rešitev, neuspešen poskus brez negativne točke.",
            "7v7 + 2 vratarja, 3 × 6 min: pritisk in protipritisk, štetje osvojitev v 5 s.",
            "5 min v parih: mentor mladincu pove eno pohvalo in en popravek.",
          ],
        },
        {
          dan: "Sreda (MD-3): igra skozi linije",
          vsebina: [
            "Pozicijska igra 8v8 + 3 v treh conah: podaja skozi linijo 2 točki, nazaj ali vstran 0; trener glasno pohvali poskus.",
            "10v10 na 3/4 igrišča, 2 × 12 min, po izgubi 5 s protipritisk; izkušeni vodijo komunikacijo, trener čim manj ustavlja.",
            "10 min individualno z igralci, ki so po porazih padli: kaj potrebujejo, ne kaj so naredili narobe.",
          ],
        },
        {
          dan: "Četrtek (MD-2): priprava na nasprotnika",
          vsebina: [
            "15 min video: 2–3 značilnosti nasprotnika in naš odgovor.",
            "11v0, nato 11v11 v polovični hitrosti: gradnja proti njihovemu pritisku.",
            "Prekinitve v obrambi in napadu – mladi dobijo naloge napisane na listu.",
            "8v8, 2 × 5 min, ekipe tedna – rezultat na lestvico.",
          ],
        },
        {
          dan: "Petek (MD-1): aktivacija in zaupanje",
          vsebina: [
            "45 min: hitrost, kratek rondo, prekinitve, 5v5 na dva dotika.",
            "Razglasitev ekipe tedna in »koraka tedna«: vsak mentor v eni povedi pove, kaj je njegov mladinec izboljšal.",
            "Postava po pogovoru; kdor ostane na klopi, izve osebno.",
            "2 min nagovor vodij; trener zaključi s tremi sporočili: smo ekipa, naš standard ostaja, igramo pogumno.",
          ],
        },
      ],
      spremljanje: [
        "Lestvica dvobojev (tor, čet): kdo se vrača na tekmovalno raven.",
        "Poskusi podaje skozi linijo pri mladih (sre): ali varnost deluje.",
        "Osvojitve v 5 s (tor, sre): intenzivnost po izgubi.",
        "RPE in počutje vsak dan: brez preobremenitve po porazih.",
        "Po tekmi sestanek z vodji: kaj je fokus prinesel, kdo je dvignil raven, naslednji fokus.",
      ],
    },
    opomba: "Vprašanje za preverjanje je povzeto po tvojem odgovoru; besedilo lekcije ni bilo dostopno (deljena povezava se ne naloži).",
  },
];
