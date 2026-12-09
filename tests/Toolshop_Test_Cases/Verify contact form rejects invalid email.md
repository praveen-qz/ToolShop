# Verify contact form rejects invalid email

- **Scenario ID:** SC_69
- **Test Type:** Negative
- **Severity:** Medium
- **Test Case Description:** Verify that the contact form rejects an invalid email address.
- **Test Steps:**
  1. Open the Contact page.
  2. Enter valid values in all fields except email.
  3. Enter an invalid email such as contact@.
  4. Submit the form.
- **Test Data:** Email: contact@
- **Expected Result:** The form should reject the invalid email and should not submit the message.
- **Actual Result:** Not Executed
