# GAME MODEL – NK Ljubljana U-15

**Verzija:** 0.4 (usklajeno z osnutkom modela igre U-15 → člani, 5. 12. 2026)  
**Del sistema:** [MASTER PROMPT 4.1](./master-prompt-4.1.md), poglavje 1  
**Uporablja:** [MATCH ANALYSIS 4.1](./moduli/match-analysis-4.1.md) – igro ocenjuje po kodah principov (N1, O3, PN2 …)

> Ta datoteka je generirana iz `lib/game-model.ts`. Spremembe vnašaj tam in zaženi `npm run gen:game-model`.

## Igralna identiteta

- Igro želimo nadzorovati z žogo: posest ni cilj, ampak sredstvo za napredovanje in ustvarjanje priložnosti.
- Brez žoge smo aktivni in povezani: žogo želimo osvojiti čim višje in čim hitreje.
- Igralci so samostojni odločevalci: principi dajejo okvir, rešitev izbere igralec na podlagi zaznave.
- Principi so opazljivi vedenjski opisi, ne toge formule: številčna prednost +1, 5 s protipritiska, 3 + 1, 35 m in 5 kanalov so orientacijska orodja, ki jih prilagodimo nasprotniku, prostoru in položaju žoge (MASTER PROMPT 8.3, pogl. 4).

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

**Struktura:** Visok presing v 1-4-3-3: trije napadalci pritiskajo nasprotnikovo zadnjo linijo, vezna trojka (6, 8, 8) ustvarja pritisk v sredini, obrambna linija stoji visoko, pokriva proste igralce in zgosti sredino. Ko presing ni mogoč: srednji blok 1-4-1-4-1. Razdalja med linijami okoli 10–12 m.

### Visok pritisk

#### O1 – Skupni sprožilci pritiska

Pritisk sprožimo skupaj na jasne signale – nikoli posameznik sam.

Ključna vedenja:
- Sprožilci: podaja nazaj, slab sprejem, nasprotnik obrnjen proti svojemu golu, podaja na bočnega branilca ob črti, visoka podaja vratarju.
- Prva linija (9, 7, 11) pritiska nasprotnikovo zadnjo linijo: 9 na centralnega branilca z žogo, krilo na drugega centralnega branilca in s senco zapira podajo na bočnega branilca.
- Vezna linija ustvari pritisk v sredini: 8-ki na nasprotnikova 6/8, 6 na njihovega 10 – vsak ima svojega igralca na razdalji, ki ne dovoli obrata.
- Obrambna linija ob sprožilcu stopi naprej (do sredine igrišča ali višje), pokrije nasprotnikove napadalce in proste igralce ter zgosti sredino.
- Vratar stoji visoko (okoli 25–30 m pred golom) in pokriva prostor za obrambno linijo.
- Brez sprožilca držimo strukturo 1-4-3-3 in zapiramo sredino; po 2–3 neuspešnih pritiskih zapored prestavimo v srednji blok in se zberemo.

*Kazalnik:* Število osvojenih žog na nasprotnikovi polovici.

#### O2 – Usmerjanje pritiska

Nasprotnika z zaprto senco usmerimo na stran, kjer je manj prostora in možnosti.

Ključna vedenja:
- 9 teče v ukrivljenem loku in s senco zapre podajo na drugo stran.
- Ko gre žoga na bočnega branilca, krilo pritiska iz notranjosti navzven (zapre podajo v sredino); naš bočni branilec stopi na njihovo krilo, bližnja 8 na njihovega veznega.
- Šibka stran: oddaljeno krilo se pomakne v notranjost do višine 6, oddaljeni bočni branilec zgosti sredino.
- Ob črti nastane past: žoga, črta in 2–3 igralci. Prost igralec je vedno najdlje od žoge.

*Kazalnik:* Število nasprotnikovih podaj na našo obrambno akcijo na njihovi polovici (nižje = boljše).

### Srednji blok

#### O3 – Kompaktnost

Ekipa je kratka in ozka; ni prostora med linijami.

Ključna vedenja:
- Največ 35 m med prvo in zadnjo linijo (od 9 do obrambne linije) – pravilo za vse selekcije od U-15 do članov.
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
- Linijo vodita vratar in centralna branilca z enotnimi kratkimi klici: »GOR« (linija naprej), »STOJ« (linija drži), »NAZAJ« (umik), »SKUPAJ« (strnitev).
- Klici so enaki od U-15 do članov – glasno, kratko, ob vsaki podaji nasprotnika.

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

**Cilj:** Glavni princip: žogo poskušamo osvojiti nazaj v 5 sekundah blizu mesta izgube. Ko to ni mogoče, preklopimo na umik in zaščito sredine.

**Struktura:** Predpogoj v napadu: vsaj 3 + 1 igralci varujejo za žogo (npr. 2 centralna branilca + bočni branilec šibke strani v notranjosti + 6).

