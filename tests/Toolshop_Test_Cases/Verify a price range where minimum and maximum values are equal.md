# Verify a price range where minimum and maximum values are equal

- **Scenario ID:** SC_21
- **Test Type:** Boundary
- **Severity:** Medium
- **Test Case Description:** Verify how the application handles a price range with the same minimum and maximum value.
- **Test Steps:**
  1. Open the home page.
  2. Set the minimum and maximum price controls to the same value, if the slider permits it.
  3. Apply the filter if required.
  4. Review the results.
- **Test Data:** Minimum price = maximum price = one valid slider value
- **Expected Result:** The application should handle the equal-value range consistently. It should show products at that price or a clear empty state, without errors.
- **Actual Result:** Not Executed
