// Case: tests/cases/login-invalid-credentials.md
import { test, expect, submitLogin, CUSTOMER } from '../helpers/app';

test('Login is refused with a wrong password', { tag: ['@smoke', '@auth'] }, async ({ page }) => {
  await page.goto('/auth/login');
  await submitLogin(page, CUSTOMER.email, 'not-the-password');
  await expect(page.getByTestId('login-error')).toContainText('Invalid email or password');
  await expect(page).toHaveURL(/\/auth\/login$/);
});
