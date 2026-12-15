// Metodična lestvica učenja igre v obrambi – povzeto s svojimi besedami
// in preneseno na naš model igre (O1–O6, PO1–PO3) ter teden U-15.
import { od } from "./onedrive-gradivo";

export const OBRAMBA_VIR = od("s3c215c814a63439988733f759a180cc8");

/** Šest stalnih ključev – veljajo od 1:1 do 11:11. */
export const KLJUCI_OBRAMBE: { kljuc: string; opis: string }[] = [
  { kljuc: "Pravočasen napad na igralca z žogo", opis: "Najbližji gre takoj, ko žoga potuje – pride med podajo, ne po sprejemu." },
  { kljuc: "Varovanje", opis: "Drugi stoji diagonalno za napadajočim, na razdalji, da lahko popravi preigravanje." },
  { kljuc: "Prava razdalja", opis: "Med soigralci ~8–12 m, med linijami ~10–15 m; ne preblizu (preigrani z eno podajo) in ne predaleč." },
  { kljuc: "Prevzemanje", opis: "Ko napadalec preteče v drugo cono, ga glasno predaš in prevzameš – ne tečeš za njim čez polje." },
  { kljuc: "Nadomeščanje", opis: "Ko soigralec izpade (preigran, napada), nekdo zapre njegov prostor, dokler se ne vrne." },
  { kljuc: "Oženje prostora", opis: "Ekipa se pomakne proti strani žoge; daleč stran od žoge je prostor prost, sredina zaprta." },
];

/** Posameznik – osnova, preden gre v pare. */
export const POSAMEZNIK: string[] = [
  "Približaj se hitro, zadnje metre upočasni s kratkimi koraki (zaviranje).",
  "Bočni položaj, težišče nizko, teža na sprednjem delu stopal – nikoli v ravni liniji.",
  "Razdalja ~1–1,5 m: dovolj blizu za pritisk, dovolj daleč, da te ne preigra s prvim dotikom.",
  "Usmerjaj na šibkejšo nogo ali proti stranski črti / soigralcu – ne pusti notranje poti do gola.",
  "Ne skači v nogo; vzemi žogo, ko je predaleč od noge ali ob slabem sprejemu.",
  "Med podajo se postavi na linijo žoga–vrata in med igralca in vrata (stran žoge vidiš).",
  "Drsni start samo od strani in samo kot zadnja rešitev (U-15).",
];

export type Stopnja = {
  id: string;
  skupina: "Posameznik" | "Skupina" | "Moštvo";
  naslov: string;
  organizacija: string;
  pravila: string[];
  napredovanje: string[];
  kode: string[];
  kdaj: string;
};

