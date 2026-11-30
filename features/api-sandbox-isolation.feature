Feature: API sandbox isolation
  As a practice user
  I want API data isolated by sandbox
  So that one test run does not affect another

  Scenario: A user created in one sandbox is hidden from another
    Given I have two unique sandbox identifiers
    When I create a user in the first sandbox with POST /api/users
    Then a search for that user in the first sandbox returns it
    And the same search in the second sandbox does not return it

  # Confirmed manually: X-Sandbox A contained the created user and B did not.
  # Use a unique sandbox id and a unique searchable name in each automated run.
