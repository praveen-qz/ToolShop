# Verify registration with an already registered email address

- **Scenario ID:** SC_49
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify that the application does not create a second account using an existing email address.
- **Test Steps:**
  1. Open the registration page.
  2. Enter valid customer details.
  3. Use an email address that is already registered in the test environment.
  4. Complete the remaining required fields with valid values.
  5. Click Register.
- **Test Data:** Email: an existing test account email
- **Expected Result:** The application should reject duplicate registration and show a suitable message. The existing account should remain unchanged.
- **Actual Result:** Not Executed
