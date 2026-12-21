// Modul 1 – Kondicijska priprava U-15: šest področij (pospešek, največja hitrost, zaviranje in sprememba smeri,
// agilnost in reakcija, moč in stabilizacija, eksplozivnost in skoki), vsako z organizacijo za 31 igralcev
// na igrišču 65 × 30 m, animiranim diagramom, potekom, poudarki, napakami, varnostjo in prenosom v igro.
// Lastna vsebina in lastni diagrami. Brez imen igralcev.
import { dg, type RbVaja } from "./razvojna-baza.ts";

export type KoVaja = RbVaja & {
  podrocje: string;
  /** Kdaj v treningu in tednu. */
  kdaj: string;
  varnost: string[];
  /** Prenos v nogometno situacijo. */
  prenos: string;
  /** Treningi priprav, ki to vsebino že uporabljajo: [id treninga, opis]. */
  vTreningih: [string, string][];
  /** Druge povezave v aplikaciji: [href, opis]. */
  povezave?: [string, string][];
};

export const KO_POGOJI = {
  igralci: "31 (28 igralcev v polju + 3 vratarji)",
  skupine: "4 skupine: 8 + 8 + 8 + 7 (vratar v vsaki od treh skupin ali s trenerjem vratarjev)",
  igrisce: "65 × 30 m – proge tečejo po dolžini (65 m), 4 proge po 7,5 m širine",
  nacelo: "Kondicija nadomesti del treninga, ne pride zraven. Hitrost, agilnost in skoki vedno spočiti, takoj po ogrevanju; moč na koncu ali v ločenem bloku.",
};

// Proge po dolžini igrišča: sredine pri y = 3,75 · 11,25 · 18,75 · 26,25
const PROGE = [3.75, 11.25, 18.75, 26.25];
const crte = (xs: number[]): [number, number][] => xs.flatMap((x) => [[x, 0], [x, 7.5], [x, 15], [x, 22.5], [x, 30]] as [number, number][]);

