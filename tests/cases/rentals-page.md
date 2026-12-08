---
id: rentals-page
title: 'Rentals page lists rentable items'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Open Categories > Rentals'
    expected: 'The Rentals page is shown'
  - action: 'Click the first rental item'
    expected: 'Its product page opens showing the item name, price and description'
tags:
  - regression
  - catalog
  - web
target: web
priority: p3
---
