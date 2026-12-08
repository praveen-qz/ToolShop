---
id: favorites-add-remove
title: 'Signed-in customer can add and remove a favourite'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'Signed in with the demo customer account shown on the login page (customer@practicesoftwaretesting.com)'
steps:
  - action: 'Open "Combination Pliers" and click Add to favourites'
    expected: '"Product added to your favorites list." is shown'
  - action: 'Open My account > Favorites'
    expected: '"Combination Pliers" is listed'
  - action: 'Remove it from the list'
    expected: 'It is no longer listed'
tags:
  - regression
  - account
  - web
target: web
priority: p2
---
