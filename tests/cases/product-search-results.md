---
id: product-search-results
title: 'Search lists only matching products'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Open the home page'
    expected: 'The product grid is shown'
  - action: 'Type "Pliers" in Search and click Search'
    expected: '"Searched for: Pliers" is shown'
  - action: 'Check the product names in the grid'
    expected: 'Every listed product name contains "Pliers"'
tags:
  - smoke
  - search
  - web
target: web
priority: p1
---
