# Verify contact message at minimum and maximum supported length

- **Scenario ID:** SC_70
- **Test Type:** Boundary
- **Severity:** Medium
- **Test Case Description:** Verify that the contact message field handles its minimum and maximum supported lengths.
- **Test Steps:**
  1. Open the Contact page.
  2. Enter valid values in all other mandatory fields.
  3. Enter a message at the minimum accepted length and submit.
  4. Repeat with a message at the maximum supported length.
  5. Observe validation and display.
- **Test Data:** Message: minimum accepted length; message: maximum accepted length
- **Expected Result:** Messages within supported limits should be accepted. The application should communicate any minimum or maximum length rule clearly.
- **Actual Result:** Not Executed
