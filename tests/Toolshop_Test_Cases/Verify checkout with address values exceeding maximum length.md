# Verify checkout with address values exceeding maximum length

- **Scenario ID:** SC_44
- **Test Type:** Boundary
- **Severity:** Medium
- **Test Case Description:** Verify that checkout rejects or safely limits address values that exceed the supported field length.
- **Test Steps:**
  1. Add an available product to the cart.
  2. Open checkout.
  3. Enter a valid address except for one field.
  4. Paste a value longer than the field's supported maximum.
  5. Attempt to continue.
- **Test Data:** Address field: maximum supported length + 1 character
- **Expected Result:** The application should enforce the field limit or show a clear validation message. It should not break the page or silently corrupt the address.
- **Actual Result:** Not Executed
