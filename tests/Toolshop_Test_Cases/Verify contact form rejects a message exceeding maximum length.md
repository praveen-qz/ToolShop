# Verify contact form rejects a message exceeding maximum length

- **Scenario ID:** SC_71
- **Test Type:** Boundary
- **Severity:** Low
- **Test Case Description:** Verify that the contact form handles a message longer than the supported maximum.
- **Test Steps:**
  1. Open the Contact page.
  2. Enter valid values in all other fields.
  3. Paste a message exceeding the supported maximum length by one character or more.
  4. Attempt to submit.
- **Test Data:** Message length: maximum supported length + 1 character
- **Expected Result:** The application should enforce the maximum length or display a clear validation message without crashing.
- **Actual Result:** Not Executed
