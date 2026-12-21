<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Nove stvari v artifaktu označi z rdečo

Trener želi, da je vse, kar na novo ustvarimo v artifaktu, označeno z rdečo. Za vsako novost dodaj vnos v `lib/novo.ts` (id elementa na strani + datum); `scripts/build-artifact.mjs` element obrobi z rdečo, doda značko »NOVO · datum«, rdečo piko v meniju in rdečo obrobo pri kartici v okvirju »Novo« (oznaka izgine po 7 dneh). Novost v `lib/novosti.ts` naj ima `href` s sidrom do tega elementa.
# Testi in varna objava

- `npm test` – vsebina (časi, diagrami, učni izidi), varovalo imen, shramba (simuliran oblak) in zgrajeni artifakt. Pred vsako objavo mora biti zelen.
- `npm run build:artifact` sam umakne `podatki/ekipe.json`, zgradi artifakt, datoteko vedno vrne in preveri vse HTML/PDF v `artifact/`. Če najde ime igralca, izbriše HTML in konča z napako – takega artifakta ni dovoljeno objaviti. Dodatne besede za preverjanje: `podatki/varovalo-imena.txt`, izjeme (navadne besede): `podatki/varovalo-izjeme.txt` (oboje gitignored).
