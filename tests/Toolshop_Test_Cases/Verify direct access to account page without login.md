# Verify direct access to account page without login

- **Scenario ID:** SC_77
- **Test Type:** Negative
- **Severity:** Critical
- **Test Case Description:** Verify that a user who is not logged in cannot access protected account information.
- **Test Steps:**
  1. Log out or open a new private browser session.
  2. Enter the account page URL directly, if known from the application navigation.
  3. Press Enter.
  4. Observe the response.
- **Test Data:** Unauthenticated browser session; account page URL
- **Expected Result:** The application should redirect the user to login or show an access restriction. Private account information must not be displayed.
- **Actual Result:** Not Executed
