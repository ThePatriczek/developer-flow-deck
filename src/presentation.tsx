import { Deck, Slide } from '@revealjs/react'
import RevealNotes from 'reveal.js/plugin/notes'
import { LoopWheelSlide, type WheelStep } from './loop-wheel'
import { BulletSlide, TitleSlide, TopicSlide } from './slides'
import { topicsByPhase } from './topics'

const loopSteps = [
  { name: 'Zadání', tools: ['diskuse a parafráze', 'issue review loop', 'šablona issue'] },
  { name: 'Pravidla', tools: ['CLAUDE.md = AGENTS.md', 'skilly, path rules', 'check-rules'] },
  { name: 'Kód', tools: ['hook po každé editaci', 'Biome, GritQL, PMD', 'shellcheck, hadolint'] },
  { name: 'Analýza', tools: ['depcruise, knip, jscpd', 'ArchUnit, Modulith', 'SpotBugs, Codex Security'] },
  { name: 'Testy', tools: ['Stryker, pitest', 'Testcontainers IT', 'Playwright BDD, judge'] },
  { name: 'Evidence', tools: ['ui-scan, kontrast', 'screenshoty, video', 'performance trace'] },
  { name: 'Oponentura', tools: ['review agent', 'Codex Security', 'guard za nález'] },
  { name: 'Merge', tools: ['pre-commit, pre-push', 'push gates', 'šablona MR'] },
] satisfies (WheelStep & { name: keyof typeof topicsByPhase })[]

const loopFeedback = [
  { from: 6, to: 1, label: 'nález = nový guard', labelOffset: { x: -40, y: -34 } },
  { from: 4, to: 2, label: 'fail = zpět do kódu', labelOffset: { x: -105, y: -16 } },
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
            <>Stejné problémy v <strong>JS/TS a Javě</strong> vedle sebe</>,
            <>Žádný kód. <strong>Kdo ho dnes ještě čte?</strong></>,
          ]}
          notes="Po přehledu loopu následují jeho fáze a konkrétní nástroje v pořadí, v jakém se používají."
        />

        <LoopWheelSlide
          title="Developer flow"
          steps={loopSteps}
          feedback={loopFeedback}
          notes="Loop jde po směru hodinových ručiček od zadání po merge a merge otevírá další zadání. Dvě zpětné smyčky: fail v testech nebo analýze vrací práci do kódu a každý nález z oponentury se mění v nové pravidlo, takže další průchod je přísnější. Následující kapitoly jdou po tomhle loopu."
        />

        {loopSteps.flatMap((step, index) => [
          <LoopWheelSlide
            key={step.name}
            title={`Developer flow · ${step.name}`}
            steps={loopSteps}
            feedback={loopFeedback}
            activeStep={index}
          />,
          ...topicsByPhase[step.name].map((topic) => <TopicSlide key={topic.title} {...topic} />),
        ])}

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
