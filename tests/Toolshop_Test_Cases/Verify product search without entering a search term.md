# Verify product search without entering a search term

- **Scenario ID:** SC_06
- **Test Type:** Negative
- **Severity:** Medium
- **Test Case Description:** Verify the application's behavior when the Search button is clicked with an empty search field.
- **Test Steps:**
  1. Open the home page.
  2. Leave the Search field empty.
  3. Click Search.
  4. Observe the product list and any validation message.
- **Test Data:** Search term: empty
- **Expected Result:** The application should handle an empty search safely, without crashing or displaying a misleading error. The catalogue may remain unchanged or show all products, depending on the implemented behavior.
- **Actual Result:** Not Executed
