# Verify forgot-password flow with a registered email

- **Scenario ID:** SC_62
- **Test Type:** Positive
- **Severity:** High
- **Test Case Description:** Verify that the forgot-password flow accepts a registered email address and provides the expected response.
- **Test Steps:**
  1. Open the Sign in page.
  2. Select the Forgot your password option, if available.
  3. Enter a registered test email address.
  4. Submit the request.
  5. Observe the confirmation message.
- **Test Data:** Registered test email address
- **Expected Result:** The application should display a safe confirmation that follows its password-reset workflow. Do not assume an email was delivered unless it can be verified.
- **Actual Result:** Not Executed
