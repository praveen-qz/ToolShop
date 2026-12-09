# Verify cart quantity with a very large value

- **Scenario ID:** SC_33
- **Test Type:** Boundary
- **Severity:** High
- **Test Case Description:** Verify that the cart safely handles a quantity above a reasonable or configured maximum.
- **Test Steps:**
  1. Add an available product to the cart.
  2. Open the cart.
  3. Attempt to enter a very large quantity such as 999999, if direct entry is supported.
  4. Submit the change.
  5. Observe validation and totals.
- **Test Data:** Quantity: 999999
- **Expected Result:** The application should enforce its supported quantity limit or display a validation message. It should not freeze, overflow totals, or save an invalid quantity.
- **Actual Result:** Not Executed
