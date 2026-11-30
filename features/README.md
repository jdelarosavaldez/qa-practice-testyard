# Scenario documentation

These `.feature` files document the cases; they are not executed by Cucumber or another BDD runner. Playwright + TypeScript executes the automated checks separately.

See [Test case standard](../docs/test-case-standard.md) for the required ID, title, tags, preconditions, test data, expected results, and traceability format.

- Keep one observable behavior per scenario.
- Use `@draft` while a case is unverified; replace it with `@automated` when its Playwright test exists. CI reports the result of each run.
- Keep the scenario title and ID aligned with the Playwright test title.
- Document the matching Playwright path in a short comment under each scenario.