export const KO_VAJE: KoVaja[] = [
  {
    id: "KO-1", podrocje: "Pospeševanje", naslov: "Prvi koraki in pospešek 10–15 m",
    organizacija: "4 skupine (8 + 8 + 8 + 7) v 4 vzporednih progah po 7,5 m; start na 5 m, cilj na 15 ali 20 m, za ciljem 10 m za ustavljanje",
    doza: "5 × 10–15 m · start vsakih 8 s v progi → ≈ 60 s odmora · 10–12 min",
    cilj: "Hitreje pospešiti v prvih 10–15 m – razdalja, ki odloča pri duelu, odkritju in vračanju.",
    potek: [
      "Igralec začne v stabilnem položaju: 1.–2. ponovitev stoje v razkoraku, nato bočno, iz povratnega koraka, polkleče.",
      "Na trenerjev znak (pisk, kasneje dvignjena roka) odločno pospeši do ciljne črte.",
      "Za ciljno črto postopno upočasni v 10 m, ne ustavi se na črti.",
      "Vrne se z lahkim tekom ZUNAJ proge in se postavi na konec vrste.",
    ],
    poudarki: ["Prvi korak kratek in odločen, odriv nazaj–dol.", "Trup nagnjen naprej, telo v ravni liniji od glave do pete.", "Roke aktivno, komolec okoli 90°, iz ramen.", "Postopno vzravnanje v 5–6 korakih, ne naenkrat."],
    napake: [["Prezgodnje popolno vzravnanje po prvem koraku.", "Pogled na tla 2 m pred seboj prve 3 korake."], ["Nekontrolirano zaviranje na ciljni črti.", "Ciljna črta je za pospešek, ustavljanje šele 10 m za njo."], ["Prvi korak predolg (stopalo pred kolenom).", "Prvi korak pod boki, »potisni tla nazaj«."]],
    progresija: "Vizualni znak namesto zvočnega; nato start na podajo trenerja – dirka dveh do žoge in zaključek na mala vrata.",
    regresija: "Brez znaka, igralec začne sam; razdalja 10 m.",
    merilo: "Trener pri vsakem igralcu ✓ nagib + delo rok v prvih 3 korakih (vsaj 4 od 5 ponovitev); čas 10 m pri ponovnem testu v T8 (4. 3.).",
    principi: ["PN1", "PO1"],
    kdaj: "MD-1 ali MD-2, takoj po ogrevanju; pred tekmo 4 × 10 m kot priprava.",
    varnost: ["Pred startom ogrevanje z vsaj 3 stopnjevanimi pospeški.", "Vsaka ponovitev maksimalna: ko hitrost pade, končamo (ni utrujanja)."],
    prenos: "Start za globinsko podajo, prvi pritisk na nosilca, odkritje stran od branilca.",
    vTreningih: [["2027-01-15", "Kratki šprinti z reakcijo (T1)"], ["2027-01-22", "Pospešek, reakcija in hitrost z žogo"], ["2027-02-12", "Kratki šprinti z reakcijo (T5)"], ["2027-03-12", "Kratki šprinti pred prvenstvom"]],
    diagram: dg({
      n: "KO-1 – 4 proge po dolžini, start 5 m, cilj 20 m, ustavljanje do 30 m (65 × 30 m)", s: 65, v: 30,
      st: crte([5, 20]),
      c: [[20, 0, 10, 30, "ustavljanje"]],
      A: PROGE.flatMap((y) => [[2, y] as [number, number], [3.6, y] as [number, number]]),
      N: [[12, 15, "T"]],
      p: PROGE.map((y, i) => [5, y, 20, y, "t", i === 1 ? "pospešek 15 m" : undefined] as [number, number, number, number, "t", string?]),
      l: ["Start vsakih 8 s, 8 v vrsti → ≈ 60 s odmora", "Vrnitev z lahkim tekom zunaj proge", "T = trener daje znak za vse 4 proge"],
    }),
  },
  {
    id: "KO-2", podrocje: "Največja hitrost", naslov: "Leteči šprint – 15 m zalet, 20 m hitro, 20 m ustavljanje",
    organizacija: "4 skupine v 4 progah po celi dolžini: zalet 3–18 m, hitri del 18–38 m (stožci), ustavljanje 38–58 m, 7 m varnostnega prostora do konca igrišča",
    doza: "3–4 ponovitve · v vsaki progi start vsakih 20 s → pri 8 igralcih ≈ 2 min 40 s odmora · 10–12 min",
    cilj: "Kakovost teka pri visoki hitrosti: sproščeno, visoko, brez krčenja.",
    potek: [
      "Igralec v 15 m postopno pospeši (ni maksimalnega starta).",
      "Med stožcema 18 m in 38 m teče čim hitreje in sproščeno.",
      "Po 38 m postopno upočasni na celotnih 20 m, ne ostro.",
      "Vrača se z lahko hojo ob robu igrišča (ne skozi proge); vratarji tečejo samo 10 m hitrega dela.",
    ],
    poudarki: ["Ramena sproščena, obraz miren.", "Visoki boki, trup stabilen in pokončen.", "Stopalo pristane pod telesom, kratek stik s tlemi.", "Roke delajo naprej–nazaj, ne čez telo."],
    napake: [["Zakrčena ramena in stisnjene pesti.", "Navodilo »hitro, a mehko«, odprte dlani."], ["Ostro zaviranje takoj po 38 m.", "Ustavljanje na 20 m, kot letalo pri pristanku."], ["Sedenje v teku (nizki boki).", "»Visoko in naprej«, pogled naravnost."]],
    progresija: "Hitri del 25 m (18–43 m, ustavljanje do 60 m); ali hitri del z žogo – vodenje z dolgimi dotiki.",
    regresija: "Hitri del 15 m; 3 ponovitve.",
    merilo: "Vse ponovitve sproščeno brez krčenja (trener ✓); ko je igralec opazno počasnejši od prve ponovitve, zanj vaja konča.",
    principi: ["PN1", "PN2"],
    kdaj: "MD-3 ali MD-4, takoj po ogrevanju, nikoli po intenzivni igri ali moči.",
    varnost: ["Na 65 m je prostor dovolj: 15 + 20 + 20 m + 7 m varnosti. Če je teren moker ali poledenel, vaje ne izvedemo na silo.", "Igralci z bolečino v zadnji loži ali v rasti: hitri del 10–15 m."],
    prenos: "Protinapad čez polovico, tek krila za hrbet bočnega branilca, vračanje v obrambo.",
    vTreningih: [["2027-02-11", "Največja hitrost: leteči šprinti"], ["2027-02-19", "Razbremenitev: ena serija letečih"], ["2027-02-25", "Leteči šprinti + tek za hrbet"], ["2027-03-11", "Svežina: 2 leteča"]],
    diagram: dg({
      n: "KO-2 – leteči šprint po dolžini igrišča (65 × 30 m)", s: 65, v: 30,
      st: crte([3, 18, 38, 58]),
      c: [[18, 0, 20, 30, "hitro 20 m", true], [38, 0, 20, 30, "ustavljanje"]],
      A: PROGE.map((y) => [1.5, y] as [number, number]),
      N: [[18, 15, "T"]],
      p: PROGE.flatMap((y, i) => [[3, y, 18, y, "t", i === 0 ? "zalet" : undefined], [18, y, 38, y, "t", i === 0 ? "največja hitrost" : undefined]] as [number, number, number, number, "t", string?][]),
      l: ["Start vsakih 20 s v progi", "Vračanje ob robu igrišča", "Varnostni prostor 58–65 m"],
    }),
  },
  {
    id: "KO-3", podrocje: "Zaviranje in sprememba smeri", naslov: "Zaviranje v coni in rez 45° / 90°",
    organizacija: "4 skupine (7–8) v 4 progah: 12 m pospešek do zaviralne cone 3 m, nato rez na stožec levo ali desno (5 m) in pospešek 5 m",
    doza: "2 seriji × (2 levo + 2 desno) · 45–75 s med ponovitvami, 2 min med serijama · 10–12 min",
    cilj: "Nadzorovati telo pred spremembo smeri: zavirati v zadnjih korakih, nato eksplozivno v novo smer.",
    potek: [
      "Pospešek 12 m do zaviralne cone (3 m, stožci).",
      "V coni zaviranje s kratkimi koraki, težišče nizko.",
      "Rez na stožec levo ali desno (1. serija 45°, 2. serija 90°).",
      "Pospešek 5 m skozi vratca, vrnitev zunaj proge.",
    ],
    poudarki: ["Zaviranje začne PRED stožcem, ne na njem.", "Kolena nad prsti, ne navznoter.", "Trup stabilen, rahlo nagnjen v novo smer.", "Zadnji korak zunanje noge odriv v novo smer."],
    napake: [["Koleno pri rezu uhaja navznoter.", "Počasneje, koleno nad drugim prstom; potem šele hitreje."], ["Zaviranje z enim dolgim korakom.", "3–4 kratki koraki v coni."], ["Trup se nagne stran od nove smeri.", "Prsni koš gleda v novo smer."]],
    progresija: "Smer na znak trenerja ob vstopu v cono; nato reakcija na branilca (zrcalo); nato z žogo (vodenje in rez).",
    regresija: "Brez zaviralne cone kot 45° iz teka; počasnejši pristop.",
    merilo: "Trener ✓ pri vsakem igralcu: koleno nad prsti + zaviranje pred stožcem v 3 od 4 ponovitev na vsako stran.",
    principi: ["O1", "PO1"],
    kdaj: "MD-3 po ogrevanju, pred taktičnim delom; 90° in ostrejši kot samo s spočitimi igralci.",
    varnost: ["Enako ponovitev na levo in desno.", "Ostri obrati (nad 120°) v U-15 le z majhnim številom ponovitev in dobro tehniko."],
    prenos: "Branilec pri usmerjanju nosilca, krilo pri rezu notri, vezni ob odkritju po menjavi smeri igre.",
    vTreningih: [["2027-01-28", "Pospešek in sprememba smeri 90°"], ["2027-02-05", "Pospešek in sprememba smeri 90° (ponovitev)"], ["2027-01-18", "Ogrevanje A s pripravo na spremembo smeri"]],
    diagram: dg({
      n: "KO-3 – 4 proge: pospešek 12 m, zaviralna cona 3 m, rez in 5 m pospeška (65 × 30 m)", s: 65, v: 30,
      st: [...PROGE.map((y) => [5, y] as [number, number]), ...PROGE.flatMap((y) => [[17, y - 2.5], [17, y + 2.5], [20, y - 2.5], [20, y + 2.5]] as [number, number][]), ...PROGE.flatMap((y, i) => [[24, y + (i % 2 ? -3 : 3)], [29, y + (i % 2 ? -3 : 3)]] as [number, number][])],
      c: PROGE.map((y, i) => [17, y - 2.5, 3, 5, i === 0 ? "zaviranje" : undefined, true] as [number, number, number, number, string?, boolean?]),
      A: PROGE.map((y) => [3, y] as [number, number]),
      N: [[10, 15, "T"]],
      p: PROGE.flatMap((y, i) => [[5, y, 17, y, "t", i === 0 ? "12 m" : undefined], [20, y, 24, y + (i % 2 ? -3 : 3), "t", i === 0 ? "rez" : undefined], [24, y + (i % 2 ? -3 : 3), 29, y + (i % 2 ? -3 : 3), "t"]] as [number, number, number, number, "t", string?][]),
      l: ["Rez izmenično levo/desno", "1. serija 45°, 2. serija 90°"],
    }),
  },
  {
    id: "KO-4", podrocje: "Agilnost in reakcija", naslov: "Barvni kvadrat – zaznaj, odloči, pospeši",
    organizacija: "4 kvadrati 12 × 12 m v vrsti po dolžini igrišča, v vsakem kotu stožec svoje barve; skupina 8 = 4 pari: en par dela (izvajalec v sredini, soigralec pred kvadratom kaže barvo), trije pari ob kvadratu podajajo v paru",
    doza: "4–6 ponovitev na igralca · 45–60 s odmora (aktiven: podaje v paru) · par zamenja vlogi po vsaki ponovitvi · 10–12 min",
    cilj: "Povezati zaznavanje, odločitev in gibanje: najprej pogled, potem korak.",
    potek: [
      "Izvajalec stoji v sredini kvadrata v aktivnem položaju (rahlo pokrčena kolena, teža spredaj).",
      "Soigralec pokaže barvo (dvignjen stožec ali klic).",
      "Izvajalec reagira, pospeši do stožca te barve in se ga dotakne z roko.",
      "Vrne se v sredino; po 2 ponovitvah zamenjata vlogi, nato naslednji par.",
    ],
    poudarki: ["Pogled na soigralca, ne na stožce.", "Prvi korak v pravo smer – raje pozneje kot napačno.", "Nizko težišče pri dotiku stožca in pri obratu.", "Takoj nazaj v aktivni položaj."],
    napake: [["Izvajalec skače na mestu, preden vidi znak.", "Miren aktivni položaj, teža na sprednjem delu stopal."], ["Prvi korak v napačno smer.", "Manj ugibanja: zaznaj → šele nato korak."], ["Pri stožcu se vzravna in ustavi.", "Dotik stožca z nizkim položajem in takoj odriv nazaj."]],
    progresija: "Dvojni znak (barva + »nasprotna«); trener poda žogo k izbrani barvi, izvajalec jo sprejme in vrne; 1 proti 1 zrcalo – branilec sledi napadalcu.",
    regresija: "Samo 2 barvi (levo/desno); klic namesto vizualnega znaka.",
    merilo: "Pravilna smer pri vsaj 5 od 6 ponovitev (soigralec šteje).",
    principi: ["N3", "PO1"],
    kdaj: "MD-2 ali v ogrevanju MD-3; kratko in živahno.",
    varnost: ["Dovolj prostora med kvadrati (vsaj 4 m), da se igralci ne zaletijo.", "Po vsaki ponovitvi popoln povratek v aktivni položaj, ne utrujanje."],
    prenos: "Reakcija na izgubo žoge, odbito žogo in nepričakovano podajo; vezni, ki se obrne na pravo stran.",
    vTreningih: [["2027-01-15", "Kratki šprinti z reakcijo"], ["2027-03-04", "Reakcija iz kazenskega prostora v protinapad"], ["2027-03-11", "Reakcijski šprinti 5–10 m"]],
    diagram: dg({
      n: "KO-4 – 4 kvadrati 12 × 12 m po dolžini igrišča (65 × 30 m)", s: 65, v: 30,
      c: [[2, 9, 12, 12, "skupina A"], [18, 9, 12, 12, "skupina B"], [34, 9, 12, 12, "skupina C"], [50, 9, 12, 12, "skupina D"]],
      st: [2, 18, 34, 50].flatMap((x) => [[x, 9], [x + 12, 9], [x, 21], [x + 12, 21]] as [number, number][]),
      A: [[8, 15], [24, 15], [40, 15], [56, 15]],
      N: [[8, 24, "S"], [24, 24, "S"], [40, 24, "S"], [56, 24, "S"]],
      B: [[4, 4], [8, 4], [12, 4], [20, 4], [24, 4], [28, 4], [36, 4], [40, 4], [44, 4], [52, 4], [56, 4], [60, 4]],
      z: [[6, 4], [22, 4], [38, 4], [54, 4]],
      p: [[8, 15, 13.4, 9.6, "t", "barva"], [24, 15, 18.6, 20.4, "t"], [40, 15, 45.4, 20.4, "t"], [56, 15, 50.6, 9.6, "t"]],
      l: ["S = soigralec kaže barvo", "Modri = pari na aktivnem odmoru (podaje)"],
    }),
  },
  {
    id: "KO-5", podrocje: "Moč in stabilizacija", naslov: "4 postaje moči z lastno težo",
    organizacija: "4 postaje na polovici igrišča (2 × 2), skupina na postaji dela v parih (eden izvaja, drugi preveri tehniko); menjava postaj na znak",
    doza: "Postaja 3 min + 30 s menjava · 4 postaje ≈ 14 min · na postaji 2 seriji",
    cilj: "Nadzor gibanja in osnovna moč nog in trupa – temelj za hitrost in preventivo.",
    potek: [
      "Postaja 1: počep z lastno težo 2 × 8 + dvig na prste 2 × 10.",
      "Postaja 2: izpadni korak naprej 2 × 6 na nogo.",
      "Postaja 3: most za zadnjo ložo (obe nogi) 2 × 8, zadnji 2 ponovitvi z zadržkom 3 s.",
      "Postaja 4: stabilizacija trupa – opora na podlahteh 2 × 20 s, bočna opora 2 × 15 s na stran.",
    ],
    poudarki: ["Kolena stabilna, nad prsti.", "Nadzorovan obseg gibanja: 2 s navzdol, 1 s navzgor.", "Trup poravnan, hrbet nevtralen.", "Brez bolečine – če boli, se ustavi in povej."],
    napake: [["Hitre, nenadzorovane ponovitve.", "Partner šteje tempo »2 dol – 1 gor«."], ["Pri izpadnem koraku koleno pred prsti in navznoter.", "Daljši korak, koleno nad gležnjem."], ["Pri opori boki visijo.", "Stisni zadnjico in trebuh, telo kot deska."]],
    progresija: "Program moči v pripravah: stopnja 2 (bočni izpad, enonožni mrtvi dvig), nato enonožna moč; dodamo nordijski upogib in kopenhagensko oporo.",
    regresija: "1 serija; počep do stola ali klopi; opora na kolenih.",
    merilo: "Partner potrdi pravilno tehniko pri vseh ponovitvah; trener preveri vsak par pri 2 postajah.",
    principi: [],
    kdaj: "MD-4 (ali prvi trening v tednu), na koncu treninga ali kot ločen blok po taktičnem delu. Ne pred hitrostjo.",
    varnost: ["Brez tekmovanja v številu ponovitev.", "Igralec v hitri rasti ali z bolečino v kolenu/peti: manj ponovitev, brez skokov; obvesti trenerja."],
    prenos: "Stabilen duel z ramo, močnejši odriv pri pospešku in skoku, manj poškodb.",
    vTreningih: [["2027-01-14", "Osnovni program moči"], ["2027-01-18", "Program moči – stopnja 2"], ["2027-01-25", "Enonožna moč"], ["2027-02-01", "Stopnja 3"], ["2027-02-08", "Največji volumen priprav"], ["2027-02-15", "Razbremenitev"]],
    diagram: dg({
      n: "KO-5 – 4 postaje moči na polovici igrišča (32 × 30 m)", s: 32, v: 30,
      c: [[1, 1, 14, 13, "1 počep + prsti"], [17, 1, 14, 13, "2 izpadni korak"], [17, 16, 14, 13, "3 most"], [1, 16, 14, 13, "4 trup"]],
      A: [[4, 5], [7, 5], [10, 5], [13, 5], [4, 10], [7, 10], [10, 10], [13, 10], [20, 20], [23, 20], [26, 20], [29, 20], [20, 25], [23, 25], [26, 25], [29, 25]],
      B: [[4, 20], [7, 20], [10, 20], [13, 20], [4, 25], [7, 25], [10, 25], [20, 5], [23, 5], [26, 5], [29, 5], [20, 10], [23, 10], [26, 10], [29, 10]],
      p: [[15, 7, 17, 7, "t", "menjava"], [24, 14, 24, 16, "t"], [17, 22, 15, 22, "t"], [8, 16, 8, 14, "t"]],
      l: ["4 skupine (8 + 8 + 8 + 7) v parih", "Menjava v smeri urinega kazalca"],
    }),
  },
  {
    id: "KO-6", podrocje: "Eksplozivnost in skoki", naslov: "Skok in doskok – »pristani kot mačka«",
    organizacija: "4 skupine v 4 progah; na vsaki progi 3 oznake po 4 m; igralci skačejo v valovih po 4 (en val na progo hkrati)",
    doza: "2 seriji × 4–5 skokov navpično + 2 × 4 skoki naprej · 60–90 s med serijami · skupaj največ 20 doskokov · 8–10 min",
    cilj: "Eksplozivni odriv in varen, tih doskok s stabilizacijo.",
    potek: [
      "Stabilen začetni položaj: stopala v širini bokov, roke zadaj.",
      "Odriv z zamahom rok navzgor (skok na mestu).",
      "Doskok na obe nogi, tiho, kolena nad prsti; zadrži 2 s.",
      "Druga polovica: skok naprej do oznake, doskok in stabilizacija; nato naprej do naslednje.",
    ],
    poudarki: ["Tih doskok – na sprednji del stopala, nato peta.", "Kolena ne uhajajo navznoter.", "Ravnotežje in stabilen trup ob doskoku.", "Kakovost pred višino in dolžino."],
    napake: [["Glasen, trd doskok na pete.", "»Pristani kot mačka«, kolena mehko pokrčena."], ["Kolena navznoter ob doskoku.", "Skok krajše, kolena potisni ven."], ["Takoj naslednji skok brez stabilizacije.", "2 s mirno, šele nato naprej."]],
    progresija: "Skok naprej + 5 m pospeška; nato enonožni doskok na kratki razdalji. Višine in števila skokov ne dodajamo, če tehnika popusti.",
    regresija: "Samo navpični skok z doskokom; manjši zamah.",
    merilo: "Tih in stabilen doskok (2 s) pri vsaj 4 od 5 skokov (partner ✓).",
    principi: [],
    kdaj: "MD-3 ali MD-4 po ogrevanju, pred taktičnim delom; ne na utrujenih nogah.",
    varnost: ["Mehka, ravna podlaga; nikoli na zmrznjenem terenu.", "Igralci z bolečino pod kolenom ali v peti (rast): brez skokov, samo stabilizacija.", "Največ 20 doskokov na trening v tem modulu."],
    prenos: "Odriv pri igri z glavo (ob omejitvi glave za U-15), hiter start po doskoku, stabilnost v duelu.",
    vTreningih: [["2027-01-14", "Test CMJ"], ["2027-02-22", "Moč-hitrost: kontrastne vaje"], ["2027-03-04", "Odriv in skok na žogo"], ["2027-03-08", "Kontrastne vaje (polovica volumna)"]],
    diagram: dg({
      n: "KO-6 – skoki v 4 progah (oznake na 4 m), za njimi 5 m pospeška (65 × 30 m)", s: 65, v: 30,
      st: PROGE.flatMap((y) => [[8, y], [12, y], [16, y], [21, y]] as [number, number][]),
      A: PROGE.flatMap((y) => [[2, y], [4, y], [6, y]] as [number, number][]),
      N: [[12, 15, "T"]],
      p: PROGE.flatMap((y, i) => [[6, y, 8, y, "t", i === 0 ? "skok" : undefined], [8, y, 12, y, "t"], [12, y, 16, y, "t", i === 0 ? "doskok 2 s" : undefined], [16, y, 21, y, "t", i === 0 ? "5 m" : undefined]] as [number, number, number, number, "t", string?][]),
      l: ["Val po 4 igralce (en na progo)", "Največ 20 doskokov na igralca"],
    }),
  },
];

