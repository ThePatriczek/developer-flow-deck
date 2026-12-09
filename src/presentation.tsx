import { Deck, Slide } from '@revealjs/react'
import RevealHighlight from 'reveal.js/plugin/highlight'
import RevealNotes from 'reveal.js/plugin/notes'
import type { ReactNode } from 'react'
import { fitCodeBlocks } from './fit-code'
import { practiceSlides } from './practice'
import { staticAnalysisSlides, toolMapSlide } from './static-analysis'
import { BulletSlide, CodeSlide, CompareSlide, LoopSlide, SectionSlide, TitleSlide } from './slides'
import e2eFeature from './samples/e2e.feature.txt?raw'
import e2eSteps from './samples/e2e-steps.ts.txt?raw'
import integrationIt from './samples/integration-it.java.txt?raw'
import integrationSql from './samples/integration-sql.java.txt?raw'
import reviewFinding from './samples/review-finding.md.txt?raw'
import reviewReply from './samples/review-reply.md.txt?raw'

type Topic = {
  title: ReactNode
  claim: string
  benefitTitle: string
  benefits: ReactNode[]
  notes?: string
  slides?: () => ReactNode[]
}

const topics: Topic[] = [
  {
    title: 'Pravidla a skilly',
    claim: 'Agent zná pravidla dřív, než napíše první řádek.',
    benefitTitle: 'K čemu jsou',
    benefits: [
      <>Routovací tabulka: <strong>typ úkolu → skill</strong></>,
      <>Skill je <strong>postup</strong>, ne doporučení</>,
      <>Pravidla se načtou jen <strong>pro dotčené cesty</strong></>,
      <>Zastaralý skill je <strong>bug</strong></>,
      <>I instrukce mají <strong>lint</strong>: rozpočet řádků, mrtvé cesty</>,
    ],
    notes:
      'CLAUDE.md je routovací tabulka: typ úkolu → skill. Rules jsou path-scoped. Skill říká JAK, ne CO. Instrukce samotné procházejí statickou analýzou: limity délky, odkazy na neexistující soubory, parita Claude/Codex.',
    slides: () => [
      <BulletSlide
        key="rules-lint"
        title="Instrukce pod lintem"
        bullets={[
          <>Rozpočet: pravidlo <strong>70 řádků</strong>, skill <strong>150</strong></>,
          <>Vždy načtený kontext max. <strong>300 řádků</strong></>,
          <>Odkaz na neexistující soubor = <strong>fail</strong></>,
          <>Skill se volá <strong>před první akcí</strong></>,
          <>Claude i Codex čtou <strong>stejné soubory</strong></>,
        ]}
        notes="check-rules běží v pre-commitu: hlídá délku pravidel a skillů, odkazy na cesty, které už neexistují, a paritu AGENTS.md a CLAUDE.md. Skills jsou povinné: tabulka výmluv typu je to jen jednoduchá otázka, nejdřív kouknu do kódu."
      />,
    ],
  },
  {
    title: 'Guardrails v agentovi',
    claim: 'Hooky zastaví chybu ve chvíli, kdy vznikne.',
    benefitTitle: 'K čemu jsou',
    benefits: [
      <>Lint <strong>hned po editaci</strong>, ne až v CI</>,
      <>Nálezy jen na <strong>změněných řádcích</strong></>,
      <>Stop hook nepustí agenta k <strong>„hotovo“</strong></>,
      <>Před <strong>git push</strong> běží celé gates</>,
      <>Exit 2 vrátí log <strong>zpět agentovi</strong></>,
    ],
    notes:
      'PostToolUse po Edit/Write: Biome, shellcheck, hadolint, design lint. Stop hook: PMD, agent nemůže ukončit tah, dokud backend neprojde. PreToolUse na Bash: detekuje git push a pustí push gates; exit 2 vrátí log agentovi. Hooky mají vlastní testy a stejné jsou pro Claude i Codex.',
  },
  {
    title: 'Statická analýza',
    claim: 'Architektura jako spustitelný test, ne jako wiki stránka.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Hranice modulů a vrstev <strong>vynucené buildem</strong></>,
      <>Zákazy anti-patternů s <strong>důvodem v hlášce</strong></>,
      <>Co hlídá lint, review <strong>nereportuje</strong></>,
      <>Dluh se zmrazí a smí <strong>jen klesat</strong></>,
    ],
    notes:
      'Dál vždy problematika: vlevo JS/TS nástroj, vpravo Java nástroj a k čemu je. Úplná tabulka všech nástrojů je na konci.',
    slides: staticAnalysisSlides,
  },
  {
    title: 'Sémantická analýza',
    claim: 'Rozumí tomu, co kód dělá, ne jen jak vypadá.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>N+1 i o <strong>jedno volání dál</strong></>,
      <>Únik dat <strong>mezi tenanty</strong></>,
      <>Kód, který drží <strong>jen testy</strong></>,
      <>Opravuje se <strong>mazáním</strong>, ne ignorem</>,
    ],
    slides: () => [
      <CompareSlide
        key="semantic-compare"
        title="Analýza nad grafem volání"
        left={{
          stack: 'JS / TS',
          tool: 'TypeScript AST gates',
          points: [
            <>DB volání <strong>ve smyčce</strong></>,
            <>Dotaz bez <strong>filtru na tenanta</strong></>,
            <>Spolknutá <strong>chyba v catch</strong></>,
          ],
        }}
        right={{
          stack: 'Java',
          tool: 'ArchUnit DeadCode',
          points: [
            <>Metoda, na kterou <strong>produkce nesáhne</strong></>,
            <>Sealed varianta, <strong>kterou nikdo nestaví</strong></>,
            <>Fasáda, kterou <strong>nikdo nevolá</strong></>,
          ],
        }}
        notes="query-loops, tenant-subqueries, per-row-visibility a swallowed-errors parsují kód přes TypeScript compiler API (ts.createSourceFile), Biome na vlastní skripty API nemá. DeadCodeArchTest počítá dosažitelnost z produkčních vstupních bodů, test nepočítá jako použití."
      />,
    ],
  },
  {
    title: 'Testy, které umí selhat',
    claim: 'Coverage říká, že řádek běžel. Ne, že test chybu pozná.',
    benefitTitle: 'K čemu jsou mutační testy',
    benefits: [
      <>Mutanti jen na <strong>změněných řádcích</strong></>,
      <>Přeživší mutant <strong>blokuje push</strong></>,
      <>Gutting test: <strong>return []</strong> musí spadnout</>,
      <>Testy kopírující implementaci <strong>se mažou</strong></>,
    ],
    slides: () => [
      <CompareSlide
        key="mutation-compare"
        title="Mutační testy na diffu"
        left={{
          stack: 'JS / TS',
          tool: 'Stryker',
          points: [
            <>Jen soubory a řádky <strong>z diffu</strong></>,
            <>Počet mutantů musí <strong>sedět s reportem</strong></>,
            <>Ekvivalentní mutant jen <strong>s důkazem</strong></>,
          ],
        }}
        right={{
          stack: 'Java',
          tool: 'pitest',
          points: [
            <>Pro změněnou třídu <strong>její FooTest</strong></>,
            <>Přeživší na změněném řádku = <strong>blok</strong></>,
            <>Mimo diff jen <strong>varování</strong></>,
          ],
        }}
        caption={<>Žádný procentní práh. Každý přeživší mutant má <strong>jméno</strong>.</>}
        notes="Chybějící nebo neúplný report nesmí projít potichu. Pitest běží v pre-push paralelně s unit a integračními testy."
      />,
    ],
  },
  {
    title: 'Integrační analýza',
    claim: 'Reálná databáze, reálné SQL, měřené dotazy.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Testcontainers místo <strong>mocků persistence</strong></>,
      <>Mockují se jen <strong>cizí systémy</strong></>,
      <>Každý controller má <strong>IT přes HTTP</strong></>,
      <>SQL proxy chytí <strong>N+1</strong> a únik dat</>,
    ],
    notes:
      'AbstractIntegrationTest: Postgres, S3, Redis přes Testcontainers. Reuse klíč = hash worktree slotu + otisk Liquibase changelogů, změna migrace vynutí čerstvou DB. SQL proxy zaznamená všechny dotazy per request.',
    slides: () => [
      <CodeSlide
        key="integration-code"
        title="GraphQL IT a rozpočet dotazů"
        samples={[
          { label: 'Java', file: 'licence/api/AccessGraphQlControllerIT.java', language: 'java', code: integrationIt },
          { label: 'Java', file: 'formula/FormulaReferenceTest.java', language: 'java', code: integrationSql, highlight: '1|11-13' },
        ]}
        caption={<>Test spadne, když request pošle <strong>víc dotazů</strong>, než smí.</>}
      />,
    ],
  },
  {
    title: 'E2E a session scanning',
    claim: 'Agent projde aplikaci jako uživatel a měří, co vidí.',
    benefitTitle: 'K čemu jsou',
    benefits: [
      <>Akceptační scénář <strong>dřív než kód</strong></>,
      <>Čerstvý uživatel <strong>na každý scénář</strong></>,
      <>Nedeterministický výstup hodnotí <strong>AI soudce</strong></>,
      <>Sken: ořez, překryv, <strong>kontrast</strong>, 390 px</>,
      <>Layout session a <strong>performance trace</strong></>,
    ],
    notes:
      'playwright-bdd, kroky přes getByTestId, ze scénářů vzniká dokumentace. AI judge se strict JSON schema, verdikt per kritérium. Probe skripty přes Playwright MCP: ui-scan, layout, text-contrast; když si probe není jistý, vyžádá vizuální kontrolu.',
    slides: () => [
      <CodeSlide
        key="e2e-code"
        title="Scénář je specifikace"
        samples={[
          { label: 'Gherkin', file: 'features/api-keys.feature', language: 'gherkin', code: e2eFeature },
          { label: 'TypeScript', file: 'steps/api-keys.ts', language: 'typescript', code: e2eSteps },
        ]}
        caption={<>Stejný scénář je test, <strong>evidence</strong> i podklad <strong>dokumentace</strong>.</>}
      />,
    ],
  },
  {
    title: 'Evidence a výstup',
    claim: '„Hotovo“ je pozorování, ne předpověď.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Ostré screenshoty a <strong>krátké video</strong></>,
      <>Na base <strong>musí selhat</strong>, na head projít</>,
      <>Každé MR má <strong>stejný tvar</strong></>,
      <>Lidé česky, <strong>agenti</strong> anglicky</>,
      <>Výslovně, co <strong>ověřené není</strong></>,
    ],
    notes:
      'Šablony Feature, Bugfix, Optimization, Default. Bugfix jmenuje regresní test, optimalizace nese čísla před a po. Následuje reálné MR, zkrácené a anonymizované.',
    slides: practiceSlides,
  },
  {
    title: 'Oponentura',
    claim: 'Autor nikdy nereviewuje sám sebe.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Reviewer s <strong>čistým kontextem</strong></>,
      <>Tvrzení v MR = <strong>hypotéza k vyvrácení</strong></>,
      <>Bez důkazu <strong>žádný nález</strong></>,
      <>Resolver <strong>oponuje</strong>, nekývá</>,
      <>Challenging už <strong>nad zadáním</strong></>,
    ],
    notes:
      'Lead orchestruje, nikdy sám nereviewuje. Reviewer si postaví model z issue a diffu dřív, než čte popis MR. Úhly: design, bezpečnost, testy, provoz, docs. Max. 6 nálezů. Stejná smyčka běží nad diskusí a issue: parafráze, varianty včetně nestavět, branch až na slovo člověka.',
    slides: () => [
      <CodeSlide
        key="review-code"
        title="Nález a odpověď mají pevný tvar"
        samples={[
          { label: 'Markdown', file: 'mr-review-loop/comment-format.md', language: 'markdown', code: reviewFinding },
          { label: 'Markdown', file: 'mr-review-loop/posting-format.md', language: 'markdown', code: reviewReply },
        ]}
        caption={<>„A guess is not a finding.“ Každý nález nese <strong>Evidence</strong> a <strong>Guard</strong>.</>}
      />,
      <BulletSlide
        key="review-guard"
        title="Každý nález = guard"
        bullets={[
          <>Nejdřív <strong>statické pravidlo</strong></>,
          <>Pak test, který <strong>padne po revertu</strong></>,
          <>Až nakonec <strong>věta do skillu</strong></>,
          <>Pravidlo má <strong>vlastní test</strong> nad fixtures</>,
        ]}
        notes="Neopravujeme instanci, ale třídu chyb. Guard vzniká ve stejné změně jako oprava."
      />,
    ],
  },
  {
    title: 'Gates a merge train',
    claim: 'Max. 5 MR ve vlaku, merge na pinned SHA.',
    benefitTitle: 'K čemu jsou',
    benefits: [
      <>Pre-commit: <strong>formát, Biome, lint instrukcí</strong></>,
      <>Pre-push: testy, mutace, <strong>PMD, gates paralelně</strong></>,
      <>Security review <strong>na každý push</strong></>,
      <>Merge train jen se <strong>zeleným headem</strong></>,
      <><strong>--no-verify</strong> neexistuje</>,
    ],
    notes:
      'Push gates: backend compile + PMD, pak unit, IT a pitest paralelně, vedle frontend prebuild + Stryker, shell a hook testy. Merge train: max 5 MR, security review musí projít a všechna vlákna vyřešená. Cizí zelená pipeline není důkaz.',
  },
]

