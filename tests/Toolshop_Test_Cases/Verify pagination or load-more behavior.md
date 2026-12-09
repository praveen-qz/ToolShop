# Verify pagination or load-more behavior

- **Scenario ID:** SC_23
- **Test Type:** Positive
- **Severity:** Medium
- **Test Case Description:** Verify that the user can move through additional catalogue results when pagination or load-more controls are available.
- **Test Steps:**
  1. Open the home page.
  2. Scroll to the bottom of the product list.
  3. Use the Next page, page number, or Load more control if available.
  4. Verify that additional products are displayed.
  5. Return to the previous page if pagination is provided.
- **Test Data:** Catalogue containing more than one page of products, if available
- **Expected Result:** The next set of products should load correctly without unintended duplicates or missing navigation. If the catalogue fits on one page, record the case as not applicable.
- **Actual Result:** Not Executed
