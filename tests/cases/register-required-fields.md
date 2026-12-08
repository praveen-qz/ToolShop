---
id: register-required-fields
title: 'Registration form flags required fields and weak passwords'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Open the registration page and click Register with the form empty'
    expected: 'Each required field shows a "... is required" error'
  - action: 'Enter "abc" as the password'
    expected: 'A password strength error is shown and the account is not created'
tags:
  - regression
  - auth
  - web
target: web
priority: p2
---
