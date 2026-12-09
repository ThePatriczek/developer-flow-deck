import { Deck, Slide } from '@revealjs/react'
import RevealHighlight from 'reveal.js/plugin/highlight'
import RevealNotes from 'reveal.js/plugin/notes'
import type { ReactNode } from 'react'
import { fitCodeBlocks } from './fit-code'
import { practiceSlides } from './practice'
import { staticAnalysisSlides } from './static-analysis'
import { BulletSlide, type CodeSample, CodeSlide, LoopSlide, SectionSlide, TitleSlide } from './slides'
import beforeCodeAngles from './samples/before-code-angles.md.txt?raw'
import beforeCodeIssue from './samples/before-code-issue.md.txt?raw'
import contrastJs from './samples/contrast.js.txt?raw'
import e2eFeature from './samples/e2e.feature.txt?raw'
import e2eSteps from './samples/e2e-steps.ts.txt?raw'
import evidenceSpec from './samples/evidence-spec.json.txt?raw'
import evidenceTs from './samples/evidence.ts.txt?raw'
import gatesTrain from './samples/gates-train.py.txt?raw'
import gatesYml from './samples/gates.yml.txt?raw'
import guardJava from './samples/guard.java.txt?raw'
import guardTs from './samples/guard.ts.txt?raw'
import hooksChangedLines from './samples/hooks-changed-lines.ts.txt?raw'
import hooksSettings from './samples/hooks-settings.json.txt?raw'
import integrationIt from './samples/integration-it.java.txt?raw'
import integrationSql from './samples/integration-sql.java.txt?raw'
import judgeFeature from './samples/judge.feature.txt?raw'
import judgeTs from './samples/judge.ts.txt?raw'
import mutationJava from './samples/mutation.java.sh.txt?raw'
import mutationTs from './samples/mutation.ts.txt?raw'
import parityCodex from './samples/parity-codex.json.txt?raw'
import parityPy from './samples/parity.py.txt?raw'
import ratchetJava from './samples/ratchet.java.txt?raw'
import ratchetTs from './samples/ratchet.ts.txt?raw'
import reviewFinding from './samples/review-finding.md.txt?raw'
import reviewReply from './samples/review-reply.md.txt?raw'
import rulesCheck from './samples/rules-check.ts.txt?raw'
import rulesSkill from './samples/rules-skill.md.txt?raw'
import scanJs from './samples/scan.js.txt?raw'
import semanticDeadcode from './samples/semantic-deadcode.java.txt?raw'
import semanticN1 from './samples/semantic-n1.ts.txt?raw'
import templateBugfix from './samples/template-bugfix.md.txt?raw'
import templateFeature from './samples/template-feature.md.txt?raw'

type Example = {
  title: string
  samples: CodeSample[]
  caption?: ReactNode
  notes?: string
}

type Topic = {
  title: ReactNode
  claim: string
  benefitTitle: string
  benefits: ReactNode[]
  examples: Example[]
  custom?: () => ReactNode[]
  notes?: string
}

