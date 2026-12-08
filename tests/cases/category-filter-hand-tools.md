---
id: category-filter-hand-tools
title: 'Filtering by the Hammer category shows only hammers'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'On the home page tick the "Hammer" category under Hand Tools'
    expected: 'The grid reloads'
  - action: 'Check the product names'
    expected: 'Every listed name contains "Hammer" (any case)'
tags:
  - regression
  - catalog
  - web
target: web
priority: p2
---
