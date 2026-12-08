// Case: tests/cases/add-to-cart-updates-badge.md
import { test, expect, addToCart } from '../helpers/app';

test('Adding products updates the cart badge', { tag: ['@smoke', '@cart'] }, async ({ page }) => {
  await addToCart(page, 'Combination Pliers');
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  await addToCart(page, 'Bolt Cutters');
  await expect(page.getByTestId('cart-quantity')).toHaveText('2');
});
