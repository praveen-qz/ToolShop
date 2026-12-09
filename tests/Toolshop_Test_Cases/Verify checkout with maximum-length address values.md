# Verify checkout with maximum-length address values

- **Scenario ID:** SC_43
- **Test Type:** Boundary
- **Severity:** Medium
- **Test Case Description:** Verify that checkout safely accepts address values at the maximum supported field length.
- **Test Steps:**
  1. Add an available product to the cart.
  2. Open checkout.
  3. Enter valid customer details.
  4. Enter address fields using values at the field's maximum permitted length.
  5. Continue to the next checkout step.
- **Test Data:** Address fields: values at the UI or documented maximum length
- **Expected Result:** Values within the supported maximum should be accepted and displayed without truncation or layout issues. If the limit is unknown, record the observed limit and test around it.
- **Actual Result:** Not Executed
