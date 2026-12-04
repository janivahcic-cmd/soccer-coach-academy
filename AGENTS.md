<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Slike vaj in PDF-ji treningov

- Vse slike nogometnih vaj (ilustracije, skice postavitev, diagrami) izdelaj z **Canva** konektorjem (`mcp__Canva__*`, npr. `generate-image`, `create-design`), ne z drugimi orodji za slike.
- Vaje/treninge vedno oddaj kot **PDF**, izvožen iz Canve (`export-design`).
- Če konektor Canva ni povezan, to sporoči uporabniku, namesto da uporabiš drugo orodje.
