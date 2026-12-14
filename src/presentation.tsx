import { Deck, Slide } from '@revealjs/react'
import RevealNotes from 'reveal.js/plugin/notes'
import type { ReactNode } from 'react'
import { practiceSlides } from './practice'
import { staticAnalysisSlides, toolMapSlide } from './static-analysis'
import { LoopWheelSlide, PhaseSlide } from './loop-wheel'
import { BulletSlide, CompareSlide, DiagramSlide, TitleSlide } from './slides'

const integrationFlow = `sequenceDiagram
    participant T as Integrační test
    participant A as HTTP API
    participant R as SQL recorder
    participant D as Postgres v Testcontainers
    T->>A: GraphQL request
    A->>R: dotazy
    R->>D: SQL
    R->>D: EXPLAIN
    D-->>R: plán dotazu
    R-->>T: počet dotazů a plány
    Note over T,D: víc dotazů než rozpočet nebo Seq Scan = fail`

const e2eFlow = `%%{init: {"flowchart": {"wrappingWidth": 420}}}%%
flowchart LR
    S[Scénář v Gherkinu] --> B[Běh s čerstvým uživatelem]
    B --> T[Výsledek testu]
    B --> E[Screenshoty a video do MR]
    B --> D[Dokumentace]
`

type Topic = {
  title: string
  claim: string
  phase: number
  what: string
  impact: string
  benefitTitle: string
  benefits: ReactNode[]
  notes?: string
  slides?: () => ReactNode[]
}

