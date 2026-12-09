import { CodeSlide, ToolMapSlide } from './slides'
import staticArchunit from './samples/static-archunit.java.txt?raw'
import staticDepcruise from './samples/static-depcruise.js.txt?raw'
import staticGrit from './samples/static-grit.txt?raw'
import staticPmd from './samples/static-pmd.xml.txt?raw'
import toolCargoDeny from './samples/tool-cargo-deny.toml.txt?raw'
import toolCustomGates from './samples/tool-custom-gates.txt?raw'
import toolGraphqlInspector from './samples/tool-graphql-inspector.ts.txt?raw'
import toolHumanizer from './samples/tool-humanizer.md.txt?raw'
import toolJscpdJava from './samples/tool-jscpd-java.ts.txt?raw'
import toolNamingJava from './samples/tool-naming-java.txt?raw'
import toolNamingTs from './samples/tool-naming-ts.txt?raw'
import toolOasdiff from './samples/tool-oasdiff.sh.txt?raw'
import toolSyncpack from './samples/tool-syncpack.txt?raw'
import toolBiome from './samples/tool-biome.json.txt?raw'
import toolGritSecurity from './samples/tool-grit-security.txt?raw'
import toolJavaUnused from './samples/tool-java-unused.xml.txt?raw'
import toolJscpd from './samples/tool-jscpd.json.txt?raw'
import toolKnip from './samples/tool-knip.json.txt?raw'
import toolModulith from './samples/tool-modulith.java.txt?raw'
import toolPmd from './samples/tool-pmd.xml.txt?raw'
import toolShell from './samples/tool-shell.sh.txt?raw'
import toolSlop from './samples/tool-slop.ts.txt?raw'
import toolSpotbugs from './samples/tool-spotbugs.xml.txt?raw'
import toolTurbo from './samples/tool-turbo.json.txt?raw'

