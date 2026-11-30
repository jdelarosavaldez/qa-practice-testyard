Feature: Shop - free shipping threshold
  As a practice user
  I want shipping cost to reflect the cart subtotal
  So that the free-shipping rule is applied at the correct boundary

  @ui @p2 @bva @boundary @regression @automated
  Scenario: TC-UI-002 | Charge shipping below the free-shipping threshold
    Given I open the shop in a fresh browser session with an empty cart
    When I add "Testing JavaScript" for "$29.00"
    And I add "Desk Lamp" for "$27.00"
    And I add "Indoor Plant" for "$18.50"
    Then the subtotal is "$74.50"
    And shipping is "$5.99"

  @ui @p2 @bva @boundary @regression @automated
  Scenario: TC-UI-003 | Apply free shipping at the threshold
    Given I open the shop in a fresh browser session with an empty cart
    When I add "Clean Code" for "$32.00"
    And I add "Wireless Mouse" for "$24.50"
    And I add "Indoor Plant" for "$18.50"
    Then the subtotal is "$75.00"
    And shipping is "FREE"

  @ui @p2 @bva @boundary @regression @automated
  Scenario: TC-UI-004 | Keep free shipping above the threshold
    Given I open the shop in a fresh browser session with an empty cart
    When I add "The Pragmatic Programmer" for "$41.50"
    And I add "Standing Desk Mat" for "$34.00"
    Then the subtotal is "$75.50"
    And shipping is "FREE"

  # Automation: tests/ui/shipping-boundaries.spec.ts.
  # Values exercise the closest supported subtotals below ($74.50), at ($75.00), and above ($75.50).
