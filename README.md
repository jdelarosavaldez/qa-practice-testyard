# QA Practice · TestYard

A practice project using **Playwright + TypeScript + the Page Object Model**. It includes a local copy of TestYard so the tests can be run and reviewed from this repository. The Gherkin files in `features/` document the scenarios; the project does not use Cucumber or a BDD runner.

## Requirements

- Docker with Docker Compose
- Git

## Run the tests

```bash
docker compose up --build --abort-on-container-exit --exit-code-from e2e e2e
```

Compose starts TestYard, waits for `/api/health` to respond, and runs the Playwright suite in Chromium. The HTML and JUnit reports, along with Playwright's JSON report, are saved in `playwright-report/` and `test-results/` as an Actions artifact.

For completed push and manual workflow runs on `develop` or `main`, CI creates an allowlisted summary containing case IDs, titles, outcomes, durations, and counts, then publishes it to the `qa-evidence` branch so the portfolio can update its results dashboard. The summary excludes traces, screenshots, logs, and request data. Review the original detailed results in the Actions artifact.

To start TestYard manually, run only the app:

```bash
docker compose up --build testyard
```

Then visit <http://localhost:3000>. Stop it with `docker compose down`.

## Structure

- `app/testyard/`: upstream TestYard application, licensed under MIT, with its source commit documented.
- `features/`: Gherkin scenarios used as documentation; see the [test case standard](docs/test-case-standard.md), [test case catalog](docs/test-case-catalog.md), and [test plan](docs/test-plan.md).
- `tests/pages/`: Page Objects.
- `tests/ui/` and `tests/api/`: executable Playwright tests.
- `compose.yaml`: app and test runner, without Selenium Grid.

Tests run locally or in CI with Compose. The TestYard interface is not modified for testing.
