
# DevOps Product Catalog

Projekt zaliczeniowy z przedmiotu Cykl życia i narzędzia DevOps.

**Autor:** Kacper Niewiadomski

## Opis projektu

Prosta aplikacja webowa prezentująca katalog produktów.

Celem projektu jest demonstracja procesu DevOps, obejmującego planowanie zadań, kontrolę wersji, automatyzację testów, konteneryzację oraz automatyczne wdrażanie aplikacji do chmury Microsoft Azure.

## Wdrożona aplikacja

Aplikacja została wdrożona do Microsoft Azure Functions w planie Flex Consumption w regionie Poland Central.

- [Strona główna](https://func-devops-product-catalog-kn-cpbha4a6bkabaqbn.polandcentral-01.azurewebsites.net/)
- [Lista produktów](https://func-devops-product-catalog-kn-cpbha4a6bkabaqbn.polandcentral-01.azurewebsites.net/products)

## Wykorzystane technologie

- Node.js 22 LTS
- TypeScript
- Express.js
- Node.js Test Runner
- Git
- GitHub
- GitHub Projects
- GitHub Actions
- GitHub Secrets
- Docker
- Microsoft Azure Functions (Flex Consumption)
- Azure Storage Account

## Endpointy

| Metoda | Endpoint | Opis |
|--------|----------|------|
| GET | / | Strona główna |
| GET | /products | Lista produktów |

## Struktura projektu

```text
devops-product-catalog/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── cd.yml
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── views.ts
│   └── functions.ts
├── tests/
│   └── app.test.js
├── .dockerignore
├── .gitignore
├── Dockerfile
├── host.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Uruchomienie lokalne

Wymagania: Node.js 22 oraz npm.

```bash
npm ci
npm run build
npm start
```

Aplikacja jest dostępna pod adresem:

http://localhost:3000

## Testy jednostkowe

Projekt zawiera dwa testy jednostkowe weryfikujące:

- Poprawność generowania strony głównej.
- Poprawność generowania listy produktów.

Uruchomienie testów:

```bash
npm run build
npm test
```

Uruchomienie testów z pomiarem pokrycia kodu:

```bash
npm run test:coverage
```

Kod testów: [tests/app.test.js](tests/app.test.js)

## Konteneryzacja

Aplikacja została skonteneryzowana za pomocą Dockera.

Budowanie obrazu:

```bash
docker build -t product-catalog:1.0.0 .
```

Uruchomienie kontenera:

```bash
docker run --rm -p 3000:3000 product-catalog:1.0.0
```

Aplikacja jest dostępna pod adresem:

http://localhost:3000

Pliki konfiguracyjne:

- [Dockerfile](Dockerfile)
- [.dockerignore](.dockerignore)

Poprawność budowania obrazu Docker jest również automatycznie weryfikowana w pipeline CI.

## Continuous Integration (CI)

Pipeline CI jest uruchamiany automatycznie dla Pull Requestów oraz zmian na gałęzi main.

Etapy pipeline:

1. Pobranie kodu repozytorium.
2. Konfiguracja środowiska Node.js.
3. Instalacja zależności z wykorzystaniem npm ci.
4. Kompilacja kodu TypeScript.
5. Uruchomienie testów jednostkowych.
6. Weryfikacja pokrycia kodu testami.
7. Zapis raportu JUnit XML jako artefaktu.
8. Budowanie obrazu Docker.

Pipeline wykorzystuje mechanizm cache npm w celu przyspieszenia instalacji zależności.

Raporty z testów są przechowywane jako artefakty GitHub Actions przez 30 dni.

Konfiguracja: [.github/workflows/ci.yml](.github/workflows/ci.yml)

## Quality Gate

W projekcie zastosowano mechanizmy kontroli jakości kodu:

- Wszystkie testy jednostkowe muszą zakończyć się sukcesem.
- Minimalne pokrycie linii kodu widoków wynosi 80%.
- Gałąź main jest chroniona.
- Zmiany są wprowadzane za pomocą Pull Requestów.
- Merge wymaga poprawnego wykonania pipeline CI.

Działanie Quality Gate zostało zweryfikowane poprzez celowe wprowadzenie błędu w teście jednostkowym, co spowodowało niepowodzenie pipeline CI i zablokowanie możliwości wykonania merge.

Po przywróceniu poprawnej asercji testy zakończyły się sukcesem, umożliwiając zmergowanie Pull Requesta.

Dowody realizacji:

- [Pull Request - konfiguracja Quality Gate](https://github.com/KacperNiewiadomski/devops-product-catalog/pull/13)
- [Nieudany przebieg CI](https://github.com/KacperNiewiadomski/devops-product-catalog/actions/runs/47867539712)
- [Poprawny przebieg CI po naprawieniu błędu](https://github.com/KacperNiewiadomski/devops-product-catalog/actions/runs/47867957096)

## Continuous Deployment (CD)

Pipeline CD uruchamia się automatycznie po zakończeniu pipeline CI na gałęzi main.

Wdrożenie następuje wyłącznie w przypadku poprawnego wykonania CI po zdarzeniu push.

Etapy pipeline:

1. Pobranie commita zweryfikowanego przez CI.
2. Konfiguracja środowiska Node.js.
3. Instalacja zależności.
4. Kompilacja aplikacji.
5. Usunięcie zależności deweloperskich.
6. Przygotowanie paczki wdrożeniowej ZIP.
7. Automatyczne wdrożenie do Azure Functions.

Konfiguracja: [.github/workflows/cd.yml](.github/workflows/cd.yml)

## Microsoft Azure

Aplikacja została wdrożona w ramach subskrypcji Azure for Students.

Wykorzystane zasoby:

| Zasób | Wartość |
|-------|---------|
| Resource Group | rg-devops-project |
| Function App | func-devops-product-catalog-kn |
| Storage Account | stdevopsproductkn |
| Hosting Plan | Flex Consumption |
| Region | Poland Central |
| Runtime | Node.js 22 LTS |
| Operating System | Linux |
| Instance Size | 512 MB |

Plan Flex Consumption umożliwia skalowanie aplikacji w zależności od zapotrzebowania bez konieczności utrzymywania stale działającej instancji.

Aplikacja wykorzystuje wspólne funkcje generujące widoki HTML zarówno podczas lokalnego uruchomienia za pomocą Express.js, jak i w środowisku Azure Functions.

Pliki konfiguracyjne:

- [src/functions.ts](src/functions.ts)
- [host.json](host.json)

## Sekrety i bezpieczeństwo

Dane uwierzytelniające wykorzystywane podczas automatycznego wdrażania aplikacji są przechowywane w GitHub Secrets.

Wykorzystywany sekret:

`AZURE_FUNCTIONAPP_PUBLISH_PROFILE`

Sekret zawiera profil publikowania Azure Functions i jest przekazywany do pipeline CD podczas wdrażania aplikacji.

Dane dostępowe nie są przechowywane bezpośrednio w kodzie repozytorium.

## Zarządzanie projektem

Projekt jest zarządzany za pomocą GitHub Projects w formie tablicy z trzema statusami:

- Todo
- In Progress
- Done

Poszczególne etapy realizacji projektu zostały podzielone na GitHub Issues.

Zadania są realizowane na osobnych gałęziach i powiązane z Pull Requestami. Po zmergowaniu Pull Requesta powiązane zadanie jest automatycznie zamykane za pomocą mechanizmu Closes.

Linki:

- [Backlog projektu](https://github.com/users/KacperNiewiadomski/projects/2)
- [GitHub Issues](https://github.com/KacperNiewiadomski/devops-product-catalog/issues?q=is%3Aissue)
- [Pull Requests](https://github.com/KacperNiewiadomski/devops-product-catalog/pulls?q=is%3Apr)
- [GitHub Actions](https://github.com/KacperNiewiadomski/devops-product-catalog/actions)

## Proces CI/CD

```mermaid
flowchart TD
    A[GitHub Projects i Issues] --> B[Feature branch]
    B --> C[Pull Request]
    C --> D[Pipeline CI]
    D --> E{Quality Gate}
    E -->|Niepowodzenie| F[Blokada merge]
    F --> B
    E -->|Powodzenie| G[Merge do main]
    G --> H[Pipeline CI na main]
    H --> I{Wynik CI}
    I -->|Niepowodzenie| J[Brak wdrożenia]
    I -->|Powodzenie| K[Pipeline CD]
    L[GitHub Secrets] --> K
    K --> M[Azure Functions]
    M --> N[Publicznie dostępna aplikacja]
```

## Realizacja wymagań projektu

### Wymagania obowiązkowe

- [x] 1. Taski i backlog projektu
- [x] 2. Repozytorium i Git
- [x] 3. Aplikacja i testy
- [x] 4. Pipeline CI
- [x] 5. Pipeline CD
- [ ] 6. Prezentacja projektu

### Wybrane wymagania dodatkowe

- [x] 7. Konteneryzacja
- [x] 11. Sekrety i bezpieczne przechowywanie danych
- [x] 13. Quality Gate w CI/CD
