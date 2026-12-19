// Komunikacija trenerja: klici na igrišču, predloge sporočil, vprašanja po treningu, pogovor z igralcem.
// Brez osebnih podatkov – predloge imajo samo prazna mesta [ … ].

export const KOM_UVOD =
  "Ena beseda na igrišču, en jasen stavek v sporočilu, eno vprašanje po treningu. Ekipa sliši iste besede na treningu in na tekmi – zato so klici skupni za vse vaje.";

/** Načela za trenerjev glas med vajo. */
export const KOM_NACELA: [string, string][] = [
  ["Klic pred dejanjem, ne po njem.", "»Poglej!« pride, ko žoga potuje k igralcu – ne ko je že izgubljena."],
  ["Ena beseda, vedno ista.", "Ista beseda na treningu in tekmi; nove besede uvedi samo z novo temo."],
  ["Vprašanje v odmoru, ukaz v igri.", "Med igro kratki klici, v odmoru vprašanje: »Kdo je bil prost?«"],
  ["Pohvali odločitev, ne samo izid.", "»Dobra odločitev za globino« šteje tudi, ko podaja ne uspe."],
  ["Igralci kličejo drug drugega.", "Cilj je, da klic pride od soigralca – trener utihne, ko ekipa govori sama."],
];

/** Predloge sporočil (skupina ekipe / starši). Prazna mesta izpolni sam. */
export const KOM_PREDLOGE: { naslov: string; kdaj: string; besedilo: string }[] = [
  {
    naslov: "Trening – obvestilo",
    kdaj: "dan prej do 18. ure",
    besedilo:
      "Trening jutri, [dan] [datum], ob [ura] na [igrišče]. Zbor 15 minut prej, oprema: [oprema]. Tema: [tema]. Odsotnost sporoči do [ura] danes.",
  },
  {
    naslov: "Tekma – vabilo",
    kdaj: "dva dni pred tekmo",
    besedilo:
      "Tekma [domači] – [gostje], [dan] [datum], začetek ob [ura]. Zbor ob [ura] na [kraj]. S seboj: obe garnituri dresov, ščitniki, steklenica. Prevoz: [prevoz].",
  },
  {
    naslov: "Odpoved ali sprememba",
    kdaj: "takoj, ko je znano",
    besedilo:
      "Sprememba: trening [dan] [datum] je [odpovedan / prestavljen na ura, igrišče] zaradi [razlog]. Nadomestni termin: [termin]. Hvala za razumevanje.",
  },
  {
    naslov: "Po tekmi – kratko",
    kdaj: "isti večer",
    besedilo:
      "Hvala za tekmo. Dobro: [ena stvar]. Naslednji korak: [ena stvar]. Jutri [regeneracija / prosto]. Prvi trening tedna: [dan] ob [ura].",
  },
  {
    naslov: "Starši – teden",
    kdaj: "ponedeljek",
    besedilo:
      "Teden [datum–datum]: treningi [dnevi], tekma [dan]. Poudarek tedna: [tema]. Prosimo za spanje vsaj 9 ur in obrok 2–3 ure pred treningom.",
  },
];

/** Vprašanja po treningu (2–3 minute v krogu). */
export const KOM_VPRASANJA: { faza: string; vprasanja: string[] }[] = [
  { faza: "Odločitev", vprasanja: ["Kdaj si danes izbral globino namesto varne podaje?", "Kdo je bil prost, ko si dobil žogo?"] },
  { faza: "Ekipa", vprasanja: ["Kateri klic smo danes največ uporabljali?", "Kje smo si najbolj pomagali v protipritisku?"] },
  { faza: "Prenos na tekmo", vprasanja: ["Kje na tekmi boš to uporabil?", "Kaj boš v soboto naredil drugače kot zadnjič?"] },
  { faza: "Počutje", vprasanja: ["Kako težak je bil trening od 1 do 10?", "Te kaj boli ali te je kaj presenetilo?"] },
];

/** Struktura pogovora z igralcem (5–10 minut, ločeno od ekipe). */
export const KOM_POGOVOR: { korak: string; kaj: string; primer: string }[] = [
  { korak: "1. Odpri", kaj: "Začni z vprašanjem, ne z oceno.", primer: "»Kako se ti zdi, da ti gre zadnja dva tedna?«" },
  { korak: "2. Poslušaj", kaj: "Igralec pove svoje; ti povzameš z njegovimi besedami.", primer: "»Torej misliš, da dobiš premalo žog v polprostoru.«" },
  { korak: "3. Eno opažanje", kaj: "Eno konkretno opažanje s tekme ali treninga – brez primerjave s soigralci.", primer: "»V soboto si štirikrat sprejel s hrbtom proti golu.«" },
  { korak: "4. En cilj", kaj: "En merljiv cilj za 2–3 tedne.", primer: "»Pred sprejemom pogledaš čez ramo – štejemo na tekmi.«" },
  { korak: "5. Dogovor", kaj: "Kdaj preverita skupaj in kako mu pomagaš.", primer: "»Čez dva tedna pogledava posnetek, na treningu te opomnim s klicem.«" },
];