const loopSteps = [
  { name: 'Zadání', what: 'diskuse, issue, oponentura před kódem' },
  { name: 'Pravidla', what: 'rules, skilly, scénář' },
  { name: 'Kód', what: 'hook na každou editaci' },
  { name: 'Analýza', what: 'statická, sémantická i integrační' },
  { name: 'Testy', what: 'mutace, IT, E2E na změněných řádcích' },
  { name: 'Evidence', what: 'scan, screenshoty, video, trace' },
  { name: 'Oponentura', what: 'nezávislí revieweři, guard za nález' },
  { name: 'Merge', what: 'gates, security review, merge train' },
]

export function Presentation() {
  let sectionIndex = 0
  return (
    <>
      <Deck
        config={{
          hash: true,
          width: 1920,
          height: 1080,
          margin: 0,
          center: false,
          controls: true,
          controlsTutorial: false,
          progress: true,
          slideNumber: 'c/t',
          transition: 'slide',
          backgroundTransition: 'fade',
        }}
        plugins={[RevealHighlight, RevealNotes]}
        onReady={(deck) => fitCodeBlocks(deck.getCurrentSlide())}
        onSlideChange={(event) => fitCodeBlocks((event as unknown as { currentSlide: Element }).currentSlide)}
      >
        <TitleSlide
          kicker="Interní talk"
          title={<>Developer<br />flow</>}
          tagline="Kolečko, které nevěří nikomu. Ani agentovi."
          notes="Představení: jak u nás vzniká kód s AI agenty a proč mu můžeme věřit."
        />

        <BulletSlide
          title="O čem to bude"
          bullets={[
            <>Kolečko od <strong>zadání po merge</strong></>,
            <>Každý krok: <strong>gate a artefakt</strong></>,
            <>Analýza <strong>statická, sémantická, integrační</strong></>,
            <><strong>Evidence a oponentura</strong> místo důvěry</>,
            <>Vždy <strong>JS/TS a Java</strong> vedle sebe</>,
          ]}
          notes="Agenda. Každá kapitola: k čemu to je, pak nástroje pro JS/TS a Javu vedle sebe. Kód jen tam, kde řekne víc než text."
        />

        <LoopSlide
          title="Celé kolečko"
          steps={loopSteps}
          notes="Každý krok má svůj guardrail. Následujících 10 kapitol jde po tomhle kolečku zleva doprava."
        />

        {topics.flatMap((topic) => {
          sectionIndex += 1
          const key = `topic-${sectionIndex}`
          return [
            <SectionSlide key={`${key}-section`} index={sectionIndex} title={topic.title} claim={topic.claim} />,
            <BulletSlide key={`${key}-benefits`} title={topic.benefitTitle} bullets={topic.benefits} notes={topic.notes} />,
            ...(topic.slides?.() ?? []),
          ]
        })}

        <SectionSlide index={sectionIndex + 1} title="Shrnutí" claim="K čemu je celé kolečko dobré." />

        <BulletSlide
          title="Výměna AI providera"
          bullets={[
            <>Kvalita je v <strong>repu</strong>, ne v modelu</>,
            <>Jeden <strong>AGENTS.md</strong>, parita testovaná</>,
            <>Stejné hooky, <strong>stejné gates</strong></>,
            <>Nový model projde <strong>stejným sítem</strong></>,
            <>Provider je <strong>vyměnitelný</strong>, kolečko ne</>,
          ]}
          notes="AGENTS.md je symlink na CLAUDE.md, .agents na .claude, .codex/hooks.json na stejné hooky. Parita je testovaná. Když přijde lepší model, neměníme proces, jen motor."
        />

        <BulletSlide
          title="Co tím získáme"
          bullets={[
            <><strong>Stabilita</strong>: do main jen přes vlak</>,
            <><strong>Predikovatelný výstup</strong>: stejný tvar MR</>,
            <><strong>Škálování</strong>: review dělají agenti, rozhoduje člověk</>,
            <><strong>Důvěra</strong>: každé tvrzení má důkaz</>,
            <><strong>Ratchet</strong>: dluh smí jen klesat</>,
          ]}
          notes="Závěr: agent je nedeterministický, ale kolečko kolem něj je deterministické. Proto je deterministický i výstup."
        />

        {toolMapSlide()}

        <Slide className="slide-center title-slide" notes="Díky, otázky.">
          <p className="kicker">Díky</p>
          <h1>Just code!</h1>
          <p className="tagline">Otázky?</p>
        </Slide>
      </Deck>
      <img className="brand-mark" src="./agrp-logo.svg" alt="AGRP[DEV]" />
    </>
  )
}
