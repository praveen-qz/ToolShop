import { test, expect } from '../helpers/app';

test('Main navigation links open their pages', { tag: ['@smoke', '@navigation'] }, async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('nav-contact').click();
  await expect(page).toHaveURL(/\/contact$/);

  await page.getByTestId('nav-sign-in').click();
  await expect(page).toHaveURL(/\/auth\/login$/);

  await page.getByTestId('nav-categories').click();
  await page.getByTestId('nav-hand-tools').click();
  await expect(page).toHaveURL(/\/category\/hand-tools$/);

  await page.getByTestId('nav-home').click();
  await expect(page.getByTestId('product-name').first()).toBeVisible();
});
