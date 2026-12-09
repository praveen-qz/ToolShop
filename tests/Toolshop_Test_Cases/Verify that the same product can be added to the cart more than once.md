# Verify that the same product can be added to the cart more than once

- **Scenario ID:** SC_27
- **Test Type:** Positive
- **Severity:** High
- **Test Case Description:** Verify that adding the same product again updates the cart correctly.
- **Test Steps:**
  1. Open an available product detail page.
  2. Add the product to the cart.
  3. Return to the same product.
  4. Add the same product again.
  5. Open the cart and inspect the product rows and quantities.
- **Test Data:** Same product added twice; quantity 1 per action
- **Expected Result:** The cart should represent both additions correctly, either by increasing the existing line quantity or by using separate lines, according to the application's design. The total must be correct.
- **Actual Result:** Not Executed
