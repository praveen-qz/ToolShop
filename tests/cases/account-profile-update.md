---
id: account-profile-update
title: 'Customer can update the phone number on the profile'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'Signed in with the demo customer account shown on the login page (customer@practicesoftwaretesting.com)'
steps:
  - action: 'Open My account > Profile'
    expected: 'The profile form is shown filled with the saved details'
  - action: 'Change the phone number and click Update Profile'
    expected: '"Your profile is successfully updated!" is shown'
  - action: 'Reload the page'
    expected: 'The new phone number is kept, then restore the original value'
tags:
  - regression
  - account
  - web
target: web
priority: p2
---
