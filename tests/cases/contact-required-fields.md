---
id: contact-required-fields
title: 'Contact form flags required fields'
persona: default
preconditions:
  - 'Toolshop demo is reachable at env: BASE_URL (https://practicesoftwaretesting.com)'
  - 'User is signed out (fresh browser session)'
steps:
  - action: 'Open Contact and click Send with the form empty'
    expected: 'Errors are shown for First name, Last name, Email, Subject and Message'
tags:
  - regression
  - contact
  - web
target: web
priority: p2
---
