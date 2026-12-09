import { CodeSlide, ToolMapSlide } from './slides'
import staticArchunit from './samples/static-archunit.java.txt?raw'
import staticDepcruise from './samples/static-depcruise.js.txt?raw'
import staticGrit from './samples/static-grit.txt?raw'
import staticPmd from './samples/static-pmd.xml.txt?raw'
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
        { area: 'Lint a kvalita', typescript: 'Biome', java: 'PMD' },
        { area: 'Vlastní pravidla', typescript: 'GritQL pluginy', java: 'PMD XPath' },
        { area: 'Vrstvy a soubory', typescript: 'dependency-cruiser', java: 'ArchUnit' },
        { area: 'Moduly a balíčky', typescript: 'turbo boundaries', java: 'Spring Modulith' },
        { area: 'Mrtvý kód', typescript: 'knip', java: 'PMD unused, ArchUnit DeadCode' },
        { area: 'Duplicity', typescript: 'jscpd', java: 'zatím ne' },
        { area: 'Bezpečnost', typescript: 'GritQL no-unchecked-link', java: 'SpotBugs + FindSecBugs' },
        { area: 'Texty a skripty', typescript: 'detect-slop', java: 'shellcheck, hadolint' },
      ]}
      notes="Každá problematika má nástroj na obou stranách stacku. Duplicity v Javě zatím nehlídáme, to je poctivě přiznaná díra. Všechno běží v pre-push i v CI a nálezy vrací agentovi hook hned po editaci."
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
      notes="Agent po refaktoringu rád nechává mrtvý kód. knip najde nepoužité soubory, exporty a závislosti. V Javě PMD unused pravidla a navíc ArchUnit DeadCode nad grafem volání, ten ukážeme v sémantické analýze."
    />,
    <CodeSlide
      key="static-duplicates"
      title="Duplicitní kód"
      samples={[{ label: 'TypeScript a Rust, jscpd', file: '.jscpd.json, package.json', language: 'json', code: toolJscpd }]}
      caption={<>Nový klon = <strong>fail</strong>. Java: zatím <strong>nehlídáme</strong>, otevřená díra.</>}
      notes="Agent kopíruje rychleji než člověk. jscpd s baseline otisků klonů: staré klony zmražené, nový build shodí. V jiném repu threshold 0 na produkční kód. Pro Javu tu díru přiznáváme."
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
      title="Texty, skripty a Dockerfile"
      samples={[
        { label: 'TypeScript, detect-slop', file: 'scripts/detect-slop.ts', language: 'typescript', code: toolSlop },
        { label: 'Shell, shellcheck + hadolint', file: '.githooks/shell-checks.sh', language: 'bash', code: toolShell },
      ]}
      caption={<>I tahle prezentace musela projít <strong>detect-slop</strong>.</>}
      notes="detect-slop zakazuje v UI textech prostřední tečku, odrážku, dlouhou pomlčku a AI buzzwordy. shellcheck a hadolint běží jako PostToolUse hook i v pre-push."
    />,
  ]
}
