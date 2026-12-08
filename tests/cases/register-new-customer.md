---
id: register-new-customer
title: 'A new customer can register and then log in'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Open Sign in and click "Register your account"'
    expected: 'The Customer registration form is shown'
  - action: 'Fill in every field with valid data, a unique email and a strong password, then click Register'
    expected: 'The login page opens'
  - action: 'Log in with the new email and password'
    expected: 'The My account page opens with the new name in the user menu'
tags:
  - regression
  - auth
  - web
target: web
priority: p1
---
