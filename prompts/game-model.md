# GAME MODEL – NK Ljubljana U-15

**Verzija:** 0.1 (osnutek)  
**Del sistema:** [MASTER PROMPT 4.1](./master-prompt-4.1.md), poglavje 1  
**Uporablja:** [MATCH ANALYSIS 4.1](./moduli/match-analysis-4.1.md) – igro ocenjuje po kodah principov (N1, O3, PN2 …)

> Ta datoteka je generirana iz `lib/game-model.ts`. Spremembe vnašaj tam in zaženi `npm run gen:game-model`.

## Igralna identiteta

- Igro želimo nadzorovati z žogo: posest ni cilj, ampak sredstvo za napredovanje in ustvarjanje priložnosti.
- Brez žoge smo aktivni in povezani: žogo želimo osvojiti čim višje in čim hitreje.
- Igralci so samostojni odločevalci: principi dajejo okvir, rešitev izbere igralec na podlagi zaznave.

## Organizacija napada

**Cilj:** Z nadzorovano posestjo napredovati skozi linije in ustvariti kakovostne priložnosti v kazenskem prostoru.

**Struktura:** 1-4-3-3: vratar + 2 centralna branilca široko, 6 med/pred njima, bočna branilca visoko ali v notranjost, 8-ki v polprostorih med linijami, krila na širini, 9 veže centralna branilca.

### Gradnja (1. tretjina)

#### N1 – Številčna prednost pri gradnji

Proti prvi liniji pritiska imamo vedno igralca več (+1); vratar je aktiven igralec.

Ključna vedenja:
- Centralna branilca se razmakneta do širine kazenskega prostora.
- Proti pritisku z dvema se 6 spusti med centralna branilca (3 v liniji) ali vratar postane tretji.
- Vratar ponuja kot za podajo nazaj in igra z obema nogama.

*Kazalnik:* % gradenj, ki nadzorovano premagajo prvo linijo pritiska.

#### N2 – Privabi in preigraj

Pritisk nasprotnika namerno privabimo, da se za njim odpre prostor; preigramo ga s tretjim igralcem.

Ključna vedenja:
- Igralec z žogo počaka, da ga nasprotnik napade, preden poda.
- Kratka podaja – vrnjena podaja – podaja tretjemu igralcu, ki je obrnjen naprej.
- Ko je prva linija preigrana, takoj napadamo prostor za njo.

*Kazalnik:* Število akcij s tretjim igralcem, ki pripeljejo do obrnjenega igralca v srednji tretjini.

#### N3 – Scanning in orientacija telesa pred sprejemom

Igralec pred sprejemom ve, kje so soigralci, nasprotniki in prostor; žogo sprejme z odprtim telesom.

Ključna vedenja:
- Vsaj en pogled čez ramo pred prihodom žoge.
- Sprejem z nogo, ki je dlje od nasprotnika, v smeri igre.
- Prvi dotik usmeri žogo stran od pritiska.

*Kazalnik:* % sprejemov 6 in centralnih branilcev z odprtim telesom (opazovalna lestvica).

### Progresija (srednja tretjina)

#### N4 – Igralec med linijami

Vsaj dva igralca zasedata prostor med nasprotnikovo vezno in obrambno linijo, predvsem v polprostorih.

Ključna vedenja:
- 8-ka se postavita za hrbet nasprotnikovih veznih igralcev, ne v isto linijo z 6.
- Igralec med linijami se giblje, dokler ni na podajni liniji ("pokaži se v luknji").
- Ob sprejemu se obrne ali takoj igra s tretjim igralcem.

*Kazalnik:* Število prejetih podaj med linijami na polčas.

#### N5 – Širina in globina (pozicijska pravila)

Igrišče je razdeljeno na 5 vertikalnih kanalov; pozicije razporedimo tako, da raztegnemo nasprotnika.

Ključna vedenja:
- V vsakem kanalu je vsaj en igralec; v istem kanalu največ dva.
- Nikoli trije igralci v isti horizontalni liniji.
- Ko bočni branilec vstopi v notranjost, krilo drži širino (in obratno).
- 9 ali krilo napada globino in potiska obrambno linijo nazaj.

