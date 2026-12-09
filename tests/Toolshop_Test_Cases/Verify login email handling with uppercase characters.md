# Verify login email handling with uppercase characters

- **Scenario ID:** SC_60
- **Test Type:** Boundary
- **Severity:** Medium
- **Test Case Description:** Verify that login handles uppercase characters in an email address consistently.
- **Test Steps:**
  1. Open the Sign in page.
  2. Enter a registered email address using uppercase letters.
  3. Enter the correct password.
  4. Click Login.
- **Test Data:** Email: uppercase version of a registered email; correct password
- **Expected Result:** Email handling should follow standard case-insensitive email matching or the application's documented behavior. The user should not be incorrectly locked out due only to letter case.
- **Actual Result:** Not Executed
