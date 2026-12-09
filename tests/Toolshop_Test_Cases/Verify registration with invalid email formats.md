# Verify registration with invalid email formats

- **Scenario ID:** SC_50
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify that registration rejects common invalid email formats.
- **Test Steps:**
  1. Open the registration page.
  2. Enter valid values in all other required fields.
  3. Test an email without an @ symbol.
  4. Repeat with an email missing the domain portion.
  5. Submit each attempt.
- **Test Data:** Email examples: userexample.com; user@; @example.com
- **Expected Result:** Each invalid email should be rejected with an appropriate validation message and no account should be created.
- **Actual Result:** Not Executed