/** Vključitev v tedenski mikrocikel (po dnevih do tekme, ne po imenih dni). */
export const KO_TEDEN: [string, string, string][] = [
  ["MD-4 (1. trening)", "Moč in stabilizacija (KO-5) na koncu; aerobna vzdržljivost z žogo skozi igre", "Največ volumna v tednu, hitrost ne"],
  ["MD-3 (2. trening)", "Največja hitrost (KO-2) ali zaviranje in sprememba smeri (KO-3) + skoki (KO-6) po ogrevanju", "Spočiti igralci, kakovost pred količino"],
  ["MD-2 (3. trening)", "Agilnost in reakcija (KO-4), kratko in živahno", "Volumen dol, tempo gor"],
  ["MD-1", "Pospeševanje (KO-1) 4 × 10 m po ogrevanju", "Samo priprava živčnega sistema"],
  ["Tekma", "Nogometno specifična vzdržljivost skozi igro", "–"],
];
export const KO_TEDEN_OPOMBA = "Pri 3 treningih v tednu združi MD-3 in MD-2 (hitrost + agilnost, skrajšano). Kondicijski del nadomesti 10–15 min drugih vsebin – ne podaljšaj 90-minutnega treninga.";

/** Kontrola kakovosti pred vsako kondicijsko vajo. */
export const KO_KONTROLA: string[] = [
  "Ali ima vsak igralec dovolj prostora (proga 7,5 m, prostor za ustavljanje)?",
  "Ali so odmori dovolj dolgi, da je vsaka ponovitev kakovostna?",
  "Ali je tehnika pravilna – če ne, manj ponovitev ali lažja različica?",
  "Ali se obremenitev ujema s preostalim treningom in dnevom do tekme?",
  "Ali kateri igralec potrebuje prilagoditev (rast, bolečina, vrnitev po poškodbi)?",
];

/** Načela odmerjanja za U-15. */
export const KO_NACELA: [string, string][] = [
  ["Hitrost je kakovost, ne utrujanje", "Polni odmori; ko hitrost pade, je vaje konec."],
  ["Biološka starost", "Igralci v hitri rasti potrebujejo manj skokov in ostrih obratov, več stabilizacije."],
  ["Z žogo, ko je mogoče", "Vsako področje ima nogometno različico (start na podajo, rez z žogo, 1 proti 1)."],
  ["Merimo preprosto", "Trener ✓ tehniko; čase izmerimo samo pri testih (T1 in T8)."],
];
