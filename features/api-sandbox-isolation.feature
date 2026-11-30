Feature: API - sandbox data isolation
  As a practice user
  I want API data isolated by sandbox
  So that one test run does not affect another

  @api @p1 @smoke @regression @automated
  Scenario: TC-API-001 | Keep a created user visible only in its sandbox
    Given I have two unique sandbox identifiers and a unique user name
    When I create that user with job "QA Engineer" in the first sandbox using POST /api/users
    Then the API responds with 201 Created
    And a search in the first sandbox returns the user
    And the same search in the second sandbox returns no user

  # Automation: tests/api/sandbox-isolation.spec.ts.
  # Test data uses a unique name and isolated X-Sandbox headers per run.
