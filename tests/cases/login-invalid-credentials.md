---
id: login-invalid-credentials
title: 'Login is refused with a wrong password'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Open the Sign in page'
    expected: 'The login form is shown'
  - action: 'Enter the demo customer email with a wrong password and click Login'
    expected: '"Invalid email or password" is shown and the user stays on the login page'
tags:
  - smoke
  - auth
  - web
target: web
priority: p0
---
