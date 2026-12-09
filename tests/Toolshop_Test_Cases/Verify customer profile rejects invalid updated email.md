# Verify customer profile rejects invalid updated email

- **Scenario ID:** SC_66
- **Test Type:** Negative
- **Severity:** Medium
- **Test Case Description:** Verify that an invalid email cannot be saved in an editable profile field.
- **Test Steps:**
  1. Log in with a test customer account.
  2. Open the profile page.
  3. Change the email field to an invalid format, if editable.
  4. Save the changes.
  5. Observe validation.
- **Test Data:** Email: invalid-email
- **Expected Result:** The application should reject the invalid email and preserve the last valid profile value.
- **Actual Result:** Not Executed
