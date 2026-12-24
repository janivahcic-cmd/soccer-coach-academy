// Opis izvedbe korak za korakom in tipične napake za glavne vaje T1 (A, B) in T2-B.
// Ključ je naslov vaje; uporabi se v lib/vaje-standard.ts (dopolni le, kar manjka).
type Nap = { napaka: string; popravek: string };
type Opis = { izvedba: string[]; napake: Nap[] };

const BREZ_DRSNIH: Nap = { napaka: "Drseči start od spredaj ali od zadaj v igri.", popravek: "Odvzem stoje; drseči start ni dovoljen – trener takoj ustavi in da žogo nasprotniku." };
const SIROKO: Nap = { napaka: "Igralci se zgrnejo okoli žoge, ni širine in globine.", popravek: "Bočni in krilo na črtah, ko ima ekipa žogo; trener zakliče »široko«." };
const POGLED: Nap = { napaka: "Sprejem brez pogleda – igralec ne ve, kje je pritisk.", popravek: "Pogled čez ramo tik preden žoga pride; sprejem stran od pritiska." };
const PODAJA_V_NOGE: Nap = { napaka: "Podaja v noge soigralcu, ki stoji.", popravek: "Podaja na nogo, ki je dlje od branilca, ali v prostor pred soigralcem, ki se giblje." };
const TEK_ZA_ZOGO: Nap = { napaka: "Po podaji igralec obstane in gleda žogo.", popravek: "Podaj in takoj teci v novo linijo – noge se premaknejo ob udarcu." };
const IGRA_TREN: Nap = { napaka: "Trener ustavlja prepogosto – igra nima ritma.", popravek: "Največ 3 ustavitve na serijo, vsaka ≤ 20 s s pokazano rešitvijo." };