const topics: Topic[] = [
  {
    title: 'Pravidla a skilly',
    claim: 'Agent zná pravidla dřív, než napíše první řádek.',
    benefitTitle: 'K čemu jsou',
    benefits: [
      <>Znalost žije <strong>v repu</strong>, ne v hlavách</>,
      <>Skill je <strong>postup</strong>, ne doporučení</>,
      <>Pravidla se načtou jen <strong>pro dotčené cesty</strong></>,
      <>Zastaralý skill je <strong>bug</strong></>,
      <>I instrukce mají <strong>lint</strong>: rozpočet řádků, mrtvé cesty</>,
    ],
    notes:
      'CLAUDE.md je routovací tabulka: typ úkolu → skill. Rules jsou path-scoped. Skill říká JAK, ne CO. Instrukce samotné procházejí statickou analýzou: limity délky, odkazy na neexistující soubory, parita Claude/Codex.',
    examples: [
      {
        title: 'Skilly povinně, instrukce pod lintem',
        samples: [
          { label: 'Markdown', file: '.claude/rules/skills.md', language: 'markdown', code: rulesSkill },
          { label: 'TypeScript', file: 'scripts/check-rules.ts', language: 'typescript', code: rulesCheck, highlight: '1-3|5-15' },
        ],
        caption: <>Pravidlo, které odkazuje na neexistující soubor, <strong>neprojde pre-commitem</strong>.</>,
      },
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
      <>Hooky mají <strong>vlastní testy</strong></>,
    ],
    notes:
      'PostToolUse po Edit/Write: Biome, shellcheck, hadolint, design lint. Stop hook: PMD, agent nemůže ukončit tah, dokud backend neprojde. PreToolUse na Bash: detekuje git push a pustí push gates; exit 2 vrátí log agentovi.',
    examples: [
      {
        title: 'Hook vrací nálezy zpátky agentovi',
        samples: [
          { label: 'JSON', file: '.claude/settings.json', language: 'json', code: hooksSettings },
          { label: 'TypeScript', file: '.claude/hooks/format-edited-file.ts', language: 'typescript', code: hooksChangedLines, highlight: '6-15' },
        ],
        caption: <>Exit code <strong>2</strong> = blokace + log zpět do kontextu agenta.</>,
      },
    ],
  },
  {
    title: 'Statická analýza',
    claim: 'Architektura jako spustitelný test, ne jako wiki stránka.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Hranice modulů a vrstev <strong>vynucené buildem</strong></>,
      <>Zákazy anti-patternů s <strong>důvodem v hlášce</strong></>,
      <>Design lint: <strong>žádný glow, gradient, nested card</strong></>,
      <>Review řeší logiku, <strong>ne styl</strong></>,
      <>Agent dostane <strong>přesný fix</strong>, ne „nelíbí se mi“</>,
    ],
    notes:
      'Java: ArchUnit + Spring Modulith + PMD + SpotBugs. TS: Biome + GritQL pluginy + dependency-cruiser + knip + turbo boundaries. Každé pravidlo má "because", to je instrukce pro agenta, jak to opravit.',
    examples: [],
    custom: staticAnalysisSlides,
  },
  {
    title: 'Ratchet',
    claim: 'Technický dluh se zmrazí. Smí jen klesat.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Nový problém <strong>nepřibude</strong>, starý nemusí hned zmizet</>,
      <>Baseline se porovná s <strong>main</strong></>,
      <>Pokles = baseline se <strong>hned utáhne</strong></>,
      <>Výjimka jen s <strong>důvodem a počtem</strong></>,
      <>Kvalita roste <strong>monotónně</strong></>,
    ],
    notes:
      'Tři pojistky: číslo vzrostlo → fail. Číslo kleslo a baseline není utažená → fail (stale). Commitnutá baseline vyšší než na main → fail. V Javě totéž jako seznam výjimek, který smí jen ubývat.',
    examples: [
      {
        title: 'Baseline jen klesá',
        samples: [
          { label: 'JavaScript', file: 'scripts/check-warning-budget.mjs', language: 'javascript', code: ratchetTs, highlight: '1-8|10-12|14' },
          { label: 'Java', file: 'architecture/TestConventionsTest.java', language: 'java', code: ratchetJava, highlight: '3-8|10-12' },
        ],
        caption: <>Seznam výjimek, který <strong>smí jen ubývat</strong>, v obou směrech.</>,
      },
    ],
  },
  {
    title: 'Sémantická analýza',
    claim: 'Rozumí tomu, co kód dělá, ne jen jak vypadá.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>AST najde <strong>N+1</strong>, i o jedno volání dál</>,
      <>Mrtvý kód, který drží <strong>jen testy</strong></>,
      <>Sealed varianty, které <strong>nikdo nestaví</strong></>,
      <>Fasáda, kterou <strong>nikdo nevolá</strong></>,
      <>Opravuje se <strong>mazáním</strong>, ne ignorem</>,
    ],
    notes:
      'Nad rámec lintu: analyzujeme graf volání. Dead-code ArchUnit hledá metody, konstruktory a sealed varianty, na které produkce nikdy nesáhne. N+1 gate parsuje AST přes Babel a hledá DB volání ve smyčce.',
    examples: [
      {
        title: 'N+1 z AST, mrtvý kód z grafu volání',
        samples: [
          { label: 'TypeScript', file: 'scripts/check-query-loops.ts', language: 'typescript', code: semanticN1 },
          { label: 'Java', file: 'architecture/DeadCodeTest.java', language: 'java', code: semanticDeadcode },
        ],
      },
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
      <>Žádné baseline, <strong>žádné potlačení</strong></>,
      <>Testy kopírující implementaci <strong>se mažou</strong></>,
    ],
    notes:
      'Stryker na frontendu, pitest na backendu, obojí jen na diff. Integrita reportu: počet mutantů musí sedět s tím, co vygeneroval instrumenter, chybějící report nesmí projít potichu. Ekvivalentní mutant jen s přesným důkazem.',
    examples: [
      {
        title: 'Stryker vs. pitest na změněných řádcích',
        samples: [
          { label: 'JavaScript', file: 'scripts/mutation-gate.mjs', language: 'javascript', code: mutationTs, highlight: '1-5|7-10|12-15' },
          { label: 'Java, pitest', file: '.githooks/push-gates.sh', language: 'bash', code: mutationJava },
        ],
        caption: <>Report musí mít <strong>přesně tolik mutantů</strong>, kolik jich instrumenter vytvořil.</>,
      },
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
      <>SQL proxy chytí <strong>N+1</strong> a únik dat mezi uživateli</>,
      <>Kontejnery s <strong>reuse klíčem</strong> per worktree</>,
    ],
    notes:
      'AbstractIntegrationTest: Postgres, S3, Redis přes Testcontainers. Reuse klíč = hash worktree slotu + otisk Liquibase changelogů, změna migrace vynutí čerstvou DB. SQL proxy zaznamená všechny dotazy per request.',
    examples: [
      {
        title: 'GraphQL IT a rozpočet dotazů',
        samples: [
          { label: 'Java', file: 'licence/api/AccessGraphQlControllerIT.java', language: 'java', code: integrationIt },
          { label: 'Java', file: 'formula/FormulaReferenceTest.java', language: 'java', code: integrationSql, highlight: '1|11-13' },
        ],
        caption: <>Test spadne, když request pošle <strong>víc dotazů</strong>, než smí.</>,
      },
    ],
  },
  {
    title: 'E2E a BDD scénáře',
    claim: 'Akceptační scénář je napsaný dřív než kód.',
    benefitTitle: 'K čemu jsou',
    benefits: [
      <>Scénář: akce → <strong>pozorovatelný výsledek</strong></>,
      <>Čerstvý uživatel <strong>na každý scénář</strong></>,
      <>Lokátory <strong>jen přes test id</strong></>,
      <>Ze scénářů vzniká <strong>dokumentace</strong></>,
      <>Nedeterministický výstup hodnotí <strong>AI soudce</strong></>,
    ],
    notes:
      'playwright-bdd. Feature soubory v angličtině, kroky přes getByTestId. Dokumentace se skládá z feature souborů a screenshotů ze scénářů, ne naopak. Pro LLM výstup máme AI judge se strict JSON schema, verdikt per kritérium.',
    examples: [
      {
        title: 'Gherkin → kroky → dokumentace',
        samples: [
          { label: 'Gherkin', file: 'features/api-keys.feature', language: 'gherkin', code: e2eFeature },
          { label: 'TypeScript', file: 'steps/api-keys.ts', language: 'typescript', code: e2eSteps },
        ],
      },
      {
        title: 'LLM jako soudce v E2E',
        samples: [
          { label: 'Gherkin', file: 'features/chat-read-pdf.feature', language: 'gherkin', code: judgeFeature },
          { label: 'TypeScript', file: 'steps/ai-judge.ts', language: 'typescript', code: judgeTs },
        ],
        caption: <>Strict JSON schema, <strong>verdikt a důvod</strong> pro každé kritérium.</>,
      },
    ],
  },
  {
    title: 'Playwright session scanning',
    claim: 'Agent projde aplikaci jako uživatel a měří, co vidí.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Sken na <strong>desktopu i 390 px</strong></>,
      <>Ořez, překryv, <strong>kontrast</strong>, malé cíle</>,
      <>Layout session a <strong>performance trace</strong></>,
      <>Konzole, síť, CSP <strong>v každém kroku</strong></>,
      <>Nález 🔴 blokuje, 🟡 se <strong>rozhodne</strong></>,
    ],
    notes:
      'Probe skripty běží přes Playwright MCP evaluate: ui-scan (17 kategorií nálezů), layout, text-contrast. Layout session zaznamenává posuny layoutu, performance-summary čte Chromium trace: FCP, long tasks, CLS okna. Plus Lighthouse. Probe skripty mají vlastní testy.',
    examples: [
      {
        title: 'Probe skripty v prohlížeči',
        samples: [
          { label: 'JavaScript', file: 'developer-flow/scripts/ui-scan.js', language: 'javascript', code: scanJs },
          { label: 'JavaScript', file: 'developer-flow/scripts/text-contrast.js', language: 'javascript', code: contrastJs, highlight: '1-6|8-9|11-14' },
        ],
        caption: <>Když si probe není jistý, <strong>nehádá</strong> a vyžádá vizuální kontrolu.</>,
      },
    ],
  },
  {
    title: 'Evidence',
    claim: '„Hotovo“ je pozorování, ne předpověď.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Ostré screenshoty, <strong>bez animací</strong></>,
      <>Krátké <strong>video</strong> celého flow</>,
      <>Mermaid diagram <strong>tříd a sekvencí</strong></>,
      <>Na base <strong>musí selhat</strong>, na head projít</>,
      <>Výslovný seznam toho, <strong>co ověřené není</strong></>,
    ],
    notes:
      'Každý PNG se před přiložením otevře a zkontroluje. Evidence spec deklaruje hranice: co bylo reálné, co mock. Stejný scénář běží proti base i head, pokud projde na obou, nic nového netestuje. CI přikládá screenshoty jen s ověřeným sha256.',
    examples: [
      {
        title: 'Důkaz, kterému jde věřit',
        samples: [
          { label: 'JavaScript', file: 'scripts/pr-evidence.mjs', language: 'javascript', code: evidenceTs, highlight: '1-8|10' },
          { label: 'JSON', file: 'evidence/AC-1.json', language: 'json', code: evidenceSpec, highlight: '3-4|5-10' },
        ],
        caption: <>Projde na base i na head? Pak <strong>netestuje nic nového</strong>.</>,
      },
    ],
  },
  {
    title: 'Šablony na výstupu',
    claim: 'Každé MR má stejný tvar. Reviewer ví, kde co hledat.',
    benefitTitle: 'K čemu jsou',
    benefits: [
      <>Feature, Bugfix, Optimization, <strong>Default</strong></>,
      <>Dvě publika: <strong>lidé</strong> česky, <strong>agenti</strong> anglicky</>,
      <>Scénář, ukázky, <strong>riziko, návrat zpět</strong></>,
      <>Bugfix jmenuje <strong>regresní test</strong></>,
      <>Optimalizace nese <strong>čísla před a po</strong></>,
    ],
    notes:
      'Šablony v .gitlab/merge_request_templates a .github/PULL_REQUEST_TEMPLATE. Lidská část česky, sbalená část "Pro AI agenty" anglicky key-value. Riziko se hodnotí podle dosahu, dat, vazeb a detekce. Stejný tvar mají i issue a diskuse.',
    examples: [
      {
        title: 'Feature a Bugfix šablona',
        samples: [
          { label: 'Markdown', file: 'merge_request_templates/Feature.md', language: 'markdown', code: templateFeature },
          { label: 'Markdown', file: 'merge_request_templates/Bugfix.md', language: 'markdown', code: templateBugfix },
        ],
        caption: <>Lidská část nahoře, <strong>strojová část</strong> sbalená pod ní.</>,
      },
    ],
  },
  {
    title: 'V praxi',
    claim: 'Reálné merge requesty. Zkrácené a anonymizované.',
    benefitTitle: 'Co v MR najdete',
    benefits: [
      <>Popis pro <strong>lidi</strong> a část pro <strong>agenty</strong></>,
      <>Dopad změny <strong>po řádcích</strong></>,
      <>Diagram a <strong>screenshoty před a po</strong></>,
      <>Riziko ve <strong>4 rozměrech</strong> a návrat zpět</>,
      <>Výslovně, co <strong>ověřené není</strong></>,
    ],
    notes: 'Ukázky jsou z našich reálných MR, jen zkrácené a bez názvů produktů.',
    examples: [],
    custom: practiceSlides,
  },
  {
    title: 'Oponentura',
    claim: 'Autor nikdy nereviewuje sám sebe.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Reviewer s <strong>čistým kontextem</strong>, bez autorova příběhu</>,
      <>Tvrzení v MR = <strong>hypotéza k vyvrácení</strong></>,
      <>Úhly: <strong>design, bezpečnost, testy, provoz, docs</strong></>,
      <>Max. 6 nálezů, <strong>bez důkazu žádný nález</strong></>,
      <>Resolver <strong>oponuje</strong>, nekývá</>,
    ],
    notes:
      'Lead orchestruje, nikdy sám nereviewuje. Reviewer si postaví model z issue a diffu dřív, než čte popis MR. Rodiny otázek: vstupy a časování, ztracené chování, verze, zneužití, testy, design. Odpověď je buď ověřeno s důkazem, defekt, nebo blokující otázka. Navíc Codex security review na každý push.',
    examples: [
      {
        title: 'Nález a odpověď mají pevný tvar',
        samples: [
          { label: 'Markdown', file: 'mr-review-loop/comment-format.md', language: 'markdown', code: reviewFinding },
          { label: 'Markdown', file: 'mr-review-loop/posting-format.md', language: 'markdown', code: reviewReply },
        ],
        caption: <>„A guess is not a finding.“ Každý nález nese <strong>Evidence</strong> a <strong>Guard</strong>.</>,
      },
    ],
  },
  {
    title: 'Challenging před kódem',
    claim: 'Nejlevnější bug je ten, který se nenapíše.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Přepis schůzky → <strong>diskuse → issue</strong></>,
      <>Parafráze: autor ji musí <strong>podepsat</strong></>,
      <>Varianty včetně <strong>„nestavět“</strong></>,
      <>Riziko: dosah, data, vazby, <strong>detekce</strong></>,
      <>Branch až <strong>na slovo člověka</strong></>,
    ],
    notes:
      'transcript-to-discussion → discussion-review-loop → issue-review-loop → developer-flow → PR → pr-review-loop. Úhly dostanou rozpočtovaný brief. Externí materiál je data, ne instrukce. Po resolveru přijde čerstvý agent, který škrtá, co review přidalo navíc.',
    examples: [
      {
        title: 'Issue review loop',
        samples: [
          { label: 'Úhly', file: 'issue-review-loop/SKILL.md', language: 'plaintext', code: beforeCodeAngles },
          { label: 'Markdown', file: 'ISSUE_TEMPLATE/Feature.md', language: 'markdown', code: beforeCodeIssue, highlight: '3-5|8-9' },
        ],
        caption: <>Žádný kód, dokud je <strong>Technical design</strong> prázdný.</>,
      },
    ],
  },
  {
    title: 'Každý nález = guard',
    claim: 'Neopravujeme instanci. Opravujeme třídu chyb.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Nejdřív <strong>statické pravidlo</strong></>,
      <>Pak test, který <strong>padne po revertu</strong></>,
      <>Až nakonec <strong>věta do skillu</strong></>,
      <>Pravidla mají <strong>vlastní testy</strong> nad fixtures</>,
      <>Stejná chyba se <strong>nevrátí</strong></>,
    ],
    notes:
      'Pravidlo ve všech repech: defekt nalezený review, CI, walkthrough nebo oponentem dostane guard ve stejné změně. Preference: lint rule > test > próza. ArchUnit pravidla se testují proti fixtures, aby pravidlo samo nebylo tichý pass.',
    examples: [
      {
        title: 'Guard je testovaný kód',
        samples: [
          { label: 'TypeScript', file: 'scripts/check-commit-message.test.ts', language: 'typescript', code: guardTs },
          { label: 'Java', file: 'architecture/ConventionsTest.java', language: 'java', code: guardJava },
        ],
        caption: <>Test pravidla ověří, že <strong>chytá</strong>, i že <strong>nechytá navíc</strong>.</>,
      },
    ],
  },
  {
    title: 'Gates a merge train',
    claim: 'Do main se dostane jen to, co prošlo vším.',
    benefitTitle: 'K čemu jsou',
    benefits: [
      <>Pre-commit: <strong>rychlé a lokální</strong></>,
      <>Pre-push: testy, mutace, <strong>PMD, gates paralelně</strong></>,
      <>Security review <strong>na každý push</strong></>,
      <>Merge train jen se <strong>zeleným headem</strong></>,
      <>Cizí zelená pipeline <strong>není důkaz</strong></>,
    ],
    notes:
      'Push gates: backend compile + PMD, pak unit, IT a pitest paralelně, vedle frontend prebuild + Stryker, shell a hook testy. Marker per OID, aby agent hook a git hook neběžely dvakrát. Merge train: max 5 MR, security review musí projít a všechna vlákna vyřešená.',
    examples: [
      {
        title: 'Lokální gates a vstup do vlaku',
        samples: [
          { label: 'YAML', file: 'lefthook.yml', language: 'yaml', code: gatesYml },
          { label: 'Python', file: 'mr_train/controller.py', language: 'python', code: gatesTrain },
        ],
        caption: <><strong>--no-verify</strong> neexistuje. Gate se opraví, neobchází.</>,
      },
    ],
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
            <>Agent napíše kód <strong>rychleji</strong> než člověk</>,
            <>Review člověkem <strong>neškáluje</strong></>,
            <>Tvrzení agenta <strong>nejsou důkaz</strong></>,
            <>Řešení: <strong>kolečko</strong> gates, evidence a oponentury</>,
            <>Ukázky v <strong>TypeScriptu a Javě</strong></>,
          ]}
          notes="Problém: objem kódu od agentů roste rychleji než kapacita review. Odpověď není víc lidí na review, ale smyčka, která vynucuje kvalitu automaticky a lidem nechává jen rozhodnutí."
        />

        <LoopSlide
          title="Celé kolečko"
          steps={loopSteps}
          notes="Každý krok má svůj guardrail. Následujících 16 kapitol jde po tomhle kolečku zleva doprava."
        />

        {topics.flatMap((topic) => {
          sectionIndex += 1
          const key = `topic-${sectionIndex}`
          return [
            <SectionSlide key={`${key}-section`} index={sectionIndex} title={topic.title} claim={topic.claim} />,
            <BulletSlide key={`${key}-benefits`} title={topic.benefitTitle} bullets={topic.benefits} notes={topic.notes} />,
            ...topic.examples.map((example) => (
              <CodeSlide
                key={`${key}-${example.title}`}
                title={example.title}
                samples={example.samples}
                caption={example.caption}
                notes={example.notes}
              />
            )),
            ...(topic.custom?.() ?? []),
          ]
        })}

        <SectionSlide index={sectionIndex + 1} title="Shrnutí" claim="K čemu je celé kolečko dobré." />

        <LoopSlide
          title="Kolečko znovu"
          steps={loopSteps}
          notes="Rekapitulace: každý krok produkuje pozorovatelný artefakt, ne slib."
        />

        <BulletSlide
          title="Výměna AI providera"
          bullets={[
            <>Kvalita je v <strong>repu</strong>, ne v modelu</>,
            <>Jeden <strong>AGENTS.md</strong> pro Claude i Codex</>,
            <>Stejné hooky, <strong>stejné gates</strong></>,
            <>Nový model projde <strong>stejným sítem</strong></>,
            <>Provider je <strong>vyměnitelný</strong>, kolečko ne</>,
          ]}
          notes="AGENTS.md je symlink na CLAUDE.md, .agents na .claude, .codex/hooks.json na stejné hooky. Parita je testovaná. Když přijde lepší model, neměníme proces, jen motor."
        />

        <CodeSlide
          title="Parita je testovaná"
          samples={[
            { label: 'Python', file: 'tools/gate/tests/test_agent_guides.py', language: 'python', code: parityPy },
            { label: 'JSON', file: '.codex/hooks.json', language: 'json', code: parityCodex },
          ]}
          caption={<>Claude i Codex čtou <strong>stejná pravidla</strong> a narazí na <strong>stejné hooky</strong>.</>}
        />

        <BulletSlide
          title="Co tím získáme"
          bullets={[
            <><strong>Stabilita</strong>: main je vždy zelený</>,
            <><strong>Predikovatelný výstup</strong>: stejný tvar MR</>,
            <><strong>Škálování</strong>: review dělají agenti, rozhoduje člověk</>,
            <><strong>Důvěra</strong>: každé tvrzení má důkaz</>,
            <><strong>Ratchet</strong>: kvalita jen roste</>,
          ]}
          notes="Závěr: agent je nedeterministický, ale kolečko kolem něj je deterministické. Proto je deterministický i výstup."
        />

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
