# Verify registration date-of-birth boundary values

- **Scenario ID:** SC_54
- **Test Type:** Boundary
- **Severity:** Medium
- **Test Case Description:** Verify date-of-birth handling for valid and invalid calendar boundary dates.
- **Test Steps:**
  1. Open the registration page.
  2. Enter a valid date such as 2000-02-29 and submit with other valid data.
  3. Repeat with an impossible date such as 2001-02-29.
  4. Repeat with an invalid format such as 31-12-2000.
- **Test Data:** Dates: 2000-02-29; 2001-02-29; 31-12-2000
- **Expected Result:** A valid leap date should be accepted if it meets age rules. Impossible dates and unsupported formats should be rejected.
- **Actual Result:** Not Executed
