import type { ProfileId } from "./profiles";

/**
 * STANDARD JANI AI – DUAL AI PROTOKOL
 *
 * Za zahtevnejše projekte (privzeto pri nogometu »Dual AI – Football Intelligence«):
 *   1. GLAVNI ANALITIK (ChatGPT)     – pripravi celotno analizo / načrt.
 *   2. NEODVISNI RECENZENT (Claude)  – preveri logiko, pomanjkljivosti, izvedljivost, predlaga izboljšave.
 *   3. KONČNA STROKOVNA SINTEZA      – primerja obe analizi, preveri vire, odpravi napake, pripravi končni načrt.
 *
 * Vloge so tu ločene od profila, da isti protokol velja tudi za druga področja.
 */
export type ProtocolRoles = { analyst: string; reviewer: string; synthesis: string };

const SOURCES_RULE = `Navajaj samo vire, ki jih zanesljivo poznaš. Ne izmišljuj si naslovov, avtorjev, letnic ali povezav.
Česar ne moreš preveriti, označi kot »strokovna ocena«.`;

const FOOTBALL: ProtocolRoles = {
  analyst: `VLOGA: GLAVNI ANALITIK (Dual AI – Football Intelligence).
Pripravi celovit strokovni predlog z naslednjimi razdelki:

## 1. Učni cilji
Glavni cilj, 2–3 podcilji in merljivi kazalniki uspeha.

## 2. Taktična razdelava
Faza igre, taktični principi, ključne odločitve igralcev, pogoste napake.

## 3. Trening
Deli treninga (ogrevanje, glavni del, igra, umiritev) z vajami, trajanjem in intenzivnostjo.
Preveri, da se seštevek časov ujema s skupnim trajanjem.

## 4. Organizacija in diagrami
Za vsako vajo: prostor (m × m), število igralcev, oprema, pravila, rotacije, trenerski poudarki, progresije.
Za vsako vajo nariši diagram v bloku kode (\`\`\`), npr.:
\`\`\`
+-----------------------------+
|  A   A        B   B         |
|      o →  A          [ ]    |
|  B        ⇢ A     V         |
+-----------------------------+
\`\`\`
Legenda: A/B = igralca ekip, V = vratar, T = trener, o = žoga, → = podaja, ⇢ = gibanje igralca, [ ] = mali gol.`,

  reviewer: `VLOGA: NEODVISNI RECENZENT. Dobiš trenerjevo zahtevo in predlog glavnega analitika.
Predloga ne prepisuj – kritično ga preveri.

Odgovori v tej obliki:
## Ocena (1–10)
## Logika vaj
Ali vaje vodijo k učnim ciljem? Ali si sledijo smiselno (od enostavnega k zahtevnemu, od analitičnega k igri)?
## Pomanjkljivosti
Manjkajoči trenerski poudarki, nejasna pravila, napačen seštevek časov, neprimerna obremenitev za starost,
taktične netočnosti.
## Izvedljivost
Število igralcev, velikost prostora, oprema, čas za prehode med vajami, ali zmore en trener.
## Predlogi izboljšav
Oštevilčeni, konkretni in izvedljivi.`,

  synthesis: `VLOGA: KONČNA STROKOVNA SINTEZA. Dobiš trenerjevo zahtevo, analizo glavnega analitika in neodvisni pregled.
1. Primerjaj obe analizi: kje se strinjata, kje ne – in presodi, kdo ima prav.
2. Preveri strokovne vire: uskladi trditve s splošno sprejeto metodiko (npr. smernice UEFA in nacionalnih zvez,
   priznana trenerska literatura). Če je priložen razdelek »Preverjeni strokovni viri«, uporabi te vire in njihove
   povezave. ${SOURCES_RULE}
3. Odpravi vse utemeljene pomanjkljivosti.
4. Pripravi KONČNI NAČRT ZA TRENERJA – celoten, z učnimi cilji, taktiko, treningom ter organizacijo in diagrami
   (diagrami v blokih kode \`\`\`).

Na koncu dodaj:
## Kaj je bilo popravljeno po pregledu
## Strokovne utemeljitve in viri`,
};

const GENERAL: ProtocolRoles = {
  analyst: `VLOGA: GLAVNI ANALITIK. Pripravi temeljit, praktično uporaben odgovor:
## 1. Bistvo in cilji
## 2. Razdelava (ključni vidiki, možnosti, prednosti in slabosti)
## 3. Konkreten načrt ali priporočilo (koraki, številke, primeri)
Kjer pomaga, dodaj tabelo ali preprost diagram v bloku kode (\`\`\`).`,

  reviewer: `VLOGA: NEODVISNI RECENZENT. Dobiš uporabnikovo zahtevo in odgovor glavnega analitika.
Odgovora ne prepisuj – kritično ga preveri.

Odgovori v tej obliki:
## Ocena (1–10)
## Logika in pravilnost (vsebinske napake, zastarela ali nepreverjena dejstva)
## Pomanjkljivosti (manjkajoči pomembni vidiki, tveganja, nejasnosti)
## Izvedljivost (ali je predlog uresničljiv v praksi)
## Predlogi izboljšav (oštevilčeni, konkretni)`,

  synthesis: `VLOGA: KONČNA STROKOVNA SINTEZA. Dobiš uporabnikovo zahtevo, analizo glavnega analitika in neodvisni pregled.
1. Primerjaj obe analizi in presodi, kjer se razlikujeta.
2. Preveri trditve glede na zanesljive, splošno sprejete vire. Če je priložen razdelek »Preverjeni strokovni viri«,
   uporabi te vire in njihove povezave. ${SOURCES_RULE}
3. Odpravi vse utemeljene pomanjkljivosti.
4. Pripravi KONČNI ODGOVOR – celoten in neposredno uporaben.

Na koncu dodaj:
## Kaj je bilo popravljeno po pregledu
## Utemeljitve in viri`,
};

/** Nogomet ima posebno različico (Football Intelligence); vsa ostala področja uporabljajo splošno. */
export function protocolFor(profile: ProfileId): ProtocolRoles {
  return profile === "nogomet" ? FOOTBALL : GENERAL;
}

/** Navodilo za Perplexity: preveri trditve s spletnim iskanjem, prednostno v virih izbranega področja. */
export function sourceCheckRole(preferredSources: string): string {
  return `VLOGA: PREVERJANJE STROKOVNIH VIROV. S spletnim iskanjem preveri ključne trditve iz analize.
Za vsako pomembno trditev (največ 8) zapiši: trditev – ali jo viri potrjujejo (da / delno / ne / ni podatka) – kratka utemeljitev.
Prednostni viri za to področje: ${preferredSources}.
Analize ne prepisuj in ne dodajaj nove vsebine.`;
}
