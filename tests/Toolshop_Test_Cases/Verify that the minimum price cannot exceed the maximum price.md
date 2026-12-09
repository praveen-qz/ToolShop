# Verify that the minimum price cannot exceed the maximum price

- **Scenario ID:** SC_22
- **Test Type:** Negative
- **Severity:** Medium
- **Test Case Description:** Verify that the price-range control prevents or safely handles an invalid range.
- **Test Steps:**
  1. Open the home page.
  2. Attempt to move the minimum price above the maximum price, if the control allows the action.
  3. Observe the slider values and product results.
- **Test Data:** Invalid range: minimum price greater than maximum price
- **Expected Result:** The application should prevent an invalid range or correct it safely. It should not show contradictory results or crash.
- **Actual Result:** Not Executed
