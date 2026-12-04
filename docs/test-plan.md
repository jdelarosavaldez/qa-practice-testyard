# Initial test plan

## Purpose

Check a small, risk-based set of observable UI and API behaviors against a local, reproducible TestYard instance.

## Scope

- UI: product addition, cart totals, and free-shipping threshold values `$74.50`, `$75.00`, and `$75.50` (closest totals available from the seeded products).
- API: sandbox data isolation, maximum user-name length, and required-field validation.
- Gherkin: numbered case specifications in `features/`; documentation only, not run by Cucumber.
- Automation: Playwright + TypeScript with POM; CI runs Chromium in Docker Compose.

## Test design coverage

- Boundary value analysis: cart totals `$74.50`, `$75.00`, and `$75.50`; user-name lengths 100 and 101.
- Equivalence partitioning: valid versus missing required API fields.
- Risk-based security case: verify `X-Sandbox` data separation.
- See the [case catalog](test-case-catalog.md) and [QA development standard](test-case-standard.md) for IDs, priorities, and conventions.

## Preconditions

- TestYard source and MIT attribution are recorded.
- `/api/health` is healthy before the runner starts.
- Each UI test starts with an empty cart; each API test uses unique sandbox IDs.
- Test data is synthetic. No tests use the public TestYard demo.

## Reporting and exit criteria

- Typecheck and all in-scope Playwright checks pass in CI.
- Preserve HTML/JUnit artifacts; report actual counts, failures, and a link to the CI run.
- Keep the portfolio dashboard pending until it consumes a real CI result.
- Record known limits: only Chromium is currently covered; security, accessibility, performance, and cross-browser testing are not comprehensive.
