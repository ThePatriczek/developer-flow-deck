import type { Topic } from './slides'

export const practiceTopics: Topic[] = [
  {
    title: 'Evidence změny',
    what: 'Záznam toho, jak změna funguje v běžící aplikaci.',
    purpose: 'Dává reviewerovi podklady k ověření výsledku.',
    why: 'Popis změny sám neukáže rozdíl, který uživatel uvidí.',
    impact: 'Výsledek jde porovnat před a po a přiřadit ke konkrétní revizi.',
    example: (
      <>
        Nastavení notifikací zachycené z E2E scénáře.
        <span className="example-shots">
          <span className="example-shot">Před<img src="./evidence/before.png" alt="Nastavení notifikací před změnou" /></span>
          <span className="example-shot">Po<img src="./evidence/after.png" alt="Nastavení notifikací po změně" /></span>
        </span>
      </>
    ),
    notes: 'Reálné screenshoty z MR, pořízené dokumentačním scénářem bez animací. Popis MR přiřazuje snímky ke konkrétní revizi.',
  },
  {
    title: 'Šablona merge requestu',
    what: 'Pevná struktura pro popis změny a stav jejího ověření.',
    purpose: 'Zpřístupní dopad, scénář, důkazy, riziko a postup návratu.',
    why: 'Člověk i agent hledají stejné podklady pokaždé na stejném místě.',
    impact: 'Review může začít ověřováním konkrétních tvrzení.',
    example: 'Bugfix uvádí regresní test, optimalizace čísla před a po.',
    notes: 'Nahoře je český popis pro lidi, pod ním technické detaily v angličtině pro agenty. Varianty šablony jsou Feature, Bugfix, Optimization a Default. Riziko popisuje dosah, data, vazby a detekci.',
  },
]
