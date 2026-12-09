# Verify checkout order total calculation

- **Scenario ID:** SC_45
- **Test Type:** Positive
- **Severity:** Critical
- **Test Case Description:** Verify that the checkout total correctly reflects product prices, quantities, and any displayed charges.
- **Test Steps:**
  1. Add two different products to the cart.
  2. Set one product quantity to 2.
  3. Record each product price and quantity.
  4. Open checkout.
  5. Compare the displayed subtotal and total with a manual calculation and any displayed tax or shipping charges.
- **Test Data:** Two products; one item quantity 2; prices shown by the application
- **Expected Result:** The subtotal and final total should match the sum of line totals and all explicitly displayed charges. Currency formatting should be consistent.
- **Actual Result:** Not Executed
