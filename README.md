# QA Practice · TestYard

Proyecto de práctica con **Playwright + TypeScript + Page Object Model**. Incluye una copia local de TestYard para ejecutar y revisar las pruebas desde este repo. Los archivos Gherkin en `features/` describen los casos; no se usa Cucumber ni un runner BDD.

## Requisitos

- Docker con Docker Compose
- Git

## Ejecutar las pruebas

```bash
docker compose up --build --abort-on-container-exit --exit-code-from e2e e2e
```

Compose inicia TestYard, espera a que responda `/api/health` y ejecuta la suite Playwright en Chromium. El HTML report queda en `playwright-report/` y el resultado JUnit en `test-results/`.

Para abrir TestYard manualmente, inicia solo la app:

```bash
docker compose up --build testyard
```

Luego visita <http://localhost:3000>. Para detenerlo, usa `docker compose down`.

## Estructura

- `app/testyard/`: aplicación TestYard upstream con licencia MIT y referencia de commit.
- `features/`: escenarios Gherkin como documentación; estándar QA en [`docs/test-case-standard.md`](docs/test-case-standard.md), catálogo en [`docs/test-case-catalog.md`](docs/test-case-catalog.md) y alcance en [`docs/test-plan.md`](docs/test-plan.md).
- `tests/pages/`: Page Objects.
- `tests/ui/` y `tests/api/`: pruebas ejecutables Playwright.
- `compose.yaml`: app y runner de pruebas, sin Selenium Grid.

Las pruebas se validan en local o CI con Compose. La interfaz de TestYard no se modifica para las pruebas.
