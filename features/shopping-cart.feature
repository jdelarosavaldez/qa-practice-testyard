Feature: Shopping cart
  As a practice user
  I want to add an in-stock product to the cart
  So that I can review its quantity and order total

  Scenario: Add the Mechanical Keyboard to an empty cart
    Given I open the shop in a fresh browser session
    When I add the "Mechanical Keyboard" to the cart
    Then the cart shows the "Mechanical Keyboard" with quantity 1
    And the subtotal is "$89.99"
    And shipping is "FREE"

  # Confirmed manually against the local Node 18 preflight.
  # In automation, scope the repeated Add to cart button to the product card.
