# Verify checkout with valid customer and delivery details

- **Scenario ID:** SC_39
- **Test Type:** Positive
- **Severity:** Critical
- **Test Case Description:** Verify that a customer can complete checkout using valid details and an available safe demo payment option.
- **Test Steps:**
  1. Log in with a valid customer account or follow the application's supported guest flow.
  2. Add an available product to the cart.
  3. Open checkout.
  4. Enter all required customer and delivery details using valid test data.
  5. Select an available demo payment method.
  6. Review the order and submit it once.
  7. Verify the confirmation or invoice page.
- **Test Data:** Valid demo customer details; valid delivery address; one available product; demo payment method
- **Expected Result:** The application should accept valid details, create the order successfully, and display an order confirmation or invoice reference. Do not use real payment details.
- **Actual Result:** Not Executed
