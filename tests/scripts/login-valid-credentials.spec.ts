// Case: tests/cases/login-valid-credentials.md
import { test, expect, signIn, CUSTOMER } from '../helpers/app';

test('Customer can log in and reach My account', { tag: ['@smoke', '@auth'] }, async ({ page }) => {
  await signIn(page);
  await expect(page.getByTestId('page-title')).toHaveText('My account');
  await expect(page.getByTestId('nav-menu')).toContainText(CUSTOMER.name);
});