*Kazalnik:* Opazovalna lestvica 1–5: zasedenost kanalov ob vstopu v srednjo tretjino.

#### N6 – Najdi prostega igralca

Žoga potuje k igralcu, ki je prost; ko je ena stran zaprta, menjamo stran hitro.

Ključna vedenja:
- Ne silimo skozi zaprto stran – raje podaja nazaj in menjava strani.
- Diagonalne podaje, ki preskočijo linijo, imajo prednost pred prečnimi.
- Po menjavi strani igralec na šibki strani takoj napade 1v1 ali poda v globino.

*Kazalnik:* Število menjav strani, ki vodijo do vstopa v zadnjo tretjino.

### Zaključek (zadnja tretjina)

#### N7 – Ustvarjanje 1v1 in 2v1 na krilu

Krilo izoliramo proti bočnemu branilcu ali ustvarimo številčno prednost s prekrivanjem/podkrivanjem.

Ključna vedenja:
- Krilo sprejme žogo široko in napade branilca, ko ni pomoči.
- 8-ka ali bočni branilec podkrije (notranji tek) ali prekrije (zunanji tek).
- Odločitev: preigravanje, predložek, podaja v ozadje (cut-back) ali strel.

*Kazalnik:* Število uspešnih 1v1 in 2v1 situacij na krilu.

#### N8 – Napad kazenskega prostora

Ob predložku ali podaji v ozadje je kazenski prostor zaseden v vseh ključnih conah.

Ključna vedenja:
- Najmanj 3 igralci v kazenskem prostoru: prva vratnica, druga vratnica, prostor okoli 11 m.
- En igralec na robu kazenskega prostora za odbite žoge.
- Teki v kazenski prostor so časovno usklajeni (ne prezgodaj).

*Kazalnik:* Povprečno število igralcev v kazenskem prostoru ob predložku; streli iz kazenskega prostora.

## Organizacija obrambe

**Cilj:** Kot povezana enota nasprotniku zapreti sredino, ga usmeriti na stran in žogo osvojiti čim višje.

**Struktura:** Visok pritisk: 1-4-4-2 (8-ka stopi ob 9). Srednji blok: 1-4-1-4-1. Razdalja med linijami okoli 10–12 m.

### Visok pritisk

#### O1 – Skupni sprožilci pritiska

Pritisk sprožimo skupaj na jasne signale – nikoli posameznik sam.

Ključna vedenja:
- Sprožilci: podaja nazaj, slab sprejem, nasprotnik obrnjen proti svojemu golu, podaja na bočnega branilca ob črti, visoka podaja vratarju.
- Ob sprožilcu se cela ekipa premakne naprej in pokrije najbližje podajne opcije.
- Brez sprožilca držimo strukturo in zapiramo sredino.

*Kazalnik:* Število osvojenih žog na nasprotnikovi polovici.

#### O2 – Usmerjanje pritiska

Nasprotnika z zaprto senco usmerimo na stran, kjer je manj prostora in možnosti.

Ključna vedenja:
- 9 teče v ukrivljenem loku in s senco zapre podajo na drugo stran.
- Krila zapirajo notranjo podajo in pritiskajo zunanjo.
- Ob črti nastane past: žoga, črta in 2–3 igralci.

*Kazalnik:* Število nasprotnikovih podaj na našo obrambno akcijo na njihovi polovici (nižje = boljše).

### Srednji blok

#### O3 – Kompaktnost

Ekipa je kratka in ozka; ni prostora med linijami.

Ključna vedenja:
- Razdalja od 9 do obrambne linije približno 30–35 m.
- Celotna ekipa se premika proti strani, kjer je žoga; šibka stran ostane pokrita le z enim igralcem.
- 6 nikoli ne zapusti prostora pred obrambno linijo brez zamenjave.

*Kazalnik:* Število podaj, ki jih nasprotnik prejme med našimi linijami.

#### O4 – Pritisk – kritje – ravnotežje

Igralec ob žogi pritiska, najbližji ga varuje, ostali zagotavljajo ravnotežje.

Ključna vedenja:
- Pritisk na žogo na razdalji, ki preprečuje podajo v globino.
- Kritje pod kotom približno 45° za igralcem v pritisku.
- Igralci na šibki strani zapirajo prostor, ne igralca.

