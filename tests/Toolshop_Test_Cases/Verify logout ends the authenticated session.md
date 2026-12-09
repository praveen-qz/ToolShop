# Verify logout ends the authenticated session

- **Scenario ID:** SC_61
- **Test Type:** Positive
- **Severity:** Critical
- **Test Case Description:** Verify that a logged-in customer can log out and cannot access protected account pages using the ended session.
- **Test Steps:**
  1. Log in with a valid customer account.
  2. Open the account page.
  3. Click Logout.
  4. Verify that the user is returned to a public or login page.
  5. Use browser Back to try to revisit the account page.
- **Test Data:** Valid customer account
- **Expected Result:** The user should be logged out. Protected account information should not remain accessible through the ended session.
- **Actual Result:** Not Executed
