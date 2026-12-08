---
id: product-search-no-results
title: 'Search with no match shows an empty-state message'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Search for a value no product has, such as "zzqx-no-such-tool"'
    expected: '"There are no products found." is shown and no product cards are listed'
tags:
  - regression
  - search
  - web
target: web
priority: p2
---
