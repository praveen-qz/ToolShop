# Verify login with an unregistered email address

- **Scenario ID:** SC_58
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify that login is rejected for an email address that is not registered.
- **Test Steps:**
  1. Open the Sign in page.
  2. Enter an email address that is not registered.
  3. Enter any password.
  4. Click Login.
- **Test Data:** Email: unregistered.user@example.test; Password: invalid test password
- **Expected Result:** The application should reject login and should not expose private account information.
- **Actual Result:** Not Executed