const topics: Topic[] = [
  {
    title: 'Pravidla a skilly',
    phase: 1,
    what: 'Instrukce uložené v repu: CLAUDE.md, pravidla pro konkrétní cesty a skilly s postupem pro každý typ úkolu.',
    impact: 'Agent začíná každý úkol se stejnými pravidly. Výsledek nezávisí na modelu ani na tom, kdo zadává.',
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
    phase: 2,
    what: 'Hooky v agentovi, které se spustí po každé editaci, před pushem a před tím, než agent řekne hotovo.',
    impact: 'Chyba se vrátí agentovi do pár sekund, ne až v CI. Loop se netočí naprázdno.',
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
    phase: 3,
    what: 'Kontrola kódu bez spuštění: lint, architektura, cesty a názvy, mrtvý kód, duplicity, bezpečnost.',
    impact: 'Strukturální chyby neprojdou do testů ani do review. Review pak řeší jen logiku.',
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
    phase: 3,
    what: 'Analýza, která čte záměr změny: Codex Security v pipelině a review agent ze skillu, který změně oponuje.',
    impact: 'Najde logické a bezpečnostní chyby, které žádné pravidlo neumí popsat dopředu.',
    claim: 'Pravidla hlídají tvar kódu, sémantika jeho smysl.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Chyby, které <strong>nejdou napsat jako pravidlo</strong></>,
      <>Codex Security <strong>v pipelině</strong></>,
      <>Review agent změně <strong>oponuje</strong></>,
      <>Nález bez důkazu <strong>neplatí</strong></>,
      <>Opakovaný nález → <strong>ArchUnit nebo PMD</strong></>,
    ],
    notes:
      'Statická analýza vidí strukturu: importy, názvy, volání. Co kód znamená, posuzuje až model. Zatím máme dvě věci: Codex Security v MR pipelině a review agenta ze skillu, který s čistým kontextem oponuje změně. Co se opakuje, převádíme zpátky do deterministického pravidla.',
    slides: () => [
      <CompareSlide
        key="semantic-compare"
        title="Model čte, co kód dělá"
        left={{
          stack: 'Pipeline',
          tool: 'Codex Security',
          points: [
            <>Bezpečnostní review <strong>každého MR</strong></>,
            <>Zranitelnosti <strong>v kontextu změny</strong></>,
            <>Zatím jediná sémantika <strong>v CI</strong></>,
          ],
        }}
        right={{
          stack: 'Skill',
          tool: 'Review agent',
          points: [
            <><strong>Čistý kontext</strong>, nezná autora</>,
            <>Tvrzení v MR <strong>vyvrací</strong></>,
            <>Nález = řádek nebo <strong>padající test</strong></>,
          ],
        }}
        caption={<>Co model najde dvakrát, dostane <strong>pravidlo</strong>.</>}
        notes="Codex Security běží v MR pipelině a dívá se na změnu jako útočník. Review agent je definovaný skillem: nejdřív si postaví model z issue a diffu, pak hledá, kde změna neplatí. Detail formátu nálezů je v kapitole Oponentura."
      />,
    ],
  },
  {
    title: 'Integrační analýza',
    phase: 3,
    what: 'Backend testy proti reálné databázi přes HTTP, s nahráním každého SQL dotazu a jeho plánu.',
    impact: 'N+1, chybějící index a zápis při čtení se chytí v testech, ne v produkci.',
    claim: 'Reálná databáze, reálné SQL, měřené dotazy.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Testcontainers místo <strong>mocků persistence</strong></>,
      <>Mockují se jen <strong>cizí systémy</strong></>,
      <>Každý controller má <strong>IT přes HTTP</strong></>,
      <>Každý dotaz z IT projde <strong>EXPLAIN</strong></>,
    ],
    notes:
      'AbstractIntegrationTest: Postgres, S3, Redis přes Testcontainers. Reuse klíč = hash worktree slotu + otisk Liquibase changelogů, změna migrace vynutí čerstvou DB. SQL recorder zaznamená všechny dotazy per request a jejich plány.',
    slides: () => [
      <DiagramSlide
        key="integration-diagram"
        title="Dotazy pod dohledem"
        definition={integrationFlow}
        caption={<>Rozpočet dotazů hlídá <strong>N+1</strong>, plán dotazu <strong>chybějící index</strong>.</>}
        notes="Anotace MaxQueries na testu určuje rozpočet. SQL recorder je jOOQ ExecuteListener: zaznamená každý dotaz, jeho volajícího, modul a transakci, a SELECT, UPDATE a DELETE pustí přes EXPLAIN. Databáze je reálný Postgres v Testcontainers."
      />,
      <BulletSlide
        key="integration-sql-rules"
        title="Pravidla nad nahraným SQL"
        bullets={[
          <>Seq Scan na filtrovaném dotazu = <strong>chybí index</strong></>,
          <>Pole pod seznamem: <strong>N+1 má limit</strong></>,
          <>GET a GraphQL query <strong>nesmí zapisovat</strong></>,
          <>Žádné HTTP volání <strong>uvnitř transakce</strong></>,
          <>Zápis do <strong>jednoho modulu</strong>, krátké transakce</>,
        ]}
        notes="SqlRulesCheck běží nad záznamem celé integrační sady. Sequential scany jsou v testovací DB vypnuté, takže Seq Scan v plánu znamená, že index opravdu chybí. Každé pravidlo má vlastní test nad fixture záznamem."
      />,
    ],
  },
  {
    title: 'Testy, které umí selhat',
    phase: 4,
    what: 'Mutační testy: nástroj záměrně rozbije změněný kód a test musí spadnout.',
    impact: 'Zelené testy znamenají, že by chybu opravdu chytily. Bez toho je coverage jen číslo.',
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
    title: 'E2E a session scanning',
    phase: 4,
    what: 'Scénáře v prohlížeči a měření toho, co uživatel opravdu vidí: layout, kontrast, výkon.',
    impact: 'Hotovo se ověří v běžící aplikaci. Ze stejného běhu vzniká evidence i dokumentace.',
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
      <DiagramSlide
        key="e2e-diagram"
        title="Jeden scénář, tři výstupy"
        definition={e2eFlow}
        caption={<>Stejný scénář je test, <strong>evidence</strong> i podklad <strong>dokumentace</strong>.</>}
      />,
    ],
  },
  {
    title: 'Evidence a výstup',
    phase: 5,
    what: 'Screenshoty, video a popis MR ve stejné šabloně pro lidi i pro agenty.',
    impact: 'Reviewer ověří změnu bez spouštění a ví, kde co hledat. Neověřené je napsané výslovně.',
    claim: '„Hotovo“ je pozorování, ne předpověď.',
    benefitTitle: 'K čemu je',
    benefits: [
      <>Ostré screenshoty a <strong>krátké video</strong></>,
      <>Na base <strong>musí selhat</strong>, na head projít</>,
      <>Každé MR má <strong>stejný tvar</strong></>,
      <>Lidé česky, <strong>agenti</strong> anglicky</>,
      <>Neověřené je <strong>napsané výslovně</strong></>,
    ],
    notes:
      'Šablony Feature, Bugfix, Optimization, Default. Bugfix jmenuje regresní test, optimalizace nese čísla před a po. Následuje reálné MR, zkrácené a anonymizované.',
    slides: practiceSlides,
  },
  {
    title: 'Oponentura',
    phase: 6,
    what: 'Nezávislý reviewer s čistým kontextem, nad zadáním i nad hotovým diffem.',
    impact: 'Každý nález se vrací do loopu jako nové pravidlo. Další průchod je přísnější.',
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
      <CompareSlide
        key="review-format"
        title="Nález a odpověď mají pevný tvar"
        left={{
          stack: 'Reviewer',
          tool: 'Nález',
          points: [
            <>Problém a <strong>kdy to rozbije</strong></>,
            <>Evidence: <strong>řádek nebo padající test</strong></>,
            <>Návrh opravy a <strong>guard</strong></>,
          ],
        }}
        right={{
          stack: 'Resolver',
          tool: 'Odpověď',
          points: [
            <>✅ Opraveno, <strong>s guardem</strong></>,
            <>↩️ Ponecháno, <strong>s důkazem</strong></>,
            <>💬 Zodpovězeno, <strong>s odkazem</strong></>,
          ],
        }}
        caption={<>„A guess is not a finding.“</>}
        notes="Příklad nálezu: retry obaluje INSERT i HTTP volání, po timeoutu se řádek vloží dvakrát. Evidence je IT, který na headu padá. Guard je ArchUnit pravidlo NO_OUTBOUND_CALLS_IN_TRANSACTIONS."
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
    title: 'Gates',
    phase: 7,
    what: 'Pre-commit, pre-push a Codex Security, které musí projít před merge.',
    impact: 'Do main se dostane jen to, co prošlo celým loopem. Obejít to nejde.',
    claim: 'Gate se opraví, neobchází.',
    benefitTitle: 'K čemu jsou',
    benefits: [
      <>Pre-commit: <strong>formát, Biome, lint instrukcí</strong></>,
      <>Pre-push: testy, mutace, <strong>PMD, gates paralelně</strong></>,
      <>Codex Security <strong>v pipelině</strong></>,
      <>Merge jen se <strong>zeleným headem</strong></>,
      <><strong>--no-verify</strong> neexistuje</>,
    ],
    notes:
      'Push gates: backend compile + PMD, pak unit, IT a pitest paralelně, vedle frontend prebuild + Stryker, shell a hook testy. Merge až po Codex Security a s vyřešenými vlákny. Cizí zelená pipeline není důkaz.',
  },
]

