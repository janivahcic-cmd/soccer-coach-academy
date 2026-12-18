// Metoda razvoja veščine: racionalno odločanje pod pritiskom (5 stopenj, zimski blok 6 tednov).
// Enaka vsebina kot razdelek v dokumentu UEFA PRO programa; brez imen igralcev in klubov.

export const ODL_UVOD =
  "Veščino razvijamo v petih stopnjah, od zaznavanja do odločitve na tekmi. Vsaka stopnja ima opazljiv kriterij za prehod, vsak trening pa poudari eno stopnjo.";

export const ODL_VESCINA =
  "Igralec pred sprejemom skenira razpored soigralcev in pritisk, s prvim dotikom pripravi podajo in izbere rešitev, ki je najboljša za ekipo: naprej, zadržati ali spremeniti smer. Pod pritiskom izbere podajo namesto driblinga; v prostoru brez pritiska grožnja ostane.";

export const ODL_VPRASANJA: [string, string][] = [
  ["Kje je pritisk?", "Od spredaj, s strani, od zadaj ali ga ni."],
  ["Kje je prost soigralec?", "Za mano, ob meni, pred mano ali blizu za dvojno podajo."],
  ["Je linija naprej odprta?", ""],
  ["Kakšen je kontekst?", "Cona igrišča, rezultat, čas."],
];

export const ODL_STOPNJE: { st: string; poudarek: string; okolje: string; omejitev: string; kriterij: string }[] = [
  { st: "1. Zaznavanje", poudarek: "pogled pred sprejemom, odprta orientacija", okolje: "kvadrat s signalom", omejitev: "2 dotika, brez branilca", kriterij: "pravilen klic pred sprejemom pri 4 od 5 sprejemov" },
  { st: "2. Rešitev pod pritiskom", poudarek: "povratna, v širino, v globino, dvojna", okolje: "rondo 4+1:2", omejitev: "2 dotika, 2 branilca", kriterij: "izgube po driblingu največ 1 na serijo" },
  { st: "3. Smer igre", poudarek: "naprej, zadržati, spremeniti smer", okolje: "smerna posest 5 proti 5 + 4", omejitev: "polje 3 dotiki", kriterij: "točka za vse 3 odločitve v seriji" },
  { st: "4. Kontekst", poudarek: "cona, rezultat, čas", okolje: "igra v 3 conah, scenariji rezultata", omejitev: "največ 3 pravila", kriterij: "igralec ubesedi razlog izbire" },
  { st: "5. Tekma", poudarek: "samostojna odločitev", okolje: "zimska liga, prvenstvo", omejitev: "brez", kriterij: "trend v beleženju a–d" },
];

export const ODL_STOPNJE_OPOMBA =
  "Stopnje niso stroga lestvica: trening ima vse tri ravni, poudarek pa se premika. Igralec napreduje po svoji ravni A, B ali C.";

export const ODL_NACELA: [string, string][] = [
  ["Odločitev uči okolje, ne navodilo.", "Pritisk, prostor, številčno razmerje in točkovanje vodijo igralca do rešitve."],
  ["Nagrajuj rešitev, ne prepoveduj driblinga.", "Točke za globino in dvojno podajo; dribling v prostoru ostane dovoljen."],
  ["Omejitev dotikov je začasna.", "V igri jo odstrani, da igralec sam izbere 1, 2 ali 3 dotike."],
  ["Ena spremenljivka naenkrat.", "Progresija spremeni prostor, število branilcev ali pravilo, nikoli vsega hkrati."],
  ["Variabilnost.", "Menjaj velikost prostora, smer in razmerje, da se odločitev ne zapre v en vzorec."],
  ["Vprašanje pred ukazom.", "»Kje je bil pritisk?«, »Kdo je bil prost?«, »Kaj je bilo najboljše za ekipo?«"],
];

export const ODL_KLICI: [string, string][] = [
  ["»Poglej!«", "pogled pred sprejemom"],
  ["»Odpri!«", "odprta orientacija telesa"],
  ["»Pripravi!«", "prvi dotik v smer podaje"],
  ["»Nazaj / Čez / Skozi / Ena-dve!«", "povratna / v širino ali sprememba strani / v globino / dvojna"],
  ["»Okrog!«", "zamenjava smeri prek zadnje linije: centralni – centralni (ali vratar) – na drugo stran"],
  ["»Sredina!«", "zamenjava smeri prek vezne linije: prek šestice ali osmice na drugo stran"],
  ["»Ekipa!«", "najboljša rešitev za ekipo, ne zame"],
];

export const ODL_BLOK: { teden: string; poudarek: string; vaja: string; preverba: string }[] = [
  { teden: "1", poudarek: "stopnji 1–2", vaja: "kvadrat s signalom, rondo 4+1:2", preverba: "tekma: izhodišče a–d" },
  { teden: "2", poudarek: "stopnja 2", vaja: "rondo s 3. branilcem, igra z zunanjimi", preverba: "tekma: a–d" },
  { teden: "3", poudarek: "stopnja 3", vaja: "smerna posest, pozicijska igra", preverba: "tekma: a–d + spremembe strani" },
  { teden: "4", poudarek: "stopnja 3", vaja: "smerna posest z obrnjenim ciljnim igralcem", preverba: "tekma: a–d" },
  { teden: "5", poudarek: "stopnja 4", vaja: "igra v 3 conah, scenariji rezultata", preverba: "tekma: a–d" },
  { teden: "6", poudarek: "stopnji 4–5", vaja: "igra 10 proti 10 po pozicijah", preverba: "primerjava z izhodiščem, nov cilj" },
];

export const ODL_BLOK_OPOMBA = "Teden 1 je 14.–18. 12.; termine prilagodi praznikom in urniku zimske lige.";

export const ODL_SPREMLJANJE: [string, string][] = [
  ["Na tekmi", "kazalniki a–d iz zadnje analize tekme, vedno z isto definicijo, istim vzorcem (polčas ali tekma) in istim opazovalcem."],
  ["Na treningu", "kriteriji za prehod iz tabele stopenj."],
  ["Po igralcu", "lestvica 1–5 vsaka 2 tedna; igralci z vztrajno vrzeljo dobijo IDP s to prioriteto."],
  ["Raven dokaza", "zapis v živo je raven 2, posnetek raven 3. Ciljnih številk ne postavljamo, dokler ni izhodišča."],
];

export const ODL_INDIVIDUALIZACIJA: [string, string][] = [
  ["A", "manj časa: manjši prostor, dodaten branilec, pozen signal"],
  ["B", "osnovna oblika"],
  ["C", "več časa: večji prostor, 3 dotiki, polaktiven branilec"],
  ["Centralni branilci, 6", "pritisk iz hrbta: pogled čez ramo pred vsakim sprejemom"],
  ["Krila, bočni", "odločitev v širino ali v globino"],
  ["Napadalec", "dvojna podaja in povezava, napad prostora za linijo"],
];

export const ODL_TVEGANJA: [string, string][] = [
  ["Ekipa postane preveč previdna, igra samo nazaj", "2 točki za globino; »racionalno ni isto kot varno«"],
  ["Mehansko štetje dotikov", "omejitev odstrani v igri"],
  ["Preveč pravil naenkrat", "največ 3 pravila na vajo"],
  ["Napredek brez dokaza", "isti kazalniki a–d na vsaki tekmi"],
];

export const ODL_SPOROCILO =
  "Ne iščemo igralcev, ki vedno igrajo varno ali vedno tvegajo. Iščemo igralce, ki razumejo igro, prepoznajo situacijo in izberejo najboljšo rešitev za ekipo.";
