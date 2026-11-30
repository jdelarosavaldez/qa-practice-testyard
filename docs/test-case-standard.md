# QA test design and development standard

This repository uses an evidence-based QA workflow aligned with selected ISTQB CTFL v4.0.1 concepts. It is a project standard, not a claim of complete ISTQB syllabus coverage or certification. CTFL identifies equivalence partitioning, boundary value analysis, decision table testing, and state transition testing as black-box techniques. We apply the techniques that fit each behavior and record the choice in the case tags and catalog. [Official CTFL v4.0.1 syllabus](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)

## Test case fields

| Field | Standard | Example |
|---|---|---|
| ID | Stable, sequential by test type: `TC-UI-NNN`, `TC-API-NNN` | `TC-API-003` |
| Title | `<ID> | <action and expected outcome>`; identical in Gherkin and Playwright | `TC-API-003 | Reject a user name one character above the limit` |
| Type | `@ui` or `@api` | `@api` |
| Priority | `@p1`, `@p2`, or `@p3`; risk and business impact | `@p1` for cross-sandbox data exposure |
| Design technique | `@bva`, `@ep`, `@decision_table`, or `@state_transition` when applicable | `@bva @boundary` |
| Coverage | Use meaningful labels such as `@smoke`, `@regression`, `@negative`, `@security` | `@negative @regression` |
| Automation status | `@draft`, `@manual`, or `@automated` | `@automated` only when the matching test exists and passes |
| Preconditions and data | Given explicitly; use fresh state, unique records, and synthetic data | Isolated sandbox; 100-character user name |
| Steps | One behavior per scenario; `When` describes the action | Submit a name of 101 characters |
| Expected result | Observable, specific, and independently verifiable; assert status and exact values | `400 Bad Request`; field `name` reported |
| Traceability | Link the case to its Playwright spec and the catalog | `tests/api/sandbox-isolation.spec.ts` |

The test report records actual result, pass/fail status, evidence, and CI run. Do not store a predicted result as executed evidence. Severity is assigned to a defect after triage; it is separate from test priority.

## Design techniques

- **Equivalence partitioning (`@ep`)**: cover representative valid and invalid classes, such as complete versus missing required fields.
- **Boundary value analysis (`@bva @boundary`)**: cover below, exactly at, and above a rule. For fixed-price cart data, use the closest constructible totals; the shipping tests use `$74.50`, `$75.00`, and `$75.50` around the `$75.00` threshold. The API tests use the 100- and 101-character name limits.
- **Decision tables (`@decision_table`)**: add when multiple conditions determine a result, such as checkout acceptance by email, stock, and cart state.
- **State transitions (`@state_transition`)**: add when the workflow has distinct states and allowed/blocked transitions, such as checkout order status.
- **Risk-based priority**: prioritize tenant isolation, data integrity, and critical user journeys before cosmetic behavior.

Use a small set of meaningful cases. Do not add technique tags just for appearance; the catalog should state what each test actually covers.

## Development and execution rules

1. Use Playwright + TypeScript with strict type checking and Page Objects for reusable page interactions; keep assertions in specs.
2. Prefer accessible roles, labels, and names; use `data-testid` only where a stable user-facing locator is unavailable. Scope repeated controls to their product or component.
3. Do not use fixed sleeps. Wait on a locator, URL, or response condition.
4. Give every test isolated browser state or a unique API sandbox. Generate unique test data and never use real personal or production data.
5. Keep TestYard source/license attribution intact. Pin Playwright and the matching browser image version; commit the lockfile.
6. Run typecheck and Playwright in CI for PRs and pushes to `develop`/`main`. Preserve the HTML/JUnit reports and link any portfolio result to the actual CI run.
7. Use `feat/`, `fix/`, or `docs/` branches and review changes through a PR into `develop`; `main` is the release baseline.

## Current scope and limits

| Area | Current evidence | Known gap |
|---|---|---|
| UI behavior | Product addition, cart totals, and shipping at `$74.50`, `$75.00`, `$75.50` | Additional checkout and stock limits |
| API input validation | Names of 100 and 101 characters; missing required fields | More fields and malformed payload classes |
| Security | `X-Sandbox` isolation: created user is visible only in its sandbox | Not a full security assessment; authentication/authorization, rate limiting, injection, and abuse cases are not covered |
| Browsers | Chromium in CI | Firefox and WebKit |
| Nonfunctional | None claimed | Accessibility audit, performance/load, compatibility, and resilience |

Only mark coverage complete when a matching test and execution evidence exist. Track additional tests as `@draft` until the target behavior is confirmed.
