import type { Topic } from './slides'

export const practiceTopics: Topic[] = [
  {
    title: 'Evidence změny',
    audienceQuestions: [
      'Přikládáte k MR screenshoty, video nebo jinou evidenci?',
      'Co vám jako reviewerovi nejvíc pomáhá pochopit změnu v aplikaci?',
      'Když jsou v MR jen screenshoty výsledku, jak reviewer pozná, že opravdu vznikly na poslední revizi?',
    ],
    what: 'Záznam toho, jak změna funguje v běžící aplikaci.',
    purpose: 'Dává reviewerovi podklady k ověření výsledku.',
    why: 'Popis změny sám neukáže rozdíl, který uživatel uvidí.',
    impact: 'Výsledek jde porovnat před a po a přiřadit ke konkrétní revizi.',
    example: 'E2E scénář zachytí nastavení notifikací před změnou a po ní.',
    notes: [
      'Screenshoty z MR pořídil scénář pro dokumentaci s vypnutými animacemi.',
      'V popisu MR uvádíme, ke které revizi snímky patří.',
    ],
  },
  {
    title: 'Šablona merge requestu',
    audienceQuestions: [
      'Kdo má v týmu vlastní šablonu pro merge requesty?',
      'Kterou část šablony u vás lidi opravdu čtou?',
      'Pokud šablona neříká, co se skutečně ověřilo, kde reviewer zjistí, že kritický scénář nikdo nespustil?',
    ],
    what: 'Pevná struktura pro popis změny a stav jejího ověření.',
    purpose: 'Reviewer najde dopad změny, scénář, podklady k ověření, rizika i postup, jak změnu vrátit.',
    why: 'Člověk i agent hledají stejné podklady pokaždé na stejném místě.',
    impact: 'Reviewer může rovnou zkusit popsaný scénář.',
    example: 'Bugfix uvádí regresní test, optimalizace čísla před a po.',
    notes: [
      'Nahoře je český popis pro lidi, pod ním technické detaily v angličtině pro agenty.',
      'Varianty šablony jsou Feature, Bugfix, Optimization a Default.',
      'U rizik uvádíme, koho změna zasáhne, kterých dat a služeb se dotkne a jak problém poznáme.',
    ],
  },
]
