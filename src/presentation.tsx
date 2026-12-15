import { Deck, Slide } from '@revealjs/react'
import RevealNotes from 'reveal.js/plugin/notes'
import { LoopWheelSlide, type WheelStep } from './loop-wheel'
import { BulletSlide, SpeakerNotes, TitleSlide, ToolMapSlide, TopicSlide } from './slides'
import { topicsByPhase } from './topics'

const loopSteps = [
  { name: 'Zadání', tools: ['diskuse a parafráze', 'review zadání', 'šablona issue'] },
  { name: 'Pravidla', tools: ['CLAUDE.md = AGENTS.md', 'skilly a pravidla pro cesty', 'check-rules'] },
  { name: 'Kód', tools: ['hook po každé editaci', 'Biome, GritQL, PMD', 'shellcheck, hadolint'] },
  { name: 'Analýza', tools: ['depcruise, Knip, jscpd', 'ArchUnit, Modulith', 'SpotBugs, Codex Security'] },
  { name: 'Testy', tools: ['Stryker, pitest', 'Testcontainers IT', 'Playwright BDD, AI judge'] },
  { name: 'Evidence', tools: ['ui-scan, kontrast', 'screenshoty, video', 'performance trace'] },
  { name: 'Oponentura', tools: ['review agent', 'Codex Security', 'z nálezu vzniká kontrola'] },
  { name: 'Merge', tools: ['pre-commit, pre-push', 'povinné kontroly', 'šablona MR'] },
] satisfies (WheelStep & { name: keyof typeof topicsByPhase })[]

const loopFeedback = [
  { from: 6, to: 1, label: 'z nálezu vzniká pravidlo', labelOffset: { x: -40, y: -34 } },
  { from: 4, to: 2, label: 'po chybě zpět do kódu', labelOffset: { x: -105, y: -16 } },
]

export function Presentation() {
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
          showNotes: false,
          transition: 'slide',
          backgroundTransition: 'fade',
        }}
        plugins={[RevealNotes]}
      >
        <TitleSlide
          title={<>Developer<span className="title-accent">[flow]</span></>}
          tagline="Nevěřte agentům ani token..."
          notes={['Jak u nás vzniká kód s AI agenty.', 'Proč můžeme výsledku věřit.']}
          audienceQuestions={[
            'Kdo z vás už má v týmu nastavený proces pro práci s AI agenty?',
            'Jak u vás vypadá cesta od zadání po merge, když na změně pracuje agent?',
            'Který krok vašeho procesu nejvíc závisí na tom, že si na něj někdo vzpomene?',
          ]}
        />

        <BulletSlide
          title="O čem to bude"
          bullets={[
            <>Práce s agentem od <strong>zadání po merge</strong></>,
            <>Analýza <strong>statická, sémantická, integrační</strong></>,
            <>Jak při <strong>review</strong> ověřujeme, co agent tvrdí</>,
            <>Stejné problémy v <strong>JS/TS a Javě</strong> vedle sebe</>,
            <>Žádný kód. <strong>Kdo ho dnes ještě čte?</strong></>,
          ]}
          notes={['Nejdřív ukázat celý loop.', 'Pak projít jeho fáze a nástroje v pořadí, v jakém se používají.']}
        />

        <LoopWheelSlide
          title="Developer flow"
          steps={loopSteps}
          feedback={loopFeedback}
          notes={[
            'Projít loop po směru hodinových ručiček od zadání po merge. Merge otevírá další zadání.',
            'Neúspěšný test nebo analýza vrací práci do kódu.',
            'Nález z oponentury se mění v pravidlo pro další průchod.',
          ]}
        />

        {loopSteps.flatMap((step, index) => [
          <LoopWheelSlide
            key={step.name}
            title={`Developer flow (${step.name})`}
            steps={loopSteps}
            feedback={loopFeedback}
            activeStep={index}
          />,
          ...topicsByPhase[step.name].map((topic) => <TopicSlide key={topic.title} {...topic} />),
        ])}

        <BulletSlide
          title="Co tím získáme"
          bullets={[
            <>Do hlavní větve pouštíme změny až po <strong>povinných kontrolách</strong>.</>,
            <>V každém MR najdeme podklady na <strong>stejném místě</strong>.</>,
            <>Tvrzení v MR ověřujeme <strong>testem nebo záznamem z běhu</strong>.</>,
            <>Tým má <strong>pravidla a kontroly v repozitáři</strong>.</>,
            <>Když vyměníme model, <strong>postup zůstává stejný</strong>.</>,
          ]}
          notes={[
            'Agent může pokaždé navrhnout jinou změnu. Každá projde stejnými kontrolami.',
            'AGENTS.md odkazuje na CLAUDE.md. Codex a Claude používají stejné hooky a jejich shoda se testuje.',
            'Při výměně modelu stačí zachovat postup a kontroly.',
          ]}
        />

        <ToolMapSlide
          title="Všechny nástroje"
          rows={[
            { area: 'Instrukce a hooky', shared: 'CLAUDE.md / AGENTS.md, skilly, check-rules, pre-commit, pre-push' },
            { area: 'Lint a kvalita', typescript: 'Biome', java: 'PMD' },
            { area: 'Vlastní pravidla', typescript: 'GritQL, TypeScript AST skripty', java: 'PMD XPath' },
            { area: 'Cesty a názvy', typescript: 'Biome', java: 'ArchUnit NamingArchTest' },
            { area: 'Vrstvy', typescript: 'dependency-cruiser', java: 'ArchUnit' },
            { area: 'Moduly a balíčky', typescript: 'Turborepo', java: 'Spring Modulith' },
            { area: 'Mrtvý kód', typescript: 'Knip', java: 'PMD, ArchUnit DeadCode' },
            { area: 'Duplicity', typescript: 'jscpd', java: 'jscpd --format java' },
            { area: 'Statická bezpečnost', typescript: 'GritQL no-unchecked-link', java: 'SpotBugs + FindSecBugs' },
            { area: 'Sémantika a oponentura', shared: 'Codex Security, review agent' },
            { area: 'Kontrakt API', shared: 'GraphQL Inspector: operace proti schématu a diff schématu' },
            { area: 'Načítání dat', typescript: 'check-changed-query-reads', java: 'SQL recorder, EXPLAIN' },
            { area: 'Mutační testy', typescript: 'Stryker', java: 'PIT (pitest)' },
            { area: 'Integrace a E2E', typescript: 'Playwright BDD, AI judge', java: 'Testcontainers' },
            { area: 'Kontrola UI', shared: 'Session scanning: layout, kontrast, performance trace' },
            { area: 'Verze závislostí', typescript: 'Syncpack, Renovate', java: 'Maven dependencyManagement, Renovate' },
            { area: 'Texty a skripty', shared: 'detect-slop, humanizer, ShellCheck, Hadolint' },
          ]}
        />

        <Slide className="slide-center title-slide">
          <div className="slide-layout">
            <p className="kicker">Díky</p>
            <h1>Just code!</h1>
            <p className="tagline">Otázky?</p>
          </div>
          <SpeakerNotes
            items={['Poděkovat a otevřít prostor na otázky.']}
            audienceQuestions={[
              'Komu tenhle způsob práce dává smysl?',
              'Kterou část byste si zkusili ve svém týmu jako první?',
              'Která chyba by vaším dnešním procesem ještě prošla a jakou kontrolu byste kvůli ní přidali?',
            ]}
          />
        </Slide>
      </Deck>
      <img className="brand-mark" src="./agrp-logo.svg" alt="AGRP[DEV]" />
    </>
  )
}
