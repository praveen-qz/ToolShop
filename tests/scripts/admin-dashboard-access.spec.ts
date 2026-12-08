import { test, expect, signIn, ADMIN } from '../helpers/app';

test('Admin can log in and reach the admin dashboard', { tag: ['@smoke', '@admin'] }, async ({ page }) => {
  await signIn(page, ADMIN);
  await expect(page.getByTestId('nav-menu')).toBeVisible();
  // A customer has no admin area: going there must not bounce the admin back to the login page.
  await page.goto('/admin/products');
  await expect(page).toHaveURL(/\/admin\/products$/);
});
