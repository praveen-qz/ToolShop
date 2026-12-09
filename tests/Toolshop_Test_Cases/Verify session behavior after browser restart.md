# Verify session behavior after browser restart

- **Scenario ID:** SC_78
- **Test Type:** Edge Case
- **Severity:** Medium
- **Test Case Description:** Verify that authentication and cart state behave consistently after closing and reopening the browser.
- **Test Steps:**
  1. Log in with a test customer account.
  2. Add a product to the cart.
  3. Close the browser completely.
  4. Reopen the browser and navigate to the Toolshop site.
  5. Check login and cart state.
- **Test Data:** Test customer account; one cart product
- **Expected Result:** The application should follow its intended session-persistence rules. It should not expose a stale authenticated session unexpectedly or corrupt cart contents.
- **Actual Result:** Not Executed
