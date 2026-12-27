---
name: gemini
description: Uporabi uradni Gemini API za (1) SLIKO iz opisa (1 slika, 4 samo na izrecno zahtevo), (2) GLAS – angleški scenarij v voiceover.wav, (3) YOUTUBE – iz povezave naredi breakdown.md (hook, tempo, scenarij, zakaj deluje). Uporabi, ko uporabnik reče »gemini«, »naredi sliko z Gemini«, »voiceover«, »breakdown YouTube videa«.
---

# Gemini (uradni API)

Skripta: `.claude/skills/gemini/gemini.py` (samo standardna knjižnica Pythona). Cene za oceno: `prices.json` (preveri in posodobi na https://ai.google.dev/gemini-api/docs/pricing).

## Ključ – obvezna pravila
- Ključ je `GEMINI_API_KEY` v `.env` v korenu repozitorija (`.env` je v `.gitignore`, nikoli ga ne commitaj).
- **Ključa nikoli ne izpiši**: ne `cat .env`, ne `echo $GEMINI_API_KEY`, ne v sporočilih, commitih ali dnevnikih. Skripta ga v napakah zakrije.
- Če `.env` ni: v oblačni seji ključ shrani uporabnik prek varnega obrazca (request_credential za host `generativelanguage.googleapis.com`, glava `x-goog-api-key`); skripta takrat pošlje lažno vrednost, posrednik jo zamenja. Nikoli ne prosi, da ključ prilepi v klepet.

## Cena pred vsakim plačljivim klicem – obvezno
1. Ukaz najprej zaženi **brez** `--confirm`: izpiše oceno cene (za YouTube s štetjem žetonov, ki je brezplačno) in se ustavi.
2. Uporabniku povej ceno (označi kot [ocena]) in **počakaj na izrecno potrditev**.
3. Šele po potrditvi isti ukaz zaženi z `--confirm`.
`models` je brezplačen.

## Ukazi (iz korena repozitorija)
```
python3 .claude/skills/gemini/gemini.py youtube "https://www.youtube.com/watch?v=..." --out gemini-out/breakdown.md [--confirm]
python3 .claude/skills/gemini/gemini.py image "opis slike" [--n 4] [--aspect 4:5] [--pro] --out gemini-out/slika.png [--confirm]
python3 .claude/skills/gemini/gemini.py voice scenarij.txt --out gemini-out/voiceover.wav [--voice Kore] [--confirm]
python3 .claude/skills/gemini/gemini.py models
```
- **SLIKA:** privzeto `--n 1`. `--n 4` samo, če uporabnik izrecno zahteva 4.
- **GLAS:** scenarij mora biti v angleščini; izhod je WAV (24 kHz, mono).
- **YOUTUBE:** samo javni videi. Breakdown ima: hook (0–3 s), tempo s časovnimi oznakami, scenarij, zakaj deluje, kako prilagoditi brez kopiranja.
- Modele lahko zamenjaš z okoljskimi spremenljivkami `GEMINI_MODEL_TEXT`, `GEMINI_MODEL_IMAGE`, `GEMINI_MODEL_TTS` (seznam: ukaz `models`).

## Izhodi in varovalke
- Izhodi gredo v `gemini-out/` (v `.gitignore`). Gradivo za Soccer Coach Academy nikoli ne gre v repozitorij – naloži ga na Drive.
- Tuje videe uporabljaj samo za analizo; ne kopiraj njihovih slik, imen ali scenarijev.
- Brez slik prepoznavnih mladoletnih in brez tujih znamk/logotipov v generiranih slikah.
