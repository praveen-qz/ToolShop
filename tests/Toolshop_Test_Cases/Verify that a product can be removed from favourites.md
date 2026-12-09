# Verify that a product can be removed from favourites

- **Scenario ID:** SC_25
- **Test Type:** Positive
- **Severity:** Medium
- **Test Case Description:** Verify that a customer can remove a previously favourited product.
- **Test Steps:**
  1. Log in with a customer account that has at least one favourite product.
  2. Open the favourites area.
  3. Select Remove from favourites for one product.
  4. Refresh the page.
  5. Verify that the product is no longer listed.
- **Test Data:** Customer account with one favourited product
- **Expected Result:** The selected product should be removed from favourites and should remain removed after refresh.
- **Actual Result:** Not Executed