export function staticAnalysisSlides() {
  return [
    <ToolMapSlide
      key="static-map"
      title="Mapa nástrojů"
      rows={[
        { area: 'Lint a kvalita', typescript: 'Biome (Rust: clippy)', java: 'PMD' },
        { area: 'Cesty a názvy', typescript: 'Biome, dependency-cruiser', java: 'ArchUnit NamingArchTest' },
        { area: 'Vlastní pravidla', typescript: 'GritQL, 40 AST a SQL skriptů', java: 'PMD XPath' },
        { area: 'Vrstvy a soubory', typescript: 'dependency-cruiser', java: 'ArchUnit' },
        { area: 'Moduly a balíčky', typescript: 'turbo boundaries', java: 'Spring Modulith' },
        { area: 'Mrtvý kód', typescript: 'knip', java: 'PMD unused, ArchUnit DeadCode' },
        { area: 'Duplicity', typescript: 'jscpd', java: 'jscpd --format java' },
        { area: 'Kontrakty API', typescript: 'graphql-inspector', java: 'oasdiff (OpenAPI)' },
        { area: 'Závislosti a licence', typescript: 'syncpack, Renovate', java: 'cargo-deny (Rust)' },
        { area: 'Bezpečnost', typescript: 'GritQL no-unchecked-link', java: 'SpotBugs + FindSecBugs' },
        { area: 'Texty', typescript: 'detect-slop', java: 'humanizer vzory ve skillu' },
        { area: 'Skripty a Dockerfile', typescript: 'shellcheck', java: 'hadolint' },
      ]}
      notes="Každá problematika má nástroj na obou stranách stacku. Všechno běží v pre-push i v CI a nálezy vrací agentovi hook hned po editaci."
    />,
    <CodeSlide
      key="static-lint"
      title="Lint a kvalita kódu"
      samples={[
        { label: 'TypeScript, Biome', file: 'frontend/biome.json', language: 'json', code: toolBiome },
        { label: 'Java, PMD', file: 'pmd-ruleset-strict.xml', language: 'xml', code: toolPmd },
      ]}
      caption={<>Zakázaný vzor nese <strong>radu, co použít</strong>. Porušení = build spadne.</>}
      notes="Biome: jeden nástroj místo ESLint a Prettier, zákaz barrel exportů, any, zakázané importy s náhradou, kebab-case. PMD: kognitivní složitost, inline FQN, dlouhé seznamy parametrů, failOnViolation."
    />,
    <CodeSlide
      key="static-naming"
      title="Cesty a názvy souborů"
      samples={[
        { label: 'TypeScript, Biome + dependency-cruiser', file: 'biome.json, .dependency-cruiser.cjs', language: 'javascript', code: toolNamingTs },
        { label: 'Java, ArchUnit', file: 'architecture/shared/NamingArchTest.java', language: 'java', code: toolNamingJava },
      ]}
      caption={<>Kde soubor leží a jak se jmenuje, je <strong>pravidlo</strong>, ne zvyk.</>}
      notes="TS: kebab-case názvy souborů, feature-first layout, shared nesmí do features, vnitřek feature je privátní. Java: přípona podle vrstvy (Repository, Dto, DtoMapper, Module, Controller), žádné Helper, Util, Manager, žádné V1 v názvu třídy, vágní doménové názvy jako Info nebo Result neprojdou."
    />,
    <CodeSlide
      key="static-custom"
      title="Vlastní pravidla"
      samples={[
        { label: 'TypeScript, GritQL', file: 'biome-plugins/no-nested-card.grit', language: 'javascript', code: staticGrit },
        { label: 'Java, PMD XPath', file: 'pmd-ruleset.xml', language: 'xml', code: staticPmd },
      ]}
      caption={<>Opakovaná připomínka z review se mění v <strong>pravidlo</strong>, ne v komentář.</>}
      notes="GritQL: vzor nad kódem, design lint (nested card, glow, gradient, text pod 12 px), hlášený jen na změněných řádcích. PMD XPath: privátní boolean metoda, kterou všude negujeme."
    />,
    <CodeSlide
      key="static-custom-gates"
      title="Vlastní gates nad AST a SQL"
      samples={[
        { label: 'TypeScript, Babel AST a SQL skripty', file: 'package.json', language: 'javascript', code: toolCustomGates },
      ]}
      caption={<>Každý název = <strong>skript s testem</strong>, vzniklý z reálného nálezu.</>}
      notes="Kolem 40 malých gates: query-loops (N+1), tenant-subqueries a per-row-visibility (únik dat mezi tenanty), sql-escapes, index-catalog a query-plans-baseline (plány dotazů), swallowed-errors, link-validity, design pravidla gridu. Každý má fixture test v gate:test."
    />,
    <CodeSlide
      key="static-layers"
      title="Vrstvy a závislosti souborů"
      samples={[
        { label: 'TypeScript, dependency-cruiser', file: '.dependency-cruiser.cjs', language: 'javascript', code: staticDepcruise },
        { label: 'Java, ArchUnit', file: 'architecture/ConventionsTest.java', language: 'java', code: staticArchunit, highlight: '2-10|12-15' },
      ]}
      caption={<><strong>because()</strong> a <strong>comment</strong> jsou instrukce pro agenta, jak to opravit.</>}
      notes="dependency-cruiser: vnitřek feature je privátní, doména bez HTTP a UI knihoven, žádné cykly. ArchUnit: přes 3000 řádků pravidel, vrstvy api → service → repo, zákazy technologií. Výjimka znamená špatnou architekturu."
    />,
    <CodeSlide
      key="static-modules"
      title="Moduly a balíčky"
      samples={[
        { label: 'TypeScript, turbo boundaries', file: 'frontend/turbo.json', language: 'json', code: toolTurbo },
        { label: 'Java, Spring Modulith', file: 'package-info.java, ModularityArchTest.java', language: 'java', code: toolModulith },
      ]}
      caption={<>Závislosti mezi moduly jsou <strong>explicitní</strong>, cykly <strong>nejdou postavit</strong>.</>}
      notes="turbo boundaries: tagy app, lib, e2e, config, aplikace nesmí záviset na aplikaci. Spring Modulith: allowedDependencies per modul, TIERS od core nahoru, fasáda max 12 metod, seznamy výjimek smí jen ubývat."
    />,
    <CodeSlide
      key="static-dead"
      title="Mrtvý kód"
      samples={[
        { label: 'TypeScript, knip', file: 'frontend/knip.json', language: 'json', code: toolKnip },
        { label: 'Java, PMD', file: 'rulesets/java-slop.xml', language: 'xml', code: toolJavaUnused },
      ]}
      caption={<>Nepoužité soubory, exporty, závislosti a pole. Oprava = <strong>smazat</strong>.</>}
      notes="knip najde nepoužité soubory, exporty a závislosti. V Javě PMD unused pravidla a navíc ArchUnit DeadCode nad grafem volání, ten ukážeme v sémantické analýze."
    />,
    <CodeSlide
      key="static-duplicates"
      title="Duplicitní kód"
      samples={[
        { label: 'TypeScript a Rust, jscpd', file: '.jscpd.json, package.json', language: 'json', code: toolJscpd },
        { label: 'Java, jscpd', file: 'scripts/duplication-gate.ts', language: 'typescript', code: toolJscpdJava },
      ]}
      caption={<>Stejný detektor pro oba stacky. Nový klon = <strong>fail</strong>.</>}
      notes="jscpd s baseline otisků klonů: staré klony zmražené, nový build shodí. V jiném repu threshold 0. Pro Javu stejný gate s --format java nad src/main/java všech modulů, aktuálně v MR s frontend quality gates."
    />,
    <CodeSlide
      key="static-contracts"
      title="Kontrakty API"
      samples={[
        { label: 'GraphQL, graphql-inspector', file: 'packages/graphql/scripts/inspect.ts', language: 'typescript', code: toolGraphqlInspector },
        { label: 'REST OpenAPI, oasdiff', file: 'scripts/contract-diff.sh', language: 'bash', code: toolOasdiff },
      ]}
      caption={<>Schéma se porovná s <strong>origin/main</strong>. Breaking change = fail.</>}
      notes="GraphQL schéma servíruje Java backend, frontend dokumenty se proti němu validují a diff proti main hlásí breaking změny. REST kontrakt se generuje do snapshotu a oasdiff ho porovná s base, severity se ladí v souboru."
    />,
    <CodeSlide
      key="static-deps"
      title="Závislosti a licence"
      samples={[
        { label: 'TypeScript, syncpack + Renovate', file: 'package.json', language: 'javascript', code: toolSyncpack },
        { label: 'Rust, cargo-deny', file: 'deny.toml', language: 'toml', code: toolCargoDeny },
      ]}
      caption={<>Jedna verze knihovny, <strong>povolené licence</strong>, zakázané crates s důvodem.</>}
      notes="syncpack hlídá, že všechny workspace mají stejnou verzi závislosti. cargo-deny: yanked a advisories, whitelist licencí, zákaz duplicitních verzí a wildcardů, zakázané crates s důvodem."
    />,
    <CodeSlide
      key="static-security"
      title="Bezpečnost"
      samples={[
        { label: 'TypeScript, GritQL', file: 'biome-plugins/no-unchecked-link.grit', language: 'javascript', code: toolGritSecurity },
        { label: 'Java, SpotBugs + FindSecBugs', file: 'pom.xml', language: 'xml', code: toolSpotbugs },
      ]}
      caption={<>Statika doplňuje <strong>LLM security review</strong>, které běží na každý push.</>}
      notes="TS: odkaz z dat může nést javascript: nebo data:, musí projít safeHref. Java: SpotBugs nad bytecode s FindSecBugs, filtr na kategorii SECURITY, effort Max."
    />,
    <CodeSlide
      key="static-text"
      title="Texty a AI slop"
      samples={[
        { label: 'TypeScript, detect-slop', file: 'scripts/detect-slop.ts', language: 'typescript', code: toolSlop },
        { label: 'Skill, humanizer vzory', file: '.claude/skills/docs-copy/SKILL.md', language: 'markdown', code: toolHumanizer },
      ]}
      caption={<>Nejdřív <strong>deterministický check</strong>, pak review proti vzorům.</>}
      notes="detect-slop zakazuje v UI textech prostřední tečku, odrážku, dlouhou pomlčku a AI slovník. Skill na texty dokumentace převzal vzory z MIT humanizer skillu a doplnil české kalky. Nález má pevný JSON tvar s přepisem."
    />,
    <CodeSlide
      key="static-shell"
      title="Skripty a Dockerfile"
      samples={[
        { label: 'Shell, shellcheck + hadolint', file: '.githooks/shell-checks.sh', language: 'bash', code: toolShell },
      ]}
      caption={<>Běží jako hook <strong>hned po editaci</strong> i v pre-push.</>}
      notes="shellcheck pro každý shell skript, hadolint pro Dockerfile. Bez lokální binárky se pustí přes docker."
    />,
  ]
}
