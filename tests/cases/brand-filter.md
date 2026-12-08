---
id: brand-filter
title: 'Filtering by brand narrows the product list'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'On the home page note the products on the first page, then tick one brand under By brand'
    expected: 'The grid reloads with a different, non-empty list'
  - action: 'Untick the brand'
    expected: 'The original list is shown again'
tags:
  - regression
  - catalog
  - web
target: web
priority: p3
---
