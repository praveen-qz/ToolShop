---
id: login-valid-credentials
title: 'Customer can log in and reach My account'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Open the Sign in page'
    expected: 'Email address and Password fields and a Login button are visible'
  - action: 'Enter the demo customer email and password "welcome01", then click Login'
    expected: 'The My account page opens and the user menu shows "Jane Doe"'
tags:
  - smoke
  - auth
  - web
target: web
priority: p0
---
