# U-15 Jani Vahčič – NK Ljubljana U-15

Trenerski sistem: MASTER PROMPT 8.2 (`prompts/master-prompt-8.2.md` s Prilogo A; arhiv 7.1, 7.0, 4.1), modul MATCH ANALYSIS 4.1, Game Model, analiza tekme, treningi in zimske priprave.

## Objava kot artifakt (claude.ai)

Stran je objavljena kot zasebni artifakt: https://claude.ai/artifact/TcXJkwNydtq4HWeAMTsmT5
(slug `d783505e-d858-4d60-ab56-bc76d1385dc8`).
- Stran za igralce (program med odmorom): https://claude.ai/artifact/MXdSH3U36SfEwHUZosmGJe (slug `a63d8a68-c970-4227-bb4d-bce07cb5bb5b`) – `npm run build:igralci`
- PDF-ji v Google Drive: povezave v `lib/dokumenti.ts` (mapa https://drive.google.com/drive/folders/1ghZMsJ5efmM7fDyQLKSW-0j-k-ujRsU3). Po ponovnem generiranju PDF-ja ga naloži znova in posodobi povezavo.


Po spremembah: `npm run build:artifact` (statični izvoz → `artifact/index.html`) in ponovna objava te datoteke.

## Generirani dokumenti

- `npm run gen:game-model` → `prompts/game-model.md`
- `npm run gen:odmor-pdf` → `dokumenti/program-odmor-u15.pdf`
- `npm run gen:treningi-pdf [-- id ...]` → `dokumenti/treningi/<id>.pdf` (črno-bela predloga za tisk, A4, 2–3 strani; gradi neposredno iz `lib/treningi.ts`)

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Seznam igralcev (zasebno)

Imena igralcev so v `podatki/ekipe.json` (v `.gitignore` – repozitorij je javen, igralci so mladoletni).
Ob `npm run build:artifact` se seznam vstavi samo v zasebni artifakt. Oblika:
`{"verzija": "...", "igralci": [{"ime": "...", "ekipa": "A", "pol": ""}]}` – ob spremembi povečaj `verzija`,
da se novi igralci dodajo k seznamu, ki ga ima trener že shranjenega v napravi.

## Shranjevanje podatkov orodij

Ekipe, Tekme in Obremenitev uporabljajo `app/components/shramba.ts` (`window.U15Shramba`).
V artifaktu na claude.ai se podatki shranijo v zasebno shrambo uporabnika (`db`, dokumenti
`data/users/<id>/ekipe|tekme|dnevnik`), drugje v `localStorage` (`u15:<ključ>`). Ob prvem nalaganju
se prenesejo podatki iz starejših različic (`u15-ekipe-v1`, `u15-vrednotenje-v1`).
Kalkulator individualizacije (višina, masa, PHV) ostane samo v napravi.
