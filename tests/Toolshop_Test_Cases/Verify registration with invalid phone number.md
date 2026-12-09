# Verify registration with invalid phone number

- **Scenario ID:** SC_55
- **Test Type:** Negative
- **Severity:** Medium
- **Test Case Description:** Verify that the registration form validates an invalid phone number.
- **Test Steps:**
  1. Open the registration page.
  2. Enter valid values in all other required fields.
  3. Enter alphabetic characters or an unsupported short phone number.
  4. Attempt registration.
- **Test Data:** Phone examples: ABCDEFG; 12
- **Expected Result:** The application should reject invalid phone input according to its validation rules and should not create the account.
- **Actual Result:** Not Executed
