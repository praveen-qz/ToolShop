# Verify that a cart item cannot have a negative quantity

- **Scenario ID:** SC_32
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify that a negative quantity cannot be saved in the cart.
- **Test Steps:**
  1. Add an available product to the cart.
  2. Open the cart.
  3. Attempt to enter -1 in the quantity field, if editable.
  4. Submit the change or move focus away.
  5. Observe the quantity and total.
- **Test Data:** Quantity: -1
- **Expected Result:** The application should reject the negative quantity and preserve a valid cart state.
- **Actual Result:** Not Executed
