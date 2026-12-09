import { CompareSlide, EvidenceSlide } from './slides'

export function practiceSlides() {
  return [
    <CompareSlide
      key="practice-template"
      title="Šablona MR"
      left={{
        stack: 'Pro lidi, česky',
        tool: 'Nahoře v popisu',
        points: [
          <>🎯 <strong>Co a proč</strong></>,
          <>👥 Dopad na uživatele <strong>po řádcích</strong></>,
          <>🚶 <strong>Scénář</strong> a 📸 ukázky</>,
          <>💥 <strong>Riziko</strong> a ↩️ návrat zpět</>,
        ],
      }}
      right={{
        stack: 'Pro AI agenty, anglicky',
        tool: 'Sbaleno pod tím',
        points: [
          <><strong>Changes</strong> a blast radius</>,
          <><strong>Guards</strong>: co chybu chytí</>,
          <><strong>Verification</strong> s čísly</>,
          <>Výslovně, <strong>co neběželo</strong></>,
        ],
      }}
      caption={<>Feature, Bugfix, Optimization a Default. Reviewer ví, <strong>kde co hledat</strong>.</>}
      notes="Reálné MR: dopad u každého řádku označený 🟠 změna nebo 🟢 nové. Riziko ve 4 rozměrech: dosah, data, vazby, detekce. Návrat zpět včetně přiznání, že rollback nasazením starší verze nebyl vyzkoušen. Agentní část: například mutační test 127 killed, 0 survived a co lokálně neběželo. Bugfix jmenuje regresní test, optimalizace nese čísla před a po."
    />,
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
  ]
}
