# Test case catalog

| ID | Title | Type | Priority | Technique / coverage | Status | Feature | Playwright |
|---|---|---|---|---|---|---|---|
| TC-UI-001 | Add an in-stock product to an empty cart and apply free shipping | UI | P2 | Smoke, positive | Automated | [`shopping-cart.feature`](../features/shopping-cart.feature) | [`shopping-cart.spec.ts`](../tests/ui/shopping-cart.spec.ts) |
| TC-UI-002 | Charge shipping below the free-shipping threshold | UI | P2 | BVA, boundary, regression | Automated | [`shipping-boundaries.feature`](../features/shipping-boundaries.feature) | [`shipping-boundaries.spec.ts`](../tests/ui/shipping-boundaries.spec.ts) |
| TC-UI-003 | Apply free shipping at the threshold | UI | P2 | BVA, boundary, regression | Automated | [`shipping-boundaries.feature`](../features/shipping-boundaries.feature) | [`shipping-boundaries.spec.ts`](../tests/ui/shipping-boundaries.spec.ts) |
| TC-UI-004 | Keep free shipping above the threshold | UI | P2 | BVA, boundary, regression | Automated | [`shipping-boundaries.feature`](../features/shipping-boundaries.feature) | [`shipping-boundaries.spec.ts`](../tests/ui/shipping-boundaries.spec.ts) |
| TC-API-001 | Keep a created user visible only in its sandbox | API | P1 | Risk-based, security, isolation | Automated | [`api-sandbox-isolation.feature`](../features/api-sandbox-isolation.feature) | [`sandbox-isolation.spec.ts`](../tests/api/sandbox-isolation.spec.ts) |
| TC-API-002 | Accept a user name at the 100-character limit | API | P2 | BVA, boundary, positive | Automated | [`api-sandbox-isolation.feature`](../features/api-sandbox-isolation.feature) | [`sandbox-isolation.spec.ts`](../tests/api/sandbox-isolation.spec.ts) |
| TC-API-003 | Reject a user name one character above the limit | API | P2 | BVA, boundary, negative | Automated | [`api-sandbox-isolation.feature`](../features/api-sandbox-isolation.feature) | [`sandbox-isolation.spec.ts`](../tests/api/sandbox-isolation.spec.ts) |
| TC-API-004 | Reject a user request with required fields missing | API | P2 | EP, negative | Automated | [`api-sandbox-isolation.feature`](../features/api-sandbox-isolation.feature) | [`sandbox-isolation.spec.ts`](../tests/api/sandbox-isolation.spec.ts) |

IDs are stable and sequential per type. Add the next number when introducing a case; do not renumber an existing case when its title or file changes. The `Automated` label means the executable check exists; run status and evidence belong to the CI report.
