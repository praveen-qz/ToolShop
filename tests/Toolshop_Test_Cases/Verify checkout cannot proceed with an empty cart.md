# Verify checkout cannot proceed with an empty cart

- **Scenario ID:** SC_38
- **Test Type:** Negative
- **Severity:** Critical
- **Test Case Description:** Verify that the application prevents checkout when the cart contains no products.
- **Test Steps:**
  1. Open the cart with no products added.
  2. Click the checkout or proceed action if it is visible.
  3. Observe the application response.
- **Test Data:** Cart: empty
- **Expected Result:** The application should prevent creation of an order from an empty cart and should show an appropriate message or keep checkout unavailable.
- **Actual Result:** Not Executed
