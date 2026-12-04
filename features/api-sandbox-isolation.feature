Feature: API - sandbox data isolation and input validation
  As a practice user
  I want sandbox boundaries and input limits enforced
  So that one test run does not affect another and invalid data is rejected

  @api @p1 @smoke @security @isolation @automated
  Scenario: TC-API-001 | Keep a created user visible only in its sandbox
    Given I have two unique sandbox identifiers and a unique user name
    When I create that user with job "QA Engineer" in the first sandbox using POST /api/users
    Then the API responds with 201 Created
    And a search in the first sandbox returns the user
    And the same search in the second sandbox returns no user

  @api @p2 @bva @boundary @regression @automated
  Scenario: TC-API-002 | Accept a user name at the 100-character limit
    Given I have an isolated API sandbox
    When I submit a valid user with a name of exactly 100 characters
    Then the API responds with 201 Created
    And the created user name contains 100 characters

  @api @p2 @bva @boundary @negative @regression @automated
  Scenario: TC-API-003 | Reject a user name one character above the limit
    Given I have an isolated API sandbox
    When I submit a valid user with a name of 101 characters
    Then the API responds with 400 Bad Request
    And the validation error identifies the name field

  @api @p2 @ep @negative @regression @automated
  Scenario: TC-API-004 | Reject a user request with required fields missing
    Given I have an isolated API sandbox
    When I create a user without name or job using POST /api/users
    Then the API responds with 400 Bad Request
    And the validation errors identify both name and job

  # Automation: tests/api/sandbox-isolation.spec.ts.
  # Test data uses unique sandbox IDs; security coverage here is limited to tenant data isolation.
