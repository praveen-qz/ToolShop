---
id: checkout-cash-on-delivery
title: 'Signed-in customer can place an order paying cash on delivery'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'Signed in with the demo customer account shown on the login page (customer@practicesoftwaretesting.com)'
steps:
  - action: 'Add "Combination Pliers" to the cart, open the cart and click Proceed to checkout'
    expected: 'The sign-in step says the customer is already logged in'
  - action: 'Click Proceed to checkout, fill in any missing billing address fields and click Proceed to checkout'
    expected: 'The Payment step is shown'
  - action: 'Choose "Cash on Delivery" and click Confirm'
    expected: '"Payment was successful" is shown'
  - action: 'Click Confirm again'
    expected: '"Thanks for your order! Your invoice number is INV-..." is shown'
tags:
  - smoke
  - checkout
  - web
target: web
priority: p0
---
