# Verify registration password minimum length

- **Scenario ID:** SC_51
- **Test Type:** Boundary
- **Severity:** High
- **Test Case Description:** Verify that the password length rule is enforced at the minimum boundary.
- **Test Steps:**
  1. Open the registration page.
  2. Enter valid values in all required fields.
  3. Enter a password with 7 characters that otherwise includes the required character types.
  4. Attempt registration.
  5. Repeat with an 8-character password that meets all displayed rules.
- **Test Data:** Password lengths: 7 characters and 8 characters; include uppercase, lowercase, number, and special symbol
- **Expected Result:** A password shorter than the stated minimum of 8 characters should be rejected. A password of 8 characters meeting all displayed rules should pass password validation.
- **Actual Result:** Not Executed
