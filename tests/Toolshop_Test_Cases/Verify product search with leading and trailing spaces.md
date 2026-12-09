# Verify product search with leading and trailing spaces

- **Scenario ID:** SC_08
- **Test Type:** Boundary
- **Severity:** Low
- **Test Case Description:** Verify that extra spaces around a valid product search term do not cause incorrect results.
- **Test Steps:**
  1. Open the home page.
  2. Enter a valid product name with spaces before and after it.
  3. Click Search.
  4. Compare the results with a search using the same name without extra spaces.
- **Test Data:** Search term: three leading spaces + valid product name + three trailing spaces
- **Expected Result:** The application should trim or safely handle surrounding spaces and return the expected matching product.
- **Actual Result:** Not Executed
