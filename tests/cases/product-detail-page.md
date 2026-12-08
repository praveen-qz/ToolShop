---
id: product-detail-page
title: 'Product page shows name, price, description and cart controls'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Search for "Combination Pliers" and click its card'
    expected: 'The product page opens'
  - action: 'Check the page'
    expected: 'Name, price, description, quantity field, Add to cart and Add to favourites are visible'
tags:
  - smoke
  - product
  - web
target: web
priority: p1
---
