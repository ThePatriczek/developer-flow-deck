import { CodeSlide, DocSlide, EvidenceSlide } from './slides'
import { MermaidDiagram } from './mermaid-diagram'
import { Slide } from '@revealjs/react'
import mrAiPart from './samples/mr-ai-part.md.txt?raw'

const licenceStates = `stateDiagram-v2
    direction LR
    [*] --> ACTIVE
    ACTIVE --> EXPIRED: licence neplatná
    EXPIRED --> ACTIVE: licence platná
    ACTIVE --> MISSING: 24 h bez licence
    EXPIRED --> MISSING: 24 h bez licence
    MISSING --> ACTIVE: licence znovu platná`

export function practiceSlides() {
  return [
    <DocSlide
      key="practice-description"
      title="Popis pro lidi"
      source="feat(workspace): workspace bez aktivní licence zmizí a jeho data nejsou přístupná"
      notes="Reálné MR, zkrácené a anonymizované. Lidská část česky: co a proč, co se změnilo pro uživatele s dopadem u každého řádku."
    >
      <h4>🎯 Co a proč</h4>
      <p>
        Workspace, jehož licence vypršela, zmizí uživatelům z výběru. Nic se nemaže: jakmile systém licenci znovu
        vrátí jako platnou, workspace se při příští synchronizaci vrátí.
      </p>
      <h4>👥 Co se změnilo pro uživatele</h4>
      <table>
        <thead>
          <tr>
            <th>Oblast</th>
            <th>Změna</th>
            <th>Dopad</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Výběr workspace</td>
            <td>Workspace s licencí, která vypršela, se nezobrazí.</td>
            <td>🟠 jinak</td>
          </tr>
          <tr>
            <td>API token</td>
            <td>Token takového workspace je odmítnut (401).</td>
            <td>🟠 jinak</td>
          </tr>
          <tr>
            <td>Veřejný formulář</td>
            <td>Načtení i odeslání vrací 404.</td>
            <td>🟠 jinak</td>
          </tr>
          <tr>
            <td>Prodloužená licence</td>
            <td>Workspace se vrátí sám, bez zásahu do databáze.</td>
            <td>🟢 nové</td>
          </tr>
        </tbody>
      </table>
    </DocSlide>,
    <Slide key="practice-diagram" className="diagram-slide" notes="Diagram je přímo v popisu MR, Mermaid se renderuje v GitLabu. Reviewer vidí stavový automat dřív, než otevře diff.">
      <h3>Diagram přímo v MR</h3>
      <MermaidDiagram definition={licenceStates} />
      <p className="code-caption">
        Mermaid se před publikací <strong>parsuje a renderuje</strong> stejnou verzí jako v GitLabu.
      </p>
    </Slide>,
    <EvidenceSlide
      key="practice-evidence"
      title="Evidence: před a po"
      shots={[
        { label: 'Před', src: './evidence/before.png', alt: 'Nastavení notifikací před změnou' },
        { label: 'Po', src: './evidence/after.png', alt: 'Nastavení notifikací po změně' },
      ]}
      caption={
        <>
          Snímky z <strong>dokumentačního e2e scénáře</strong>, revize uvedená v MR, bez animací.
        </>
      }
      notes="Reálné screenshoty z MR. Vznikají z E2E scénáře, ne ručním klikáním. U každého snímku je revize, ke které patří."
    />,
    <DocSlide
      key="practice-risk"
      title="Riziko a návrat zpět"
      source="stejné MR, sekce 💥 Riziko a ↩️ Návrat zpět"
      notes="Riziko se hodnotí ve čtyřech rozměrech. Celkem = nejvyšší z nich. Návrat zpět má konkrétní kroky a říká, co vyzkoušeno nebylo."
    >
      <table>
        <thead>
          <tr>
            <th>Rozměr</th>
            <th>Úroveň</th>
            <th>Dopad</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Dosah selhání</td>
            <td>🟠 střední</td>
            <td>Proti chybnému stavu stojí lhůta 24 h a pojistka proti hromadnému výpadku.</td>
          </tr>
          <tr>
            <td>Data a vnější účinky</td>
            <td>🟢 nízké</td>
            <td>Tři nové sloupce s výchozí hodnotou, nic se nemaže.</td>
          </tr>
          <tr>
            <td>Provázanost</td>
            <td>🟠 střední</td>
            <td>Flag musí existovat vypnutý ještě před merge.</td>
          </tr>
          <tr>
            <td>Odhalení chyby</td>
            <td>🟠 střední</td>
            <td>Každá změna stavu jde do logu a metriky. Alert zatím není.</td>
          </tr>
        </tbody>
      </table>
      <h4>↩️ Návrat zpět</h4>
      <ol>
        <li>Rychle: flag na DISABLED, vynucování se vypne do minuty.</li>
        <li>Úplně: revert MR, nové sloupce starší verze nečte.</li>
        <li>Návrat nasazením starší verze <strong>nebyl vyzkoušen</strong>.</li>
      </ol>
    </DocSlide>,
    <CodeSlide
      key="practice-agents"
      title="Část pro agenty"
      samples={[{ label: 'Markdown', file: 'MR, 🤖 Pro AI agenty', language: 'markdown', code: mrAiPart }]}
      caption={
        <>
          Guards, čísla z mutačních testů a výslovně <strong>co neběželo</strong>.
        </>
      }
      notes="Strojová část: anglicky, key-value. Guards jsou testy, které chybu chytí. Verification obsahuje konkrétní čísla: 127 mutantů zabito, 0 přežilo. A poctivě: co lokálně neběželo."
    />,
    <EvidenceSlide
      key="practice-autosave"
      title="Evidence ke stejnému MR"
      shots={[{ label: 'Hned po změně', src: './evidence/autosave.png', alt: 'Nastavení se uložilo samo' }]}
      caption={
        <>
          Stav <strong>„Nastavení uloženo“</strong> zachycený až po dokončení uložení.
        </>
      }
      notes="Screenshot se pořizuje až v ready checkpointu, nikdy v loading stavu."
    />,
  ]
}
