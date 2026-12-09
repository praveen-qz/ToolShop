# Verify registration password character-composition rules

- **Scenario ID:** SC_52
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify that registration rejects passwords that do not satisfy the displayed composition rules.
- **Test Steps:**
  1. Open the registration page.
  2. Enter valid values in all other required fields.
  3. Try a password with lowercase letters only.
  4. Try a password without a number.
  5. Try a password without a special symbol.
  6. Observe validation for each attempt.
- **Test Data:** Examples: password; Password@; Password1
- **Expected Result:** Passwords that fail one or more displayed rules should be rejected and the missing requirement should be communicated.
- **Actual Result:** Not Executed