/** Lestvica: vsaka stopnja gre od lažjega (točke) do tekme. */
export const LESTVICA: Stopnja[] = [
  {
    id: "tocke",
    skupina: "Posameznik",
    naslov: "1 · Razporejanje po točkah",
    organizacija: "Trener pokaže ali pokliče točko (stožec, številka). Branilci se iz položaja v položaj razporedijo glede na točko in svoja vrata. Več točk = več rešenih situacij.",
    pravila: ["Najbližji gre do točke, drugi ga varuje.", "Brez tekmeca – poudarek na položaju in razdalji.", "Vsi hkrati; na enem mestu je lahko več igralcev."],
    napredovanje: ["Hitrejši klic točk", "Več točk, tudi na krilih", "Klic brez besed (samo pokaže)"],
    kode: ["O3", "O4"],
    kdaj: "MD-1 ogrevanje (5 min) ali MD-3 uvod",
  },
  {
    id: "podana",
    skupina: "Skupina",
    naslov: "2 · Razporejanje po podani žogi",
    organizacija: "Napadalci si podajajo – najprej z roko, nato z nogo. Najprej v obliki črke L (bližnji soigralec), nato U (preko celega polja). Obramba se premika glede na žogo.",
    pravila: ["Med podajo se premakne vsa skupina, ne samo najbližji.", "Ravnotežje: daleč od žoge ostane en igralec za kritje.", "Trener ustavi in popravi postavitev."],
    napredovanje: ["Z roke (hitro) → z nogo (počasneje, a bolj tekmovalno)", "L → U → prosto", "Napadalci smejo odigrati v prostor"],
    kode: ["O3", "O4"],
    kdaj: "MD-3 – kratki bloki 3×3 min",
  },
  {
    id: "1na1",
    skupina: "Posameznik",
    naslov: "3 · 1:1 – čez linijo, na mala vrata, na velika vrata",
    organizacija: "Igrišče ~10×15 m. Podaja napadalcu → branilec pravočasno napade. Oblike: čez linijo (vodenje), na dva mala gola, na gol z vratarjem, kombinacija linija + vrata.",
    pravila: ["Ključ je trenutek odhoda: ko žoga potuje.", "Bočni položaj, usmerjanje na zunanjo stran.", "Po odvzemu hitro na protinapad (prehod)."],
    napredovanje: ["Napadalec s hrbtom → obrnjen proti golu", "Branilec začne bolj oddaljen", "Branilec ima po odvzemu cilj (linija ali mali gol)"],
    kode: ["O4", "O5"],
    kdaj: "MD-4 (kratko, intenzivno: 6–8 × 15 s, 45 s odmora)",
  },
  {
    id: "par",
    skupina: "Skupina",
    naslov: "4 · Sodelovanje v paru – 2:2",
    organizacija: "Čez linijo, na mala vrata, na vrata z vratarjem in kombinirano. Osnovno: kakršna koli dva. Specialno: dva centralna branilca, bočni + krilni vezist, dva zadnja vezna.",
    pravila: ["Eden napada, drugi varuje (diagonalno).", "Ob podaji se vlogi zamenjata – kratka komunikacija »grem / varujem«.", "Ne oba na žogo."],
    napredovanje: ["Omejitev napadalcev na 2–3 dotike → prosto", "+1 nevtralni (2:2+1)", "Ožje igrišče = več duelov"],
    kode: ["O4", "O5"],
    kdaj: "MD-4",
  },
  {
    id: "trojka",
    skupina: "Skupina",
    naslov: "5 · Sodelovanje v trojki – 3:3",
    organizacija: "Enake štiri oblike. Specialno: trije v liniji (branilci ali vezni) ali en spredaj pred dvema (npr. zadnji vezist pred centralnima branilcema, dva vezna + napadalec).",
    pravila: ["Napad – varovanje – ravnotežje (trikotnik v obrambi).", "Prevzemanje pri križanju in pretekanju za hrbtom.", "Linija treh v tekmi skoraj nikoli ni ravna – en vedno varuje."],
    napredovanje: ["Proti dvojni, povratni podaji in podaji na tretjega", "3:3 + 2 nevtralna na boku", "Omejitev dotikov napadalcem"],
    kode: ["O4", "O3"],
    kdaj: "MD-4 / MD-3",
  },
  {
    id: "cetvorka",
    skupina: "Skupina",
    naslov: "6 · Sodelovanje v četvorki – 4:4",
    organizacija: "Čez linijo, na mala vrata, z vratarjem in kombinirano. Četvorka je lahko iz branilcev, veznih ali mešana. Specialno: linija štirih ali romb (iz vseh treh linij).",
    pravila: ["Pomik linije proti žogi; najbolj oddaljen se zoži v sredino.", "Odprta / zaprta žoga: zaprta → linija gor, odprta → nazaj.", "Prevzemanje med linijami (vezni ↔ branilci)."],
    napredovanje: ["Obrambna četvorka proti veznim + napadalcem", "Dodaj vratarja, ki vodi linijo", "Prehod: po odvzemu podaja v cono"],
    kode: ["O3", "O5"],
    kdaj: "MD-3",
  },
  {
    id: "petorka",
    skupina: "Skupina",
    naslov: "7 · Sodelovanje v petorki – 5:5",
    organizacija: "Enake oblike. Specialno: linija štirih + en pred njo, dva centralna + trije vezni, ali tri branilci + dva zadnja vezna (prenos na naš 1-4-2-3-1: zadnji štirje + 6/8).",
    pravila: ["Igralec pred linijo zapira sredino in podajo med linije.", "Linija in vezni se premikata skupaj (~10–15 m).", "Kdo napade, je jasno: najbližji; drugi ožijo."],
    napredovanje: ["5:5 + vratar čez linijo in na vrata", "Napadalci dobijo dodatnega v vezni liniji (5:6)", "Čas za zaključek (npr. 10 s)"],
    kode: ["O3", "O4", "O5"],
    kdaj: "MD-3",
  },
  {
    id: "sredina",
    skupina: "Skupina",
    naslov: "8 · Sredina, tri barve in premoč napadalcev",
    organizacija: "Igra v treh conah ali s tremi ekipami: ena brani v sredini, dve si podajata čez njo. Branilci v manjšem številu ožijo prostor in zapirajo podaje skozi sredino.",
    pravila: ["Ko eden pritiska, drugi zapira linijo podaje skozi sredino.", "Odvzem = menjava vloge (prehod).", "Ne slediti žogi z očmi – gledati tudi igralca za hrbtom."],
    napredovanje: ["Manj dotikov za napadalce", "Večja / manjša cona", "Odvzem šteje dvojno, če je v 5 s po izgubi"],
    kode: ["O3", "PO2"],
    kdaj: "MD-4 / MD-3",
  },
  {
    id: "mostvo-tocke",
    skupina: "Moštvo",
    naslov: "9 · Moštvo po točkah in po podani žogi (11 proti nasprotniku brez pritiska)",
    organizacija: "Celotna ekipa v 1-4-2-3-1. Najprej točke, nato podajanje nasprotnika z roko (hitro), nato z nogo. L → U. Trener popravlja razporeditev.",
    pravila: ["Moštvena mreža: najbližji napade, drugi varujejo, oddaljeni ožijo.", "Linije skupaj, ekipa vedno na strani žoge.", "Vsi vedo, kdo je naslednji, ko se žoga premakne."],
    napredovanje: ["Z roke → z nogo", "Nasprotnik sme poskusiti prodor", "Prehod: po odvzemu 3 podaje ali hiter napad"],
    kode: ["O1", "O2", "O3", "O4"],
    kdaj: "MD-3 – kratko, pred igralno obliko",
  },
  {
    id: "igralna",
    skupina: "Moštvo",
    naslov: "10 · Igralne oblike: čez linije → na vrata → čez linije in na vrata",
    organizacija: "Celo ali 3/4 igrišče. (a) Čez linijo: braneči preprečujejo prenos žoge čez črto. (b) Na vrata: preprečijo pripravo in zaključek. (c) Kombinacija: najprej čez linijo, nato šele zaključek.",
    pravila: ["Napadalna ekipa ostaja razporejena – ob izgubi se takoj preoblikuje v obrambo.", "Omejitev dotikov: npr. 2 na lastni polovici, prosto na nasprotnikovi.", "Pravilo 3 + 1 zavarovanja med napadom."],
    napredovanje: ["Vodena igra s postanki → igra brez ustavljanja", "Dodatni cilji: odvzem v sredini = 2 točki", "Nasprotnik igra v sistemu prihodnjega tekmeca"],
    kode: ["O1", "O2", "O3", "O5", "PO1", "PO2", "PO3"],
    kdaj: "MD-3 glavni del",
  },
  {
    id: "tekma",
    skupina: "Moštvo",
    naslov: "11 · Tekma",
    organizacija: "Prenos v tekmo; opazujemo isti ključ (napad – varovanje – razdalja – prevzemanje – nadomeščanje – oženje).",
    pravila: ["Pri analizi izberi 2–3 prizore na ključ.", "Igralcu pokaži sliko ali posnetek, nato ponovno na treningu."],
    napredovanje: ["Ugotovitev s tekme → naslednji MD-4 / MD-3"],
    kode: ["O1", "O2", "O3", "O4", "O5", "O6"],
    kdaj: "tekma in analiza",
  },
];

export const OSNOVNO_SPECIALNO: [string, string][] = [
  ["Osnovno", "Ni vezano na sistem – kateri koli igralci se učijo sodelovati (napad, varovanje, prevzemanje). Primerno za ogrevanje in mlajše."],
  ["Specialno", "Vezano na naš sistem 1-4-2-3-1 – igralci stojijo na svojih mestih (linija, trikotnik, romb) in se učijo točno tistih nalog, ki jih imajo na tekmi."],
];

export const OPOMBE_U15: string[] = [
  "Igrišče ne sme biti premajhno – sicer igra postane borba brez razporeditve.",
  "Dotike napadalcem omejiš le, ko želiš več odvzemov; sicer igra prosto (realni pritisk).",
  "Drsni start samo od strani; glava ≤ ~16 na igralca na trening.",
  "Vsaka stopnja ima mini cilj: npr. »najbližji gre med podajo« – en poudarek na vajo.",
];
