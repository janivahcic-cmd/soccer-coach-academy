<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Statične strani

Strani `public/*.html` so sestavljene iz delov v `strani/` (`npm run sestavi`; samodejno pred `dev` in `build`). Urejaj samo dele v `strani/`. Datotek `public/*.html` ne beri in ne urejaj: so zelo velike in se prepišejo ob vsaki gradnji. Del poiščeš po imenu (npr. `strani/pomlad/2027-03-16-vaja-1.html`) ali z `grep -rl`; iz nekaterih delov beri samo potrebne vrstice, ker so dolge.
