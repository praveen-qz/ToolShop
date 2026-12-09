# Verify that removing the last cart item displays an empty cart

- **Scenario ID:** SC_35
- **Test Type:** Boundary
- **Severity:** Medium
- **Test Case Description:** Verify that removing the only item leaves the cart in a clear empty state.
- **Test Steps:**
  1. Add one available product to the cart.
  2. Open the cart.
  3. Remove the product.
  4. Verify the cart page and total.
- **Test Data:** Cart containing exactly one product
- **Expected Result:** The cart should show an empty-cart state, with no stale product row or non-zero item subtotal.
- **Actual Result:** Not Executed
