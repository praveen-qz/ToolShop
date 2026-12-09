# Verify repeated order submission does not create duplicate orders

- **Scenario ID:** SC_46
- **Test Type:** Edge Case
- **Severity:** Critical
- **Test Case Description:** Verify that repeated clicks on the final order submission control do not create duplicate orders.
- **Test Steps:**
  1. Prepare a valid checkout with one product in the cart.
  2. Click the final order submission control once.
  3. If the page is still processing, attempt a second click only if the control remains enabled.
  4. Wait for the response.
  5. Check the order confirmation or order history.
- **Test Data:** One valid checkout; two rapid submit attempts if the UI permits
- **Expected Result:** Only one order should be created for the checkout attempt. The application should prevent duplicate submission or safely handle repeated clicks.
- **Actual Result:** Not Executed
