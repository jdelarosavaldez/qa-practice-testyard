# Test case standard

Every case has a stable ID and a title that also appears in the Playwright report. The `.feature` files remain human-readable specifications; they are not executed through Cucumber.

## Required fields

| Field | Format | Example |
|---|---|---|
| ID | Sequential per test type: `TC-UI-NNN` or `TC-API-NNN`; never reuse a retired ID | `TC-UI-001` |
| Title | `<ID> | <action and expected outcome>` | `TC-UI-001 | Add an in-stock product to an empty cart and apply free shipping` |
| Type | `@ui` or `@api` scenario tag; also encoded in the ID | `@ui` |
| Priority | `@p1`, `@p2`, or `@p3` | `@p2` |
| Coverage | One or more useful tags such as `@smoke` or `@regression` | `@smoke @regression` |
| Automation | `@draft`, `@manual`, or `@automated` | `@automated` |
| Preconditions and data | State them in `Given`; use fresh or unique data and never real personal data | Fresh browser cart; unique API sandbox IDs and user name |
| Steps and expected results | `When` describes the action; `Then`/`And` assert observable results, including exact values/statuses where relevant | Cart quantity `1`, subtotal `$89.99`, shipping `FREE` |
| Traceability | Add the path to the corresponding Playwright spec below the scenario | `tests/ui/shopping-cart.spec.ts` |

## Priority definitions

- `@p1`: Critical business flow, data isolation, or security boundary; failure blocks release or risks cross-user data.
- `@p2`: Important expected behavior; failure degrades a core feature without exposing data or blocking the whole system.
- `@p3`: Minor behavior or low-impact edge case.

## Rules

1. One Gherkin scenario represents one test case and one primary behavior.
2. Keep the ID and title identical in the feature file and Playwright test title so CI reports are traceable.
3. Make expected results concrete and independently verifiable; avoid outcomes such as “works correctly”.
4. Use `@automated` only when a corresponding Playwright test exists. Keep unverified cases `@draft`.
5. Add the next sequential ID within its type; do not renumber existing cases when files move.

Severity is recorded on a defect after a failure is triaged; it is separate from test priority. Actual result, run status, and evidence belong to the Playwright/CI report, not the static feature specification.
