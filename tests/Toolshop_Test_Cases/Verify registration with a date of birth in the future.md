# Verify registration with a date of birth in the future

- **Scenario ID:** SC_53
- **Test Type:** Negative
- **Severity:** Medium
- **Test Case Description:** Verify that the registration form rejects a future date of birth.
- **Test Steps:**
  1. Open the registration page.
  2. Enter valid values in all other required fields.
  3. Enter a date of birth later than today's date.
  4. Attempt registration.
- **Test Data:** Date of birth: a date one day in the future
- **Expected Result:** The application should reject a future date of birth and display a suitable validation message.
- **Actual Result:** Not Executed
