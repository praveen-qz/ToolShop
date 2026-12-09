# Verify forgot-password flow with an invalid email format

- **Scenario ID:** SC_63
- **Test Type:** Negative
- **Severity:** Medium
- **Test Case Description:** Verify that the forgot-password form validates an invalid email address.
- **Test Steps:**
  1. Open the Forgot your password page, if available.
  2. Enter an invalid email format such as user@.
  3. Submit the request.
- **Test Data:** Email: user@
- **Expected Result:** The application should reject the invalid email format and display appropriate validation.
- **Actual Result:** Not Executed
