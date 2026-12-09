# Verify contact form attachment upload with an unsupported file

- **Scenario ID:** SC_73
- **Test Type:** Negative
- **Severity:** Medium
- **Test Case Description:** Verify that the contact form rejects an unsupported attachment type when file upload is available.
- **Test Steps:**
  1. Open the Contact page.
  2. Enter valid contact details.
  3. Attempt to attach an unsupported file type, such as an executable file.
  4. Observe the upload control and validation.
- **Test Data:** Attachment: unsupported .exe test file
- **Expected Result:** The application should reject the unsupported file and should not upload or submit it as an accepted attachment.
- **Actual Result:** Not Executed
