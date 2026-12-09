# Verify checkout with invalid email format

- **Scenario ID:** SC_41
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify that checkout rejects an incorrectly formatted email address.
- **Test Steps:**
  1. Add an available product to the cart.
  2. Open checkout.
  3. Enter otherwise valid details.
  4. Enter an invalid email such as user@ or user.example.com.
  5. Attempt to continue or submit.
- **Test Data:** Email: user@
- **Expected Result:** The application should display email validation and prevent checkout until a valid email address is entered.
- **Actual Result:** Not Executed
