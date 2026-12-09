# Verify product search with special characters

- **Scenario ID:** SC_10
- **Test Type:** Negative
- **Severity:** Medium
- **Test Case Description:** Verify that special characters in the search field are handled safely.
- **Test Steps:**
  1. Open the home page.
  2. Enter a search term containing characters such as @#$%^&*().
  3. Click Search.
  4. Observe the result and application behavior.
- **Test Data:** Search term: @#$%^&*()
- **Expected Result:** The application should safely handle the input without crashing, exposing an error page, or executing unintended behavior.
- **Actual Result:** Not Executed
