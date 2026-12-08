---
id: invoices-list
title: 'Customer can see past invoices'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'Signed in with the demo customer account shown on the login page (customer@practicesoftwaretesting.com)'
steps:
  - action: 'Open My account > Invoices'
    expected: 'A table of invoices with invoice number, date and total is shown'
  - action: 'Click Details on the first invoice'
    expected: 'The invoice page lists the ordered products and the total'
tags:
  - regression
  - account
  - web
target: web
priority: p2
---
