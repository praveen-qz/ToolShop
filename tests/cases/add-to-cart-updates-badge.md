---
id: add-to-cart-updates-badge
title: 'Adding products updates the cart badge'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Open "Combination Pliers" and click Add to cart'
    expected: '"Product added to shopping cart." is shown and the cart badge shows 1'
  - action: 'Open "Bolt Cutters" and click Add to cart'
    expected: 'The cart badge shows 2'
tags:
  - smoke
  - cart
  - web
target: web
priority: p0
---
