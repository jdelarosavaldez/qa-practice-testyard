# Test case catalog

| ID | Title | Type | Priority | Coverage | Status | Gherkin | Playwright |
|---|---|---|---|---|---|---|---|
| TC-UI-001 | Add an in-stock product to an empty cart and apply free shipping | UI | P2 | Smoke, Regression | Automated | [`shopping-cart.feature`](../features/shopping-cart.feature) | [`shopping-cart.spec.ts`](../tests/ui/shopping-cart.spec.ts) |
| TC-API-001 | Keep a created user visible only in its sandbox | API | P1 | Smoke, Regression | Automated | [`api-sandbox-isolation.feature`](../features/api-sandbox-isolation.feature) | [`sandbox-isolation.spec.ts`](../tests/api/sandbox-isolation.spec.ts) |

IDs are stable and sequential per test type. Add the next number when introducing a new case; do not renumber an existing case when its title or file changes.
