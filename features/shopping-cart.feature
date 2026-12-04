Feature: Shop - shopping cart totals
  As a practice user
  I want to add an in-stock product to the cart
  So that I can review its quantity and order total

  @ui @p2 @smoke @regression @automated
  Scenario: TC-UI-001 | Add an in-stock product to an empty cart and apply free shipping
    Given I open the shop in a fresh browser session with an empty cart
    When I add the "Mechanical Keyboard" to the cart
    Then the cart shows the "Mechanical Keyboard" with quantity 1
    And the subtotal is "$89.99"
    And shipping is "FREE"

  # Automation: tests/ui/shopping-cart.spec.ts.
  # The Add to cart button is scoped to the matching product card.
