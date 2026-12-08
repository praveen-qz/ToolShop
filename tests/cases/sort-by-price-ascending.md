---
id: sort-by-price-ascending
title: 'Products can be sorted by price, low to high'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'On the home page choose "Price (Low - High)" in Sort'
    expected: 'The grid reloads'
  - action: 'Compare the prices on the first page'
    expected: 'Each price is greater than or equal to the one before it'
tags:
  - regression
  - catalog
  - web
target: web
priority: p2
---
