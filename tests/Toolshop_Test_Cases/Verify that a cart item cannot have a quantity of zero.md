# Verify that a cart item cannot have a quantity of zero

- **Scenario ID:** SC_31
- **Test Type:** Boundary
- **Severity:** High
- **Test Case Description:** Verify that entering or selecting zero quantity is handled correctly.
- **Test Steps:**
  1. Add an available product to the cart.
  2. Open the cart.
  3. Attempt to change the quantity to 0, if direct entry is supported.
  4. Move focus away from the field or submit the update.
  5. Observe the cart.
- **Test Data:** Quantity: 0
- **Expected Result:** The application should reject zero as an invalid quantity or remove the item only through an explicit remove action. It should not retain a zero-quantity line with an incorrect total.
- **Actual Result:** Not Executed
