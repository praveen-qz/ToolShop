# Verify the application does not expose another customer's account data

- **Scenario ID:** SC_84
- **Test Type:** Security
- **Severity:** Critical
- **Test Case Description:** Verify that a logged-in customer can access only their own account information through normal UI navigation.
- **Test Steps:**
  1. Log in using a dedicated test customer account.
  2. Open the profile, favourites, and invoice areas available to that account.
  3. Verify that displayed records belong to the logged-in customer.
  4. Do not modify or attempt to access another customer's records.
- **Test Data:** Dedicated test customer account with its own test data
- **Expected Result:** Only the authenticated customer's permitted information should be displayed. No other customer's personal or order data should be exposed.
- **Actual Result:** Not Executed
