# Verify the minimum price-range boundary

- **Scenario ID:** SC_19
- **Test Type:** Boundary
- **Severity:** Medium
- **Test Case Description:** Verify that the price filter works when the minimum slider value is selected.
- **Test Steps:**
  1. Open the home page.
  2. Locate the Price Range slider.
  3. Move the minimum price control to its lowest available value.
  4. Apply the filter if an Apply action is provided.
  5. Review the displayed products.
- **Test Data:** Minimum price: lowest available slider value
- **Expected Result:** The application should accept the minimum boundary and display products that satisfy the selected price range.
- **Actual Result:** Not Executed
