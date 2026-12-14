import { BulletSlide, CompareSlide, ToolMapSlide } from './slides'

export function staticAnalysisSlides() {
  return [
    <CompareSlide
      key="static-lint"
      title="Lint a kvalita kódu"
      left={{
        stack: 'JS / TS',
        tool: 'Biome',
        points: [
          <>Lint i formát <strong>jedním nástrojem</strong></>,
          <>Zákaz <strong>any</strong> a barrel exportů</>,
          <>Zakázaný import nese <strong>náhradu</strong></>,
        ],
      }}
      right={{
        stack: 'Java',
        tool: 'PMD',
        points: [
          <><strong>Kognitivní složitost</strong> metod</>,
          <>Nepoužité importy, pole, <strong>metody</strong></>,
          <>Porušení = <strong>build spadne</strong></>,
        ],
      }}
      notes="Biome: noBarrelFile, noExplicitAny, noRestrictedImports s hláškou, co použít místo Radix dialogu. PMD: strict sada pro hlavní aplikaci (CognitiveComplexity, inline FQN, dlouhé seznamy parametrů), failOnViolation v process-classes."
    />,
    <CompareSlide
      key="static-custom"
      title="Vlastní pravidla"
      left={{
        stack: 'JS / TS',
        tool: 'GritQL + AST skripty',
        points: [
          <>Design lint: nested card, <strong>glow, gradient</strong></>,
          <>Hlášení jen na <strong>změněných řádcích</strong></>,
          <>AST skripty: <strong>GraphQL hranice, test id</strong></>,
        ],
      }}
      right={{
        stack: 'Java',
        tool: 'PMD XPath',
        points: [
          <>Pravidlo nad <strong>stromem kódu</strong></>,
          <>Vzniká z <strong>opakovaného review</strong></>,
          <>Hláška = <strong>instrukce k opravě</strong></>,
        ],
      }}
      caption={<>Opakovaná připomínka z review se mění v <strong>pravidlo</strong>.</>}
      notes="GritQL pluginy v Biome: vnořené karty, glow stíny, gradient text, text pod 12 px, bounce animace. AST skripty přes TypeScript compiler API v prebuildu: hranice GraphQL operací a vygenerovaných typů, route tree, url-state, headless test id, type scale. Každý má fixture test. PMD XPath: například privátní boolean metoda, kterou všude negujeme."
    />,
    <CompareSlide
      key="static-naming"
      title="Cesty a názvy souborů"
      left={{
        stack: 'JS / TS',
        tool: 'Biome + dependency-cruiser',
        points: [
          <>Názvy souborů jen <strong>kebab-case</strong></>,
          <>Feature-first <strong>layout</strong></>,
          <>Vnitřek feature je <strong>privátní</strong></>,
        ],
      }}
      right={{
        stack: 'Java',
        tool: 'ArchUnit NamingArchTest',
        points: [
          <>Přípona podle <strong>vrstvy</strong></>,
          <>Žádné <strong>Summary, Info, Util</strong></>,
          <>Testy pojmenované <strong>po třídách</strong></>,
        ],
      }}
      notes="TS: useFilenamingConvention kebab-case, shared nesmí importovat z features, cizí feature smí jen components, hooks a contexts. Java: Repository, Dto, DtoMapper, Module, Controller podle balíčku. Vágní názvy jako Summary, Info, Util, Helper nebo Manager neprojdou. Test se jmenuje po testované třídě: FooTest, FooIT, žádné vymyšlené skupiny."
    />,
    <CompareSlide
      key="static-layers"
      title="Vrstvy a závislosti"
      left={{
        stack: 'JS / TS',
        tool: 'dependency-cruiser',
        points: [
          <>Graf importů <strong>mezi soubory</strong></>,
          <>Doména bez <strong>HTTP a UI knihoven</strong></>,
          <>Žádné <strong>cykly</strong></>,
        ],
      }}
      right={{
        stack: 'Java',
        tool: 'ArchUnit + Spring Modulith',
        points: [
          <>Modulith: <strong>žádné cykly</strong> mezi moduly</>,
          <>ArchUnit: vrstvy <strong>api → service → repo</strong></>,
          <>Např. žádné <strong>repo v api</strong></>,
        ],
      }}
      notes="dependency-cruiser: v jednom repu přes 30 pravidel včetně čisté domény. Spring Modulith hlídá hranice modulů a zakazuje cyklické vazby. ArchUnit: v IAM přes 6000 řádků a kolem 190 pravidel, třeba zákaz repository v api vrstvě, zákazy JPA, System.out, Random, field injection."
    />,
    <CompareSlide
      key="static-because"
      title="Hláška je instrukce"
      left={{
        stack: 'JS / TS',
        tool: 'dependency-cruiser comment',
        points: [
          <>Každé pravidlo má <strong>comment</strong></>,
          <>Říká, <strong>co použít místo toho</strong></>,
          <>Agent ho dostane <strong>přímo v hlášce</strong></>,
        ],
      }}
      right={{
        stack: 'Java',
        tool: 'ArchUnit because()',
        points: [
          <>Každé pravidlo má <strong>důvod</strong></>,
          <>Popisuje <strong>správnou cestu</strong></>,
          <>Výjimka = <strong>špatná architektura</strong></>,
        ],
      }}
      caption={<>Agent neopravuje podle pocitu, ale podle <strong>textu pravidla</strong>.</>}
      notes="Příklad: NO_OUTBOUND_CALLS_IN_TRANSACTIONS. Hláška vysvětlí, že transakce drží spojení, zatímco čeká na HTTP, S3 nebo sandbox, a že se má nejdřív volat cizí systém a pak zabalit jen zápisy do transakce."
    />,
    <CompareSlide
      key="static-modules"
      title="Moduly a balíčky"
      left={{
        stack: 'JS / TS',
        tool: 'turbo boundaries',
        points: [
          <>Tagy <strong>app, lib, e2e, config</strong></>,
          <>Aplikace nesmí <strong>záviset na aplikaci</strong></>,
          <>Hranice mezi <strong>workspace balíčky</strong></>,
        ],
      }}
      right={{
        stack: 'Java',
        tool: 'Spring Modulith',
        points: [
          <>Explicitní <strong>allowedDependencies</strong></>,
          <>Vrstvy modulů, <strong>žádné cykly</strong></>,
          <>Modul nabízí <strong>API</strong>, ne svá střeva</>,
        ],
      }}
      notes="dependency-cruiser hlídá soubory, turbo boundaries balíčky. V Javě je každý top-level balíček modul, core nesmí záviset na modulech a závislosti modulu jsou vyjmenované. Modul ven vystavuje API, jak s ním komunikovat; ostatní moduly nesahají do jeho vnitřních tříd."
    />,
    <CompareSlide
      key="static-dead"
      title="Mrtvý kód"
      left={{
        stack: 'JS / TS',
        tool: 'knip',
        points: [
          <>Nepoužité <strong>soubory a exporty</strong></>,
          <>Nepoužité <strong>závislosti</strong></>,
          <>Entry pointy <strong>per workspace</strong></>,
        ],
      }}
      right={{
        stack: 'Java',
        tool: 'PMD + ArchUnit DeadCode',
        points: [
          <>Nepoužitá pole, metody, <strong>proměnné</strong></>,
          <>Kód, který drží <strong>jen testy</strong></>,
          <>Sealed varianty, které <strong>nikdo nestaví</strong></>,
        ],
      }}
      caption={<>Oprava = <strong>smazat</strong>, ne ignorovat.</>}
    />,
    <CompareSlide
      key="static-duplicates"
      title="Duplicitní kód"
      left={{
        stack: 'JS / TS',
        tool: 'jscpd',
        points: [
          <>Klon od <strong>8 řádků</strong> nebo 60 tokenů</>,
          <>Staré klony zmražené v <strong>baseline</strong></>,
          <>Nový klon = <strong>fail</strong></>,
        ],
      }}
      right={{
        stack: 'Java',
        tool: 'jscpd --format java',
        points: [
          <>Stejný gate, <strong>jiný formát</strong></>,
          <>Všechny moduly, <strong>src/main/java</strong></>,
          <>Testy se <strong>neskenují</strong></>,
        ],
      }}
      notes="V jiném repu je práh 0 na produkční kód. Java varianta stejného gate je aktuálně v MR s frontend quality gates."
    />,
    <CompareSlide
      key="static-security"
      title="Bezpečnost"
      left={{
        stack: 'JS / TS',
        tool: 'GritQL no-unchecked-link',
        points: [
          <>Odkaz z dat může nést <strong>javascript:</strong></>,
          <>Musí projít <strong>safeHref</strong></>,
          <>Pravidlo z <strong>reálného nálezu</strong></>,
        ],
      }}
      right={{
        stack: 'Java',
        tool: 'SpotBugs + FindSecBugs',
        points: [
          <>Analýza <strong>bytecode</strong></>,
          <>Injection, crypto, <strong>path traversal</strong></>,
          <>Effort <strong>Max</strong>, práh <strong>Low</strong></>,
        ],
      }}
      caption={<>Statiku doplňuje <strong>Codex Security</strong> v pipelině.</>}
    />,
    <CompareSlide
      key="static-ratchet"
      title="Ratchet: dluh smí jen klesat"
      left={{
        stack: 'JS / TS',
        tool: 'baseline JSON',
        points: [
          <>Počty nálezů proti <strong>origin/main</strong></>,
          <>Víc = fail, méně = <strong>utáhnout</strong></>,
          <>Varování, klony, <strong>design nálezy</strong></>,
        ],
      }}
      right={{
        stack: 'Java',
        tool: 'seznam výjimek v testu',
        points: [
          <>Nový prohřešek = <strong>fail</strong></>,
          <>Opravený a v seznamu = <strong>fail</strong></>,
          <>Seznam smí <strong>jen ubývat</strong></>,
        ],
      }}
      notes="Starý dluh nemusí zmizet hned, ale nový nepřibude. Baseline vyšší než na main je taky fail. V Javě například TEST_NAMES_PENDING: test, který už je pojmenovaný správně, musí ze seznamu zmizet. Nightly job navíc zvedá mutační floors."
    />,
    <BulletSlide
      key="static-more"
      title="A dál"
      bullets={[
        <>Kontrakt s backendem: <strong>graphql-inspector</strong></>,
        <>Verze závislostí: <strong>syncpack, Renovate</strong></>,
        <>Texty: <strong>detect-slop, humanizer vzory</strong></>,
        <>Skripty: <strong>shellcheck, hadolint</strong></>,
      ]}
      notes="graphql-inspector validuje GraphQL operace frontendu proti schématu z Java backendu a diff schématu proti origin/main hlásí breaking změny. syncpack drží jednu verzi knihovny napříč workspace. detect-slop zakazuje v UI textech prostřední tečku, odrážku, dlouhou pomlčku a AI slovník, skill na dokumentaci má vzory z humanizeru a české kalky. shellcheck a hadolint jako hook po editaci."
    />,
  ]
}

