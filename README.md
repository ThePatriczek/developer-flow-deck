# Developer flow

Slide-show o našem agentním developer flow: pravidla a skilly, guardrails v agentovi, statická,
sémantická a integrační analýza, mutační testy, E2E, Playwright session scanning, evidence,
šablony MR, oponentura a merge train.

Postaveno na [reveal.js](https://revealjs.com/react/) přes `@revealjs/react`, React a Vite.

## Spuštění

```bash
bun install
bun run dev
```

Build do `dist/`:

```bash
bun run build
bun run preview
```

## Ovládání

- šipky nebo mezerník: další slide a krok
- `S`: speaker view s poznámkami
- `O` nebo `Esc`: přehled všech slidů
- `F`: celá obrazovka

## Struktura

- `src/presentation.tsx`: pořadí kapitol a jejich obsah
- `src/static-analysis.tsx`: statická analýza, problematika po problematice, TypeScript a Java vedle sebe
- `src/practice.tsx`: ukázky z reálných merge requestů
- `src/slides.tsx`: typy slidů
- `src/mermaid-diagram.tsx`: diagramy v brand barvách
- `public/evidence/`: screenshoty z reálných MR
