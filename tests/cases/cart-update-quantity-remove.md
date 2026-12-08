---
id: cart-update-quantity-remove
title: 'Cart quantity can be changed and an item removed'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Add "Combination Pliers" to the cart and open the cart'
    expected: 'The item is listed with quantity 1'
  - action: 'Change the quantity to 3'
    expected: 'The line total becomes 3 x the unit price'
  - action: 'Click the remove (X) button on the line'
    expected: '"The cart is empty. Nothing to display." is shown'
tags:
  - regression
  - cart
  - web
target: web
priority: p1
---
