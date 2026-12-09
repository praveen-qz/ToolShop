# Verify checkout required-field validation

- **Scenario ID:** SC_40
- **Test Type:** Negative
- **Severity:** Critical
- **Test Case Description:** Verify that checkout does not proceed when mandatory fields are left blank.
- **Test Steps:**
  1. Add an available product to the cart.
  2. Open checkout.
  3. Leave all required fields empty.
  4. Attempt to continue or submit the order.
  5. Review validation messages.
- **Test Data:** Required checkout fields: blank
- **Expected Result:** The application should block submission and identify the required fields. No order should be created.
- **Actual Result:** Not Executed
