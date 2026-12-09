# Verify that the cart quantity can be decreased

- **Scenario ID:** SC_30
- **Test Type:** Positive
- **Severity:** Medium
- **Test Case Description:** Verify that the quantity of a cart item can be decreased without incorrect totals.
- **Test Steps:**
  1. Add an available product to the cart.
  2. Open the cart.
  3. Increase its quantity to 2.
  4. Decrease its quantity back to 1.
  5. Verify the quantity and total.
- **Test Data:** Product: any available product; Quantity sequence: 1, 2, 1
- **Expected Result:** The cart should show quantity 1 and the total should be recalculated correctly.
- **Actual Result:** Not Executed
