---
id: logout-ends-session
title: 'Signing out ends the session'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'Signed in with the demo customer account shown on the login page (customer@practicesoftwaretesting.com)'
steps:
  - action: 'Open the user menu at the top right and click Sign out'
    expected: 'The Sign in link is shown in the navigation bar'
  - action: 'Open /account directly'
    expected: 'The user is sent to the login page'
tags:
  - smoke
  - auth
  - web
target: web
priority: p0
---