export function toolMapSlide() {
  return (
    <ToolMapSlide
      key="tool-map"
      title="Všechny nástroje"
      rows={[
        { area: 'Lint a kvalita', typescript: 'Biome', java: 'PMD' },
        { area: 'Vlastní pravidla', typescript: 'GritQL, TypeScript AST skripty', java: 'PMD XPath' },
        { area: 'Cesty a názvy', typescript: 'Biome, dependency-cruiser', java: 'ArchUnit NamingArchTest' },
        { area: 'Vrstvy', typescript: 'dependency-cruiser', java: 'ArchUnit, Spring Modulith' },
        { area: 'Moduly', typescript: 'turbo boundaries', java: 'Spring Modulith' },
        { area: 'Mrtvý kód', typescript: 'knip', java: 'PMD, ArchUnit DeadCode' },
        { area: 'Duplicity', typescript: 'jscpd', java: 'jscpd --format java' },
        { area: 'Bezpečnost', typescript: 'GritQL no-unchecked-link', java: 'SpotBugs + FindSecBugs' },
        { area: 'Sémantika', shared: 'Codex Security v pipelině, review agent ze skillu' },
        { area: 'Mutační testy', typescript: 'Stryker', java: 'pitest' },
        { area: 'Integrace a E2E', typescript: 'Playwright BDD, AI judge', java: 'Testcontainers, SQL recorder, EXPLAIN' },
        { area: 'Kontrakt API', shared: 'graphql-inspector: operace frontendu proti schématu backendu' },
        { area: 'Závislosti', shared: 'syncpack, Renovate' },
        { area: 'Texty a skripty', shared: 'detect-slop, humanizer vzory, shellcheck, hadolint' },
      ]}
      notes="Celá sada na jednom místě. Všechno běží v hooku po editaci, v pre-push i v CI."
    />
  )
}