*Kazalnik:* Število nasprotnikovih prodorov skozi naš blok (opazovanje).

### Obrambna linija in kazenski prostor

#### O5 – Odprta in zaprta žoga

Obrambna linija se premika glede na to, ali ima nasprotnik z žogo čas za podajo v globino.

Ključna vedenja:
- Zaprta žoga (pritisk na žogo): linija stopi naprej in skrajša prostor.
- Odprta žoga (ni pritiska): linija se umakne in zaščiti prostor za seboj.
- Linijo vodi en igralec (centralni branilec) z jasnimi glasnimi ukazi.

*Kazalnik:* Število prejetih podaj za našo obrambno linijo.

#### O6 – Obramba predložkov

Najprej preprečimo predložek, nato zaščitimo ključne cone v kazenskem prostoru.

Ključna vedenja:
- Igralec ob žogi blokira predložek.
- Zaščitimo prvo vratnico, prostor okoli 11 m in drugo vratnico.
- 6 ali 8 pokrije rob kazenskega prostora za odbite žoge.

*Kazalnik:* Število nasprotnikovih strelov po predložkih.

## Prehod iz obrambe v napad

**Cilj:** Izkoristiti nasprotnikovo neorganiziranost ali žogo varno zadržati in preiti v organiziran napad.

### Prve sekunde po osvojitvi

#### PN1 – Prvi pogled naprej

Po osvojitvi je prva misel globina: ali lahko takoj ogrozimo nasprotnikov gol?

Ključna vedenja:
- Igralec, ki osvoji žogo, najprej pogleda naprej.
- Najbližji napadalci takoj ponudijo tek v globino.

*Kazalnik:* % osvojenih žog, po katerih je prva podaja naprej.

#### PN2 – Protinapad ali varovanje posesti

Odločitev temelji na položaju nasprotnika in prostoru, ne na navadi.

Ključna vedenja:
- Nasprotnik neorganiziran in je prostor za njegovo obrambo: protinapad v največ 3–4 podajah.
- Nasprotnik organiziran: žogo odnesemo iz cone pritiska in preidemo v gradnjo (N1–N6).

*Kazalnik:* % pravilnih odločitev (opazovanje posnetka).

#### PN3 – Izhod iz cone pritiska

Žogo hitro odigramo stran od cone, kjer smo jo osvojili, saj tam nasprotnik izvaja protipritisk.

Ključna vedenja:
- Prva podaja stran od pritiska ali na drugo stran.
- Krila in bočna branilca se takoj razširijo.

*Kazalnik:* % osvojenih žog, ki jih zadržimo več kot 5 s.

#### PN4 – Vključevanje v protinapad

V protinapadu sodelujejo vsaj 3–4 igralci s teki v različnih smereh.

Ključna vedenja:
- En igralec napade globino, en ponudi podporo, en napade drugo stran.
- Igralec z žogo vodi žogo v prostor in veže branilca, preden poda.

*Kazalnik:* Število protinapadov, ki se končajo s strelom.

## Prehod iz napada v obrambo

**Cilj:** Žogo takoj osvojiti nazaj ali preprečiti nevaren protinapad.

### Priprava pred izgubo in prve sekunde po njej

#### PO1 – Zavarovanje med napadom (rest defence)

Med napadom je za žogo vedno dovolj igralcev, da nadzorujejo nasprotnikove napadalce.

Ključna vedenja:
- Za žogo vedno vsaj 2 centralna branilca + 6 (številčno: nasprotnikovi napadalci + 1).
- Bočni branilec na šibki strani se pomakne v notranjost.
- Igralci zavarovanja pokrivajo prostor in nasprotnike, ki ostanejo spredaj.

*Kazalnik:* Število nasprotnikovih protinapadov, ki pridejo do naše tretjine.

#### PO2 – Takojšen protipritisk (5 sekund)

Po izgubi žoge najbližji igralci takoj napadejo žogo in zaprejo podajne opcije.

Ključna vedenja:
- Najbližji igralec napade žogo v manj kot 2 s.
- 2–3 igralci zaprejo najbližje podajne linije.
- Ekipa ostane kompaktna okoli žoge (kratke razdalje v napadu omogočajo protipritisk).

