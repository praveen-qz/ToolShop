# Verify checkout with invalid postal code

- **Scenario ID:** SC_42
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify that checkout validates a postal code that does not match the selected country or supported format.
- **Test Steps:**
  1. Add an available product to the cart.
  2. Open checkout.
  3. Select a country with a known postal-code format.
  4. Enter an invalid postal code such as ABCDE12345 where inappropriate for the selected country.
  5. Attempt to continue.
- **Test Data:** Postal code: ABCDE12345; Country: select a country whose postal format does not accept this value
- **Expected Result:** The application should validate the postal code according to the selected country or clearly report that the value is invalid.
- **Actual Result:** Not Executed
