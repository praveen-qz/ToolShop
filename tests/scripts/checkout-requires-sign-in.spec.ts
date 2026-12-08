import { test, expect, addToCart } from '../helpers/app';

test('A guest is asked to sign in during checkout', { tag: ['@regression', '@checkout'] }, async ({ page }) => {
  await addToCart(page, 'Combination Pliers');
  await page.getByTestId('nav-cart').click();
  await page.getByTestId('proceed-1').click();
  await expect(page.getByTestId('email')).toBeVisible();
  await expect(page.getByTestId('login-submit')).toBeVisible();
  await expect(page.getByTestId('proceed-2')).toHaveCount(0);
});