*Kazalnik:* % izgubljenih žog, ki jih osvojimo nazaj v 5 s.

#### PO3 – Umik in reorganizacija

Ko protipritisk ni mogoč, se ekipa hitro umakne za žogo in zapre sredino.

Ključna vedenja:
- Igralci tečejo po najkrajši poti proti svojemu golu, za linijo žoge.
- Najbližji igralec upočasni nasprotnika z žogo, ne gre v tveganje.
- Glasna komunikacija: kdo pokriva koga.

*Kazalnik:* Čas do vzpostavitve srednjega bloka po izgubi (opazovanje).

## Vloge v 1-4-3-3

| Pozicija | V posesti | Brez posesti |
|---|---|---|
| Vratar (1) | Dodatni igralec pri gradnji (N1), igra z obema nogama, izbira med kratko in dolgo podajo. | Pokriva prostor za visoko obrambno linijo, vodi obrambo pri predložkih. |
| Centralni branilec (4, 5) | Široka postavitev, vodenje žoge v prostor, podaje skozi prvo linijo. | Vodi obrambno linijo (O5), zavarovanje med napadom (PO1). |
| Bočni branilec (2, 3) | Širina ali notranja pozicija glede na krilo (N5), prekrivanje/podkrivanje (N7). | Pritisk ob črti (O2), na šibki strani v notranjost (PO1). |
| Zadnji vezni (6) | Povezava gradnje, spust med branilca (N1), menjava strani (N6). | Varuje prostor pred obrambno linijo (O3), sidro zavarovanja (PO1). |
| Vezna igralca (8) | Igra med linijami v polprostorih (N4), teki v kazenski prostor (N8). | Stopi v prvo linijo pritiska (O1), protipritisk (PO2). |
| Krilo (7, 11) | Širina (N5), 1v1 (N7), napad druge vratnice (N8). | Zapira notranjo podajo (O2), umik na pozicijo (PO3). |
| Napadalec (9) | Veže centralna branilca, napada globino, igra s hrbtom proti golu za tretjega igralca. | Usmerja pritisk in zapira podajo na drugo stran (O2). |

## Sekundarni sistem: 1-4-3-1-2

Kdaj:
- Proti ekipi z dvema centralnima branilcema in šibkim povezovanjem v sredini.
- Ko želimo več igralcev v centralnem koridorju in dva napadalca v kazenskem prostoru.

Kaj se spremeni:
- Širino dajeta izključno bočna branilca – zato morata biti visoko (N5).
- 10 je stalno med linijami (N4); 8-ki pokrivata polprostore in podpirata bočna branilca.
- Zavarovanje (PO1) je bolj izpostavljeno: 6 in centralna branilca ne smeta biti v isti liniji z žogo.
- Brez žoge: 1-4-3-1-2 je ozek – strani nasprotnika moramo pokriti z drsenjem 8-k.

## Prilagoditve za U-15

- Principi so okvir za odločanje, ne pravila za mehansko izvajanje: igralec lahko izbere drugo rešitev, če jo zna utemeljiti.
- Napake pri gradnji iz ozadja so del učnega procesa; ne kaznujemo jih z dolgo žogo.
- Rotacija igralcev po več pozicijah (vsaj dve na igralca) za razumevanje igre.
- Upoštevamo biološko zrelost (PHV): višina in trajanje pritiska ter ocenjevanje igralcev sta prilagojena dejanski zrelosti.
- Taktični prekrški niso del našega modela – v prehodu v obrambo jih ne učimo.

## Odprta vprašanja za trenerja

- Ali bočna branilca v gradnji vstopata v notranjost (obrnjen bočni branilec) ali ostajata na širini? Odvisno od profila igralcev.
- Kako visoko pritiskamo glede na fizično pripravljenost ekipe – stalno visoko ali le na sprožilce?
- Ali je dolga podaja na 9 ali za obrambno linijo sprejemljiva rešitev pri gradnji pod pritiskom? Kdaj?
- Kateri igralci v trenutni ekipi dejansko zmorejo igrati med linijami (N4)? Model mora slediti sposobnostim igralcev.
- Standardne situacije še niso del osnutka.
