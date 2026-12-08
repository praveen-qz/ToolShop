---
id: forgot-password-request
title: 'Forgot password accepts a registered email'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Open Sign in and click "Forgot your Password?"'
    expected: 'The Forgot Password form is shown'
  - action: 'Enter the demo customer email and click Set New Password'
    expected: 'A confirmation message is shown, with no error'
tags:
  - regression
  - auth
  - web
target: web
priority: p2
---