export const OPISI_T1_T2: Record<string, Opis> = {
  // ─── T1 – različica A ───
  "30-15 Intermittent Fitness Test": {
    izvedba: [
      "Postavi 3 vzporedne proge po 40 m, vsaka 10 m široka; na obeh koncih in na sredini 3-m cone (stožci).",
      "Na vsaki progi 10–11 igralcev z razmikom ~1 m, vsak teče po svoji liniji; na vsaki progi en merilec s seznamom številk.",
      "Poskusni interval (3 min): igralci slišijo signale in vadijo ritem teka.",
      "Test: 30 s teka v ritmu signala, 15 s hoje do najbližje črte; začetek 8 km/h, vsaka stopnja +0,5 km/h.",
      "Kdor ob signalu ni v 3-m coni, dobi zamudo; po tretji izstopi in merilcu pove številko.",
      "Merilec zapiše zadnjo v celoti opravljeno stopnjo (VIFT) – iz nje se izračunajo razdalje za intervale.",
    ],
    napake: [
      { napaka: "Igralci tečejo pred signalom in prehitevajo.", popravek: "Teci v ritmu signala – vsak na svoji liniji, brez prehitevanja." },
      { napaka: "Merilec zamud ne šteje dosledno.", popravek: "Vsako zamudo takoj zapiši; tretja = izstop, brez izjem." },
    ],
  },
  "Rondo 5v2 – sproščeno (+ vratarji z žogo)": {
    izvedba: [
      "Postavi 4 mreže 12 × 12 m v vrsti (4 m razmika) na eni polovici širine; druga polovica z golom je za vratarje.",
      "V vsaki mreži 5 zunanjih na stranicah in 2 branilca v sredini.",
      "Zunanji igrajo z 2 dotikoma; razcepna podaja med branilcema = točka.",
      "Kdor izgubi žogo ali naredi napako, gre v sredino; branilec, ki je osvojil žogo, gre ven.",
      "6 serij po 2 min, 1 min odmora – nizka intenzivnost, veliko dotikov po testu.",
    ],
    napake: [
      { napaka: "Zunanji stojijo v kotu in zaprejo svojo podajno linijo.", popravek: "Premik po stranici, da je med tabo in nosilcem žoge vedno odprta linija." },
      POGLED,
    ],
  },
  "Intervali 15/15 po VIFT (85 %)": {
    izvedba: [
      "3 proge 65 × 10 m; start na 5 m, obrat označi barvni stožec po VIFT vsakega igralca (glej pravila).",
      "Igralci so po VIFT v 3 skupinah; v vsaki skupini 2 vala.",
      "Val 1 na pisk teče 15 s do svojega stožca in nazaj, val 2 hodi; po 15 s zamenjata.",
      "3 serije po 5 min (vsak 10 tekov), med serijami 2 min hoje in vode.",
      "Kdor dvakrat ne pride do starta v 15 s, se premakne na krajšo razdaljo.",
    ],
    napake: [
      { napaka: "Prvih 5 s prehitro, nato hoja.", popravek: "Enakomeren tempo: na obratu mora biti polovica časa (7–8 s)." },
      { napaka: "Obrat širok in z ustavljanjem.", popravek: "Nizko težišče, dotik črte z nogo, obrat na zunanji nogi." },
    ],
  },
  "Pozicijski rondo: vezna trojka + 4 zunanji proti 3": {
    izvedba: [
      "Postavi 3 mreže 20 × 24 m v vrsti (2,5 m razmika).",
      "V vsaki mreži 4 zunanji na stranicah (eden je vratar), v sredini vezna trojka (6, 8, 8) proti 3 branilcem; v tretji mreži dodaten joker.",
      "Trojka se postavi v trikotnik; zunanji igrajo z 2 dotikoma, trojka prosto.",
      "Točka: podaja od zunanjega skozi sredino do zunanjega na drugi strani.",
      "5 serij po 3 min, 1 min odmora; po vsaki seriji branilci zamenjajo trojko.",
    ],
    napake: [
      { napaka: "Trojka stoji v ravni liniji, podaja ne gre skozi.", popravek: "Trikotnik: eden globoko, dva med branilci – vedno dve podajni liniji." },
      { napaka: "Sprejem z zaprtim telesom, igralec se mora obrniti.", popravek: "Sprejem z odprtim telesom v smer naslednje podaje." },
    ],
  },
  "Izhod z vratarjem in šestico (raven C, srednja intenzivnost – dan pred testi)": {
    izvedba: [
      "2 polovici 32 × 30 m; na čelni črti gol, ob sredini ciljna cona 5 m.",
      "Na vsaki polovici vratar + 7 modrih (2, 3, 4, 5, 6, 8, 10) proti 7 rdečim; 5 rdečih pritiska, 2 branita ciljno cono.",
      "Vsak začetek pri vratarju: branilca se razpreta do bočnih črt, šestica se pokaže med napadalcema.",
      "Modri dobijo točko, ko z vodenjem ali podajo pridejo v ciljno cono; rdeči po osvojitvi napadajo gol (2 točki).",
      "3 igre po 6 min, odmor 1,5 min; po 2. igri ekipi zamenjata vlogi.",
    ],
    napake: [
      { napaka: "Šestica se skrije za napadalca.", popravek: "Šestica se pokaže med napadalcema z odprtim telesom." },
      { napaka: "Branilca ostaneta blizu vratarja.", popravek: "Branilca razprta do bočnih črt – vratar ima dve kratki in eno srednjo podajo." },
    ],
  },
  "Testne postaje: šprint 30 m · vodenje 20 m s 3 rezi · CMJ": {
    izvedba: [
      "Razdeli ekipo v 3 skupine (11/10/10); vsaka postaja ima merilca, ki zapisuje pod številko igralca.",
      "Šprint: 2 progi 30 m + 10 m izteka, visok štart s sprednjo nogo na črti; 2 poskusa, ≥ 2 min odmora, šteje boljši.",
      "Vodenje: 2 progi 20 m s 3 rezi; en poskus z rezi v levo, en v desno.",
      "CMJ: 3 skoki z rokami na bokih, 30 s odmora, šteje najboljši.",
      "Na pisk vsakih 8 min rotacija postaj (šprint → vodenje → CMJ).",
    ],
    napake: [
      { napaka: "Štart iz teka ali s premikom nazaj.", popravek: "Visok štart, sprednja noga na črti, brez zamaha nazaj – vedno enako." },
      { napaka: "Pri CMJ igralec zamahne z rokami.", popravek: "Roke ves čas na bokih, sicer skok ne velja." },
    ],
  },
  "1v1 v kanalu: usmeri in odvzemi (brez drsnega starta)": {
    izvedba: [
      "Postavi 7 kanalov 20 × 10 m (3 vzdolž × 3 počez, 2 prosta za vratarje); v vsakem 4 igralci.",
      "Branilec poda napadalcu na drugi strani kanala in takoj steče proti njemu.",
      "Zadnje 3 m kratki koraki, bočna drža – napadalca usmeri ven; napadalec skuša prečkati črto z vodenjem.",
      "Točka napadalcu za prečkanje, branilcu za odvzem in vodenje nazaj; akcija največ 8 s.",
      "6 serij po 2 min, 40 s odmora; po vsaki seriji menjava vlog.",
    ],
    napake: [
      { napaka: "Branilec prileti s polno hitrostjo in ga napadalec preigra.", popravek: "Zadnje 3 m zaviraj s kratkimi koraki; ustavi se na 1,5 m." },
      { napaka: "Branilec stoji naravnost in pusti obe strani.", popravek: "Bočna drža, notranjost zaprta – napadalca usmeri ven." },
    ],
  },
  "Igra 6v6 + 2 jokerja na 4 mala vrata": {
    izvedba: [
      "2 igrišči 32 × 30 m, na vsakem 4 mala vrata 2 m (dva na vsaki čelni črti).",
      "Na vsakem igrišču 6 proti 6, jokerja na bočnih črtah igrata z ekipo v posesti (2 dotika).",
      "Gol velja samo z vodenjem skozi mala vrata – ekipa mora preigrati ali najti prostega.",
      "2 igri po 4 min, odmor 2 min.",
      "Trener spodbuja menjavo strani prek jokerja, ko so ena vrata zaprta.",
    ],
    napake: [
      { napaka: "Ekipa napada samo ena vrata, ki so zaprta.", popravek: "Ko so vrata zaprta, prek jokerja na drugo stran – tam je prostor." },
      SIROKO,
    ],
  },
  "Struktura gradnje 7v7 + vratar (nizka intenzivnost)": {
    izvedba: [
      "2 polovici 32 × 30 m z golom in ciljno cono 5 m (enako kot v sredo).",
      "Na vsaki polovici vratar + 7 modrih proti 7 rdečim; tretji vratar menja.",
      "Vsak začetek pri vratarju; prvi del rdeči pritiskajo v kasu s 3, drugi del s 5.",
      "Rdeči po osvojitvi le vrnejo žogo vratarju (brez protinapada) – nizka intenzivnost dan pred tekmo.",
      "2 × 8 min, 2 min odmora; po seriji menjava vlog. Trener ustavi največ 3-krat na serijo.",
    ],
    napake: [
      { napaka: "Igralci stojijo v vzorcu brez gibanja.", popravek: "Vsak se premakne, ko žoga potuje – ne čakaj žoge na mestu." },
      IGRA_TREN,
    ],
  },
  "Standardne situacije – osnovna organizacija": {
    izvedba: [
      "Na obeh koncih označi kazenski prostor s stožci (16 × 26 m) in postavi gol.",
      "Trener na tabli pokaže postavitev (po številkah), nato prva izvedba v hoji in kasu.",
      "Kot v obrambi: 3 v liniji na vratarjevem prostoru, 3 za igralcem, 1 za odbito (6 min).",
      "Kot v napadu: teki na 1., srednjo in 2. vratnico, 1 za odbito, 1 varovanje (6 min).",
      "Prosti strel ob strani z istimi teki (4 min), nato menjava napad ↔ obramba; največ 6 skokov za glavo na igralca.",
    ],
    napake: [
      { napaka: "Igralci pridejo na mesto prezgodaj in stojijo.", popravek: "Tek na znak izvajalca (dvignjena roka) – prihod v cono ob udarcu." },
      { napaka: "V obrambi gledajo samo žogo.", popravek: "Pogled žoga–igralec, roka na nasprotniku, prvi dotik stran od gola." },
    ],
  },
  "Zaključek po zidu": {
    izvedba: [
      "Na vsaki polovici gol na čelni črti, 2 vrsti na 26 m (levo in desno) in zid pred kazenskim prostorom.",
      "Prvi iz vrste poda zidu, steče mimo njega in dobi povratno podajo v tek.",
      "Strel iz 14–16 m z največ 2 dotikoma.",
      "Vrsti izmenično levo in desno, vsakih 20 s en strel; zid menjaj vsake 2 min.",
      "Vratar največ ~25 strelov, tretji vratar menja vsake 4 min.",
    ],
    napake: [
      { napaka: "Strel s telesom nazaj – žoga gre čez gol.", popravek: "Stojna noga ob žogi, koleno nad žogo, udarec z nartom." },
      { napaka: "Tek po podaji zidu prepočasen ali naravnost v zid.", popravek: "Takoj po podaji pospešek mimo zidu v prostor, kamor bo prišla povratna žoga." },
    ],
  },

  // ─── T1 – različica B ───
  "Skeniranje v paru: pogled, barva, sprejem v smer": {
    izvedba: [
      "Celo igrišče, 14 parov na razdalji 10–12 m; trener stoji za prejemniki z barvnimi kartami.",
      "Podajalec poda, prejemnik tik pred sprejemom pogleda proti trenerju in glasno pove barvo (3 min).",
      "Barva določi smer sprejema: rdeča levo, rumena desno, brez karte naprej proti podajalcu (4 min).",
      "Barvo je treba povedati, preden se žoga dotakne noge; sprejem z nogo, ki je dlje od podajalca.",
      "Menjava vlog in še 3 min; podaja tudi z ene in druge strani.",
    ],
    napake: [
      { napaka: "Prejemnik pogleda prepozno – barvo pove po sprejemu.", popravek: "Pogled ob trenutku, ko podajalec udari žogo, ne ko žoga pride." },
      { napaka: "Sprejem z bližnjo nogo, telo zaprto.", popravek: "Sprejem z oddaljeno nogo, telo odprto v smer barve." },
    ],
  },
  "Sprejem skozi vratca v štirih kvadratih": {
    izvedba: [
      "4 kvadrati 14 × 14 m na zgornji polovici, v sredini vsakega vratca 2 × 2 m.",
      "V vsakem kvadratu 4 zunanji na stranicah in 3 notranji; zunanji poda notranjemu.",
      "Notranji pogleda, kateri zunanji je dvignil roko, in se skozi vratca obrne k njemu (sprejem in obrat v 2 dotikih) – 5 min.",
      "Brez dvignjene roke: notranji sam izbere stranico, ki je prosta (5 min); nato en notranji postane pasiven branilec za hrbtom (5 min).",
      "Med serijami 1 min odmora, menjava notranjih in zunanjih.",
    ],
    napake: [POGLED, { napaka: "Obrat zunaj vratc ali s tremi dotiki.", popravek: "Prvi dotik že skozi vratca v novo smer, drugi dotik podaja." }],
  },
  "Rondo 5v2 v dveh conah": {
    izvedba: [
      "2 polji 30 × 14 m na zgornji polovici, vsako razdeljeno na 2 coni 15 × 14 m.",
      "V vsaki coni 5 napadalcev proti 2 branilcema.",
      "Po 4 podajah v svoji coni podaja v drugo cono = točka; v drugo cono sledi en branilec.",
      "2 dotika; razcepna podaja med branilcema šteje kot 2 podaji; kdor izgubi žogo, gre branit.",
      "3 serije po 5 min, 1,5 min odmora.",
    ],
    napake: [
      { napaka: "Podaja v drugo cono brez priprave – žoga gre čez branilca v avt.", popravek: "Pred prenosom privabi branilca na eno stran, nato podaj na drugo." },
      { napaka: "Branilca pritiskata vsak zase.", popravek: "Prvi pritisne nosilca žoge, drugi zapre razcepno podajo." },
    ],
  },
  "Posest 6v6 + 2 jokerja (5 podaj ali prenos)": {
    izvedba: [
      "2 polji 31 × 30 m; na vsakem 6 proti 6 in 2 jokerja (2 dotika) z ekipo v posesti.",
      "Točka: 5 zaporednih podaj ali podaja od enega jokerja do drugega.",
      "Ko žoga gre iz igre, trener takoj vrže novo – ni čakanja.",
      "Trener na vsakem polju šteje sprejeme s pogledom pri dveh izbranih številkah na serijo.",
      "4 serije po 4 min, 1 min 20 s odmora.",
    ],
    napake: [POGLED, SIROKO],
  },
  "1v1 usmerjanje v štirih conah (sredinska in stranska vratca)": {
    izvedba: [
      "4 cone 15 × 13 m; na čelni strani sredinska vratca 3 m in dve stranski 2 m.",
      "Branilec poda napadalcu in zapre; napadalec skuša skozi vratca v največ 8 s.",
      "Sredinska vratca = 2 točki za napadalca, stranska = 1; osvojena žoga = 2 za branilca.",
      "Branilec z bočno držo zapre sredino in napadalca usmeri na stranska vratca; odvzem samo stoje.",
      "4 serije po 4 min; po akciji napadalec postane branilec, branilec gre na konec vrste.",
    ],
    napake: [
      { napaka: "Branilec zapre stran namesto sredine.", popravek: "Telo postavi tako, da je sredinska vratca za tvojim hrbtom – napadalca pošlji ven." },
      { napaka: "Branilec skoči v nogo prezgodaj.", popravek: "Napad na žogo samo ob slabem dotiku; sicer drži razdaljo 1,5 m." },
    ],
  },
  "5v5 + 4 nevtralni: zapiranje sredine v skupini": {
    izvedba: [
      "2 polji 30 × 15 m, v vsakem označena sredina 10 m; nevtralni na stranicah.",
      "Ekipa v posesti: 6 podaj = točka, podaja skozi sredino do nevtralnega na nasprotni strani = 2.",
      "Obramba: osvojena žoga v sredini = 2, drugje = 1 – skupina zapira sredino.",
      "Nevtralni 2 dotika, ne smejo podati drug drugemu.",
      "4 serije po 4 min, 1 min odmora; nevtralni se zamenjajo z eno ekipo po 2 serijah.",
    ],
    napake: [
      { napaka: "Branilci pritiskajo vsak svojega, sredina ostane prazna.", popravek: "Najbližji pritisne, ostali stopijo v sredino – zapri podajo skozi." },
      BREZ_DRSNIH,
    ],
  },
  "Usmerjena igra 7v7 s srednjim koridorjem": {
    izvedba: [
      "2 igrišči 32 × 30 m, po sredini označen koridor 10 m.",
      "Igrišče 1: 7v7 z 2 vratarjema; igrišče 2: 7v7 z vratarjem in 2 malima vratoma.",
      "Gol po akciji skozi koridor = 2, po krilu = 1; obramba: osvojitev v koridorju in zaključek v 6 s = 2.",
      "3 serije po 5 min, 2 min odmora; po vsaki seriji ekipe zamenjajo igrišči.",
      "Brez drsečih startov; na igrišču 2 na mala vrata samo z vodenjem.",
    ],
    napake: [
      { napaka: "Obramba se razširi in odpre koridor.", popravek: "Vezisti ostanejo v koridorju, krilo branimo s prestopom bočnega." },
      BREZ_DRSNIH,
    ],
  },
  "Podajni trikotniki: podaj in se premakni": {
    izvedba: [
      "7 trikotnikov s stranico 10 m po celem igrišču; na začetnem stožcu 2 igralca.",
      "Podaj in teci za žogo na naslednji stožec (2 min v vsako smer).",
      "Sprejem z zadnjo nogo, podaja z drugim dotikom (2 min v vsako smer).",
      "Igra 1-2: podaja, vrnitev, podaja na tretjega (2 min).",
      "Pred sprejemom pogled na naslednji stožec; največ 2 dotika.",
    ],
    napake: [TEK_ZA_ZOGO, { napaka: "Sprejem s sprednjo nogo – telo zaprto.", popravek: "Sprejem z zadnjo (oddaljeno) nogo, telo odprto proti naslednjemu stožcu." }],
  },
  "Trojke s kroženjem in senco (3 + 1)": {
    izvedba: [
      "7 kvadratov 12 × 12 m (4 zgoraj, 3 spodaj); v vsakem trojka in ena senca.",
      "Trojka drži žogo, senca zapira s 50 % (4 × 90 s, menjava sence).",
      "Pravilo kroženja: po podaji podajalec zamenja stranico kvadrata (4 × 90 s).",
      "Senca na 80 %; prestrežena žoga = senca zamenja tistega, ki je podal (2 × 2 min).",
      "2 dotika; dva ne smeta stati na isti stranici.",
    ],
    napake: [{ napaka: "Dva igralca na isti stranici – trikotnik izgine.", popravek: "Ko soigralec pride na tvojo stranico, se takoj premakni na prosto." }, PODAJA_V_NOGE],
  },
  "6v6 + 2 jokerja v dveh conah: podaja in prestop": {
    izvedba: [
      "2 polji 31 × 30 m, vsako razdeljeno na coni A in B.",
      "6 proti 6 in 2 jokerja z ekipo v posesti (2 dotika); pred podajo največ 3 igralci ekipe v drugi coni.",
      "Točka: podaja v drugo cono + podajalec v 3 s prestopi v isto cono in ponudi podporo.",
      "Branilci sledijo prenosu; ekipa po izgubi takoj pritiska.",
      "4 serije po 4 min, 1 min odmora.",
    ],
    napake: [TEK_ZA_ZOGO, BREZ_DRSNIH],
  },
  "Posest z menjavo strani (13v13 + 2 jokerja)": {
    izvedba: [
      "Celo igrišče 65 × 30 m, ob straneh koridorja po 6 m; jokerja na čelnih črtah (1 dotik).",
      "13 proti 13: v koridorju je lahko le 1 igralec ekipe v posesti, branilec ne vstopa.",
      "Točka: žoga iz enega stranskega koridorja v drugega v največ 4 podajah.",
      "V sredini 3 dotiki, v koridorju 2.",
      "3 serije po 5 min, 2 min aktivnega odmora (podaje v parih).",
    ],
    napake: [
      { napaka: "Menjava strani z dolgo podajo čez vse – žoga gre v avt.", popravek: "Menjava v 2–3 kratkih podajah prek šestice ali jokerja." },
      { napaka: "Igralec v koridorju stoji ob črti in čaka.", popravek: "Ko je žoga na drugi strani, se pripravi: pogled, telo odprto proti sredini." },
    ],
  },
  "Igra 7v7 v treh koridorjih": {
    izvedba: [
      "2 igrišči 32 × 30 m, vsako razdeljeno na 3 koridorje po 10 m.",
      "Igrišče 1: 7v7 z 2 vratarjema; igrišče 2: 7v7 z vratarjem in 2 malima vratoma.",
      "Gol velja le, če je bil ob zadnji podaji v vsakem koridorju igralec napadalne ekipe.",
      "Osvojena žoga v 5 s po izgubi = 1 dodatna točka.",
      "4 serije po 5 min, 1 min 40 s odmora; ekipe zamenjajo igrišči po 2 serijah.",
    ],
    napake: [SIROKO, { napaka: "Po izgubi ekipa takoj teče nazaj.", popravek: "Najbližji trije 5 s pritiskajo, šele nato umik." }],
  },
  "Igra 7v7 z vratarji – izhodiščno opazovanje": {
    izvedba: [
      "Ista 2 igrišča 32 × 30 m brez koridorjev; prosta igra in prosti dotiki.",
      "Vsak trener ima list in opazuje eno ekipo: širina v napadu, podpora za žogo, reakcija v 5 s po izgubi (da/ne).",
      "3 serije po 12 min, 3 min odmora; v odmoru en popravek na ekipo.",
      "Ekipe zamenjajo igrišči po vsaki seriji.",
      "Na koncu se zapisi primerjajo – izhodišče za naslednje tedne.",
    ],
    napake: [IGRA_TREN, BREZ_DRSNIH],
  },

  // ─── T2 – različica B ───
  "Tehnični trikotniki: podaj in se premakni v novo linijo": {
    izvedba: [
      "8 trikotnikov s stranico 9 m (4 zgoraj, 4 spodaj); v vsakem 3–4 igralci.",
      "Podaja po tleh, sprejem z zadnjo nogo, po podaji tek na naslednjo prosto pozicijo (2 × 3 min, menjava smeri).",
      "Nato dva dotika (2 × 3 min).",
      "Nihče ne teče za žogo – vedno v prazno linijo.",
      "Med serijami 40 s odmora.",
    ],
    napake: [TEK_ZA_ZOGO, { napaka: "Podaja v zrak ali odskočna.", popravek: "Stojna noga ob žogi, udarec z notranjim delom stopala čez sredino žoge." }],
  },
  "Posest 4v2 + menjalec: podaja mimo sence": {
    izvedba: [
      "4 mreže 12 × 12 m na zgornji polovici; v vsaki 4 obodni, 2 branilca in menjalec.",
      "Obodni se premika po svoji stranici; 2 dotika.",
      "Podaja med branilcema = točka.",
      "Menjalec vsakih 40 s zamenja branilca, ki je dlje v sredini – brez vrste in čakanja.",
      "4 serije po 3 min, 1 min odmora z menjavo branilcev.",
    ],
    napake: [
      { napaka: "Obodni stoji v kotu in je v senci branilca.", popravek: "Premik po stranici, dokler med tabo in žogo ni odprta linija." },
      POGLED,
    ],
  },
  "Posest 6v6 + 2 nevtralna v dveh poljih: tretji igralec in podpora": {
    izvedba: [
      "2 polji 31 × 20 m; na vsakem 6 proti 6 in 2 nevtralna (2 dotika).",
      "Točka: 6 zaporednih podaj, med njimi vsaj ena naprej in ena sprememba strani.",
      "Tretji igralec: ko je podaja naprej zaprta, igraj prek bližnjega do tretjega.",
      "Nevtralna menjaj po 2 serijah.",
      "4 serije po 3 min, 1 min odmora.",
    ],
    napake: [{ napaka: "Podpora preblizu – oba v istem pritisku.", popravek: "Podpora na 8–10 m, pod kotom, da vidi naprej." }, BREZ_DRSNIH],
  },
  "Igra 7v7: podaja – premik – podpora": {
    izvedba: [
      "2 igrišči 32 × 30 m; igrišče 1 z 2 vratarjema, igrišče 2 z vratarjem in 2 malima vratoma.",
      "Dodatna točka, ko igralec po podaji dobi žogo nazaj v novem kotu.",
      "Trener ustavi igro le ob ponavljajočem se problemu.",
      "3 serije po 4 min, 1 min 30 s odmora.",
      "Na igrišču 2 na mala vrata samo z vodenjem.",
    ],
    napake: [TEK_ZA_ZOGO, IGRA_TREN],
  },
  "Romb s premikom": {
    izvedba: [
      "7 rombov z diagonalo 12 m (razdalje prilagodi kakovosti skupine 10–14 m); v vsakem 4 igralci.",
      "Po podaji igralec teče v vogal, ki ga je zapustil prejemnik.",
      "2 dotika, sprejem z zadnjo nogo.",
      "V vsaki seriji druga smer kroženja.",
      "3 serije po 3 min, 1 min odmora.",
    ],
    napake: [TEK_ZA_ZOGO, { napaka: "Sprejem s sprednjo nogo – žoga gre nazaj.", popravek: "Sprejem z zadnjo nogo v smer naslednjega vogala." }],
  },
  "Posest 6v6 + 2 nevtralna – intervali po 3 min": {
    izvedba: [
      "2 polji 31 × 22 m – vsi igrajo, ni vrste.",
      "6 proti 6 in 2 nevtralna (2 dotika, menjava po vsaki seriji).",
      "Točka: 8 zaporednih podaj; po izgubi 5 s pritiska najbližjih treh.",
      "5 serij po 3 min, 1 min odmora – vzdržljivostni del z žogo.",
      "Vratarji s trenerjem vratarjev na pasu med poljema.",
    ],
    napake: [{ napaka: "Po izgubi vsi obstanejo.", popravek: "Najbližji trije takoj pritisnejo 5 s – trener glasno šteje." }, SIROKO],
  },
  "Posest z dvema conama in prenosom": {
    izvedba: [
      "2 polji 31 × 30 m, vsako razdeljeno na 2 coni; 6 proti 6 in 2 jokerja (2 dotika).",
      "Pred prenosom sta v drugi coni največ 2 igralca ekipe v posesti.",
      "Po 4–5 podajah v coni podaja v drugo cono = točka; ekipa sledi z največ 4 igralci.",
      "Branilci v drugi coni začnejo pritiskati šele po prenosu.",
      "4 serije po 3 min, 1 min 30 s odmora.",
    ],
    napake: [
      { napaka: "Prenos brez priprave – v isto stran, kjer je pritisk.", popravek: "Privabi pritisk na eno stran in prenesi na drugo." },
      { napaka: "Po prenosu ekipa ne sledi žogi.", popravek: "Takoj po prenosu 3–4 igralci prestopijo v novo cono kot podpora." },
    ],
  },
  "Igra 7v7: posest in prehod (5 s pritiska blizu žoge)": {
    izvedba: [
      "2 igrišči 32 × 30 m; igrišče 1 z 2 vratarjema, igrišče 2 z vratarjem in 2 malima vratoma.",
      "Prosta igra; osvojena žoga v 5 s po izgubi = 1 točka.",
      "Po izgubi najbližji trije 5 s pritiskajo, ostali zaprejo sredino.",
      "3 serije po 4 min, 1 min odmora; ekipe zamenjajo igrišči po vsaki seriji.",
      "Brez drsečih startov.",
    ],
    napake: [{ napaka: "Pritiska samo en igralec.", popravek: "Trije najbližji hkrati: eden na žogo, dva zapreta bližnji podaji." }, BREZ_DRSNIH],
  },
  "Vzorec izgradnje 1-4-3-3 brez nasprotnika, nato pasivni pritisk": {
    izvedba: [
      "2 polovici 32 × 30 m z golom na čelni strani; na vsaki vratar + 10 v postavi 1-4-3-3.",
      "Brez nasprotnika: 3 zaporedja (prek 6, prek bočnega, prek 8/10), vsako 5-krat (5 min).",
      "Od 5. min 4 presingarji na polovico s pasivnim pritiskom, usmerjajo na eno stran (5 min).",
      "Pritisk 60 %, presingarji se zamenjajo z eno linijo (5 min).",
      "Žoga začne vedno pri vratarju; brez dolge žoge.",
    ],
    napake: [
      { napaka: "Zaporedje se izvaja »na pamet«, brez pogleda na pritisk.", popravek: "Ko pride pritisk, izberi zaporedje glede na to, kje je prost igralec." },
      PODAJA_V_NOGE,
    ],
  },
  "Izhod 6v4 iz prve cone do ciljnih igralcev": {
    izvedba: [
      "2 polji: prva cona 20 × 30 m in ciljna cona 12 × 30 m.",
      "Vratar + 5 proti 4 v prvi coni, 3 ciljni igralci v ciljni coni (ne zapustijo cone).",
      "Branilci pritiskajo z usmerjanjem na eno stran; točka = kontroliran sprejem ciljnega igralca z obratom.",
      "Ko branilci osvojijo žogo, napadajo gol v 6 s.",
      "4 serije po 3 min, 90 s odmora; po vsaki seriji 4 igralci od strani zamenjajo branilce.",
    ],
    napake: [
      { napaka: "Ciljni igralec stoji s hrbtom in se ne more obrniti.", popravek: "Polobrat in pogled čez ramo pred sprejemom – obrat na strani brez branilca." },
      { napaka: "Gradnja ostane na strani, kamor usmerjajo branilci.", popravek: "Ko je stran zaprta, nazaj k vratarju in na drugo stran." },
    ],
  },
  "Izgradnja 8v6 od vratarja na 2 mala vrata": {
    izvedba: [
      "2 polji 32 × 30 m: velik gol in na drugi strani 2 mala vrata.",
      "Vratar + 7 proti 6; vsak napad začne vratar.",
      "Napad: gol na mala vrata samo z vodenjem; branilci po osvojitvi napadajo velik gol v 8 s.",
      "Skupina ob strani dela kratko tehnično nalogo (podaje z nogo z vratarjem).",
      "4 serije po 4 min, 90 s odmora; menjava po vsaki seriji.",
    ],
    napake: [{ napaka: "Prost igralec ni izkoriščen – podaja gre v pritisk.", popravek: "Pred podajo poišči prostega (8 proti 6 = vedno je en prost)." }, BREZ_DRSNIH],
  },
  "Usmerjena igra 7v7: kontroliran prehod v srednjo tretjino": {
    izvedba: [
      "2 igrišči 32 × 30 m, razdeljeni na tretjine (~10,7 m).",
      "Začetek vedno pri vratarju (na igrišču brez vratarja pri branilcu).",
      "Točka: sprejem v srednji tretjini z obratom; gol po tem = 2.",
      "Prisiljena dolga žoga iz prve tretjine = 0 točk.",
      "3 serije po 4 min, 1 min odmora.",
    ],
    napake: [
      { napaka: "Dolga žoga pod pritiskom namesto izhoda po tleh.", popravek: "Vrni žogo vratarju ali zamenjaj stran – dolga žoga ne šteje." },
      POGLED,
    ],
  },
  "Tretji igralec v trikotniku": {
    izvedba: [
      "7 trikotnikov s stranico 9 m; v vsakem igralci A, B, C in pasivni branilec.",
      "Brez branilca (4 min): A poda B, B odigra C, ki se odkrije šele, ko B sprejema.",
      "Pasivni branilec zapira podajo A–C; C izbere stran sprejema (6 min).",
      "2 dotika; menjava vlog po 5 ponovitvah.",
      "2 min za vodo in prehod med deli.",
    ],
    napake: [
      { napaka: "C se odkrije prezgodaj, branilec ga zapre.", popravek: "C začne gibanje, ko B sprejema – ne prej." },
      PODAJA_V_NOGE,
    ],
  },
  "Igralna oblika 7v7 s ciljnima conama": {
    izvedba: [
      "2 igrišči 32 × 30 m s ciljnima conama po 4 m na čelnih straneh.",
      "7 proti 7; v ciljni coni ne sme nihče čakati.",
      "Točka: po vsaj 3 podajah kontroliran sprejem ob vteku v ciljno cono.",
      "4 serije po 4 min, 1 min odmora; ekipe zamenjajo nasprotnika po 2 serijah.",
      "V zadnji seriji vratarja kot ciljna igralca na igrišču 1.",
    ],
    napake: [
      { napaka: "Vtek prezgodaj – igralec čaka v coni ali je v prepovedanem.", popravek: "Vtek v trenutku podaje; prej tek vzporedno s cono." },
      SIROKO,
    ],
  },
  "Glavna igra 7v7 z vratarji (opazovanje)": {
    izvedba: [
      "2 igrišči 32 × 30 m; igrišče 1 z 2 vratarjema, igrišče 2 z vratarjem in 2 malima vratoma.",
      "Prosta igra; vsak trener opazuje eno ekipo po listu.",
      "Opazujemo: pogled pred sprejemom, kot podpore, širina/globina, kontroliran izhod, odziv po izgubi.",
      "3 serije po 6 min, 2 min odmora (+ 3 min postavitev).",
      "Trener ne ustavlja; ugotovitve se vpišejo v evidenčni list tedna.",
    ],
    napake: [IGRA_TREN, BREZ_DRSNIH],
  },
};