### Predpogoj (v napadu)

#### PO1 – Zavarovanje med napadom 3 + 1 (rest defence)

Med napadom vsaj 3 + 1 igralci varujejo za žogo – brez tega protipritisk ni varen in nasprotnik ima odprt protinapad.

Ključna vedenja:
- Za žogo vedno vsaj 3 + 1: 2 centralna branilca + bočni branilec šibke strani v notranjosti + 6 pred njimi.
- Varovalci stojijo tako, da pokrijejo nasprotnikove napadalce in sredino (nasprotnikovi napadalci + 1).
- 6 in centralni branilec nikoli v isti liniji z žogo; ko eden od 3 + 1 napade, ga drug nadomesti.

*Kazalnik:* Število nasprotnikovih protinapadov, ki pridejo do naše tretjine.

### Po izgubi žoge

#### PO2 – Protipritisk 5 sekund blizu mesta izgube

Žogo poskušamo osvojiti nazaj v 5 sekundah blizu mesta izgube, preden se nasprotnik obrne in organizira.

Ključna vedenja:
- Najbližji igralec takoj napade žogo in ji zapre pot naprej (telo med žogo in našim golom).
- Druga dva najbližja zapreta najbližji podaji – v presingu so najbližji trije igralci.
- Druga in tretja linija se strneta proti žogi; kdor ni v presingu, zapre podajo naprej in skozi sredino.
- Pritisk ostane blizu mesta izgube – ne lovimo žoge čez celo igrišče.

*Kazalnik:* Osvojene žoge v 5 s po izgubi (blizu mesta izgube).

#### PO3 – Preklop na umik in zaščito sredine

Če nosilec žoge ni pod pritiskom ali smo v manjšini (ali po 5 s brez osvojitve), preklopimo na umik in zaščito sredine.

Ključna vedenja:
- Sprožilci umika: nosilec žoge ni pod pritiskom (obrnjen, ima čas) ali smo v številčni manjšini okoli žoge.
- Igralci tečejo po najkrajši poti proti svojemu golu, za linijo žoge, najprej zaprejo sredino.
- Najbližji igralec upočasni nasprotnika (ne gre v tveganje); glasna komunikacija: kdo pokriva koga.
- Taktični prekršek: pri U-15 ga ne treniramo in ne zahtevamo (fair play, razvoj obrambe brez prekrška); pri članih samo zrelo, nikoli v kazenskem prostoru.

*Kazalnik:* Čas do vzpostavitve srednjega bloka po izgubi (opazovanje); nasprotnikovi protinapadi skozi sredino.

## Vloge v 1-4-3-3

| Pozicija | V posesti | Brez posesti |
|---|---|---|
| Vratar (1) | Dodatni igralec pri gradnji (N1), igra z obema nogama, izbira med kratko in dolgo podajo. | Med presingom stoji 25–30 m pred golom in pokriva prostor za visoko linijo (izhod na dolge žoge); vodi obrambo pri predložkih. |
| Centralni branilec (4, 5) | Široka postavitev, vodenje žoge v prostor, podaje skozi prvo linijo. | Vodi visoko obrambno linijo (O5): ob presingu stopi naprej, pokrije nasprotnikovega napadalca in zgosti sredino; zavarovanje med napadom (PO1). |
| Bočni branilec (2, 3) | Širina ali notranja pozicija glede na krilo (N5), prekrivanje/podkrivanje (N7). | Ob presingu stopi na nasprotnikovo krilo (O2); na šibki strani v notranjost – zgosti sredino. |
| Zadnji vezni (6) | Povezava gradnje, spust med branilca (N1), menjava strani (N6). | V presingu pokrije nasprotnikovega 10 / najvišjega veznega; varuje prostor pred obrambno linijo (O3), sidro zavarovanja (PO1). |
| Vezna igralca (8) | Igra med linijami v polprostorih (N4), teki v kazenski prostor (N8). | Pritisk v sredini: pokrije nasprotnikovega 6/8 (O1), ob podaji na bočnega branilca drsi na stran; protipritisk (PO2). |
| Krilo (7, 11) | Širina (N5), 1v1 (N7), napad druge vratnice (N8). | Pritiska centralnega branilca in s senco zapira bočnega (O1, O2); ob podaji na bočnega branilca pritisk iz notranjosti navzven; umik na pozicijo (PO3). |
| Napadalec (9) | Veže centralna branilca, napada globino, igra s hrbtom proti golu za tretjega igralca. | Pritiska centralnega branilca z žogo, usmerja pritisk in zapira podajo na drugo stran (O2). |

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
- Ali je dolga podaja na 9 ali za obrambno linijo sprejemljiva rešitev pri gradnji pod pritiskom? Kdaj?
- Kateri igralci v trenutni ekipi dejansko zmorejo igrati med linijami (N4)? Model mora slediti sposobnostim igralcev.
- Standardne situacije še niso del osnutka.
