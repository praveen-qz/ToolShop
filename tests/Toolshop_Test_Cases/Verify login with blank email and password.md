# Verify login with blank email and password

- **Scenario ID:** SC_59
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify that login is blocked when both credential fields are empty.
- **Test Steps:**
  1. Open the Sign in page.
  2. Leave email and password blank.
  3. Click Login.
  4. Review the validation messages.
- **Test Data:** Email: blank; Password: blank
- **Expected Result:** The application should not authenticate the user and should display required-field validation.
- **Actual Result:** Not Executed
