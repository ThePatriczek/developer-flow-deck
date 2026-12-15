import { practiceTopics } from './practice'
import type { Topic } from './slides'
import { staticAnalysisTopics } from './static-analysis'

export const topicsByPhase = {
  Zadání: [
    {
      title: 'Zadání před první úpravou',
      audienceQuestions: [
        'Kdo z vás si s agentem nejdřív projde zadání?',
        'Jak si u vás ověřujete, že agent zadání pochopil stejně jako vy?',
        'Když agent splní špatně pochopené zadání a všechny testy projdou, kde to u vás někdo zachytí?',
      ],
      what: 'Zadání si společně projdeme, než začneme psát kód.',
      purpose: 'Upřesníme problém, očekávané chování a rozsah.',
      why: 'Nejasný cíl může vést k dobře provedené změně, kterou nikdo nepotřebuje.',
      impact: 'Předem se domluvíme, co má fungovat a jak to ověříme.',
      example: 'Reviewer řekne vlastními slovy, co má změna řešit. Pak porovná, jestli stačí současný stav nebo je potřeba úprava.',
    },
  ],
  Pravidla: [
    {
      title: 'Pravidla a skilly',
      audienceQuestions: [
        'Kdo z vás má pravidla pro agenty přímo v repozitáři?',
        'Zažili jste, že agent dělal totéž zadání na dvou strojích jinak?',
        'Kdyby nový kolega spustil agenta v čistém profilu, které důležité pravidlo by mu vůbec chybělo?',
      ],
      what: 'Instrukce v repozitáři a skilly pro konkrétní úkoly.',
      purpose: 'Agent ví, co načíst před úpravou a jak postupovat.',
      why: 'Týmová pravidla patří do repozitáře, aby je měli všichni ve stejné verzi.',
      impact: 'Lokální paměť, globální instrukce i osobní nastavení můžou změnit chování agenta ve stejném repozitáři. Týmový postup ověř v čistém profilu.',
      highlightImpact: true,
      example: 'AGENTS.md odkáže na příslušný skill. Pravidla pro konkrétní cestu se načtou tam, kde platí.',
    },
    {
      title: 'Kontrola instrukcí pomocí check-rules',
      audienceQuestions: [
        'Kontrolujete nějak i samotné instrukce pro agenty?',
        'Co se vám v pravidlech a skillech nejrychleji rozchází se skutečností?',
        'Když přejmenujete složku, zjistí někdo, že skill pořád odkazuje na starou cestu?',
      ],
      what: 'Automatická kontrola souborů s pravidly a skilly.',
      purpose: 'Hlídá délku, platnost odkazů a shodu instrukcí pro agenty.',
      why: 'Zastaralá pravidla vedou agenta k postupu, který už v projektu neplatí. Dlouhé instrukce ztěžují orientaci.',
      impact: 'Pre-commit zastaví commit i kvůli chybě v instrukcích.',
      example: 'check-rules vypíše odkaz na smazaný soubor i řádek, kde ho opravit.',
    },
  ],
  Kód: [
    {
      title: 'Kontroly během práce agenta',
      audienceQuestions: [
        'Máte u agenta hooky? Kdy je spouštíte?',
        'Kterou kontrolu spouštíte hned po úpravě a kterou si necháváte na později?',
        'Když agent prohlásí změnu za hotovou bez kontroly, zastaví ho něco, nebo to musí odhalit reviewer?',
      ],
      what: 'Hooky spuštěné při editaci, před pushem a při ukončení práce.',
      purpose: 'Agent dostane výsledek kontroly ještě během práce.',
      why: 'Když jednoduchou chybu odhalí až CI, čekáme na další běh.',
      impact: 'Agent dostane přesnou chybu dřív, než pokračuje nebo oznámí dokončení.',
      example: 'PostToolUse po editaci spustí lint a vrátí nálezy ze změněných řádků.',
      notes: [
        'PreToolUse může před pushem spustit povinné kontroly.',
        'Stop hook může vrátit výsledek kontroly agentovi před ukončením tahu.',
      ],
    },
    {
      title: 'Kontrola shellových skriptů pomocí ShellCheck',
      audienceQuestions: [
        'Kdo z vás používá ShellCheck?',
        'Kde u vás shellové skripty běží nejčastěji?',
        'Když skript funguje autorovi na Macu, kdo u vás před mergem ověří, že projde i na Linux runneru?',
      ],
      what: 'Statický analyzátor pro shell.',
      purpose: 'Hledá chyby v tom, jak shell rozbaluje proměnné a zpracovává uvozovky.',
      why: 'Skript může fungovat s jedním vstupem a selhat s jiným.',
      impact: 'ShellCheck nahlásí chybu po úpravě nebo při povinné kontrole.',
      example: 'ShellCheck označí proměnnou bez uvozovek. Cestu s mezerou by shell rozdělil na více argumentů.',
    },
    {
      title: 'Kontrola Dockerfile pomocí Hadolint',
      audienceQuestions: [
        'Používáte Hadolint nebo něco podobného na Dockerfile?',
        'Jak u vás kontrolujete změnu Dockerfile před prvním buildem?',
        'Kdybyste stejný commit sestavili za měsíc, odkud byste poznali, že build použil stejné verze balíčků?',
      ],
      what: 'Linter pro instrukce Dockerfile a příkazy uvnitř RUN.',
      purpose: 'Upozorní na instrukce, kvůli kterým může příští build dopadnout jinak.',
      why: 'Kvůli chybě v Dockerfile nemusíme čekat na celý build.',
      impact: 'Nález ukáže přesný řádek a porušené pravidlo.',
      example: 'Hadolint upozorní na instalaci balíčku bez určené verze.',
    },
  ],
  Analýza: [
    ...staticAnalysisTopics,
    {
      title: 'Sémantická analýza',
      audienceQuestions: [
        'Kdo se už setkal se sémantickou analýzou kódu?',
        'Co u vás nejlíp pomáhá odhalit chyby v tom, co změna skutečně dělá?',
        'Když typy i testy projdou, ale změna poruší doménové pravidlo, co má u vás šanci ji zastavit?',
      ],
      what: 'Zkoumáme, jak se změna chová s konkrétními daty, oprávněními a zadáním.',
      purpose: 'Při review prověříme, jestli změna odpovídá pravidlům aplikace.',
      why: 'Platný typ nebo povolený import sám neprokáže správné chování.',
      impact: 'Review může najít regresi před mergem a doložit ji konkrétním scénářem.',
      example: 'Codex Security posoudí bezpečnost diffu. Review agent ověří tvrzení proti zadání.',
      notes: [
        'TypeScriptový skript má pro použití GraphQL polí vlastní pravidla.',
        'Při opakovaném nálezu z review má smysl vytvořit spustitelné pravidlo.',
      ],
    },
    {
      title: 'Codex Security',
      audienceQuestions: [
        'Zkoušel už někdo Codex Security nebo jiné AI bezpečnostní review?',
        'Jak u vás bezpečnostní nálezy ověřujete?',
        'Když váš projekt Codex Security v pipeline nemá, kdo dělá bezpečnostní review a jak poznáte, že opravdu proběhlo?',
      ],
      what: 'Bezpečnostní review změny pomocí modelu v MR pipeline.',
      purpose: 'Posuzuje zranitelnosti v kontextu diffu a okolního kódu.',
      why: 'Některé chyby jsou vidět až ve spojení více částí aplikace.',
      impact: 'Nález se dostane do vlákna před mergem a lze ho ověřit nebo rozporovat.',
      example: 'Při změně dotazu reviewer prověří, zda se stále uplatňuje omezení na daného uživatele.',
      notes: [
        'V jednom referenčním repozitáři instrukce popisují spuštění po pushi do MR, který je připravený na review.',
        'Každý nález má vlastní vlákno.',
      ],
    },
    {
      title: 'Zbytečná práce při načítání dat',
      audienceQuestions: [
        'Jak u vás hlídáte, že dotazy netahají zbytečná data?',
        'Kde u vás vzniká nejvíc zbytečné práce při načítání dat?',
        'Když někdo přidá do GraphQL dotazu pole, které frontend nečte, zjistíte to z CI, při review, nebo až z pomalých requestů?',
      ],
      typescript: {
        tool: 'TypeScript AST (použití GraphQL dat)',
        what: 'Skript, který čte typy a syntaktický strom TypeScriptu.',
        purpose: 'Sleduje, která pole dotazu produkční frontend skutečně čte.',
        why: 'Platný dotaz může přenášet data, která aplikace nepotřebuje.',
        impact: 'Frontendový prebuild hlásí nevyužitá pole v dotčených dotazech.',
        example: 'check-changed-query-reads ověří použití polí i v navazujícím kódu.',
      },
      java: {
        tool: 'SQL recorder + EXPLAIN',
        what: 'Záznam SQL dotazu a plánu, podle kterého ho databáze provede.',
        purpose: 'Měří počet dotazů a odhaluje drahé operace i nečekané zápisy.',
        why: 'I správná odpověď API může stát zbytečné dotazy nebo zápis do databáze.',
        impact: 'Integrační kontrola selže, když dotazy překročí nastavený limit nebo poruší pravidlo.',
        example: 'MaxQueries hlídá rozpočet. EXPLAIN odhalí sekvenční průchod u filtrovaného dotazu.',
      },
      notes: [
        'TypeScript compiler API také hlídá hranice GraphQL operací a generovaných typů.',
        'SQL recorder přes jOOQ ExecuteListener eviduje dotaz, volajícího, modul a transakci.',
      ],
    },
  ],
  Testy: [
    {
      title: 'Poznají testy rozbité chování?',
      audienceQuestions: [
        'Kdo z vás už zkoušel mutační testy?',
        'Co vám první běh mutací ukázal o vašich testech?',
        'Kdyby testy prošly i po obrácení podmínky, co u vás odhalí, že pokrytý řádek ve skutečnosti nic negarantuje?',
      ],
      typescript: {
        tool: 'Stryker',
        what: 'Nástroj pro mutační testování JavaScriptu a TypeScriptu.',
        purpose: 'Ověřuje, že frontendové testy poznají změny chování.',
        why: 'Test může projít i při porušení důležité podmínky.',
        impact: 'Report ukáže, která mutace ve změněném kódu prošla testy.',
        example: 'Stryker obrátí podmínku pro zobrazení tlačítka. Test musí změnu zachytit.',
      },
      java: {
        tool: 'PIT (pitest)',
        what: 'Mutační nástroj, který upravuje Java bytekód a spouští testy.',
        purpose: 'Ověřuje, že backendové testy poznají změnu rozhodnutí nebo návratové hodnoty.',
        why: 'Test procházející pouze hlavní scénář může přehlédnout chybu na hranici.',
        impact: 'V pre-pushi může přeživší mutant na změněném řádku blokovat push.',
        example: 'PIT posune hranici porovnání a odpovídající Java test musí selhat.',
      },
    },
    {
      title: 'Funguje scénář proti skutečné aplikaci?',
      audienceQuestions: [
        'Jak u vás testujete proti běžící aplikaci?',
        'Kde u vás při testování končí mocky a začínají reálné služby?',
        'Co vám uniká, když integrační testy používají mocky a testy v prohlížeči běží v omezeném prostředí?',
      ],
      typescript: {
        tool: 'Playwright BDD',
        what: 'Akceptační scénáře spouštěné v prohlížeči přes Playwright.',
        purpose: 'Ověřují uživatelský průchod aplikací od začátku do konce.',
        why: 'Potřebujeme ověřit, že uživatel úkol opravdu dokončí v prohlížeči.',
        impact: 'Z jednoho běhu vznikne výsledek testu, evidence i podklad dokumentace.',
        example: 'Scénář v Gherkinu přihlásí nového uživatele a uloží změnu notifikací.',
      },
      java: {
        tool: 'Testcontainers',
        what: 'Knihovna, která pro integrační test zpřístupní reálné služby v kontejnerech.',
        purpose: 'Ověřuje spolupráci API, databáze a migrací přes HTTP.',
        why: 'Mock databáze nemusí zachytit rozdíly v dotazech nebo migracích.',
        impact: 'Regrese API či persistence se projeví ještě před nasazením.',
        example: 'Test controlleru pošle GraphQL požadavek a ověří výsledek proti Postgresu.',
      },
      notes: [
        'Playwright ověřuje cestu z pohledu uživatele.',
        'Integrační test ověřuje chování backendu přes jeho rozhraní.',
      ],
    },
    {
      title: 'AI judge',
      audienceQuestions: [
        'Používá někdo AI jako hodnotitele v testech?',
        'U jakého výstupu vám klasické aserce nestačily?',
        'Pokud stejnou odpověď jeden model schválí a druhý zamítne, kdo rozhodne, který verdikt má blokovat merge?',
      ],
      what: 'Model, který hodnotí výstup podle předem definovaných kritérií.',
      purpose: 'Ověřuje, jestli odpověď splní požadavky i s jinou formulací.',
      why: 'Přesná shoda textu u generovaného výstupu nestačí.',
      impact: 'Test vrací strukturovaný verdikt ke každému kritériu.',
      example: 'Judge ověří, jestli odpověď uvádí termín a odkazuje na správný zdroj.',
    },
    {
      title: 'Co děláme, když test selže',
      audienceQuestions: [
        'Spouštíte po opravě znovu stejný test? Jak to máte nastavené?',
        'Jak u vás vypadá postup od pádu testu k ověřené opravě?',
        'Když neúspěšný test napodruhé projde, jak poznáte, jestli jste chybu opravili?',
      ],
      what: 'Když test nebo analýza najdou chybu, vrátíme se ke změně.',
      purpose: 'Opravíme příčinu a znovu spustíme stejnou kontrolu.',
      why: 'První úprava může splnit hlavní scénář a rozbít okrajový.',
      impact: 'Reviewer dostane výsledek kontroly pro revizi s opravou.',
      example: 'Integrační test odhalí N+1, autor upraví načítání a ověří počet SQL dotazů.',
    },
  ],
  Evidence: [
    {
      title: 'Session scanning',
      audienceQuestions: [
        'Měříte u E2E běhů i layout, kontrast nebo výkon?',
        'Které části uživatelského průchodu u vás nejvíc trpí změnami layoutu?',
        'Když test úspěšně klikne na tlačítko, ale na úzkém displeji ho uživatel nevidí celé, která kontrola to u vás odhalí?',
      ],
      what: 'Měření layoutu, kontrastu a výkonu během běhu v prohlížeči.',
      purpose: 'Zachytí chyby v tom, co uživatel vidí, i když kliknutí projde.',
      why: 'Úspěšný E2E test může přehlédnout překrytý text nebo pomalou interakci.',
      impact: 'Výstup ukáže chybu a šířku okna, při které nastala.',
      example: 'UI scan zkontroluje ořez při 390 px a performance trace ukáže pomalou akci.',
    },
    ...practiceTopics,
  ],
  Oponentura: [
    {
      title: 'Nezávislá oponentura změny',
      audienceQuestions: [
        'Kdo z vás dává změnu ještě druhému agentovi na nezávislé review?',
        'Jak dáváte druhému reviewerovi kontext, aby si udělal vlastní názor?',
        'Když reviewer dostane hlavně autorovo vysvětlení, jak zajistíte, aby s ním nepřevzal i jeho slepá místa?',
      ],
      what: 'Druhý agent posoudí změnu podle zadání a diffu. Začíná s čistým kontextem.',
      purpose: 'Reviewer zkouší vyvrátit tvrzení z popisu změny.',
      why: 'Autor změny vychází z předpokladů, které druhý pohled může odhalit.',
      impact: 'Reviewer předá nálezy, které dokáže doložit kódem nebo testem.',
      example: 'Reviewer uvede problém, scénář, řádek či padající test a možnou opravu.',
      notes: [
        'Resolver odpoví, zda nález opravil, ponechal s důkazem nebo zodpověděl s odkazem.',
        'Reviewer si nejdřív udělá vlastní obrázek ze zadání a diffu.',
      ],
    },
    {
      title: 'Z nálezu v review vzniká kontrola',
      audienceQuestions: [
        'Děláte z opakovaných nálezů pravidla nebo regresní testy?',
        'Kdy u vás připomínka skončí automatickým pravidlem a kdy stačí změnit postup?',
        'Jestli se stejný nález objeví ve třetím MR, proč ho u vás pořád hledá reviewer ručně?',
      ],
      what: 'Převod poznatku z review na pravidlo nebo regresní test.',
      purpose: 'Zachytí stejný typ chyby v další iteraci.',
      why: 'Stejná chyba se může objevit i v jiném souboru nebo v dalším MR.',
      impact: 'Příště dostane autor hlášku automaticky, i když se změní reviewer.',
      example: 'Nález HTTP volání v transakci vede k ArchUnit pravidlu nebo regresnímu testu.',
    },
  ],
  Merge: [
    {
      title: 'Kontroly před mergem',
      audienceQuestions: [
        'Co u vás musí projít, než se dá mergnout?',
        'Jak u vás poznáte, že výsledky kontrol patří k poslednímu commitu?',
        'Když povinný job pro konkrétní změnu vůbec nevznikne, umí váš merge gate odlišit přeskočenou kontrolu od úspěšné?',
      ],
      what: 'Kontroly, které běží před commitem, pushem nebo mergem.',
      purpose: 'Ověřují formát, kvalitu, testy a stav poslední revize.',
      why: 'Výsledek z dřívějšího commitu nemusí platit pro aktuální změnu.',
      impact: 'Mergujeme po úspěšných kontrolách posledního commitu a vyřešení připomínek.',
      example: 'Pre-commit spustí Biome a lint instrukcí, pre-push testy a mutace, CI ověří head.',
    },
  ],
} satisfies Record<string, Topic[]>
