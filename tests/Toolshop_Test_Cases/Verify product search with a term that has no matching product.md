# Verify product search with a term that has no matching product

- **Scenario ID:** SC_07
- **Test Type:** Negative
- **Severity:** Medium
- **Test Case Description:** Verify that a clear no-results state is shown for a search term that does not match any product.
- **Test Steps:**
  1. Open the home page.
  2. Enter a random term that is not expected to match a product, such as QZX-ITEM-999.
  3. Click Search.
  4. Observe the results area.
- **Test Data:** Search term: QZX-ITEM-999
- **Expected Result:** No unrelated products should be returned. A clear empty-results message or empty result state should be displayed.
- **Actual Result:** Not Executed
