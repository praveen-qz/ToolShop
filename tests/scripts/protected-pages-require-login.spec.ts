import { test, expect } from '../helpers/app';

for (const path of ['/account', '/account/profile', '/account/invoices', '/account/favorites']) {
  test(`${path} sends a guest to the login page`, { tag: ['@regression', '@auth'] }, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByTestId('login-submit')).toBeVisible();
  });
}