const loopSteps = [
  { name: 'Zadání', tools: ['diskuse a parafráze', 'issue review loop', 'šablona issue'] },
  { name: 'Pravidla', tools: ['CLAUDE.md = AGENTS.md', 'skilly, path rules', 'check-rules'] },
  { name: 'Kód', tools: ['hook po každé editaci', 'Biome, GritQL, PMD', 'shellcheck, hadolint'] },
  { name: 'Analýza', tools: ['depcruise, knip, jscpd', 'ArchUnit, Modulith', 'SpotBugs, Codex Security'] },
  { name: 'Testy', tools: ['Stryker, pitest', 'Testcontainers IT', 'Playwright BDD, judge'] },
  { name: 'Evidence', tools: ['ui-scan, kontrast', 'screenshoty, video', 'performance trace'] },
  { name: 'Oponentura', tools: ['review agent', 'Codex Security', 'guard za nález'] },
  { name: 'Merge', tools: ['pre-commit, pre-push', 'push gates', 'šablona MR'] },
]

const loopFeedback = [
  { from: 6, to: 1, label: 'nález = nový guard', labelOffset: { x: -40, y: -34 } },
  { from: 4, to: 2, label: 'fail = zpět do kódu', labelOffset: { x: -105, y: -16 } },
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
        plugins={[RevealNotes]}
      >
        <TitleSlide
          title={<>Developer<span className="title-accent">[flow]</span></>}
          tagline="Nevěřte agentům ani slovo..."
          notes="Představení: jak u nás vzniká kód s AI agenty a proč mu můžeme věřit."
        />

        <BulletSlide
          title="O čem to bude"
          bullets={[
            <>Agentní loop od <strong>zadání po merge</strong></>,
            <>Analýza <strong>statická, sémantická, integrační</strong></>,
            <><strong>Evidence a oponentura</strong> místo důvěry</>,
            <>Vždy <strong>JS/TS a Java</strong> vedle sebe</>,
            <>Žádný kód. <strong>Kdo ho dnes ještě čte?</strong></>,
          ]}
          notes="Agenda. Každá kapitola: k čemu to je, pak nástroje pro JS/TS a Javu vedle sebe. Žádné code snippety: kód dnes čte agent, my čteme pravidla, diagramy a evidenci."
        />

        <LoopWheelSlide
          title="Developer flow"
          steps={loopSteps}
          feedback={loopFeedback}
          notes="Loop jde po směru hodinových ručiček od zadání po merge a merge otevírá další zadání. Dvě zpětné smyčky: fail v testech nebo analýze vrací práci do kódu a každý nález z oponentury se mění v nové pravidlo, takže další průchod je přísnější. Následující kapitoly jdou po tomhle loopu."
        />

        {topics.flatMap((topic) => {
          sectionIndex += 1
          const key = `topic-${sectionIndex}`
          return [
            <PhaseSlide
              key={`${key}-phase`}
              index={sectionIndex}
              title={topic.title}
              steps={loopSteps.map((step) => step.name)}
              active={topic.phase}
              what={topic.what}
              impact={topic.impact}
              notes={topic.claim}
            />,
            <BulletSlide key={`${key}-benefits`} title={topic.benefitTitle} bullets={topic.benefits} notes={topic.notes} />,
            ...(topic.slides?.() ?? []),
          ]
        })}

        <BulletSlide
          title="Co tím získáme"
          bullets={[
            <><strong>Stabilita</strong>: do main jen přes gates</>,
            <><strong>Predikovatelný výstup</strong>: stejný tvar MR</>,
            <><strong>Důvěra</strong>: každé tvrzení má důkaz</>,
            <>Kvalita je v <strong>repu</strong>, ne v modelu</>,
            <>AI provider je <strong>vyměnitelný</strong>, loop ne</>,
          ]}
          notes="Agent je nedeterministický, ale loop kolem něj je deterministický, proto je předvídatelný i výstup. AGENTS.md je symlink na CLAUDE.md, Codex i Claude mají stejné hooky a parita je testovaná. Když přijde lepší model, neměníme proces, jen motor."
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
