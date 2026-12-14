# Developer flow

Slide-show o našem agentním developer flow: pravidla a skilly, guardrails v agentovi, statická,
sémantická a integrační analýza, mutační testy, E2E, Playwright session scanning, evidence,
šablony MR, oponentura a gates.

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

- `src/presentation.tsx`: úvod, kolečko developer flow a závěr
- `src/topics.ts`: pořadí tematických slidů a jejich obsah
- `src/static-analysis.tsx`: statická analýza a příklady z TypeScriptu a Javy
- `src/practice.tsx`: ukázky z reálných merge requestů
- `src/slides.tsx`: typy slidů
- `src/loop-wheel.tsx`: diagram developer flow
- `public/evidence/`: screenshoty z reálných MR
