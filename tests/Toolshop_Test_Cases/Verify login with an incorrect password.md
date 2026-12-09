# Verify login with an incorrect password

- **Scenario ID:** SC_57
- **Test Type:** Negative
- **Severity:** Critical
- **Test Case Description:** Verify that login is rejected when the password is incorrect.
- **Test Steps:**
  1. Open the Sign in page.
  2. Enter a registered email address.
  3. Enter an incorrect password.
  4. Click Login.
  5. Observe the response.
- **Test Data:** Registered email; incorrect password
- **Expected Result:** Login should fail with a safe and understandable error message. The user should not gain access to the account.
- **Actual Result:** Not Executed
